// English, Week 1 test (Friday 18 December): The Outsiders by S. E. Hinton, chapters 1 and 2 only.
// Tests eng-1, eng-2, eng-3 (Mon to Wed) and eng-4 (Thu). No events after chapter 2 are mentioned anywhere in this file.
// Weighted to the week's gaps: what first person can and can't show, Points that drift from the question,
// Darry (Ponyboy thinks Darry doesn't like him, not that Darry is scared of him), Sodapop's gas station job,
// Dally, and backing up a trait with a detail and a why.

// Character paragraph: Point, Evidence, Explain, Link with the trait -> detail -> why chain in the hints (copied from round 2).
const traitParts = (point, link) => [
  { k: "point", label: "Point (trait)", hint: "Use a precise trait word, not 'mean' or 'bad'.", start: point },
  { k: "evidence", label: "Evidence (detail)", hint: "A short quote or a specific detail that proves the trait.", start: "For example, " },
  { k: "explain", label: "Explain (why)", hint: "Why does this show the trait? What does the reader think of him?", start: "This makes the reader " },
  { k: "link", label: "Link", hint: "Go back to the question: what is he like?", start: link },
];

const NOVEL_FACTS = [
  "The Outsiders is set in Tulsa, Oklahoma, in the 1960s. It is narrated in the first person by Ponyboy Curtis, aged 14, a greaser.",
  "Greasers are poor kids from the East Side. Socs (short for 'Socials') are rich kids from the West Side.",
  "This task covers chapters 1 and 2 only. Do not expect or reward events from later in the novel.",
];

export default [
  {
    id: "eng-t1",
    subject: "english",
    day: "2026-12-18",
    test: true,
    title: "Week 1 test: The Outsiders, chapters 1 and 2",
    pic: "📝",
    goal: "Show what you know about point of view, the characters, class and answering the question",
    skills: {
      "pov-see": "I can say what first person shows us and what it hides",
      "ch-who": "I can match each character to a key detail",
      "ch-brothers": "I can explain how Ponyboy feels about Darry and Sodapop",
      "ch-trait": "I can back up a trait word with a detail and a why",
      "cl-groups": "I can describe the greasers and the Socs",
      "cl-theme": "I can explain what 'Things are rough all over' shows",
      "pt-answer": "I can pick a Point that answers the question",
    },
    steps: [
      { t: "learn", pic: "📝", text: "This is your Week 1 test. One go per question, and no hints.", more: "Your mark comes at the end. Then the ones you missed come back, so you can fix them." },

      /* Part 1: point of view (Mon, and Thu warm-up) */
      { t: "learn", pic: "👁️", text: "Part 1: Ponyboy tells the story." },
      {
        t: "sort", skill: "pov-see", q: "Ponyboy narrates. Can the reader know this from him?", bins: ["We can know it ✅", "We can't know it ❌"],
        items: [
          { x: "Ponyboy wishes he had a ride home", b: 0, why: "It's his own wish, so he can tell us." },
          { x: "What Darry thinks while he is at work", b: 1, why: "Ponyboy isn't there, and he can't see inside Darry's head." },
          { x: "What Cherry says to Ponyboy at the drive-in", b: 0, why: "Ponyboy is there and hears it, so he can report it." },
          { x: "What Marcia really thinks of Dally", b: 1, why: "We can't get inside Marcia's head. Only Ponyboy's." },
          { x: "Ponyboy feels different from the gang", b: 0, why: "It's his own feeling. He tells us about himself." },
          { x: "What the Socs planned before they saw Ponyboy", b: 1, why: "Ponyboy wasn't with them, so he can only guess." },
        ],
      },
      {
        t: "mcq", skill: "pov-see", q: "Ponyboy describes the gang warmly, like a family. What can the reader be sure of?", pic: "🤔",
        c: ["That Ponyboy feels this way", "That all greasers are truly kind", "That the Socs see them the same", "That the gang never does wrong"],
        a: 0,
        why: "We are inside Ponyboy's head, so we know how he feels. We can't be sure everyone else sees the gang that way.",
        notes: {
          "That all greasers are truly kind": "That's Ponyboy's view. He is a greaser, so he is on one side.",
          "That the Socs see them the same": "We never hear the Socs' side. We only hear Ponyboy's.",
          "That the gang never does wrong": "Dally bothers two girls at the drive-in. Ponyboy's warmth doesn't make them perfect.",
        },
      },
      {
        t: "type", skill: "pov-see", q: "Fill the gap: in first person, we hear Ponyboy's thoughts, but we can't see inside other people's ___.",
        ans: { words: ["heads", "head", "minds", "mind", "thoughts"] }, hint: "Where do people keep their thoughts?",
        why: "First person is like a torch: we see inside Ponyboy's head, but not inside anyone else's.",
        notes: { "eyes": "We see through Ponyboy's eyes, but what is hidden is inside other people's heads." },
      },

      /* Part 2: the characters (Tue) */
      { t: "learn", pic: "👥", text: "Part 2: The characters." },
      {
        t: "sort", skill: "ch-who", q: "Sodapop, Johnny or Dally?", bins: ["Sodapop 😄", "Johnny 🐶", "Dally 😈"],
        items: [
          { x: "Has left school", b: 0, why: "Sodapop dropped out of school." },
          { x: "Steve is his best friend", b: 0, why: "Steve is Sodapop's best friend." },
          { x: "Called the gang's 'pet'", b: 1, why: "Ponyboy calls Johnny the gang's pet." },
          { x: "Socs beat him badly before the story began", b: 1, why: "That beating is why Johnny is so nervous." },
          { x: "Lived in New York before Tulsa", b: 2, why: "Dally comes from New York." },
          { x: "Has been in jail", b: 2, why: "Dally is the toughest greaser, and he has been in jail." },
        ],
      },
      {
        t: "type", skill: "ch-who", q: "Which Curtis brother has left school and works at a gas station?",
        ans: { words: ["Sodapop", "Soda"] }, hint: "He's 16, and everyone loves him.",
        why: "Sodapop, 16, dropped out of school and works at a gas station.",
        notes: {
          "Darry": "Darry works two jobs, but the gas station is Sodapop's job.",
          "Ponyboy": "Ponyboy is still at school, and he gets good grades.",
        },
      },
      {
        t: "mcq", skill: "ch-who", q: "At the drive-in, Dally bothers two Soc girls. What happens when Johnny tells him to leave them alone?", pic: "🎬",
        c: ["Dally walks off", "Dally hits Johnny", "The girls run off", "Darry turns up"],
        a: 0,
        why: "Dally walks off. Everyone is surprised that quiet Johnny stood up to him.",
        notes: {
          "Dally hits Johnny": "No. Dally just walks off.",
          "The girls run off": "The girls stay. Cherry then talks with Ponyboy.",
          "Darry turns up": "Darry isn't at the drive-in. Ponyboy, Johnny and Dally went.",
        },
      },
      {
        t: "mcq", skill: "ch-brothers", q: "Which sentence matches what Ponyboy believes about Darry at the start?", pic: "💪",
        c: ["Darry doesn't like him", "Darry is scared of him", "Darry spoils him rotten", "Darry never notices him"],
        a: 0,
        why: "Ponyboy feels Darry is always on at him, so he believes Darry doesn't like him.",
        notes: {
          "Darry is scared of him": "Darry is the strict one. Ponyboy feels told off, not feared.",
          "Darry spoils him rotten": "Darry is strict with him. That's the opposite of spoiling.",
          "Darry never notices him": "Darry notices too much: he's always on at him.",
        },
      },
      {
        t: "sort", skill: "ch-brothers", q: "Darry or Sodapop?", bins: ["Darry 💪", "Sodapop 😄"],
        items: [
          { x: "Ponyboy feels close to him", b: 1, why: "Ponyboy feels closest to easy-going Soda." },
          { x: "Ponyboy feels he is always on at him", b: 0, why: "That's how Ponyboy feels about strict Darry." },
          { x: "Tells Ponyboy off for walking home alone", b: 0, why: "Darry does this after the Socs jump Ponyboy." },
          { x: "Easy-going", b: 1, why: "Sodapop is the easy-going brother." },
        ],
      },
      {
        t: "mcq", skill: "ch-brothers", q: "Ponyboy thinks Darry doesn't like him. Which other reading fits the details best?", pic: "💡",
        c: ["Darry worries about him", "Darry is scared of him", "Darry is jealous of him", "Darry wants him to leave"],
        a: 0,
        why: "Darry works two jobs for the family and is cross that Pony walked home alone. That could be worry. We only hear Ponyboy's side.",
        notes: {
          "Darry is scared of him": "Nothing shows Darry is scared of Ponyboy. He is strict because he may be worried for him.",
          "Darry is jealous of him": "Nothing in chapters 1 and 2 shows Darry is jealous.",
          "Darry wants him to leave": "Darry works two jobs to keep the brothers together. That doesn't fit.",
        },
      },
      {
        t: "mcq", skill: "ch-trait", q: "Trait: Johnny is nervous. Which detail proves it best?", pic: "🐶",
        c: ["He's been jumpy since Socs beat him", "He goes to the drive-in with Dally", "He's one of the greasers in the gang", "He tells Dally to leave the girls"],
        a: 0,
        why: "Being jumpy ever since the beating is clear proof that he is nervous.",
        notes: {
          "He goes to the drive-in with Dally": "True, but going out doesn't prove he is nervous.",
          "He's one of the greasers in the gang": "True, but it says nothing about his nerves.",
          "He tells Dally to leave the girls": "That shows the opposite: he is brave in that moment.",
        },
      },
      {
        t: "type", skill: "ch-trait", q: "Johnny is easily scared, yet he tells tough Dally to leave the girls alone. Type one trait word this shows about Johnny.",
        ans: { words: ["brave", "bold", "courageous", "daring"] }, hint: "What does it take to stand up to the toughest greaser?",
        why: "Speaking up to Dally when he is easily scared shows Johnny is brave.",
        notes: {
          "nervous": "Johnny is usually nervous, but this moment shows the opposite: he is brave.",
          "scared": "He is easily scared, yet he speaks up. That takes courage: he is brave.",
        },
      },
      {
        t: "mcq", skill: "ch-trait", q: "Trait: Darry is strict. Detail: he tells Ponyboy off for walking home alone. Which is the best why?", pic: "🎯",
        c: ["He's hard on Pony after he's been hurt", "He is 20 and the eldest of the brothers", "Because he tells Pony off for walking alone", "He works two jobs to keep the family going"],
        a: 0,
        why: "The why says how the detail shows the trait: he is hard on Pony, even after the attack.",
        notes: {
          "He is 20 and the eldest of the brothers": "True, but his age doesn't explain why the detail shows he's strict.",
          "Because he tells Pony off for walking alone": "That just repeats the detail. The why must say how it shows the trait.",
          "He works two jobs to keep the family going": "That shows he is hard-working, not strict.",
        },
      },

      /* Part 3: class (Wed) */
      { t: "learn", pic: "⚖️", text: "Part 3: Greasers and Socs." },
      {
        t: "sort", skill: "cl-groups", q: "Greaser or Soc?", bins: ["Greaser 🧥", "Soc 🚘"],
        items: [
          { x: "Ponyboy and his brothers", b: 0, why: "The Curtis brothers are greasers." },
          { x: "Cherry and Marcia", b: 1, why: "Cherry and Marcia are Soc girls." },
          { x: "Has money for good clothes", b: 1, why: "Socs are the rich kids." },
          { x: "Wears long, greased hair", b: 0, why: "Greasers are named after their greased hair." },
          { x: "The group that jumps Ponyboy in chapter 1", b: 1, why: "Socs in a car jump him on his walk home." },
          { x: "Johnny and Dally", b: 0, why: "Johnny and Dally are both in Ponyboy's gang." },
        ],
      },
      {
        t: "type", skill: "cl-groups", q: "Fill the gap: the Socs live on the ___ Side of town.",
        ans: { words: ["West"] }, hint: "The greasers live on the East Side.",
        why: "Socs are the rich kids from the West Side. Greasers are from the East Side.",
        notes: { "East": "East is the greasers' side. The Socs live on the West Side." },
      },
      {
        t: "mcq", skill: "cl-theme", q: "Why does it matter that Cherry, a Soc, is the one who says 'Things are rough all over'?", pic: "🍒",
        c: ["Even a Soc says Socs struggle too", "She is warning Ponyboy about Dally", "She is making a joke about Dally", "She thinks greasers have it easy"],
        a: 0,
        why: "A rich girl admits her side has problems too. It shows money can't fix everything.",
        notes: {
          "She is warning Ponyboy about Dally": "She isn't talking about Dally. She means both sides have problems.",
          "She is making a joke about Dally": "She is being honest with Ponyboy, not joking.",
          "She thinks greasers have it easy": "She says it's rough 'all over', not that greasers have it easy.",
        },
      },
      {
        t: "sort", skill: "cl-theme", q: "Does this fit the idea 'Things are rough all over'?", bins: ["Fits it ✅", "Goes against it ❌"],
        items: [
          { x: "Money can't fix every problem", b: 0, why: "Socs have money, yet Cherry says they still have problems." },
          { x: "Only greasers have it hard", b: 1, why: "'All over' means both sides have it hard." },
          { x: "Socs have troubles too, just different ones", b: 0, why: "That's exactly what Cherry means." },
          { x: "Rich kids are always happy", b: 1, why: "Cherry is rich, and she says things are rough for her side too." },
          { x: "A greaser and a Soc can have things in common", b: 0, why: "Ponyboy and Cherry find they like some of the same things." },
        ],
      },

      /* Part 4: answer the question (Thu) */
      { t: "learn", pic: "🎯", text: "Part 4: Answer the question." },
      {
        t: "mcq", skill: "pt-answer", q: "Q: 'How does Hinton show that Sodapop is popular?' Which Point answers it?", pic: "🎯",
        c: [
          "Hinton shows Soda is popular: everyone loves him.",
          "Sodapop is 16 and works at a gas station in town.",
          "Darry is strict and works two jobs for the family.",
          "Soda is Pony's brother, and Steve is his best friend.",
        ],
        a: 0,
        why: "It uses the key words (Soda, popular) and gives an answer (everyone loves him).",
        notes: {
          "Sodapop is 16 and works at a gas station in town.": "True, but it doesn't say he is popular. That's drift.",
          "Darry is strict and works two jobs for the family.": "This is about Darry. The question is about Sodapop.",
          "Soda is Pony's brother, and Steve is his best friend.": "True facts about Soda, but the key word 'popular' is missing.",
        },
      },
      {
        t: "sort", skill: "pt-answer", q: "Q: 'How does Hinton make the Socs seem threatening?' Answers or drifts?", bins: ["Answers it ✅", "Drifts ❌"],
        items: [
          { x: "Hinton makes the Socs seem threatening by having them jump Ponyboy.", b: 0, why: "Key words plus an answer: it answers." },
          { x: "The Socs are rich kids from the West Side.", b: 1, why: "True, but it doesn't say how they seem threatening." },
          { x: "The Socs seem threatening because they hold a knife to Ponyboy.", b: 0, why: "It says how they seem threatening." },
          { x: "Cherry is a Soc who talks with Ponyboy.", b: 1, why: "True, but Cherry isn't threatening. It drifts." },
          { x: "Ponyboy loves films and books.", b: 1, why: "True, but it doesn't answer the question at all." },
        ],
      },
      {
        t: "type", skill: "pt-answer", q: "Q: 'How does Hinton make Two-Bit seem funny?' Finish the Point: 'Hinton makes Two-Bit seem ___ by ...'",
        ans: { words: ["funny"] }, hint: "Reuse the question's own key word.",
        why: "Reusing the key word keeps your Point locked on to the question.",
        notes: {
          "jokey": "Close in meaning, but reuse the question's exact key word: funny.",
          "silly": "Reuse the question's exact key word: funny.",
        },
      },
      { t: "learn", pic: "✍️", text: "Last one: write a paragraph about Dally.", more: "Pick a precise trait word. Back it up with a detail and a why." },
      {
        t: "write", skill: "ch-trait",
        q: "What is Dally like in chapters 1 and 2?",
        coach: {
          kind: "lit",
          facts: [
            ...NOVEL_FACTS,
            "Dally is the toughest greaser in Ponyboy's gang. He has been in jail. He lived in New York before Tulsa.",
            "Chapter 1: Dally is one of the gang (with Darry, Sodapop, Steve, Two-Bit and Johnny) who run up and chase off the Socs who jumped Ponyboy.",
            "Chapter 2: Ponyboy, Johnny and Dally go to the drive-in. Dally harasses two Soc girls, Cherry and Marcia. He is loud and pushy with them.",
            "Quiet, nervous Johnny tells Dally to leave the girls alone, and Dally walks off. This surprises everyone, because Johnny is so easily scared.",
            "Fair trait words: tough, rough, dangerous, pushy, rude, aggressive. Good evidence: he has been in jail; he harasses Cherry and Marcia at the drive-in.",
            "The rubric: the Point must answer this question with a precise trait word about Dally (not 'mean' or 'bad', and not about another character). Evidence must be a detail or short quote about Dally from chapters 1 and 2. Explain must say what the reader thinks or feels about Dally AND why. The Link goes back to what Dally is like.",
          ],
          model: "In chapters 1 and 2, Dally is tough and dangerous. He is the toughest greaser in the gang, and he has been in jail. At the drive-in in chapter 2, he harasses two Soc girls, Cherry and Marcia, and is loud and pushy with them. This makes the reader wary of Dally, because he picks on the girls for no reason and doesn't seem to care if he upsets them. Overall, in chapters 1 and 2, Dally is a tough, rough greaser whom the reader sees as a threat.",
        },
        keys: ["Dally"],
        parts: traitParts("In chapters 1 and 2, Dally is ", "Overall, in chapters 1 and 2, Dally is "),
      },
      { t: "check" },
      { t: "learn", pic: "🏆", text: "Test done! Well done for sticking with it.", more: "Your essay is on 7 January. Keep using key words in your Point, and trait → detail → why." },
    ],
  },
];
