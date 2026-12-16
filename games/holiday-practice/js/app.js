/* Holiday Practice: one 20-minute activity per subject per day over the winter break.
   - Home: today's activities (one per subject), earlier days below, later days locked.
   - An activity is a list of small screens (../CONTENT.md). Every question records whether he got it right first time,
     how many tries, how sure he said he was and how long he took. Missed questions come back once near the end.
   - Written answers go to the site's writing coach (/api/coach) on paired family devices. Wrong maths answers that no
     note covers get one nudge from /api/diagnose (at most 10 a day). Neither ever gives him the answer.
   - The save (family cloud save, game "holiday-practice") keeps finished activities, skill scores and his written
     pieces. The log (js/log.js) keeps the answer-by-answer record that the next round is designed from.
   - Tests (activity test: true): one go per question and no feedback until the end, a clock in the bar, then the mark,
     then the missed questions come back with the usual help.
   - A page left open for hours, or past midnight, reloads itself when he comes back to the home screen.
   - Practice mode (?practice, or a device not connected to the family): saves in this browser only, no log, no AI.
   Test and preview hooks: ?day=YYYY-MM-DD sets today, ?all opens every day, window.__hpCoach / __hpGuess stand in for the AI. */
import { h, shuffle, say } from "../../fort-defence/js/qcore.js";
import { checkTyped, checkWork, noteFor, light, dubaiDay, revealsAnswer, pretty, mnorm } from "./check.js";
import { ACTIVITIES, SUBJECTS, byId, subjectOf } from "./content.js";
import { startLog, logTask, logAnswer, logWrite, flush } from "./log.js";

const GAME = "holiday-practice";
const Q = new URLSearchParams(location.search);
const FAM = () => window.Family || null;
const practice = Q.has("practice") || !FAM() || !FAM().ready;
const TODAY = /^\d{4}-\d{2}-\d{2}$/.test(Q.get("day") || "") ? Q.get("day") : dubaiDay();
const ALL = Q.has("all");
const app = document.getElementById("app");
const QUESTION = new Set(["mcq", "sort", "order", "type", "work", "write"]);

/* ---------------- save ---------------- */
const LS = "hp.save.v1." + (practice ? "practice" : FAM().player);
const blank = () => ({ v: 1, updated: 0, done: {}, writing: {}, run: null, guess: { d: "", n: 0 } });
let S = blank(), timer = null, saveNote = "";
function readLocal() { try { const o = JSON.parse(localStorage.getItem(LS) || "null"); return o && o.v === 1 ? Object.assign(blank(), o) : null; } catch (e) { return null; } }
function writeLocal() { try { localStorage.setItem(LS, JSON.stringify(S)); } catch (e) {} }
async function loadSave() {
  S = readLocal() || blank();
  if (practice) { saveNote = "Practice: saved on this device only"; return; }
  try {
    const r = await FAM().load(GAME);
    if (r && r.ok && r.state && (r.updated || 0) > (S.updated || 0)) S = Object.assign(blank(), r.state, { updated: r.updated });
    saveNote = r && r.ok ? "Saved to your family account" : "Saving on this device until the internet is back";
  } catch (e) { saveNote = "Saving on this device until the internet is back"; }
}
async function sendSave(keepalive) {
  if (practice) return;
  try {
    const r = await FAM().save(GAME, S, S.updated, keepalive);
    if (r && r.ok === false && r.error === "newer" && r.state && !keepalive) { /* another device saved later: keep the newer copy */ }
  } catch (e) {}
}
function commit() { S.updated = Date.now(); writeLocal(); clearTimeout(timer); timer = setTimeout(() => sendSave(), 1500); }
addEventListener("pagehide", () => { if (!practice) sendSave(true); });

/* ---------------- days ---------------- */
const DAYS = [...new Set(ACTIVITIES.map(a => a.day))].sort();
const isOpen = d => ALL || d <= TODAY;
const fmtDay = d => new Date(d + "T12:00:00Z").toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" });
const doneOf = a => S.done[a.id];

/* ---------------- small helpers ---------------- */
const H = (tag, cls, html) => h(tag, { class: cls, html });
const btn = (label, onclick, cls = "btn") => h("button", { class: cls, type: "button", onclick }, label);
const plainText = html => { const d = document.createElement("div"); d.innerHTML = html || ""; d.querySelectorAll("svg").forEach(s => s.remove()); return d.textContent; };
const dot = c => h("span", { class: "dot " + (c || "none"), "aria-label": c || "" });
function screen(...kids) { app.replaceChildren(...kids.flat().filter(Boolean)); scrollTo(0, 0); }

/* ---------------- home ---------------- */
const LOADED = Date.now();
const stale = () => !Q.has("day") && (dubaiDay() !== TODAY || Date.now() - LOADED > 2 * 3600e3);
function home() {
  if (stale()) { location.reload(); return; }
  const todays = ACTIVITIES.filter(a => a.day === TODAY);
  const unfinished = ACTIVITIES.filter(a => isOpen(a.day) && a.day !== TODAY && !doneOf(a));
  const first = DAYS[0];
  const parts = [h("header", { class: "top" }, h("h1", {}, "🎒 Holiday Practice"), h("p", { class: "muted" }, saveNote))];
  if (todays.length) {
    const left = todays.filter(a => !doneOf(a)).length;
    parts.push(h("h2", {}, "Today, " + fmtDay(TODAY)), h("p", { class: "muted" }, left ? `${left} to do. About 20 minutes each, in any order.` : "All done for today. Well done!"));
    parts.push(...todays.map(card));
  } else if (TODAY < first && !ALL) {
    parts.push(h("div", { class: "panel" }, h("p", {}, `Holiday Practice starts on ${fmtDay(first)}.`), h("p", { class: "muted" }, "One short activity for each subject, every day.")));
  } else {
    parts.push(h("h2", {}, "No new practice today"), h("p", { class: "muted" }, unfinished.length ? "Here are earlier ones you haven't finished, if you want one." : "Enjoy your day off!"));
    parts.push(...unfinished.slice(0, 5).map(card));
  }
  const earlier = DAYS.filter(d => d !== TODAY && isOpen(d));
  if (earlier.length) parts.push(h("details", { class: "days" }, h("summary", {}, ALL ? "All days" : "Earlier days"),
    ...earlier.map(d => { const list = ACTIVITIES.filter(a => a.day === d); const n = list.filter(doneOf).length;
      return h("details", { class: "day" }, h("summary", {}, `${fmtDay(d)}  ·  ${n} of ${list.length} done`), ...list.map(card)); })));
  const later = DAYS.filter(d => !isOpen(d));
  if (later.length) parts.push(h("p", { class: "muted small" }, `🔒 ${later.length} more day${later.length > 1 ? "s" : ""} to come.`));
  parts.push(h("p", { class: "foot" }, btn("For grown-ups", grownUps, "link"), " · ", h("a", { class: "link", href: FAM() ? FAM().link("../../") : "../../" }, "All games")));
  screen(parts);
}
function card(a) {
  const s = subjectOf(a), d = doneOf(a), going = S.run && S.run.act === a.id;
  const sk = d ? Object.values(d.skills || {}) : [];
  return h("div", { class: "card", style: `--cc:${s.color}` },
    h("div", { class: "pic" }, a.pic || "📘"),
    h("div", { class: "body" }, h("div", { class: "eyebrow" }, s.name + (a.test ? " · 📝 Test" : "")), h("h3", {}, a.title), h("p", { class: "muted" }, a.goal || ""),
      d ? h("p", { class: "small" }, "✅ Done · ", ...sk.map(([r, t]) => dot(light(r, t)))) : null),
    btn(going ? "Carry on" : d ? "Again" : "Start", () => begin(a, going), d && !going ? "btn quiet" : "btn"));
}

/* ---------------- grown-ups: results ---------------- */
function grownUps() {
  const done = ACTIVITIES.filter(doneOf);
  const rows = done.map(a => { const d = doneOf(a), s = subjectOf(a);
    return h("tr", {}, h("td", {}, a.day.slice(5)), h("td", {}, s.name), h("td", {}, (a.test ? "📝 " : "") + a.title), h("td", {}, `${d.first}/${d.total}`), h("td", {}, d.mins + " min"),
      h("td", {}, ...Object.entries(d.skills || {}).map(([k, [r, t]]) => h("div", { class: "small" }, dot(light(r, t)), ` ${a.skills[k] || k} (${r}/${t})`)))); });
  const pieces = Object.entries(S.writing || {}).sort((x, y) => (y[1].at || 0) - (x[1].at || 0)).map(([k, w]) =>
    h("div", { class: "panel" }, h("p", {}, h("b", {}, w.q)), ...Object.entries(w.parts || {}).map(([pk, v]) => h("p", {}, h("span", { class: "eyebrow" }, pk + " "), v)),
      w.coach ? h("p", { class: "small" }, ...w.coach.lines.map(l => h("span", { class: "tag " + (l.met ? "ok" : "no") }, (l.met ? "✓ " : "· ") + l.name)), w.coach.fix ? " " + w.coach.fix : "")
        : h("p", { class: "small muted" }, "Not checked by the coach.")));
  screen(h("header", { class: "top" }, btn("◂ Back", home, "link"), h("h1", {}, "Results")),
    h("p", { class: "muted" }, practice ? "Practice mode: these results are on this device only." : "First-try scores. Green 80% or more, amber 50 to 79%, red under 50%."),
    done.length ? h("div", { class: "scroll" }, h("table", {}, h("tr", {}, ...["Day", "Subject", "Activity", "First try", "Time", "Skills"].map(t => h("th", {}, t))), ...rows)) : h("p", {}, "Nothing finished yet."),
    pieces.length ? [h("h2", {}, "Writing"), ...pieces] : null);
}

/* ---------------- running an activity ---------------- */
let A = null, R = null;   // the activity, and the run { act, i, res, fix, fq, fp, t0 }
function begin(a, resume) {
  A = a;
  if (resume && S.run && S.run.act === a.id) R = S.run;
  else { R = { act: a.id, i: 0, res: {}, fix: false, fq: null, fp: 0, t0: Date.now() }; logTask("start", a.id, a.test ? { r: a.round, test: 1 } : { r: a.round }); }
  S.run = R; commit(); show();
}
function quit() { commit(); flush(); A = null; home(); }
const steps = () => A.steps;
const testing = fixing => !!(A && A.test && !fixing);   // first pass of a test: one go, no feedback
const saved = () => h("p", { class: "muted" }, "Answer saved.");
/* the questions he missed first time (sort: only the items he missed) */
function missed() {
  const out = [];
  steps().forEach((s, i) => { const r = R.res[i]; if (!QUESTION.has(s.t) || s.t === "write" || !r) return; if (!r.ok) out.push(i); });
  return out;
}
function advance() {
  if (R.fq) { R.fp++; if (R.fp >= R.fq.length) { R.fq = null; R.i++; } }
  else R.i++;
  const s = steps()[R.i];
  if (!R.fix && (R.i >= steps().length || (s && s.t === "check"))) {
    R.fix = true; const m = missed();
    if (m.length) { R.fq = m; R.fp = -1; }   // -1: the "let's fix these" card first
    else if (s && s.t === "check") R.i++;
  } else if (s && s.t === "check") R.i++;
  commit(); show();
}
function show() {
  if (R.fq) { if (R.fp < 0) return fixIntro(); return run(R.fq[R.fp], true); }
  if (R.i >= steps().length) return finish();
  run(R.i, false);
}
function frame(stepIdx, kids, fixing) {
  const n = steps().length, pct = Math.round(100 * Math.min(R.i, n) / n);
  const s = steps()[stepIdx];
  const readBtn = h("button", { class: "say", type: "button", title: "Read this out loud", onclick: () => say(plainText((s.q || s.text || "") + " " + (s.more || "") + " " + (s.c ? s.c.join(". ") : ""))) }, "🔊");
  screen(h("div", { class: "bar" }, h("button", { class: "x", type: "button", title: "Stop for now (it saves)", onclick: quit }, "✕"),
      h("div", { class: "prog" }, h("i", { style: `width:${pct}%` })), readBtn,
      A.test && !fixing ? h("span", { class: "muted small clock", title: "Time so far" }, "⏱ " + Math.floor((Date.now() - R.t0) / 60000) + " min") : null),
    fixing ? h("p", { class: "eyebrow fixing" }, "🔁 Fix-up") : h("p", { class: "eyebrow" }, subjectOf(A).name + " · " + (A.test ? "📝 " : "") + A.title),
    kids);
}
function passage(s) { const p = s.p && A.passages && A.passages[s.p]; return p ? h("details", { class: "passage", open: true }, h("summary", {}, "📄 Read this"), H("div", "ptext", p)) : null; }
const pic = s => s.pic ? H("div", "spic", s.pic) : null;
function fixIntro() {
  frame(R.i < steps().length ? R.i : steps().length - 1, [h("div", { class: "center" }, H("div", "spic", "🔁"),
    A.test ? h("h2", {}, `Test done: ${tally().first} of ${tally().total}`) : null,
    h(A.test ? "p" : "h2", { class: A.test ? "big" : "" }, `Let's fix the ${R.fq.length === 1 ? "one" : R.fq.length} you missed`), h("p", { class: "muted" }, A.test ? "Same questions, with help this time. This is where the learning sticks." : "Same questions, one more go. This is where the learning sticks."),
    btn("Go ▸", () => { R.fp = 0; commit(); show(); }))]);
}

/* confidence: he locks in an answer with how sure he is */
const SURE = [["s", "I'm sure"], ["t", "I think so"], ["g", "Just guessing"]];
function lockRow(onLock, firstTry) {
  if (!firstTry) return h("div", { class: "lock" }, btn("Check", () => onLock("")));
  return h("div", { class: "lock" }, h("span", { class: "muted small" }, "How sure are you?"), ...SURE.map(([k, l]) => btn(l, () => onLock(k), "btn sure-" + k)));
}
function record(stepIdx, fixing, d) {
  const s = steps()[stepIdx];
  if (fixing) { const r = R.res[stepIdx] || {}; r.fix = d.ok ? 1 : 0; R.res[stepIdx] = r; }
  else R.res[stepIdx] = d;
  logAnswer(Object.assign({ act: A.id, st: stepIdx, sk: s.skill || "", t: s.t, fx: fixing ? 1 : 0 }, d));
  commit();
}
const nextBtn = () => btn("Next ▸", advance, "btn go");

let CUR = null;
function run(i, fixing) {
  const s = steps()[i]; CUR = { i, fixing, t: s.t };
  ({ learn, mcq, sort, order, type, work, write }[s.t] || learn)(s, i, fixing);
  if (["mcq", "order", "type"].includes(s.t)) hold(fixing);   // sort holds each item itself
}
/* an activity with wait: N keeps the answers locked for N seconds on each new screen (first try only), so he reads first */
function hold(fixing) {
  const sec = A && A.wait; if (!sec || fixing || window.__hpNoWait) return;
  app.querySelectorAll(".wait").forEach(n => n.remove());
  const els = [...app.querySelectorAll(".choices button, .bins button, .pool button, input.answer")].filter(e => !e.disabled);
  if (!els.length) return;
  els.forEach(e => (e.disabled = true));
  let left = sec; const note = h("p", { class: "muted small wait" }, `Read it first… ${left}`);
  const q = app.querySelector(".q"); q ? q.after(note) : app.append(note);
  const tick = setInterval(() => {
    if (--left > 0) { note.textContent = `Read it first… ${left}`; return; }
    clearInterval(tick); note.remove(); els.forEach(e => (e.disabled = false));
    const inp = els.find(e => e.tagName === "INPUT"); if (inp && inp.isConnected) inp.focus();
  }, 1000);
}

function learn(s, i) {
  frame(i, [pic(s), passage(s), H("p", "big", s.text || ""), s.more ? H("p", "", s.more) : null, h("div", { class: "actions" }, nextBtn())]);
}

function mcq(s, i, fixing) {
  const t0 = Date.now(); let tries = 0, conf = "", pickIdx = -1, firstOk = null;
  const order = shuffle(s.c.map((_, k) => k));
  const fb = h("div", { class: "fb" }), act = h("div", { class: "actions" });
  const buttons = order.map(k => { const b = h("button", { class: "choice", type: "button", "data-k": k, html: s.c[k], onclick: () => pick(k, b) }); return b; });
  function pick(k, b) { if (b.disabled) return; pickIdx = k; buttons.forEach(x => x.classList.toggle("sel", x === b)); act.replaceChildren(lockRow(lock, tries === 0)); }
  function lock(c) {
    if (pickIdx < 0) return; tries++; if (tries === 1) conf = c;
    const ok = pickIdx === s.a, b = buttons[order.indexOf(pickIdx)];
    if (testing(fixing)) {
      buttons.forEach(x => (x.disabled = true)); fb.replaceChildren(saved());
      record(i, fixing, Object.assign({ ok: ok ? 1 : 0, tr: 1, cf: conf, ms: Date.now() - t0 }, ok ? {} : { pk: plainText(s.c[pickIdx]).slice(0, 60) }));
      act.replaceChildren(nextBtn()); return;
    }
    if (firstOk === null) firstOk = ok;
    if (ok) {
      b.classList.add("right"); buttons.forEach(x => (x.disabled = true));
      fb.replaceChildren(H("p", "good", "✓ " + (s.why || "Right!")));
      record(i, fixing, { ok: firstOk ? 1 : 0, tr: tries, cf: conf, ms: Date.now() - t0 });
      act.replaceChildren(nextBtn());
    } else {
      b.classList.add("wrong"); b.disabled = true; b.classList.remove("sel");
      const note = (s.notes && s.notes[s.c[pickIdx]]) || "Not this one.";
      if (tries < 2) { fb.replaceChildren(H("p", "bad", "✗ " + note), h("p", { class: "muted small" }, "Have another go.")); act.replaceChildren(); pickIdx = -1; }
      else {
        buttons[order.indexOf(s.a)].classList.add("right"); buttons.forEach(x => (x.disabled = true));
        fb.replaceChildren(H("p", "bad", "✗ " + note), H("p", "good", "The answer: " + s.c[s.a] + ". " + (s.why || "")));
        record(i, fixing, { ok: 0, tr: tries, cf: conf, ms: Date.now() - t0, pk: plainText(s.c[pickIdx]).slice(0, 60) });
        act.replaceChildren(nextBtn());
      }
    }
  }
  frame(i, [passage(s), pic(s), H("p", "q", s.q), h("div", { class: "choices" }, buttons), fb, act], fixing);
}

function sort(s, i, fixing) {
  const t0 = Date.now();
  const prev = R.res[i];
  const idxs = fixing && prev && prev.wrong ? prev.wrong.slice() : shuffle(s.items.map((_, k) => k));
  let pos = 0, right = 0; const wrong = [];
  const box = h("div", {}), fb = h("div", { class: "fb" }), act = h("div", { class: "actions" });
  function item() {
    if (pos >= idxs.length) return done();
    const it = s.items[idxs[pos]];
    box.replaceChildren(h("p", { class: "muted small" }, `${pos + 1} of ${idxs.length}`), h("div", { class: "sortitem", "data-k": idxs[pos], html: it.x }),
      h("div", { class: "bins" }, ...s.bins.map((b, k) => { const x = btn(h("span", { html: b }), () => place(k), "btn bin"); x.dataset.b = k; return x; })));
    fb.replaceChildren(); act.replaceChildren();
    if (box.isConnected) hold(fixing);
  }
  function place(k) {
    const it = s.items[idxs[pos]];
    box.querySelectorAll(".bin").forEach(b => (b.disabled = true));
    if (testing(fixing)) { if (k === it.b) right++; else wrong.push(idxs[pos]); pos++; item(); return; }
    if (k === it.b) { right++; fb.replaceChildren(H("p", "good", "✓ " + (it.why ? it.why : s.bins[it.b]))); }
    else { wrong.push(idxs[pos]); fb.replaceChildren(H("p", "bad", `✗ This one goes in <b>${s.bins[it.b]}</b>. ` + (it.why || ""))); }
    pos++; act.replaceChildren(btn(pos >= idxs.length ? "Done ▸" : "Next item ▸", item, "btn go"));
  }
  function done() {
    record(i, fixing, { ok: wrong.length ? 0 : 1, r: right, n: idxs.length, wrong, ms: Date.now() - t0 });
    if (testing(fixing)) { box.replaceChildren(saved()); act.replaceChildren(nextBtn()); return; }
    box.replaceChildren(H("p", "big", wrong.length ? `${right} of ${idxs.length} right first time.` : `All ${idxs.length} right!`));
    fb.replaceChildren(s.why ? H("p", "", s.why) : "");
    act.replaceChildren(nextBtn());
  }
  frame(i, [passage(s), H("p", "q", s.q), box, fb, act], fixing); item();
}

function order(s, i, fixing) {
  const t0 = Date.now(); let tries = 0, conf = "", firstOk = null;
  let pool = shuffle(s.items.map((_, k) => k)); if (pool.every((v, k) => v === k) && pool.length > 1) pool.reverse();
  let placed = [];
  const list = h("ol", { class: "placed" }), poolBox = h("div", { class: "pool" }), fb = h("div", { class: "fb" }), act = h("div", { class: "actions" });
  function draw(marks) {
    list.replaceChildren(...placed.map((k, p) => h("li", { class: marks ? (marks[p] ? "right" : "wrong") : "" }, h("button", { type: "button", class: "chip", html: s.items[k], onclick: () => { if (marks) return; placed.splice(p, 1); pool.push(k); draw(); } }))));
    poolBox.replaceChildren(...pool.map(k => h("button", { type: "button", class: "chip", "data-k": k, html: s.items[k], onclick: () => { pool = pool.filter(x => x !== k); placed.push(k); draw(); } })));
    if (!marks) act.replaceChildren(pool.length ? h("p", { class: "muted small" }, "Tap them in order, first to last. Tap one again to take it back.") : lockRow(lock, tries === 0));
  }
  function lock(c) {
    tries++; if (tries === 1) conf = c;
    const marks = placed.map((k, p) => k === p), ok = marks.every(Boolean);
    if (firstOk === null) firstOk = ok;
    if (testing(fixing)) {
      list.querySelectorAll("button").forEach(b => (b.disabled = true)); fb.replaceChildren(saved());
      record(i, fixing, { ok: ok ? 1 : 0, tr: 1, cf: conf, ms: Date.now() - t0 }); act.replaceChildren(nextBtn()); return;
    }
    if (ok) { draw(marks); fb.replaceChildren(H("p", "good", "✓ " + (s.why || "Right order!"))); record(i, fixing, { ok: firstOk ? 1 : 0, tr: tries, cf: conf, ms: Date.now() - t0 }); act.replaceChildren(nextBtn()); return; }
    if (tries < 2) {
      draw(marks); fb.replaceChildren(H("p", "bad", `✗ ${marks.filter(Boolean).length} of ${marks.length} are in the right place (green).`));
      act.replaceChildren(btn("Try again", () => { const keep = []; placed.forEach((k, p) => { if (marks[p] && placed.slice(0, p).every((kk, pp) => marks[pp])) keep.push(k); else pool.push(k); }); placed = keep; fb.replaceChildren(); draw(); }));
    } else {
      placed = s.items.map((_, k) => k); pool = []; draw(placed.map(() => true));
      fb.replaceChildren(H("p", "bad", "Here is the right order."), s.why ? H("p", "", s.why) : "");
      record(i, fixing, { ok: 0, tr: tries, cf: conf, ms: Date.now() - t0 }); act.replaceChildren(nextBtn());
    }
  }
  frame(i, [passage(s), H("p", "q", s.q), list, poolBox, fb, act], fixing); draw();
}

const answerText = ans => ans.es ? ans.es[0] : ans.words ? ans.words[0] : "expr" in ans ? pretty(ans.expr) : String(ans.num);
const isMaths = ans => ans && ("expr" in ans || "num" in ans);
function type(s, i, fixing) {
  const t0 = Date.now(); let tries = 0, conf = "", firstOk = null, knownNote = 0;
  const inp = h("input", { class: "answer", type: "text", autocomplete: "off", autocapitalize: "off", spellcheck: "false", "aria-label": "Your answer", inputmode: "num" in s.ans ? "decimal" : null });
  const fb = h("div", { class: "fb" }), act = h("div", { class: "actions" });
  inp.addEventListener("keydown", e => { if (e.key === "Enter" && inp.value.trim()) { const b = act.querySelector("button"); b && b.click(); } });
  inp.addEventListener("input", () => { if (!act.querySelector(".go")) act.replaceChildren(inp.value.trim() ? lockRow(lock, tries === 0) : ""); });
  function lock(c) {
    const typed = inp.value; const r = checkTyped(s.ans, typed);
    if (r.empty) return;
    if (r.msg && !r.ok && !r.close) { fb.replaceChildren(h("p", { class: "muted" }, r.msg)); return; }   // couldn't read it: not a try
    tries++; if (tries === 1) conf = c;
    if (firstOk === null) firstOk = !!r.ok;
    if (testing(fixing)) {
      inp.disabled = true; fb.replaceChildren(saved());
      record(i, fixing, { ok: r.ok ? 1 : 0, tr: 1, cf: conf, ms: Date.now() - t0, ac: r.accent ? 1 : 0 }); act.replaceChildren(nextBtn()); return;
    }
    if (r.ok) {
      inp.disabled = true; inp.classList.add("right");
      const extra = r.accent ? `Watch the accent: <b>${r.accent}</b>. ` : r.spell ? `Spelling: <b>${r.spell}</b>. ` : "";
      fb.replaceChildren(H("p", "good", "✓ " + extra + (s.why || "")));
      record(i, fixing, { ok: firstOk ? 1 : 0, tr: tries, cf: conf, ms: Date.now() - t0, nt: knownNote, ac: r.accent ? 1 : 0 });
      act.replaceChildren(nextBtn()); return;
    }
    const note = noteFor(s, typed); if (note) knownNote = 1;
    if (tries < 2) {
      fb.replaceChildren(H("p", "bad", "✗ " + (r.msg && r.close ? r.msg : note || "Not yet.")), s.hint ? H("p", "hint", "💡 " + s.hint) : "");
      act.replaceChildren(); inp.select();
      if (!note && isMaths(s.ans) && !r.close) guess(s, typed, fb);
    } else {
      inp.disabled = true; inp.classList.add("wrong");
      fb.replaceChildren(note ? H("p", "bad", "✗ " + note) : "", H("p", "good", `The answer: <b>${answerText(s.ans)}</b>. ` + (s.why || "")));
      record(i, fixing, { ok: 0, tr: tries, cf: conf, ms: Date.now() - t0, nt: knownNote });
      act.replaceChildren(nextBtn());
    }
  }
  frame(i, [passage(s), pic(s), H("p", "q", s.q), inp, fb, act], fixing);
  setTimeout(() => inp.focus(), 50);
}

function work(s, i, fixing) {
  const t0 = Date.now(); let tries = 0, conf = "", firstOk = null;
  const need = s.lines || 2;
  const rows = h("div", { class: "work" }), fb = h("div", { class: "fb" }), act = h("div", { class: "actions" });
  const inputs = [];
  function addLine(focus) {
    const inp = h("input", { class: "answer line", type: "text", autocomplete: "off", autocapitalize: "off", spellcheck: "false", "aria-label": `Line ${inputs.length + 1}` });
    inp.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); const k = inputs.indexOf(inp); if (k === inputs.length - 1 && inp.value.trim()) addLine(true); else if (inputs[k + 1]) inputs[k + 1].focus(); } });
    inp.addEventListener("input", () => { inp.classList.remove("wrong"); refresh(); });
    inputs.push(inp); rows.append(h("div", { class: "lrow" }, h("span", { class: "eq" }, "="), inp));
    if (focus) inp.focus();
  }
  function refresh() { if (act.querySelector(".go")) return; act.replaceChildren(btn("+ Add a line", () => addLine(true), "btn quiet"), inputs.some(x => x.value.trim()) ? lockRow(lock, tries === 0) : ""); }
  function lock(c) {
    const r = checkWork(s, inputs.map(x => x.value));
    if (r.empty) return;
    inputs.forEach(x => x.classList.remove("wrong", "right"));
    if (r.short) { fb.replaceChildren(H("p", "hint", "💡 " + r.msg)); return; }   // right, but no working shown: not a try
    tries++; if (tries === 1) conf = c;
    if (firstOk === null) firstOk = !!r.ok;
    const filled = inputs.filter(x => x.value.trim());
    if (testing(fixing)) {
      inputs.forEach(x => (x.disabled = true)); fb.replaceChildren(saved());
      record(i, fixing, { ok: r.ok ? 1 : 0, tr: 1, cf: conf, ms: Date.now() - t0, ln: filled.length, bl: r.ok ? -1 : r.bad });
      act.replaceChildren(nextBtn()); return;
    }
    if (r.ok) {
      inputs.forEach(x => { x.disabled = true; }); filled.forEach(x => x.classList.add("right"));
      fb.replaceChildren(H("p", "good", "✓ Every line is equal and it's finished. " + (s.why || "")));
      record(i, fixing, { ok: firstOk ? 1 : 0, tr: tries, cf: conf, ms: Date.now() - t0, ln: filled.length });
      act.replaceChildren(nextBtn()); return;
    }
    if (r.bad >= 0 && filled[r.bad]) filled[r.bad].classList.add("wrong");
    const note = r.bad >= 0 ? noteFor(s, filled[r.bad] ? filled[r.bad].value : "") : noteFor(s, filled.length ? filled[filled.length - 1].value : "");
    if (tries < 2) { fb.replaceChildren(H("p", "bad", "✗ " + (note || r.msg)), s.hint ? H("p", "hint", "💡 " + s.hint) : ""); refresh(); }
    else {
      inputs.forEach(x => (x.disabled = true));
      fb.replaceChildren(H("p", "bad", "✗ " + (note || r.msg)), H("p", "good", `The answer: <b>${answerText(s.ans)}</b>. ` + (s.why || "")));
      record(i, fixing, { ok: 0, tr: tries, cf: conf, ms: Date.now() - t0, ln: filled.length, bl: r.bad });
      act.replaceChildren(nextBtn());
    }
  }
  frame(i, [passage(s), pic(s), H("p", "q", s.q), h("p", { class: "muted small" }, "One step per line. Every line must still be equal to the question."), rows, fb, act], fixing);
  for (let k = 0; k < need; k++) addLine(k === 0);
  refresh();
}

/* ---------------- the AI coach ---------------- */
async function coach(task) {
  if (window.__hpCoach) return window.__hpCoach(task);
  const pass = FAM() && FAM().pass;
  if (practice || !pass) return { away: true, why: "practice" };
  try {
    const r = await fetch("/api/coach", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ pass, task }) });
    if (!r.ok) return { away: true, why: "http " + r.status };
    const j = await r.json(); return j && Array.isArray(j.lines) ? j : { away: true, why: "bad reply" };
  } catch (e) { return { away: true, why: "offline" }; }
}
async function guess(s, typed, fb) {
  const today = dubaiDay(); if (S.guess.d !== today) S.guess = { d: today, n: 0 };
  if (S.guess.n >= 10) return;
  const spec = s.ans, answer = "expr" in spec ? spec.expr : String(spec.num);
  let res = null;
  if (window.__hpGuess) { S.guess.n++; res = await window.__hpGuess({ question: plainText(s.q), answer, typed }); }
  else {
    const pass = FAM() && FAM().pass; if (practice || !pass) return;
    S.guess.n++; commit();
    try { const r = await fetch("/api/diagnose", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ pass, question: plainText(s.q).slice(0, 300), answer, typed: mnorm(typed).slice(0, 60), topic: A.title }) }); res = r.ok ? await r.json() : null; } catch (e) { res = null; }
  }
  if (!res || !res.guess || revealsAnswer(res.guess + " " + (res.nudge || ""), spec) || !fb.isConnected) return;
  fb.append(h("p", { class: "hint" }, h("b", {}, "🤖 Coach: "), res.guess + (res.nudge ? " " + res.nudge : "")));
}

/* Written answers come one part at a time (point, then evidence, then explain, then link), each with a sentence
   starter he can change, and the question's key words beside the point. The coach check waits until his text has
   changed since the last check, so a second check is never spent on the same words. */
const STARTS = { evidence: "For example, ", explain: "This shows that ", link: "Overall, " };
function write(s, i, fixing) {
  const key = A.id + ":" + i, t0 = Date.now();
  const prev = (S.writing[key] && S.writing[key].parts) || {};
  const framed = ["peel", "pe", "lit"].includes(s.coach.kind);
  let checks = 0, first = null, sent = null;
  const boxes = s.parts.map(p => {
    const ta = h("textarea", { rows: 3, "aria-label": p.label, spellcheck: s.coach.kind === "es" ? "false" : "true", lang: s.coach.kind === "es" ? "es" : "en-GB" });
    const start = "start" in p ? p.start : framed ? STARTS[p.k] || "" : "";
    ta.value = prev[p.k] || ""; ta.addEventListener("input", () => { keep(); refresh(); });
    return { p, ta, start };
  });
  const text = () => JSON.stringify(boxes.map(b => b.ta.value.trim()));
  function enough(b) {
    const v = b.ta.value.trim(), st = b.start.trim();
    return v.length >= 3 && !(st && v.startsWith(st) && v.length - st.length < 3);
  }
  let cur = 0; while (cur < boxes.length - 1 && enough(boxes[cur])) cur++;
  const stack = h("div", { class: "frame" }), keysRow = h("span", { class: "keys" });
  const fb = h("div", { class: "fb" }), act = h("div", { class: "actions" });
  function keep() { const parts = {}; boxes.forEach(b => (parts[b.p.k] = b.ta.value)); S.writing[key] = Object.assign(S.writing[key] || {}, { q: plainText(s.q), parts, at: Date.now() }); writeLocal(); }
  function filled() { return boxes.every(enough); }
  function showKeys() {
    if (!s.keys || !s.keys.length || !boxes[0]) return;
    const v = boxes[0].ta.value.toLowerCase();
    keysRow.replaceChildren(h("span", { class: "muted small" }, "Key words from the question: "),
      ...s.keys.map(k => h("span", { class: "key" + (v.includes(k.toLowerCase()) ? " used" : "") }, (v.includes(k.toLowerCase()) ? "✓ " : "") + k)));
  }
  function draw() {
    const b = boxes[cur];
    if (b && !b.ta.value.trim() && b.start) { b.ta.value = b.start; keep(); }
    stack.replaceChildren(...boxes.slice(0, cur + 1).map((b, k) => h("label", { class: "part" + (k === cur && boxes.length > 1 ? " now" : "") },
      boxes.length > 1 ? h("span", { class: "step muted small" }, "Step " + (k + 1) + " of " + boxes.length + " · ") : "",
      h("span", { class: "plabel" }, b.p.label),
      k === cur && b.p.hint ? h("span", { class: "muted small" }, " " + b.p.hint) : "",
      k === 0 ? keysRow : "", b.ta)));
    showKeys();
    try { b.ta.focus(); const n = b.ta.value.length; b.ta.setSelectionRange(n, n); } catch (e) {}
  }
  function nextPart() { keep(); commit(); cur++; draw(); refresh(); }
  function refresh() {
    showKeys();
    if (act.querySelector(".go")) return;
    if (cur < boxes.length - 1) {
      act.replaceChildren(enough(boxes[cur]) ? btn("Next part ▸", nextPart) : h("p", { class: "muted small" }, "Finish this part, then go on."));
      return;
    }
    if (!filled()) { act.replaceChildren(h("p", { class: "muted small" }, "Write something in every box."), checks ? btn("Next ▸", finishWrite, "btn quiet") : ""); return; }
    const same = checks && sent === text();
    const go = btn(checks ? "Check again" : testing(fixing) ? "Hand it in" : "Check my writing", check); if (same) go.disabled = true;
    act.replaceChildren(same ? h("p", { class: "muted small" }, "Change your writing, then check again.") : "", go, checks ? btn("Next ▸", finishWrite, "btn quiet") : "");
  }
  async function check() {
    if (checks && sent === text()) return;
    keep(); commit(); checks++; sent = text();
    act.replaceChildren(h("p", { class: "muted" }, testing(fixing) ? "Handing it in…" : "The coach is reading it…"));
    const parts = {}; boxes.forEach(b => (parts[b.p.k] = b.ta.value.trim()));
    const res = await coach({ kind: s.coach.kind, question: plainText(s.q), facts: s.coach.facts || [], model: s.coach.model || "", parts });
    if (res.away && testing(fixing)) {
      logWrite({ act: A.id, st: i, sk: s.skill || "", away: 1, why: String(res.why || "").slice(0, 30) });
      S.writing[key].coach = null; commit(); return finishWrite();
    }
    if (res.away) {
      fb.replaceChildren(h("p", {}, practice ? "In practice mode the coach is off, so check it yourself:" : "The coach can't check it right now, so it's saved for a grown-up to read. Check it yourself:"),
        h("ul", { class: "selfcheck" }, ...s.parts.map(p => h("li", {}, h("b", {}, p.label + ": "), p.hint || ""))));
      logWrite({ act: A.id, st: i, sk: s.skill || "", away: 1, why: String(res.why || "").slice(0, 30) });
      S.writing[key].coach = null; commit();
      act.replaceChildren(btn("Next ▸", finishWrite, "btn go")); return;
    }
    const met = res.lines.filter(l => l.met).length;
    if (first === null) first = { met, n: res.lines.length };
    S.writing[key].coach = { lines: res.lines, praise: res.praise, fix: res.fix, tries: checks }; commit();
    logWrite({ act: A.id, st: i, sk: s.skill || "", try: checks, met: res.lines.map(l => (l.met ? 1 : 0)), names: res.lines.map(l => l.name.slice(0, 14)) });
    if (testing(fixing)) return finishWrite();   // a test hands it in once; the coach's lines show at the end
    fb.replaceChildren(h("ul", { class: "rubric" }, ...res.lines.map(l => h("li", { class: l.met ? "right" : "todo" }, h("b", {}, (l.met ? "✓ " : "○ ") + l.name), l.note ? " · " + l.note : ""))),
      res.praise ? h("p", { class: "good" }, "👍 " + res.praise) : "", res.fix ? h("p", { class: "hint" }, "💡 " + res.fix) : "");
    if (met === res.lines.length || checks >= 2) act.replaceChildren(btn("Next ▸", finishWrite, "btn go"));
    else refresh();
  }
  function finishWrite() {
    keep();
    const c = S.writing[key].coach, last = c ? c.lines.filter(l => l.met).length : null;
    record(i, fixing, first ? { ok: first.met === first.n ? 1 : 0, r: last, n: first.n, f: first.met, ms: Date.now() - t0 } : { ok: 0, away: 1, ms: Date.now() - t0 });
    advance();
  }
  frame(i, [passage(s), pic(s), H("p", "q", s.q), stack, fb, act], fixing);
  draw(); refresh();
}

/* ---------------- the end of an activity ---------------- */
function tally() {
  const sk = {}; let first = 0, total = 0;
  steps().forEach((s, i) => {
    const r = R.res[i]; if (!QUESTION.has(s.t) || !r) return;
    let got, of;
    if (s.t === "sort") { got = r.r || 0; of = r.n || 1; }
    else if (s.t === "write") { if (r.away) return; got = r.f || 0; of = r.n || 1; }
    else { got = r.ok ? 1 : 0; of = 1; }
    first += got; total += of;
    const k = s.skill || "other"; sk[k] = sk[k] || [0, 0]; sk[k][0] += got; sk[k][1] += of;
  });
  return { sk, first, total };
}
function finish() {
  const { sk, first, total } = tally();
  const mins = Math.max(1, Math.round((Date.now() - R.t0) / 60000));
  const fixed = R.fq === null && Object.values(R.res).filter(r => r.fix === 1).length;
  S.done[A.id] = { at: Date.now(), mins, first, total, skills: sk, round: A.round, test: A.test ? 1 : 0, times: ((S.done[A.id] && S.done[A.id].times) || 0) + 1 };
  logTask("done", A.id, { first, total, mins, test: A.test ? 1 : 0, sk: Object.fromEntries(Object.entries(sk).map(([k, [r, t]]) => [k, r + "/" + t])) });
  S.run = null; commit(); flush();
  const a = A;
  const pc = total ? Math.round(100 * first / total) : 0;
  const notes = a.test ? a.steps.map((s, i) => s.t === "write" && S.writing[a.id + ":" + i] && S.writing[a.id + ":" + i].coach).filter(Boolean) : [];
  screen(h("div", { class: "center" }, H("div", "spic", "🎉"), h("h2", {}, a.test ? "Test done!" : "Done!"),
    h("p", { class: "big" }, a.test ? `Your mark: ${first} of ${total} (${pc}%)` : `${first} of ${total} right first time`), h("p", { class: "muted" }, `${mins} minute${mins > 1 ? "s" : ""}` + (fixed ? ` · fixed ${fixed} in the fix-up` : ""))),
    h("ul", { class: "skills" }, ...Object.entries(sk).map(([k, [r, t]]) => h("li", {}, dot(light(r, t)), " ", a.skills[k] || k))),
    ...notes.map(c => h("ul", { class: "rubric" }, ...c.lines.map(l => h("li", { class: l.met ? "right" : "todo" }, h("b", {}, (l.met ? "✓ " : "○ ") + l.name), l.note ? " · " + l.note : "")))),
    h("p", { class: "muted small" }, "Green: got it. Amber: nearly. Red: we'll practise it again soon."),
    h("div", { class: "actions" }, btn("Back to today ▸", () => { A = null; home(); }, "btn go")));
}

/* ---------------- start ---------------- */
(async () => {
  await loadSave();
  startLog(practice);
  home();
  window.__hp = { get S() { return S; }, get R() { return R; }, get act() { return A && A.id; }, get cur() { return A && R && (R.fq && R.fp < 0 ? { intro: 1 } : R.i >= steps().length && !R.fq ? { end: 1 } : CUR); }, practice, TODAY };
})();
