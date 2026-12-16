// Holiday Practice play-test (Playwright, local server, stand-in database and stand-in AI: no real data, no key spent).
// 1. Connected family device on Mon 14 Dec: home shows today's 5 activities; later days locked.
// 2. Every activity in the round is played to the end with right answers (every screen type renders and accepts its
//    own answer): no page errors, the save records each one as done, the log gets answers with skills.
// 3. One activity with wrong first tries: notes show, the fix-up comes back with only the missed questions, the
//    traffic lights show amber/red, a maths slip gets the coach's nudge, a guess that gives the answer away is dropped.
// 4. Writing: the coach marks it (stand-in), "check again" works, the piece is in the save, the log has no free text.
// 5. Practice mode: no log, no coach, self-check list instead. Fort Defence's save is never touched.
// Usage: node games/holiday-practice/tests/play-test.js [ipad]   SHOTS=dir/ also saves screenshots.
const { chromium } = require("playwright"); const { serve } = require("../../fort-defence/tests/mock"); const path = require("path");
const IPAD = process.argv.includes("ipad"), SHOTS = process.env.SHOTS || "";
let fails = 0; const check = (c, n) => { console.log((c ? "  ok   " : "  FAIL ") + n); if (!c) fails++; };
const VIEW = IPAD ? { width: 820, height: 1180 } : { width: 1280, height: 800 };

async function ctxFor(b, opts = {}) {
  const c = await b.newContext({ viewport: VIEW, hasTouch: IPAD });
  const db = { progress: {}, logs: [], rpc: [] };
  await c.route("**/fonts.googleapis.com/**", r => r.fulfill({ status: 200, contentType: "text/css", body: "" }));
  await c.route("**/rest/v1/rpc/**", async route => {
    const fn = route.request().url().split("/rpc/")[1]; const b = JSON.parse(route.request().postData() || "{}"); let out = { ok: false };
    db.rpc.push(fn + ":" + (b.p_game || ""));
    if (fn === "fl_family") out = { ok: true, players: [{ slug: "oliver", nickname: "Oliver", avatar: "🦊", games: {} }] };
    if (fn === "fl_load") { const r = db.progress[b.p_game]; out = r ? { ok: true, state: r.state, updated: r.updated } : { ok: true, state: null, updated: 0 }; }
    if (fn === "fl_save") { db.progress[b.p_game] = { state: b.p_state, updated: b.p_updated }; out = { ok: true }; }
    if (fn === "fl_log") { db.logs.push(b); out = { ok: true, n: b.p_events.length }; }
    await route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify(out) });
  });
  if (opts.allMet) await c.addInitScript(() => { window.__coachAllMet = true; });
  if (!opts.wait) await c.addInitScript(() => { window.__hpNoWait = true; });   // the read-first wait has its own check (5c)
  if (!opts.practice) await c.addInitScript(() => { localStorage.setItem("family.link.v1", JSON.stringify({ k: "testkey", p: "oliver" })); });
  await c.addInitScript(() => {
    window.__coachCalls = []; window.__guessCalls = [];
    window.__hpCoach = async task => { window.__coachCalls.push(task); const n = window.__coachCalls.length;
      const names = { pe: ["Point", "Evidence", "Facts"], peel: ["Point", "Evidence", "Explain", "Link", "Facts"], lit: ["Point", "Evidence", "Explain", "Link", "Accurate"], es: ["Task", "Spanish only", "Verbs and endings"], explain: ["Explains it", "Facts"] }[task.kind] || ["Point"];
      const allMet = window.__coachAllMet || n % 2 === 0;
      return { lines: names.map((name, i) => ({ name, met: allMet || i === 0, note: allMet || i === 0 ? "" : "not yet" })), praise: "Clear first sentence.", fix: allMet ? "" : "Can you add a detail?" }; };
    window.__hpGuess = async q => { window.__guessCalls.push(q); return window.__leak ? { guess: "It looks like the answer is " + q.answer, nudge: "" } : { guess: "It looks like a sign slip.", nudge: "What happens to the minus?" }; };
  });
  return { c, db };
}
const errsOf = p => { const e = []; p.on("pageerror", x => e.push(String(x))); p.on("console", m => { if (m.type() === "error" && !/favicon|fonts|404/.test(m.text())) e.push(m.text()); }); return e; };

/* answer the screen that is showing, right (or wrong on purpose) */
async function answer(p, wrong) {
  const cur = await p.evaluate(() => window.__hp.cur);
  if (!cur) return "none";
  if (cur.intro) { await p.click("text=Go ▸"); return "intro"; }
  if (cur.end) { await p.click("text=Back to today ▸"); return "end"; }
  const s = await p.evaluate(({ id, i }) => window.__content.find(a => a.id === id).steps[i], { id: await p.evaluate(() => window.__hp.act), i: cur.i });
  const tm = !cur.fixing && await p.evaluate(id => !!window.__content.find(a => a.id === id).test, await p.evaluate(() => window.__hp.act));   // a test's first pass: one go
  const sure = () => p.click(".lock .btn >> nth=0");
  const next = () => p.click("text=Next ▸");
  if (s.t === "learn") { await next(); return "learn"; }
  if (s.t === "mcq") {
    if (wrong) { const k = s.a === 0 ? 1 : 0; await p.click(`.choice[data-k="${k}"]`); await sure(); if (tm) { await next(); return "mcq"; } }
    await p.click(`.choice[data-k="${s.a}"]`); await sure(); await next(); return "mcq";
  }
  if (s.t === "sort") {
    for (;;) { const k = await p.getAttribute(".sortitem", "data-k").catch(() => null); if (k == null) break;
      const it = s.items[+k]; const bin = wrong ? (it.b + 1) % s.bins.length : it.b; wrong = false;
      await p.click(`.bin[data-b="${bin}"]`); if (!tm) await p.click(".fb + .actions .btn"); }
    await next(); return "sort";
  }
  if (s.t === "order") { for (let k = 0; k < s.items.length; k++) await p.click(`.pool .chip[data-k="${k}"]`); await sure(); await next(); return "order"; }
  const ansText = a => a.es ? a.es[0] : a.words ? a.words[0] : "expr" in a ? a.expr : String(a.num);
  if (s.t === "type") {
    if (wrong) { await p.fill(".answer", "expr" in s.ans ? "999z" : "num" in s.ans ? "999" : "zzzz"); await sure(); if (tm) { await next(); return "type"; } }
    await p.fill(".answer", ansText(s.ans)); await sure(); await next(); return "type";
  }
  if (s.t === "work") {
    const need = s.lines || 2;
    const lines = Array.from({ length: need }, (_, k) => k === need - 1 ? s.ans.expr : s.start);
    if (wrong) { const n = await p.$$eval(".work .answer", x => x.length); for (let k = 0; k < n; k++) await p.fill(`.work .answer >> nth=${k}`, k === 0 ? s.start + "+1" : "zz"); await sure(); if (tm) { await next(); return "work"; } }
    let n = await p.$$eval(".work .answer", x => x.length); while (n < lines.length) { await p.click("text=+ Add a line"); n++; }
    for (let k = 0; k < n; k++) await p.fill(`.work .answer >> nth=${k}`, lines[k] || "");
    await sure(); await next(); return "work";
  }
  if (s.t === "write") {
    await writeAll(p, k => "This is my answer, number " + (k + 1) + ".");
    if (tm) { const before = JSON.stringify(cur); await p.click("text=Hand it in"); for (let g = 0; g < 40 && JSON.stringify(await p.evaluate(() => window.__hp.cur)) === before; g++) await p.waitForTimeout(25); return "write"; }
    await p.click("text=Check my writing"); await p.waitForSelector(".rubric, .selfcheck");
    if (await p.$(".actions >> text=Check again")) { await p.fill("textarea >> nth=0", "This is my answer, changed."); await p.click(".actions >> text=Check again"); await p.waitForTimeout(50); }
    await next(); return "write";
  }
  return "?";
}
// Written answers come one part at a time: fill the part showing, press "Next part", until the check button shows.
async function writeAll(p, say) {
  for (let k = 0; k < 8; k++) {
    const n = await p.$$eval("textarea", x => x.length);
    await p.fill(`textarea >> nth=${n - 1}`, say(n - 1));
    if (await p.$(".actions >> text=Next part")) await p.click(".actions >> text=Next part"); else return;
  }
}
async function playThrough(p, id, wrongAt) {
  await p.click(`.card:has-text("${await p.evaluate(id => window.__content.find(a => a.id === id).title, id)}") .btn`);
  const seen = {}; let guard = 0, i = 0;
  for (;;) { if (++guard > 120) throw new Error("stuck in " + id);
    const t = await answer(p, wrongAt && wrongAt.includes(i)); i++;
    seen[t] = (seen[t] || 0) + 1; if (t === "end") break; if (t === "none") throw new Error("no screen in " + id);
    if (SHOTS && i < 3) await p.screenshot({ path: `${SHOTS}${id}-${i}.png` }); }
  return seen;
}

(async () => {
  const srv = await serve(path.resolve(__dirname, "../../.."), 8871);
  const b = await chromium.launch();
  const URL = "http://localhost:8871/games/holiday-practice/";
  const inject = async p => p.evaluate(async () => { const m = window.__hpMods ? window.__hpMods.content : await import("/games/holiday-practice/js/content.js"); window.__content = m.ACTIVITIES; });
  const flushLog = p => p.evaluate(() => window.__hpMods ? window.__hpMods.log.flush() : import("/games/holiday-practice/js/log.js").then(m => m.flush()));

  console.log("1. home on Monday 14 December");
  let { c, db } = await ctxFor(b); let p = await c.newPage(); let errs = errsOf(p);
  await p.goto(URL + "?day=2026-12-14"); await p.waitForSelector(".card"); await inject(p);
  check((await p.$$(".card")).length === 5, "five activities today");
  const nLater = await p.evaluate(() => new Set(window.__content.map(a => a.day).filter(d => d > "2026-12-14")).size);
  check(nLater > 0 && await p.isVisible(`text=${nLater} more day${nLater > 1 ? "s" : ""} to come`), `later days locked (${nLater})`);
  if (SHOTS) await p.screenshot({ path: SHOTS + "home.png", fullPage: true });
  await p.goto(URL + "?day=2026-12-13"); await p.waitForSelector(".panel");
  check(await p.isVisible("text=Holiday Practice starts on Monday 14 December"), "before the start: when it starts");

  console.log("2. every activity, right answers (the coach marks every piece as all met)");
  await c.close(); ({ c, db } = await ctxFor(b, { allMet: true })); p = await c.newPage(); errs = errsOf(p);
  await p.goto(URL + "?day=2026-12-16&all"); await p.waitForSelector(".card"); await inject(p);
  const ids = await p.evaluate(() => window.__content.map(a => a.id));
  for (const id of ids) {
    await p.goto(URL + "?day=" + await p.evaluate(id => window.__content.find(a => a.id === id).day, id) + "&all"); await p.waitForSelector(".card"); await inject(p);
    const seen = await playThrough(p, id);
    const d = await p.evaluate(id => window.__hp.S.done[id], id);
    check(d && d.first === d.total && d.total > 0, `${id}: done, ${d && d.first}/${d && d.total} first try, screens ${JSON.stringify(seen)}`);
  }
  check(!errs.length, "no page errors" + (errs.length ? ": " + errs.slice(0, 3).join(" | ") : ""));
  await flushLog(p);
  await p.waitForTimeout(1800);
  const evs = db.logs.flatMap(l => l.p_events); const ans = evs.filter(e => e.k === "answer");
  check(db.logs.every(l => l.p_game === "holiday-practice"), "log goes under holiday-practice");
  check(ans.length > 150 && ans.every(e => e.d.act && "ok" in e.d && "sk" in e.d), `answers logged with skills (${ans.length})`);
  check(evs.filter(e => e.k === "task" && e.d.a === "done").length >= 15, "15 activities logged as done");
  check(!JSON.stringify(evs).includes("This is my answer"), "no written text in the log");
  const saved = db.progress["holiday-practice"];
  const nAll = await p.evaluate(() => window.__content.length);
  check(saved && Object.keys(saved.state.done).length === nAll, `cloud save has all ${nAll} done`);
  check(saved && Object.keys(saved.state.writing).length >= 10 && JSON.stringify(saved.state.writing).includes("This is my answer"), "written pieces kept in the save");
  check(!db.rpc.some(r => /fort-defence|space/.test(r)), "Fort Defence's save never touched");
  await c.close();

  console.log("3. wrong first tries and the fix-up (mat-2)");
  ({ c, db } = await ctxFor(b)); p = await c.newPage(); errs = errsOf(p);
  await p.goto(URL + "?day=2026-12-15"); await p.waitForSelector(".card"); await inject(p);
  const steps = await p.evaluate(() => window.__content.find(a => a.id === "mat-2").steps.map(s => s.t));
  const qIdx = steps.map((t, i) => ["mcq", "type", "work", "sort"].includes(t) ? i : -1).filter(i => i >= 0).slice(0, 4);
  await p.click('.card:has-text("Like terms") .btn');
  let fixIntroSeen = false, guard = 0, fixScreens = 0, inFix = false;
  for (;;) { if (++guard > 120) throw new Error("stuck");
    const cur = await p.evaluate(() => window.__hp.cur);
    if (cur.fixing) { inFix = true; fixScreens++; }
    if (cur.intro) fixIntroSeen = true;
    if (cur.t === "type" && !cur.fixing && qIdx.includes(cur.i)) {
      const s = await p.evaluate(i => window.__content.find(a => a.id === "mat-2").steps[i], cur.i);
      if ("expr" in s.ans && Object.keys(s.notes || {}).length) { const key = Object.keys(s.notes)[0]; await p.fill(".answer", key); await p.click(".lock .btn >> nth=0");
        check(await p.isVisible(".fb .bad"), "a known slip shows its note: " + (await p.textContent(".fb .bad")).slice(0, 60)); }
    }
    const t = await answer(p, !cur.fixing && qIdx.includes(cur.i) && cur.t !== "type");
    if (t === "end") break;
  }
  check(fixIntroSeen, "fix-up card shown");
  check(fixScreens >= 3 && fixScreens <= 5, `fix-up repeats only the missed questions (${fixScreens})`);
  const d2 = await p.evaluate(() => window.__hp.S.done["mat-2"]);
  check(d2 && d2.first < d2.total, `first-try score counts the misses (${d2.first}/${d2.total})`);
  await p.goto(URL + "?day=2026-12-15"); await p.waitForSelector(".card");
  check(await p.evaluate(() => [...document.querySelectorAll(".card")].some(c => /Like terms/.test(c.textContent) && c.querySelector(".dot.green, .dot.amber, .dot.red"))), "card shows skill lights");

  console.log("3b. a test (mat-t1): one go, no feedback, a clock, the mark, then the fix-up with help");
  ({ c, db } = await ctxFor(b)); p = await c.newPage(); errs = errsOf(p);
  await p.goto(URL + "?day=2026-12-18"); await p.waitForSelector(".card"); await inject(p);
  check(await p.evaluate(() => [...document.querySelectorAll(".card .eyebrow")].filter(e => e.textContent.includes("Test")).length) === 5, "the five test cards are marked Test");
  const tSteps = await p.evaluate(() => window.__content.find(a => a.id === "mat-t1").steps.map(s => s.t));
  const tWrong = tSteps.map((t, i) => ["mcq", "type", "work"].includes(t) ? i : -1).filter(i => i >= 0).slice(0, 3);
  await p.click(`.card:has-text("${await p.evaluate(() => window.__content.find(a => a.id === "mat-t1").title)}") .btn`);
  let tGuard = 0, fbSeen = false, savedSeen = false, clockSeen = false, tIntro = "", tFix = 0, nudges = 0;
  for (;;) { if (++tGuard > 120) throw new Error("stuck in mat-t1");
    const cur = await p.evaluate(() => window.__hp.cur);
    if (cur.intro) tIntro = await p.textContent("h2");
    if (cur.fixing) tFix++;
    if (!cur.intro && !cur.end && !cur.fixing && await p.isVisible(".clock")) clockSeen = true;
    const wrongHere = !cur.fixing && tWrong.includes(cur.i);
    if (wrongHere && cur.t === "type") { await p.fill(".answer", "999z"); await p.click(".lock .btn >> nth=0");
      fbSeen = fbSeen || await p.isVisible(".fb .bad, .fb .good, .hint"); savedSeen = savedSeen || await p.isVisible("text=Answer saved."); await p.click("text=Next ▸"); continue; }
    const t = await answer(p, wrongHere);
    if (t === "end") break;
  }
  nudges = await p.evaluate(() => window.__guessCalls.length);
  check(clockSeen, "a clock in the bar during the test");
  check(savedSeen && !fbSeen, "a wrong answer says only Answer saved: no notes, hints or right answer");
  check(nudges === 0, "no AI nudge during a test");
  check(/^Test done: \d+ of \d+$/.test(tIntro.trim()), "the mark comes before the fix-up: " + tIntro.trim());
  check(tFix === tWrong.length, `fix-up brings back only the ${tWrong.length} missed (${tFix})`);
  const dT = await p.evaluate(() => window.__hp.S.done["mat-t1"]);
  check(dT && dT.test === 1 && dT.total - dT.first === tWrong.length, `test saved with its mark (${dT && dT.first}/${dT && dT.total})`);
  await flushLog(p); await p.waitForTimeout(300);
  const tEv = db.logs.flatMap(l => l.p_events);
  check(tEv.some(e => e.k === "task" && e.d.a === "done" && e.d.act === "mat-t1" && e.d.test === 1), "log marks it as a test");
  check(!errs.length, "no page errors" + (errs.length ? ": " + errs.slice(0, 3).join(" | ") : ""));
  await c.close();

  console.log("4. maths nudge, and a nudge that gives the answer away");
  await p.goto(URL + "?day=2026-12-16"); await p.waitForSelector(".card"); await inject(p);
  await p.click('.card:has-text("Expanding a bracket") .btn');
  for (let g = 0; g < 60; g++) { const cur = await p.evaluate(() => window.__hp.cur); if (cur.t === "type") break; await answer(p); }
  const s3 = await p.evaluate(() => { const c = window.__hp.cur; return window.__content.find(a => a.id === "mat-3").steps[c.i]; });
  await p.fill(".answer", "17y+3"); await p.click(".lock .btn >> nth=0"); await p.waitForTimeout(100);
  check(await p.isVisible("text=🤖 Coach:"), "unknown slip gets the coach's nudge");
  await p.evaluate(() => (window.__leak = true));
  await p.fill(".answer", "18y+3"); await p.click(".lock .btn"); await p.waitForTimeout(100);
  check((await p.$$("text=🤖 Coach:")).length === 0 || !(await p.textContent(".fb")).includes(s3.ans.expr || "@@"), "a nudge with the answer in it is dropped");
  await c.close();

  console.log("5b. written answers: one part at a time, starters, key words, and the check waits for a change (eng-1)");
  ({ c, db } = await ctxFor(b)); p = await c.newPage(); errs = errsOf(p);
  await p.goto(URL + "?day=2026-12-14"); await p.waitForSelector(".card"); await inject(p);
  await p.click('.card:has-text("Ponyboy") .btn');
  for (let g = 0; g < 80; g++) { const cur = await p.evaluate(() => window.__hp.cur); if (cur.t === "write") break; await answer(p); }
  check((await p.$$("textarea")).length === 1 && await p.isVisible("text=Step 1 of 4"), "one part at a time: step 1 of 4");
  const v0 = await p.$$eval("textarea", x => x[0].value);
  check(v0.startsWith("Hinton uses Ponyboy's point of view"), "point box starts with its sentence starter");
  check((await p.$$(".key")).length === 3 && (await p.$$(".key.used")).length === 3, "key words shown and ticked when used");
  check(!(await p.$(".actions >> text=Next part")), "no Next part until he adds his own words");
  await p.fill("textarea >> nth=0", v0 + "showing the Socs attacking him.");
  await p.click(".actions >> text=Next part");
  check((await p.$$("textarea")).length === 2 && await p.isVisible("text=Step 2 of 4"), "step 2 shows, step 1 stays above");
  check((await p.$$eval("textarea", x => x[1].value)) === "For example, ", "evidence starts with For example");
  await p.fill("textarea >> nth=1", "For example, the Socs jump him on his way home."); await p.click(".actions >> text=Next part");
  await p.fill("textarea >> nth=2", "This makes the reader feel sorry for him."); await p.click(".actions >> text=Next part");
  await p.fill("textarea >> nth=3", "Overall, Ponyboy's point of view makes the reader side with the greasers because we feel his fear.");
  await p.click("text=Check my writing"); await p.waitForSelector(".rubric");
  const again = (await p.$$(".actions .btn")).find(x => x.textContent.includes("Check again"));
  check(again && again.disabled && await p.isVisible("text=Change your writing, then check again"), "check again waits for a change");
  const calls1 = await p.evaluate(() => window.__coachCalls.length);
  await p.fill("textarea >> nth=2", "This makes the reader feel sorry for him and dislike the Socs.");
  const again2 = (await p.$$(".actions .btn")).find(x => x.textContent.includes("Check again"));
  check(again2 && !again2.disabled, "check again works once the writing has changed");
  await p.click(".actions >> text=Check again"); await p.waitForTimeout(50);
  check(await p.evaluate(() => window.__coachCalls.length) === calls1 + 1, "second check sent once");
  check(!errs.length, "no page errors" + (errs.length ? ": " + errs.slice(0, 3).join(" | ") : ""));
  await c.close();

  console.log("5c. read-first wait (hum-2): answers stay locked for 5 seconds on a new screen, not in the fix-up");
  ({ c, db } = await ctxFor(b, { wait: true })); p = await c.newPage(); errs = errsOf(p);
  await p.goto(URL + "?day=2026-12-15"); await p.waitForSelector(".card"); await inject(p);
  await p.click('.card:has-text("Reading climate graphs") .btn');
  await p.click("text=Next ▸");
  check(await p.evaluate(() => document.querySelector('.bin[data-b="0"]').disabled) && await p.isVisible(".wait"), "sort answers wait, with a read-first note");
  await p.waitForTimeout(5300);
  check(!(await p.evaluate(() => document.querySelector('.bin[data-b="0"]').disabled)) && !(await p.$(".wait")), "answers open after 5 seconds");
  await p.click('.bin[data-b="0"]'); await p.click(".fb + .actions .btn");
  check(await p.evaluate(() => document.querySelector('.bin[data-b="0"]').disabled), "the next item waits too");
  check(errs.length === 0, "no page errors" + (errs.length ? ": " + errs[0] : ""));
  await c.close();

  console.log("5. practice mode");
  ({ c, db } = await ctxFor(b, { practice: true })); p = await c.newPage(); errs = errsOf(p);
  await p.addInitScript(() => { delete window.__hpCoach; Object.defineProperty(window, "__hpCoach", { value: undefined, writable: false }); });
  await p.goto(URL + "?day=2026-12-14"); await p.waitForSelector(".card"); await inject(p);
  check(await p.isVisible("text=Practice: saved on this device only"), "says practice");
  await p.click('.card:has-text("Weather or climate") .btn');
  for (let g = 0; g < 80; g++) { const cur = await p.evaluate(() => window.__hp.cur); if (cur.t === "write") break; await answer(p); }
  await writeAll(p, () => "Weather is today, climate is the average.");
  await p.click("text=Check my writing"); await p.waitForTimeout(100);
  check(await p.isVisible(".selfcheck"), "no coach in practice: self-check list");
  await flushLog(p);
  check(db.logs.length === 0 && !db.rpc.some(r => r.startsWith("fl_save")), "practice never logs or saves online");
  check(!errs.length, "no page errors" + (errs.length ? ": " + errs.slice(0, 3).join(" | ") : ""));
  await c.close();

  await b.close(); srv.close();
  console.log(fails ? `${fails} FAILED` : "ALL PASSED"); process.exit(fails ? 1 : 0);
})().catch(e => { console.error("CRASH", e); process.exit(1); });
