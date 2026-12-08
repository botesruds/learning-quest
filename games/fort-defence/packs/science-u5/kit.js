/* Pictures and hands-on tools for Science Unit 5 (How does gravity shape our universe?). Original drawings, built as SVG in code.
   Tools: a newton meter you can take to other worlds, an orbit launcher, a tilting Earth and a torch, a solar system scale walk.
   Pictures that a question can ask Oliver to tap mark their parts with data-part (see packs/README.md). */
import { h } from "../../js/qcore.js";
export { emojiPic } from "../science-u2/kit.js";

const NS = "http://www.w3.org/2000/svg";
function svg(w, hgt, inner, title) {
  const el = document.createElementNS(NS, "svg");
  el.setAttribute("viewBox", `0 0 ${w} ${hgt}`); el.setAttribute("class", "sci"); el.setAttribute("role", "img");
  if (title) el.setAttribute("aria-label", title);
  el.innerHTML = inner; return el;
}
const P = (name, label) => `data-part="${name}" data-name="${label || name}"`;
const W_ = `style="fill:#ffffff"`;                       // white text on the night sky
const SKY = (w, hgt) => `<rect x="0" y="0" width="${w}" height="${hgt}" rx="12" fill="#101a3a"/>` +
  [[20, 18], [70, 40], [130, 14], [200, 30], [260, 12], [300, 44], [40, 90], [280, 100], [110, 120], [230, 130], [15, 140], [315, 150]]
    .filter(([x, y]) => x < w && y < hgt).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.3" fill="#ffffff" opacity=".8"/>`).join("");
const ARROW = () => "";   // arrowheads are drawn as triangles by arrow()
const arrow = (x1, y1, x2, y2, col, id, wd = 4) => { const a = Math.atan2(y2 - y1, x2 - x1), L = 6 + wd * 1.6, W = 4 + wd * 1.1;
  const bx = x2 - L * Math.cos(a), by = y2 - L * Math.sin(a), px = -Math.sin(a) * W, py = Math.cos(a) * W, f = n => n.toFixed(1);
  return `<line x1="${x1}" y1="${y1}" x2="${f(bx)}" y2="${f(by)}" stroke="${col}" stroke-width="${wd}" stroke-linecap="round"/><path d="M${f(x2)} ${f(y2)} L${f(bx + px)} ${f(by + py)} L${f(bx - px)} ${f(by - py)} Z" fill="${col}"/>`; };

/* ---------------- the worlds and their gravitational field strength (N/kg) ----------------
   Rounded from NASA's Planetary Fact Sheet (checked 8 Dec 2026). Earth uses 10 N/kg, as in class (the true value is 9.8). */
export const WORLDS = [
  { k: "moon", n: "the Moon", e: "🌕", g: 1.6, col: "#cfd8dc" },
  { k: "mercury", n: "Mercury", e: "🪨", g: 3.7, col: "#b0a69b" },
  { k: "mars", n: "Mars", e: "🔴", g: 3.7, col: "#e0663a" },
  { k: "venus", n: "Venus", e: "🟡", g: 8.9, col: "#e8c56a" },
  { k: "uranus", n: "Uranus", e: "🔵", g: 8.7, col: "#8fdcef" },
  { k: "saturn", n: "Saturn", e: "🪐", g: 9, col: "#e3c58c" },
  { k: "earth", n: "Earth", e: "🌍", g: 10, col: "#3f8fe0" },
  { k: "neptune", n: "Neptune", e: "🔵", g: 11, col: "#3f6fe0" },
  { k: "jupiter", n: "Jupiter", e: "🟠", g: 23, col: "#d99a5c" },
];
export const world = k => WORLDS.find(w => w.k === k);

/* a bar for each world's g, longest = strongest pull */
export function gBars(keys = ["moon", "mars", "earth", "jupiter"], o = {}) {
  const list = keys.map(world), rowH = 34, Wd = 330, Hh = list.length * rowH + 16, max = Math.max(...list.map(w => w.g));
  const rows = list.map((w, i) => { const y = 10 + i * rowH, len = Math.max(6, (w.g / max) * 140);
    return `<text x="8" y="${y + 21}" ${W_}>${w.e} ${w.n.replace("the ", "")}</text><rect x="104" y="${y + 6}" width="${len}" height="20" rx="6" fill="${w.col}"/>` +
      `<text x="${110 + len}" y="${y + 21}" ${W_}>${o.hide === w.k ? "?" : w.g + " N/kg"}</text>`; }).join("");
  return svg(Wd, Hh, SKY(Wd, Hh) + rows, "Gravitational field strength on different worlds");
}

/* ---------------- a newton meter (spring balance) ---------------- */
function meterSvg(newtons, label, max = 20) {
  const stretch = Math.min(1, newtons / max) * 120, y = 40 + stretch;
  let ticks = ""; for (let n = 0; n <= max; n += max / 10) { const ty = 40 + (n / max) * 120; ticks += `<line x1="96" y1="${ty}" x2="${n % (max / 2) === 0 ? 112 : 106}" y2="${ty}" stroke="#1b2236" stroke-width="1.5"/>` + (n % (max / 2) === 0 ? `<text x="118" y="${ty + 4}" class="lbl">${n} N</text>` : ""); }
  return svg(220, 250, `
    <rect x="70" y="6" width="30" height="10" rx="3" fill="#8a5a2e"/><rect x="60" y="16" width="50" height="160" rx="10" fill="#fff3cf" stroke="#e8a100" stroke-width="2"/>${ticks}
    <path d="M85 22 ${Array.from({ length: 10 }, (_, i) => `L${i % 2 ? 75 : 95} ${22 + (i + 1) * (y - 22) / 10}`).join(" ")}" fill="none" stroke="#546e7a" stroke-width="2.5"/>
    <rect x="70" y="${y - 3}" width="30" height="6" rx="2" fill="#d2382b"/><line x1="85" y1="${y}" x2="85" y2="${y + 30}" stroke="#546e7a" stroke-width="2.5"/>
    <path d="M78 ${y + 30} q7 10 14 0" fill="none" stroke="#546e7a" stroke-width="2.5"/>
    <rect x="58" y="${y + 38}" width="54" height="34" rx="8" fill="#5c6bc0"/><text x="85" y="${y + 60}" text-anchor="middle" ${W_}>${label}</text>`, "Newton meter reading " + newtons + " N");
}
export function newtonMeter(newtons = 10, label = "1 kg") { return meterSvg(newtons, label); }

/* hands-on: hang a mass, read the weight, then take the same mass to the Moon or Jupiter */
export function NewtonMeterTool() {
  const MASSES = [{ m: 0.1, l: "100 g" }, { m: 0.5, l: "500 g" }, { m: 1, l: "1 kg" }, { m: 2, l: "2 kg" }];
  const PLACES = [{ k: "earth", g: 10 }, { k: "moon", g: 1.6 }, { k: "mars", g: 3.7 }, { k: "jupiter", g: 23 }];
  let mi = 2, pi = 0;
  const box = h("div", { class: "simbox" }), pic = h("div"), read = h("div", { class: "small", style: "font-weight:700;text-align:center" });
  function paint() {
    const M = MASSES[mi], W = world(PLACES[pi].k), wt = +(M.m * PLACES[pi].g).toFixed(2);
    pic.replaceChildren(meterSvg(wt, M.l, PLACES[pi].k === "jupiter" ? 50 : 20));
    read.textContent = `On ${W.n}: mass ${M.l} (it never changes) · weight ${wt} N`;
  }
  const mRow = h("div", { class: "row" }, ...MASSES.map((M, i) => h("button", { class: "btn small", type: "button", onclick: () => { mi = i; paint(); } }, "Hang " + M.l)));
  const pRow = h("div", { class: "row" }, ...PLACES.map((p, i) => h("button", { class: "btn small", type: "button", onclick: () => { pi = i; paint(); } }, world(p.k).e + " " + world(p.k).n.replace("the ", ""))));
  paint(); box.append(pic, read, mRow, pRow); return box;
}

/* ---------------- gravity pulls masses together ---------------- */
export function pullPic(o = {}) {
  const a = o.a || { r: 34, col: "#3f8fe0", n: "Earth" }, b = o.b || { r: 12, col: "#cfd8dc", n: "Moon" };
  return svg(320, 140, SKY(320, 140) + ARROW("pa") +
    `<circle cx="70" cy="70" r="${a.r}" fill="${a.col}"/><text x="70" y="${78 + a.r}" text-anchor="middle" ${W_}>${a.n}</text>` +
    `<circle cx="250" cy="70" r="${b.r}" fill="${b.col}"/><text x="250" y="${100}" text-anchor="middle" ${W_}>${b.n}</text>` +
    arrow(110, 64, 160, 64, "#ffd23f", "pa") + arrow(232, 76, 182, 76, "#ffd23f", "pa") +
    `<text x="160" y="40" text-anchor="middle" ${W_}>${o.cap || "Each pulls the other"}</text>`, "Two masses pulling on each other");
}

/* falling: the ball, the apple and the arrow of weight pointing to Earth's centre */
export function fallPic() {
  return svg(320, 170, `<rect width="320" height="170" rx="12" fill="#e3f2fd"/><circle cx="160" cy="250" r="140" fill="#6cc644"/>` + ARROW("fa") +
    [[160, 40], [60, 92], [260, 92]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#d2382b"/>` + arrow(x, y + 12, x + (160 - x) * 0.18, y + 38, "#1b2236", "fa", 3)).join("") +
    `<text x="160" y="160" text-anchor="middle" class="lbl">Every object falls towards the centre of the Earth</text>`, "Objects fall towards the centre of the Earth");
}

/* ---------------- orbits ---------------- */
export function orbitPic(o = {}) {
  const t = o.off ? `<line x1="230" y1="40" x2="310" y2="40" stroke="#ffd23f" stroke-width="3" stroke-dasharray="6 5"/><text x="250" y="30" ${W_}>straight on!</text>` : "";
  return svg(320, 200, SKY(320, 200) + ARROW("oa") + ARROW("ob") +
    `<circle cx="160" cy="110" r="70" fill="none" stroke="#7986cb" stroke-width="2" stroke-dasharray="5 6"/>` +
    `<circle cx="160" cy="110" r="26" fill="${o.big ? "#ffc83d" : "#3f8fe0"}" ${P("centre", o.big ? "Sun" : "Earth")}/><text x="160" y="115" text-anchor="middle" ${W_}>${o.big ? "Sun" : "Earth"}</text>` +
    `<circle cx="160" cy="40" r="10" fill="${o.big ? "#3f8fe0" : "#cfd8dc"}" ${P("body", o.big ? "Earth" : "Moon")}/>` +
    (o.off ? t : arrow(172, 40, 225, 40, "#ffd23f", "oa") + arrow(160, 52, 160, 78, "#ff7eb6", "ob")) +
    (o.labels !== false && !o.off ? `<text x="230" y="36" ${W_}>moving forward</text><text x="168" y="74" ${W_}>gravity pulls in</text>` : ""), "An orbit: moving forward while gravity pulls in");
}

/* hands-on: launch a moon sideways at different speeds, or switch gravity off */
export function OrbitTool() {
  const Wd = 320, Hh = 240, cx = 160, cy = 120, GM = 288000; let run = false, raf = 0, last = 0, x, y, vx, vy, grav = true, trail = [];
  const box = h("div", { class: "simbox" });
  const el = svg(Wd, Hh, SKY(Wd, Hh) + `<circle cx="${cx}" cy="${cy}" r="22" fill="#3f8fe0"/><text x="${cx}" y="${cy + 5}" text-anchor="middle" ${W_}>Earth</text><polyline class="tr" fill="none" stroke="#7986cb" stroke-width="2"/><circle class="mn" r="8" fill="#cfd8dc"/>`, "Orbit launcher");
  const mn = el.querySelector(".mn"), tr = el.querySelector(".tr"), msg = h("div", { class: "small", style: "font-weight:700;text-align:center;min-height:2.6em" });
  function reset(speed, g) { cancelAnimationFrame(raf); grav = g; x = cx; y = cy - 80; vx = speed; vy = 0; trail = []; draw(); msg.textContent = ""; }
  function draw() { mn.setAttribute("cx", x.toFixed(1)); mn.setAttribute("cy", y.toFixed(1)); tr.setAttribute("points", trail.map(p => p.join(",")).join(" ")); }
  function step(t) {
    if (!run || !el.isConnected) { run = false; return; }
    const dt = Math.min(0.03, (t - (last || t)) / 1000); last = t;
    for (let k = 0; k < 4; k++) { const h4 = dt / 4, dx = cx - x, dy = cy - y, r = Math.hypot(dx, dy);
      if (grav) { const a = GM / (r * r); vx += a * dx / r * h4; vy += a * dy / r * h4; }
      x += vx * h4; y += vy * h4;
      if (r < 28) { run = false; msg.textContent = "💥 Too slow: gravity pulled it down into the Earth."; draw(); return; } }
    trail.push([+x.toFixed(1), +y.toFixed(1)]); if (trail.length > 700) trail.shift(); draw();
    if (x < -20 || x > Wd + 20 || y < -20 || y > Hh + 20) { run = false; msg.textContent = grav ? "🚀 Too fast: it escaped. Gravity bent its path, but not enough to bring it round." : "➡️ No gravity: it flies off in a straight line."; return; }
    raf = requestAnimationFrame(step);
  }
  const go = (speed, g, txt) => () => { reset(speed, g); msg.textContent = txt; run = true; last = 0; raf = requestAnimationFrame(step); };
  const row = h("div", { class: "row" },
    h("button", { class: "btn small", type: "button", onclick: go(30, true, "Launched slowly…") }, "🐢 Slow"),
    h("button", { class: "btn small primary", type: "button", onclick: go(60, true, "🌙 Just right: it keeps falling towards Earth, but moves forward fast enough to keep missing it. That's an orbit!") }, "🌙 Just right"),
    h("button", { class: "btn small", type: "button", onclick: go(95, true, "Launched fast…") }, "🚀 Fast"),
    h("button", { class: "btn small", type: "button", onclick: go(60, false, "Gravity switched off…") }, "🚫 Gravity off"));
  reset(60, true); box.append(el, msg, row); return box;
}

/* the Sun pulls Earth much harder than the Moon does (about 180 times) */
export function sunMoonPull() {
  return svg(330, 150, SKY(330, 150) + ARROW("sm") +
    `<circle cx="-30" cy="75" r="95" fill="#ffc83d"/><text x="30" y="80" ${W_}>Sun</text>` +
    `<circle cx="200" cy="75" r="16" fill="#3f8fe0"/><text x="200" y="110" text-anchor="middle" ${W_}>Earth</text>` +
    `<circle cx="300" cy="75" r="6" fill="#cfd8dc"/><text x="300" y="98" text-anchor="middle" ${W_}>Moon</text>` +
    arrow(182, 75, 82, 75, "#ff7eb6", "sm", 9) + arrow(218, 75, 232, 75, "#ff7eb6", "sm", 2) +
    `<text x="130" y="60" text-anchor="middle" ${W_}>big pull</text><text x="252" y="64" text-anchor="middle" ${W_}>small pull</text>`, "The Sun's pull on Earth is much bigger than the Moon's");
}

/* ---------------- stars ---------------- */
export const STARS = [
  { k: "red", n: "Red", col: "#ff5a3c", t: "about 3,000 °C", s: "3,000 °C", rank: 0 },
  { k: "orange", n: "Orange", col: "#ffa040", t: "about 4,500 °C", s: "4,500 °C", rank: 1 },
  { k: "yellow", n: "Yellow", col: "#ffe066", t: "about 5,500 °C", s: "5,500 °C", rank: 2 },
  { k: "white", n: "White", col: "#f4f8ff", t: "about 10,000 °C", s: "10,000 °C", rank: 3 },
  { k: "blue", n: "Blue", col: "#7cb8ff", t: "over 20,000 °C", s: "20,000+ °C", rank: 4 },
];
export function starRow(o = {}) {
  const list = o.order ? o.order.map(k => STARS.find(s => s.k === k)) : STARS;
  const parts = list.map((s, i) => { const x = 36 + i * 64;
    return `<g ${P(s.k, s.n.toLowerCase() + " star")}><circle cx="${x}" cy="56" r="20" fill="${s.col}"/><circle cx="${x}" cy="56" r="27" fill="${s.col}" opacity=".25"/></g>` +
      (o.names !== false ? `<text x="${x}" y="104" text-anchor="middle" ${W_}>${s.n}</text>` : "") + (o.temps ? `<text x="${x}" y="122" text-anchor="middle" style="fill:#ffffff;font-size:10px">${s.s}</text>` : ""); }).join("");
  return svg(330, o.temps ? 136 : 118, SKY(330, o.temps ? 136 : 118) + parts + (o.temps ? "" : `<text x="18" y="16" style="fill:#ff9a7a;font-size:11px">cooler</text><text x="312" y="16" text-anchor="end" style="fill:#9fd0ff;font-size:11px">hotter</text>`), "Stars of different colours");
}
/* sizes of stars: a red dwarf, the Sun, a blue giant and a red supergiant (not to scale for the biggest) */
export function starSizes() {
  return svg(330, 170, SKY(330, 170) +
    `<circle cx="30" cy="95" r="6" fill="#ff5a3c"/><text x="30" y="130" text-anchor="middle" style="fill:#fff;font-size:10px">red dwarf</text>` +
    `<circle cx="80" cy="95" r="12" fill="#ffe066"/><text x="80" y="130" text-anchor="middle" style="fill:#fff;font-size:10px">our Sun</text>` +
    `<circle cx="140" cy="95" r="26" fill="#7cb8ff"/><text x="140" y="140" text-anchor="middle" style="fill:#fff;font-size:10px">blue giant</text>` +
    `<circle cx="290" cy="95" r="110" fill="#ff5a3c" opacity=".9"/><text x="268" y="160" text-anchor="middle" style="fill:#fff;font-size:10px">red supergiant (much bigger still)</text>`, "Star sizes compared");
}
/* the Sun: hydrogen in, fusion in the core, light and heat out */
export function sunCore(o = {}) {
  return svg(320, 190, SKY(320, 190) +
    `<circle cx="160" cy="95" r="80" fill="#ffc83d"/><circle cx="160" cy="95" r="54" fill="#ff9a3d"/><circle cx="160" cy="95" r="28" fill="#ff5a3c" ${P("core", "core")}/>` +
    `<text x="160" y="100" text-anchor="middle" ${W_}>${o.mark === "core" ? "?" : "core"}</text>` +
    (o.labels !== false ? `<text x="10" y="24" ${W_}>hydrogen → helium</text><text x="230" y="24" ${W_}>light + heat</text><text x="10" y="182" style="fill:#fff;font-size:11px">about 15 million °C in the core</text>` : ""), "Inside the Sun");
}

/* ---------------- galaxies and scale ---------------- */
export function galaxyPic(o = {}) {
  let dots = ""; for (let i = 0; i < 260; i++) { const arm = i % 2, t = (i / 260) * 9, r = 6 + t * 13 + (Math.sin(i * 7.3) * 6), a = t * 0.9 + arm * Math.PI;
    dots += `<circle cx="${(160 + r * Math.cos(a)).toFixed(1)}" cy="${(95 + r * Math.sin(a) * 0.55).toFixed(1)}" r="${(1 + (i % 3) * 0.5).toFixed(1)}" fill="${i % 5 ? "#e8e4ff" : "#ffe066"}" opacity=".85"/>`; }
  return svg(320, 190, SKY(320, 190) + `<ellipse cx="160" cy="95" rx="30" ry="16" fill="#fff3c4" opacity=".75"/>` + dots +
    (o.here !== false ? `<circle cx="214" cy="118" r="5" fill="none" stroke="#ff5fae" stroke-width="2.5" ${P("sun", "our Sun")}/><text x="222" y="140" ${W_}>${o.mark ? "?" : "our Sun is here"}</text>` : "") +
    `<text x="12" y="20" ${W_}>${o.cap || "The Milky Way (seen from far outside)"}</text>`, "A spiral galaxy, the Milky Way");
}
/* the ladder of scale: Earth → Solar System → Milky Way → observable universe */
export const SCALE = [
  { k: "earth", n: "Earth", e: "🌍", d: "about 12,700 km across" },
  { k: "system", n: "Solar System", e: "☀️", d: "the Sun and its 8 planets" },
  { k: "galaxy", n: "Milky Way", e: "🌌", d: "about 100,000 light years across" },
  { k: "universe", n: "Observable universe", e: "✨", d: "hundreds of billions of galaxies, or more" },
];
export function scaleLadder(o = {}) {
  return h("div", { class: "vis", html: `<table class="tbl"><tr><th></th><th>What</th><th>How big</th></tr>${(o.order || SCALE.map(s => s.k)).map(k => SCALE.find(s => s.k === k)).map((s, i) => `<tr><td>${s.e}</td><td>${o.hideName === i ? "?" : s.n}</td><td>${s.d}</td></tr>`).join("")}</table>` });
}

/* ---------------- seasons ---------------- */
/* Earth tilted 23.5°, lit from the left. month "jun": the north leans towards the Sun; "dec": away. */
export function tiltPic(o = {}) {
  const month = o.month || "jun", lean = month === "jun" ? -23.5 : 23.5;
  return svg(320, 200, SKY(320, 200) +
    `<circle cx="-20" cy="100" r="60" fill="#ffc83d"/><text x="8" y="104" ${W_}>Sun</text>` +
    [60, 80, 100, 120, 140].map(y => `<line x1="50" y1="${y}" x2="150" y2="${y}" stroke="#ffe066" stroke-width="2" opacity=".7"/>`).join("") +
    `<g transform="translate(220 100) rotate(${lean})">` +
    `<clipPath id="ec${month}"><circle r="56"/></clipPath><g clip-path="url(#ec${month})"><rect x="-56" y="-56" width="112" height="56" fill="#3f8fe0" ${P("north", "northern hemisphere")}/><rect x="-56" y="0" width="112" height="56" fill="#2f6fbf" ${P("south", "southern hemisphere")}/>` +
    `</g>` +
    `<line x1="0" y1="-74" x2="0" y2="74" stroke="#ffffff" stroke-width="2.5"/><line x1="-56" y1="0" x2="56" y2="0" stroke="#ffd23f" stroke-width="1.5" stroke-dasharray="4 4"/>` +
    `<text x="-26" y="-28" ${W_}>N</text><text x="-26" y="36" ${W_}>S</text></g>` +
    `<clipPath id="ed${month}"><circle cx="220" cy="100" r="56"/></clipPath><rect x="220" y="40" width="60" height="120" fill="#000" opacity=".45" clip-path="url(#ed${month})"/>` +
    `<text x="160" y="190" text-anchor="middle" ${W_}>${month === "jun" ? "June: the north leans towards the Sun" : "December: the south leans towards the Sun"}</text>` +
    (o.angle ? `<text x="252" y="24" ${W_}>tilt 23.5°</text>` : ""), "Earth's tilt in " + (month === "jun" ? "June" : "December"));
}
/* a torch shining straight down (small, bright patch) or at a low angle (big, dim patch) */
export function torchPic(o = {}) {
  const lab = (x, t1, t2) => `<text x="${x}" y="150" text-anchor="middle" class="lbl">${t1}</text><text x="${x}" y="166" text-anchor="middle" class="lbl">${t2}</text>`;
  return svg(320, 176, `<rect width="320" height="176" rx="12" fill="#e8eaf6"/><rect x="10" y="126" width="300" height="4" fill="#90a4ae"/>` +
    `<rect x="68" y="12" width="24" height="34" rx="5" fill="#5c6bc0"/><path d="M70 46 L52 126 L108 126 L90 46 Z" fill="#ffe066" opacity=".9"/><rect x="52" y="122" width="56" height="5" fill="#ffb300"/>` +
    `<g transform="rotate(52 250 40)"><rect x="238" y="6" width="24" height="34" rx="5" fill="#5c6bc0"/></g><path d="M243 35 L160 126 L292 126 L257 45 Z" fill="#ffe066" opacity=".45"/><rect x="160" y="122" width="132" height="5" fill="#ffd54f" opacity=".6"/>` +
    lab(80, o.a1 || "high Sun:", o.a2 || "concentrated, hot") + lab(226, o.b1 || "low Sun:", o.b2 || "spread out, cooler"), "A torch straight down and at an angle");
}
/* hands-on: move the Earth round the Sun and watch which half leans in */
export function TiltTool() {
  let m = "jun"; const box = h("div", { class: "simbox" }), pic = h("div"), say = h("div", { class: "small", style: "font-weight:700;text-align:center;min-height:2.6em" });
  const TXT = { jun: "June: the north leans in. The Sun is high there, light is concentrated and days are long: summer in Dubai and London, winter in Sydney.",
                dec: "December: the tilt points the same way in space, but Earth is now on the other side of the Sun. The south leans in: summer in Sydney, winter in Dubai and London." };
  const paint = () => { pic.replaceChildren(tiltPic({ month: m, angle: true })); say.textContent = TXT[m]; };
  box.append(pic, say, h("div", { class: "row" }, h("button", { class: "btn small primary", type: "button", onclick: () => { m = "jun"; paint(); } }, "☀️ June"), h("button", { class: "btn small", type: "button", onclick: () => { m = "dec"; paint(); } }, "❄️ December")));
  paint(); return box;
}
/* day length (hours of daylight) on the longest and shortest days, rounded to the half hour */
export const DAYLEN = [
  { k: "london", n: "London", lat: "51° N", jun: 16.5, dec: 8 },
  { k: "dubai", n: "Dubai", lat: "25° N", jun: 13.5, dec: 10.5 },
  { k: "singapore", n: "Singapore", lat: "1° N", jun: 12, dec: 12 },
  { k: "sydney", n: "Sydney", lat: "34° S", jun: 10, dec: 14.5 },
];
export function dayTable(o = {}) {
  const rows = (o.only ? DAYLEN.filter(d => o.only.includes(d.k)) : DAYLEN);
  return h("div", { class: "vis", html: `<table class="tbl"><tr><th>City</th><th>Latitude</th><th>21 June</th><th>21 December</th></tr>${rows.map(d => `<tr><td>${d.n}</td><td>${d.lat}</td><td>${o.hide === d.k + "jun" ? "?" : d.jun + " h"}</td><td>${o.hide === d.k + "dec" ? "?" : d.dec + " h"}</td></tr>`).join("")}</table>` });
}

/* ---------------- distances ---------------- */
/* planets' average distance from the Sun in AU (1 AU = Earth to Sun, about 150 million km), from NASA's fact sheet */
export const AU = [["Mercury", 0.4], ["Venus", 0.7], ["Earth", 1], ["Mars", 1.5], ["Jupiter", 5.2], ["Saturn", 9.6], ["Uranus", 19.2], ["Neptune", 30.2]];
export function scaleWalk(o = {}) {
  const Wd = 330, per = 300 / 30.2;
  const dots = AU.map(([n, d]) => `<circle cx="${14 + d * per}" cy="${60}" r="${n === "Jupiter" || n === "Saturn" ? 5 : 3}" fill="#ffffff"/>` + (d >= 5 ? `<text x="${Math.min(300, 14 + d * per)}" y="44" text-anchor="middle" style="fill:#fff;font-size:10px">${n}</text>` : "")).join("") +
    `<text x="10" y="84" style="fill:#fff;font-size:9.5px">Mercury, Venus, Earth, Mars: all within 1.5 AU</text>`;
  return svg(Wd, 120, SKY(Wd, 120) + `<circle cx="8" cy="60" r="9" fill="#ffc83d"/><line x1="14" y1="60" x2="316" y2="60" stroke="#7986cb" stroke-width="1.5" stroke-dasharray="3 4"/>` + dots +
    `<text x="165" y="110" text-anchor="middle" ${W_}>${o.cap || "If Earth is 1 m from the Sun, Neptune is 30 m away"}</text>`, "Scale model of planet distances");
}
/* hands-on: walk the scale model. Each step puts one planet on the corridor at 1 AU = 1 metre */
export function ScaleWalkTool() {
  let i = 0; const box = h("div", { class: "simbox" }), pic = h("div"), say = h("div", { class: "small", style: "font-weight:700;text-align:center;min-height:2.6em" });
  const paint = () => { pic.replaceChildren(scaleWalk({ cap: "1 metre on the corridor = 150 million km in space" })); const [n, d] = AU[i]; say.textContent = `${n}: walk ${d} m from the Sun (that's ${Math.round(d * 150).toLocaleString("en-GB")} million km in space).`; };
  box.append(pic, say, h("div", { class: "row" }, h("button", { class: "btn small primary", type: "button", onclick: () => { i = (i + 1) % AU.length; paint(); } }, "👣 Walk to the next planet")));
  paint(); return box;
}
/* light from the Sun takes about 8 minutes to reach Earth; from the nearest other star about 4 years */
export function lightPic(o = {}) {
  return svg(330, 140, SKY(330, 140) + `<circle cx="20" cy="70" r="16" fill="#ffc83d"/><circle cx="310" cy="70" r="7" fill="#ffffff"/>` +
    `<line x1="40" y1="70" x2="300" y2="70" stroke="#ffe066" stroke-width="3" stroke-dasharray="10 6"/>` +
    `<text x="20" y="104" text-anchor="middle" ${W_}>${o.a || "Sun"}</text><text x="310" y="94" text-anchor="end" ${W_}>${o.b || "Proxima Centauri"}</text>` +
    `<text x="170" y="56" text-anchor="middle" ${W_}>${o.cap || "light takes about 4.2 years"}</text>`, "Light travelling between stars");
}
