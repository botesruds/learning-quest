/* Algebra Unit 3: "Another way" cards. One per day, explaining the day's idea a second, different way from the lesson.
   Shown by AnotherWay (js/qui.js) when Oliver is stuck: after a lost Challenge, at the forge, before a repair, on Practise now.
   Format: { h, b (html), v? (a function returning a picture), after? (html), rule? (one line) }.
   Written 1 December 2026 for Rudi to check. Days 4, 7 and 8 (Oliver's weak spots) first. */
import { h } from "../../js/qcore.js";
import { SV, T, vis, machine, numberLine } from "./kit.js";

/* arrows from the number outside a bracket to each term inside it */
function arrows(k, a, op, b) {
  const y = 86, X = { k: 26, o: 50, a: 82, op: 116, b: 150, c: 176 };
  let s = T(X.k, y, k, { size: 26, fill: "var(--c3)" }) + T(X.o, y, "(", { size: 26 }) + T(X.a, y, a, { size: 26 }) + T(X.op, y, op, { size: 24 }) + T(X.b, y, b, { size: 26 }) + T(X.c, y, ")", { size: 26 });
  s += `<path d="M${X.k + 4} ${y - 18} Q${(X.k + X.a) / 2} ${y - 62} ${X.a - 4} ${y - 18}" style="fill:none;stroke:var(--c3);stroke-width:2.5;marker-end:url(#ah)"/>`;
  s += `<path d="M${X.k + 2} ${y - 20} Q${(X.k + X.b) / 2} ${y - 92} ${X.b - 4} ${y - 18}" style="fill:none;stroke:var(--c3);stroke-width:2.5;marker-end:url(#ah)"/>`;
  s = `<defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" style="fill:var(--c3)"/></marker></defs>` + s;
  return vis(SV(200, 110, s, `arrows from ${k} to ${a} and to ${b}`));
}

/* a simple table row picture: [["n",1,2,5],["3n",3,6,15]] */
const tbl = rows => h("div", { class: "vis", html: `<table class="tbl">${rows.map(r => `<tr><th>${r[0]}</th>${r.slice(1).map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</table>` });

/* bar model: bars = [{label, parts:[{t, w, col}]}], total shown on the right */
function barModel(bars, total) {
  const unit = 34, y0 = 10, bh = 34, gap = 14;
  let s = "", W = 0;
  bars.forEach((b, i) => {
    const y = y0 + i * (bh + gap); let x = 70;
    s += T(8, y + bh / 2, b.label, { a: "start", size: 15 });
    for (const p of b.parts) {
      const w = p.w * unit, col = p.col || "var(--xt)";
      s += `<rect x="${x}" y="${y}" width="${w}" height="${bh}" rx="4" style="fill:color-mix(in srgb,${col} 24%,var(--surface));stroke:${col};stroke-width:2"/>` + T(x + w / 2, y + bh / 2, p.t, { size: 16 });
      x += w;
    }
    W = Math.max(W, x);
  });
  const H2 = y0 + bars.length * (bh + gap) - gap;
  if (total) s += `<path d="M${W + 8} ${y0} q10 0 10 10 L${W + 18} ${H2 - 10} q0 10 -10 10" style="fill:none;stroke:var(--ink);stroke-width:2"/>` + T(W + 26, (y0 + H2) / 2, total, { a: "start", size: 18 });
  return vis(SV(W + 80, H2 + 10, s, "bar model"));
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

A[1] = {
  h: "A blank with a name",
  b: `<p>You've done algebra for years without letters. Remember <b>__ + 3 = 8</b> from primary school? The blank was a number you didn't know yet.</p><p>A letter is just that blank, given a name: <b>n + 3 = 8</b>. Here n is 5.</p><p>Naming the blank helps when it appears twice. "Your age now is a. Next year you'll be <b>a + 1</b>." Whatever your age is, a + 1 is right.</p>`,
  rule: "A letter is a blank with a name. It stands for a number.",
};

A[2] = {
  h: "Notes and coins",
  b: `<p>Think of n as a banknote whose value you can't see.</p><p><b>3n</b> is three of those notes. <b>n + 3</b> is one note and three 1-dirham coins.</p><p>Try it with real notes:</p>`,
  v: () => tbl([["n", 1, 2, 5, 10], ["3n (3 notes)", 3, 6, 15, 30], ["n + 3 (1 note, 3 coins)", 4, 5, 8, 13]]),
  after: `<p>They are only the same when n = 1.5. Most of the time they're different, so 3n and n + 3 are different things.</p><p>When a number is stuck to a letter with no sign, it means <b>times</b>.</p>`,
  rule: "3n = 3 × n. A number touching a letter means times.",
};

A[3] = {
  h: "Think of a lift and of money",
  b: `<p><b>A lift.</b> The ground floor is 0. Car park floors are −1, −2, −3. You start on floor 2 and go down 5 floors: 2 − 5 = <b>−3</b>, the third car park floor.</p><p><b>Money.</b> A negative number is a debt. If you owe 4 dirhams, that's −4.</p><p>Someone <b>takes away</b> your debt of 4: you're 4 better off. So <b>− (−4) = + 4</b>.</p><p>Someone <b>gives</b> you a debt of 3: you're 3 worse off. So <b>+ (−3) = − 3</b>.</p>`,
  v: () => numberLine({ min: -4, max: 3, start: 2, jumps: [-5] }),
  after: `<p>Times by a negative follows a pattern. 3 × 2 = 6, 3 × 1 = 3, 3 × 0 = 0. Each answer is 3 less, so 3 × (−1) = <b>−3</b>.</p>`,
  rule: "Taking away a debt makes you richer, so minus a minus is a plus.",
};

A[5] = {
  h: "Count things of the same kind",
  b: `<p>3 apples + 2 bananas + 4 apples. You'd say "7 apples and 2 bananas". You'd never say "9 apanas".</p><p>Algebra is the same: 3a + 2b + 4a = <b>7a + 2b</b>. The a's go together. The b's stay apart.</p><p><b>x and x² are different things too.</b> If x = 10, then x = 10 but x² = 100. So x + x² can't become 2x or 2x².</p>`,
  after: `<p>Check with a number. If a = 10 and b = 1: 3a + 2b + 4a = 30 + 2 + 40 = 72, and 7a + 2b = 70 + 2 = 72. Same.</p><p>A sign belongs to the term after it. In 5x − 2x, the 2x is being taken away, so 5x − 2x = 3x.</p>`,
  rule: "Count only the same kind: x's with x's, x²'s with x²'s, numbers with numbers.",
};

A[6] = {
  h: "Numbers together, letters together",
  b: `<p>3a × 4b looks hard. Pull it apart. It's really 3 × a × 4 × b.</p><p><b>1.</b> Numbers together: 3 × 4 = 12.</p><p><b>2.</b> Letters together: a × b = ab.</p><p><b>3.</b> Put them back: <b>12ab</b>.</p><p>The same letter twice makes a square: 2x × 5x = 2 × 5 × x × x = <b>10x²</b>.</p>`,
  after: `<p><b>Dividing is sharing.</b> 12x ÷ 3: share 12 bags between 3 people. Each person gets <b>4x</b>, 4 bags.</p><p>Check by multiplying back: 3 × 4x = 12x.</p>`,
  rule: "Split it up. Numbers with numbers, letters with letters.",
};

A[9] = {
  h: "Socks and shoes",
  b: `<p>Getting dressed: socks on, <b>then</b> shoes on.</p><p>Getting undressed: shoes off <b>first</b>, then socks off. You undo the last thing first.</p><p>Maths works the same way. Start with 5, times 2, then add 3:</p>`,
  v: () => h("div", { class: "stack", style: "gap:6px" }, machine({ input: "5", ops: ["×2", "+3"], output: "13" }), machine({ input: "13", ops: ["−3", "÷2"], output: "5" })),
  after: `<p>To get back from 13, take off the last thing first (− 3), then undo the first thing (÷ 2). You get back to 5.</p><p>Every undo is the opposite: + undoes −, × undoes ÷.</p>`,
  rule: "Undo the last thing first, using the opposite.",
};

A[10] = {
  h: "Worth the same",
  b: `<p>Read <b>=</b> as "is worth the same as".</p><p>A 10-dirham note = two 5-dirham coins. Neither side is "the answer". They're just worth the same.</p><p>So 7 = 3 + 4 is true, and so is 3 + 4 = 5 + 2. The answer doesn't have to be on the right.</p><p>If you give both people 1 dirham more, they're still worth the same. If you take half from each, still the same.</p>`,
  rule: "= means both sides are worth the same. Do the same thing to both and it stays true.",
};

A[11] = {
  h: "Look at the jump",
  b: `<p>Finding the rule from a table is like detective work. Look at how the outputs jump.</p>`,
  v: () => tbl([["input", 1, 2, 3, 4], ["output", 5, 8, 11, 14]]),
  after: `<p><b>1.</b> The output jumps by 3 each time, so the rule starts with <b>× 3</b>.</p><p><b>2.</b> Try it: 1 × 3 = 3. But the output is 5, so you need <b>+ 2</b> as well.</p><p><b>3.</b> The rule is × 3 then + 2. Check with input 4: 4 × 3 + 2 = 14. ✓</p>`,
  rule: "The jump tells you what to times by. Then fix the start.",
};

A[12] = {
  h: "Cover it up",
  b: `<p>Put your finger over the letter and ask: <b>what number would make this true?</b></p><p>x + 7 = 12. "Something plus 7 is 12." That's <b>5</b>.</p><p>4x = 20. "4 times something is 20." That's <b>5</b>.</p><p>x ÷ 3 = 6. "Something shared into 3 gives 6." That's <b>18</b>.</p>`,
  after: `<p>Then check by putting the number back in. 18 ÷ 3 = 6. ✓</p><p>When the numbers get big, the undo moves do the same job: x + 7 = 12 means x = 12 − 7.</p>`,
  rule: "Cover the letter. Ask what number makes it true. Check it.",
};

A[13] = {
  h: "Tell it as a story",
  b: `<p>3x + 4 = 19 is a story: "I thought of a number. I tripled it. I added 4. I got 19."</p><p>Run the story backwards, starting from the end:</p>`,
  v: () => h("div", { class: "stack", style: "gap:6px" }, machine({ input: "x", ops: ["×3", "+4"], output: "19" }), machine({ input: "19", ops: ["−4", "÷3"], output: "5" })),
  after: `<p>19 − 4 = 15, then 15 ÷ 3 = <b>5</b>. Check: 3 × 5 + 4 = 19. ✓</p><p>The + 4 happened last, so it comes off first.</p>`,
  rule: "Say it as a story, then run the story backwards.",
};

A[14] = {
  h: "Compare the two sides",
  b: `<p>5x + 2 = 3x + 10.</p><p>Both sides have at least 3x. Take 3x off both sides, and the scales stay level: <b>2x + 2 = 10</b>.</p><p>Now it's a two-step equation. 2x = 8, so <b>x = 4</b>.</p><p>Check: left side 5 × 4 + 2 = 22. Right side 3 × 4 + 10 = 22. ✓</p>`,
  after: `<p>With a bracket, open it first. 2(x + 3) = 14 becomes 2x + 6 = 14. Or share first: 2 lots of (x + 3) make 14, so one lot is 7, and x = 4.</p>`,
  rule: "Take the smaller number of x's off both sides. Then solve as normal.",
};

A[15] = {
  h: "Draw it as bars",
  b: `<p>"Sam is 4 years older than Tia. Together they are 30. How old is Tia?"</p><p>Draw a bar for each person. Tia's age is t. Sam's bar is the same, plus 4.</p>`,
  v: () => barModel([{ label: "Tia", parts: [{ t: "t", w: 3 }] }, { label: "Sam", parts: [{ t: "t", w: 3 }, { t: "4", w: 1.2, col: "var(--one)" }] }], "30"),
  after: `<p>The bars say <b>t + t + 4 = 30</b>, so 2t + 4 = 30.</p><p>2t = 26, so t = <b>13</b>. Tia is 13 and Sam is 17.</p><p>Check with the story: 17 is 4 more than 13, and 13 + 17 = 30. ✓</p>`,
  rule: "Draw the story as bars. Then write what the bars say.",
};

A[16] = {
  h: "Do it with numbers first",
  b: `<p>Area = length × width, or A = l × w. Make l the subject.</p><p><b>1.</b> Try real numbers: 12 = l × 3. You'd find l by doing 12 ÷ 3.</p><p><b>2.</b> Copy the same move with letters: <b>l = A ÷ w</b>.</p>`,
  after: `<p>Another one: y = x + 5. With numbers, 9 = x + 5 means x = 9 − 5. So with letters, <b>x = y − 5</b>.</p><p>Check: if x = 4, then y = 9, and y − 5 = 4. ✓</p>`,
  rule: "Solve it with numbers, then make the same moves with the letters.",
};

A[17] = {
  h: "Why a rule beats counting",
  b: `<p>Matchstick squares in a row: 4, 7, 10, 13 sticks. Each new square adds 3.</p><p>To find shape 100 by adding 3 each time, you'd need 99 sums. A rule jumps straight there.</p><p>The first square needs 1 stick to start, then 3 for every square: <b>1 + 3n</b>.</p>`,
  v: () => tbl([["shape n", 1, 2, 3, 100], ["sticks: 1 + 3n", 4, 7, 10, 301]]),
  after: `<p>Check it on a shape you can see: shape 2 is 1 + 6 = 7. ✓ Then trust it for shape 100: 1 + 300 = <b>301</b>.</p>`,
  rule: "Find what's added for every shape. That number times n is the heart of the rule.",
};

A[18] = {
  h: "Write the gaps underneath",
  b: `<p>Write the gap between each pair of terms under the sequence.</p><p>5, 9, 13, 17: the gaps are +4, +4, +4. Same gap, so keep adding 4. Next is <b>21</b>.</p><p>20, 17, 14: the gaps are −3, −3. Next is <b>11</b>.</p><p>2, 4, 8, 16: the gaps are 2, 4, 8. They're not the same. Each term is <b>double</b> the last, so next is <b>32</b>.</p>`,
  rule: "Write the gaps. Same gap: add it. Gaps not the same: look for times.",
};

A[19] = {
  h: "Find term zero",
  b: `<p>5, 9, 13, 17. The gap is 4, so the rule has <b>4n</b>.</p><p>Now step one place backwards, before the first term: 5 − 4 = <b>1</b>. That's term zero.</p><p>The nth term is the gap times n, plus term zero: <b>4n + 1</b>.</p>`,
  v: () => tbl([["n", 0, 1, 2, 3], ["term", "<b>1</b>", 5, 9, 13]]),
  after: `<p>Check: n = 3 gives 4 × 3 + 1 = 13. ✓</p><p>It works going down too. 20, 17, 14 has a gap of −3. Term zero is 20 + 3 = 23. So the nth term is <b>23 − 3n</b>.</p>`,
  rule: "Gap × n, plus term zero (one step before the first term).",
};

A[20] = {
  h: "Hold it next to the square numbers",
  b: `<p>Keep the square numbers handy: 1, 4, 9, 16, 25.</p><p>Put a new sequence underneath and compare:</p>`,
  v: () => tbl([["n²", 1, 4, 9, 16], ["4, 7, 12, 19", 4, 7, 12, 19], ["2, 8, 18, 32", 2, 8, 18, 32]]),
  after: `<p>4, 7, 12, 19 is each square plus 3: <b>n² + 3</b>.</p><p>2, 8, 18, 32 is each square doubled: <b>2n²</b>.</p><p>A clue to look for: the gaps go up by the same amount each time (3, 5, 7 for n²). That tells you there's an n² in it.</p>`,
  rule: "Compare with 1, 4, 9, 16, 25. Is it more, less or double?",
};

A[22] = {
  h: "A flowchart is a recipe",
  b: `<p>A flowchart is like a recipe card. Follow the arrows, one box at a time.</p><p>A diamond is a <b>yes/no question</b>, like "Is the water boiling?" No: wait. Yes: add the pasta.</p><p>A loop is "do it again until…", like "stir, then check. Not ready? Stir again."</p>`,
  after: `<p>Keep a little table as you go. Write the number after every box, so you never lose your place.</p><p>Start 3 → × 2 → 6 → "Is it more than 10?" No → back to × 2 → 12 → "More than 10?" Yes → stop. Output <b>12</b>.</p>`,
  rule: "Follow the arrows one box at a time. Write the number after each box.",
};

/* Line Lookout (days 26 to 31): see lines-extra.js */
import { LINE_ANOTHER } from "./lines-extra.js";
Object.assign(A, LINE_ANOTHER);

export const ANOTHER = A;
