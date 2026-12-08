/* Science Unit 5 topics, part 1: "How does gravity shape our universe?" (MYP Sciences, Grade 7, Term 2), days 1 to 6.
   Built from the school's unit overview (lessons 1 to 4) as a preview ahead of class. Facts checked 8 Dec 2026:
   g values from NASA's Planetary Fact Sheet (Earth uses 10 N/kg, as in class). Every question maker returns a fresh
   question with its choices shuffled. Part 2 (days 7 to 12, previews, badges) is in topics2.js. */
import { pick, shuffle } from "../../js/qcore.js";
import { WORLDS, world, gBars, newtonMeter, NewtonMeterTool, pullPic, fallPic, orbitPic, OrbitTool, sunMoonPull, emojiPic } from "./kit.js";

/* a choice answer with the right one shuffled in */
export const C = (right, ...wrong) => { const list = shuffle([right, ...wrong]); return { choice: list, ans: list.indexOf(right) }; };
/* one question: q text, answer spec, why, a hint for Train, and an optional picture */
export const Q = (q, a, why, hint, v, p) => ({ q, v, steps: [], final: { p: p || "", a, hint }, why });
/* a why-question for the Brain check, shuffled once */
export const ck = (q, right, wrong, why) => { const c = shuffle([right, ...wrong]); return { q, c, a: c.indexOf(right), why }; };
export const W = (...w) => ({ words: w });
const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const r1 = v => Math.round(v * 10) / 10;

export const STEPS = [];

/* ================= Day 1 (big idea): every mass pulls (lesson 1) ================= */
STEPS.push({ id: 1, big: true, title: "Gravity: a pull at a distance", short: "Every mass pulls",
  learn: [
    { t: "show", h: "A pull you can't see", b: `<p>Drop a ball and it falls. Nothing touches it, yet something pulls it down. That pull is <b>gravity</b>.</p><p>It pulls every object towards the centre of the Earth, wherever you are standing: in Dubai, in London or in Sydney.</p>`, v: () => fallPic(), rule: "Gravity pulls things towards the centre of the Earth." },
    { t: "show", h: "Touching or not touching", b: `<p>A kick, a push and friction only work when things <b>touch</b>. These are <b>contact forces</b>.</p><p>Gravity works across empty space without touching. It is a <b>non-contact force</b>. Magnetism is another one: a magnet pulls a paperclip before they touch.</p>`, v: () => emojiPic("⚽ 🧲 🌍", "contact · non-contact · non-contact"), rule: "Gravity is a non-contact force: it acts at a distance." },
    { t: "try", h: "Your turn", q: { ask: "Which of these is a non-contact force?", choices: ["Gravity pulling an apple down", "Friction slowing a bike tyre", "A foot pushing a football"], ans: 0, why: "The apple falls without anything touching it. Gravity acts at a distance." } },
    { t: "show", h: "Every mass pulls every mass", b: `<p>Gravity is an <b>attractive</b> force between <b>any two masses</b>. The Earth pulls you, and you pull the Earth too. The Earth hardly moves, because it is so huge.</p><p>Even two apples on a table pull on each other, but far too weakly to notice.</p>`, v: () => pullPic(), rule: "Gravity attracts any two masses towards each other." },
    { t: "show", h: "Stronger or weaker?", b: `<p>The pull is <b>stronger</b> when the masses are <b>bigger</b>.</p><p>The pull is <b>weaker</b> when the masses are <b>further apart</b>.</p><p>The Earth is huge and you are right on it, so its pull is the one you feel.</p>`, v: () => emojiPic("🌍 ➡️ 💪   🍎🍎 ➡️ 🤏"), rule: "More mass: stronger pull. Further apart: weaker pull." },
    { t: "try", h: "Your turn", q: { ask: "Two masses move further apart. What happens to the gravity between them?", choices: ["It gets weaker", "It gets stronger", "It stays the same"], ans: 0, why: "Gravity gets weaker with distance." } },
    { t: "show", h: "Gravity reaches into space", b: `<p>Gravity holds the Moon near the Earth, 384,000 km away. It holds the Earth near the Sun, 150 million km away.</p><p>One force explains a falling ball <b>and</b> a moving planet. That's the big idea of this unit.</p>`, v: () => orbitPic({ labels: false }), rule: "The same gravity that drops a ball holds the Moon and planets in place." },
  ],
  gen: [
    () => pick([
      () => Q("Which force acts without the objects touching?", C("Gravity", "Friction", "A push", "Air resistance"), "Gravity acts at a distance: it is a non-contact force.", "Which one works across empty space?"),
      () => Q("A magnet pulls a paperclip before they touch. What kind of force is this?", C("A non-contact force", "A contact force", "A friction force"), "It acts without touching, just like gravity.", "Do they touch?"),
      () => Q("Type the missing word: gravity is a ___-contact force.", W("non"), "Gravity is a non-contact force: it acts at a distance.", "Three letters: it means 'not'."),
      () => Q("Which is a contact force?", C("Friction on a sliding box", "Gravity on a falling leaf", "A magnet pulling a nail"), "Friction only works where two surfaces touch.", "Which one needs touching?"),
    ])(),
    () => pick([
      () => Q("Type the word: the force that pulls any two masses together is ___.", W("gravity"), "Gravity attracts any two masses.", "It makes things fall."),
      () => Q("Gravity between two masses is…", C("Always a pull", "Always a push", "A pull or a push"), "Gravity only attracts. It never pushes masses apart.", "Do masses ever fly apart because of gravity?"),
      () => Q("A child in Sydney drops a ball. Which way does it fall?", C("Towards the centre of the Earth", "Up, away from the Earth, into the sky", "Towards the North Pole"), "Gravity pulls towards the centre of the Earth everywhere.", "Where does gravity pull?"),
      () => Q("The Earth pulls you down. Do you pull on the Earth?", C("Yes, gravity pulls both masses", "No, only big masses can pull", "Only when you jump up high"), "Gravity attracts any two masses, so you pull the Earth too.", "Gravity works between any two masses."),
    ])(),
    () => pick([
      () => Q("Which pair has the strongest gravity between them?", C("The Earth and you", "Two apples on a table", "Two pencils on a desk"), "The Earth has a huge mass, so its pull is strong.", "Which has the most mass?"),
      () => Q("A spacecraft flies further away from the Earth. The Earth's pull on it…", C("Gets weaker", "Gets stronger", "Stays the same"), "Gravity gets weaker with distance.", "What happens with distance?"),
      () => Q("Planet A has more mass than Planet B. Which pulls harder on a rock at the same distance?", C("Planet A", "Planet B", "Both pull the same"), "More mass means a stronger pull.", "More mass…"),
      () => Q("What holds the Moon near the Earth?", C("Gravity", "Magnetism", "Air pressure", "Friction"), "Gravity acts across space between the Earth and the Moon.", "The same force that drops a ball."),
    ])(),
  ],
  checks: [
    ck("Why is gravity called a non-contact force?", "It acts without the objects touching", ["It only acts when objects touch", "It stops things from touching", "It only works far out in space, away from planets"], "Gravity pulls across empty space: nothing has to touch."),
    ck("Why don't you notice two pencils pulling on each other?", "Their masses are too small to matter", ["Pencils are made of wood, not metal", "Gravity only works on very big planets", "The table blocks gravity between them"], "Every mass pulls, but small masses make a tiny pull you can't feel."),
    ck("Why do things fall 'down' in Australia as well as in Dubai?", "Gravity pulls towards Earth's centre", ["Australia is on the top half of the Earth, under the Sun", "Gravity is stronger in Australia", "The air pushes them down there"], "'Down' everywhere means towards the centre of the Earth."),
    ck("Why do you feel the Earth's pull and not the pull of a mountain far away?", "The Earth is huge and very close to you", ["Mountains have no gravity of their own, only planets do", "Gravity only works between two planets", "The air blocks the pull of mountains"], "Big mass and short distance make a strong pull. A distant mountain's pull is tiny."),
    ck("What is gravity?", "An attractive force between any two masses", ["A push from the air above us", "A force made by the Earth spinning round very fast on its axis", "A force only planets can make"], "Any two masses attract each other: that is gravity."),
  ],
});

/* ================= Day 2: mass or weight? (lesson 2, practical 1) ================= */
STEPS.push({ id: 2, title: "Mass and weight are different", short: "Mass or weight?",
  learn: [
    { t: "show", h: "Mass: how much stuff", b: `<p><b>Mass</b> is how much stuff (matter) is in an object. It is measured in <b>kilograms (kg)</b> or grams.</p><p>A 1 kg bag of rice has a mass of 1 kg on Earth, on the Moon, or floating in space. You can't change it without adding or taking away rice.</p>`, v: () => emojiPic("🍚", "1 kg here, 1 kg anywhere"), rule: "Mass is the amount of matter, in kg. It is the same everywhere." },
    { t: "show", h: "Weight: a force", b: `<p><b>Weight</b> is the pull of gravity on a mass. It is a <b>force</b>, so it is measured in <b>newtons (N)</b>.</p><p>On Earth, gravity pulls a 1 kg bag with a force of about 10 N.</p>`, v: () => newtonMeter(10, "1 kg"), rule: "Weight is the force of gravity on a mass, in newtons (N)." },
    { t: "show", h: "The newton meter", b: `<p>In class you'll use a <b>newton meter</b> (a spring balance). The heavier the pull, the more the spring stretches, and the scale shows the weight in newtons.</p><p>Hang each mass and read the weight. Then take the same mass to other worlds.</p>`, v: () => NewtonMeterTool(), rule: "A newton meter measures weight in N." },
    { t: "try", h: "Your turn", q: { ask: "What does a newton meter measure?", choices: ["Weight, in newtons", "Mass, in kilograms", "Length, in metres"], ans: 0, why: "Its spring stretches with the pull of gravity, so it shows weight in N." } },
    { t: "show", h: "Same mass, new weight", b: `<p>Did you see it? On the Moon the spring stretched far less. The 1 kg mass was still 1 kg, but the Moon's gravity pulls more weakly, so the <b>weight</b> was smaller.</p><p>On Jupiter, the same 1 kg weighs more than twice as much as on Earth.</p>`, v: () => gBars(["moon", "earth", "jupiter"]), rule: "Mass stays the same. Weight changes when gravity changes." },
    { t: "try", h: "Your turn", q: { ask: "An astronaut flies from the Earth to the Moon. What happens to her mass?", choices: ["It stays the same", "It gets smaller", "It gets bigger"], ans: 0, why: "She is made of the same amount of matter. Only her weight changes." } },
    { t: "show", h: "Everyday words trick us", b: `<p>At home people say "I weigh 40 kg". A scientist would say: "My <b>mass</b> is 40 kg, and my <b>weight</b> is 400 N."</p><p>Kilograms are for mass. Newtons are for weight.</p>`, v: () => emojiPic("🧍 40 kg = 400 N"), rule: "kg = mass. N = weight." },
  ],
  gen: [
    () => pick([
      () => Q("Sort each card: is it about mass or weight?", { sort: { bins: ["Mass", "Weight"], items: shuffle([["Measured in kg", 0], ["Measured in N", 1], ["It is a force", 1], ["Same on the Moon", 0], ["Changes on Mars", 1], ["How much matter", 0]]).slice(0, 5) } }, "Mass is the amount of matter in kg and never changes. Weight is a force in N that changes with gravity.", "Mass is stuff. Weight is a pull."),
      () => Q("What unit is weight measured in?", C("Newtons (N)", "Kilograms (kg)", "Metres (m)", "Litres (l)"), "Weight is a force, and forces are measured in newtons.", "Weight is a force."),
      () => Q("What unit is mass measured in?", C("Kilograms (kg)", "Newtons (N)", "Seconds (s)", "Degrees (°C)"), "Mass is measured in kilograms or grams.", "Think of a bag of rice."),
      () => Q("Type the unit of weight (the full word).", W("newtons", "newton"), "Weight is a force, measured in newtons (N).", "Named after Isaac Newton."),
    ])(),
    () => pick([
      () => Q("A 2 kg rock is taken from the Earth to Mars. Its mass on Mars is…", C("2 kg, it stays the same", "Less than 2 kg, because Mars pulls less", "More than 2 kg"), "Mass is the amount of matter. Moving the rock doesn't change it.", "Did any rock get added or taken away?"),
      () => Q("A 2 kg rock is taken from the Earth to the Moon. Its weight on the Moon is…", C("Less than on Earth", "The same as on Earth", "More than on Earth"), "The Moon's gravity is weaker, so the pull (weight) is smaller.", "Is the Moon's gravity stronger or weaker?"),
      () => Q("Which one changes when you travel to another planet?", C("Your weight", "Your mass", "Neither of them"), "Weight depends on gravity, which is different on each planet.", "Which one depends on gravity?"),
      () => Q("Which is a measurement of weight?", C("50 N", "50 kg", "50 g", "50 cm"), "N (newtons) is the unit of force, so 50 N is a weight.", "Look at the unit."),
    ])(),
    () => pick([
      () => Q("Omar says: \"I weigh 45 kg.\" How would a scientist say it?", C("My mass is 45 kg", "My weight is 45 kg", "My force is 45 kg"), "Kilograms measure mass, so 45 kg is his mass. His weight would be in newtons.", "kg goes with which word?"),
      () => Q("Which tool measures weight?", C("A newton meter", "A ruler", "A thermometer", "A stopwatch"), "A newton meter's spring stretches with the pull of gravity.", "Its name has the unit in it."),
      () => Q("A newton meter's spring stretches more when…", C("The weight is bigger", "The mass is warmer", "The object is taller"), "A bigger pull stretches the spring further.", "What does the spring feel?"),
    ])(),
  ],
  checks: [
    ck("Why is weight measured in newtons and not kilograms?", "Weight is a force, and forces use newtons", ["Newtons are just a bigger kind of kilogram", "Kilograms are only used for food and drink", "Newtons measure the amount of matter"], "Weight is the pull of gravity, a force. Forces are measured in newtons."),
    ck("Why does an astronaut's mass stay the same on the Moon?", "She has the same amount of matter", ["The Moon has no gravity at all", "Her spacesuit keeps her mass in", "The Moon's gravity is stronger, so it holds her mass in place"], "Mass is the amount of matter. Travelling doesn't add or remove any."),
    ck("Why does the same object weigh less on the Moon?", "The Moon's gravity pulls more weakly", ["The object loses mass on the way", "There is no air on the Moon", "The Moon spins much faster than the Earth does every day"], "Weight is the pull of gravity. Weaker gravity means less weight."),
    ck("Why are mass and weight not the same quantity?", "Mass is matter; weight is the pull on it", ["They are the same, just in different units", "Mass changes but weight never does", "Weight is matter; mass is the pull on it"], "Mass is how much stuff. Weight is the force of gravity on that stuff."),
    ck("Why does a newton meter show a smaller reading on the Moon?", "Gravity pulls the mass less, so the spring stretches less", ["The mass gets smaller on the Moon, so less pulls", "The spring gets colder and stiffer in space", "The newton meter only works properly on Earth, where it was made"], "The spring stretches with the pull of gravity, and the Moon's pull is weaker."),
  ],
});

/* ================= Day 3: weight = mass × g (lesson 2) ================= */
const OBJ = [["a school bag", 4], ["a cat", 5], ["a bike", 12], ["a bag of flour", 2], ["a dog", 20], ["a melon", 3], ["a suitcase", 15], ["a chair", 6]];
const GRAMS = [["an apple", 100], ["a phone", 200], ["a football", 400], ["a book", 500], ["a pencil case", 300]];
STEPS.push({ id: 3, title: "Weight = mass × g", short: "Weight = mass × g",
  learn: [
    { t: "show", h: "The weight formula", b: `<p><b>weight = mass × gravitational field strength</b></p><p>W = m × g</p><ul><li>W is weight, in newtons (N)</li><li>m is mass, in kilograms (kg)</li><li>g is gravitational field strength, in newtons per kilogram (N/kg)</li></ul>`, rule: "W = m × g" },
    { t: "show", h: "What g means", b: `<p>On Earth, <b>g = 10 N/kg</b>. It means gravity pulls on <b>every kilogram</b> with 10 newtons.</p><p>1 kg weighs 10 N. 2 kg weighs 20 N. 5 kg weighs 50 N.</p>`, v: () => newtonMeter(20, "2 kg"), rule: "On Earth, every kilogram weighs 10 N." },
    { t: "show", h: "A worked example", b: `<p>A school bag has a mass of 4 kg. What is its weight on Earth?</p><p>W = m × g = 4 × 10 = <b>40 N</b></p>`, rule: "Write the formula, put the numbers in, give the unit." },
    { t: "try", h: "Your turn", b: `<p>A melon has a mass of 3 kg. g = 10 N/kg.</p>`, q: { ask: "Weight of the melon in N =", a: { num: 30 }, why: "W = m × g = 3 × 10 = 30 N." } },
    { t: "show", h: "Grams first", b: `<p>The formula needs <b>kilograms</b>. If the mass is in grams, divide by 1000 first.</p><p>A 500 g book: 500 g = 0.5 kg, so W = 0.5 × 10 = <b>5 N</b>.</p>`, rule: "Change grams to kilograms first: divide by 1000." },
    { t: "try", h: "Your turn", b: `<p>A phone has a mass of 200 g.</p>`, q: { ask: "Its weight on Earth in N =", a: { num: 2 }, why: "200 g = 0.2 kg, and 0.2 × 10 = 2 N." } },
    { t: "show", h: "Working backwards", b: `<p>In the class practical, you read the <b>weight</b> on a newton meter and work out the <b>mass</b>.</p><p>mass = weight ÷ g</p><p>A newton meter reads 25 N, so m = 25 ÷ 10 = <b>2.5 kg</b>.</p>`, rule: "m = W ÷ g" },
    { t: "try", h: "Your turn", b: `<p>A newton meter reads 40 N on Earth.</p>`, q: { ask: "Mass in kg =", a: { num: 4 }, why: "m = W ÷ g = 40 ÷ 10 = 4 kg." } },
  ],
  gen: [
    () => { const [o, m] = pick(OBJ); return { q: `${o[0].toUpperCase() + o.slice(1)} has a mass of ${m} kg. What is its weight on Earth? (g = 10 N/kg)`,
      steps: [{ p: "g on Earth (N/kg) =", a: { num: 10 }, hint: "In class, Earth's g is 10 N/kg." }, { p: `W = m × g = ${m} × 10 =`, a: { num: m * 10 }, hint: "Multiply the mass by 10." }],
      final: { p: "Weight (N) =", a: { num: m * 10 }, hint: "W = m × g" }, why: `W = m × g = ${m} × 10 = ${m * 10} N.` }; },
    () => { const [o, gr] = pick(GRAMS); const kg = gr / 1000; return { q: `${o[0].toUpperCase() + o.slice(1)} has a mass of ${gr} g. What is its weight on Earth? (g = 10 N/kg)`,
      steps: [{ p: `${gr} g in kg =`, a: { num: kg }, hint: "Divide by 1000." }, { p: `W = ${kg} × 10 =`, a: { num: r1(kg * 10) }, hint: "Multiply by 10." }],
      final: { p: "Weight (N) =", a: { num: r1(kg * 10) }, hint: "Change grams to kg first." }, why: `${gr} g = ${kg} kg, and ${kg} × 10 = ${r1(kg * 10)} N.` }; },
    () => { const w = pick([15, 30, 45, 60, 80, 120, 250, 500]); return { q: `A newton meter shows that an object weighs ${w} N on Earth. What is its mass? (g = 10 N/kg)`,
      steps: [{ p: "Which formula?", a: C("m = W ÷ g", "m = W × g", "m = g ÷ W"), hint: "Working backwards from weight, you divide." }, { p: `m = ${w} ÷ 10 =`, a: { num: w / 10 }, hint: "Divide by 10." }],
      final: { p: "Mass (kg) =", a: { num: w / 10 }, hint: "m = W ÷ g" }, why: `m = W ÷ g = ${w} ÷ 10 = ${w / 10} kg.` }; },
    () => pick([
      () => Q("What does the g stand for in W = m × g?", C("Gravitational field strength", "Grams of mass in the object", "Gravity's speed through space"), "g is gravitational field strength: the pull on each kilogram, in N/kg.", "It's measured in N/kg."),
      () => Q("What are the units of g?", C("N/kg", "kg/N", "kg", "m/s"), "g is newtons of pull per kilogram: N/kg.", "Newtons per…"),
      () => Q("Which formula gives weight?", C("W = m × g", "W = m ÷ g", "W = g ÷ m", "W = m + g"), "Weight is mass times gravitational field strength.", "Each kilogram is pulled by g newtons."),
    ])(),
  ],
  checks: [
    ck("Why do we multiply the mass by 10 to find weight on Earth?", "Gravity pulls each kilogram with 10 N", ["Weight is always ten times bigger than mass", "There are 10 newtons in every gram", "The Earth is 10 times bigger than the Moon"], "g = 10 N/kg: each kilogram is pulled with a force of 10 N."),
    ck("Why must grams be changed to kilograms before using W = m × g?", "g is the pull on each kilogram, not each gram", ["Grams are far too small to have any weight at all on Earth", "Newton meters can only read in kilograms", "The formula only works for heavy objects"], "g is in N per kg, so the mass must be in kg too."),
    ck("A newton meter reads 30 N. Why is the mass 3 kg?", "m = W ÷ g, and 30 ÷ 10 = 3", ["m = W × g, and 30 × 10 = 300", "Mass and weight are the same number", "You subtract 27 from the weight"], "Working backwards from weight, you divide by g."),
    ck("Two bags: one is 2 kg, one is 4 kg. Why does the 4 kg bag weigh twice as much?", "Double the mass means double the pull", ["Bigger bags catch more air", "Gravity is stronger on bigger bags because they take up more space", "Only the first 2 kg have weight"], "W = m × g. Double m and you double W."),
  ],
});

/* ================= Day 4: weight on other worlds (lesson 3) ================= */
const OTHERS = ["moon", "mars", "jupiter", "venus", "neptune"];
/* masses that give whole-number weights for each world's g */
const MASS_FOR = { moon: [5, 10, 20, 25, 40, 50], mars: [10, 20, 30, 40, 50, 60], jupiter: [2, 3, 4, 5, 10, 20], venus: [10, 20, 30, 40, 50], neptune: [2, 3, 4, 5, 10, 20] };
STEPS.push({ id: 4, title: "Weight on other planets and moons", short: "Other worlds",
  learn: [
    { t: "show", h: "Every world pulls differently", b: `<p>Each planet and moon has its own <b>gravitational field strength</b>, g.</p><p>The longer the bar, the harder that world pulls on each kilogram.</p>`, v: () => gBars(["moon", "mars", "venus", "earth", "jupiter"]), rule: "Gravitational field strength is different on each planet and moon." },
    { t: "show", h: "One astronaut, many weights", b: `<p>An astronaut has a mass of 60 kg. Use W = m × g:</p><table class="tbl"><tr><th>World</th><th>g (N/kg)</th><th>Weight</th></tr><tr><td>🌍 Earth</td><td>10</td><td>600 N</td></tr><tr><td>🌕 Moon</td><td>1.6</td><td>96 N</td></tr><tr><td>🔴 Mars</td><td>3.7</td><td>222 N</td></tr><tr><td>🟠 Jupiter</td><td>23</td><td>1380 N</td></tr></table><p>Her mass is 60 kg on every one of them.</p>`, rule: "Same mass, different g, different weight." },
    { t: "try", h: "Your turn", b: `<p>A rover has a mass of 50 kg. On Mars, g = 3.7 N/kg.</p>`, q: { ask: "Its weight on Mars in N =", a: { num: 185 }, why: "W = m × g = 50 × 3.7 = 185 N." } },
    { t: "show", h: "What makes g big? Mass", b: `<p>A world with <b>more mass</b> pulls harder. Jupiter has about 318 times the Earth's mass, and its g is 23 N/kg.</p><p>The Moon has much less mass than the Earth, so its g is only 1.6 N/kg.</p>`, v: () => gBars(["moon", "earth", "jupiter"]), rule: "More mass: bigger g." },
    { t: "show", h: "…and size (radius)", b: `<p>On the surface of a <b>wider</b> world you stand <b>further from its centre</b>, so the pull is weaker.</p><p>Saturn has about 95 times the Earth's mass, but it is so wide that its g (9 N/kg) is a little less than Earth's.</p><p>Mars has about twice the mass of Mercury, but Mars is wider, so both have g of about 3.7 N/kg.</p>`, v: () => gBars(["mercury", "mars", "earth", "saturn"]), rule: "Bigger radius (further from the centre): smaller g." },
    { t: "try", h: "Your turn", q: { ask: "Planet X has the same mass as the Earth but is twice as wide. Its g will be…", choices: ["Smaller than Earth's", "Bigger than Earth's", "The same as Earth's"], ans: 0, why: "Same mass, but you stand further from its centre, so the pull is weaker." } },
  ],
  gen: [
    () => { const k = pick(OTHERS), w = world(k), m = pick(MASS_FOR[k]), wt = r1(m * w.g); return { q: `A robot has a mass of ${m} kg. On ${w.n}, g = ${w.g} N/kg. What does it weigh there?`, v: () => gBars([k, "earth"]),
      steps: [{ p: "Which formula?", a: C("W = m × g", "W = m ÷ g", "W = g ÷ m"), hint: "Weight = mass × g." }, { p: `W = ${m} × ${w.g} =`, a: { num: wt }, hint: "Multiply mass by g." }],
      final: { p: "Weight (N) =", a: { num: wt }, hint: "W = m × g, using this world's g." }, why: `W = m × g = ${m} × ${w.g} = ${wt} N.` }; },
    () => pick([
      () => { const order = shuffle(["moon", "mars", "earth", "jupiter"]); const sorted = [...order].sort((a, b) => world(b).g - world(a).g); return Q("A 10 kg box is taken to each world. Where does it weigh the most?", C(world(sorted[0]).n, ...sorted.slice(1).map(k => world(k).n)), `${world(sorted[0]).n} has the biggest g, so the same mass weighs most there.`, "Biggest g, biggest weight.", () => gBars(order)); },
      () => Q("A 10 kg box is taken to each world. Where does it weigh the least?", C("The Moon", "Mars", "Earth", "Jupiter"), "The Moon has the smallest g (1.6 N/kg), so the box weighs least there: 16 N.", "Smallest g, smallest weight.", () => gBars(["jupiter", "earth", "mars", "moon"])),
      () => Q("An astronaut weighs 600 N on Earth. On the Moon she will weigh…", C("Less than 600 N", "Exactly 600 N", "More than 600 N"), "The Moon's g (1.6) is much smaller than Earth's (10), so her weight is smaller: 96 N.", "Is the Moon's g bigger or smaller?"),
      () => Q("What stays the same when a probe lands on Jupiter?", C("Its mass", "Its weight", "Both of them"), "Mass never changes. Weight changes with g.", "Which one depends on gravity?"),
    ])(),
    () => pick([
      () => Q("Why is Jupiter's g so much bigger than Earth's?", C("Jupiter has far more mass", "Jupiter is further from the Sun", "Jupiter spins more slowly", "Jupiter is made of gas"), "Jupiter has about 318 times the Earth's mass, so it pulls much harder.", "What makes gravity stronger?"),
      () => Q("Saturn has 95 times the Earth's mass, but its g is about the same as Earth's. Why?", C("Its huge width puts its surface far from its centre", "Its rings pull the other way and cancel out most of its gravity", "Gas planets have no gravity of their own", "It is too far from the Sun to pull hard"), "A bigger radius puts you further from the centre, which weakens the pull.", "Think about size as well as mass."),
      () => Q("Which two things decide a planet's g?", C("Its mass and its radius", "Its colour and its moons", "Its speed and its age", "Its temperature and air"), "More mass: bigger g. Bigger radius: smaller g.", "How much stuff, and how big."),
      () => Q("Type the missing word: a world with more ___ has a bigger g, if its size is the same.", W("mass"), "More mass means a stronger pull.", "How much matter it has."),
    ])(),
  ],
  checks: [
    ck("Why does a rover weigh less on Mars than on Earth?", "Mars has a smaller g than Earth", ["The rover loses mass in space", "Mars is further from the Sun, so the Sun pulls it less", "There is no oxygen on Mars"], "Mars pulls each kilogram with 3.7 N, not 10 N."),
    ck("Why is g on the Moon so small?", "The Moon has much less mass than Earth", ["The Moon is closer to the Sun, which pulls things off it", "The Moon has no air to push down", "The Moon is made of light rock"], "Less mass makes a weaker pull."),
    ck("Mars has twice Mercury's mass but the same g. What explains this?", "Mars is wider, so its surface is further from its centre", ["Mars is red, so it reflects more of its gravity", "Mercury is closer to the Sun, and the Sun's pull adds to its gravity", "Both planets have exactly the same mass and size"], "More mass would raise g, but a bigger radius lowers it. Here they balance out."),
    ck("A probe weighs 230 N on Jupiter and 100 N on Earth. What is its mass?", "10 kg, because 100 ÷ 10 = 10", ["23 kg, because 230 ÷ 10 = 23", "100 kg, the same as its weight", "330 kg, adding both weights"], "Use Earth: m = W ÷ g = 100 ÷ 10 = 10 kg. Check: 10 × 23 = 230 N on Jupiter."),
    ck("How does a planet's g change if it has the same size but more mass?", "g gets bigger", ["g gets smaller", "g stays the same", "g becomes zero"], "More mass, same distance to the centre: a stronger pull."),
  ],
});

/* ================= Day 5: why the Moon doesn't fall (lesson 4, practical 2) ================= */
STEPS.push({ id: 5, title: "How gravity makes an orbit", short: "Orbits",
  learn: [
    { t: "show", h: "The Moon is falling!", b: `<p>The Earth's gravity pulls on the Moon all the time. So why doesn't the Moon crash into us?</p><p>Because the Moon is also <b>moving forward</b>, very fast: about 1 km every second.</p>`, v: () => orbitPic(), rule: "An orbiting moon is pulled in while it moves forward." },
    { t: "show", h: "Falling round, and missing", b: `<p>Gravity bends the Moon's path towards the Earth. But the Moon moves forward fast enough to keep <b>missing</b> the Earth.</p><p>Its path bends into a loop around the Earth. That loop is an <b>orbit</b>.</p>`, rule: "Orbit = forward motion + gravity pulling towards the centre." },
    { t: "show", h: "Launch your own moon", b: `<p>Try each button. Too slow, just right, too fast, and gravity switched off.</p>`, v: () => OrbitTool(), rule: "Too slow: it falls in. Too fast: it escapes. Just right: it orbits." },
    { t: "try", h: "Your turn", q: { ask: "In the launcher, what happened when gravity was switched off?", choices: ["It flew off in a straight line", "It stopped still in space", "It fell straight into Earth"], ans: 0, why: "With no pull towards the centre, nothing bends its path, so it goes straight on." } },
    { t: "show", h: "Like a coin in a funnel", b: `<p>In class you'll spin a coin round a funnel, or roll a marble round a bowl. The slope pulls it towards the middle while it rolls forward, so it circles.</p><p>Swing a ball on a string and let go: it flies off in a straight line. The string's pull was keeping it in a circle, just as gravity does.</p>`, v: () => emojiPic("🪙 🌀   🎾〰️✋"), rule: "A centre-seeking pull turns straight-line motion into a circle." },
    { t: "show", h: "The Earth orbits the Sun", b: `<p>The same thing happens on a bigger scale. The Sun's gravity pulls the Earth, while the Earth moves forward at about 30 km every second.</p><p>One trip round the Sun takes about 365¼ days: one year.</p>`, v: () => orbitPic({ big: true }), rule: "The Sun's gravity keeps the Earth in orbit. One orbit = one year." },
    { t: "try", h: "Your turn", q: { ask: "What keeps the Earth in its orbit around the Sun?", choices: ["The Sun's gravity", "The Moon's gravity", "The Sun's wind"], ans: 0, why: "The Sun's gravity pulls the Earth towards it while the Earth moves forward." } },
  ],
  gen: [
    () => pick([
      () => Q("What keeps the Moon in orbit around the Earth?", C("The Earth's gravity", "The Sun's light", "The Moon's magnetism", "Air resistance"), "The Earth's gravity pulls the Moon in while it moves forward.", "Which force acts across space?"),
      () => Q("What keeps the Earth in orbit around the Sun?", C("The Sun's gravity", "The Moon's gravity", "The Earth's spin", "Solar wind"), "The Sun's huge mass pulls the Earth towards it.", "The biggest mass nearby."),
      () => Q("Type the word: the curved path of a moon around a planet is called an ___.", W("orbit"), "An orbit is the path of one body around another.", "Five letters, starts with o."),
      () => Q("How long does the Earth take to orbit the Sun once?", C("About 365 days", "About 24 hours", "About 30 days", "About 7 days"), "One orbit of the Sun is one year: about 365¼ days.", "One year."),
    ])(),
    () => pick([
      () => Q("A moon is launched sideways too slowly. What happens?", C("Gravity pulls it into the planet", "It escapes into space", "It orbits forever at the same height"), "Without enough forward speed, gravity wins and it falls in.", "Gravity wins when it's slow."),
      () => Q("A moon is launched sideways far too fast. What happens?", C("It escapes into space", "It falls into the planet", "It stops moving"), "Gravity bends its path, but not enough to bring it round.", "Too fast to be caught."),
      () => Q("A ball on a string is swung in a circle. The string snaps. The ball…", C("Flies off in a straight line", "Keeps going round in a circle", "Falls straight to the middle"), "Nothing pulls it towards the centre any more, so it goes straight on.", "What was the string doing?"),
      () => Q("In an orbit, gravity pulls the moon…", C("Towards the centre", "Forwards, faster", "Away from the planet"), "Gravity pulls towards the centre, bending the path into a loop.", "Centre-seeking."),
    ])(),
    () => pick([
      () => Q("An orbit is a balance between which two things?", C("Forward motion and gravity's pull", "Air resistance and friction", "Light and heat from the Sun", "Magnetism and spinning"), "Moving forward + being pulled in = going round.", "Moving, and being pulled."),
      () => Q("Why doesn't the Moon crash into the Earth?", C("It moves forward fast enough to keep missing", "There is no gravity that far from the Earth", "The Sun pulls it away from the Earth", "It is held up by the air around Earth"), "It is falling towards the Earth all the time, but its forward speed carries it round.", "It is falling, but…"),
      () => Q("In the class model, what plays the part of gravity for a coin spinning round a funnel?", C("The slope pulling it to the middle", "The air pressing down from above the funnel", "The colour of the coin", "The person watching it"), "The sloping funnel pulls the coin towards the centre, like gravity.", "What pulls it inwards?"),
    ])(),
  ],
  checks: [
    ck("Why does the Moon keep going round instead of falling in?", "Its forward speed carries it past the Earth", ["The Earth's gravity doesn't reach as far out as the Moon is", "The Moon is too light to be pulled", "The Moon's own gravity pushes it out"], "It is pulled in all the time, but moves forward fast enough to keep missing."),
    ck("Why would a moon fly off in a straight line if gravity stopped?", "Nothing would pull it towards the centre", ["The Sun would pull it far away from the Earth", "Moons always move in straight lines", "Space wind would blow it away"], "Gravity bends the path. Without it, the moon keeps going straight."),
    ck("Why is a coin spinning round a funnel a good model of an orbit?", "A pull to the middle bends its forward path", ["The funnel is the same shape as a planet", "The coin is made of the same stuff as a moon", "It shows how fast real moons go"], "Both have forward motion plus a centre-seeking pull."),
    ck("What would happen to a moon that moved too slowly?", "Gravity would pull it into the planet", ["It would escape into space", "It would orbit faster", "Nothing would change, because speed doesn't matter in orbits"], "Not enough forward speed: the pull wins and it falls in."),
  ],
});

/* ================= Day 6: Earth, Moon and Sun (lesson 4) ================= */
STEPS.push({ id: 6, title: "The Earth, the Moon and the Sun", short: "Earth, Moon, Sun",
  learn: [
    { t: "show", h: "A system held by gravity", b: `<p>The Moon orbits the Earth about once a month. The Earth, with its Moon, orbits the Sun once a year.</p><p>Gravity between these three bodies keeps the whole system together.</p>`, v: () => orbitPic({ big: true }), rule: "Gravity keeps the Moon round the Earth and the Earth round the Sun." },
    { t: "show", h: "Who pulls the Earth hardest?", b: `<p>The Sun has about 333,000 times the Earth's mass. The Moon has far less mass than the Earth.</p><p>So even though the Sun is much further away, its pull on the Earth is about <b>180 times stronger</b> than the Moon's.</p>`, v: () => sunMoonPull(), rule: "The Sun's pull on the Earth is far bigger than the Moon's." },
    { t: "try", h: "Your turn", q: { ask: "Which pulls harder on the Earth?", choices: ["The Sun", "The Moon", "They pull the same"], ans: 0, why: "The Sun's enormous mass wins, even though it is far away." } },
    { t: "show", h: "If gravity switched off", b: `<p>Imagine gravity suddenly stopped.</p><ul><li>The Moon would fly off in a straight line, in the direction it was moving.</li><li>The Earth would fly off in a straight line too, away from the Sun. No more orbit, no more year.</li></ul>`, v: () => orbitPic({ off: true }), rule: "No gravity: no pull to the centre, so everything moves in straight lines." },
    { t: "try", h: "Your turn", q: { ask: "If the Sun's gravity stopped, the Earth would…", choices: ["Move off in a straight line", "Fall into the Sun", "Stop moving in space"], ans: 0, why: "Gravity was bending its path. Without it, the Earth carries on straight." } },
    { t: "show", h: "How do we know?", b: `<p>Gravity lets scientists <b>predict</b>:</p><ul><li>Eclipses, worked out years ahead, to the minute.</li><li>Tides: the Moon's pull on the oceans makes the sea rise and fall twice a day.</li><li>Space missions: Chandrayaan-3 reached the Moon in 2023 by calculating gravity at every step.</li></ul><p>The predictions come true, which is strong evidence for the model.</p>`, v: () => emojiPic("🌑🌞 🌊 🚀"), rule: "Correct predictions are evidence that the gravity model works." },
  ],
  gen: [
    () => pick([
      () => Q("Which pulls harder on the Earth: the Sun or the Moon?", C("The Sun", "The Moon", "Both the same"), "The Sun's pull on the Earth is about 180 times the Moon's.", "Which has much more mass?", () => sunMoonPull()),
      () => Q("The Sun is much further away than the Moon. Why does it still pull the Earth harder?", C("It has an enormous mass", "Its light pushes the Earth", "It is hotter than the Moon", "It spins much faster"), "The Sun has about 333,000 times the Earth's mass, which more than makes up for the distance.", "Mass makes gravity strong."),
      () => Q("About how long does the Moon take to orbit the Earth?", C("About a month", "About a day", "About a year", "About a week"), "The Moon goes round the Earth about once a month.", "Think of the Moon's phases."),
    ])(),
    () => pick([
      () => Q("If gravity suddenly stopped, what would the Moon do?", C("Fly off in a straight line", "Crash into the Earth", "Stop dead in space", "Start orbiting the Sun alone"), "No pull to the centre means no curve: it carries on straight.", "What bends its path now?", () => orbitPic({ off: true })),
      () => Q("If gravity stopped, what would happen to the length of a year?", C("No more orbits, so no more years", "Years would become twice as long", "Nothing at all would change", "A year would last one day"), "A year is one orbit of the Sun. With no gravity, the Earth leaves in a straight line.", "What is a year?"),
      () => Q("Without gravity, a moon moves…", C("In a straight line", "In a circle", "In a spiral inwards"), "Gravity bends paths into orbits. Without it, motion is straight.", "Nothing bends the path."),
    ])(),
    () => pick([
      () => Q("Which is evidence that the gravity model of the Earth, Moon and Sun is right?", C("Eclipses happen exactly when predicted", "The Sun looks yellow in the sky", "The Moon is grey and dusty", "Stars twinkle at night"), "A model that predicts eclipses to the minute must be working.", "Which one is a prediction that came true?"),
      () => Q("What makes the tides in the sea?", C("Mostly the Moon's pull on the oceans", "Wind blowing the sea onto beaches", "Fish swimming together in groups", "The Earth's heat making water swell"), "The Moon's gravity pulls on the oceans, which rise and fall twice a day.", "A non-contact force from the sky."),
      () => Q("How did Chandrayaan-3 reach the Moon in 2023?", C("Its team calculated gravity at every step", "It flew in a straight line from Earth", "It was pulled there by a magnet", "It followed the Moon's light"), "Engineers used gravity and orbits to plan every move.", "Gravity again."),
    ])(),
  ],
  checks: [
    ck("Why does the Sun's pull on the Earth beat the Moon's pull?", "The Sun's mass is enormous", ["The Sun is closer than the Moon", "The Moon has no gravity", "Hot things pull harder"], "Mass matters most here: the Sun has 333,000 times the Earth's mass."),
    ck("Why would the Earth leave its orbit if the Sun's gravity stopped?", "Nothing would pull it towards the Sun", ["The Moon would pull it away from the Sun", "It would get too hot", "The Earth would stop spinning"], "The pull to the centre is what bends the Earth's path into an orbit."),
    ck("Why are correct eclipse predictions evidence for the gravity model?", "A wrong model couldn't predict them so exactly", ["Eclipses are caused by clouds", "Scientists guess and are lucky", "Eclipses would happen at the same times with or without gravity"], "If the model can predict what happens years ahead, it is very likely right."),
    ck("The Moon orbits the Earth and the Earth orbits the Sun. What holds both orbits?", "Gravity", ["Magnetism", "Sunlight", "Friction"], "One force, gravity, explains both orbits."),
  ],
});
