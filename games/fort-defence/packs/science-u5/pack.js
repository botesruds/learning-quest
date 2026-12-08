/* Content pack: MYP Grade 7 Sciences, Unit 5 "How does gravity shape our universe?" (Term 2: space physics, gravitational force).
   Built 8 Dec 2026 from the school's unit overview, as a preview ahead of class (plan approved by Rudi:
   https://claude.ai/artifact/UkH6LwRaM6kFaCvVcETS5M). Twelve days in five lands, then the unit review (lesson 10) as the
   practice test. Each day's "I can" has the school's three tiers, ticked by the day's three stars. See packs/README.md. */
import { STEPS } from "./topics.js";
import { PREVIEWS, FINAL_TOPICS, BADGES } from "./topics2.js";
import { UNDERSTANDING } from "./understanding.js";
import { DISPATCHES } from "./reading.js";
import { REPORTS } from "./writing.js";
import { GAPS, SPW, EXPLAIN, MAPS } from "./think.js";
import { shuffle } from "../../js/qcore.js";
import { attachNotes } from "../../js/mistakes.js";
import { NOTES } from "./notes.js";
import { ANOTHER } from "./another.js";

/* thinking tasks: a fill-the-gap card at the end of each lesson and a fill-the-gap question maker (typed once the day has 3 stars) */
STEPS.forEach(t => {
  const g = GAPS[t.id]; if (!g) return;
  const full = x => x.ans.reduce((s, a) => s.replace("___", a), x.text);
  t.learn.push({ t: "try", h: "Your turn: fill the gaps", q: { ask: "Tap the words to fill the gaps.", gap: g[0], why: full(g[0]) } });
  t.gen.push(() => { const x = g[Math.floor(Math.random() * g.length)]; return { q: "Fill the gap.", steps: [], final: { p: "", a: { gap: { ...x, bank: shuffle(x.bank), key: "sci5:" + t.id } }, hint: "Read the whole sentence first, then pick the words that fit." }, why: full(x) }; });
});
/* mistake help: a note under each wrong choice, and an "Another way" card per day */
for (const t of STEPS) { if (ANOTHER[t.id]) t.another = ANOTHER[t.id]; if (EXPLAIN[t.id]) t.explainBack = EXPLAIN[t.id]; attachNotes(t.checks, NOTES[t.id]); attachNotes(UNDERSTANDING[t.id], NOTES[t.id]); }

export default {
  id: "science-u5",
  title: "Space Quest",
  subject: "Space",
  unit: "How does gravity shape our universe?",
  keyPrefix: "sci5:",            // save keys "sci5:1", "sci5:2"… so they never mix with other packs
  champion: "You are a Space Champion!",
  topics: STEPS,
  previews: PREVIEWS,
  understanding: UNDERSTANDING,
  badges: BADGES,
  confusable: { 3: [2], 4: [3, 2], 6: [5], 8: [7], 10: [9], 12: [11] },
  reading: { dispatches: DISPATCHES },
  think: { gaps: GAPS, spw: SPW, explain: EXPLAIN, maps: MAPS },
  /* "I can" statements: the school's three tiers per lesson (state/recall, explain/calculate, evaluate/analyse), shared out over
     the days. Where a day had no school statement for a tier, a line was added: 1c, 2a, 2b, 3c, 5c, 6a, 9c, 11c. Star 1 ticks the first line,
     star 2 the second, star 3 the third (js/report.js). */
  can: {
    1: ["I can state that gravity is a non-contact force acting at a distance", "I can explain gravity as an attractive force between any two masses", "I can explain why the pull is stronger for bigger masses and weaker further apart"],
    2: ["I can state that mass is measured in kg and weight in newtons, with a newton meter", "I can describe what happens to mass and weight on another world", "I can explain why mass and weight are not the same quantity"],
    3: ["I can recall the formula weight = mass × gravitational field strength", "I can calculate weight for a given mass on Earth", "I can calculate mass from a newton meter reading"],
    4: ["I can state that gravitational field strength differs between planets", "I can calculate weight for a given mass using a different gravitational field strength", "I can evaluate how weight changes across planets and analyse how g relates to a planet's mass and radius"],
    5: ["I can state that gravity keeps the Moon in orbit around the Earth and the Earth in orbit around the Sun", "I can explain orbital motion as a balance between forward motion and gravitational pull", "I can use a model to explain what happens when an orbiting body is too slow or too fast"],
    6: ["I can state that the Sun pulls the Earth much harder than the Moon does", "I can compare the Sun's gravitational effect on Earth to that of the Moon", "I can explain what would happen to the Moon's and Earth's orbits if gravity suddenly stopped, using evidence"],
    7: ["I can state that the Sun is a star", "I can describe how stars, including the Sun, produce energy", "I can compare our Sun to other types of star in terms of size and stage of life"],
    8: ["I can state that the Sun is part of the Milky Way galaxy", "I can describe the scale of a galaxy compared to a solar system", "I can evaluate the scale of the observable universe using galaxy counts"],
    9: ["I can state that the Earth is tilted on its axis", "I can explain how the Earth's tilt causes the seasons", "I can explain why distance from the Sun does not cause the seasons"],
    10: ["I can state that day length varies through the year", "I can explain why day length changes through the year", "I can explain why hemispheres have opposite seasons, using day-length data across latitudes"],
    11: ["I can state that space distances are very large", "I can explain why standard units such as kilometres are impractical for space distances", "I can convert between astronomical units and kilometres"],
    12: ["I can state that a light year measures distance, not time", "I can explain why light years are used to measure distances between stars", "I can convert between light years and other units, and evaluate the light year against other units"],
  },
  writing: { reports: REPORTS },
  regions: [
    { n: 1, name: "Gravity Gate", emoji: "🧲", look: 11, blurb: "Every mass pulls. Find out what weight really is, here and on other worlds.", topics: [1, 2, 3, 4],
      lord: { name: "the Heavy Golem", badge: "sci5:w1", questions: 8, checks: 2, need: 8 } },
    { n: 2, name: "Orbit Ring", emoji: "🌙", look: 12, blurb: "Why doesn't the Moon fall down? Moving forward while gravity pulls in.", topics: [5, 6],
      lord: { name: "the Orbit Wraith", badge: "sci5:w2", questions: 8, checks: 2, need: 8 } },
    { n: 3, name: "Star Forge", emoji: "⭐", look: 13, blurb: "Our Sun is a star, one of billions in a galaxy of stars.", topics: [7, 8],
      lord: { name: "the Star Eater", badge: "sci5:w3", questions: 8, checks: 2, need: 8 } },
    { n: 4, name: "Season Spire", emoji: "🌍", look: 14, blurb: "A tilt of 23.5° gives us summer, winter and changing days.", topics: [9, 10],
      lord: { name: "the Frost Titan", badge: "sci5:w4", questions: 8, checks: 2, need: 8 } },
    { n: 5, name: "Light-Year Lighthouse", emoji: "🔭", look: 15, blurb: "Space is too big for kilometres. Meet the AU and the light year.", topics: [11, 12],
      lord: { name: "the Dark Drifter", badge: "sci5:w5", questions: 8, checks: 2, need: 8 } },
    { n: 6, name: "Void Citadel", emoji: "🌌", look: 16, blurb: "The unit review. Beat the Void Dragon to become Space Champion. This is your practice test.", topics: [],
      final: { name: "the Void Dragon", badge: "sci5:final", topics: FINAL_TOPICS, need: 13 } },
  ],
};
