/* Holiday Practice, test 1: maths (Friday 18 December 2026).
   Tests what Oliver worked on this week: mat-1 (working, slips, substitution), mat-2 (like terms, signs, x and x²),
   mat-3 (expanding brackets with the grid) and, more lightly, mat-4 (same letters, same powers; x, x² and x³).
   Weighted towards his gaps: like terms (same number but different letters, constants, ab and a, y² and y²,
   4x² + 3x left as it is) and signs. Lots of `work` steps, because his algebra exam on 28 January marks written working.
   All questions are new (new numbers and letters), at the same level as the activities.
   Expressions in start, ans.expr and notes keys are plain ASCII (x^2 for x squared) so the checker can read them. */

/* ---- small inline picture (copied from round 1) ---- */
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

export default [{
  id: "mat-t1",
  subject: "maths",
  day: "2026-12-18",
  test: true,
  title: "Week 1 test: like terms, substituting and brackets",
  pic: "📝",
  goal: "Show what you can do from this week, with your working one line at a time",
  skills: {
    "m-like": "I can spot like terms",
    "m-sign": "I can keep each sign with its term",
    "m-power": "I can keep x, x² and x³ apart",
    "m-slip": "I can find the line where a slip happened",
    "m-sub": "I can swap a letter for a number and show each step",
    "m-neg": "I can expand a bracket with negatives",
    "m-expsimp": "I can expand two brackets and simplify",
  },
  passages: {
    p1: `<b>Question:</b> Simplify 7y − 3 − 2y + 9<br><br><b>Mo's working</b><br>Line 1: 7y − 2y − 3 + 9<br>Line 2: = 5y − 3 + 9<br>Line 3: = 5y − 12`,
    p2: `<b>Question:</b> Expand and simplify 6(x − 2) − 2(x − 4)<br><br><b>Eva's working</b><br>Line 1: 6x − 12 − 2x − 8<br>Line 2: = 4x − 20`,
  },
  steps: [
    { t: "learn", pic: "📝", text: "This is a test. One go at each question, and no hints.", more: "Write your working one line at a time. You get your mark at the end, then you fix what you missed." },

    /* ---------- Part 1: like terms and signs (Mon, Tue) ---------- */
    { t: "learn", pic: "🧩", text: "Part 1: Like terms" },
    { t: "sort", skill: "m-like", q: "Like terms or not?", bins: ["Like terms", "Not like terms"], items: [
      { x: "6p and 6q", b: 1, why: "Different letters. The same number in front doesn't make them like." },
      { x: "8 and −5", b: 0, why: "Both are constants (plain numbers), so they collect." },
      { x: "4xy and 4x", b: 1, why: "4xy has a y as well. The letters must match exactly." },
      { x: "3t² and t²", b: 0, why: "Same letter, same power: both are t²." },
      { x: "nm and 3mn", b: 0, why: "nm is the same as mn, because n × m = m × n." },
      { x: "2k² and 2k", b: 1, why: "k² and k are different powers." },
      { x: "5 and 5d", b: 1, why: "5 has no letter. 5d has a d." },
      { x: "c and 7c", b: 0, why: "c means 1c. Same letter, same power." },
    ] },
    { t: "mcq", skill: "m-like", q: "Which pair are like terms?", c: ["hg and 5gh", "5g and 5h", "5g² and 5g"], a: 0,
      why: "hg and gh are the same, because h × g = g × h. The number in front doesn't matter.",
      notes: { "5g and 5h": "The same number in front doesn't decide it. g and h are different letters.",
        "5g² and 5g": "g² and g are different powers, so they aren't like terms." } },
    { t: "type", skill: "m-sign", q: "Simplify 2c − 7c", ans: { expr: "-5c", simp: true },
      hint: "Start at 2 on a number line and walk left 7.",
      why: "2 − 7 = −5, so 2c − 7c = −5c.",
      notes: { "5c": "You take away more c's than you have, so the answer is negative.", "-5": "The c doesn't vanish. You are counting c's.",
        "-9c": "That is −2 − 7. The 2c is positive: it has no minus in front." } },
    { t: "type", skill: "m-power", q: "Simplify 6x² − x²", ans: { expr: "5x^2", simp: true },
      hint: "x² on its own means one x². Type x² as x^2.",
      why: "6 x² tiles take away 1 x² tile leaves 5 x² tiles: 5x².",
      notes: { "6x^2": "x² on its own is 1x², so you do take one away.", "5": "The x² doesn't vanish. You are counting x² terms.",
        "5x": "Taking away doesn't change the power. It stays x²." } },
    { t: "type", skill: "m-power", q: "Simplify 3x² + 4x + 2x²", ans: { expr: "5x^2+4x", simp: true },
      hint: "x² terms go with x² terms. The 4x is a different kind of term. Type x² as x^2.",
      why: "3x² + 2x² = 5x². 4x is not an x² term, so it stays apart: 5x² + 4x.",
      notes: { "9x^2": "4x is not an x² term, so it can't join them. Only 3x² and 2x² collect.",
        "9x": "x² and x are different powers, so they can't be added together.",
        "5x^4+4x": "Adding keeps the power the same: x² plus x² is still x²." } },
    { t: "work", skill: "m-sign", q: "Simplify 3p − 6 − 8p + 10. Write one line at a time.", start: "3p-6-8p+10", ans: { expr: "-5p+4", simp: true }, lines: 2,
      hint: "Line 1: move the p terms together, then the numbers. Each sign moves with its term.",
      why: "3p − 8p = −5p. −6 + 10 = 4. So −5p + 4.",
      notes: { "11p+4": "The 8p has a minus in front of it. Take 8p away from 3p.", "-5p-16": "The 10 has a plus in front of it: −6 + 10.",
        "-5p-4": "−6 + 10: start at −6 and walk right 10.", "-p": "−5p and 4 are not like terms: 4 has no letter." } },
    { t: "work", skill: "m-power", q: "Simplify 4x² + 3x − x² + 2x − 7. Write one line at a time.", start: "4x^2+3x-x^2+2x-7", ans: { expr: "3x^2+5x-7", simp: true }, lines: 2,
      hint: "Type x² as x^2. Line 1: x² terms together, then x terms, then the number.",
      why: "4x² − x² = 3x². 3x + 2x = 5x. The −7 stays. So 3x² + 5x − 7.",
      notes: { "5x^2+5x-7": "The x² has a minus in front of it: 4x² − x².", "8x^2-7": "3x² and 5x are not like terms, so they stay apart.",
        "3x^2+5x+7": "The 7 has a minus in front of it." } },
    { t: "mcq", skill: "m-slip", p: "p1", q: "Which line has Mo's slip?", c: ["Line 1", "Line 2", "Line 3"], a: 2,
      why: "−3 + 9 = 6, not −12. So the answer should be 5y + 6. Lines 1 and 2 are right.",
      notes: { "Line 1": "Line 1 moved each term with its sign: −2y and −3 are still negative. Look further down.",
        "Line 2": "7y − 2y = 5y, so line 2 is right. Look at what happens to −3 + 9." } },

    /* ---------- Part 2: same letters, same powers (Thu, tested lightly) ---------- */
    { t: "learn", pic: "🔢", text: "Part 2: Same letters, same powers" },
    { t: "sort", skill: "m-power", q: "Can they be collected?", bins: ["Collect", "Stay apart"], items: [
      { x: "y³ and 4y³", b: 0, why: "Both are y³. Same letter, same power." },
      { x: "y² and y³", b: 1, why: "A square and a cube: different powers." },
      { x: "3y and 3y³", b: 1, why: "Same number in front, but different powers." },
      { x: "−2y³ and y³", b: 0, why: "Both are y³. The minus stays with its term." },
      { x: "6y² and y²", b: 0, why: "Both are y². y² on its own means 1y²." },
    ] },
    { t: "mcq", skill: "m-like", q: "Odd one out: which is NOT like the others?", c: ["5p", "2pq", "−qp", "7pq"], a: 0,
      why: "2pq, −qp and 7pq are all pq terms. 5p has no q.",
      notes: { "−qp": "qp is the same as pq, so −qp is like 2pq and 7pq.", "2pq": "2pq is like −qp and 7pq: all are pq terms.",
        "7pq": "7pq is like 2pq and −qp: all are pq terms." } },
    { t: "type", skill: "m-like", q: "Simplify 4mn + 6nm − 3m", ans: { expr: "10mn-3m", simp: true },
      hint: "nm is the same kind of term as mn. 3m has no n.",
      why: "nm = mn, so 4mn + 6nm = 10mn. 3m is not like mn, so it stays. 10mn − 3m.",
      notes: { "7mn": "3m has no n, so it can't join the mn terms.", "10mn+3m": "The 3m has a minus in front of it.",
        "10mn": "Don't drop the 3m. It stays as its own term.", "10m^2n^2": "Adding doesn't make squares. Count the mn's: 4 and 6 more." } },
    { t: "type", skill: "m-power", q: "Simplify 4a³ − a³ + 2a²", ans: { expr: "3a^3+2a^2", simp: true },
      hint: "Cubes go with cubes, squares with squares. Type a³ as a^3 and a² as a^2.",
      why: "4a³ − a³ = 3a³. 2a² is a different power, so it stays. 3a³ + 2a².",
      notes: { "5a^3": "3a³ and 2a² are not like terms: a cube and a square stay apart.", "5a^5": "Adding never changes the powers. 3a³ and 2a² stay apart.",
        "4a^3+2a^2": "a³ on its own is 1a³, so take one away from 4a³.", "5a^3+2a^2": "The a³ has a minus in front of it: 4a³ − a³." } },

    /* ---------- Part 3: substitution (Mon) ---------- */
    { t: "learn", pic: "🎒", text: "Part 3: Substituting" },
    { t: "type", skill: "m-sub", q: "p = 5. Find 4p − 7", ans: { num: 13 },
      hint: "Write 4 × (5) − 7 first. Do the × before the −.",
      why: "4 × (5) − 7 = 20 − 7 = 13.",
      notes: { "38": "4p means 4 × p, not the digits 4 and 5 side by side.", "2": "4p means 4 × p. Multiply the 4 and 5, don't add them.",
        "-8": "Multiply first: 4 × 5. Then take away 7." } },
    { t: "work", skill: "m-sub", q: "m = 6. Find 30 − 4m. Line 1: swap m for (6). Then one step per line.", start: "30-4*(6)", ans: { expr: "6", simp: true }, lines: 3,
      hint: "Line 1 is 30 − 4 × (6). Line 2: do the × first. Line 3: take away.",
      why: "30 − 4 × (6) = 30 − 24 = 6.",
      notes: { "156": "That works out 30 − 4 first. Multiplying comes before taking away.", "20": "4m means 4 × m. Multiply the 4 and the 6.",
        "-16": "4m means 4 × m, not the digits 4 and 6 side by side." } },

    /* ---------- Part 4: brackets (Wed) ---------- */
    { t: "learn", pic: "🔲", text: "Part 4: Brackets" },
    { t: "type", skill: "m-neg", pic: grid("−4", ["x", "−3"], ["?", "?"], "area grid for minus 4 times x minus 3"), q: "Expand −4(x − 3)", ans: { expr: "-4x+12", simp: true },
      hint: "Do each box on its own, then check its sign.",
      why: "Box 1: −4 × x = −4x. Box 2: −4 × (−3) = +12. So −4x + 12.",
      notes: { "-4x-12": "Check box 2: −4 × (−3). Same signs give a positive.", "4x+12": "Check box 1: −4 × x. A negative times a positive is negative.",
        "-4x-3": "The −4 multiplies the −3 as well.", "-4x+3": "The −4 multiplies the −3 as well: −4 × (−3)." } },
    { t: "type", skill: "m-neg", pic: grid("4", ["2y", "−5"], ["?", "?"], "area grid for 4 times 2y minus 5"), q: "Expand 4(2y − 5)", ans: { expr: "8y-20", simp: true },
      hint: "Box 1: multiply 4 by 2 and keep the y. Box 2: keep the minus.",
      why: "Box 1: 4 × 2y = 8y. Box 2: 4 × (−5) = −20. So 8y − 20.",
      notes: { "8y-5": "Only the first term got multiplied. The 4 multiplies the −5 as well.", "6y-20": "Box 1 is 4 × 2y. Multiply 4 by 2, don't add.",
        "8y+20": "Box 2 is 4 × (−5). Different signs give a negative." } },
    { t: "work", skill: "m-expsimp", q: "Expand and simplify 2(x + 5) + 3(x − 4). Write one line at a time.", start: "2(x+5)+3(x-4)", ans: { expr: "5x-2", simp: true }, lines: 2,
      hint: "Line 1: expand both brackets, keeping each sign. Line 2: collect the x terms and the numbers.",
      why: "2x + 10 + 3x − 12. Then 2x + 3x = 5x and 10 − 12 = −2. So 5x − 2.",
      notes: { "5x+22": "Check 3 × (−4). Different signs give a negative.", "5x+1": "Only the first term in each bracket got multiplied. 2 × 5 and 3 × (−4) are needed too.",
        "5x+2": "10 − 12 goes below zero." } },
    { t: "work", skill: "m-expsimp", q: "Expand and simplify 5(y + 2) − 2(y + 3). Write one line at a time.", start: "5(y+2)-2(y+3)", ans: { expr: "3y+4", simp: true }, lines: 2,
      hint: "The −2 goes on the left of the second grid. It multiplies both boxes.",
      why: "5y + 10 − 2y − 6. Then 5y − 2y = 3y and 10 − 6 = 4. So 3y + 4.",
      notes: { "3y+16": "−2 × 3 is −6, not +6.", "3y+7": "The −2 multiplies the 3 as well.",
        "7y+4": "−2 × y is −2y. Take 2y away from 5y.", "3y-1": "Only the y's got multiplied. 5 × 2 and −2 × 3 are needed too." } },
    { t: "mcq", skill: "m-slip", p: "p2", q: "Which line has Eva's slip?", c: ["Line 1", "Line 2", "No slip"], a: 0,
      why: "−2 × (−4) = +8, not −8. So line 1 should be 6x − 12 − 2x + 8, and the answer is 4x − 4.",
      notes: { "Line 2": "6x − 2x = 4x and −12 − 8 = −20, so line 2 follows from line 1. Look at −2 × (−4) in line 1.",
        "No slip": "Try x = 2: 6(0) − 2(−2) = 4, but 4x − 20 = −12. Something went wrong." } },
    { t: "work", skill: "m-expsimp", q: "Expand and simplify x(x − 3) + 4(x + 1). Write one line at a time.", start: "x(x-3)+4(x+1)", ans: { expr: "x^2+x+4", simp: true }, lines: 2,
      hint: "First grid: x on the left. Second grid: 4 on the left. Type x² as x^2.",
      why: "x² − 3x + 4x + 4. Then −3x + 4x = x. So x² + x + 4.",
      notes: { "x^2+7x+4": "Check x × (−3). Different signs give a negative.", "x^2+x+1": "The 4 multiplies the 1 as well.",
        "3x+4": "x × x is x², not 2x.", "x^2-7x+4": "4 × x is +4x. Start at −3 and go up 4." } },

    { t: "check" },
    { t: "learn", pic: "🏁", text: "Test done. Well done for showing your working.", more: "Like terms: same letters, same powers. Keep each sign with its term. One step per line." },
  ],
}];
