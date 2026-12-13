/* Answer checks for Holiday Practice. Pure functions (no page), so tests can run them in node.
   Maths and key words use the same checker as Fort Defence (../fort-defence/js/qcore.js). */
import { checkAns, equiv, isSimplified, parse, stripLHS, lev, numVal } from "../../fort-defence/js/qcore.js";

/* Spanish: capitals, punctuation and accents are forgiven, but a missing accent is pointed out.
   One small slip is allowed in a long answer (8 letters or more) and shown with the right spelling. */
const plain = s => String(s || "").toLowerCase().replace(/[¿?¡!.,;:"“”'’]/g, " ").replace(/\s+/g, " ").trim();
const noAcc = s => plain(s).normalize("NFD").replace(/[̀-ͯ]/g, "");
export function checkEs(list, input) {
  const got = plain(input); if (!got) return { ok: false, empty: true };
  for (const w of list) if (plain(w) === got) return { ok: true };
  for (const w of list) if (noAcc(w) === noAcc(input)) return { ok: true, accent: w };
  for (const w of list) { const a = noAcc(w), b = noAcc(input); if (a.length >= 8 && lev(a, b) <= 1) return { ok: true, spell: w }; }
  return { ok: false };
}

/* maths as typed on any keyboard: − – → -, ² → ^2, × → *, ÷ → / */
export const mnorm = s => String(s || "").replace(/[−–]/g, "-").replace(/²/g, "^2").replace(/³/g, "^3").replace(/×/g, "*").replace(/÷/g, "/");

/* one typed answer against a `type` step's ans */
export function checkTyped(ans, input) {
  if (ans.es) return checkEs(ans.es, input);
  return checkAns(ans, mnorm(input));
}

/* which wrong-answer note fits what he typed (notes keys are typed wrong answers) */
export function noteFor(step, input) {
  const notes = step.notes; if (!notes) return "";
  const s = mnorm(input).trim(); if (!s) return "";
  for (const [k, v] of Object.entries(notes)) {
    if (step.ans && "expr" in step.ans) { try { if (equiv(s, k) && (!step.ans.simp || isSimplified(s) === isSimplified(k))) return v; } catch (e) {} }
    else if (step.ans && "num" in step.ans) { if (Number(s) === Number(k)) return v; }
    if (noAcc(k) === noAcc(s)) return v;
  }
  return "";
}

/* maths working: every line must still be equal to the start, and the last line must be the finished answer.
   Returns { ok, bad: index of the first line that is not equal (or -1), msg } */
export function checkWork(step, lines) {
  const L = lines.map(x => mnorm(x).trim()).filter(Boolean);
  const need = step.lines || 1;
  if (!L.length) return { ok: false, bad: -1, empty: true, msg: "Write your first line." };
  for (let i = 0; i < L.length; i++) {
    let ok = false;
    try { parse(stripLHS(L[i])); ok = equiv(L[i], step.start); }
    catch (e) { return { ok: false, bad: i, msg: `I couldn't read line ${i + 1}. Use letters, numbers, + − and brackets.` }; }
    if (!ok) return { ok: false, bad: i, msg: i === 0 ? "Line 1 isn't equal to the question. Check it." : `Line ${i + 1} isn't equal to line ${i}. The slip is on this line.` };
  }
  const last = checkAns(step.ans, L[L.length - 1]);
  if (!last.ok) return { ok: false, bad: -1, close: true, msg: last.msg || "Every line is equal so far. Keep going until it's finished." };
  if (L.length < need) return { ok: false, bad: -1, short: true, msg: `Right answer! Now show it in at least ${need} lines, one step per line.` };
  return { ok: true, bad: -1 };
}

/* how a set of first tries scores: green 80%+, amber 50 to 79, red under 50 */
export const light = (right, total) => !total ? "" : right / total >= 0.8 ? "green" : right / total >= 0.5 ? "amber" : "red";

/* the Dubai date, as YYYY-MM-DD */
export const dubaiDay = (d = new Date()) => d.toLocaleDateString("en-CA", { timeZone: "Asia/Dubai" });

/* the AI coach's maths guess must never contain the answer (copied from Fort Defence's js/mistakes.js) */
export function revealsAnswer(text, spec) {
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

/* show maths the way it's written: x^2 → x², * → ×, - → − */
export const pretty = s => String(s).replace(/\^2/g, "²").replace(/\^3/g, "³").replace(/\*/g, "×").replace(/-/g, "−").replace(/([^\s(])([+−=])(?=[^\s])/g, "$1 $2 ").replace(/([+=])(?=\S)/g, "$1 ");
