/* Activity log (engagement update 7): small game events, kept so a grown-up can see how the game is really used.
   - Events: session start/end, screen opened, task started/finished/skipped, an answer (with where it came from and how
     long since the last event), a battle result. Each is { t, sid, k, d } with t in ms.
   - Sent in batches to the family database (fl_log / fl_dev_log in supabase/20261201_activity_log.sql): every 30 seconds,
     when 150 are waiting, and when the page is hidden (keepalive). Practice saves and devices not connected to the family
     never log. Any failure is silent and never touches the game or the save: a missing database function just drops
     the batch, and nothing is ever retried more than once.
   - No free text: only ids, keys and short labels the game itself writes. */
const GAME = "fort-defence", EVERY = 30000, MAX = 150, KEEP = 400;
let on = false, q = [], sid = "", last = 0, timer = null, sending = false, off = false, screen = "";

const fam = () => (typeof window !== "undefined" && window.Family) || null;
const lbl = s => String(s == null ? "" : s).replace(/\s+/g, " ").trim().slice(0, 60);

export function startLog(save) {
  if (on || off) return;
  const F = fam();
  if (!F || !F.ready || !F.log || (save && save.practice)) { off = true; return; }   // practice and unconnected devices: nothing at all
  on = true; sid = Math.random().toString(36).slice(2, 8) + Date.now().toString(36); last = Date.now();
  add("session", { a: "start", w: innerWidth, touch: matchMedia("(pointer: coarse)").matches ? 1 : 0 });
  timer = setInterval(() => flush(), EVERY);
  addEventListener("pagehide", () => { add("session", { a: "end" }); flush(true); });
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") { add("session", { a: "hide" }); flush(true); }
    else add("session", { a: "show" });
  });
}

export function add(k, d) {
  if (!on) return;
  const t = Date.now(), ev = { t, sid, k, d: Object.assign({ ms: t - last }, d || {}) };
  last = t; q.push(ev);
  if (q.length > KEEP) q.splice(0, q.length - KEEP);
  if (q.length >= MAX) flush();
}

/* the shorthand the game calls */
export const logScreen = (name, more) => { if (name === screen && !more) return; screen = name; add("screen", Object.assign({ s: lbl(name) }, more || {})); };
export const logTask = (a, what, more) => add("task", Object.assign({ a, what: lbl(what) }, more || {}));   // a: start | done | skip
export const logAnswer = (key, r, src, more) => add("answer", Object.assign({ key: String(key), r: lbl(r), src: lbl(src || screen) }, more || {}));
export const logBattle = d => add("battle", d);

export async function flush(keepalive) {
  if (!on || !q.length || (sending && !keepalive)) return;
  const F = fam(); if (!F || !F.ready || !F.log) return;
  const batch = q.splice(0, 200); sending = true;
  try {
    await F.log(GAME, batch, keepalive);   // an { ok:false } answer (unknown player, too big) is simply dropped
  } catch (e) {
    // network trouble: these events get one more try (unless the page is closing). A 4xx (say the database function isn't there yet) drops them.
    if (!keepalive && !/http 4/.test(String(e && e.message))) { const again = batch.filter(x => !x.re); again.forEach(x => (x.re = 1)); q.unshift(...again); }
  } finally { sending = false; }
}

export const logState = () => ({ on, waiting: q.length, sid, screen });
export function stopLog() { if (timer) clearInterval(timer); on = false; q = []; }
