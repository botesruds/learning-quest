/* Holiday Practice, round 1: maths (MYP Unit 3 "y not x?").
   Three activities for 14 to 16 December 2026: why working earns marks, like terms line by line, expanding brackets with the grid.
   Vocabulary matches the Fort Defence algebra pack (area grid, boxes, "circle each term with its sign", "same signs give a positive").
   Expressions in start, ans.expr and notes keys are plain ASCII (x^2 for x squared) so the checker can read them. */

/* ---- small inline pictures ---- */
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
  const lh = 28, W = 230, H = rows.length * lh + 8;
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

export default [
/* =================================================================== */
{
  id: "mat-1",
  subject: "maths",
  day: "2026-12-14",
  title: "Which answer earns the marks?",
  pic: "📝",
  goal: "See why working earns marks, and write it one line at a time",
  skills: {
    "m-marks": "I can say why working earns marks",
    "m-lines": "I can write working with one step on each line",
    "m-slip": "I can find the line where a slip happened",
    "m-collect": "I can collect like terms line by line",
    "m-sub": "I can swap a letter for a number and show each step",
  },
  passages: {
    p1: `<b>Question:</b> x = 4. Find 3x + 2.<br><br><b>Mia's answer</b><br>${working(["3 × (4) + 2", "= 12 + 2", "= 15"], "Mia's working")}<br><b>Ben's answer</b><br>15`,
    p2: `<b>Question:</b> Simplify 6y + 5 − 2y − 3<br><br><b>Leo's working</b><br>Line 1: 6y − 2y + 5 − 3<br>Line 2: = 4y + 5 − 3<br>Line 3: = 4y + 8`,
    p3: `<b>Question:</b> Simplify 7m − 2 + 3m + 6<br><br><b>Kai's working</b><br>Line 1: 7m + 3m + 2 + 6<br>Line 2: = 10m + 8`,
  },
  steps: [
    { t: "learn", pic: "🎯", text: "In MYP maths, criterion A gives marks for a correct method and for a correct answer.", more: "Your working is where your teacher sees your method." },
    { t: "learn", pic: "🔍", text: "If you slip near the end, your working still shows a correct method. That can still earn method marks.", more: "A wrong answer on its own earns nothing." },
    { t: "mcq", skill: "m-marks", p: "p1", q: "Both got it wrong. Who earns more marks?", c: ["Mia", "Ben", "They earn the same"], a: 0,
      why: "Mia's method is right until her last line, so she can earn method marks. Ben's bare wrong answer earns nothing.",
      notes: { "Ben": "Ben's answer is wrong, and there is nothing else to mark. A bare wrong answer earns nothing.",
        "They earn the same": "Their answers match, but Mia's lines show a correct method. Method marks are for that." } },
    { t: "mcq", skill: "m-slip", p: "p1", q: "Which line has Mia's slip?", c: ["3 × (4) + 2", "= 12 + 2", "= 15"], a: 2,
      why: "12 + 2 = 14, not 15. Her method was right; she slipped adding at the end.",
      notes: { "3 × (4) + 2": "This line is right: she swapped x for (4). Check each line after it.",
        "= 12 + 2": "3 × 4 = 12, so this line is right. Check the next one." } },
    { t: "sort", skill: "m-marks", q: "Can it earn marks, or does it earn nothing?", bins: ["Can earn marks", "Earns nothing"], items: [
      { x: "Correct lines, then a slip at the end", b: 0, why: "The correct lines show the method, so they can earn method marks." },
      { x: "A wrong answer with no working", b: 1, why: "There is no method to see, and the answer is wrong." },
      { x: "Clear lines and the right answer", b: 0, why: "Right method and right answer: this is what earns the most." },
      { x: "Nothing written at all", b: 1, why: "A blank space gives the teacher nothing to mark." },
    ] },
    { t: "learn", pic: "🪜", text: "Write one step on each line. Each new line must be equal to the line before it.", more: "Small steps make slips easy to spot." },
    { t: "learn", pic: working(["4a + 3b + 2a − b", "= 4a + 2a + 3b − b", "= 6a + 2b"], "working with the equals signs lined up"), text: "Start each new line with =, right under the one before.", more: "Lined-up = signs let your eye run straight down the page." },
    { t: "order", skill: "m-lines", q: "Put Zara's working in order. Simplify 4a + 3b + 2a − b", items: ["4a + 3b + 2a − b", "= 4a + 2a + 3b − b", "= 6a + 2b"],
      why: "Start with the question. Then move the like terms next to each other. Then collect them." },
    { t: "mcq", skill: "m-lines", q: "Each new line of working must be…", c: ["equal to the line before", "shorter than the question", "the final answer"], a: 0,
      why: "Every line is the same value written a new way. That is why the = sign goes in front.",
      notes: { "shorter than the question": "Sometimes a line gets longer, like when you expand a bracket. What matters is that it is equal.",
        "the final answer": "Only the last line is the answer. The lines before it show how you got there." } },
    { t: "learn", pic: circled(["4a", "+3b", "+2a", "−b"], "terms circled with their signs"), text: "Like terms have the same letter. Circle each term with the sign in front of it.", more: "Then put the like terms next to each other, signs and all." },
    { t: "work", skill: "m-collect", q: "Simplify 4a + 3b + 2a − b. Write one line at a time.", start: "4a+3b+2a-b", ans: { expr: "6a+2b", simp: true }, lines: 2,
      hint: "Line 1: move the a terms together and the b terms together. Each sign moves with its term.",
      why: "4a + 2a = 6a. 3b − b = 2b. So 6a + 2b.",
      notes: { "6a+3b": "Look at the −b. It takes one b away from 3b.", "8ab": "a and b are different letters, so they stay apart." } },
    { t: "work", skill: "m-collect", q: "Simplify 5x + 2 + 3x + 4. Write one line at a time.", start: "5x+2+3x+4", ans: { expr: "8x+6", simp: true }, lines: 2,
      hint: "Line 1: put the x terms together, then the plain numbers.",
      why: "5x + 3x = 8x. 2 + 4 = 6. So 8x + 6.",
      notes: { "14x": "8x and 6 are not like terms: 6 has no letter. They stay apart.", "8x^2+6": "Adding like terms keeps the letter the same. No square appears." } },
    { t: "mcq", skill: "m-slip", p: "p2", q: "Which line has Leo's slip?", c: ["Line 1", "Line 2", "Line 3"], a: 2,
      why: "5 − 3 = 2, not 8. Lines 1 and 2 are right, so they still show his method.",
      notes: { "Line 1": "Line 1 kept every sign with its term: −2y and −3 are still negative. Look further down.",
        "Line 2": "6y − 2y = 4y, so line 2 is right. Look at what happens to 5 − 3." } },
    { t: "work", skill: "m-collect", q: "Now do Leo's question properly. Simplify 6y + 5 − 2y − 3", start: "6y+5-2y-3", ans: { expr: "4y+2", simp: true }, lines: 2,
      hint: "Circle each term with its sign first. The 3 has a minus in front.",
      why: "6y − 2y = 4y. 5 − 3 = 2. So 4y + 2.",
      notes: { "4y+8": "The 3 has a minus in front of it, so take 3 away from 5.", "8y+2": "The 2y has a minus in front of it. Take 2y away from 6y." } },
    { t: "learn", pic: "🎒", text: "Substitute means swap the letter for its number. Put the number in brackets.", more: "If x = 3, then 2x + 5 becomes 2 × (3) + 5. Multiply before you add." },
    { t: "type", skill: "m-sub", q: "x = 3. Find 2x + 5", ans: { num: 11 },
      hint: "Write 2 × (3) + 5 first. Do the × before the +.",
      why: "2 × (3) + 5 = 6 + 5 = 11.",
      notes: { "28": "2x means 2 × x, not the digits 2 and 3 side by side.", "10": "2x means 2 × x. Multiply the 2 and 3, don't add them.", "16": "Multiply first: 2 × 3. Then add 5." } },
    { t: "work", skill: "m-sub", q: "y = 4. Find 5y − 3. Line 1: swap y for (4). Then one step per line.", start: "5*(4)-3", ans: { expr: "17", simp: true }, lines: 2,
      hint: "Line 1 is 5 × (4) − 3. Line 2: do the × first.",
      why: "5 × (4) − 3 = 20 − 3 = 17.",
      notes: { "51": "5y means 5 × y, not the digits 5 and 4 side by side.", "6": "5y means 5 × y. Multiply the 5 and the 4." } },
    { t: "mcq", skill: "m-slip", p: "p3", q: "Which line has Kai's slip?", c: ["Line 1", "Line 2", "No slip"], a: 0,
      why: "In line 1 the −2 turned into +2. The sign must move with its term.",
      notes: { "Line 2": "7m + 3m = 10m and 2 + 6 = 8, so line 2 follows from line 1. The slip is earlier.",
        "No slip": "Circle the terms in the question: +7m, −2, +3m, +6. Is the 2 still negative in line 1?" } },
    { t: "work", skill: "m-collect", q: "Do Kai's question properly. Simplify 7m − 2 + 3m + 6", start: "7m-2+3m+6", ans: { expr: "10m+4", simp: true }, lines: 2,
      hint: "Line 1: move the m terms together. Keep the minus with the 2.",
      why: "7m + 3m = 10m. −2 + 6 = 4. So 10m + 4.",
      notes: { "10m+8": "That's Kai's slip. The 2 has a minus in front of it.", "14m": "10m and 4 are not like terms, so they stay apart." } },
    { t: "type", skill: "m-sub", q: "a = 6. Find 3a − 4", ans: { num: 14 },
      hint: "Swap a for (6). Do the × before the −.",
      why: "3 × (6) − 4 = 18 − 4 = 14.",
      notes: { "32": "3a means 3 × a, not 36.", "5": "3a means 3 × a. Multiply the 3 and the 6, don't add them." } },
    { t: "work", skill: "m-sub", q: "n = 7. Find 20 − 2n. Line 1: swap n for (7). Then one step per line.", start: "20-2*(7)", ans: { expr: "6", simp: true }, lines: 2,
      hint: "Line 1 is 20 − 2 × (7). Multiply before you take away.",
      why: "20 − 2 × (7) = 20 − 14 = 6.",
      notes: { "126": "That works out 20 − 2 first. Multiplying comes before taking away.", "11": "2n means 2 × n. Multiply the 2 and the 7." } },
    { t: "write", skill: "m-marks", q: "Why should you show your working, even when your answer might be wrong?",
      coach: { kind: "explain",
        facts: ["Criterion A gives marks for a correct method and for a correct answer.", "Working shows the method.",
          "If there is a slip, the correct lines before it can still earn method marks.", "Working lets the teacher see exactly where a slip happened.",
          "A wrong answer with no working earns nothing."],
        model: "Working shows my method, so if I slip, the correct lines can still earn method marks, but a wrong answer on its own earns nothing." },
      parts: [{ k: "explain", label: "Explain", hint: "One sentence. Use the words method and marks." }] },
    { t: "check" },
    { t: "learn", pic: "🏁", text: "One step per line. Each line equal to the one before. = signs lined up.", more: "That is how your working earns marks, even on a bad day." },
  ],
},

/* =================================================================== */
{
  id: "mat-2",
  subject: "maths",
  day: "2026-12-15",
  title: "Like terms, line by line",
  pic: "🧩",
  goal: "Spot like terms and collect them, keeping every sign",
  skills: {
    "m-like": "I can spot like terms",
    "m-sign": "I can keep each sign with its term",
    "m-simp": "I can simplify by collecting like terms",
    "m-power": "I can keep x and x² apart",
  },
  steps: [
    // Reminder from Monday: his slips and his written answer missed why working matters.
    { t: "learn", pic: "✍️", text: "Show every line of working.", more: "In a test, a right answer with no working can lose marks. If you make a slip, the lines you showed can still earn marks. Check each line for signs before you write the next one." },
    { t: "learn", pic: "🍎", text: "Like terms have exactly the same letters with the same powers.", more: "3x and 5x are like terms. Together they make 8x." },
    { t: "learn", pic: "🔀", text: "2xy and yx are like terms too, because x × y = y × x.", more: "x and x² are not like terms. Neither are x and 3." },
    { t: "sort", skill: "m-like", q: "Like terms or not?", bins: ["Like terms", "Not like terms"], items: [
      { x: "3x and 5x", b: 0, why: "Same letter, same power." },
      { x: "2xy and yx", b: 0, why: "xy and yx are the same, because x × y = y × x." },
      { x: "x and x²", b: 1, why: "x² is x × x, a different kind of term from x." },
      { x: "x and 3", b: 1, why: "3 has no letter, so it only goes with other plain numbers." },
      { x: "4a and 4b", b: 1, why: "Different letters, even with the same number in front." },
      { x: "7 and −2", b: 0, why: "Both are plain numbers, so they can be collected." },
      { x: "5y² and y²", b: 0, why: "Same letter, same power: both are y²." },
      { x: "3ab and 3a", b: 1, why: "3ab has a b as well. The letters must match exactly." },
    ] },
    { t: "mcq", skill: "m-like", q: "Which pair are like terms?", c: ["6ba and 2ab", "6a and 6a²", "2a and 2"], a: 0,
      why: "ba and ab are the same, because b × a = a × b.",
      notes: { "6a and 6a²": "a² is a × a, a different kind of term from a. The powers must match.",
        "2a and 2": "2 has no letter, so it isn't like 2a." } },
    { t: "type", skill: "m-simp", q: "Simplify 3x + 5x", ans: { expr: "8x", simp: true },
      hint: "3 lots of x and 5 more lots of x.",
      why: "3 x's and 5 x's make 8 x's: 8x.",
      notes: { "8x^2": "Adding like terms keeps the power the same. No square appears.", "15x": "This is adding, not multiplying.", "8": "The x doesn't vanish. You are counting x's." } },
    { t: "learn", pic: circled(["5x", "−2y", "−3x", "+6y"], "the terms of 5x − 2y − 3x + 6y circled with their signs"), text: "The sign in front of a term belongs to it. Circle each term with its sign.", more: "In 5x − 2y − 3x + 6y, the 3x is negative." },
    { t: "learn", pic: working(["5x − 2y − 3x + 6y", "= 5x − 3x − 2y + 6y", "= 2x + 4y"], "moving terms with their signs, then collecting"), text: "Move each term with its sign, so like terms sit together. Then collect.", more: "5x − 3x = 2x. −2y + 6y = 4y." },
    { t: "mcq", skill: "m-sign", q: "In 5x − 2y − 3x + 6y, what sign does the 3x have?", c: ["Minus", "Plus", "No sign"], a: 0,
      why: "The sign in front of the 3x is a minus, so the term is −3x.",
      notes: { "Plus": "Look just before the 3x. Which sign is there?", "No sign": "Every term after the first has a sign in front of it. Look just before the 3x." } },
    { t: "work", skill: "m-sign", q: "Simplify 5x − 2y − 3x + 6y. Write one line at a time.", start: "5x-2y-3x+6y", ans: { expr: "2x+4y", simp: true }, lines: 2,
      hint: "Line 1: move the x terms together, then the y terms. Each sign moves with its term.",
      why: "5x − 3x = 2x. −2y + 6y = 4y. So 2x + 4y.",
      notes: { "8x+4y": "The 3x has a minus in front of it. Take 3x away from 5x.", "2x-8y": "The 6y has a plus in front of it. Start at −2 and go up 6.", "6xy": "x and y are different letters, so they stay apart." } },
    { t: "learn", pic: "↔️", text: "Sometimes you take away more than you have. Then the answer is negative.", more: "2a − 5a: start at 2, walk left 5. You land on −3, so −3a." },
    { t: "type", skill: "m-simp", q: "Simplify 2a − 5a", ans: { expr: "-3a", simp: true },
      hint: "Start at 2 on a number line and walk left 5.",
      why: "2 − 5 = −3, so 2a − 5a = −3a.",
      notes: { "3a": "You take away more a's than you have, so the answer is negative.", "-3": "The a doesn't vanish. You are counting a's.", "-7a": "That is −2 − 5. The 2a is positive: it has no minus in front." } },
    { t: "work", skill: "m-sign", q: "Simplify 4y − 7 − 6y + 2. Write one line at a time.", start: "4y-7-6y+2", ans: { expr: "-2y-5", simp: true }, lines: 2,
      hint: "Line 1: y terms together, then numbers. Two answers here will be negative.",
      why: "4y − 6y = −2y. −7 + 2 = −5. So −2y − 5.",
      notes: { "2y-5": "4y − 6y takes away more y's than you have, so it's negative.", "-2y+9": "Check the numbers: the 7 has a minus in front of it.", "-2y-9": "−7 + 2: start at −7 and walk right 2." } },
    { t: "learn", pic: "🏷️", text: "Collecting changes the number in front. The letter stays exactly the same.", more: "5x − 3x is 2x, not 2. And x + x is 2x, not x²." },
    { t: "type", skill: "m-simp", q: "Simplify 5x − 3x", ans: { expr: "2x", simp: true },
      hint: "5 x's, take away 3 x's. What is left?",
      why: "5 x's take away 3 x's leaves 2 x's: 2x.",
      notes: { "2": "The x doesn't vanish. 5 x's take away 3 x's leaves some x's.", "8x": "Look at the sign: it's a minus.", "2x^2": "Taking away doesn't make a square. The letter stays the same." } },
    { t: "type", skill: "m-power", q: "Simplify x + x", ans: { expr: "2x", simp: true },
      hint: "x on its own means one lot of x.",
      why: "One x and one more x make two x's: 2x.",
      notes: { "x^2": "x + x is two lots of x. x² is x × x, which is multiplying.", "2": "The x doesn't vanish. You are counting x's.", "x": "There are two x's, not one." } },
    { t: "mcq", skill: "m-like", q: "Sam simplifies 3x + 2 as 5x. What's wrong?", c: ["3x and 2 aren't like terms", "He should multiply to get 6x", "Nothing: 3 + 2 makes 5x"], a: 0,
      why: "2 has no letter, so it can't join the x's. 3x + 2 is already as short as it gets.",
      notes: { "He should multiply to get 6x": "Multiplying 3 × 2 doesn't help. 3x and 2 are different kinds of term.",
        "Nothing: 3 + 2 makes 5x": "Try x = 10: 3x + 2 = 32, but 5x = 50. So they aren't the same." } },
    { t: "learn", pic: "🟦", text: "x² terms only collect with x² terms. x terms only collect with x terms.", more: "3x² + 2x + x² = 4x² + 2x. The 4x² and 2x stay apart." },
    { t: "work", skill: "m-power", q: "Simplify 3x² + 2x + x² − 5x. Write one line at a time.", start: "3x^2+2x+x^2-5x", ans: { expr: "4x^2-3x", simp: true }, lines: 2,
      hint: "Type x² as x^2. Line 1: x² terms together, then x terms.",
      why: "3x² + x² = 4x². 2x − 5x = −3x. So 4x² − 3x.",
      notes: { "4x^2+3x": "Look at the sign in front of the 5x. 2x − 5x is negative.", "x^2": "4x² and −3x aren't like terms, so they can't be joined.", "3x^2-3x": "x² on its own means one x². 3x² + x² is more than 3x²." } },
    { t: "mcq", skill: "m-power", q: "Can 4x² + 3x be made shorter?", c: ["No, it is finished", "Yes, it makes 7x²", "Yes, it makes 7x³"], a: 0,
      why: "x² and x are different kinds of term, so 4x² + 3x is already simplified.",
      notes: { "Yes, it makes 7x²": "3x isn't an x² term, so it can't join the 4x².", "Yes, it makes 7x³": "Adding never makes a new power. x² and x stay apart." } },
    { t: "work", skill: "m-simp", q: "Simplify 2xy + 3x − yx + 4x. Write one line at a time.", start: "2xy+3x-yx+4x", ans: { expr: "xy+7x", simp: true }, lines: 2,
      hint: "yx is the same kind of term as xy. Circle each term with its sign.",
      why: "2xy − yx = xy (yx is one xy). 3x + 4x = 7x. So xy + 7x.",
      notes: { "3xy+7x": "Look at the sign in front of the yx. It takes one xy away.", "8xy": "x and xy aren't like terms, so they stay apart.", "2xy+7x": "yx is the same as xy, so it collects with the 2xy." } },
    { t: "work", skill: "m-sign", q: "Simplify 6a − 4 − 2b − 9a + 3b + 1. Write one line at a time.", start: "6a-4-2b-9a+3b+1", ans: { expr: "-3a+b-3", simp: true }, lines: 2,
      hint: "Three kinds of term here: a terms, b terms and numbers. Group each kind.",
      why: "6a − 9a = −3a. −2b + 3b = b. −4 + 1 = −3. So −3a + b − 3.",
      notes: { "15a+b-3": "The 9a has a minus in front of it. Take 9a away from 6a.", "-3a+b+5": "Check the numbers: the 4 has a minus in front of it.", "-3a+5b-3": "The 2b has a minus in front of it. Start at −2 and go up 3." } },
    { t: "check" },
    { t: "learn", pic: "🏁", text: "Like terms: same letters, same powers. Circle each term with its sign, then collect.", more: "One line at a time, = signs lined up." },
  ],
},

/* =================================================================== */
{
  id: "mat-3",
  subject: "maths",
  day: "2026-12-16",
  title: "Expanding a bracket with the grid",
  pic: "🔲",
  goal: "Use the grid to expand brackets, then collect like terms",
  skills: {
    "m-grid": "I can use a grid to expand a bracket",
    "m-neg": "I can expand a bracket with negatives",
    "m-letter": "I can expand with a letter outside the bracket",
    "m-expsimp": "I can expand two brackets and simplify",
  },
  passages: {
    p1: `<b>Question:</b> Expand and simplify 4(x + 2) − 3(x + 1)<br><br><b>Zoe's working</b><br>Line 1: 4x + 8 − 3x + 3<br>Line 2: = x + 11`,
  },
  steps: [
    { t: "learn", pic: grid("3", ["x", "+4"], ["", ""], "a rectangle 3 by x plus 4"), text: "3(x + 4) means 3 lots of (x + 4). Everything inside the bracket gets multiplied by 3." },
    { t: "learn", pic: grid("3", ["x", "+4"], ["?", "?"], "area grid for 3 times x plus 4"), text: "Draw a rectangle 3 tall and (x + 4) long. Split it into one box for each term.", more: "The 3 goes on the left. The x and +4 go on top." },
    { t: "learn", pic: grid("3", ["x", "+4"], ["3x", "12"], "area grid: 3x and 12"), text: "Box 1: 3 × x = 3x. Box 2: 3 × 4 = 12. Add the boxes.", more: "So 3(x + 4) = 3x + 12." },
    { t: "mcq", skill: "m-grid", q: "Ben writes 3(x + 4) = 3x + 4. What's wrong?", c: ["He didn't multiply the 4", "He should add the 3 on", "Nothing, it is right"], a: 0,
      why: "The 3 multiplies every term inside, so box 2 is 3 × 4 = 12. 3(x + 4) = 3x + 12.",
      notes: { "He should add the 3 on": "A number touching a bracket multiplies. There is no adding outside the bracket.",
        "Nothing, it is right": "Try x = 1: 3(1 + 4) = 15, but 3 × 1 + 4 = 7. Something went wrong." } },
    { t: "type", skill: "m-grid", pic: grid("5", ["x", "+2"], ["?", "?"], "area grid for 5 times x plus 2"), q: "Expand 5(x + 2)", ans: { expr: "5x+10", simp: true },
      hint: "Fill both boxes: 5 times the top of each box.",
      why: "Box 1: 5 × x = 5x. Box 2: 5 × 2 = 10. So 5x + 10.",
      notes: { "5x+2": "Only the x got multiplied. The 5 multiplies the 2 as well.", "5x+7": "Box 2 is 5 × 2, not 5 + 2." } },
    { t: "type", skill: "m-grid", pic: grid("4", ["2y", "+3"], ["?", "?"], "area grid for 4 times 2y plus 3"), q: "Expand 4(2y + 3)", ans: { expr: "8y+12", simp: true },
      hint: "Box 1: multiply the numbers 4 and 2, and keep the y.",
      why: "Box 1: 4 × 2y = 8y. Box 2: 4 × 3 = 12. So 8y + 12.",
      notes: { "8y+3": "Only the first term got multiplied. The 4 multiplies the 3 as well.", "6y+12": "Box 1 is 4 × 2y. Multiply 4 by 2, don't add." } },
    { t: "learn", pic: grid("5", ["x", "−3"], ["5x", "−15"], "area grid: 5x and minus 15"), text: "A minus inside goes on top with its term. Box 2 is 5 × (−3) = −15.", more: "So 5(x − 3) = 5x − 15." },
    { t: "type", skill: "m-neg", pic: grid("6", ["x", "−2"], ["?", "?"], "area grid for 6 times x minus 2"), q: "Expand 6(x − 2)", ans: { expr: "6x-12", simp: true },
      hint: "The top of box 2 is −2. Keep the minus.",
      why: "Box 1: 6 × x = 6x. Box 2: 6 × (−2) = −12. So 6x − 12.",
      notes: { "6x-2": "Only the x got multiplied. The 6 multiplies the −2 as well.", "6x+12": "Box 2 is 6 × (−2). Different signs give a negative." } },
    { t: "learn", pic: grid("−2", ["x", "−5"], ["−2x", "+10"], "area grid: minus 2x and plus 10"), text: "A negative outside multiplies every box. −2 × x = −2x. −2 × (−5) = +10.", more: "Same signs give a positive. Different signs give a negative." },
    { t: "mcq", skill: "m-neg", q: "What is −2 × (−5)?", c: ["10", "−10", "−7"], a: 0,
      why: "Two negatives multiplied give a positive: 10.",
      notes: { "−10": "Both numbers are negative. Same signs give a positive.", "−7": "That adds −2 and −5. A box in the grid multiplies." } },
    { t: "type", skill: "m-neg", pic: grid("−2", ["x", "−5"], ["?", "?"], "area grid for minus 2 times x minus 5"), q: "Expand −2(x − 5)", ans: { expr: "-2x+10", simp: true },
      hint: "Do each box on its own, then check its sign.",
      why: "Box 1: −2 × x = −2x. Box 2: −2 × (−5) = +10. So −2x + 10.",
      notes: { "-2x-10": "Check box 2: −2 × (−5). Same signs give a positive.", "2x+10": "Check box 1: −2 × x. A negative times a positive is negative.", "-2x-5": "The −2 multiplies the −5 as well." } },
    { t: "type", skill: "m-neg", pic: grid("−3", ["x", "+4"], ["?", "?"], "area grid for minus 3 times x plus 4"), q: "Expand −3(x + 4)", ans: { expr: "-3x-12", simp: true },
      hint: "−3 multiplies both boxes. Think about the sign in each.",
      why: "Box 1: −3 × x = −3x. Box 2: −3 × 4 = −12. So −3x − 12.",
      notes: { "-3x+12": "Box 2 is −3 × 4. Different signs give a negative.", "-3x+4": "The −3 multiplies the 4 as well.", "3x-12": "Box 1 is −3 × x. A negative times a positive is negative." } },
    { t: "learn", pic: grid("x", ["x", "+3"], ["x²", "3x"], "area grid: x squared and 3x"), text: "A letter can go outside too. Box 1: x × x = x². Box 2: x × 3 = 3x.", more: "So x(x + 3) = x² + 3x." },
    { t: "type", skill: "m-letter", pic: grid("x", ["x", "+3"], ["?", "?"], "area grid for x times x plus 3"), q: "Expand x(x + 3)", ans: { expr: "x^2+3x", simp: true },
      hint: "A letter times itself is squared. Type x² as x^2.",
      why: "Box 1: x × x = x². Box 2: x × 3 = 3x. So x² + 3x.",
      notes: { "x^2+3": "The x outside multiplies the 3 as well: x × 3.", "5x": "x × x is x², not 2x. And x² and 3x aren't like terms." } },
    { t: "type", skill: "m-letter", pic: grid("a", ["a", "−6"], ["?", "?"], "area grid for a times a minus 6"), q: "Expand a(a − 6)", ans: { expr: "a^2-6a", simp: true },
      hint: "Box 2 is a × (−6). Keep the minus.",
      why: "Box 1: a × a = a². Box 2: a × (−6) = −6a. So a² − 6a.",
      notes: { "a^2-6": "The a outside multiplies the −6 as well.", "a^2+6a": "Box 2 is a × (−6). Different signs give a negative.", "2a-6a": "a × a is a², not 2a." } },
    { t: "mcq", skill: "m-letter", q: "y(y + 5) =", c: ["y² + 5y", "2y + 5y", "y² + 5"], a: 0,
      why: "Box 1: y × y = y². Box 2: y × 5 = 5y. So y² + 5y.",
      notes: { "2y + 5y": "y × y is y², not 2y. 2y would be y + y.", "y² + 5": "The y outside multiplies the 5 as well." } },
    { t: "learn", pic: working(["3(x + 2) + 4(x − 1)", "= 3x + 6 + 4x − 4", "= 7x + 2"], "expand then collect"), text: "Two brackets? Line 1: expand each bracket with its own grid. Line 2: collect like terms." },
    { t: "work", skill: "m-expsimp", q: "Expand and simplify 3(x + 2) + 4(x − 1). Write one line at a time.", start: "3(x+2)+4(x-1)", ans: { expr: "7x+2", simp: true }, lines: 2,
      hint: "Line 1: expand both brackets, keeping each sign. Line 2: collect the x terms and the numbers.",
      why: "3x + 6 + 4x − 4. Then 3x + 4x = 7x and 6 − 4 = 2. So 7x + 2.",
      notes: { "7x+1": "Only the first term in each bracket got multiplied. 3 × 2 and 4 × (−1) are needed too.", "7x+10": "Check 4 × (−1). Different signs give a negative." } },
    { t: "work", skill: "m-expsimp", q: "Expand and simplify 5(a + 3) + 2(a − 4). Write one line at a time.", start: "5(a+3)+2(a-4)", ans: { expr: "7a+7", simp: true }, lines: 2,
      hint: "Draw two small grids in your head, one for each bracket.",
      why: "5a + 15 + 2a − 8. Then 5a + 2a = 7a and 15 − 8 = 7. So 7a + 7.",
      notes: { "7a-1": "Only the a's got multiplied. 5 × 3 and 2 × (−4) are needed too.", "7a+23": "Check 2 × (−4). Different signs give a negative." } },
    { t: "mcq", skill: "m-expsimp", p: "p1", q: "Which line has Zoe's slip?", c: ["Line 1", "Line 2", "No slip"], a: 0,
      why: "−3 × 1 = −3, not +3. So line 1 should be 4x + 8 − 3x − 3.",
      notes: { "Line 2": "4x − 3x = x and 8 + 3 = 11, so line 2 follows from line 1. Look at −3 × 1 in line 1.",
        "No slip": "Try x = 1: 4(3) − 3(2) = 6, but x + 11 = 12. Something went wrong." } },
    { t: "work", skill: "m-expsimp", q: "Do Zoe's question properly. Expand and simplify 4(x + 2) − 3(x + 1)", start: "4(x+2)-3(x+1)", ans: { expr: "x+5", simp: true }, lines: 2,
      hint: "The −3 goes on the left of the second grid. It multiplies both boxes.",
      why: "4x + 8 − 3x − 3. Then 4x − 3x = x and 8 − 3 = 5. So x + 5.",
      notes: { "x+11": "That's Zoe's slip. −3 × 1 is −3, not +3.", "x+9": "The −3 multiplies the 1 as well." } },
    { t: "work", skill: "m-expsimp", q: "Expand and simplify x(x + 2) + 3(x − 1). Write one line at a time.", start: "x(x+2)+3(x-1)", ans: { expr: "x^2+5x-3", simp: true }, lines: 2,
      hint: "First grid: x on the left. Second grid: 3 on the left. Type x² as x^2.",
      why: "x² + 2x + 3x − 3. Then 2x + 3x = 5x. So x² + 5x − 3.",
      notes: { "x^2+5x-1": "The 3 multiplies the −1 as well: 3 × (−1).", "x^2+5x+3": "Check 3 × (−1). Different signs give a negative.", "7x-3": "x × x is x², not 2x." } },
    { t: "check" },
    { t: "learn", pic: "🏁", text: "The grid: one box for each term. Multiply every box, check each sign, then collect.", more: "Write it one line at a time, so every step can earn marks." },
  ],
},
];
