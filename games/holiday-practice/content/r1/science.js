/* Holiday Practice, round 1: science. Three activities for 14 to 16 December 2026.
   Builds up to the Criterion D test (Reflecting on the impacts of science) on Monday 4 January.
   Format: see CONTENT.md. */
export default [
{
  id: "sci-1",
  subject: "science",
  day: "2026-12-14",
  title: "What the test marks",
  pic: "🔬",
  goal: "Know the three jobs the science test marks",
  skills: {
    "d-jobs": "I can name the three jobs the test marks",
    "d-how": "I can explain how science is used to solve a problem",
    "d-pros-cons": "I can sort good effects (benefits) from bad effects (drawbacks)",
    "d-types": "I can link an effect to a factor: social, economic, ethical or environmental",
    "d-source": "I can take my facts from the sources and say which source"
  },
  steps: [
    { t: "learn", pic: "📝", text: "On Monday 4 January you have a science test. It checks how science helps solve real problems.", more: "It marks three jobs. Today you meet all three." },
    { t: "learn", pic: "⌚", text: "Our example: a fitness tracker. It is a band you wear on your wrist.", more: "It counts your steps, checks your heart rate and tracks your sleep." },
    { t: "learn", pic: "1️⃣🔬", text: "Job 1: say HOW science is used to solve the problem.", more: "A movement sensor counts your steps. Light shone into your skin measures your heart rate." },
    { t: "mcq", skill: "d-how", pic: "👣", q: "How does a fitness tracker count your steps?",
      c: ["A movement sensor feels each step", "A tiny camera films your feet", "A microphone hears each footstep", "A satellite counts them from space"], a: 0,
      why: "Inside the band is a movement sensor (an accelerometer). Each step makes a little jolt, and the sensor counts them.",
      notes: {
        "A tiny camera films your feet": "Trackers have no camera pointing at your feet. A movement sensor feels each step.",
        "A microphone hears each footstep": "It doesn't listen. It feels the movement of each step with a sensor.",
        "A satellite counts them from space": "Satellites can't see single steps. The sensor in the band feels them."
      } },
    { t: "mcq", skill: "d-how", pic: "❤️", q: "How does a fitness tracker measure your heart rate?",
      c: ["It shines light into your skin", "It listens to your heart beating", "It takes a tiny drop of blood", "It weighs the blood in your wrist"], a: 0,
      why: "A light shines into your skin. A sensor sees how much light comes back. That changes each time your heart pumps blood.",
      notes: {
        "It listens to your heart beating": "A doctor's stethoscope listens. The tracker uses light instead.",
        "It takes a tiny drop of blood": "No needles. It uses light shone into the skin.",
        "It weighs the blood in your wrist": "It can't weigh blood. Light shone into the skin shows each heartbeat."
      } },
    { t: "learn", pic: "2️⃣⚖️", text: "Job 2: give the good AND the bad effects.", more: "A good effect is a benefit. A bad effect is a drawback." },
    { t: "sort", skill: "d-pros-cons", q: "Fitness trackers: benefit or drawback?", bins: ["Benefit ✅", "Drawback ❌"], items: [
      { x: "Reminds you to get up and move", b: 0 },
      { x: "Goals can motivate you to be active", b: 0 },
      { x: "Shows you how well you slept", b: 0 },
      { x: "It costs money to buy", b: 1, why: "Spending money is a bad effect for the buyer." },
      { x: "The battery needs charging", b: 1, why: "Having to charge it is a nuisance, so it is a drawback." },
      { x: "The step count is not always exact", b: 1, why: "It can miss steps or count arm waves as steps. That is a drawback." },
      { x: "The company stores your health data", b: 1, why: "Someone else keeps private facts about your body. That is a risk." },
      { x: "Some people worry too much about their numbers", b: 1, why: "Worrying is bad for you, so it is a drawback." }
    ] },
    { t: "type", skill: "d-pros-cons", q: "A good effect is called a b_______.", ans: { words: ["benefit"] },
      why: "A benefit is a good effect. A drawback is a bad effect.", hint: "It starts with b.",
      notes: { "drawback": "A drawback is a bad effect. The good one is a benefit.", "bad": "Look for the word for a GOOD effect. It starts with b: benefit." } },
    { t: "learn", pic: "🏷️", text: "The test asks you to link each effect to a factor. Social: people and how they get on.", more: "Economic: money. Costs and savings." },
    { t: "learn", pic: "⚖️🌍", text: "Ethical: is it right or fair? Environmental: nature, materials and waste.", more: "There are four factors. Naming one shows the teacher you thought it through." },
    { t: "sort", skill: "d-types", q: "Social or economic?", bins: ["Social 👥", "Economic 💰"], items: [
      { x: "Families do step challenges together", b: 0, why: "It is about people getting on together: social." },
      { x: "Friends cheer each other on to move", b: 0, why: "Friends and people together: social." },
      { x: "Some families can't afford one, so their children miss out", b: 0, why: "Some groups of people get left out: social." },
      { x: "A tracker costs money to buy", b: 1, why: "Money: economic." },
      { x: "A new strap costs extra", b: 1, why: "Money again: economic." },
      { x: "Companies make money selling them", b: 1, why: "Money and business: economic." }
    ] },
    { t: "sort", skill: "d-types", q: "Ethical or environmental?", bins: ["Ethical ⚖️", "Environmental 🌍"], items: [
      { x: "Who should be allowed to see your heart data?", b: 0, why: "Is it right? Privacy questions are ethical." },
      { x: "Should a company share your sleep data?", b: 0, why: "Right or wrong, and privacy: ethical." },
      { x: "Making trackers uses metals and energy", b: 1, why: "Materials and energy come from nature: environmental." },
      { x: "Old trackers end up as electronic waste", b: 1, why: "Waste harms nature: environmental." },
      { x: "Old batteries must be thrown away safely", b: 1, why: "Batteries can pollute nature: environmental." }
    ] },
    { t: "mcq", skill: "d-types", pic: "🔒", q: "\"The company keeps your heart data. Who can see it?\" Which type of effect is this?",
      c: ["Ethical", "Economic", "Environmental", "Social"], a: 0,
      why: "It asks if something is right and fair: who should see private data. That is ethical.",
      notes: {
        "Economic": "Economic is about money. This is about privacy, which is ethical.",
        "Environmental": "Environmental is about nature and waste. Privacy is ethical.",
        "Social": "It is about people, but the real question is whether it is right to share private data. That is ethical."
      } },
    { t: "learn", pic: "3️⃣🗣️", text: "Job 3: write clearly, with the right science words.", more: "Say \"sensor\" and \"heart rate\", not \"the thing on the watch\"." },
    { t: "mcq", skill: "d-jobs", pic: "🗣️", q: "Which sentence does Job 3 best?",
      c: ["A sensor in the tracker counts steps", "The thing on it kind of knows you walked", "It does some stuff that counts walking", "The watch thingy just knows your steps"], a: 0,
      why: "It is clear and uses the science word \"sensor\".",
      notes: {
        "The thing on it kind of knows you walked": "\"The thing\" is vague. Name it: a sensor.",
        "It does some stuff that counts walking": "\"Some stuff\" is not a science word. Say what does it: a sensor.",
        "The watch thingy just knows your steps": "\"Thingy\" is not clear. Use the science word: sensor."
      } },
    { t: "learn", pic: "📄📄", text: "In the test you get two sources. Take your facts from them.", more: "Say which source a fact is from: \"Source 2 says that…\"" },
    { t: "mcq", skill: "d-source", pic: "📄", q: "In the test, where should your facts come from?",
      c: ["The two sources you are given", "Things a friend told you once", "Whatever sounds about right", "Adverts you have seen online"], a: 0,
      why: "The sources give you all the facts you need. Use them, and say which source.",
      notes: {
        "Things a friend told you once": "A friend might be wrong. Take your facts from the two sources.",
        "Whatever sounds about right": "Guesses lose marks. The sources give you the facts.",
        "Adverts you have seen online": "Adverts try to sell things. Take your facts from the sources."
      } },
    { t: "mcq", skill: "d-source", pic: "🔎", q: "Which sentence shows where its fact came from?",
      c: ["Source 1 says a sensor counts the steps.", "I think trackers count steps with a sensor.", "Trackers count steps with a clever sensor.", "Everyone knows trackers count steps somehow."], a: 0,
      why: "\"Source 1 says\" shows the teacher exactly where the fact came from.",
      notes: {
        "I think trackers count steps with a sensor.": "\"I think\" sounds like a guess. Say which source: \"Source 1 says…\"",
        "Trackers count steps with a clever sensor.": "True, but it doesn't say where the fact came from. Add \"Source 1 says…\"",
        "Everyone knows trackers count steps somehow.": "\"Everyone knows\" is vague. Use the source: \"Source 1 says…\""
      } },
    { t: "type", skill: "d-source", q: "Finish the sentence starter: \"______ 2 says that…\"", ans: { words: ["source"] },
      why: "\"Source 2 says that…\" tells the teacher where your fact came from.", hint: "The test gives you two of these to read.",
      notes: { "text": "Close! The test calls them sources: \"Source 2 says that…\"", "article": "The test calls each one a source: \"Source 2 says that…\"" } },
    { t: "mcq", skill: "d-jobs", pic: "❓", q: "\"One drawback is that trackers cost money.\" Which job is this sentence doing?",
      c: ["Job 2: good and bad effects", "Job 1: how science solves it", "Job 3: clear science words"], a: 0,
      why: "A drawback is a bad effect, so this is Job 2.",
      notes: {
        "Job 1: how science solves it": "Job 1 explains how it works, like the sensor. This one gives a bad effect.",
        "Job 3: clear science words": "It is clear, but its main job is giving a drawback: Job 2."
      } },
    { t: "order", skill: "d-how", q: "Put this short answer in order.", items: [
      "Fitness trackers help people stay active.",
      "A sensor counts their steps and shows the total.",
      "This means people can see if they reach their goal.",
      "So trackers can motivate people to move more."
    ], why: "Point first, then the fact, then what it means, then link back to the question." },
    { t: "write", skill: "d-how", q: "How does a fitness tracker help people stay healthy?",
      coach: { kind: "pe",
        facts: [
          "A fitness tracker is a band worn on the wrist.",
          "A movement sensor (an accelerometer) counts steps.",
          "It shines light into the skin to measure heart rate.",
          "It can track sleep, set goals and send reminders to move.",
          "Seeing your steps and reaching goals can motivate people to be more active.",
          "Being more active helps keep the heart, muscles and bones healthy."
        ],
        model: "A fitness tracker helps people stay healthy by encouraging them to be more active. A movement sensor counts their steps, and the tracker sets goals and sends reminders to move, so people can see if they are active enough and feel motivated to do more."
      },
      parts: [
        { k: "point", label: "Point", hint: "Finish the sentence: how does it help?", start: "A fitness tracker helps people stay healthy by " },
        { k: "evidence", label: "Evidence", hint: "Give a fact about how it works: the sensor, goals or reminders." }
      ] },
    { t: "check" },
    { t: "learn", pic: "🏁", text: "Three jobs: How it works. Good and bad. Clear science words.", more: "Tomorrow: what your bones need." }
  ]
},
{
  id: "sci-2",
  subject: "science",
  day: "2026-12-15",
  title: "Calcium and vitamin D: what bones need",
  pic: "🦴",
  goal: "Explain why bones need calcium AND vitamin D",
  skills: {
    "b-calcium": "I can say what calcium does and which foods have it",
    "b-vitd": "I can explain how vitamin D helps and where we get it",
    "b-lack": "I can explain what happens to bones without enough vitamin D",
    "b-life": "I can link bone health to real life: exercise and life in the UAE"
  },
  steps: [
    { t: "learn", pic: "🦴", text: "Bones are alive. Your body builds and rebuilds them all through your life.", more: "To be strong they need calcium, vitamin D and exercise." },
    { t: "learn", pic: "🥛🧀", text: "Calcium is a mineral. It makes bones hard.", more: "It is in milk, cheese, yoghurt, leafy greens, tofu and almonds." },
    { t: "mcq", skill: "b-calcium", pic: "🦴", q: "What does calcium do for your bones?",
      c: ["It makes them hard and strong", "It makes them bend more easily", "It makes them grow extra long", "It keeps them warm inside you"], a: 0,
      why: "Calcium is the mineral that makes bones hard.",
      notes: {
        "It makes them bend more easily": "It's the opposite: calcium makes bones hard, so they don't bend.",
        "It makes them grow extra long": "Calcium makes bones hard, not longer.",
        "It keeps them warm inside you": "Calcium doesn't heat bones. It makes them hard."
      } },
    { t: "sort", skill: "b-calcium", q: "Rich in calcium, or little calcium?", bins: ["Rich in calcium 🥛", "Little calcium"], items: [
      { x: "Milk", b: 0 },
      { x: "Yoghurt", b: 0 },
      { x: "Cheese", b: 0 },
      { x: "Almonds", b: 0, why: "Almonds are nuts with lots of calcium." },
      { x: "Tofu", b: 0, why: "Tofu is made from soya beans and is a good source of calcium." },
      { x: "Apple", b: 1, why: "Apples are healthy, but they have very little calcium." },
      { x: "White rice", b: 1, why: "Rice gives energy, but very little calcium." }
    ] },
    { t: "learn", pic: "☀️➡️🦴", text: "Vitamin D helps your gut take in calcium from your food.", more: "Without enough vitamin D, your body takes in much less calcium." },
    { t: "learn", pic: "☀️🧍", text: "Your skin makes vitamin D in sunlight.", more: "There is some in oily fish, egg yolks and some foods with vitamins added." },
    { t: "type", skill: "b-vitd", q: "Your skin makes vitamin D when it gets ________.", ans: { words: ["sunlight", "sun", "sunshine"] },
      why: "Sunlight on your skin makes vitamin D. That's why it's called the sunshine vitamin.", hint: "It comes from the sky in the daytime.",
      notes: { "food": "Some food has a little vitamin D, but your SKIN makes it in sunlight.", "water": "Water doesn't make vitamin D. Your skin makes it in sunlight." } },
    { t: "mcq", skill: "b-vitd", pic: "🧪", q: "What is vitamin D's job for your bones?",
      c: ["It helps the body take in calcium", "It replaces the calcium inside bones", "It is a type of bone in the body", "It makes all your muscles grow bigger"], a: 0,
      why: "Vitamin D helps the gut take in calcium. Then the calcium can build hard bones.",
      notes: {
        "It replaces the calcium inside bones": "It doesn't replace calcium. It helps the body take calcium in.",
        "It is a type of bone in the body": "It's a vitamin, not a bone. It helps the body take in calcium.",
        "It makes all your muscles grow bigger": "Protein helps muscles grow. Vitamin D helps the body take in calcium."
      } },
    { t: "mcq", skill: "b-vitd", pic: "🍽️", q: "Which food has some vitamin D in it?",
      c: ["Oily fish, like salmon", "Green apples and pears", "Plain boiled white rice", "Cucumber and lettuce"], a: 0,
      why: "Oily fish like salmon, and egg yolks, have some vitamin D.",
      notes: {
        "Green apples and pears": "Fruit has other vitamins, but not vitamin D.",
        "Plain boiled white rice": "Plain rice has no vitamin D. Try oily fish or egg yolks.",
        "Cucumber and lettuce": "Salad vegetables have no vitamin D. Oily fish does."
      } },
    { t: "learn", pic: "⚠️", text: "Too little vitamin D means too little calcium gets in.", more: "In children this can cause rickets: soft, weak bones that can bend." },
    { t: "order", skill: "b-lack", q: "Put the chain in order: what happens when vitamin D is low?", items: [
      "Less vitamin D in the body",
      "Less calcium taken in from food",
      "Bones become softer",
      "Bones bend or break more easily"
    ], why: "Each step causes the next: less vitamin D → less calcium in → softer bones → bones bend or break." },
    { t: "type", skill: "b-lack", q: "A child's bones go soft and bend. What is this disease called?", ans: { words: ["rickets"] },
      why: "Rickets: soft, weak bones in children, often from too little vitamin D.", hint: "It starts with r.",
      notes: { "osteoporosis": "Osteoporosis is weak, brittle bones in older people. Soft, bending bones in children is rickets." } },
    { t: "learn", pic: "👵🦴", text: "In older people, bones can become weak and brittle. This is osteoporosis.", more: "Calcium, vitamin D and exercise all help prevent it." },
    { t: "mcq", skill: "b-lack", pic: "🦴", q: "What is osteoporosis?",
      c: ["Weak, brittle bones in older people", "Soft, bending bones in young children", "A bone broken in a bad fall", "A muscle overstretched or torn"], a: 0,
      why: "Osteoporosis makes bones weak and brittle, so they break easily. It is more common in older people.",
      notes: {
        "Soft, bending bones in young children": "That is rickets. Osteoporosis is weak, brittle bones in older people.",
        "A bone broken in a bad fall": "That is a fracture. Osteoporosis makes bones weak, so fractures happen more easily.",
        "A muscle overstretched or torn": "That is a strain. Osteoporosis is about bones."
      } },
    { t: "mcq", skill: "b-lack", pic: "🧀🏠", q: "Mia eats lots of cheese but hardly goes outside. Why could her bones still be weak?",
      c: ["Low vitamin D, so less calcium gets in", "Cheese has no calcium in it at all", "Too much calcium makes bones go soft", "Staying indoors makes bones grow too fast"], a: 0,
      why: "Cheese gives calcium, but with little sunlight she makes little vitamin D, so her body takes in less of the calcium.",
      notes: {
        "Cheese has no calcium in it at all": "Cheese is rich in calcium. The problem is taking it in without vitamin D.",
        "Too much calcium makes bones go soft": "Calcium makes bones hard. Low vitamin D is the problem.",
        "Staying indoors makes bones grow too fast": "Staying in doesn't speed up growth. It means less sunlight, so less vitamin D."
      } },
    { t: "learn", pic: "🏃💃", text: "Weight-bearing exercise builds bone.", more: "Running, jumping and dancing make your bones carry your weight, so they get denser and stronger." },
    { t: "sort", skill: "b-life", q: "Weight-bearing or not?", bins: ["Weight-bearing 🏃", "Not weight-bearing"], items: [
      { x: "Running", b: 0 },
      { x: "Skipping with a rope", b: 0 },
      { x: "Dancing", b: 0 },
      { x: "Basketball", b: 0 },
      { x: "Swimming", b: 1, why: "Swimming is great exercise, but the water holds your weight up." },
      { x: "Sitting and gaming", b: 1, why: "Sitting puts very little load on your leg bones." }
    ] },
    { t: "learn", pic: "🏙️☀️", text: "Dubai is very sunny. But many people spend most of the day indoors, or covered up.", more: "So low vitamin D is common in the UAE." },
    { t: "mcq", skill: "b-life", pic: "🌞", q: "Why is low vitamin D common in the UAE, even with lots of sun?",
      c: ["Many people stay indoors or covered", "The sun here gives out no vitamin D", "People here eat too much calcium", "Sand in the air blocks all sunlight"], a: 0,
      why: "Skin makes vitamin D only when sunlight reaches it. Indoors or covered up, it can't.",
      notes: {
        "The sun here gives out no vitamin D": "The sun doesn't contain vitamin D. Your skin makes it, but only if sunlight reaches it.",
        "People here eat too much calcium": "Calcium doesn't stop vitamin D. The problem is too little sunlight on the skin.",
        "Sand in the air blocks all sunlight": "Plenty of sunlight gets through. The problem is that it doesn't reach people's skin."
      } },
    { t: "mcq", skill: "b-calcium", pic: "🍳", q: "Which breakfast gives you calcium AND vitamin D?",
      c: ["A boiled egg and a glass of milk", "Toast with jam and a glass of apple juice", "A banana and a glass of water", "Plain rice and a cup of tea"], a: 0,
      why: "Milk gives calcium, and egg yolk has some vitamin D.",
      notes: {
        "Toast with jam and a glass of apple juice": "Jam and apple juice have very little calcium or vitamin D.",
        "A banana and a glass of water": "Bananas are healthy, but they have little calcium and no vitamin D.",
        "Plain rice and a cup of tea": "Neither gives much calcium or vitamin D."
      } },
    { t: "write", skill: "b-vitd", q: "Why does the body need vitamin D as well as calcium?", keys: ["vitamin D", "calcium"],
      coach: { kind: "peel",
        facts: [
          "Calcium is a mineral that makes bones hard and strong.",
          "Vitamin D helps the gut take in calcium from food.",
          "Without enough vitamin D, the body takes in much less calcium, even if you eat plenty.",
          "Skin makes vitamin D in sunlight. Oily fish, egg yolks and some foods with vitamins added have some too.",
          "In children, too little vitamin D can cause rickets: soft, weak bones that can bend.",
          "In older people, weak and brittle bones is osteoporosis. Calcium, vitamin D and exercise help prevent it.",
          "Low vitamin D is common in the UAE, because many people spend most of the day indoors or covered up."
        ],
        model: "The body needs vitamin D as well as calcium because vitamin D helps the body take the calcium in. Calcium makes bones hard, and vitamin D helps the gut take in calcium from food. This means that without enough vitamin D, the body takes in much less calcium even if you eat plenty, so bones become soft and weak, and in children this can cause rickets. So calcium and vitamin D work as a team: calcium builds hard bones, and vitamin D makes sure the calcium gets in."
      },
      parts: [
        { k: "point", label: "Point", hint: "Finish the sentence: why both?", start: "The body needs vitamin D as well as calcium because " },
        { k: "evidence", label: "Evidence", hint: "Give the facts: what calcium does, and what vitamin D does." },
        { k: "explain", label: "Explain", hint: "What happens without vitamin D? So bones…", start: "This means that without vitamin D, " },
        { k: "link", label: "Link", hint: "Link back to the question.", start: "So calcium and vitamin D " }
      ] },
    { t: "check" },
    { t: "learn", pic: "🦴🤝", text: "Bones need a team: calcium, vitamin D and exercise.", more: "Tomorrow: foods with nutrients added, and the problem they solve." }
  ]
},
{
  id: "sci-3",
  subject: "science",
  day: "2026-12-16",
  title: "Fortified foods: what problem they solve",
  pic: "🥛",
  goal: "Explain what fortified foods are, and weigh up their good and bad sides",
  skills: {
    "f-what": "I can say what a fortified food is and give examples",
    "f-problem": "I can summarise the problem fortified foods solve, and how",
    "f-pros-cons": "I can give benefits and drawbacks of fortified foods",
    "f-types": "I can name the type of each effect",
    "f-argue": "I can decide on a question and give both sides"
  },
  steps: [
    { t: "learn", pic: "🥛➕", text: "A fortified food has a nutrient added that it did not have, or had little of.", more: "To fortify means to make stronger." },
    { t: "learn", pic: "🧂🍞🥣", text: "Examples: vitamin D added to milk. Iodine added to salt.", more: "Iron and folic acid added to flour and breakfast cereals." },
    { t: "type", skill: "f-what", q: "A food with a nutrient added to it is called a f_________ food.", ans: { words: ["fortified"] },
      why: "Fortified: a nutrient has been added to make it better for you.", hint: "It means made stronger, like a fort.",
      notes: { "fortify": "Nearly! The food has BEEN fortified: fortified food." } },
    { t: "mcq", skill: "f-what", pic: "🔎", q: "Which one is a fortified food?",
      c: ["Salt with iodine added to it", "An apple picked from a tree", "Fresh fish caught in the sea", "Eggs straight from a farm"], a: 0,
      why: "Iodine is added to the salt. Something added = fortified.",
      notes: {
        "An apple picked from a tree": "Nothing has been added to the apple. It is just as it grew.",
        "Fresh fish caught in the sea": "Nothing has been added to the fish. Fortified means something added.",
        "Eggs straight from a farm": "Nothing has been added to these eggs. Fortified means a nutrient was added."
      } },
    { t: "learn", pic: "🤔", text: "The problem: many people don't get enough of a nutrient from their normal food.", more: "Too little of a nutrient can cause a deficiency disease, like rickets." },
    { t: "learn", pic: "🎯", text: "The science fix: add the nutrient to a food almost everyone eats.", more: "It reaches lots of people cheaply. They don't have to change what they eat." },
    { t: "mcq", skill: "f-problem", pic: "🧂", q: "Why do scientists add nutrients to foods like milk, flour or salt?",
      c: ["Almost everyone eats them often", "They are the tastiest foods to eat", "They are the most expensive foods", "Nutrients only stick to white foods"], a: 0,
      why: "A food that almost everyone eats carries the nutrient to lots of people.",
      notes: {
        "They are the tastiest foods to eat": "Taste isn't the reason. They are eaten by almost everyone.",
        "They are the most expensive foods": "They are cheap everyday foods. That is why almost everyone eats them.",
        "Nutrients only stick to white foods": "Colour doesn't matter. They are chosen because almost everyone eats them."
      } },
    { t: "order", skill: "f-problem", q: "Put the summary in order: problem → science → result.", items: [
      "Many people lack a nutrient",
      "Scientists add it to a food everyone eats",
      "People get it without changing their habits",
      "Fewer people get the deficiency disease"
    ], why: "First the problem, then what science does, then the result. This is Job 1 of the test." },
    { t: "learn", pic: "✅", text: "Benefits: iodised salt helps prevent goitre, a swelling in the neck.", more: "Milk with vitamin D helps prevent rickets. Fortifying is cheap and easy." },
    { t: "type", skill: "f-what", q: "Salt with iodine added is called i_______ salt.", ans: { words: ["iodised", "iodized"] },
      why: "Iodised salt: salt with iodine added. It helps prevent goitre.", hint: "Take iodine, and make it describe the salt.",
      notes: { "iodine": "Iodine is the nutrient. The salt is called iodised salt." } },
    { t: "learn", pic: "❌", text: "Drawbacks: people who don't eat that food miss out, like someone who doesn't drink milk.", more: "Too much of some nutrients can harm someone who also takes lots of supplements." },
    { t: "learn", pic: "❌🥣", text: "\"Added vitamins\" can make a sugary cereal look healthy.", more: "Adding nutrients also costs the company a little more." },
    { t: "sort", skill: "f-pros-cons", q: "Fortified foods: benefit or drawback?", bins: ["Benefit ✅", "Drawback ❌"], items: [
      { x: "Reaches lots of people cheaply", b: 0 },
      { x: "People don't need to change what they eat", b: 0 },
      { x: "Fewer cases of rickets and goitre", b: 0 },
      { x: "People who don't drink milk miss out", b: 1, why: "If you don't eat the food, you don't get the nutrient." },
      { x: "Too much, plus supplements, can harm", b: 1, why: "Some nutrients are harmful in large amounts." },
      { x: "A sugary cereal can look healthy", b: 1, why: "\"Added vitamins\" can hide that it is full of sugar." },
      { x: "It costs the company a little more", b: 1, why: "Extra cost is a drawback for the company." }
    ] },
    { t: "mcq", skill: "f-pros-cons", pic: "🥛", q: "Only milk is fortified with vitamin D. Who misses out?",
      c: ["Someone who does not drink milk", "Someone who drinks milk every day", "Someone who has milk on cereal", "Someone who loves milkshakes"], a: 0,
      why: "The vitamin D is in the milk, so people who don't drink milk don't get it.",
      notes: {
        "Someone who drinks milk every day": "They get the vitamin D every day. The person who misses out doesn't drink milk.",
        "Someone who has milk on cereal": "Milk on cereal still counts. They get the vitamin D.",
        "Someone who loves milkshakes": "Milkshakes are made with milk, so they still get some."
      } },
    { t: "sort", skill: "f-types", q: "Which type of effect is it?", bins: ["Social 👥", "Economic 💰", "Ethical ⚖️"], items: [
      { x: "Children from every kind of family get the vitamin", b: 0, why: "It reaches all groups of people: social." },
      { x: "People who don't drink milk miss out", b: 0, why: "One group of people is left out: social." },
      { x: "A cheap way to reach many people", b: 1, why: "Cheap = money: economic." },
      { x: "It costs the company a little more", b: 1, why: "Cost = money: economic." },
      { x: "People take in the nutrient without choosing to", b: 2, why: "Is it fair to decide for people? That is ethical." },
      { x: "\"Added vitamins\" on sugary cereal can mislead buyers", b: 2, why: "Misleading people is not fair: ethical." }
    ] },
    { t: "mcq", skill: "f-types", pic: "💰", q: "\"Fortifying flour costs very little for each loaf.\" Which type of effect is this?",
      c: ["Economic", "Ethical", "Environmental", "Social"], a: 0,
      why: "It is about cost, which is money: economic.",
      notes: {
        "Ethical": "Ethical is about right and fair. Cost is money: economic.",
        "Environmental": "Environmental is about nature and waste. Cost is economic.",
        "Social": "Social is about people and groups. Cost is money: economic."
      } },
    { t: "learn", pic: "1️⃣2️⃣", text: "Job 1 sentence: the problem, and how science solves it.", more: "Job 2 sentence: a benefit AND a drawback." },
    { t: "mcq", skill: "f-problem", pic: "1️⃣", q: "Which sentence does Job 1: the problem and how science solves it?",
      c: ["Many lack vitamin D, so it is added to milk", "Milk is a white drink that comes from cows", "I think milk tastes much nicer when it's cold", "Some people pour milk on their breakfast"], a: 0,
      why: "It gives the problem (many lack vitamin D) and the science fix (add it to milk).",
      notes: {
        "Milk is a white drink that comes from cows": "True, but it gives no problem and no science fix.",
        "I think milk tastes much nicer when it's cold": "That is an opinion about taste, not the problem or the fix.",
        "Some people pour milk on their breakfast": "That doesn't say the problem or how science helps."
      } },
    { t: "mcq", skill: "f-pros-cons", pic: "2️⃣", q: "Which sentence gives a benefit AND a drawback?",
      c: ["Fortified milk is cheap, but non-milk drinkers miss out", "Fortified milk is cheap, and it is also very easy to find", "Fortified milk can harm, and some people miss out", "Fortified milk is white and is sold in cartons"], a: 0,
      why: "\"Cheap\" is a benefit. \"Some people miss out\" is a drawback. The word \"but\" joins them.",
      notes: {
        "Fortified milk is cheap, and it is also very easy to find": "Both of these are benefits. Add a drawback with \"but\" or \"however\".",
        "Fortified milk can harm, and some people miss out": "Both of these are drawbacks. Add a benefit too.",
        "Fortified milk is white and is sold in cartons": "These are just facts about milk, not good or bad effects."
      } },
    { t: "learn", pic: "🤔⚖️", text: "A \"should\" question: decide, give both sides, then say why your side wins.", more: "Use \"However\" for the other side, and \"Overall\" for your decision." },
    { t: "mcq", skill: "f-argue", pic: "🏁", q: "Which ending decides AND gives a reason?",
      c: ["Overall, milk should be fortified, as it helps stop rickets.", "Overall, there are some good points and some bad points.", "Overall, I found this topic very interesting to learn about.", "Overall, milk is a drink that lots of people really like."], a: 0,
      why: "It makes a decision (should be fortified) and gives the science reason (it helps stop rickets).",
      notes: {
        "Overall, there are some good points and some bad points.": "That doesn't decide. Say should or should not, and why.",
        "Overall, I found this topic very interesting to learn about.": "That's about you, not the question. Decide and give a reason.",
        "Overall, milk is a drink that lots of people really like.": "That doesn't answer \"should\". Decide and give a reason."
      } },
    { t: "write", skill: "f-argue", q: "Should the school canteen sell milk fortified with vitamin D? Write a short paragraph for the school newsletter.", keys: ["canteen", "fortified"],
      coach: { kind: "peel",
        facts: [
          "Fortified means a nutrient is added to a food.",
          "Vitamin D helps the body take in calcium, which makes bones hard.",
          "Low vitamin D is common in the UAE, because many people spend most of the day indoors or covered up.",
          "Too little vitamin D in children can cause rickets: soft bones that can bend.",
          "Benefit: many children and families drink milk, so adding vitamin D reaches lots of people cheaply, without them changing what they eat.",
          "Drawback: people who don't drink milk would miss out.",
          "Drawback: too much vitamin D can be harmful if someone also takes lots of supplements.",
          "Drawback: it costs the company a little more, so milk might cost a little more.",
          "Ethical point: people take in the added vitamin D without choosing to.",
          "The question is for the school newsletter, so the answer speaks to students and parents.",
          "The canteen could sell plain milk and other calcium foods as well, so students still have a choice."
        ],
        model: "I think our school canteen should sell milk fortified with vitamin D. Low vitamin D is common in the UAE because many people spend most of the day indoors or covered up, and many children and families drink milk. This means adding vitamin D to milk is a cheap way to reach lots of people without them changing what they eat, and it helps the body take in calcium, which helps prevent rickets. However, people who don't drink milk would miss out, and too much vitamin D could harm someone who also takes lots of supplements. Overall, the canteen should sell fortified milk, because the health benefit for many students is bigger than these drawbacks, as long as plain milk and other calcium foods are there too."
      },
      parts: [
        { k: "point", label: "Point", hint: "Decide: should it, or should it not, sell fortified milk?", start: "I think the school canteen " },
        { k: "evidence", label: "Evidence", hint: "Give facts: low vitamin D is common in the UAE because… Many people drink milk." },
        { k: "explain", label: "Explain", hint: "Say what this means. Then give the other side: However, …", start: "This means " },
        { k: "link", label: "Link", hint: "Decide again, and say why your side wins.", start: "Overall, the canteen " }
      ] },
    { t: "check" },
    { t: "learn", pic: "🏁", text: "Fortified foods solve a problem: people lacking a nutrient.", more: "Good answers give the benefit AND the drawback, then decide." }
  ]
}
];
