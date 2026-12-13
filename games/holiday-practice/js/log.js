/* Holiday Practice results log: the same pattern as Fort Defence's js/log.js, under its own game name.
   - Events { t, sid, k, d }: session start/end, activity start/done, each answer (first try right or not, tries,
     how sure he was, time), each written piece's coach result (which rubric lines were met).
   - Batches go to the family database (Family.log) every 30 seconds, at 150 events, and when the page is hidden.
   - Practice mode and devices not connected to the family never log. Failures are silent and never touch the save.
   - No free text: what he writes stays in the save, not the log. Only ids, keys and short labels go here. */
const GAME = "holiday-practice", EVERY = 30000, MAX = 150, KEEP = 400;
let on = false, q = [], sid = "", last = 0, timer = null, sending = false;
const fam = () => (typeof window !== "undefined" && window.Family) || null;
const lbl = s => String(s == null ? "" : s).replace(/\s+/g, " ").trim().slice(0, 60);

export function startLog(practice) {
  if (on || practice) return;
  const F = fam(); if (!F || !F.ready || !F.log) return;
  on = true; sid = Math.random().toString(36).slice(2, 8) + Date.now().toString(36); last = Date.now();
  add("session", { a: "start", w: innerWidth, touch: matchMedia("(pointer: coarse)").matches ? 1 : 0 });
  timer = setInterval(() => flush(), EVERY);
  addEventListener("pagehide", () => { add("session", { a: "end" }); flush(true); });
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") { add("session", { a: "hide" }); flush(true); } else add("session", { a: "show" });
  });
}
export function add(k, d) {
  if (!on) return;
  const t = Date.now(), ev = { t, sid, k, d: Object.assign({ ms: t - last }, d || {}) };
  last = t; q.push(ev);
  if (q.length > KEEP) q.splice(0, q.length - KEEP);
  if (q.length >= MAX) flush();
}
export const logTask = (a, act, more) => add("task", Object.assign({ a, act: lbl(act) }, more || {}));
export const logAnswer = d => add("answer", d);
export const logWrite = d => add("write", d);
export async function flush(keepalive) {
  if (!on || !q.length || (sending && !keepalive)) return;
  const F = fam(); if (!F || !F.ready || !F.log) return;
  const batch = q.splice(0, 200); sending = true;
  try { await F.log(GAME, batch, keepalive); }
  catch (e) { if (!keepalive && !/http 4/.test(String(e && e.message))) { const again = batch.filter(x => !x.re); again.forEach(x => (x.re = 1)); q.unshift(...again); } }
  finally { sending = false; }
}
export const logState = () => ({ on, waiting: q.length, sid });
