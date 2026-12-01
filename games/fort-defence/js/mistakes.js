/* Mistake help: what the game says when Oliver's answer is wrong.
   - Known mistakes: a question's answer spec may list predictable wrong answers, each with a note about that exact slip:
       spec.miss = [{ e: "6-m", say: "..." }]  (an expression, matched by value, so 6 − m and −m + 6 both count)
       spec.miss = [{ n: -6, say: "..." }]     (a number)
     A listed mistake that happens to equal the right answer (for example when a random number is 0) is skipped.
   - Number test: for any wrong expression with one letter, it puts a number in and shows what his answer gives and
     what the answer should give. Free, and works for mistakes nobody predicted.
   - Choice notes: a why/method/check question may carry n (one note per choice, same order as c) and fn (one per fix
     in a spot-the-mistake question). packs/<pack>/notes.js fills these in by the choice's own words.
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

export { knownMiss, numberTest, missHelp, choiceNote, attachNotes, pretty };
