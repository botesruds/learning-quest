/* Mistake help: what the game says when Oliver's answer is wrong.
   - Known mistakes: a question's answer spec may list predictable wrong answers, each with a note about that exact slip:
       spec.miss = [{ e: "6-m", say: "..." }]  (an expression, matched by value, so 6 − m and −m + 6 both count)
       spec.miss = [{ n: -6, say: "..." }]     (a number)
     A listed mistake that happens to equal the right answer (for example when a random number is 0) is skipped.
   - Number test: for any wrong expression with one letter, it puts a number in and shows what his answer gives and
     what the answer should give. Free, and works for mistakes nobody predicted.
   - Choice notes: a why/method/check question may carry n (one note per choice, same order as c) and fn (one per fix
     in a spot-the-mistake question). packs/<pack>/notes.js fills these in by the choice's own words.
   - Coach's guess (api/diagnose.js): for a typed wrong answer that matches no known mistake, on a paired family device,
     the AI guesses the slip in one sentence and gives one nudge. At most 10 a day (kept in this browser), never in a
     practice save, and never shown if it contains the answer (checked again here with the game's own parser).
     If anything fails, nothing extra is shown and the free help above stays.
   Nothing here touches the save. */
import { h, parse, evalT, varsOf, stripLHS, numVal, equiv, N, esc } from "./qcore.js";

const pretty = s => esc(String(s)).replace(/\^2/g, "²").replace(/\*/g, " × ").replace(/\//g, " ÷ ").replace(/\s*-\s*/g, " − ").replace(/\s*\+\s*/g, " + ").replace(/^ − /, "−").replace(/\( − /g, "(−").replace(/\s+/g, " ").trim();

/* the known mistake his answer matches, or null */
function knownMiss(spec, input) {
  if (!spec || !Array.isArray(spec.miss) || !String(input || "").trim()) return null;
  for (const m of spec.miss) {
    if (!m || !m.say) continue;
    if (m.e != null && spec.expr != null) {
      let same = false; try { same = equiv(m.e, spec.expr); } catch (e) {}
      if (same) continue;
      let hit = false; try { hit = equiv(input, m.e); } catch (e) {}
      if (hit) return m;
    } else if (m.n != null && spec.num != null) {
      if (Math.abs(m.n - spec.num) < 1e-9) continue;
      const v = numVal(input);
      if (v != null && Math.abs(v - m.n) < 1e-6) return m;
    }
  }
  return null;
}

/* put one number in for the letter: what his answer gives against what it should give. null if it can't be done */
function numberTest(spec, input) {
  if (!spec || spec.expr == null) return null;
  let A, B; try { A = parse(stripLHS(input)); B = parse(stripLHS(spec.expr)); } catch (e) { return null; }
  const want = [...varsOf(B)], got = [...varsOf(A)];
  if (want.length !== 1) return null;
  const L = want[0];
  if (got.length && (got.length > 1 || got[0] !== L)) return { other: true, L, letters: got };
  for (const v of [10, 12, 4, 3]) {
    let a, b; try { a = evalT(A, { [L]: v }); b = evalT(B, { [L]: v }); } catch (e) { continue; }
    if (!isFinite(a) || !isFinite(b)) continue;
    if (Math.abs(a - b) < 1e-9) continue;          // gives the same here: try another number
    const fmt = x => N(Math.round(x * 100) / 100);
    return { L, v, mine: fmt(a), right: fmt(b) };
  }
  return null;
}

/* the help block shown under a wrong answer: the named mistake (if known) and the number test. null when there is nothing to add */
function missHelp(spec, input) {
  if (!spec || !String(input || "").trim()) return null;
  const m = knownMiss(spec, input), t = numberTest(spec, input);
  if (!m && !t) return null;
  const box = h("div", { class: "misshelp" });
  if (m) box.append(h("div", { class: "missnote" }, h("b", {}, "🔎 The slip: "), h("span", { html: m.say })));
  if (t && t.other) box.append(h("div", { class: "misstest" }, h("b", {}, "🔢 "), `This answer uses the letter ${t.letters.join(", ")}. Use ${t.L}, the letter in the question.`));
  else if (t) box.append(h("div", { class: "misstest" }, h("b", {}, "🔢 Test it with a number: "), h("span", { html: `if ${esc(t.L)} = ${t.v}, your answer ${pretty(input)} gives <b>${t.mine}</b>, but the answer should give <b>${t.right}</b>.` })));
  box.dataset.known = m ? "1" : "";
  return box;
}

/* the note for a wrong choice (by its index in the original list), or "" */
const choiceNote = (u, i, field = "n") => (u && Array.isArray(u[field]) && u[field][i]) || "";

/* attach notes to every why/method/check question in a pack. NOTES[topicId] = { "choice words": "note", "question words|choice words": "note" } */
function attachNotes(items, notes) {
  if (!notes) return;
  const look = (q, c) => notes[`${q}|${c}`] || notes[c] || null;
  for (const it of items || []) {
    if (!it) continue;
    const q = String(it.q || "").replace(/<[^>]+>/g, "");
    if (Array.isArray(it.c) && it.a != null) it.n = it.c.map((c, i) => i === it.a ? null : look(q, c));
    if (Array.isArray(it.fixes) && it.fix != null) it.fn = it.fixes.map((c, i) => i === it.fix ? null : look(q, c));
  }
}

/* ---------- the coach's guess ---------- */
const GUESS_PER_DAY = 10;
const gday = () => new Date().toISOString().slice(0, 10);
function guessCount(add) {
  let c = { d: gday(), n: 0 };
  try { const j = JSON.parse(localStorage.getItem("fd-guess") || "null"); if (j && j.d === c.d) c = j; } catch (e) {}
  if (add) { c.n++; try { localStorage.setItem("fd-guess", JSON.stringify(c)); } catch (e) {} }
  return c.n;
}
/* does this text contain the answer? each run of maths-looking words (numbers, single letters, signs, brackets)
   is parsed piece by piece and compared with the answer by value */
function revealsAnswer(text, spec) {
  const toks = String(text).replace(/[−–]/g, "-").replace(/×/g, "*").replace(/÷/g, "/").replace(/²/g, "^2").replace(/([+*/=])/g, " $1 ").split(/\s+/)
    .map(w => w.replace(/[,;:!?]+$/, "").replace(/\.$/, ""));
  const mathy = w => w && /^[-+*/^()0-9.a-z]+$/i.test(w) && (/[0-9+*/^()-]/.test(w) || /^[a-z]$/i.test(w));
  const runs = []; let cur = [];
  for (const w of toks) { if (mathy(w)) cur.push(w); else { if (cur.length) runs.push(cur); cur = []; } }
  if (cur.length) runs.push(cur);
  for (const run of runs) for (let i = 0; i < run.length; i++) for (let j = i; j < run.length && j < i + 9; j++) {
    const r = run.slice(i, j + 1).join(""); if (!/[0-9]/.test(r) && spec.num != null) continue;
    try { if (spec.expr != null && equiv(r, spec.expr)) return true; } catch (e) {}
    if (spec.num != null) { const v = numVal(r); if (v != null && Math.abs(v - spec.num) < 1e-9) return true; }
  }
  return false;
}
/* the grown-ups' list of wrong answers that matched no known mistake, with the coach's guess when there was one.
   Kept in this browser only (40 newest), not in the save. guessLog() reads it; guessLog(entry) adds; guessLog(entry, more) updates */
function guessLog(entry, more) {
  let log = []; try { log = JSON.parse(localStorage.getItem("fd-guess-log") || "[]"); if (!Array.isArray(log)) log = []; } catch (e) {}
  if (!entry) return log;
  if (more) { const e = log.find(x => x.t === entry.t && x.typed === entry.typed); if (e) Object.assign(e, more); }
  else log.unshift(entry);
  try { localStorage.setItem("fd-guess-log", JSON.stringify(log.slice(0, 40))); } catch (e) {}
  return entry;
}
/* ask for a guess and add it under the wrong answer. question = the words of the question; topic = the day's idea */
async function coachGuess(spec, typed, fb, question, topic) {
  if (!spec || (spec.expr == null && spec.num == null) || !String(typed || "").trim()) return null;
  const answer = spec.expr != null ? spec.expr : String(spec.num);
  const entry = guessLog({ t: Date.now(), question: String(question || "").slice(0, 200), typed: String(typed).slice(0, 60), answer, guess: "" });
  if (guessCount() >= GUESS_PER_DAY) return null;
  let res = null;
  if (window.__fdGuess) { guessCount(true); res = await window.__fdGuess({ question, answer, typed, topic }); }
  else {
    const pass = (window.Family && window.Family.pass) || null;
    if (!pass || new URLSearchParams(location.search).has("practice")) return null;
    guessCount(true);
    try { const r = await fetch("/api/diagnose", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ pass, question, answer, typed, topic }) }); res = r.ok ? await r.json() : null; } catch (e) { res = null; }
  }
  if (!res || !res.guess || revealsAnswer(res.guess + " " + (res.nudge || ""), spec)) return null;
  if (!fb.isConnected) return null;
  const box = h("div", { class: "misshelp coachguess" }, h("div", { class: "missnote" }, h("b", {}, "🤖 Coach's guess: "), h("span", {}, res.guess + (res.nudge ? " " + res.nudge : ""))));
  fb.append(box);
  guessLog(entry, { guess: res.guess, nudge: res.nudge || "" });
  return box;
}

export { coachGuess, guessLog, revealsAnswer, knownMiss, numberTest, missHelp, choiceNote, attachNotes, pretty };
