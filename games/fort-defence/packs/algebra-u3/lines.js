/* Algebra Unit 3, Line Lookout: linear functions (coordinates, gradient, y-intercept, y = mx + c, the equation of a line).
   Added 8 December 2026 for Rudi ("Oliver will also want to look back on linear functions"). Pitched as a rebuild: every
   day starts from something he already knows in Fort Defence (function machines, substituting, the nth term), then the
   meaning before the rule. Same format as topics.js (see packs/README.md). Days 26 to 31, region n 6, fort look 20. */
import { h, ri, pick, shuffle, nz, MINUS, N, P, sgn, co, lin } from "../../js/qcore.js";
import { SV, T, vis, machine } from "./kit.js";

/* ---------- pictures ---------- */
const r4 = v => Math.round(v * 1e4) / 1e4;
/* a coordinate grid: o = { x:[min,max], y:[min,max], lines:[{m,c,col,label}], pts:[{x,y,lab,col}], stair:{x,y,run,rise}, icpt:c } */
function graphSVG(o) {
  const [x0, x1] = o.x || [-1, 6], [y0, y1] = o.y || [-2, 10];
  const u = o.u || Math.max(16, Math.min(36, Math.floor(340 / (y1 - y0)), Math.floor(380 / (x1 - x0))));
  const ml = 30, mt = 18, W = ml + (x1 - x0) * u + 26, Hh = mt + (y1 - y0) * u + 28;
  const X = v => ml + (v - x0) * u, Y = v => mt + (y1 - v) * u;
  const ln = (a, b, c, d, st) => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" style="${st}"/>`;
  let s = "";
  for (let x = x0; x <= x1; x++) s += ln(X(x), Y(y1), X(x), Y(y0), "stroke:var(--line);stroke-width:1");
  for (let y = y0; y <= y1; y++) s += ln(X(x0), Y(y), X(x1), Y(y), "stroke:var(--line);stroke-width:1");
  const ax = y0 <= 0 && y1 >= 0 ? Y(0) : Y(y0), ay = x0 <= 0 && x1 >= 0 ? X(0) : X(x0);
  s += ln(X(x0), ax, X(x1) + 10, ax, "stroke:var(--ink);stroke-width:2") + `<path d="M${X(x1) + 14} ${ax} l-8 -5 l0 10 Z" style="fill:var(--ink)"/>`;
  s += ln(ay, Y(y0), ay, Y(y1) - 10, "stroke:var(--ink);stroke-width:2") + `<path d="M${ay} ${Y(y1) - 14} l-5 8 l10 0 Z" style="fill:var(--ink)"/>`;
  s += T(X(x1) + 14, ax + 14, "x", { size: 14, style: "font-style:italic" }) + T(ay + 12, Y(y1) - 10, "y", { size: 14, style: "font-style:italic" });
  const sx = x1 - x0 > 12 ? 2 : 1, sy = y1 - y0 > 14 ? 2 : 1;
  for (let x = x0; x <= x1; x++) if (x !== 0 && x % sx === 0) s += T(X(x), ax + 12, N(x), { size: 11, w: 500 });
  for (let y = y0; y <= y1; y++) if (y !== 0 && y % sy === 0) s += T(ay - 6, Y(y), N(y), { size: 11, w: 500, a: "end" });
  if (x0 <= 0 && y0 <= 0) s += T(ay - 6, ax + 11, "0", { size: 11, w: 500, a: "end" });
  const cols = ["var(--xt)", "var(--c5)", "var(--c4)", "var(--c2)"];
  (o.lines || []).forEach((L, i) => {
    const col = L.col || cols[i % cols.length];
    let a = x0, b = x1;
    if (L.m !== 0) { const p = (y0 - L.c) / L.m, q = (y1 - L.c) / L.m; a = Math.max(x0, Math.min(p, q)); b = Math.min(x1, Math.max(p, q)); }
    if (a >= b) return;
    s += ln(X(a), Y(L.m * a + L.c), X(b), Y(L.m * b + L.c), `stroke:${col};stroke-width:3;stroke-linecap:round`);
    if (L.label) { const lx = b - 0.2, ly = L.m * lx + L.c; s += T(Math.min(X(lx), W - 40), Y(ly) + (L.m > 0 ? 14 : -14), L.label, { size: 13, fill: col, a: "end" }); }
  });
  if (o.stair) {
    const { x, y, run, rise } = o.stair, c3 = "var(--c3)", c2 = "var(--yt)";
    s += ln(X(x), Y(y), X(x + run), Y(y), `stroke:${c3};stroke-width:3;stroke-dasharray:6 4`);
    s += ln(X(x + run), Y(y), X(x + run), Y(y + rise), `stroke:${c2};stroke-width:3;stroke-dasharray:6 4`);
    s += T(X(x + run / 2), Y(y) + (y === 0 && rise > 0 ? -13 : 13), o.stair.runLab || `${run} right`, { size: 12, fill: c3 });
    s += T(X(x + run) + 6, Y(y + rise / 2), o.stair.riseLab || (rise >= 0 ? `up ${N(rise)}` : `down ${N(-rise)}`), { size: 12, fill: c2, a: "start" });
  }
  if (o.icpt != null) s += `<circle cx="${X(0)}" cy="${Y(o.icpt)}" r="8" style="fill:none;stroke:var(--bad);stroke-width:3"/>`;
  (o.pts || []).forEach(p => {
    s += `<circle cx="${X(p.x)}" cy="${Y(p.y)}" r="5" style="fill:${p.col || "var(--accent)"};stroke:var(--ink);stroke-width:1"/>`;
    if (p.lab !== false) s += T(X(p.x) + 7, Y(p.y) - 11, p.lab || `(${N(p.x)}, ${N(p.y)})`, { size: 12, a: "start" });
  });
  return SV(W, Hh, s, o.label || "coordinate grid");
}
const graph = o => vis(graphSVG(o));
const tbl = rows => h("div", { class: "vis", html: `<table class="tbl">${rows.map(r => `<tr><th>${r[0]}</th>${r.slice(1).map(c => `<td>${typeof c === "number" ? N(c) : c}</td>`).join("")}</tr>`).join("")}</table>` });
const tblH = rows => `<table class="tbl">${rows.map(r => `<tr><th>${r[0]}</th>${r.slice(1).map(c => `<td>${typeof c === "number" ? N(c) : c}</td>`).join("")}</tr>`).join("")}</table>`;
/* a window that shows the line's useful part */
function win(m, c, xs) {
  const ys = xs.map(x => m * x + c).concat([c, 0]);
  const lo = Math.floor(Math.min(...ys)) - 1, hi = Math.ceil(Math.max(...ys)) + 1;
  return { x: [Math.min(-1, ...xs.map(Math.floor)), Math.max(...xs.map(Math.ceil)) + 1], y: [Math.min(lo, -1), Math.max(hi, 2)] };
}
const eq = (m, c) => `y = ${lin(m, "x", c)}`;
const exprOf = (m, c) => lin(m, "x", c).replace(/−/g, "-").replace(/ /g, "");
const mix = (list, right) => { const c = shuffle(list); return { choice: c, ans: c.indexOf(right) }; };

const LINE_STEPS = [];
const PREVIEW = { title: "Coming up: straight-line graphs", cards: [
  { t: "show", h: "A taxi ride", b: `<p>A taxi costs <b>5 AED</b> to get in, then <b>2 AED</b> for every kilometre.</p>${tblH([["km", 0, 1, 2, 3, 4], ["cost (AED)", 5, 7, 9, 11, 13]])}<p>Plot the pairs on a grid and they make a <b>straight line</b>.</p>`, v: () => graph({ x: [-1, 5], y: [-1, 14], lines: [{ m: 2, c: 5 }], pts: [0, 1, 2, 3, 4].map(k => ({ x: k, y: 2 * k + 5, lab: false })) }), after: `<p>The line starts at 5 (the starting fee) and climbs 2 for every step right (2 AED a kilometre).</p>` },
  { t: "show", h: "Words you'll hear in class", b: `<div class="kw">
    <div><b>Coordinates</b>Two numbers that give a point's place, like (3, 2): 3 across, 2 up.</div>
    <div><b>x-axis</b>The line going across. <b>y-axis</b>The line going up.</div>
    <div><b>Linear</b>Makes a straight line.</div>
    <div><b>Gradient</b>How steep a line is: how much y goes up for every 1 step right.</div>
    <div><b>y-intercept</b>Where the line crosses the y-axis.</div>
    <div><b>y = mx + c</b>The equation of a straight line: m is the gradient, c is the y-intercept.</div></div>` },
  { t: "show", h: "You've met this before", b: `<p>In Pattern Peaks, the sequence 5, 7, 9, 11 goes up by 2 each time, and its nth term is <b>2n + 3</b>.</p><p>A straight line works the same way. y = 2x + 3 goes up by 2 for every step right, and starts at 3.</p>` },
  { t: "try", h: "Have a go", b: `<p>The taxi line crosses the cost line (the y-axis) at 5.</p>`, q: { ask: "How much do you pay before the taxi has moved at all?", a: { num: 5 }, why: "At 0 km you have only paid the 5 AED starting fee." } },
  { t: "try", h: "Have a go", q: { ask: "Which line is steeper?", choices: ["y = 2x", "y = 5x"], ans: 1, why: "y = 5x climbs 5 for every step right; y = 2x climbs only 2." } },
] };

/* ---------- Day 26: a rule makes a straight line ---------- */
LINE_STEPS.push({ id: 26, stage: 6, big: true, title: "A rule makes a straight line", short: "Rules make lines",
  learn: [
    { t: "show", h: "Coordinates: across, then up", b: `<p>A point on a grid has two numbers, like <b>(3, 2)</b>.</p><p>The first number is how far <b>across</b> (x). The second is how far <b>up</b> (y). Start at 0, walk 3 across, then climb 2.</p>`, v: () => graph({ x: [-1, 6], y: [-1, 5], pts: [{ x: 3, y: 2 }], stair: { x: 0, y: 0, run: 3, rise: 2, runLab: "3 across", riseLab: "2 up" } }), rule: "(x, y): along the corridor, then up the stairs." },
    { t: "try", h: "Read the point", v: () => graph({ x: [-1, 6], y: [-1, 7], pts: [{ x: 2, y: 5, lab: "?" }] }), q: { ask: "This point is (2, ?). What is its y-coordinate?", a: { num: 5 }, why: "2 across, then 5 up: (2, 5)." } },
    { t: "show", h: "A rule makes pairs", b: `<p>Remember function machines? This one doubles, then adds 1.</p>${tblH([["x (in)", 0, 1, 2, 3], ["y (out)", 1, 3, 5, 7]])}<p>As an equation: <b>y = 2x + 1</b>. Each in and out is a pair: (0, 1), (1, 3), (2, 5), (3, 7).</p>`, v: () => machine({ input: "x", ops: ["× 2", "+ 1"], output: "y" }) },
    { t: "show", h: "Plot the pairs", b: `<p>Put each pair on the grid. They line up!</p>`, v: () => graph({ x: [-1, 5], y: [-1, 10], lines: [{ m: 2, c: 1 }], pts: [0, 1, 2, 3].map(k => ({ x: k, y: 2 * k + 1 })) }), after: `<p>Join them with a ruler. Every point on this line fits the rule, even ones in between like (1.5, 4).</p>`, rule: "Every point on the line fits the rule y = 2x + 1." },
    { t: "try", h: "Is it on the line?", q: { ask: "Does the point (4, 9) fit y = 2x + 1?", choices: ["Yes", "No"], ans: 0, why: "Put x = 4 in: 2 × 4 + 1 = 9. It fits, so it's on the line." } },
    { t: "show", h: "Why a straight line?", b: `<p>Each time x goes up by 1, the rule adds another 2 to y. The line climbs the <b>same amount every step</b>, so it never bends.</p><p>That's why these are called <b>linear</b> rules: they make lines.</p>`, v: () => graph({ x: [-1, 5], y: [-1, 10], lines: [{ m: 2, c: 1 }], stair: { x: 1, y: 3, run: 1, rise: 2 } }), rule: "Same change every step → a straight line." },
    { t: "try", h: "Your turn", b: `<p>y = 3x − 1</p>`, q: { ask: "When x = 2, y =", a: { num: 5 }, why: "3 × 2 − 1 = 6 − 1 = 5. So (2, 5) is on the line." } },
  ],
  gen: [
    () => { const m = nz(-3, 5), c = ri(-5, 6), x = pick([-2, -1, 1, 2, 3, 4, 5]), y = m * x + c;
      return { q: `The rule is <b>${eq(m, c)}</b>. Find y when x = ${N(x)}.`, v: () => tbl([["x", x], ["y", "?"]]),
        steps: [{ p: `Swap x for ${P(x)}: ${N(m)} × ${P(x)} =`, a: { num: m * x }, hint: `Times tables, then the sign.` }, { p: `${N(m * x)}${sgn(c)} =`, a: { num: y }, hint: "Count on or back." }],
        final: { p: "y =", a: { num: y, miss: [{ n: m + x + c, say: `${co(m, "x")} means ${N(m)} × x, not ${N(m)} + x.` }] } }, why: `${N(m)} × ${P(x)}${sgn(c)} = ${N(y)}, so (${N(x)}, ${N(y)}) is on the line.` }; },
    () => { let a = ri(1, 6), b = ri(0, 8); if (a === b) b = a + 1;
      const f = mix([`(${a}, ${b})`, `(${b}, ${a})`], `(${a}, ${b})`);
      return { q: `What are the coordinates of this point?`, v: () => graph({ x: [-1, 7], y: [-1, 9], pts: [{ x: a, y: b, lab: "?" }] }),
        steps: [{ p: "How far across (x)?", a: { num: a }, hint: "Count along the bottom first." }, { p: "How far up (y)?", a: { num: b }, hint: "Now count up the side." }],
        final: { p: "The point is:", a: f }, why: `Across first, then up: (${a}, ${b}).` }; },
    () => { const m = ri(1, 4), c = ri(-3, 5), x = ri(1, 5), on = Math.random() < 0.5, y = m * x + c + (on ? 0 : pick([-2, -1, 1, 2]));
      const right = on ? "Yes, it's on the line" : "No, it's not on the line";
      return { q: `Is the point <b>(${N(x)}, ${N(y)})</b> on the line <b>${eq(m, c)}</b>?`,
        steps: [{ p: `Put x = ${x} into the rule. y =`, a: { num: m * x + c }, hint: `${m} × ${x}${sgn(c)}.` }, { p: `Is that the same as the point's y, ${N(y)}?`, a: { choice: ["Yes", "No"], ans: on ? 0 : 1 }, hint: "Compare the two numbers." }],
        final: { p: "So:", a: mix(["Yes, it's on the line", "No, it's not on the line"], right) }, why: `The rule gives y = ${N(m * x + c)} when x = ${x}.${on ? " It matches." : ` The point has y = ${N(y)}, so it's off the line.`}` }; },
  ],
  checks: [
    { q: "Why do the points of y = 2x + 1 make a straight line?", c: ["y goes up by the same amount each step", "The points are all close to each other", "Each y is a bit bigger than its x"], a: 0, why: "Every step right adds another 2, so the climb never changes and the line never bends." },
    { q: "In the point (5, 2), which number tells you how far across?", c: ["5", "2"], a: 0, why: "The first number is across (x), the second is up (y)." },
    { q: "Is (3, 1) the same point as (1, 3)?", c: ["Yes", "No"], a: 1, why: "(3, 1) is 3 across and 1 up. (1, 3) is 1 across and 3 up. Different places." },
    { q: "The point (2, 7) is on the line of a rule. What does that tell you?", c: ["Put x = 2 in the rule and you get 7", "The rule must have a 2 and a 7 in it", "The line goes up by 7 for every step"], a: 0, why: "A point is on the line when it fits the rule: x = 2 gives y = 7." },
    { q: "Ella plots y = 2x + 1 and one point is off the line. What is most likely?", c: ["She worked out that point wrong", "The rule makes a bend just there", "Lines can wobble a little bit"], a: 0, why: "A linear rule always makes a straight line, so check that point's sum again." },
  ] });

/* ---------- Day 27: gradient means how steep ---------- */
LINE_STEPS.push({ id: 27, stage: 6, big: true, title: "Gradient: how steep is the line?", short: "Gradient",
  learn: [
    { t: "show", h: "Climbing a staircase", b: `<p>Walk along y = 2x + 1. For every <b>1 step right</b>, the line climbs <b>2 up</b>.</p><p>That climb is called the <b>gradient</b>. Here the gradient is 2.</p>`, v: () => graph({ x: [-1, 5], y: [-1, 10], lines: [{ m: 2, c: 1 }], stair: { x: 1, y: 3, run: 1, rise: 2 } }), rule: "Gradient = how much y goes up for every 1 step right." },
    { t: "show", h: "Steeper means a bigger gradient", b: `<p><b style="color:var(--xt)">y = x</b> climbs 1 for each step. <b style="color:var(--c5)">y = 3x</b> climbs 3 for each step, so it's steeper.</p>`, v: () => graph({ x: [-1, 5], y: [-1, 10], lines: [{ m: 1, c: 0, label: "y = x" }, { m: 3, c: 0, label: "y = 3x" }] }) },
    { t: "try", h: "Pick one", q: { ask: "Which line is steeper?", choices: ["Gradient 2", "Gradient 5"], ans: 1, why: "Gradient 5 climbs 5 for every step right. Gradient 2 climbs only 2." } },
    { t: "show", h: "Going downhill", b: `<p>Read a graph from left to right, like a book. This line goes <b>down 2</b> for every step right, so its gradient is <b>−2</b>.</p><p>A flat line doesn't climb at all: its gradient is <b>0</b>.</p>`, v: () => graph({ x: [-1, 5], y: [-1, 8], lines: [{ m: -2, c: 6 }], stair: { x: 1, y: 4, run: 1, rise: -2 } }), rule: "Uphill → positive. Downhill → negative. Flat → 0." },
    { t: "show", h: "Find it in a table", b: `${tblH([["x", 0, 1, 2, 3], ["y", 4, 7, 10, 13]])}<p>Each time x goes up 1, y goes up <b>3</b>. So the gradient is 3.</p><p>You've done this in Pattern Peaks: in 4, 7, 10, 13 the jump is 3, and the nth term starts with 3n.</p>`, rule: "When x goes up 1, the change in y is the gradient." },
    { t: "try", h: "Your turn", b: `${tblH([["x", 0, 1, 2, 3], ["y", 10, 8, 6, 4]])}`, q: { ask: "Gradient =", a: { num: -2 }, why: "y goes down 2 each time x goes up 1, so the gradient is −2." } },
    { t: "show", h: "Gradient is a rate", b: `<p>On the taxi graph, the cost goes up 2 AED for every kilometre. The gradient, 2, is <b>2 AED per km</b>.</p><p>A gradient tells you how fast one thing changes as the other goes up: AED per km, cm per year, litres per minute.</p>`, v: () => graph({ x: [-1, 5], y: [-1, 14], lines: [{ m: 2, c: 5 }], stair: { x: 2, y: 9, run: 1, rise: 2, runLab: "1 km", riseLab: "2 AED" } }) },
  ],
  gen: [
    () => { const m = nz(-4, 5), c = ri(-3, 9), xs = [0, 1, 2, 3];
      return { q: `What is the gradient?`, v: () => tbl([["x", ...xs], ["y", ...xs.map(x => m * x + c)]]),
        steps: [{ p: `When x goes from 0 to 1, y goes from ${N(c)} to ${N(m + c)}. How much did y change? (Type a negative if it went down.)`, a: { num: m }, hint: `${N(m + c)} − ${P(c)}.` }],
        final: { p: "Gradient:", a: { num: m, miss: [{ n: -m, say: "Check the direction: as x goes up, is y going up or down?" }, { n: c, say: "That's where it starts (when x = 0). The gradient is how much y changes each step." }] } }, why: `y changes by ${N(m)} each time x goes up 1, so the gradient is ${N(m)}.` }; },
    () => { const m = pick([1, 2, 3, 4, -1, -2, -3]), c = m > 0 ? ri(-2, 3) : ri(6, 9), x = 1;
      return { q: `What is the gradient of this line?`, v: () => graph({ ...win(m, c, [0, 4]), lines: [{ m, c }], stair: { x, y: m * x + c, run: 1, rise: m, riseLab: "?" } }),
        steps: [{ p: "Read left to right. Does the line go up or down?", a: { choice: ["Up", "Down"], ans: m > 0 ? 0 : 1 }, hint: "Follow it with your finger from left to right." }, { p: `For 1 step right, how far does it go ${m > 0 ? "up" : "down"}?`, a: { num: Math.abs(m) }, hint: "Count the squares along the green dashes." }],
        final: { p: "Gradient:", a: { num: m, miss: [{ n: -m, say: m < 0 ? "It goes downhill, so the gradient is negative." : "It goes uphill, so the gradient is positive." }] } }, why: `1 step right, ${m > 0 ? "up" : "down"} ${Math.abs(m)}: the gradient is ${N(m)}.` }; },
    () => { const m = pick([2, 3, -1, -2, 0]), c = m < 0 ? 7 : m === 0 ? 4 : 1, right = m > 0 ? "Positive" : m < 0 ? "Negative" : "Zero";
      return { q: `Is this line's gradient positive, negative or zero?`, v: () => graph({ x: [-1, 5], y: [-1, 9], lines: [{ m, c }] }),
        steps: [{ p: "Read left to right. The line goes…", a: { choice: ["Up", "Down", "Flat"], ans: m > 0 ? 0 : m < 0 ? 1 : 2 }, hint: "Like reading a book: start on the left." }],
        final: { p: "The gradient is:", a: { choice: ["Positive", "Negative", "Zero"], ans: ["Positive", "Negative", "Zero"].indexOf(right) } }, why: m > 0 ? "Uphill from left to right: positive." : m < 0 ? "Downhill from left to right: negative." : "Flat: it doesn't climb at all, so 0." }; },
  ],
  checks: [
    { q: "What does a gradient of 4 mean?", c: ["For every 1 step right, y goes up 4", "The line crosses the y-axis at 4", "The line goes through the point (4, 4)"], a: 0, why: "Gradient is the climb for each step right." },
    { q: "Line A has gradient 1. Line B has gradient 6. Which is steeper?", c: ["Line A", "Line B"], a: 1, why: "B climbs 6 for each step right; A climbs only 1." },
    { q: "A line goes down from left to right. Its gradient is…", c: ["Negative", "Positive", "Zero"], a: 0, why: "Downhill from left to right means a negative gradient." },
    { q: "x goes up 1 each time and y goes 5, 9, 13, 17. The gradient is…", c: ["4", "5", "17"], a: 0, why: "y goes up 4 each time x goes up 1." },
    { q: "A flat line across the page has gradient…", c: ["0", "1", "10"], a: 0, why: "It doesn't climb at all, so the climb for each step is 0." },
  ] });

/* ---------- Day 28: rise ÷ run ---------- */
const riseRun = { "1": [1, 2, 3], "2": [1, 2, 3], "3": [1, 2], "4": [1, 2], "-1": [2, 3, 4], "-2": [1, 2, 3], "-3": [1, 2], "0.5": [2, 4] };
LINE_STEPS.push({ id: 28, stage: 6, title: "Measuring the gradient: rise ÷ run", short: "Rise ÷ run", root: 27,
  learn: [
    { t: "show", h: "Bigger steps", b: `<p>Sometimes you go more than 1 step at a time. From (1, 2) to (3, 8) the line goes <b>2 right</b> (the run) and <b>6 up</b> (the rise).</p><p>6 up shared over 2 steps is <b>3 up for each step</b>. So the gradient is 6 ÷ 2 = 3.</p>`, v: () => graph({ x: [-1, 5], y: [-2, 11], lines: [{ m: 3, c: -1 }], pts: [{ x: 1, y: 2 }, { x: 3, y: 8 }], stair: { x: 1, y: 2, run: 2, rise: 6 } }), rule: "Gradient = rise ÷ run." },
    { t: "try", h: "Your turn", b: `<p>A line goes from (0, 1) to (2, 9).</p>`, v: () => graph({ x: [-1, 4], y: [-1, 11], lines: [{ m: 4, c: 1 }], pts: [{ x: 0, y: 1 }, { x: 2, y: 9 }], stair: { x: 0, y: 1, run: 2, rise: 8 } }), q: { ask: "Gradient =", a: { num: 4 }, why: "Rise 8, run 2: 8 ÷ 2 = 4." } },
    { t: "show", h: "Pick good points", b: `<p>Choose two points where the line goes exactly through a corner of the grid. Then the rise and the run are whole squares you can count.</p><p>Any two points on the same line give the same gradient, because a straight line is equally steep everywhere.</p>` },
    { t: "show", h: "Going down", b: `<p>From (0, 6) to (3, 0) the line goes 3 right and <b>down 6</b>. Down means a negative rise: −6.</p><p>Gradient = −6 ÷ 3 = <b>−2</b>.</p>`, v: () => graph({ x: [-1, 5], y: [-1, 8], lines: [{ m: -2, c: 6 }], pts: [{ x: 0, y: 6 }, { x: 3, y: 0 }], stair: { x: 0, y: 6, run: 3, rise: -6 } }), rule: "Down means a negative rise." },
    { t: "try", h: "Your turn", b: `<p>A line goes from (0, 8) to (4, 0).</p>`, q: { ask: "Gradient =", a: { num: -2 }, why: "It goes down 8 over 4 steps: −8 ÷ 4 = −2." } },
    { t: "show", h: "Halves", b: `<p>From (0, 1) to (4, 3): rise 2, run 4. Gradient = 2 ÷ 4 = <b>½</b> (or 0.5).</p><p>The line climbs half a square for each step right. A gradient smaller than 1 is a gentle slope.</p>`, v: () => graph({ x: [-1, 6], y: [-1, 5], lines: [{ m: 0.5, c: 1 }], pts: [{ x: 0, y: 1 }, { x: 4, y: 3 }], stair: { x: 0, y: 1, run: 4, rise: 2 } }) },
    { t: "try", h: "Your turn", b: `<p>A line goes from (0, 0) to (6, 3).</p>`, q: { ask: "Gradient = (type 1/2 or 0.5)", a: { num: 0.5 }, why: "Rise 3, run 6: 3 ÷ 6 = ½." } },
  ],
  gen: [
    () => { const m = pick([1, 2, 3, 4, -1, -2, -3, 0.5]), run = pick(riseRun[String(m)]), rise = r4(m * run), c = m > 0 ? ri(-2, 2) : ri(5, 9), x1 = ri(0, 1), y1 = m * x1 + c;
      return { q: `Find the gradient using the two marked points.`, v: () => graph({ ...win(m, c, [0, x1 + run + 1]), lines: [{ m, c }], pts: [{ x: x1, y: y1 }, { x: x1 + run, y: y1 + rise }], stair: { x: x1, y: y1, run, rise, runLab: "run ?", riseLab: "rise ?" } }),
        steps: [{ p: "Rise (up is positive, down is negative):", a: { num: rise }, hint: `From ${N(y1)} to ${N(y1 + rise)}.` }, { p: "Run (how far right):", a: { num: run }, hint: `From ${N(x1)} to ${N(x1 + run)}.` }, { p: `Rise ÷ run = ${N(rise)} ÷ ${run} =`, a: { num: m }, hint: "Share the rise between the steps." }],
        final: { p: "Gradient:", a: { num: m, miss: [{ n: r4(run / rise), say: "That's run ÷ rise. The rise (up or down) goes on top." }, { n: -m, say: "Check the direction: uphill is positive, downhill is negative." }, { n: rise, say: `That's the whole rise. Share it out over the ${run} steps right.` }] } }, why: `Rise ${N(rise)} ÷ run ${run} = ${N(m)}.` }; },
    () => { const m = pick([2, 3, 4, 5, -2, -3, -4]), x1 = ri(-1, 3), run = ri(1, 4), y1 = ri(-4, 6), x2 = x1 + run, y2 = y1 + m * run;
      return { q: `A line goes through <b>(${N(x1)}, ${N(y1)})</b> and <b>(${N(x2)}, ${N(y2)})</b>. Find its gradient.`,
        steps: [{ p: `Rise: ${N(y2)} − ${P(y1)} =`, a: { num: y2 - y1 }, hint: "Second y take away first y." }, { p: `Run: ${N(x2)} − ${P(x1)} =`, a: { num: run }, hint: "Second x take away first x." }, { p: `${N(y2 - y1)} ÷ ${run} =`, a: { num: m }, hint: "Divide, then think about the sign." }],
        final: { p: "Gradient:", a: { num: m, miss: [{ n: r4(run / (y2 - y1)), say: "Rise on top: change in y ÷ change in x." }] } }, why: `Change in y ÷ change in x = ${N(y2 - y1)} ÷ ${run} = ${N(m)}.` }; },
  ],
  checks: [
    { q: "Rise 10, run 2. The gradient is…", c: ["5", "20", "8"], a: 0, why: "10 ÷ 2 = 5: up 5 for each step right." },
    { q: "Why do we divide the rise by the run?", c: ["To find the climb for each 1 step right", "To make the numbers smaller and easier", "Because the rise is always the bigger one"], a: 0, why: "The gradient is the climb for one step, so share the rise over the steps." },
    { q: "From (0, 9) to (3, 0) the line goes down 9. The gradient is…", c: ["−3", "3", "−9"], a: 0, why: "−9 ÷ 3 = −3. Down means negative." },
    { q: "Tom gets a gradient of 1/2. Mia gets 0.5 for the same line. Who is right?", c: ["Both of them", "Only Tom", "Only Mia"], a: 0, why: "½ and 0.5 are the same number." },
    { q: "You measure one line's gradient with two points far apart, then two close together. You get…", c: ["The same gradient both times", "A bigger gradient far apart", "A smaller gradient close up"], a: 0, why: "A straight line is equally steep everywhere, so any two points give the same gradient." },
  ] });

/* ---------- Day 29: the y-intercept ---------- */
LINE_STEPS.push({ id: 29, stage: 6, title: "The y-intercept: where the line crosses", short: "y-intercept", root: 26,
  learn: [
    { t: "show", h: "Where it crosses", b: `<p>The <b>y-intercept</b> is where the line crosses the <b>y-axis</b> (the up-and-down line).</p><p>This line crosses it at <b>3</b>.</p>`, v: () => graph({ x: [-1, 5], y: [-1, 11], lines: [{ m: 2, c: 3 }], icpt: 3 }), rule: "y-intercept = the value of y when x = 0." },
    { t: "show", h: "Why x = 0?", b: `<p>Every point on the y-axis is <b>0 steps across</b>, so it has x = 0.</p><p>So put x = 0 into the rule: y = 2 × 0 + 3 = <b>3</b>. That's the y-intercept.</p>` },
    { t: "try", h: "Your turn", v: () => graph({ x: [-2, 5], y: [-4, 4], lines: [{ m: 1, c: -2 }] }), q: { ask: "Where does this line cross the y-axis?", a: { num: -2 }, why: "It crosses the y-axis below 0, at −2." } },
    { t: "show", h: "From a table", b: `${tblH([["x", 1, 2, 3], ["y", 7, 9, 11]])}<p>This table doesn't show x = 0. The gradient is 2, so step back one place: 7 − 2 = <b>5</b>. When x = 0, y = 5.</p><p>Just like finding term zero of a sequence in Pattern Peaks.</p>`, rule: "Step back to x = 0: take the gradient off." },
    { t: "try", h: "Your turn", b: `${tblH([["x", 1, 2, 3], ["y", 4, 7, 10]])}`, q: { ask: "y-intercept =", a: { num: 1 }, why: "The gradient is 3. Step back from x = 1 to x = 0: 4 − 3 = 1." } },
    { t: "show", h: "The starting value", b: `<p>In real life the y-intercept is often the <b>starting value</b>: the 5 AED taxi fee before you move, or the water already in a tank before the tap is opened.</p>` },
  ],
  gen: [
    () => { const m = pick([1, 2, 3, -1, -2, 0.5]), c = nz(-4, 6);
      return { q: `What is the y-intercept of this line?`, v: () => graph({ ...win(m, c, [0, 3]), lines: [{ m, c }] }),
        steps: [{ p: "The y-axis is where…", a: { choice: ["x = 0", "y = 0"], ans: 0 }, hint: "Points on the y-axis are 0 steps across." }, { p: "Where does the line cross the y-axis?", a: { num: c }, hint: "Follow the up-and-down axis until you meet the line." }],
        final: { p: "y-intercept:", a: { num: c } }, why: `The line crosses the y-axis at ${N(c)}.` }; },
    () => { const m = nz(-3, 5), c = ri(-5, 8), s = ri(1, 2), xs = [s, s + 1, s + 2];
      return { q: `What is y when x = 0?`, v: () => tbl([["x", ...xs], ["y", ...xs.map(x => m * x + c)]]),
        steps: [{ p: "Gradient (change in y when x goes up 1):", a: { num: m }, hint: `${N(m * (s + 1) + c)} − ${P(m * s + c)}.` }, { p: `Step back to x = ${s - 1}: ${N(m * s + c)} − ${P(m)} =`, a: { num: m * (s - 1) + c }, hint: "Going back one step, take the gradient off." }, ...(s === 2 ? [{ p: `Step back once more, to x = 0: ${N(m + c)} − ${P(m)} =`, a: { num: c }, hint: "Take the gradient off again." }] : [])],
        final: { p: "y-intercept:", a: { num: c, miss: [{ n: m * s + c + m, say: "Going back towards x = 0, take the gradient off, don't add it." }] } }, why: `Work back from x = ${s} to x = 0: y = ${N(c)}.` }; },
    () => { const m = nz(-5, 6), c = nz(-9, 9);
      return { q: `Find the y-intercept of <b>${eq(m, c)}</b>.`,
        steps: [{ p: `Put x = 0. ${N(m)} × 0 =`, a: { num: 0 }, hint: "Anything times 0 is 0." }, { p: `0${sgn(c)} =`, a: { num: c }, hint: "Just the number on its own is left." }],
        final: { p: "y-intercept:", a: { num: c, miss: [{ n: m, say: `${N(m)} is the gradient (with the x). The y-intercept is what's left when x = 0.` }] } }, why: `When x = 0, ${co(m, "x")} is 0, so y = ${N(c)}.` }; },
  ],
  checks: [
    { q: "Why is the y-intercept the value of y when x = 0?", c: ["Every point on the y-axis has x = 0", "The line always starts at x = 0", "Zero is the smallest x you can have"], a: 0, why: "The y-axis is 0 steps across, so x = 0 there." },
    { q: "A line crosses the y-axis at (0, −4). Its y-intercept is…", c: ["−4", "4", "0"], a: 0, why: "The y-intercept is the y-value where it crosses: −4." },
    { q: "A table has x = 1, 2, 3 and y = 10, 13, 16. What is y when x = 0?", c: ["7", "10", "13"], a: 0, why: "The gradient is 3, so step back: 10 − 3 = 7." },
    { q: "A gym costs 20 AED to join, then 15 AED a visit. On a graph of total cost, the 20 is…", c: ["The y-intercept", "The gradient", "The x-axis"], a: 0, why: "20 is what you pay at 0 visits: the starting value, where the line crosses the y-axis." },
  ] });

/* ---------- Day 30: reading y = mx + c ---------- */
LINE_STEPS.push({ id: 30, stage: 6, title: "Reading y = mx + c", short: "y = mx + c", root: 27,
  learn: [
    { t: "show", h: "Two numbers tell you everything", b: `<p>In <b>y = 2x + 3</b>:</p><p>the number with x, <b>m = 2</b>, is the gradient (up 2 each step),<br>the number on its own, <b>c = 3</b>, is the y-intercept.</p>`, v: () => graph({ x: [-1, 5], y: [-1, 11], lines: [{ m: 2, c: 3 }], stair: { x: 0, y: 3, run: 1, rise: 2 }, icpt: 3 }), rule: "y = mx + c: m is the gradient, c is the y-intercept." },
    { t: "show", h: "Why it works", b: `<p>When x = 0, the <b>mx</b> part is 0, so y = c. That's where the line crosses the y-axis.</p><p>Each step right adds another m to y. That's the gradient.</p>` },
    { t: "try", h: "Your turn", b: `<p>y = 5x − 1</p>`, q: { ask: "Gradient m =", a: { num: 5 }, why: "The number with x is 5." } },
    { t: "try", h: "Your turn", b: `<p>y = 5x − 1</p>`, q: { ask: "y-intercept c =", a: { num: -1 }, why: "The number on its own is −1 (keep the minus)." } },
    { t: "show", h: "Watch the signs and the order", b: `<p><b>y = 7 − 2x</b> is the same as y = −2x + 7: m = <b>−2</b>, c = 7. The sign in front belongs to the term.</p><p><b>y = x</b>: m = 1 (one x), c = 0.<br><b>y = 3x</b>: c = 0, so it goes through (0, 0).<br><b>y = 4</b>: no x at all, so m = 0. A flat line at 4.</p>`, rule: "The sign in front of a term goes with it." },
    { t: "try", h: "Your turn", b: `<p>y = 6 − 3x</p>`, q: { ask: "Gradient m =", a: { num: -3 }, why: "6 − 3x is −3x + 6. The number with x is −3." } },
  ],
  gen: [
    () => { const m = nz(-6, 7), c = nz(-9, 9), back = m < 0 && c > 0 && Math.random() < 0.5;
      const e = back ? `y = ${N(c)} ${MINUS} ${co(-m, "x")}` : eq(m, c);
      const right = `m = ${N(m)}, c = ${N(c)}`, f = mix([right, `m = ${N(c)}, c = ${N(m)}`, `m = ${N(-m)}, c = ${N(c)}`].filter((v, i, a) => a.indexOf(v) === i), right);
      return { q: `<b>${e}</b>. Find the gradient and the y-intercept.`,
        steps: [{ p: "Gradient m (the number with x):", a: { num: m }, hint: back ? "Keep the sign in front of the x term." : "Look at the number stuck to x." }, { p: "y-intercept c (the number on its own):", a: { num: c }, hint: "Keep its sign." }],
        final: { p: "So:", a: f }, why: `${e}: gradient ${N(m)}, y-intercept ${N(c)}.` }; },
    () => { let m = pick([1, 2, 3, -1, -2]), c = nz(-3, 5); if (c === m) c = m + 2;
      const right = eq(m, c), f = mix([right, eq(c, m), eq(-m, c)].filter((v, i, a) => a.indexOf(v) === i), right);
      return { q: `Which equation matches this line?`, v: () => graph({ ...win(m, c, [0, 3]), lines: [{ m, c }] }),
        steps: [{ p: "Where does it cross the y-axis? c =", a: { num: c }, hint: "Look at x = 0." }, { p: "For 1 step right, how much does it go up? (negative if down) m =", a: { num: m }, hint: "Count the squares from the y-intercept." }],
        final: { p: "The equation is:", a: f }, why: `m = ${N(m)} and c = ${N(c)}, so ${right}.` }; },
    () => { const m = nz(-5, 6), c = nz(-8, 8);
      return { q: `A line has gradient <b>${N(m)}</b> and y-intercept <b>${N(c)}</b>. Write its equation.`,
        steps: [{ p: "The gradient goes with x:", a: { expr: `${m}x` }, hint: `${N(m)} lots of x.` }],
        final: { p: "y =", a: { expr: exprOf(m, c), simp: true, miss: [{ e: exprOf(c, m), say: "The gradient goes with the x, and the y-intercept is the number on its own." }] } }, why: `y = mx + c with m = ${N(m)} and c = ${N(c)}: ${eq(m, c)}.` }; },
  ],
  checks: [
    { q: "In y = 3x + 8, what does the 8 tell you?", c: ["Where the line crosses the y-axis", "How steep the line is going up", "The line climbs 8 every step"], a: 0, why: "The number on its own is c, the y-intercept." },
    { q: "y = 10 − 2x. The gradient is…", c: ["−2", "10", "2"], a: 0, why: "The term with x is −2x, so m = −2." },
    { q: "Which line goes through (0, 0)?", c: ["y = 4x", "y = x + 4", "y = 4"], a: 0, why: "y = 4x has c = 0, so when x = 0, y = 0." },
    { q: "y = 5x + 1 and y = 5x − 3 are…", c: ["Parallel: the same steepness", "The same line, written twice", "Lines that cross at (5, 0)"], a: 0, why: "Both have gradient 5, so they're equally steep. They cross the y-axis at different places, so they never meet." },
    { q: "Why does c give the y-intercept in y = mx + c?", c: ["When x = 0, mx is 0, so y = c", "c is always last, so it's the start", "The y-axis is called c on graphs"], a: 0, why: "Put x = 0: m × 0 = 0, so y = c." },
  ] });

/* ---------- Day 31: the equation of a line ---------- */
LINE_STEPS.push({ id: 31, stage: 6, title: "Finding the equation of a straight line", short: "Equation of a line", root: 30,
  learn: [
    { t: "show", h: "Three moves", b: `<ol><li><b>How steep?</b> From the y-axis, 1 step right goes up 3: m = 3.</li><li><b>Where does it cross?</b> At −2: c = −2.</li><li><b>Put them together:</b> y = 3x − 2.</li></ol>`, v: () => graph({ u: 30, x: [-1, 4], y: [-3, 9], lines: [{ m: 3, c: -2 }], stair: { x: 0, y: -2, run: 1, rise: 3 }, icpt: -2 }), rule: "Find m, find c, write y = mx + c." },
    { t: "try", h: "Your turn", v: () => graph({ x: [-1, 5], y: [-1, 10], lines: [{ m: 2, c: 1 }] }), q: { ask: "Equation: y =", a: { expr: "2x+1" }, why: "It crosses at 1 and goes up 2 each step: y = 2x + 1." } },
    { t: "show", h: "Check it with a point", b: `<p>Pick any point on the line, like (2, 4) on y = 3x − 2.</p><p>Put x = 2 in: 3 × 2 − 2 = 4 ✓. The point fits, so the equation is right.</p>`, rule: "Check: a point's x should give its y." },
    { t: "show", h: "From a table", b: `${tblH([["x", 0, 1, 2, 3], ["y", -1, 3, 7, 11]])}<p>y goes up 4 each step, so m = 4. When x = 0, y = −1, so c = −1.</p><p>Equation: <b>y = 4x − 1</b>.</p>` },
    { t: "try", h: "Your turn", b: `${tblH([["x", 0, 1, 2], ["y", 5, 3, 1]])}`, q: { ask: "Equation: y =", a: { expr: "-2x+5" }, why: "Down 2 each step (m = −2), starting at 5 (c = 5): y = −2x + 5, or y = 5 − 2x." } },
    { t: "show", h: "Stretch: from two points", b: `<p>A line goes through (1, 5) and (3, 11).</p><p><b>m:</b> rise 6, run 2, so m = 3. Now y = 3x + c.</p><p><b>c:</b> put in the point (1, 5): 5 = 3 × 1 + c, so 5 = 3 + c and <b>c = 2</b>. That's a one-step equation from Balance Bridge!</p><p>Equation: <b>y = 3x + 2</b>.</p>`, rule: "Find m first, then put in a point to find c." },
  ],
  gen: [
    () => { let m = pick([1, 2, 3, -1, -2, -3, 0.5]), c = nz(-3, 5); if (c === m) c = -c;
      return { q: `Find the equation of this line.`, v: () => graph({ ...win(m, c, [0, m === 0.5 ? 4 : 3]), lines: [{ m, c }] }),
        steps: [{ p: "Where does it cross the y-axis? c =", a: { num: c }, hint: "Look at x = 0." }, { p: m === 0.5 ? "Gradient: rise ÷ run. Try 2 steps right from the y-axis. m =" : "From the y-axis, 1 step right goes up (or down) how much? m =", a: { num: m }, hint: m === 0.5 ? "2 steps right, up 1: 1 ÷ 2." : "Count squares; down is negative." }],
        final: { p: m === 0.5 ? "y = (type the gradient as 0.5)" : "y =", a: { expr: exprOf(m, c), simp: true, miss: [{ e: exprOf(c, m), say: "Swapped! The gradient goes with the x, and the y-intercept is on its own." }, { e: exprOf(-m, c), say: "Check the direction: uphill is positive, downhill is negative." }] } }, why: `m = ${N(m)}, c = ${N(c)}: ${eq(m, c)}.` }; },
    () => { let m = nz(-4, 5), c = nz(-6, 9); if (c === m) c = c + 1; const xs = [0, 1, 2, 3];
      return { q: `Find the equation of the line from this table.`, v: () => tbl([["x", ...xs], ["y", ...xs.map(x => m * x + c)]]),
        steps: [{ p: "Gradient (change in y each step):", a: { num: m }, hint: `${N(m + c)} − ${P(c)}.` }, { p: "y-intercept (y when x = 0):", a: { num: c }, hint: "Read the first column." }],
        final: { p: "y =", a: { expr: exprOf(m, c), simp: true, miss: [{ e: exprOf(c, m), say: "The gradient goes with the x." }] } }, why: eq(m, c) }; },
    () => { const m = nz(-3, 4), c = nz(-5, 6), x1 = ri(1, 2), run = ri(1, 3), x2 = x1 + run, y1 = m * x1 + c, y2 = m * x2 + c;
      return { q: `A line goes through <b>(${x1}, ${N(y1)})</b> and <b>(${x2}, ${N(y2)})</b>. Find its equation.`,
        steps: [{ p: `Gradient: (${N(y2)} − ${P(y1)}) ÷ (${x2} − ${x1}) =`, a: { num: m }, hint: "Rise ÷ run." }, { p: `Now ${N(y1)} = ${N(m)} × ${x1} + c. So c =`, a: { num: c }, hint: `${N(y1)} = ${N(m * x1)} + c. What do you add to ${N(m * x1)} to get ${N(y1)}?` }],
        final: { p: "y =", a: { expr: exprOf(m, c), simp: true } }, why: `m = ${N(m)}, then put in (${x1}, ${N(y1)}) to get c = ${N(c)}: ${eq(m, c)}.` }; },
  ],
  checks: [
    { q: "What two things do you need to write the equation of a straight line?", c: ["The gradient and the y-intercept", "Two points and the x-axis label", "The biggest x and the biggest y"], a: 0, why: "y = mx + c: m is the gradient and c is the y-intercept." },
    { q: "A line crosses the y-axis at 4 and climbs 1 each step. Sam writes y = 4x + 1. What went wrong?", c: ["He swapped m and c", "He forgot a minus", "Nothing: it's right"], a: 0, why: "The gradient 1 goes with x and 4 is on its own: y = x + 4." },
    { q: "How can you check an equation you found from a graph?", c: ["Put in a point's x and see if you get its y", "Draw the line again, but much more neatly", "Make sure m is a bigger number than c"], a: 0, why: "A point on the line must fit the equation." },
    { q: "A line has gradient −1 and y-intercept 6. Its equation is…", c: ["y = −x + 6", "y = 6x − 1", "y = x − 6"], a: 0, why: "m = −1 goes with x (−x), and c = 6 is on its own." },
  ] });

/* ---------- Day 8 top-up: a calculator round ---------- */
const DEC = [-3.5, -2.5, -1.5, -1.2, -0.8, 1.5, 2.5, 3.4, -2.3, 1.2];
function calcRound() {
  if (Math.random() < 0.5) { const x = pick(DEC), k = ri(2, 5), c = nz(-9, 9), sq = r4(x * x), v = r4(k * sq + c);
    return { q: `🧮 Calculator allowed. x = ${N(x)}. Work out <b>${k}x²${sgn(c)}</b>`,
      steps: [{ p: `Power first. Type (${N(x)})² with the bracket:`, a: { num: sq }, hint: x < 0 ? `Without the bracket the calculator squares ${N(-x)} first and gives a negative. A square is never negative.` : `${N(x)} × ${N(x)}.` }, { p: `× ${k} =`, a: { num: r4(k * sq) }, hint: `${k} × ${N(sq)}.` }, { p: `${N(r4(k * sq))}${sgn(c)} =`, a: { num: v }, hint: "Add or take away last." }],
      final: { p: "Answer:", a: { num: v, miss: [{ n: r4(-k * sq + c), say: `(${N(x)})² is positive. Use the bracket on the calculator.` }, { n: r4(k * k * sq + c), say: `Only x is squared, not the ${k}.` }] } }, why: `(${N(x)})² = ${N(sq)}, × ${k} = ${N(r4(k * sq))}, then${sgn(c)} gives ${N(v)}.` }; }
  const x = pick(DEC), a = ri(2, 9), b = nz(-9, 9), ax = r4(a * x), v = r4(ax + b);
  return { q: `🧮 Calculator allowed. x = ${N(x)}. Work out <b>${lin(a, "x", b)}</b>`,
    steps: [{ p: `${a} × ${P(x)} =`, a: { num: ax }, hint: x < 0 ? "Positive × negative is negative." : "Use the calculator." }, { p: `${P(ax)}${sgn(b)} =`, a: { num: v }, hint: "Watch the signs." }],
    final: { p: "Answer:", a: { num: v, miss: [{ n: r4(-ax + b), say: "The minus sign got lost. Put the negative in brackets on the calculator." }] } }, why: `${a} × ${P(x)} = ${N(ax)}, then${sgn(b)} gives ${N(v)}.` };
}

const CAN = {
  26: "I can make a table of values from a rule and plot it as a straight line",
  27: "I can explain what gradient means: how much y changes for every 1 step in x",
  28: "I can find the gradient of a line from two points on its graph",
  29: "I can find the y-intercept of a line from its graph or a table",
  30: "I can read the gradient and y-intercept from an equation like y = 3x − 2",
  31: "I can find the equation of a straight line in the form y = mx + c",
};
const LINE_BADGES = [
  { k: "l27", e: "⛰️", n: "Slope Spotter", d: "Master level 27" },
  { k: "l31", e: "📐", n: "Line Finder", d: "Master level 31" },
  { k: "w6", e: "📈", n: "Line Leader", d: "Beat the Gradient Giant" },
];
const REGION = { n: 6, name: "Line Lookout", emoji: "📈", look: 20, blurb: "Every straight line has a steepness and a starting point.", topics: [26, 27, 28, 29, 30, 31],
  lord: { name: "the Gradient Giant", badge: "w6", questions: 8, checks: 2, need: 8 } };

export { graph, graphSVG, tbl, LINE_STEPS, PREVIEW as LINE_PREVIEW, CAN as LINE_CAN, LINE_BADGES, REGION as LINE_REGION, calcRound };
