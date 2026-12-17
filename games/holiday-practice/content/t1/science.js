/* Holiday Practice, week 1 test: science. Friday 18 December 2026.
   Tests what sci-1, sci-2, sci-3 (14 to 16 Dec) and sci-4 (17 Dec) taught, in the style of the
   Criterion D test (Reflecting on the impacts of science) on Monday 4 January.
   Weighted towards this week's gaps: the optical heart-rate sensor, social vs economic,
   the order of a D.i answer, the vitamin D chain and almonds as a calcium food.
   Format: see CONTENT.md, section "Tests". */
export default [
{
  id: "sci-t1",
  subject: "science",
  day: "2026-12-18",
  test: true,
  title: "Week 1 test: trackers, bones and fortified foods",
  pic: "📝",
  goal: "Show what you know about trackers, bones and fortified foods",
  skills: {
    "d-how": "I can summarise how science is used to solve a problem",
    "d-pros-cons": "I can sort good effects (benefits) from bad effects (drawbacks)",
    "d-types": "I can link an effect to a factor: social, economic, ethical or environmental",
    "b-calcium": "I can say what calcium does and which foods have it",
    "b-lack": "I can explain what happens to bones without enough vitamin D",
    "f-problem": "I can summarise the problem fortified foods solve, and how",
    "h-sensor": "I can explain how a tracker's optical sensor measures heart rate"
  },
  steps: [
    { t: "learn", pic: "📝", text: "This is a test. One go at each question. No hints, and no marks until the end.",
      more: "Take your time and read each question twice. At the end, you fix the ones you missed." },

    /* ---------- Part 1: fitness trackers (Monday) ---------- */
    { t: "learn", pic: "⌚", text: "Part 1: Fitness trackers." },
    { t: "sort", skill: "d-types", q: "Social or economic?", bins: ["Social 👥", "Economic 💰"], items: [
      { x: "A running club uses trackers to race as a team", b: 0, why: "It is about people doing things together: social." },
      { x: "Grandparents and grandchildren compare their steps", b: 0, why: "Family members getting on together: social." },
      { x: "Pupils without a tracker feel left out", b: 0, why: "A group of people left out: social. There is no money in this sentence." },
      { x: "A shop earns money selling trackers", b: 1, why: "Money and business: economic." },
      { x: "Some tracker apps charge a monthly fee", b: 1, why: "Paying a fee is money: economic." },
      { x: "Fixing a broken screen costs money", b: 1, why: "Cost is money: economic." }
    ] },
    { t: "mcq", skill: "d-types", pic: "🔒", q: "\"Should a tracker company sell your sleep data to advertisers?\" Which factor is this?",
      c: ["Ethical", "Economic", "Social", "Environmental"], a: 0,
      why: "It asks if something is right and fair: selling private data. That is ethical.",
      notes: {
        "Economic": "Selling does involve money, but the real question is whether it is right to share private data. That is ethical.",
        "Social": "It is about people, but the question is whether it is right or fair. That is ethical.",
        "Environmental": "Environmental is about nature, materials and waste. Privacy is ethical."
      } },
    { t: "sort", skill: "d-pros-cons", q: "Fitness trackers: benefit or drawback?", bins: ["Benefit ✅", "Drawback ❌"], items: [
      { x: "Shows your heart rate while you exercise", b: 0, why: "Seeing your heart rate is a good effect: a benefit." },
      { x: "Sets you a daily step goal", b: 0, why: "Goals can motivate you to move: a benefit." },
      { x: "Buzzes to remind you to stand up", b: 0, why: "Reminders help you sit less: a benefit." },
      { x: "A loose strap can give a wrong heart rate", b: 1, why: "A wrong reading is a bad effect: a drawback." },
      { x: "Your running routes are stored online", b: 1, why: "Someone else keeps private facts about you. That is a risk: a drawback." },
      { x: "The screen or strap can break", b: 1, why: "Breaking costs time and money: a drawback." }
    ] },
    { t: "order", skill: "d-how", q: "Put this short answer in order: Point → How → This means → So.", items: [
      "Fitness trackers can help people sit less.",
      "A movement sensor notices when you have not moved for a while.",
      "This means the tracker can buzz to remind you to get up.",
      "So people may move more during the day."
    ], why: "Point (what it does) → How (the science: the movement sensor) → \"This means…\" → \"So…\"" },

    /* ---------- Part 2: bones (Tuesday) ---------- */
    { t: "learn", pic: "🦴", text: "Part 2: Calcium, vitamin D and bones." },
    { t: "sort", skill: "b-calcium", q: "Rich in calcium, or little calcium?", bins: ["Rich in calcium 🥛", "Little calcium"], items: [
      { x: "Almonds", b: 0, why: "Almonds are nuts with lots of calcium." },
      { x: "Plain yoghurt", b: 0, why: "Yoghurt is made from milk, so it is rich in calcium." },
      { x: "Tofu", b: 0, why: "Tofu is made from soya beans and is a good source of calcium." },
      { x: "A glass of milk", b: 0, why: "Milk is one of the best-known calcium foods." },
      { x: "A banana", b: 1, why: "Bananas are healthy, but they have very little calcium." },
      { x: "Cucumber", b: 1, why: "Cucumber is mostly water, with very little calcium." },
      { x: "Plain pasta", b: 1, why: "Pasta gives energy, but very little calcium." }
    ] },
    { t: "mcq", skill: "b-calcium", pic: "🥜", q: "Lina does not eat any dairy. Which snack gives her calcium?",
      c: ["A handful of almonds", "A small bag of crisps", "A crunchy green apple", "A bowl of white rice"], a: 0,
      why: "Almonds are rich in calcium, so they are a good choice for someone who eats no dairy.",
      notes: {
        "A small bag of crisps": "Crisps have very little calcium. Almonds have lots.",
        "A crunchy green apple": "Apples are healthy, but they have very little calcium. Almonds have lots.",
        "A bowl of white rice": "Rice gives energy, but very little calcium. Almonds have lots."
      } },
    { t: "order", skill: "b-lack", q: "Ravi spends nearly all day indoors. Put what happens in order.", items: [
      "Little sunlight reaches Ravi's skin",
      "Ravi's skin makes less vitamin D",
      "Less calcium is taken in from food",
      "Ravi's bones become softer",
      "The bones bend or break more easily"
    ], why: "No sunlight on skin → less vitamin D → less calcium taken in → softer bones → bones bend or break." },
    { t: "mcq", skill: "b-lack", pic: "🔗", q: "Bones become softer. What happened just BEFORE this in the chain?",
      c: ["Less calcium was taken in", "The bones bent or broke", "More calcium was taken in", "More vitamin D was made"], a: 0,
      why: "Vitamin D drops → less calcium is taken in → THEN bones become softer.",
      notes: {
        "The bones bent or broke": "That comes AFTER the bones go soft. It is the last link.",
        "More calcium was taken in": "More calcium would make bones harder. LESS calcium was taken in.",
        "More vitamin D was made": "More vitamin D would help. The chain starts with LESS vitamin D."
      } },
    { t: "type", skill: "b-lack", q: "Low vitamin D means the gut takes in less ________ from food.", ans: { words: ["calcium"] },
      why: "Vitamin D helps the gut take in calcium. Less vitamin D means less calcium gets in.",
      hint: "The mineral that makes bones hard.",
      notes: { "vitamin d": "Vitamin D is the cause. It helps the gut take in calcium.", "iron": "Iron is for blood. The bone mineral is calcium.", "food": "Which part of the food? The mineral that makes bones hard: calcium." } },

    /* ---------- Part 3: fortified foods (Wednesday) ---------- */
    { t: "learn", pic: "🥛", text: "Part 3: Fortified foods." },
    { t: "mcq", skill: "f-problem", pic: "🔎", q: "What is a fortified food?",
      c: ["A food with a nutrient added", "A food grown with no chemicals", "A food with its fat taken out", "A food kept fresh in a freezer"], a: 0,
      why: "Fortified means a nutrient has been added, like vitamin D in milk or iodine in salt.",
      notes: {
        "A food grown with no chemicals": "That is organic food. Fortified means a nutrient is added.",
        "A food with its fat taken out": "That is low-fat food. Fortified means a nutrient is added.",
        "A food kept fresh in a freezer": "That is frozen food. Fortified means a nutrient is added."
      } },
    { t: "type", skill: "f-problem", q: "Iodine is added to salt. This helps prevent g______, a swelling in the neck.", ans: { words: ["goitre", "goiter"] },
      why: "Iodised salt helps prevent goitre, a swelling in the neck.",
      hint: "It starts with g. It is a swelling in the neck.",
      notes: { "rickets": "Rickets is soft bones, from too little vitamin D. Too little iodine can cause goitre.", "iodine": "Iodine is the nutrient added. The swelling it helps prevent is goitre." } },
    { t: "sort", skill: "d-types", q: "Fortified foods: which factor is it?", bins: ["Social 👥", "Economic 💰", "Ethical ⚖️"], items: [
      { x: "Every family that uses salt gets the iodine", b: 0, why: "It reaches all groups of people: social." },
      { x: "People who never eat bread miss out on the added iron", b: 0, why: "One group of people is left out: social." },
      { x: "Adding iodine costs very little per bag of salt", b: 1, why: "Cost is money: economic." },
      { x: "Fewer people falling ill can save money on health care", b: 1, why: "Saving money: economic." },
      { x: "People get the added nutrient without being asked", b: 2, why: "Is it fair to decide for people? That is ethical." },
      { x: "A sugary cereal says \"added vitamins\" to look healthy", b: 2, why: "Misleading buyers is not fair: ethical." }
    ] },
    { t: "mcq", skill: "d-types", pic: "🏘️", q: "\"Fortified flour reaches people in towns and villages alike.\" Which factor is this?",
      c: ["Social", "Economic", "Ethical", "Environmental"], a: 0,
      why: "It is about reaching all groups of people: social.",
      notes: {
        "Economic": "Economic is about money. This sentence is about which people it reaches: social.",
        "Ethical": "Ethical asks if it is right or fair. This is about reaching groups of people: social.",
        "Environmental": "Environmental is about nature and waste. This is about people: social."
      } },
    { t: "mcq", skill: "d-pros-cons", pic: "🍞", q: "Iron is added to flour. Which of these is a DRAWBACK?",
      c: ["People who eat no flour miss out", "Lots of people get iron cheaply", "People don't change what they eat", "Fewer people are short of iron"], a: 0,
      why: "The iron is in the flour, so people who don't eat flour don't get it. That is a bad effect.",
      notes: {
        "Lots of people get iron cheaply": "That is a good effect: a benefit.",
        "People don't change what they eat": "That makes it easy, so it is a benefit.",
        "Fewer people are short of iron": "That is the goal of fortifying: a benefit."
      } },

    /* ---------- Part 4: heart rate and the tracker (Thursday) ---------- */
    { t: "learn", pic: "❤️", text: "Part 4: How a tracker measures heart rate." },
    { t: "mcq", skill: "h-sensor", pic: "🟢", q: "A tracker's light sensor measures one thing. What?",
      c: ["The light that comes back", "How warm your skin is", "How loud each heartbeat is", "How fast your arm moves"], a: 0,
      why: "An optical sensor shines light into the skin. The light sensor measures how much light comes back out.",
      notes: {
        "How warm your skin is": "Warmth doesn't show each beat. The sensor measures the light that comes back.",
        "How loud each heartbeat is": "It doesn't listen. It measures the light that comes back from the skin.",
        "How fast your arm moves": "That is the movement sensor, for steps. The heart sensor measures light."
      } },
    { t: "type", skill: "h-sensor", q: "Light shines into the skin. Blood a______ (soaks up) some of the light.", ans: { words: ["absorbs", "absorb"] },
      why: "Blood absorbs some of the light, so not all of it comes back to the sensor.",
      hint: "It starts with a. A sponge does this to water.",
      notes: { "reflects": "It's the other way: blood soaks up (absorbs) light.", "blocks": "Close in meaning, but the science word is absorbs." } },
    { t: "mcq", skill: "h-sensor", pic: "📉", q: "The sensor sees lots of light come back, then less. What happened in between?",
      c: ["The heart beat and pushed blood", "The strap was pulled much tighter", "The green light changed to red", "The person stopped moving at all"], a: 0,
      why: "Each heartbeat pushes more blood through the wrist. More blood absorbs more light, so less comes back.",
      notes: {
        "The strap was pulled much tighter": "The strap doesn't change with each beat. More blood from a heartbeat absorbs more light.",
        "The green light changed to red": "The colour stays the same. The amount of light coming back changes with each beat.",
        "The person stopped moving at all": "Stopping doesn't make less light come back. A heartbeat brings more blood, which absorbs more light."
      } },
    { t: "type", skill: "d-how", q: "In a D.i answer, the third sentence begins \"This ______…\"", ans: { words: ["means"] },
      why: "Point → How it works → \"This means…\" → \"So…\". \"This means\" comes third.",
      hint: "It is the same word every time: This m____.",
      notes: { "so": "\"So…\" comes last. The third sentence starts \"This means…\"", "shows": "Close, but the order you learned is: This means… then So…" } },

    /* ---------- Writing ---------- */
    { t: "learn", pic: "✍️", text: "Last question: a short written answer." },
    { t: "write", skill: "d-how", q: "Summarise how science is used in fortified foods to solve a health problem. Use one example.", keys: ["fortified"],
      coach: { kind: "peel",
        facts: [
          "A fortified food has a nutrient added that it did not have, or had little of.",
          "The problem: many people don't get enough of a nutrient from their normal food. Too little can cause a deficiency disease.",
          "Example 1: vitamin D is added to some milk. Vitamin D helps the body take in calcium, which makes bones hard.",
          "Too little vitamin D in children can cause rickets: soft bones that can bend.",
          "Example 2: iodine is added to salt (iodised salt). This helps prevent goitre, a swelling in the neck.",
          "Iron and folic acid are added to flour and some breakfast cereals.",
          "The nutrient is added to a food almost everyone eats, so it reaches lots of people cheaply, without them changing what they eat.",
          "A good D.i summary goes: Point → how the science works → This means… → So…"
        ],
        model: "Fortified milk helps solve the problem of low vitamin D. Scientists add vitamin D to milk, and vitamin D helps the body take in calcium, which makes bones hard. This means people get vitamin D from a food they already drink, without changing what they eat. So fewer children may get rickets, and more people have strong bones."
      },
      parts: [
        { k: "point", label: "Point", hint: "Name the fortified food and the problem it helps solve." },
        { k: "evidence", label: "How it works", hint: "Give the science: what is added, and what it does in the body.", start: "Scientists add " },
        { k: "explain", label: "This means", hint: "What can people now get, without changing what they eat?", start: "This means " },
        { k: "link", label: "So", hint: "Finish: so how does this help people's health?", start: "So " }
      ] },
    { t: "check" },
    { t: "learn", pic: "🏁", text: "Test done. Well done for sticking with it.", more: "Next: the four factors and who each effect is for." }
  ]
}
];
