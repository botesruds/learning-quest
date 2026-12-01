/* Algebra Unit 3: "Another way" cards. One per day, explaining the day's idea a second, different way from the lesson.
   Shown by AnotherWay (js/qui.js) when Oliver is stuck: after a lost Challenge, at the forge, before a repair, on Practise now.
   Format: { h, b (html), v? (a function returning a picture), after? (html), rule? (one line) }.
   Written 1 December 2026 for Rudi to check. Days 4, 7 and 8 (Oliver's weak spots) first. */
import { h } from "../../js/qcore.js";
import { SV, T, vis, machine } from "./kit.js";

/* arrows from the number outside a bracket to each term inside it */
function arrows(k, a, op, b) {
  const y = 86, X = { k: 26, o: 50, a: 82, op: 116, b: 150, c: 176 };
  let s = T(X.k, y, k, { size: 26, fill: "var(--c3)" }) + T(X.o, y, "(", { size: 26 }) + T(X.a, y, a, { size: 26 }) + T(X.op, y, op, { size: 24 }) + T(X.b, y, b, { size: 26 }) + T(X.c, y, ")", { size: 26 });
  s += `<path d="M${X.k + 4} ${y - 18} Q${(X.k + X.a) / 2} ${y - 62} ${X.a - 4} ${y - 18}" style="fill:none;stroke:var(--c3);stroke-width:2.5;marker-end:url(#ah)"/>`;
  s += `<path d="M${X.k + 2} ${y - 20} Q${(X.k + X.b) / 2} ${y - 92} ${X.b - 4} ${y - 18}" style="fill:none;stroke:var(--c3);stroke-width:2.5;marker-end:url(#ah)"/>`;
  s = `<defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" style="fill:var(--c3)"/></marker></defs>` + s;
  return vis(SV(200, 110, s, `arrows from ${k} to ${a} and to ${b}`));
}

const A = {};

A[4] = {
  h: "Do it with a real number first",
  b: `<p>Words like "Oliver has <b>m</b> dirhams and spends 6" are easier with a real number.</p><p><b>1.</b> Pretend m is 10. He has 10 dirhams and spends 6, so 10 − 6 = 4 are left.</p><p><b>2.</b> Write the very same sum again, but put <b>m</b> where the 10 was: <b>m − 6</b>.</p>`,
  v: () => h("div", { class: "stack", style: "gap:6px" }, machine({ input: "10", ops: ["−6"], output: "4" }), machine({ input: "m", ops: ["−6"], output: "m − 6" })),
  after: `<p>The order stays the same as the real sum. You start with what he has (m), then take the 6 away. 6 − m would mean starting with 6, which isn't the story.</p>`,
  rule: "Try 10 first. Then swap the 10 for the letter.",
};

A[7] = {
  h: "Arrows from the outside number",
  b: `<p>The number outside the bracket has to visit <b>every</b> term inside. Draw an arrow to each one, and multiply along each arrow.</p>`,
  v: () => arrows("3", "x", "+", "4"),
  after: `<p>3 × x = <b>3x</b>, and 3 × 4 = <b>12</b>. So 3(x + 4) = <b>3x + 12</b>.</p><p>Check with x = 10: 3(10 + 4) = 3 × 14 = 42, and 3 × 10 + 12 = 42 too. If you'd written 3x + 4, you'd get 34, so you'd know an arrow was missing.</p><p>A minus inside travels with its number: in 2(x − 5), the second arrow does 2 × (−5) = −10.</p>`,
  rule: "One arrow to each term inside. Multiply along every arrow.",
};

A[8] = {
  h: "A box for each letter",
  b: `<p>x = −3. Work out 2x².</p><p><b>1.</b> Write it again with an empty box where each letter was: 2 × ( &nbsp; )²</p><p><b>2.</b> Put the number in the box, sign and all: 2 × (−3)²</p><p><b>3.</b> Power first: (−3)² = (−3) × (−3) = <b>9</b>. Two negatives make a positive.</p><p><b>4.</b> Then multiply: 2 × 9 = <b>18</b>.</p>`,
  after: `<p>The box (the bracket) keeps the minus sign stuck to its number. Without it, 2 × −3² looks like "square 3, then make it negative", which gives the wrong answer.</p>`,
  rule: "Swap each letter for a box, then put the number in the box.",
};

export const ANOTHER = A;
