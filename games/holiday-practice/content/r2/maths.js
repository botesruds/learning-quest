/* Holiday Practice, round 2: maths (MYP Unit 3 "y not x?").
   Three activities for 17, 18 and 21 December 2026, building up to the algebra exam on 28 January (criteria A and B).
   Round 1 showed: finding the slip line, like terms (the number in front, ab and a, constants), x and x² kept apart,
   and substitution written out line by line. His teachers' feedback: show working. So lots of `work` steps.
   Vocabulary matches round 1: area grid, boxes, "circle each term with its sign", "same signs give a positive".
   Expressions in start, ans.expr and notes keys are plain ASCII (x^2 for x squared) so the checker can read them. */

/* ---- small inline pictures (copied from round 1, plus shapes and tiles) ---- */
const BLUE = "#3b82f6", ORANGE = "#e8590c";

/* An area grid: the multiplier on the left, the bracket's terms on top, one box per term. */
function grid(left, tops, cells, label) {
  const lw = 40, cw = 78, th = 26, ch = 52, W = lw + cw * tops.length + 2, H = th + ch + 2;
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${label}" style="font-family:inherit">`;
  s += `<text x="${lw / 2}" y="${th + ch / 2}" text-anchor="middle" dominant-baseline="central" font-size="19" font-weight="700" fill="${ORANGE}">${left}</text>`;
  tops.forEach((t, i) => {
    const x = lw + i * cw;
    s += `<text x="${x + cw / 2}" y="${th / 2 + 1}" text-anchor="middle" dominant-baseline="central" font-size="17" font-weight="700" fill="${BLUE}">${t}</text>`;
    s += `<rect x="${x}" y="${th}" width="${cw}" height="${ch}" fill="#f6c343" fill-opacity=".22" stroke="currentColor" stroke-width="1.5"/>`;
    s += `<text x="${x + cw / 2}" y="${th + ch / 2}" text-anchor="middle" dominant-baseline="central" font-size="19" font-weight="700" fill="currentColor">${cells[i]}</text>`;
  });
  return s + `</svg>`;
}

/* Lines of working with the = signs lined up down the left. */
function working(rows, label) {
  const lh = 28, W = 250, H = rows.length * lh + 8;
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${label}" style="font-family:inherit">`;
  rows.forEach((r, i) => {
    const y = 18 + i * lh, eq = r.startsWith("=");
    if (eq) s += `<text x="12" y="${y}" dominant-baseline="central" font-size="18" font-weight="700" fill="${ORANGE}">=</text>`;
    s += `<text x="32" y="${y}" dominant-baseline="central" font-size="18" fill="currentColor">${eq ? r.slice(1).trim() : r}</text>`;
  });
  return s + `</svg>`;
}

/* Terms circled with the sign in front of each one. */
function circled(terms, label) {
  const w = 58, W = terms.length * (w + 6) + 6, H = 46;
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${label}" style="font-family:inherit">`;
  terms.forEach((t, i) => {
    const x = 6 + i * (w + 6), col = t.startsWith("−") ? ORANGE : BLUE;
    s += `<rect x="${x}" y="6" width="${w}" height="34" rx="17" fill="${col}" fill-opacity=".15" stroke="${col}" stroke-width="2"/>`;
    s += `<text x="${x + w / 2}" y="23" text-anchor="middle" dominant-baseline="central" font-size="17" font-weight="700" fill="currentColor">${t}</text>`;
  });
  return s + `</svg>`;
}

/* x as a length, x² as a square with side x, x³ as a cube with side x. */
function shapes() {
  const W = 300, H = 132;
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="x is a length, x squared is a square, x cubed is a cube" style="font-family:inherit">`;
  s += `<line x1="15" y1="70" x2="75" y2="70" stroke="${BLUE}" stroke-width="8" stroke-linecap="round"/>`;
  s += `<rect x="105" y="25" width="60" height="60" fill="${ORANGE}" fill-opacity=".2" stroke="${ORANGE}" stroke-width="2"/>`;
  s += `<rect x="205" y="40" width="48" height="48" fill="#16a34a" fill-opacity=".2" stroke="#16a34a" stroke-width="2"/>`;
  s += `<polygon points="205,40 223,22 271,22 253,40" fill="#16a34a" fill-opacity=".1" stroke="#16a34a" stroke-width="2"/>`;
  s += `<polygon points="253,40 271,22 271,70 253,88" fill="#16a34a" fill-opacity=".3" stroke="#16a34a" stroke-width="2"/>`;
  [[45, "x"], [135, "x²"], [235, "x³"]].forEach(([x, t]) => { s += `<text x="${x}" y="106" text-anchor="middle" font-size="19" font-weight="700" fill="currentColor">${t}</text>`; });
  [[45, "a length"], [135, "a square"], [235, "a cube"]].forEach(([x, t]) => { s += `<text x="${x}" y="125" text-anchor="middle" font-size="14" fill="currentColor">${t}</text>`; });
  return s + `</svg>`;
}

/* Algebra tiles: x² tiles are squares, x tiles are sticks (x long, 1 wide). */
function tiles(sq, st, label) {
  const W = sq * 38 + 16 + st * 16 + 6, H = 46;
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${label}" style="font-family:inherit">`;
  for (let i = 0; i < sq; i++) s += `<rect x="${6 + i * 38}" y="8" width="32" height="32" fill="${ORANGE}" fill-opacity=".25" stroke="${ORANGE}" stroke-width="2"/>`;
  const x0 = 6 + sq * 38 + 16;
  for (let j = 0; j < st; j++) s += `<rect x="${x0 + j * 16}" y="8" width="8" height="32" fill="${BLUE}" fill-opacity=".3" stroke="${BLUE}" stroke-width="2"/>`;
  return s + `</svg>`;
}

export default [
/* =================================================================== */
{
  id: "mat-4",
  subject: "maths",
  day: "2026-12-17",
  title: "Like terms: same letters, same powers",
  pic: "🧩",
  goal: "Know exactly when terms are like, and keep x, x² and x³ apart",
  skills: {
    "m-slip": "I can find the line where a slip happened",
    "m-like": "I can spot like terms",
    "m-power": "I can keep x, x² and x³ apart",
    "m-simp": "I can simplify by collecting like terms",
    "m-whylike": "I can explain why two terms are or aren't like terms",
    "m-neg": "I can expand a bracket with negatives",
    "m-letter": "I can expand with a letter outside the bracket",
  },
  passages: {
    p1: `<b>Question:</b> Simplify 9a − 4 + 2a − 3<br><br><b>Amy's working</b><br>Line 1: 9a + 2a − 4 − 3<br>Line 2: = 11a − 4 − 3<br>Line 3: = 11a − 1`,
    p2: `<b>Question:</b> Simplify 8m + 5 − 3m − 2<br><br><b>Raj's working</b><br>Line 1: 8m + 3m + 5 − 2<br>Line 2: = 11m + 3`,
  },
  steps: [
    { t: "learn", pic: "🔍", text: "Quick warm-up: finding the slip line was tricky last time.", more: "Check each line against the one above it. The slip is the first line that isn't equal." },
    { t: "mcq", skill: "m-slip", p: "p1", q: "Which line has Amy's slip?", c: ["Line 1", "Line 2", "Line 3"], a: 2,
      why: "−4 − 3 = −7, not −1. So the answer should be 11a − 7. Lines 1 and 2 are right.",
      notes: { "Line 1": "Line 1 moved each term with its sign: −4 and −3 are still negative. Look further down.",
        "Line 2": "9a + 2a = 11a, so line 2 is right. Look at what happens to −4 − 3." } },
    { t: "mcq", skill: "m-slip", p: "p2", q: "Which line has Raj's slip?", c: ["Line 1", "Line 2", "No slip"], a: 0,
      why: "In line 1 the −3m turned into +3m. A sign must move with its term.",
      notes: { "Line 2": "8m + 3m = 11m and 5 − 2 = 3, so line 2 follows from line 1. The slip is earlier.",
        "No slip": "Circle the terms in the question: +8m, +5, −3m, −2. Is the 3m still negative in line 1?" } },
    { t: "work", skill: "m-simp", q: "Do Raj's question properly. Simplify 8m + 5 − 3m − 2. Write one line at a time.", start: "8m+5-3m-2", ans: { expr: "5m+3", simp: true }, lines: 2,
      hint: "Line 1: move the m terms together. Keep the minus with the 3m.",
      why: "8m − 3m = 5m. 5 − 2 = 3. So 5m + 3.",
      notes: { "11m+3": "That's Raj's slip. The 3m has a minus in front of it.", "5m+7": "The 2 has a minus in front of it: 5 − 2.", "8m": "5m and 3 are not like terms, so they stay apart." } },

    { t: "learn", pic: "➖", text: "Second warm-up: negatives and letters outside a bracket were tricky yesterday.", more: "Negative × negative = positive. Negative × positive = negative. And x × x = x²." },
    { t: "mcq", skill: "m-neg", q: "What is −3 × (−4)?", c: ["−12", "12", "−7"], a: 1,
      why: "Two negatives multiplied give a positive: −3 × −4 = +12.",
      notes: { "−12": "Both numbers are negative. Negative × negative = positive.", "−7": "That is −3 + (−4). Here we multiply." } },
    { t: "type", skill: "m-neg", q: "Expand −2(x − 3)", ans: { expr: "-2x+6", simp: true },
      hint: "Multiply −2 by x, then −2 by −3. Negative × negative = positive.",
      why: "−2 × x = −2x. −2 × −3 = +6. So −2x + 6.",
      notes: { "-2x-6": "−2 × −3 is positive: +6.", "2x+6": "−2 × x is negative: −2x.", "-2x-3": "Multiply the 3 by −2 as well." } },
    { t: "type", skill: "m-letter", q: "Expand x(x + 5)", ans: { expr: "x^2+5x", simp: true },
      hint: "Multiply x by x, then x by 5. Type x² as x^2.",
      why: "x × x = x². x × 5 = 5x. So x² + 5x.",
      notes: { "x^2+5": "Multiply the 5 by x too: x × 5 = 5x.", "2x+5x": "x × x is x², not 2x.", "x+5x": "x × x is x², not x.", "7x": "x² and 5x are not like terms, so they stay apart." } },

    { t: "learn", pic: "🍎", text: "The rule: like terms have the same letters AND the same powers.", more: "Only like terms can be added or taken away." },
    { t: "learn", pic: "🏷️", text: "The number in front does NOT decide it. Look only at the letters and powers.", more: "4a and 9a ARE like. 4a and 4b are NOT like: the letters differ." },
    { t: "sort", skill: "m-like", q: "Cover the numbers. Look at the letters. Like terms or not?", bins: ["Like terms", "Not like terms"], items: [
      { x: "4a and 9a", b: 0, why: "Same letter, same power. The numbers in front can be different." },
      { x: "4a and 4b", b: 1, why: "Different letters. The same number in front doesn't make them like." },
      { x: "6y and y", b: 0, why: "y means 1y. Same letter, same power." },
      { x: "2x and 2", b: 1, why: "2 has no letter. 2x has an x." },
      { x: "7k and 7k²", b: 1, why: "Same number in front, but k² is a different power from k." },
    ] },
    { t: "mcq", skill: "m-like", q: "5p and 5q have the same number in front. Are they like terms?", c: ["No: p and q differ", "Yes: both have a 5", "Yes: both have one letter"], a: 0,
      why: "The letters decide it, not the number. p and q are different letters, so 5p and 5q stay apart.",
      notes: { "Yes: both have a 5": "The number in front doesn't decide it. Look at the letters: p and q.",
        "Yes: both have one letter": "They must be the SAME letter. p and q are different." } },
    { t: "type", skill: "m-simp", q: "Simplify 5y + y", ans: { expr: "6y", simp: true },
      hint: "y on its own means one y.",
      why: "5 y's and 1 more y make 6 y's: 6y.",
      notes: { "5y": "y on its own is 1y, so you have one more y.", "6y^2": "Adding keeps the power the same. No square appears.", "5y^2": "y + y is not y². Count the y's: 5 and 1 more." } },

    { t: "learn", pic: "🔢", text: "A term with no letter is a constant. All constants are like each other.", more: "7 and −2 collect: 7 − 2 = 5. But 7 and 7x do not." },
    { t: "type", skill: "m-like", q: "Simplify 6 + 3x − 2", ans: { expr: "3x+4", simp: true },
      hint: "The 6 and the −2 are both constants. Collect them.",
      why: "6 − 2 = 4. The 3x has no other x term, so it stays. 3x + 4.",
      notes: { "7x": "3x and 4 are not like terms: 4 has no letter.", "3x+8": "The 2 has a minus in front of it: 6 − 2.", "7": "The 3x doesn't vanish. It stays as its own term." } },
    { t: "learn", pic: "🔀", text: "The order of letters doesn't matter: ab = ba, because a × b = b × a.", more: "But ab and a are NOT like: ab has an extra b." },
    { t: "sort", skill: "m-like", q: "Like terms or not?", bins: ["Like terms", "Not like terms"], items: [
      { x: "7 and −2", b: 0, why: "Both are constants (plain numbers). Constants are like each other." },
      { x: "3ab and 3a", b: 1, why: "3ab has a b as well. The letters must match exactly." },
      { x: "5ba and 2ab", b: 0, why: "ba is the same as ab, because b × a = a × b." },
      { x: "−4 and 10", b: 0, why: "Both are constants. A minus sign doesn't change that." },
      { x: "xy and x", b: 1, why: "xy has a y as well. The letters must match exactly." },
      { x: "9 and 9x", b: 1, why: "9 has no letter. 9x has an x." },
      { x: "pq and qp", b: 0, why: "qp is the same as pq, because q × p = p × q." },
      { x: "2mn and 2m", b: 1, why: "2mn has an n as well. The same number in front doesn't help." },
    ] },
    { t: "type", skill: "m-simp", q: "Simplify 3ab + 5ba", ans: { expr: "8ab", simp: true },
      hint: "ba is the same kind of term as ab.",
      why: "ba = ab, so 3 ab's and 5 more ab's make 8ab.",
      notes: { "8a^2b^2": "Adding doesn't make squares. Count the ab's: 3 and 5 more.", "15ab": "This is adding: 3 + 5, not 3 × 5." } },
    { t: "mcq", skill: "m-like", q: "Odd one out: which is NOT like the others?", c: ["5x", "3xy", "yx", "−2xy"], a: 0,
      why: "3xy, yx and −2xy are all xy terms. 5x has no y.",
      notes: { "yx": "yx is the same as xy, so it is like 3xy and −2xy.", "−2xy": "The minus and the 2 don't matter. It is still an xy term.", "3xy": "3xy is like yx and −2xy: all are xy terms." } },
    { t: "mcq", skill: "m-like", q: "Odd one out: which is NOT like the others?", c: ["4c", "−6", "4", "10"], a: 0,
      why: "−6, 4 and 10 are constants. 4c has a letter.",
      notes: { "4": "4 is a constant, like −6 and 10. The 4 in front of 4c doesn't make them like.", "−6": "−6 is a constant, like 4 and 10. A negative constant is still a constant.", "10": "10 is a constant, like −6 and 4." } },

    { t: "learn", pic: shapes(), text: "x, x² and x³ are different kinds of thing.", more: "x is a length. x² is a square with side x. x³ is a cube with side x." },
    { t: "mcq", skill: "m-power", q: "Which one means the same as x²?", c: ["x × x", "x + x", "2 × x"], a: 0,
      why: "x² is x times x: the area of a square with side x.",
      notes: { "x + x": "x + x is 2x: two lengths end to end. x² is x times x.", "2 × x": "2 × x is 2x. The small 2 in x² means x times itself." } },
    { t: "learn", pic: tiles(4, 3, "4 square tiles and 3 stick tiles"), text: "4x² + 3x is 4 squares and 3 sticks. They can't join into one kind of tile.", more: "So 4x² + 3x is finished. It is NOT 7x²." },
    { t: "mcq", skill: "m-power", q: "Can 5x² + 2x be made shorter?", c: ["No, it's finished", "Yes, that makes 7x²", "Yes, that makes 7x"], a: 0,
      why: "x² and x are different powers, so 5x² and 2x are not like terms. 5x² + 2x is already simplified.",
      notes: { "Yes, that makes 7x²": "2x is 2 sticks, not 2 squares. It can't join the 5x².", "Yes, that makes 7x": "5x² is 5 squares, not 5 sticks. They can't join." } },
    { t: "sort", skill: "m-power", q: "Can they be collected?", bins: ["Collect", "Stay apart"], items: [
      { x: "x² and 3x²", b: 0, why: "Both are x². Same letter, same power." },
      { x: "x and x²", b: 1, why: "A length and a square: different powers." },
      { x: "2x³ and x³", b: 0, why: "Both are x³. Same letter, same power." },
      { x: "x² and x³", b: 1, why: "A square and a cube: different powers." },
      { x: "5x and 5x²", b: 1, why: "Same number in front, but different powers." },
      { x: "−x² and 4x²", b: 0, why: "Both are x². The minus stays with its term." },
    ] },
    { t: "type", skill: "m-power", q: "Simplify 2x² + 5x²", ans: { expr: "7x^2", simp: true },
      hint: "2 squares and 5 more squares. Type x² as x^2.",
      why: "2 x² tiles and 5 more x² tiles make 7 x² tiles: 7x².",
      notes: { "7x^4": "Adding keeps the power the same. Squares plus squares are still squares.", "10x^2": "This is adding: 2 + 5, not 2 × 5.", "7x": "The square doesn't vanish. You are counting x² tiles." } },
    { t: "type", skill: "m-power", q: "Simplify x³ + x³", ans: { expr: "2x^3", simp: true },
      hint: "One cube and one more cube. Type x³ as x^3.",
      why: "One x³ and one more x³ make two x³: 2x³.",
      notes: { "x^6": "Adding doesn't change the power. You have two cubes: 2x³.", "2x^6": "Keep the power the same when you add: x³ stays x³.", "x^3": "There are two x³ terms, not one." } },

    { t: "learn", pic: circled(["3x²", "+5x", "−x²", "−2x", "+4"], "the terms of 3x² + 5x − x² − 2x + 4 circled with their signs"), text: "A mix? Circle each term with its sign. Then group: x² terms, x terms, numbers.", more: "Each group collects on its own. Groups never join each other." },
    { t: "order", skill: "m-simp", q: "Put Noor's working in order. Simplify 3x² + 4x − x² + x", items: ["3x² + 4x − x² + x", "= 3x² − x² + 4x + x", "= 2x² + 5x"],
      why: "Start with the question. Then move like terms next to each other, signs and all. Then collect each group." },
    { t: "work", skill: "m-simp", q: "Simplify 3x² + 5x − x² − 2x + 4. Write one line at a time.", start: "3x^2+5x-x^2-2x+4", ans: { expr: "2x^2+3x+4", simp: true }, lines: 2,
      hint: "Type x² as x^2. Line 1: x² terms together, then x terms, then the number.",
      why: "3x² − x² = 2x². 5x − 2x = 3x. The 4 stays. So 2x² + 3x + 4.",
      notes: { "4x^2+3x+4": "The x² has a minus in front of it: 3x² − x².", "2x^2+7x+4": "The 2x has a minus in front of it: 5x − 2x.", "5x^2+4": "2x² and 3x are not like terms, so they stay apart." } },
    { t: "work", skill: "m-simp", q: "Simplify 4x² − 3x + 2x² + 7x − 5. Write one line at a time.", start: "4x^2-3x+2x^2+7x-5", ans: { expr: "6x^2+4x-5", simp: true }, lines: 2,
      hint: "Circle each term with its sign first. The 3x is negative.",
      why: "4x² + 2x² = 6x². −3x + 7x = 4x. The −5 stays. So 6x² + 4x − 5.",
      notes: { "6x^2-4x-5": "Start at −3 and go up 7.", "10x^2-5": "6x² and 4x are not like terms, so they stay apart.", "6x^2+4x+5": "The 5 has a minus in front of it." } },
    { t: "work", skill: "m-power", q: "Simplify 5x³ + 2x² − 3x³ + x². Write one line at a time.", start: "5x^3+2x^2-3x^3+x^2", ans: { expr: "2x^3+3x^2", simp: true }, lines: 2,
      hint: "Type x³ as x^3. Cubes go with cubes, squares go with squares.",
      why: "5x³ − 3x³ = 2x³. 2x² + x² = 3x². So 2x³ + 3x².",
      notes: { "5x^3": "2x³ and 3x² are not like terms: a cube and a square stay apart.", "2x^3+2x^2": "x² on its own means one x². 2x² + x² is 3x².", "8x^3+3x^2": "The 3x³ has a minus in front of it." } },
    { t: "write", skill: "m-whylike", q: "Ali says 4x² + 3x = 7x². Explain why he is wrong.", keys: ["like terms", "power"],
      coach: { kind: "explain",
        facts: ["Like terms have the same letters and the same powers.", "x² and x have different powers, so 4x² and 3x are not like terms.",
          "Only like terms can be added together.", "4x² + 3x is already fully simplified.", "Check with x = 2: 4x² + 3x = 16 + 6 = 22, but 7x² = 28."],
        model: "He is wrong because 4x² and 3x are not like terms, since x² and x have different powers, so they can't be added and 4x² + 3x is already simplified." },
      parts: [{ k: "explain", label: "Explain", hint: "One sentence. Use the words like terms and power.", start: "He is wrong because " }] },
    { t: "type", skill: "m-simp", q: "Simplify 6ab − 2ba + 3a", ans: { expr: "4ab+3a", simp: true },
      hint: "ba is an ab term. 3a has no b.",
      why: "6ab − 2ba = 4ab. 3a is not like ab, so it stays. 4ab + 3a.",
      notes: { "7ab": "3a has no b, so it can't join the ab terms.", "8ab+3a": "The 2ba has a minus in front of it. Take it away.", "4ab": "Don't drop the 3a. It stays as its own term." } },
    { t: "work", skill: "m-simp", q: "Simplify a² + 2a + 7 − 5a − 9. Write one line at a time.", start: "a^2+2a+7-5a-9", ans: { expr: "a^2-3a-2", simp: true }, lines: 2,
      hint: "Three groups: the a², the a terms and the numbers.",
      why: "a² stays. 2a − 5a = −3a. 7 − 9 = −2. So a² − 3a − 2.",
      notes: { "a^2-3a+2": "Start at 7 and take away 9. You go below zero.", "a^2+7a-2": "The 5a has a minus in front of it.", "-2a-2": "a² is not like a. It stays on its own.", "a^2-3a-16": "The 7 is positive: 7 − 9." } },
    { t: "check" },
    { t: "learn", pic: "🏁", text: "Like terms: same letters, same powers. The number in front doesn't matter.", more: "Constants go together. x, x² and x³ never join each other." },
  ],
},

/* =================================================================== */
{
  id: "mat-5",
  subject: "maths",
  day: "2026-12-21",
  title: "Expand and simplify",
  pic: "🔲",
  goal: "Expand brackets with the grid, including negatives, then collect",
  skills: {
    "m-like": "I can spot like terms",
    "m-grid": "I can use a grid to expand a bracket",
    "m-neg": "I can expand a bracket with negatives",
    "m-letter": "I can expand with a letter outside the bracket",
    "m-expsimp": "I can expand two brackets and simplify",
    "m-slip": "I can find the line where a slip happened",
  },
  passages: {
    p1: `<b>Question:</b> Expand and simplify 6(x − 1) − 2(x − 4)<br><br><b>Finn's working</b><br>Line 1: 6x − 6 − 2x − 8<br>Line 2: = 4x − 14`,
    p2: `<b>Question:</b> Expand and simplify 3(2x + 1) + 4(x − 2)<br><br><b>Ella's working</b><br>Line 1: 6x + 3 + 4x − 8<br>Line 2: = 10x + 5`,
  },
  steps: [
    { t: "learn", pic: "🧩", text: "Quick warm-up: like terms. Same letters, same powers.", more: "The number in front doesn't matter. Constants are like each other." },
    { t: "sort", skill: "m-like", q: "Like terms or not?", bins: ["Like terms", "Not like terms"], items: [
      { x: "6m and 6n", b: 1, why: "Different letters. The same number in front doesn't make them like." },
      { x: "2pq and 2p", b: 1, why: "2pq has a q as well. The letters must match exactly." },
      { x: "−5 and 8", b: 0, why: "Both are constants, so they are like terms." },
      { x: "3k² and k²", b: 0, why: "Same letter, same power: both are k²." },
      { x: "4x² and 4x", b: 1, why: "Same number in front, but different powers." },
    ] },
    { t: "type", skill: "m-like", q: "Simplify 3y² + y² + 2y", ans: { expr: "4y^2+2y", simp: true },
      hint: "Type y² as y^2. Only the y² terms collect.",
      why: "3y² + y² = 4y². 2y is a different power, so it stays. 4y² + 2y.",
      notes: { "6y^2": "2y is not a y² term, so it can't join the y² terms.", "4y^4+2y": "Adding keeps the power the same: y² stays y².", "3y^2+3y": "y² is not like y. The y² joins the 3y², not the 2y." } },

    { t: "learn", pic: grid("3", ["x", "+4"], ["3x", "12"], "area grid: 3x and 12"), text: "A number touching a bracket multiplies everything inside. Use the area grid: one box per term.", more: "Box 1: 3 × x = 3x. Box 2: 3 × 4 = 12. So 3(x + 4) = 3x + 12." },
    { t: "type", skill: "m-grid", pic: grid("4", ["x", "+5"], ["?", "?"], "area grid for 4 times x plus 5"), q: "Expand 4(x + 5)", ans: { expr: "4x+20", simp: true },
      hint: "Fill both boxes: 4 times the top of each box.",
      why: "Box 1: 4 × x = 4x. Box 2: 4 × 5 = 20. So 4x + 20.",
      notes: { "4x+5": "Only the x got multiplied. The 4 multiplies the 5 as well.", "4x+9": "Box 2 is 4 × 5, not 4 + 5." } },
    { t: "type", skill: "m-grid", pic: grid("3", ["2a", "+7"], ["?", "?"], "area grid for 3 times 2a plus 7"), q: "Expand 3(2a + 7)", ans: { expr: "6a+21", simp: true },
      hint: "Box 1: multiply the numbers 3 and 2, and keep the a.",
      why: "Box 1: 3 × 2a = 6a. Box 2: 3 × 7 = 21. So 6a + 21.",
      notes: { "6a+7": "Only the first term got multiplied. The 3 multiplies the 7 as well.", "5a+21": "Box 1 is 3 × 2a. Multiply 3 by 2, don't add.", "6a+10": "Box 2 is 3 × 7, not 3 + 7." } },

    { t: "learn", pic: grid("4", ["x", "−3"], ["4x", "−12"], "area grid: 4x and minus 12"), text: "A minus inside goes on top with its term. Box 2 is 4 × (−3) = −12.", more: "So 4(x − 3) = 4x − 12." },
    { t: "type", skill: "m-neg", pic: grid("5", ["y", "−2"], ["?", "?"], "area grid for 5 times y minus 2"), q: "Expand 5(y − 2)", ans: { expr: "5y-10", simp: true },
      hint: "The top of box 2 is −2. Keep the minus.",
      why: "Box 1: 5 × y = 5y. Box 2: 5 × (−2) = −10. So 5y − 10.",
      notes: { "5y-2": "Only the y got multiplied. The 5 multiplies the −2 as well.", "5y+10": "Box 2 is 5 × (−2). Different signs give a negative." } },
    { t: "type", skill: "m-neg", q: "Expand 3(x − 7)", ans: { expr: "3x-21", simp: true },
      hint: "Picture the grid: 3 on the left, x and −7 on top.",
      why: "Box 1: 3 × x = 3x. Box 2: 3 × (−7) = −21. So 3x − 21.",
      notes: { "3x-7": "The 3 multiplies the −7 as well.", "3x+21": "Box 2 is 3 × (−7). Different signs give a negative.", "3x-4": "Box 2 is 3 × (−7), not 3 − 7." } },

    { t: "learn", pic: grid("−2", ["x", "−3"], ["−2x", "+6"], "area grid: minus 2x and plus 6"), text: "A negative outside multiplies every box. −2 × x = −2x. −2 × (−3) = +6.", more: "Same signs give a positive. Different signs give a negative." },
    { t: "type", skill: "m-neg", q: "Work out −2 × (−3)", ans: { num: 6 },
      hint: "Same signs give a positive.",
      why: "Two negatives multiplied give a positive: 6.",
      notes: { "-6": "Both numbers are negative. Same signs give a positive.", "-5": "That adds −2 and −3. A box in the grid multiplies." } },
    { t: "type", skill: "m-neg", pic: grid("−2", ["x", "−3"], ["?", "?"], "area grid for minus 2 times x minus 3"), q: "Expand −2(x − 3)", ans: { expr: "-2x+6", simp: true },
      hint: "Do each box on its own, then check its sign.",
      why: "Box 1: −2 × x = −2x. Box 2: −2 × (−3) = +6. So −2x + 6.",
      notes: { "-2x-6": "Check box 2: −2 × (−3). Same signs give a positive.", "2x+6": "Check box 1: −2 × x. Different signs give a negative.", "-2x-3": "The −2 multiplies the −3 as well." } },
    { t: "type", skill: "m-neg", pic: grid("−4", ["x", "+2"], ["?", "?"], "area grid for minus 4 times x plus 2"), q: "Expand −4(x + 2)", ans: { expr: "-4x-8", simp: true },
      hint: "−4 multiplies both boxes. Think about the sign in each.",
      why: "Box 1: −4 × x = −4x. Box 2: −4 × 2 = −8. So −4x − 8.",
      notes: { "-4x+8": "Box 2 is −4 × 2. Different signs give a negative.", "-4x+2": "The −4 multiplies the 2 as well.", "4x-8": "Box 1 is −4 × x. Different signs give a negative." } },

    { t: "learn", pic: grid("−1", ["x", "−5"], ["−x", "+5"], "area grid: minus x and plus 5"), text: "A minus on its own in front of a bracket means −1. So −(x − 5) = −1(x − 5).", more: "Box 1: −1 × x = −x. Box 2: −1 × (−5) = +5." },
    { t: "type", skill: "m-neg", q: "Expand −(x − 5)", ans: { expr: "-x+5", simp: true },
      hint: "Put −1 on the left of the grid.",
      why: "Box 1: −1 × x = −x. Box 2: −1 × (−5) = +5. So −x + 5.",
      notes: { "-x-5": "Box 2 is −1 × (−5). Same signs give a positive.", "x-5": "The minus in front multiplies every term, so x becomes −x.", "x+5": "Box 1 is −1 × x, which is −x." } },
    { t: "mcq", skill: "m-slip", q: "Mo writes −3(x − 4) = −3x − 12. Which part is wrong?", c: ["Box 2: it should be +12", "Box 1: it should be +3x", "Nothing: both are right"], a: 0,
      why: "Box 2 is −3 × (−4). Same signs give a positive, so +12. −3(x − 4) = −3x + 12.",
      notes: { "Box 1: it should be +3x": "Box 1 is −3 × x. Different signs give a negative, so −3x is right.",
        "Nothing: both are right": "Try x = 0: −3(0 − 4) = 12, but −3 × 0 − 12 = −12. Something went wrong." } },

    { t: "learn", pic: grid("x", ["x", "+5"], ["x²", "5x"], "area grid: x squared and 5x"), text: "A letter outside works the same way. Box 1: x × x = x². Box 2: x × 5 = 5x.", more: "So x(x + 5) = x² + 5x." },
    { t: "type", skill: "m-letter", pic: grid("x", ["x", "−4"], ["?", "?"], "area grid for x times x minus 4"), q: "Expand x(x − 4)", ans: { expr: "x^2-4x", simp: true },
      hint: "A letter times itself is squared. Type x² as x^2.",
      why: "Box 1: x × x = x². Box 2: x × (−4) = −4x. So x² − 4x.",
      notes: { "x^2-4": "The x outside multiplies the −4 as well: x × (−4) = −4x.", "x^2+4x": "Box 2 is x × (−4). Different signs give a negative.", "2x-4x": "x × x is x², not 2x." } },
    { t: "type", skill: "m-letter", pic: grid("2x", ["x", "+3"], ["?", "?"], "area grid for 2x times x plus 3"), q: "Expand 2x(x + 3)", ans: { expr: "2x^2+6x", simp: true },
      hint: "Box 1: 2x × x. Box 2: 2x × 3. Multiply the numbers, then the letters.",
      why: "Box 1: 2x × x = 2x². Box 2: 2x × 3 = 6x. So 2x² + 6x.",
      notes: { "2x^2+3": "The 2x multiplies the 3 as well.", "2x^2+3x": "Box 2 is 2x × 3. Multiply the 2 and the 3: 6x.", "2x+6x": "Box 1 is 2x × x. x × x makes x², so 2x²." } },

    { t: "learn", pic: working(["4(x + 3) + 2(x − 5)", "= 4x + 12 + 2x − 10", "= 6x + 2"], "expand then collect"), text: "Two brackets? Line 1: expand each bracket with its own grid. Line 2: collect like terms." },
    { t: "order", skill: "m-expsimp", q: "Put the working in order. Expand and simplify 2(x + 5) + 3(x − 2)", items: ["2(x + 5) + 3(x − 2)", "= 2x + 10 + 3x − 6", "= 5x + 4"],
      why: "Start with the question. Line 1 expands both brackets. Line 2 collects: 2x + 3x = 5x and 10 − 6 = 4." },
    { t: "work", skill: "m-expsimp", q: "Expand and simplify 3(x + 4) + 2(x − 1). Write one line at a time.", start: "3(x+4)+2(x-1)", ans: { expr: "5x+10", simp: true }, lines: 2,
      hint: "Line 1: expand both brackets, keeping each sign. Line 2: collect the x terms and the numbers.",
      why: "3x + 12 + 2x − 2. Then 3x + 2x = 5x and 12 − 2 = 10. So 5x + 10.",
      notes: { "5x+11": "The 2 multiplies the −1 as well: 2 × (−1) = −2.", "5x+14": "Check 2 × (−1). Different signs give a negative.", "5x+3": "Each grid has two boxes. Multiply the numbers inside too." } },
    { t: "work", skill: "m-expsimp", q: "Expand and simplify 5(a − 2) − 2(a + 3). Write one line at a time.", start: "5(a-2)-2(a+3)", ans: { expr: "3a-16", simp: true }, lines: 2,
      hint: "The second grid has −2 on the left. It multiplies both boxes.",
      why: "5a − 10 − 2a − 6. Then 5a − 2a = 3a and −10 − 6 = −16. So 3a − 16.",
      notes: { "3a-4": "−2 × 3 is −6. Different signs give a negative.", "3a-13": "The −2 multiplies the 3 as well.", "7a-16": "−2 × a is −2a. Different signs give a negative." } },

    { t: "learn", pic: "🔍", text: "Spot the slip: most slips happen in a box with a negative.", more: "Check each box's sign before you collect." },
    { t: "mcq", skill: "m-slip", p: "p1", q: "Which line has Finn's slip?", c: ["Line 1", "Line 2", "No slip"], a: 0,
      why: "−2 × (−4) = +8, not −8. Line 1 should be 6x − 6 − 2x + 8.",
      notes: { "Line 2": "6x − 2x = 4x and −6 − 8 = −14, so line 2 follows from line 1. Look at −2 × (−4).",
        "No slip": "Try x = 1: 6(0) − 2(−3) = 6, but 4 − 14 = −10. Something went wrong." } },
    { t: "work", skill: "m-expsimp", q: "Do Finn's question properly. Expand and simplify 6(x − 1) − 2(x − 4)", start: "6(x-1)-2(x-4)", ans: { expr: "4x+2", simp: true }, lines: 2,
      hint: "Second grid: −2 on the left, x and −4 on top. Same signs give a positive.",
      why: "6x − 6 − 2x + 8. Then 6x − 2x = 4x and −6 + 8 = 2. So 4x + 2.",
      notes: { "4x-14": "That's Finn's slip. −2 × (−4) is +8.", "4x-10": "The −2 multiplies the −4 as well." } },
    { t: "mcq", skill: "m-slip", p: "p2", q: "Which line has Ella's slip?", c: ["Line 1", "Line 2", "No slip"], a: 1,
      why: "3 − 8 = −5, not +5. Line 1 is right, so the answer should be 10x − 5.",
      notes: { "Line 1": "3 × 2x = 6x, 3 × 1 = 3, 4 × x = 4x and 4 × (−2) = −8. Line 1 is right.",
        "No slip": "Try x = 1: 3(3) + 4(−1) = 5, but 10 + 5 = 15. Something went wrong." } },
    { t: "work", skill: "m-expsimp", q: "Expand and simplify x(x + 3) + 2(x − 5). Write one line at a time.", start: "x(x+3)+2(x-5)", ans: { expr: "x^2+5x-10", simp: true }, lines: 2,
      hint: "First grid: x on the left. Second grid: 2 on the left. Type x² as x^2.",
      why: "x² + 3x + 2x − 10. Then 3x + 2x = 5x. So x² + 5x − 10.",
      notes: { "x^2+5x-5": "The 2 multiplies the −5 as well.", "x^2+5x+10": "2 × (−5) is −10. Different signs give a negative.", "6x^2-10": "x² and 5x are not like terms, so they stay apart." } },

    { t: "learn", pic: grid("−2", ["x", "−3"], ["−2x", "+6"], "area grid: minus 2x and plus 6"), text: "Careful! In 7 − 2(x − 3), only the −2 touches the bracket. The 7 waits.", more: "Expand −2(x − 3) first. Then collect with the 7." },
    { t: "work", skill: "m-neg", q: "Expand and simplify 7 − 2(x − 3). Write one line at a time.", start: "7-2(x-3)", ans: { expr: "13-2x", simp: true }, lines: 2,
      hint: "Line 1: 7, then the two boxes of −2(x − 3). Line 2: collect the numbers.",
      why: "7 − 2x + 6. Then 7 + 6 = 13. So 13 − 2x (or −2x + 13).",
      notes: { "5(x-3)": "Don't work out 7 − 2 first. Only the −2 multiplies the bracket.", "5x-15": "Don't work out 7 − 2 first. Only the −2 multiplies the bracket.", "1-2x": "−2 × (−3) is +6. Same signs give a positive.", "4-2x": "The −2 multiplies the −3 as well." } },
    { t: "write", skill: "m-slip", q: "Jo writes −2(x − 3) = −2x − 6. Explain Jo's slip.", keys: ["box 2", "positive"],
      coach: { kind: "explain",
        facts: ["The −2 multiplies every term in the bracket.", "Box 1: −2 × x = −2x. This box is right.",
          "Box 2: −2 × (−3) = +6, because same signs give a positive.", "So −2(x − 3) = −2x + 6.", "Jo's box 2 has the wrong sign: Jo wrote −6."],
        model: "Jo's slip is in box 2, because −2 × (−3) is +6 not −6, since two negatives give a positive, so the answer is −2x + 6." },
      parts: [{ k: "explain", label: "Explain", hint: "One sentence. Say which box is wrong and why. Use the word positive.", start: "Jo's slip is " }] },
    { t: "check" },
    { t: "learn", pic: "🏁", text: "The grid: one box for each term. Multiply every box, check each sign, then collect.", more: "Same signs give a positive. Different signs give a negative." },
  ],
},

/* =================================================================== */
{
  id: "mat-6",
  subject: "maths",
  day: "2026-12-22",
  title: "Exam practice: every line counts",
  pic: "📝",
  goal: "Substitute, simplify and expand, showing every line like in the exam",
  skills: {
    "m-sub": "I can swap a letter for a number and show each step",
    "m-subneg": "I can substitute a negative number, using brackets",
    "m-simp": "I can simplify by collecting like terms",
    "m-neg": "I can expand a bracket with negatives",
    "m-expsimp": "I can expand two brackets and simplify",
    "m-marks": "I can say why working earns marks",
  },
  passages: {
    p1: `<b>Question:</b> x = −2. Find x² + 4<br><br><b>Sara's working</b><br>Line 1: −2² + 4<br>Line 2: = −4 + 4<br>Line 3: = 0`,
    p2: `<b>Question:</b> Expand and simplify 2(x + 3) + 4(x − 1)<br><br><b>Lia's answer</b><br>${working(["2x + 6 + 4x − 4", "= 6x + 10"], "Lia's working")}<br><b>Jay's answer</b><br>6x + 10`,
  },
  steps: [
    { t: "learn", pic: "🎒", text: "Quick warm-up: substitution with working lost marks last time.", more: "Line 1 swaps the letter for its number, in brackets. Then one step per line. Multiply before you add or take away." },
    { t: "order", skill: "m-sub", q: "Put the working in order. n = 7. Find 20 − 2n", items: ["20 − 2 × (7)", "= 20 − 14", "= 6"],
      why: "Line 1 swaps n for (7). Line 2 does the × first: 2 × 7 = 14. Line 3 takes away: 20 − 14 = 6." },
    { t: "work", skill: "m-sub", q: "n = 5. Find 30 − 4n. Line 1: swap n for (5). Then one step per line.", start: "30-4*(5)", ans: { expr: "10", simp: true }, lines: 3,
      hint: "Line 1 is 30 − 4 × (5). Line 2: do the × first.",
      why: "30 − 4 × (5) = 30 − 20 = 10.",
      notes: { "130": "That works out 30 − 4 first. Multiply before you take away.", "21": "4n means 4 × n. Multiply the 4 and the 5." } },

    { t: "learn", pic: "🧤", text: "Substituting a negative number? Always put it in brackets.", more: "If x = −2, then 3x becomes 3 × (−2) = −6." },
    { t: "type", skill: "m-subneg", q: "x = −2. Find 3x + 10", ans: { num: 4 },
      hint: "Write 3 × (−2) + 10 first. Different signs give a negative.",
      why: "3 × (−2) + 10 = −6 + 10 = 4.",
      notes: { "16": "3 × (−2) is −6, not +6. Different signs give a negative.", "-16": "3 × (−2) is −6. Then −6 + 10: start at −6 and go up 10." } },
    { t: "type", skill: "m-subneg", q: "y = −3. Find 5 − 2y", ans: { num: 11 },
      hint: "Write 5 − 2 × (−3). Taking away a negative is the same as adding.",
      why: "5 − 2 × (−3) = 5 − (−6) = 5 + 6 = 11.",
      notes: { "-1": "2 × (−3) = −6, and 5 − (−6) = 5 + 6. Taking away a negative adds." } },

    { t: "learn", pic: "🟧", text: "x² means x × x. If x = −3, then x² = (−3) × (−3) = 9.", more: "Same signs give a positive. Always write the brackets: (−3)²." },
    { t: "mcq", skill: "m-subneg", q: "What is (−3)²?", c: ["9", "−9", "−6"], a: 0,
      why: "(−3)² = (−3) × (−3). Same signs give a positive, so 9.",
      notes: { "−9": "(−3)² is (−3) × (−3). Same signs give a positive.", "−6": "Squaring means multiplying by itself, not by 2." } },
    { t: "learn", pic: working(["(−3)² + 2 × (−3)", "= 9 + (−6)", "= 3"], "x equals minus 3, x squared plus 2x, worked line by line"), text: "x = −3. Find x² + 2x. Line 1 swaps every x for (−3).", more: "Line 2 does the square and the ×. Line 3 adds." },
    { t: "work", skill: "m-subneg", q: "x = −2. Find x² + 3x. Line 1: swap every x for (−2). Then one step per line.", start: "(-2)^2+3*(-2)", ans: { expr: "-2", simp: true }, lines: 3,
      hint: "Line 1: (−2)² + 3 × (−2). Type ² as ^2. Line 2: work out each part.",
      why: "(−2)² + 3 × (−2) = 4 + (−6) = −2.",
      notes: { "-2^2+3*(-2)": "Put the −2 in brackets: (−2)². Without brackets, −2² means −4.", "-10": "(−2)² is (−2) × (−2) = +4, not −4.", "10": "3 × (−2) is −6. Different signs give a negative.", "2": "(−2)² is +4, and 3 × (−2) is −6." } },
    { t: "type", skill: "m-sub", q: "a = 4. Find a² − 5", ans: { num: 11 },
      hint: "a² is a × a. Write (4)² − 5 first.",
      why: "(4)² − 5 = 16 − 5 = 11.",
      notes: { "3": "a² is 4 × 4 = 16, not 4 × 2.", "-1": "a² is 4 × 4, not just 4." } },
    { t: "work", skill: "m-subneg", q: "p = −1. Find 4p² + 3p. Line 1: swap every p for (−1). Then one step per line.", start: "4*(-1)^2+3*(-1)", ans: { expr: "1", simp: true }, lines: 3,
      hint: "Line 1: 4 × (−1)² + 3 × (−1). Do the square first, then the ×.",
      why: "4 × (−1)² + 3 × (−1) = 4 × 1 + (−3) = 4 − 3 = 1.",
      notes: { "-7": "(−1)² is (−1) × (−1) = +1, so 4p² is 4.", "7": "3 × (−1) is −3. Different signs give a negative.", "13": "Square only the p, not the 4: 4p² means 4 × p²." } },
    { t: "type", skill: "m-sub", q: "a = 5 and b = −2. Find 3a + 4b", ans: { num: 7 },
      hint: "Write 3 × (5) + 4 × (−2) first.",
      why: "3 × (5) + 4 × (−2) = 15 + (−8) = 7.",
      notes: { "23": "4 × (−2) is −8. Different signs give a negative." } },

    { t: "learn", pic: circled(["5x²", "−3x", "+4", "−2x²", "+7x", "−9"], "the terms of 5x² − 3x + 4 − 2x² + 7x − 9 circled with their signs"), text: "Simplify: circle each term with its sign, group the like terms, then collect.", more: "x² terms, x terms and numbers each make their own group." },
    { t: "work", skill: "m-simp", q: "Simplify 5x² − 3x + 4 − 2x² + 7x − 9. Write one line at a time.", start: "5x^2-3x+4-2x^2+7x-9", ans: { expr: "3x^2+4x-5", simp: true }, lines: 2,
      hint: "Type x² as x^2. Line 1: x² terms together, then x terms, then numbers.",
      why: "5x² − 2x² = 3x². −3x + 7x = 4x. 4 − 9 = −5. So 3x² + 4x − 5.",
      notes: { "7x^2+4x-5": "The 2x² has a minus in front of it: 5x² − 2x².", "3x^2-10x-5": "Start at −3 and go up 7.", "3x^2+4x+13": "The 9 has a minus in front of it: 4 − 9.", "7x^2-5": "3x² and 4x are not like terms, so they stay apart." } },
    { t: "type", skill: "m-simp", q: "Simplify 4ab − 7 + 2ba + 10", ans: { expr: "6ab+3", simp: true },
      hint: "ba is an ab term. The numbers make their own group.",
      why: "4ab + 2ba = 6ab. −7 + 10 = 3. So 6ab + 3.",
      notes: { "9ab": "3 has no letters, so it can't join the ab terms.", "6ab+17": "The 7 has a minus in front of it: −7 + 10.", "2ab+3": "The 2ba has a plus in front of it, so it is added." } },
    { t: "mcq", skill: "m-simp", q: "Which one is fully simplified?", c: ["4x² + x", "3x + 2x", "x² + x²"], a: 0,
      why: "4x² and x are different powers, so they can't be collected. The other two can.",
      notes: { "3x + 2x": "3x and 2x are like terms. They collect to 5x.", "x² + x²": "Both are x² terms. They collect to 2x²." } },

    { t: "learn", pic: grid("−3", ["x", "−4"], ["−3x", "+12"], "area grid: minus 3x and plus 12"), text: "Expand: one box per term. Multiply, then check each sign.", more: "−3 × (−4) = +12: same signs give a positive." },
    { t: "type", skill: "m-neg", q: "Expand −6(x − 3)", ans: { expr: "-6x+18", simp: true },
      hint: "Picture the grid: −6 on the left, x and −3 on top.",
      why: "Box 1: −6 × x = −6x. Box 2: −6 × (−3) = +18. So −6x + 18.",
      notes: { "-6x-18": "Box 2 is −6 × (−3). Same signs give a positive.", "-6x-3": "The −6 multiplies the −3 as well.", "6x+18": "Box 1 is −6 × x. Different signs give a negative." } },
    { t: "work", skill: "m-expsimp", q: "Expand and simplify 4(2x − 3) − 5(x − 2). Write one line at a time.", start: "4(2x-3)-5(x-2)", ans: { expr: "3x-2", simp: true }, lines: 2,
      hint: "Two grids: 4 on the left of the first, −5 on the left of the second.",
      why: "8x − 12 − 5x + 10. Then 8x − 5x = 3x and −12 + 10 = −2. So 3x − 2.",
      notes: { "3x-22": "−5 × (−2) is +10. Same signs give a positive.", "3x-10": "The −5 multiplies the −2 as well: −5 × (−2) = +10.", "13x-2": "−5 × x is −5x. Different signs give a negative." } },
    { t: "work", skill: "m-expsimp", q: "Expand and simplify x(x − 2) − 3(x + 1). Write one line at a time.", start: "x(x-2)-3(x+1)", ans: { expr: "x^2-5x-3", simp: true }, lines: 2,
      hint: "First grid: x on the left. Second grid: −3 on the left. Type x² as x^2.",
      why: "x² − 2x − 3x − 3. Then −2x − 3x = −5x. So x² − 5x − 3.",
      notes: { "x^2-5x+3": "−3 × 1 is −3. Different signs give a negative.", "x^2+x-3": "−3 × x is −3x, so you have −2x − 3x." } },

    { t: "mcq", skill: "m-subneg", p: "p1", q: "Which line has Sara's slip?", c: ["Line 1", "Line 2", "Line 3"], a: 0,
      why: "Line 1 is missing the brackets. It should be (−2)² + 4 = 4 + 4 = 8.",
      notes: { "Line 2": "Without brackets, −2² means −(2 × 2) = −4. So line 2 follows from line 1. The slip is the missing brackets.",
        "Line 3": "−4 + 4 = 0, so line 3 follows from line 2. Look further up." } },
    { t: "work", skill: "m-subneg", q: "Do Sara's question properly. x = −2. Find x² + 4", start: "(-2)^2+4", ans: { expr: "8", simp: true }, lines: 3,
      hint: "Line 1: (−2)² + 4. Brackets first!",
      why: "(−2)² + 4 = 4 + 4 = 8.",
      notes: { "0": "That's Sara's slip. Put the −2 in brackets: (−2)² is (−2) × (−2) = +4." } },

    { t: "learn", pic: "🎯", text: "In MYP maths, criterion A gives marks for a correct method and for a correct answer.", more: "Correct lines show your method, so they can still earn marks if you slip later." },
    { t: "mcq", skill: "m-marks", p: "p2", q: "Both answers are wrong. Who can earn more marks?", c: ["Lia", "Jay", "They earn the same"], a: 0,
      why: "Lia's line 1 is right, so it shows a correct method. Jay's bare wrong answer shows no method.",
      notes: { "Jay": "Jay's answer is wrong, and there is nothing else to mark.",
        "They earn the same": "Their answers match, but Lia's line 1 shows a correct method. Method marks are for that." } },
    { t: "write", skill: "m-marks", q: "Lia and Jay both got 6x + 10. Explain why Lia can earn more marks.", keys: ["method", "marks"],
      coach: { kind: "explain",
        facts: ["Criterion A gives marks for a correct method and for a correct answer.", "Lia's line 1, 2x + 6 + 4x − 4, is correct, so it shows a correct method.",
          "Lia's slip is in line 2: 6 − 4 is 2, so the right answer is 6x + 2.", "Jay wrote only the wrong answer, so there is no method to mark.",
          "A wrong answer with no working earns nothing."],
        model: "Lia can earn more marks because her line 1 shows a correct method, which earns method marks even though she slipped in line 2, but Jay's bare wrong answer shows no method." },
      parts: [{ k: "explain", label: "Explain", hint: "One sentence. Use the words method and marks.", start: "Lia can earn more marks because " }] },

    { t: "work", skill: "m-expsimp", q: "Exam-style: expand and simplify 3(x² + 2x) − x(x + 4). Write one line at a time.", start: "3(x^2+2x)-x(x+4)", ans: { expr: "2x^2+2x", simp: true }, lines: 2,
      hint: "Two grids: 3 on the left of the first, −x on the left of the second.",
      why: "3x² + 6x − x² − 4x. Then 3x² − x² = 2x² and 6x − 4x = 2x. So 2x² + 2x.",
      notes: { "2x^2+10x": "−x × 4 is −4x. Different signs give a negative.", "4x^2+2x": "−x × x is −x². Different signs give a negative.", "4x^2": "2x² and 2x are not like terms, so they stay apart." } },
    { t: "work", skill: "m-subneg", q: "Now use that answer. x = −1. Find 2x² + 2x. Line 1: swap every x for (−1).", start: "2*(-1)^2+2*(-1)", ans: { expr: "0", simp: true }, lines: 3,
      hint: "Line 1: 2 × (−1)² + 2 × (−1). Square first, then multiply.",
      why: "2 × (−1)² + 2 × (−1) = 2 × 1 + (−2) = 2 − 2 = 0.",
      notes: { "-4": "(−1)² = +1, so 2x² is 2 × 1 = 2.", "4": "2 × (−1) is −2. Different signs give a negative." } },
    { t: "check" },
    { t: "learn", pic: "🏁", text: "Negatives go in brackets. Square before you multiply. One step per line.", more: "Every correct line can earn marks on 28 January." },
  ],
},
];
