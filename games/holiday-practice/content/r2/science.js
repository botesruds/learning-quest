/* Holiday Practice, round 2: science. Three activities for 17, 18 and 21 December 2026.
   Builds up to the Criterion D test (Reflecting on the impacts of science) on Monday 4 January.
   sci-4: heart rate and how a tracker measures it (D.i). sci-5: the four factors, for whom, science words (D.ii, D.iii).
   sci-6: a mini practice test in the test's shape, with two short sources written for practice.
   Format: see CONTENT.md. */

/* ---------- small inline SVG picture ---------- */
const FONT = 'font-family="system-ui,-apple-system,Segoe UI,sans-serif"';

// How a tracker's optical sensor works: light goes into the skin, blood absorbs some, a light sensor measures what comes back.
const SENSOR = `<svg viewBox="0 0 440 250" width="100%" style="max-width:520px" role="img" aria-label="A tracker on the wrist shines green light into the skin. Blood absorbs some of it, and a light sensor measures the light that comes back." ${FONT}>
<defs><marker id="sciArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#1E9E55"/></marker></defs>
<rect x="20" y="70" width="400" height="160" rx="6" fill="#F6D7C3"/>
<text x="32" y="94" font-size="14" fill="#7A4A30">Skin</text>
<rect x="20" y="156" width="400" height="34" rx="17" fill="#D64545"/>
<text x="330" y="178" text-anchor="middle" font-size="14" font-weight="700" fill="#FFFFFF">Blood vessel</text>
<rect x="120" y="16" width="200" height="46" rx="10" fill="#2B3445"/>
<text x="220" y="44" text-anchor="middle" font-size="15" font-weight="700" fill="#FFFFFF">Tracker</text>
<circle cx="160" cy="66" r="7" fill="#2ECC71"/>
<rect x="272" y="60" width="16" height="12" rx="2" fill="#8FA3BF"/>
<line x1="161" y1="76" x2="210" y2="150" stroke="#1E9E55" stroke-width="4" marker-end="url(#sciArrow)"/>
<line x1="230" y1="150" x2="277" y2="82" stroke="#1E9E55" stroke-width="4" stroke-dasharray="7 5" marker-end="url(#sciArrow)"/>
<text x="176" y="122" text-anchor="end" font-size="14" font-weight="700" fill="#141C2B">Light in</text>
<text x="262" y="122" font-size="14" font-weight="700" fill="#141C2B">Light back to sensor</text>
<text x="220" y="218" text-anchor="middle" font-size="14" font-weight="700" fill="#141C2B">Each heartbeat: more blood, so less light comes back</text>
</svg>`;

export default [
{
  id: "sci-4",
  subject: "science",
  day: "2026-12-17",
  title: "Heart rate and how a tracker measures it",
  pic: "❤️",
  goal: "Explain how a fitness tracker uses light to measure heart rate",
  skills: {
    "b-lack": "I can explain what happens to bones without enough vitamin D",
    "h-rate": "I can explain heart rate, measure a pulse and say why it rises in exercise",
    "h-sensor": "I can explain how a tracker's optical sensor measures heart rate",
    "d-how": "I can summarise how science is used to solve a problem",
    "f-pros-cons": "I can give benefits and drawbacks of fortified foods",
    "f-types": "I can name the type of each effect"
  },
  steps: [
    { t: "learn", pic: "🔁", text: "Quick warm-up: the vitamin D chain from Tuesday.", more: "Each link causes the next one. Always start with the cause: vitamin D." },
    { t: "mcq", skill: "b-lack", pic: "☀️", q: "Vitamin D in the body drops. What happens NEXT?",
      c: ["Less calcium is taken in from food", "Bones break straight away", "Bones become softer at once", "More calcium gets taken in from food"], a: 0,
      why: "Vitamin D helps the body take in calcium. So the first thing that happens is less calcium gets in.",
      notes: {
        "Bones break straight away": "That is the very last link. First, less calcium is taken in from food.",
        "Bones become softer at once": "That comes later. First, less calcium is taken in, then bones soften.",
        "More calcium gets taken in from food": "It's the opposite. Vitamin D helps calcium get in, so less vitamin D means less calcium."
      } },
    { t: "order", skill: "b-lack", q: "Put the chain in order: what happens when vitamin D is low?", items: [
      "Less vitamin D in the body",
      "Less calcium taken in from food",
      "Bones become softer",
      "Bones bend or break more easily"
    ], why: "Cause first: less vitamin D → less calcium taken in → softer bones → bones bend or break." },
    { t: "type", skill: "b-lack", q: "Finish the chain: less vitamin D → less calcium taken in → bones become s_____.", ans: { words: ["softer", "soft", "weaker", "weak"] },
      why: "Without enough calcium, bones become softer and weaker, so they bend or break more easily.", hint: "The opposite of hard.",
      notes: { "harder": "It's the opposite: less calcium makes bones softer.", "stronger": "Less calcium makes bones softer and weaker, not stronger." } },

    { t: "learn", pic: "🥛", text: "Second warm-up: fortified foods from Wednesday.", more: "Fortified means a nutrient was added on purpose, like iodine in salt or vitamin D in milk. Read each card carefully: some look good but hide a problem." },
    { t: "sort", skill: "f-pros-cons", q: "Fortified foods: benefit or drawback?", bins: ["Benefit ✅", "Drawback ❌"], items: [
      { x: "Many people get the vitamin without changing what they eat", b: 0 },
      { x: "A box of sweets says \"with added vitamins\"", b: 1, why: "The label makes a sugary food look healthy. That misleads buyers." },
      { x: "Fewer children get rickets", b: 0 },
      { x: "Someone who never eats bread misses the added iron", b: 1, why: "If you don't eat the food, you don't get the nutrient." }
    ] },
    { t: "sort", skill: "f-types", q: "Which type of effect is it?", bins: ["Social 👥", "Economic 💰", "Ethical ⚖️"], items: [
      { x: "A fizzy drink says \"added vitamin C\" to look healthy", b: 2, why: "Is it fair to make a sugary drink look healthy? A question of right and wrong: ethical." },
      { x: "Adding vitamin D costs the dairy a little more per carton", b: 1, why: "Cost = money: economic." },
      { x: "Families who can't afford supplements still get vitamin D", b: 0, why: "It reaches people whatever their income: social." },
      { x: "People are not asked before a nutrient is added to their food", b: 2, why: "Choice and fairness are about right and wrong: ethical." }
    ] },

    { t: "learn", pic: "❤️", text: "Your heart is a pump. Each beat pushes blood around your body.", more: "Heart rate is how many times it beats in one minute: beats per minute (bpm)." },
    { t: "type", skill: "h-rate", q: "Heart rate is counted in beats per ______.", ans: { words: ["minute"] },
      why: "Heart rate is beats per minute, written bpm.", hint: "60 seconds make one of these.",
      notes: { "second": "We count for a whole minute: beats per minute (bpm).", "hour": "Much shorter than that: beats per minute (bpm)." } },
    { t: "learn", pic: "🫳", text: "You can feel each beat as a pulse, in your wrist or the side of your neck.", more: "Count the beats for 15 seconds. Then multiply by 4 to get beats per minute." },
    { t: "type", skill: "h-rate", q: "You count 20 beats in 15 seconds. What is the heart rate in bpm? Type just the number.", ans: { num: 80 },
      why: "15 seconds × 4 = 1 minute, so 20 × 4 = 80 bpm.", hint: "Multiply your count by 4.",
      notes: { "20": "That is only 15 seconds of beats. Multiply by 4 for a whole minute.", "5": "You divided. Multiply by 4 instead.", "24": "You added 4. Multiply by 4 instead." } },
    { t: "type", skill: "h-rate", q: "You count 18 beats in 15 seconds. What is the heart rate in bpm? Type just the number.", ans: { num: 72 },
      why: "18 × 4 = 72 bpm.", hint: "Multiply by 4. 18 × 4 = 10 × 4 + 8 × 4.",
      notes: { "18": "That is only 15 seconds of beats. Multiply by 4.", "22": "You added 4. Multiply by 4 instead.", "60": "Close, but 18 × 4 = 40 + 32 = 72." } },
    { t: "mcq", skill: "h-rate", pic: "⏱️", q: "Why do we multiply a 15-second count by 4?",
      c: ["4 × 15 seconds is one minute", "The heart beats 4 times per second", "Each pulse you feel is 4 beats", "It makes the number look bigger"], a: 0,
      why: "There are 4 lots of 15 seconds in a minute. So 4 × the count gives beats per minute.",
      notes: {
        "The heart beats 4 times per second": "That would be far too fast. We multiply by 4 because 4 × 15 seconds = 1 minute.",
        "Each pulse you feel is 4 beats": "Each pulse is one beat. We multiply because 4 × 15 seconds = 1 minute.",
        "It makes the number look bigger": "It isn't for show. 4 × 15 seconds = 1 minute, so it gives beats per minute."
      } },

    { t: "learn", pic: "🏃", text: "When you exercise, your muscles work harder. They need more oxygen.", more: "So your heart beats faster, to pump more blood (carrying oxygen) to them." },
    { t: "mcq", skill: "h-rate", pic: "💓", q: "Why does your heart rate go up when you run?",
      c: ["Your muscles need more oxygen", "Your blood is getting far too hot", "Your heart is trying to rest", "Your bones need more calcium"], a: 0,
      why: "Working muscles need more oxygen. Blood carries it, so the heart beats faster to pump more blood.",
      notes: {
        "Your blood is getting far too hot": "You do warm up, but the main reason is oxygen: muscles need more of it.",
        "Your heart is trying to rest": "A resting heart beats slower. It speeds up to pump oxygen to your muscles.",
        "Your bones need more calcium": "Calcium is for bones. Heart rate rises because muscles need more oxygen."
      } },
    { t: "order", skill: "h-rate", q: "Put the chain in order: what happens when you start to run?", items: [
      "Your muscles work harder",
      "They need more oxygen",
      "Your heart beats faster",
      "More blood reaches your muscles"
    ], why: "Muscles work harder → need more oxygen → heart beats faster → more blood (with oxygen) reaches them." },
    { t: "sort", skill: "h-rate", q: "Heart rate: lower or higher?", bins: ["Lower 🛋️", "Higher 🏃"], items: [
      { x: "Sitting and reading", b: 0 },
      { x: "Sleeping", b: 0, why: "Asleep, your muscles need little oxygen, so your heart rate is low." },
      { x: "Watching a film", b: 0 },
      { x: "Sprinting", b: 1 },
      { x: "Running up the stairs", b: 1, why: "Climbing works your leg muscles hard, so heart rate goes up." },
      { x: "Skipping with a rope", b: 1 },
      { x: "Just after a football match", b: 1, why: "Straight after exercise your heart rate is still high. It takes a few minutes to come down." }
    ] },
    { t: "learn", pic: "📊", text: "Resting heart rate: your heart rate after sitting still for a few minutes.", more: "Rounded example data, not real: Sam rests at 75 bpm. After a run, 140 bpm." },
    { t: "type", skill: "h-rate", q: "Sam: 75 bpm at rest, 140 bpm after running. How many bpm did Sam's heart rate go up by? Type just the number.", ans: { num: 65 },
      why: "140 − 75 = 65 bpm.", hint: "Take away: 140 − 75.",
      notes: { "215": "You added. Take away instead: 140 − 75.", "75": "Find the difference: 140 − 75 = 65." } },
    { t: "mcq", skill: "h-rate", pic: "⏳", q: "After a run, Ali's heart rate is back to resting in 2 minutes. Ben's takes 5 minutes. Who is likely fitter?",
      c: ["Ali, who got back quicker", "Ben, who took more time", "They must be just as fit", "Heart rate can't show this"], a: 0,
      why: "A fitter heart usually gets back to its resting rate more quickly after exercise.",
      notes: {
        "Ben, who took more time": "A slower return to resting usually means less fit. Ali got back quicker.",
        "They must be just as fit": "Their times are different, so this gives us a clue. The quicker one is likely fitter.",
        "Heart rate can't show this": "It can give a clue: a fitter heart usually gets back to resting faster."
      } },

    { t: "learn", pic: SENSOR, text: "A fitness tracker measures heart rate with light. This is an optical sensor.", more: "Optical means to do with light." },
    { t: "learn", pic: "🟢", text: "A light, often green, shines into your skin. Blood absorbs (soaks up) some of the light.", more: "A light sensor measures how much light comes back out." },
    { t: "learn", pic: "💓", text: "Each heartbeat pushes more blood through your wrist. More blood absorbs more light, so less comes back.", more: "The tracker counts these changes in a minute. That is your heart rate." },
    { t: "mcq", skill: "h-sensor", pic: "⌚", q: "How does a fitness tracker measure your heart rate?",
      c: ["It shines light into your skin", "It listens to your heart beating", "It feels your wrist get warmer", "It takes a tiny drop of blood"], a: 0,
      why: "An optical sensor shines light into the skin and measures how much comes back. It changes with each heartbeat.",
      notes: {
        "It listens to your heart beating": "A doctor's stethoscope listens. A tracker uses light: an optical sensor.",
        "It feels your wrist get warmer": "Warmth doesn't show each beat. Light shone into the skin does.",
        "It takes a tiny drop of blood": "No needles. It shines light into the skin."
      } },
    { t: "type", skill: "h-sensor", q: "A tracker's heart sensor uses light. It is called an o______ sensor.", ans: { words: ["optical"] },
      why: "Optical means to do with light. An optical sensor uses light to measure heart rate.", hint: "It sounds like optician, the person who checks your eyes.",
      notes: { "optic": "Nearly! It's an optical sensor.", "light": "Yes, it uses light! The science word is optical." } },
    { t: "order", skill: "h-sensor", q: "Put the steps in order: how a tracker finds your heart rate.", items: [
      "Light shines into the skin",
      "Each heartbeat pushes more blood through",
      "The blood absorbs more of the light",
      "The light sensor measures less light back",
      "The tracker counts the changes in a minute"
    ], why: "Light in → heartbeat brings more blood → more light absorbed → less light back to the sensor → the tracker counts the changes." },
    { t: "mcq", skill: "h-sensor", pic: "🟢", q: "With each heartbeat, what happens to the light that comes back?",
      c: ["Less comes back: blood soaks it up", "More comes back: blood reflects it", "It changes colour from green to red", "It stays exactly the same each time"], a: 0,
      why: "Each beat pushes more blood through. Blood absorbs light, so less light comes back to the sensor.",
      notes: {
        "More comes back: blood reflects it": "It's the other way: blood absorbs light, so less comes back.",
        "It changes colour from green to red": "The colour doesn't change. The amount of light that comes back changes.",
        "It stays exactly the same each time": "If nothing changed, the tracker couldn't count beats. Less light comes back with each beat."
      } },
    { t: "mcq", skill: "h-sensor", pic: "🔧", q: "Why can a loose strap give a wrong heart rate?",
      c: ["The sensor slips and other light gets in", "A loose strap makes the heart beat slower", "The battery runs out much more quickly", "The light only shines through tight skin"], a: 0,
      why: "The sensor needs to sit still against the skin. If it slips, light from outside gets in and the reading goes wrong.",
      notes: {
        "A loose strap makes the heart beat slower": "The strap doesn't change your heart. It changes how well the sensor reads it.",
        "The battery runs out much more quickly": "The battery isn't the problem. The sensor slips and outside light gets in.",
        "The light only shines through tight skin": "Light goes into skin either way. The problem is the sensor slipping and outside light getting in."
      } },

    { t: "learn", pic: "1️⃣", text: "Test job D.i: summarise how science solves a problem. Use four parts, in this order.", more: "Point → How the science works → This means… → So…" },
    { t: "learn", pic: "🔑", text: "Spot the order by the first words. \"This means\" comes third. \"So\" comes last.", more: "The Point says what it does. The How part gives the science fact." },
    { t: "sort", skill: "d-how", q: "Which part of the answer is each sentence?", bins: ["Point", "How it works", "This means…", "So…"], items: [
      { x: "Trackers can help people be more active.", b: 0, why: "It says what the tracker does: the Point." },
      { x: "A movement sensor counts each step.", b: 1, why: "It gives the science: how it works." },
      { x: "This means people can see if they reach their goal.", b: 2, why: "It starts \"This means\": third." },
      { x: "So they may feel motivated to move more.", b: 3, why: "It starts \"So\": last." },
      { x: "Fortified milk helps solve the problem of low vitamin D.", b: 0, why: "It names the problem and the fix: the Point." },
      { x: "Vitamin D is added to milk, and it helps the body absorb calcium.", b: 1, why: "It gives the science: how it works." },
      { x: "This means people get vitamin D without changing what they eat.", b: 2, why: "It starts \"This means\": third." },
      { x: "So fewer children may get rickets.", b: 3, why: "It starts \"So\": last." }
    ] },
    { t: "order", skill: "d-how", q: "Put this short answer in order: Point → How → This means → So.", items: [
      "Fitness trackers help people look after their heart.",
      "An optical sensor shines light into the skin and counts each heartbeat.",
      "This means people can see their heart rate while they exercise.",
      "So they can check that exercise is making their heart work harder."
    ], why: "Point (what it does) → How (the science) → This means… → So…" },
    { t: "mcq", skill: "d-how", pic: "3️⃣", q: "In a D.i answer about trackers, which sentence should come THIRD?",
      c: ["This means people can see their heart rate.", "So trackers help people to stay healthy.", "A light sensor measures the light coming back.", "Trackers can help people look after their heart."], a: 0,
      why: "\"This means…\" comes third, after the Point and the How.",
      notes: {
        "So trackers help people to stay healthy.": "\"So…\" comes last, not third.",
        "A light sensor measures the light coming back.": "That is the How part. It comes second.",
        "Trackers can help people look after their heart.": "That is the Point. It comes first."
      } },
    { t: "write", skill: "d-how", q: "Summarise how science is used in a fitness tracker to help people look after their heart.", keys: ["optical sensor", "heart rate"],
      coach: { kind: "peel",
        facts: [
          "Heart rate is the number of times the heart beats in one minute: beats per minute (bpm).",
          "During exercise, muscles need more oxygen, so heart rate goes up to pump more blood to them.",
          "A fitness tracker measures heart rate with an optical sensor (optical means to do with light).",
          "A light, often green, shines into the skin. Blood absorbs some of the light.",
          "With each heartbeat, more blood flows through the wrist, so less light comes back. A light sensor measures this, and the tracker counts the changes to work out heart rate.",
          "People can see their heart rate at rest and while they exercise.",
          "Readings can be less accurate if the strap is loose.",
          "A good D.i summary goes: Point → how the science works → This means… → So…"
        ],
        model: "Fitness trackers help people look after their heart by measuring their heart rate. A tracker uses an optical sensor: a light shines into the skin, blood absorbs some of it, and a light sensor measures how much light comes back, which changes with each heartbeat. This means people can see their heart rate at rest and while they exercise. So they can check that exercise is making their heart work harder, and keep track of their heart health."
      },
      parts: [
        { k: "point", label: "Point", hint: "What does the tracker do for people's heart?", start: "Fitness trackers help people look after their heart by " },
        { k: "evidence", label: "How it works", hint: "Give the science: the light, the blood, the light sensor.", start: "A tracker uses an optical sensor. " },
        { k: "explain", label: "This means", hint: "What can people now see or do?", start: "This means " },
        { k: "link", label: "So", hint: "Finish: so how does this help their heart?", start: "So " }
      ] },
    { t: "check" },
    { t: "learn", pic: "🏁", text: "Muscles need more oxygen, so heart rate rises. A tracker measures it with light.", more: "Next time: sorting effects into social, economic, ethical and environmental." }
  ]
},
{
  id: "sci-5",
  subject: "science",
  day: "2026-12-21",
  title: "Social, economic, ethical, environmental",
  pic: "🏷️",
  goal: "Link each effect to the right factor, and use science words",
  skills: {
    "b-calcium": "I can say what calcium does and which foods have it",
    "b-life": "I can link bone health to real life: exercise and life in the UAE",
    "d-types": "I can link an effect to a factor: social, economic, ethical or environmental",
    "d-pros-cons": "I can sort benefits from drawbacks, and say who they are for",
    "d-lang": "I can swap everyday words for the right science words"
  },
  steps: [
    { t: "learn", pic: "🔁", text: "Quick warm-up: calcium foods and weight-bearing exercise.", more: "Watch out for almonds and swimming. They caught you out last time." },
    { t: "sort", skill: "b-calcium", q: "Rich in calcium, or little calcium?", bins: ["Rich in calcium 🥛", "Little calcium"], items: [
      { x: "Almonds", b: 0, why: "Almonds are nuts that are rich in calcium." },
      { x: "Yoghurt", b: 0 },
      { x: "Tofu", b: 0, why: "Tofu is made from soya beans and is a good source of calcium." },
      { x: "Tinned sardines, eaten with their soft bones", b: 0, why: "The tiny soft bones are full of calcium." },
      { x: "Banana", b: 1, why: "Bananas are healthy, but they have very little calcium." },
      { x: "White rice", b: 1, why: "Rice gives energy, but very little calcium." },
      { x: "Cucumber", b: 1, why: "Cucumber is mostly water, with very little calcium." },
      { x: "Apple", b: 1, why: "Apples are healthy, but they have very little calcium." }
    ] },
    { t: "sort", skill: "b-life", q: "Weight-bearing or not?", bins: ["Weight-bearing 🏃", "Not weight-bearing"], items: [
      { x: "Walking", b: 0 },
      { x: "Football", b: 0 },
      { x: "Tennis", b: 0 },
      { x: "Skipping with a rope", b: 0 },
      { x: "Swimming", b: 1, why: "Great exercise, but the water holds your weight up." },
      { x: "Cycling", b: 1, why: "Good for your heart, but the bike seat holds most of your weight." },
      { x: "Sitting and gaming", b: 1, why: "Sitting puts very little load on your leg bones." }
    ] },
    { t: "mcq", skill: "b-life", pic: "🏊", q: "Why is swimming NOT weight-bearing exercise?",
      c: ["The water holds up your weight", "Swimming is too easy to count", "Your bones float out of the way", "Swimmers use none of their muscles"], a: 0,
      why: "In water, your body is held up, so your bones don't carry your weight. Swimming is still great for your heart.",
      notes: {
        "Swimming is too easy to count": "Swimming can be hard work! It isn't weight-bearing because the water holds you up.",
        "Your bones float out of the way": "Bones stay inside you. The water holds your whole body up.",
        "Swimmers use none of their muscles": "Swimmers use lots of muscles. But the water holds up their weight."
      } },

    { t: "learn", pic: "🏷️", text: "Test job D.ii: describe effects, and link each one to a factor.", more: "There are four factors. Each one has its own test question." },
    { t: "learn", pic: "👥💰", text: "Social: what happens to people? Health, feelings, who joins in, who misses out.", more: "Economic: is the main point money? Cost, price, saving or earning." },
    { t: "learn", pic: "⚖️🌍", text: "Ethical: is it right or fair? Privacy, choice, honesty.", more: "Environmental: what happens to nature? Materials, energy, waste, pollution." },
    { t: "type", skill: "d-types", q: "Which factor is about nature: materials, energy and waste? Type it.", ans: { words: ["environmental"] },
      why: "Environmental effects are about nature: materials, energy, waste and pollution.", hint: "It starts with e, but it isn't economic.",
      notes: { "economic": "Economic is about money. Nature is environmental.", "environment": "Nearly! The factor is environmental." } },
    { t: "mcq", skill: "d-types", pic: "💰", q: "\"A tracker costs money to buy.\" Which factor?",
      c: ["Economic", "Social", "Ethical", "Environmental"], a: 0,
      why: "The main point is money, so it is economic.",
      notes: {
        "Social": "No people are left out or helped here. It is just the cost: economic.",
        "Ethical": "It isn't about right or fair. It is money: economic.",
        "Environmental": "Nothing about nature here. Money is economic."
      } },
    { t: "learn", pic: "🧩", text: "Tricky one: \"Some families can't afford one, so their children miss out.\"", more: "Money is the cause, but the effect is on people: children left out. So it is social." },
    { t: "mcq", skill: "d-types", pic: "😔", q: "\"Children without a tracker feel left out in PE.\" Which factor?",
      c: ["Social", "Economic", "Ethical", "Environmental"], a: 0,
      why: "It is about people: their feelings and who misses out. That is social.",
      notes: {
        "Economic": "Money may be the cause, but the effect is on people feeling left out: social.",
        "Ethical": "You could ask if it's fair, but the effect here is on people's feelings: social.",
        "Environmental": "Nothing about nature. It is about people: social."
      } },
    { t: "sort", skill: "d-types", q: "Trackers in school: social or economic?", bins: ["Social 👥", "Economic 💰"], items: [
      { x: "The school pays for trackers from its budget", b: 1, why: "The main point is money spent: economic." },
      { x: "Families who can't afford one are left out", b: 0, why: "The effect is on people being left out: social." },
      { x: "Friends compete to get the most steps", b: 0, why: "People and how they get on: social." },
      { x: "A new strap costs extra", b: 1, why: "Cost: economic." },
      { x: "Students who can't pay for one feel embarrassed", b: 0, why: "The effect is on feelings: social." },
      { x: "Tracker companies earn money from sales", b: 1, why: "Earning money: economic." }
    ] },
    { t: "sort", skill: "d-types", q: "Ethical or environmental?", bins: ["Ethical ⚖️", "Environmental 🌍"], items: [
      { x: "Should the school see students' heart data?", b: 0, why: "Privacy: is it right? That is ethical." },
      { x: "Everyone gets the added vitamin without being asked", b: 0, why: "Choice: is it fair to decide for people? Ethical." },
      { x: "A sugary cereal says \"added vitamins\" to look healthy", b: 0, why: "Honesty: is it misleading? Ethical." },
      { x: "Dairy cows give off methane, a greenhouse gas", b: 1, why: "Gases that warm the planet: environmental." },
      { x: "Milk cartons and bottles add to waste", b: 1, why: "Waste: environmental." },
      { x: "Old trackers become electronic waste", b: 1, why: "Waste: environmental." },
      { x: "Charging trackers uses electricity", b: 1, why: "Using energy: environmental." }
    ] },
    { t: "sort", skill: "d-types", q: "Fortified milk in the canteen: which factor?", bins: ["Social 👥", "Economic 💰", "Ethical ⚖️", "Environmental 🌍"], items: [
      { x: "Children who don't drink milk miss out", b: 0, why: "A group of people left out: social." },
      { x: "Fewer children may get rickets", b: 0, why: "People's health: social." },
      { x: "Fortified milk may cost a little more", b: 1, why: "Price: economic." },
      { x: "A cheap way to reach many children", b: 1, why: "Cheap = money: economic." },
      { x: "Students take in vitamin D without choosing to", b: 2, why: "Choice: is it fair? Ethical." },
      { x: "Labels should say honestly what is added", b: 2, why: "Honesty: ethical." },
      { x: "More plastic bottles end up as waste", b: 3, why: "Waste: environmental." },
      { x: "Lorries burn fuel to deliver the milk", b: 3, why: "Fuel and pollution: environmental." }
    ] },
    { t: "learn", pic: "🎯", text: "In the test, name the factor AND say why.", more: "\"This is a social effect because some children miss out.\"" },
    { t: "mcq", skill: "d-types", pic: "✍️", q: "Which sentence names the factor AND says why?",
      c: ["This is ethical because students did not choose it.", "This is ethical, and it is a really big problem for us.", "This is a very important effect for everyone.", "This effect is ethical, social and economic."], a: 0,
      why: "It names the factor (ethical) and gives the reason with \"because\".",
      notes: {
        "This is ethical, and it is a really big problem for us.": "It names the factor, but doesn't say why. Add \"because…\"",
        "This is a very important effect for everyone.": "It doesn't name a factor or say why.",
        "This effect is ethical, social and economic.": "Pick the main factor and explain it with \"because…\""
      } },

    { t: "learn", pic: "🔍", text: "Ask: for whom? One effect can be good for one group and bad for another.", more: "Trackers cost money: a drawback for families, but a benefit for the company that sells them." },
    { t: "sort", skill: "d-pros-cons", q: "Trackers in school. For the STUDENT: benefit or drawback?", bins: ["Benefit ✅", "Drawback ❌"], items: [
      { x: "Families must pay for it", b: 1, why: "Paying money is a drawback for the student's family." },
      { x: "The company stores your heart data", b: 1, why: "Someone else keeps private facts about your body. That is a risk for you." },
      { x: "It reminds you to get up and move", b: 0 },
      { x: "You can see your heart rate in PE", b: 0 },
      { x: "Readings are not always exact", b: 1, why: "Wrong numbers could mislead you." },
      { x: "Goals can motivate you", b: 0 },
      { x: "Others might compare your numbers", b: 1, why: "Being compared can make people feel bad." }
    ] },
    { t: "mcq", skill: "d-pros-cons", pic: "🏫", q: "The school buys 200 trackers. Who gets an economic BENEFIT?",
      c: ["The company that sells them", "The school that pays for them", "The families who pay a fee", "The students who wear them"], a: 0,
      why: "The company earns money from the sale. For the school, the cost is a drawback.",
      notes: {
        "The school that pays for them": "Paying is a drawback for the school. The seller earns the money.",
        "The families who pay a fee": "Paying is a drawback for families. The seller earns the money.",
        "The students who wear them": "Students may get a health benefit, but that is social. The money goes to the company."
      } },
    { t: "mcq", skill: "d-pros-cons", pic: "🥛", q: "Fortified milk costs a little more. Who is this a drawback for?",
      c: ["Families who buy the milk", "Students who don't drink milk", "Cows on the dairy farm", "Scientists who study bones"], a: 0,
      why: "The extra cost falls on the people who pay for the milk: families.",
      notes: {
        "Students who don't drink milk": "They don't buy it, so they don't pay more. (They miss out on the vitamin, which is a different drawback.)",
        "Cows on the dairy farm": "Cows don't pay for milk. Families who buy it pay more.",
        "Scientists who study bones": "They don't pay more. Families who buy the milk do."
      } },
    { t: "order", skill: "d-types", q: "Build a D.ii sentence. Put the parts in order.", items: [
      "One ethical drawback is that",
      "the company could store students' heart data.",
      "This is ethical because",
      "students may not have agreed to share it."
    ], why: "Name the factor and the effect, then say why it fits that factor with \"because\"." },

    { t: "learn", pic: "🔬🗣️", text: "Test job D.iii: use science words. Swap the everyday word for the science word.", more: "\"How fast your heart beats\" → heart rate. \"Takes in\" → absorbs." },
    { t: "type", skill: "d-lang", q: "Swap \"take in\" for one science word: Vitamin D helps the body ______ calcium.", ans: { words: ["absorb", "absorbs"] },
      why: "Absorb means take in. \"Vitamin D helps the body absorb calcium.\"", hint: "It starts with a, and it means soak up.",
      notes: { "eat": "We eat food, but the science word for taking calcium into the body is absorb.", "get": "Use the science word: absorb." } },
    { t: "type", skill: "d-lang", q: "Swap the everyday words: \"how fast your heart beats\" is your h____ r___.", ans: { words: ["heart rate"] },
      why: "Heart rate: the number of heartbeats in one minute.", hint: "Two words, starting h and r.",
      notes: { "pulse": "Close! The pulse is what you feel. How fast it beats is your heart rate.", "heartbeat": "Nearly: the science words are heart rate." } },
    { t: "type", skill: "d-lang", q: "Swap the everyday words: \"food with a vitamin put in\" is a f________ food.", ans: { words: ["fortified"] },
      why: "Fortified: a nutrient has been added.", hint: "It means made stronger, like a fort.",
      notes: { "fortify": "Nearly! The food has been fortified." } },
    { t: "type", skill: "d-lang", q: "Swap the everyday words: \"not getting enough of a nutrient\" is a d_________.", ans: { words: ["deficiency"] },
      why: "A deficiency is too little of a nutrient. It can cause a deficiency disease, like rickets.", hint: "It starts with d. Rickets is a ______ disease.",
      notes: { "disease": "A deficiency can cause a disease. The word for too little of a nutrient is deficiency." } },
    { t: "type", skill: "d-lang", q: "Swap the everyday words: \"old gadgets that get thrown away\" are electronic ______.", ans: { words: ["waste", "e-waste"] },
      why: "Electronic waste (e-waste) is the science term for thrown-away gadgets and batteries.", hint: "Another word for rubbish.",
      notes: { "rubbish": "Right idea! The science term is electronic waste." } },
    { t: "mcq", skill: "d-lang", pic: "🗣️", q: "Which sentence uses the best science words?",
      c: ["Vitamin D helps the body absorb calcium.", "Vitamin D sort of helps bones get stuff.", "The sun thing makes your bones all good.", "Vitamins help with all the bone bits a lot."], a: 0,
      why: "It uses the science words \"vitamin D\", \"absorb\" and \"calcium\".",
      notes: {
        "Vitamin D sort of helps bones get stuff.": "\"Sort of\" and \"stuff\" are vague. Name it: absorb calcium.",
        "The sun thing makes your bones all good.": "\"Sun thing\" and \"all good\" are vague. Use vitamin D, absorb, calcium.",
        "Vitamins help with all the bone bits a lot.": "\"Bone bits\" is vague. Say which vitamin and what it does."
      } },
    { t: "write", skill: "d-types", q: "Should schools give students fitness trackers to wear in PE?", keys: ["trackers", "PE"],
      coach: { kind: "peel",
        facts: [
          "A fitness tracker measures heart rate with an optical sensor, and counts steps with a movement sensor.",
          "Benefit (social): students can see their heart rate in PE, and goals and reminders can motivate them to be more active.",
          "Drawback (economic): trackers cost money, for the school or for families. Straps and repairs cost extra.",
          "Drawback (social): students whose families can't afford one could be left out or feel embarrassed.",
          "Drawback (ethical): the company or the school could store students' heart data. Students may not have agreed to share it (privacy).",
          "Drawback: readings are not always exact, for example if the strap is loose.",
          "Drawback (environmental): making trackers uses metals and energy, and old ones become electronic waste.",
          "A good answer decides, gives a benefit and a drawback, names the factor of each with \"because\", then decides again."
        ],
        model: "I think schools should give students fitness trackers in PE, but only if their data is kept private. One social benefit is that students can see their heart rate, and goals can motivate them to be more active. However, there is an ethical drawback, because the company could store students' heart data without them agreeing, and an economic drawback, because trackers cost money. Overall, schools should use trackers, because the health benefit is important, as long as the school pays for them so no one is left out, and the data is kept private."
      },
      parts: [
        { k: "point", label: "Point", hint: "Decide: should schools, or should they not?", start: "I think schools " },
        { k: "evidence", label: "Benefit", hint: "Give a benefit and name its factor.", start: "One social benefit is that " },
        { k: "explain", label: "Drawback", hint: "Give a drawback: privacy or cost. Name its factor and say why.", start: "However, " },
        { k: "link", label: "Decide again", hint: "Say why your side wins.", start: "Overall, schools " }
      ] },
    { t: "check" },
    { t: "learn", pic: "🏁", text: "Social = people. Economic = money. Ethical = right or fair. Environmental = nature.", more: "Next time: a practice test with two sources, just like the real one." }
  ]
},
{
  id: "sci-6",
  subject: "science",
  day: "2026-12-22",
  title: "Practice test: two sources",
  pic: "📄",
  goal: "Answer test-style questions using facts from two sources",
  skills: {
    "h-sensor": "I can explain how a tracker's optical sensor measures heart rate",
    "d-source": "I can take my facts from the sources and say which source",
    "d-how": "I can summarise how science is used to solve a problem",
    "d-types": "I can link an effect to a factor: social, economic, ethical or environmental",
    "d-lang": "I can swap everyday words for the right science words",
    "f-argue": "I can decide on a question and give both sides"
  },
  passages: {
    p1: "<b>Practice Source 1: Fitness trackers and heart health</b><br><i>(written for practice)</i><br><br>" +
      "Your heart rate is the number of times your heart beats in one minute (bpm). During exercise, your muscles need more oxygen, so your heart rate goes up.<br><br>" +
      "A fitness tracker measures heart rate with an optical sensor. A green light shines into the skin of the wrist. Blood absorbs some of the light. With each heartbeat, more blood flows through the wrist, so less light comes back. A light sensor measures these changes, and the tracker counts them.<br><br>" +
      "Some schools give students trackers for PE. Students can see their heart rate and set activity goals. However, trackers cost money, readings can be wrong if the strap is loose, and the company may store students' health data.",
    p2: "<b>Practice Source 2: Fortified foods and strong bones</b><br><i>(written for practice)</i><br><br>" +
      "Calcium is a mineral that makes bones hard. Vitamin D helps the body absorb calcium from food. Without enough vitamin D, children can get rickets: their bones become soft and can bend.<br><br>" +
      "The skin makes vitamin D in sunlight. In the UAE, many people spend most of the day indoors, so low vitamin D is common.<br><br>" +
      "A fortified food has a nutrient added to it. Some milk is fortified with vitamin D. Because many families drink milk, this reaches lots of people at a low cost. However, people who do not drink milk miss out, fortified milk may cost a little more, and very large amounts of vitamin D, for example from taking lots of supplements, can be harmful."
  },
  steps: [
    { t: "learn", pic: "🔁", text: "Quick warm-up: two things from last week, one more time.", more: "How a tracker measures heart rate, and the tricky social or economic one." },
    { t: "mcq", skill: "h-sensor", pic: "⌚", q: "What does a tracker's optical sensor measure?",
      c: ["Light coming back from the skin", "The sound of the heart beating", "How warm the wrist is getting", "Tiny drops of blood from the skin"], a: 0,
      why: "It shines light into the skin and measures how much comes back. Less comes back with each heartbeat.",
      notes: {
        "The sound of the heart beating": "Trackers don't listen. Optical means light: it measures light coming back.",
        "How warm the wrist is getting": "Warmth doesn't show each beat. It measures light coming back.",
        "Tiny drops of blood from the skin": "No needles. It shines light and measures what comes back."
      } },
    { t: "mcq", skill: "d-types", pic: "🧩", q: "\"Some families can't afford one, so their children miss out.\" Which factor?",
      c: ["Social", "Economic", "Ethical", "Environmental"], a: 0,
      why: "Money is the cause, but the effect is on people: children left out. That is social.",
      notes: {
        "Economic": "This is the tricky one! Money is the cause, but the effect is children missing out: social.",
        "Ethical": "You could ask if it's fair, but the effect named is children missing out: social.",
        "Environmental": "Nothing about nature. Children missing out is social."
      } },

    { t: "learn", pic: "📄📄", text: "Today is a practice test in the real test's shape: two short sources, written for practice.", more: "Take every fact from the sources. Say which one: \"Source 1 says…\"" },
    { t: "learn", p: "p1", pic: "1️⃣", text: "Read Practice Source 1 carefully. Then answer from it.", more: "You can open it again above each question." },
    { t: "mcq", skill: "d-source", p: "p1", q: "Source 1: how does a tracker measure heart rate?",
      c: ["It shines a green light into the skin", "It listens for the heart through the strap", "It measures how warm the wrist feels", "It weighs the blood flowing past it"], a: 0,
      why: "Source 1 says a green light shines into the skin, and a light sensor measures the light that comes back.",
      notes: {
        "It listens for the heart through the strap": "Look again: Source 1 says it uses light, not sound.",
        "It measures how warm the wrist feels": "Source 1 doesn't mention warmth. It says a green light shines into the skin.",
        "It weighs the blood flowing past it": "Source 1 says blood absorbs light. Nothing is weighed."
      } },
    { t: "type", skill: "d-source", p: "p1", q: "Source 1 says heart rate goes up during exercise because muscles need more ______.", ans: { words: ["oxygen"] },
      why: "Source 1: \"your muscles need more oxygen, so your heart rate goes up.\"", hint: "Look in the first paragraph.",
      notes: { "blood": "Blood carries it, but Source 1 says muscles need more oxygen.", "energy": "True in real life, but use Source 1's word: oxygen." } },
    { t: "type", skill: "d-lang", p: "p1", q: "Find the science word in Source 1: \"Blood ______ some of the light.\"", ans: { words: ["absorbs", "absorb"] },
      why: "Absorbs means soaks up. It is the science word Source 1 uses.", hint: "Second paragraph. It means soaks up.",
      notes: { "soaks up": "That's the meaning! Source 1 uses the science word: absorbs.", "reflects": "Reflecting would send light back. Source 1 says blood absorbs it." } },
    { t: "mcq", skill: "d-source", p: "p1", pic: "🔎", q: "Which sentence uses Source 1 best?",
      c: ["Source 1 says readings can be wrong if the strap is loose.", "I think trackers are probably wrong quite a lot of the time.", "Trackers are always wrong because they are cheap gadgets.", "Everyone knows that trackers never really work properly."], a: 0,
      why: "It names the source and gives a fact that is really in it.",
      notes: {
        "I think trackers are probably wrong quite a lot of the time.": "\"I think\" is a guess. Use the source: \"Source 1 says…\"",
        "Trackers are always wrong because they are cheap gadgets.": "Source 1 doesn't say this. It says readings can be wrong if the strap is loose.",
        "Everyone knows that trackers never really work properly.": "\"Everyone knows\" is vague and not in the source. Say \"Source 1 says…\""
      } },
    { t: "mcq", skill: "d-source", p: "p1", pic: "🚫", q: "Which fact is NOT in Source 1?",
      c: ["Trackers also count steps", "Students can set activity goals", "The company may store data", "Trackers cost money"], a: 0,
      why: "It's true in real life, but Source 1 doesn't say it. In the test, use the facts the sources give you.",
      notes: {
        "Students can set activity goals": "That one is in Source 1: \"Students can see their heart rate and set activity goals.\"",
        "The company may store data": "That one is in Source 1, at the very end.",
        "Trackers cost money": "That one is in Source 1: \"However, trackers cost money…\""
      } },
    { t: "order", skill: "d-how", p: "p1", q: "D.i: summarise how science solves the problem, using Source 1. Put it in order.", items: [
      "Fitness trackers help students check their heart rate in PE.",
      "Source 1 says a green light shines into the skin, and a light sensor measures the light that comes back.",
      "This means students can see how hard their heart is working.",
      "So they can check they are exercising hard enough to raise their heart rate."
    ], why: "Point → How (the science from the source) → This means… → So…" },
    { t: "sort", skill: "d-types", q: "Trackers in school: which factor?", bins: ["Social 👥", "Economic 💰", "Ethical ⚖️", "Environmental 🌍"], items: [
      { x: "Trackers cost money to buy", b: 1, why: "Cost: economic." },
      { x: "Broken straps must be paid for", b: 1, why: "Paying: economic." },
      { x: "The company may store students' health data", b: 2, why: "Privacy: is it right? Ethical." },
      { x: "Students did not choose to share their data", b: 2, why: "Choice: ethical." },
      { x: "Students can see their heart rate in PE", b: 0, why: "People's health: social." },
      { x: "Students without one could be left out", b: 0, why: "People left out: social." },
      { x: "Old trackers become electronic waste", b: 3, why: "Waste: environmental." },
      { x: "Making trackers uses metals and energy", b: 3, why: "Materials and energy: environmental." }
    ] },
    { t: "write", skill: "d-how", p: "p1", q: "Using Source 1, summarise how a fitness tracker uses science to measure heart rate.", keys: ["Source 1", "heart rate"],
      coach: { kind: "pe",
        facts: [
          "Source 1: heart rate is the number of times the heart beats in one minute (bpm).",
          "Source 1: a fitness tracker measures heart rate with an optical sensor.",
          "Source 1: a green light shines into the skin of the wrist, and blood absorbs some of the light.",
          "Source 1: with each heartbeat, more blood flows through the wrist, so less light comes back.",
          "Source 1: a light sensor measures these changes, and the tracker counts them.",
          "A good answer names the source (\"Source 1 says…\") and uses science words: optical sensor, absorbs, heart rate."
        ],
        model: "A fitness tracker measures heart rate using light. Source 1 says an optical sensor shines a green light into the skin and blood absorbs some of it; with each heartbeat more blood flows through, so less light comes back, and a light sensor measures these changes so the tracker can count the beats per minute."
      },
      parts: [
        { k: "point", label: "Point", hint: "In one sentence: what does the tracker use to measure heart rate?", start: "A fitness tracker measures heart rate " },
        { k: "evidence", label: "How it works", hint: "Give the science from Source 1: light, blood, light sensor.", start: "Source 1 says " }
      ] },

    { t: "learn", p: "p2", pic: "2️⃣", text: "Now read Practice Source 2 carefully.", more: "This one is about fortified foods and bones." },
    { t: "mcq", skill: "d-source", p: "p2", q: "Source 2: what does \"fortified\" mean?",
      c: ["A nutrient has been added to it", "It has been kept in a fridge", "It comes straight from a farm", "It has no added sugar at all in it"], a: 0,
      why: "Source 2: \"A fortified food has a nutrient added to it.\"",
      notes: {
        "It has been kept in a fridge": "Source 2 says fortified means a nutrient has been added.",
        "It comes straight from a farm": "Fortified means something was added, so it isn't just as it came.",
        "It has no added sugar at all in it": "Fortified is about adding a nutrient, not about sugar."
      } },
    { t: "type", skill: "d-source", p: "p2", q: "Source 2: children without enough vitamin D can get which disease?", ans: { words: ["rickets"] },
      why: "Source 2: \"children can get rickets: their bones become soft and can bend.\"", hint: "First paragraph. It starts with r.",
      notes: { "osteoporosis": "That is weak bones in older people. Source 2 names rickets." } },
    { t: "type", skill: "d-lang", p: "p2", q: "Find the science word in Source 2: \"Calcium is a ______ that makes bones hard.\"", ans: { words: ["mineral"] },
      why: "Calcium is a mineral. Using the right word shows the teacher you know your science.", hint: "First line of Source 2.",
      notes: { "vitamin": "Vitamin D is a vitamin. Calcium is a mineral.", "nutrient": "True, it is a nutrient! But Source 2 uses the word mineral." } },
    { t: "mcq", skill: "d-source", p: "p2", pic: "🏙️", q: "Source 2: why is low vitamin D common in the UAE?",
      c: ["Many spend most of the day indoors", "The UAE gets very little sunshine", "People there drink too much milk", "The sun in the UAE is much too weak"], a: 0,
      why: "Source 2: \"many people spend most of the day indoors, so low vitamin D is common.\"",
      notes: {
        "The UAE gets very little sunshine": "The UAE is very sunny! Source 2 says people spend most of the day indoors.",
        "People there drink too much milk": "Source 2 doesn't say that. Milk can even carry vitamin D.",
        "The sun in the UAE is much too weak": "The sun is strong. Source 2 says the problem is people being indoors."
      } },
    { t: "order", skill: "d-how", p: "p2", q: "D.i: summarise how fortified milk solves a problem, using Source 2. Put it in order.", items: [
      "Fortified milk helps solve the problem of low vitamin D in the UAE.",
      "Source 2 says vitamin D is added to milk, and vitamin D helps the body absorb calcium.",
      "This means many families get vitamin D without changing what they eat.",
      "So fewer children may get rickets."
    ], why: "Point → How (the science from Source 2) → This means… → So…" },
    { t: "sort", skill: "d-source", p: "p2", q: "Using Source 2: fortified milk, benefit or drawback?", bins: ["Benefit ✅", "Drawback ❌"], items: [
      { x: "Reaches lots of people at a low cost", b: 0 },
      { x: "Helps the body absorb calcium for hard bones", b: 0 },
      { x: "May help prevent rickets", b: 0 },
      { x: "People who don't drink milk miss out", b: 1, why: "Source 2: \"people who do not drink milk miss out.\"" },
      { x: "Fortified milk may cost a little more", b: 1, why: "Paying more is a drawback for families." },
      { x: "Too much vitamin D from lots of supplements can harm", b: 1, why: "Source 2: very large amounts can be harmful." }
    ] },
    { t: "mcq", skill: "d-types", pic: "💰", q: "\"Fortified milk may cost a little more.\" For whom, and which factor?",
      c: ["Families who buy it: economic", "Families who buy it: social", "The dairy farmers: environmental", "Students who skip it: ethical"], a: 0,
      why: "Families pay the extra, and the main point is money: economic.",
      notes: {
        "Families who buy it: social": "Right people, but the main point is money: economic.",
        "The dairy farmers: environmental": "Nothing about nature here, and farmers don't pay more. It's families: economic.",
        "Students who skip it: ethical": "Students who don't drink it don't pay. Families who buy it pay: economic."
      } },
    { t: "type", skill: "d-types", q: "\"Students take in vitamin D from the milk without choosing to.\" Type the factor.", ans: { words: ["ethical"] },
      why: "It asks if it is fair to decide for people: choice is ethical.", hint: "Right or fair?",
      notes: { "social": "It's about people, but the real question is choice: is it fair? That is ethical.", "economic": "No money here. Choice is ethical." } },

    { t: "learn", pic: "📰", text: "Last question: should the school canteen sell fortified milk? A short paragraph for the newsletter.", more: "Decide, give a benefit, give a drawback with \"However\", then decide again." },
    { t: "order", skill: "f-argue", q: "Put the newsletter paragraph plan in order.", items: [
      "Decide: should the canteen sell it?",
      "Give a benefit, with a fact from Source 2",
      "Give a drawback: \"However, …\"",
      "Decide again: \"Overall, …\" and why"
    ], why: "Decide → benefit → However, drawback → Overall, decide again with a reason." },
    { t: "mcq", skill: "f-argue", pic: "🏁", q: "Which ending is best for the newsletter?",
      c: ["Overall, the canteen should sell it, as it helps bones.", "Overall, there are lots of good points and some bad points.", "Overall, I really enjoyed writing about milk today.", "Overall, milk is a drink that lots of people like."], a: 0,
      why: "It decides (should sell it) and gives a science reason (it helps bones).",
      notes: {
        "Overall, there are lots of good points and some bad points.": "That doesn't decide. Say should or should not, and why.",
        "Overall, I really enjoyed writing about milk today.": "That's about you, not the question. Decide and give a reason.",
        "Overall, milk is a drink that lots of people like.": "That doesn't answer \"should\". Decide and give a reason."
      } },
    { t: "write", skill: "f-argue", p: "p2", q: "Should the school canteen sell milk fortified with vitamin D? Write a short paragraph for the school newsletter. Use Source 2.", keys: ["canteen", "fortified"],
      coach: { kind: "peel",
        facts: [
          "Source 2: calcium makes bones hard. Vitamin D helps the body absorb calcium from food.",
          "Source 2: without enough vitamin D, children can get rickets: soft bones that can bend.",
          "Source 2: in the UAE, many people spend most of the day indoors, so low vitamin D is common.",
          "Source 2: a fortified food has a nutrient added. Some milk is fortified with vitamin D.",
          "Source 2, benefit: many families drink milk, so it reaches lots of people at a low cost (economic).",
          "Source 2, drawback: people who do not drink milk miss out (social).",
          "Source 2, drawback: fortified milk may cost a little more (economic, for families).",
          "Source 2, drawback: very large amounts of vitamin D, for example from lots of supplements, can be harmful.",
          "Ethical point: students take in the added vitamin D without choosing to.",
          "It is for the school newsletter, so it speaks to students and parents.",
          "A good answer decides, uses facts from Source 2 (\"Source 2 says…\"), gives a benefit and a drawback, names factors, and decides again with a reason."
        ],
        model: "I think the school canteen should sell milk fortified with vitamin D. Source 2 says low vitamin D is common in the UAE because many people spend most of the day indoors, and vitamin D helps the body absorb calcium, which makes bones hard. This means fortified milk is a cheap way to help many students get vitamin D and avoid rickets. However, students who do not drink milk would miss out, which is a social drawback, and the milk may cost families a little more. Overall, the canteen should sell fortified milk, because the health benefit for many students is bigger than these drawbacks, as long as plain milk and other calcium foods are still on offer."
      },
      parts: [
        { k: "point", label: "Point", hint: "Decide: should it, or should it not, sell fortified milk?", start: "I think the school canteen " },
        { k: "evidence", label: "Evidence", hint: "Give facts from Source 2: low vitamin D in the UAE, what vitamin D does.", start: "Source 2 says " },
        { k: "explain", label: "Explain", hint: "Say what this means for students. Then give a drawback: However, …", start: "This means " },
        { k: "link", label: "Link", hint: "Decide again, and say why your side wins.", start: "Overall, the canteen " }
      ] },
    { t: "check" },
    { t: "learn", pic: "🏁", text: "That's the real test's shape: read, take facts, name the source, name the factor, decide.", more: "You can do this. Keep saying \"Source 1 says…\"" }
  ]
}
];
