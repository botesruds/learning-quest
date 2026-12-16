// Spanish (Language Acquisition, Phase 1), Week 1 test: Friday 18 December.
// Tests what spa-1, spa-2, spa-3 (Mon to Wed) and spa-4 (Thu, telling the time) taught. New sentences, same skills.
// Weighted to this week's gaps: time (1 of 4 on Monday), -o / -a and plural endings, "I" verbs (aprendo, voy),
// pero / porque and a veces, más / menos … que, tengo / soy / estoy.
// Spanish is the content; instructions and explanations are in English.
// Typed answers are kept short: the checker lets one letter slip in answers of 8 letters or more,
// so endings are checked with "type the ending only".

/* ---- small inline pictures (copied from content/r2/spanish.js) ---- */
const ORANGE = "#e8590c", BLUE = "#3b82f6";

/* An analogue clock showing h:m (12-hour). Hour hand blue and short, minute hand orange and long. */
function clock(h, m, label) {
  const W = 120, c = 60, r = 54;
  const pt = (deg, len) => {
    const a = (deg * Math.PI) / 180;
    return [(c + len * Math.sin(a)).toFixed(1), (c - len * Math.cos(a)).toFixed(1)];
  };
  let s = `<svg viewBox="0 0 ${W} ${W}" width="${W}" height="${W}" role="img" aria-label="${label}" style="font-family:inherit">`;
  s += `<circle cx="${c}" cy="${c}" r="${r}" fill="#f6c343" fill-opacity=".15" stroke="currentColor" stroke-width="3"/>`;
  for (let k = 0; k < 12; k++) {
    const big = k % 3 === 0, [x1, y1] = pt(k * 30, r - (big ? 10 : 6)), [x2, y2] = pt(k * 30, r - 2);
    s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="currentColor" stroke-width="${big ? 3 : 1.5}"/>`;
  }
  [[12, 0], [3, 90], [6, 180], [9, 270]].forEach(([n, d]) => {
    const [x, y] = pt(d, r - 20);
    s += `<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central" font-size="13" font-weight="700" fill="currentColor">${n}</text>`;
  });
  const [hx, hy] = pt(((h % 12) + m / 60) * 30, 27), [mx, my] = pt(m * 6, 42);
  s += `<line x1="${c}" y1="${c}" x2="${hx}" y2="${hy}" stroke="${BLUE}" stroke-width="6" stroke-linecap="round"/>`;
  s += `<line x1="${c}" y1="${c}" x2="${mx}" y2="${my}" stroke="${ORANGE}" stroke-width="3.5" stroke-linecap="round"/>`;
  s += `<circle cx="${c}" cy="${c}" r="4" fill="currentColor"/>`;
  return s + `</svg>`;
}

export default [
  {
    id: "spa-t1",
    subject: "spanish",
    day: "2026-12-18",
    test: true,
    title: "Week 1 test: time, verbs and endings",
    pic: "📝",
    goal: "Show what you know: time, verbs, endings, comparing and linking",
    skills: {
      "s-time": "I can read and say the time in Spanish",
      "t-to": "I can say minutes to the hour with menos",
      "s-verbs": "I can choose tengo, soy or estoy",
      "v-yo": "I can use 'I' verbs: estudio, aprendo, tengo, soy, voy, como",
      "v-endings": "I can make describing words end in -o or -a",
      "r-compare": "I can compare with más … que and menos … que",
      "v-links": "I can link ideas in Spanish: y, pero, también, porque, a veces",
    },
    steps: [
      { t: "learn", pic: "📝", text: "Week 1 test. About 20 minutes. One go at each question, and no hints.", more: "You get your mark at the end. Then you fix the ones you missed." },

      // ───── Part 1: time (Mon to Wed, then Thursday's clocks and menos) ─────
      { t: "learn", pic: "🕐", text: "Part 1: Time" },
      {
        t: "sort", skill: "s-time",
        q: "<b>Es la</b> or <b>Son las</b>?",
        bins: ["Es la …", "Son las …"],
        items: [
          { x: "6:00", b: 1, why: "Six is more than one: Son las seis." },
          { x: "1:20", b: 0, why: "The hour is una: Es la una y veinte." },
          { x: "11:30", b: 1, why: "Son las once y media." },
          { x: "1:05", b: 0, why: "The hour is una: Es la una y cinco." },
          { x: "2:15", b: 1, why: "Son las dos y cuarto." },
          { x: "12:30", b: 1, why: "Doce is more than one: Son las doce y media." },
        ],
      },
      {
        t: "type", skill: "s-time",
        q: "Write <b>9:30</b> in Spanish. Start with <i>Son las…</i>",
        ans: { es: ["son las nueve y media", "son las nueve y treinta"] },
        hint: "Half past = y media.",
        why: "9:30 = Son las nueve y media.",
        notes: {
          "es la nueve y media": "Only one o'clock uses es la. For 9:30 say son las nueve y media.",
          "son las nueve y cuarto": "y cuarto is quarter past (9:15). Half past is y media.",
          "son las diez y media": "diez is 10. Nine is nueve.",
        },
      },
      {
        t: "mcq", skill: "s-time",
        q: "What time is <b>Son las once y cuarto</b>?",
        c: ["11:15", "11:45", "10:15", "11:30"], a: 0,
        why: "once = 11 and y cuarto = quarter past, so 11:15.",
        notes: { "11:45": "11:45 is las doce menos cuarto. Y cuarto is quarter past.", "10:15": "once is 11, not 10. Ten is diez.", "11:30": "11:30 is las once y media." },
      },
      {
        t: "type", skill: "s-time", pic: clock(1, 15, "A clock showing quarter past one"),
        q: "¿Qué hora es? Type the time.",
        ans: { es: ["es la una y cuarto", "es la una y quince"] },
        hint: "The hour is una, just one.",
        why: "Quarter past one. Una is just one, so: Es la una y cuarto.",
        notes: {
          "son las una y cuarto": "Una is just one, so use es la: Es la una y cuarto.",
          "es la una y media": "Y media is half past: the long hand would be on 6. It is on 3: y cuarto.",
          "son las tres y cuarto": "The short hand shows the hour: it is just past 1. The long hand on 3 means quarter past.",
        },
      },
      {
        t: "mcq", skill: "t-to", pic: clock(7, 50, "A clock showing ten to eight"),
        q: "¿Qué hora es?",
        c: ["Son las ocho menos diez", "Son las siete menos diez", "Son las ocho y diez", "Son las siete y diez"], a: 0,
        why: "It is 7:50. After half past, go to the NEXT hour (ocho) and take away the minutes left (diez): Son las ocho menos diez.",
        notes: {
          "Son las siete menos diez": "That is 6:50. Menos counts back from the NEXT hour, which is ocho.",
          "Son las ocho y diez": "That is 8:10. The short hand has not reached 8 yet.",
          "Son las siete y diez": "That is 7:10. The long hand would be on 2. Here it is on 10: ten to the hour.",
        },
      },
      {
        t: "type", skill: "t-to",
        q: "Write <b>5:45</b> in Spanish. Use <b>menos</b>. Start with <i>Son las…</i>",
        ans: { es: ["son las seis menos cuarto", "son las seis menos quince"] },
        hint: "Which hour is coming next?",
        why: "5:45 is a quarter to SIX: Son las seis menos cuarto.",
        notes: {
          "son las cinco menos cuarto": "That is 4:45. Menos counts back from the NEXT hour: seis.",
          "son las cinco y cuarto": "That is 5:15. 5:45 is quarter TO six.",
          "son las cinco y cuarenta y cinco": "That is right on a digital clock, but this one asks for menos: Son las seis menos cuarto.",
        },
      },

      // ───── Part 2: verbs (Mon tengo / soy / estoy, Wed "I" verbs) ─────
      { t: "learn", pic: "🧩", text: "Part 2: Verbs" },
      {
        t: "sort", skill: "s-verbs",
        q: "Which verb fills the gap?",
        bins: ["tengo", "soy", "estoy"],
        items: [
          { x: "___ once años.", b: 0, why: "Age uses tengo: Tengo once años." },
          { x: "___ en la biblioteca.", b: 2, why: "Where you are uses estoy: Estoy en la biblioteca." },
          { x: "___ alto.", b: 1, why: "What you are like uses soy: Soy alto." },
          { x: "___ contento hoy.", b: 2, why: "How you feel today uses estoy: Estoy contento hoy." },
          { x: "___ un perro.", b: 0, why: "Having something uses tengo: Tengo un perro." },
          { x: "___ divertido.", b: 1, why: "What you are like as a person uses soy: Soy divertido." },
        ],
      },
      {
        t: "type", skill: "s-verbs",
        q: "Fill the gap with tengo, soy or estoy: <i>___ en el comedor con mis amigos.</i>",
        ans: { es: ["estoy"] },
        hint: "Is it who you are, where you are, or something you have?",
        why: "Where you are uses estoy: Estoy en el comedor con mis amigos.",
        notes: { "soy": "soy is who you are. Where you are uses estoy.", "tengo": "tengo is I have. Where you are uses estoy.", "es": "es = he or she is. For I, and for a place: estoy." },
      },
      {
        t: "mcq", skill: "v-yo",
        q: "<i>I eat in the dining hall at one.</i>",
        c: ["Como en el comedor a la una.", "Come en el comedor a la una.", "Comer en el comedor a la una.", "Comes en el comedor a la una."], a: 0,
        why: "For I, the verb ends in -o: como.",
        notes: {
          "Come en el comedor a la una.": "come = he or she eats. For I, use como.",
          "Comer en el comedor a la una.": "comer is 'to eat'. For I, use como.",
          "Comes en el comedor a la una.": "comes = you eat. For I, use como.",
        },
      },
      {
        t: "type", skill: "v-yo",
        q: "Fill the gap: <i>En la clase de español ___ mucho.</i> (I learn)",
        ans: { es: ["aprendo"] },
        hint: "aprender = to learn. For I, the end is -o.",
        why: "aprender → aprendo. For I, end in -o: En la clase de español aprendo mucho.",
        notes: { "aprende": "aprende = he or she learns. For I, end in -o: aprendo.", "aprender": "aprender is 'to learn'. For I: aprendo.", "aprendes": "aprendes = you learn. For I: aprendo." },
      },
      {
        t: "type", skill: "v-yo",
        q: "Fill the gap: <i>Los lunes ___ a la biblioteca.</i> (I go)",
        ans: { es: ["voy"] },
        hint: "A special one. It ends in -oy, like soy and estoy.",
        why: "voy = I go. Los lunes voy a la biblioteca.",
        notes: { "va": "va = he or she goes. For I, use voy.", "ir": "ir is 'to go'. For I, use voy.", "vas": "vas = you go. For I, use voy.", "soy": "soy means I am, not I go." },
      },

      // ───── Part 3: describing words (Mon -o / -a, Wed plurals) ─────
      { t: "learn", pic: "🎭", text: "Part 3: Describing words" },
      {
        t: "mcq", skill: "v-endings",
        q: "<i>Mis profesoras son muy ___.</i>",
        c: ["simpáticas", "simpáticos", "simpática", "simpático"], a: 0,
        why: "Profesoras = women (la words) and more than one, so -as: simpáticas.",
        notes: {
          "simpáticos": "-os is for el words. Profesoras are women: -as.",
          "simpática": "There is more than one teacher, so add -s: simpáticas.",
          "simpático": "Two changes needed: la word (-a) and more than one (-s): simpáticas.",
        },
      },
      {
        t: "sort", skill: "v-endings",
        q: "Which word fits the gap?",
        bins: ["divertido", "divertida", "divertidos", "divertidas"],
        items: [
          { x: "El teatro es ___.", b: 0, why: "el word, one: divertido." },
          { x: "La historia es ___.", b: 1, why: "la word, one: divertida." },
          { x: "Los profesores son ___.", b: 2, why: "el words, more than one: divertidos." },
          { x: "Mis asignaturas son ___.", b: 3, why: "la words (la asignatura), more than one: divertidas." },
          { x: "El inglés es ___.", b: 0, why: "el word, one: divertido." },
          { x: "Las ciencias son ___.", b: 3, why: "la words, more than one: divertidas." },
          { x: "Mis compañeros son ___.", b: 2, why: "el word (el compañero), more than one: divertidos." },
          { x: "La informática es ___.", b: 1, why: "la word, one: divertida." },
        ],
      },
      {
        t: "type", skill: "v-endings",
        q: "Type the ending only: <i>Las matemáticas son aburrid__</i>",
        ans: { es: ["as"] },
        hint: "Las: a la word, and more than one.",
        why: "Las matemáticas = la word + more than one, so -as: aburridas.",
        notes: {
          "os": "-os is for el words. Matemáticas is a la word: -as.",
          "a": "Las matemáticas is more than one, so add -s: -as.",
          "o": "Two changes needed: la word (-a) and more than one (-s): -as.",
        },
      },

      // ───── Part 4: comparing (Tue) and linking words (Wed) ─────
      { t: "learn", pic: "⚖️", text: "Part 4: Comparing and linking" },
      {
        t: "mcq", skill: "r-compare",
        q: "<b>El inglés es menos difícil que las matemáticas.</b> What does it mean?",
        c: ["English is easier than maths", "English is harder than maths", "English is as hard as maths", "Maths is easier than English"], a: 0,
        why: "menos difícil que = less difficult than. English is less hard, so English is easier.",
        notes: {
          "English is harder than maths": "menos means less, not more. English is LESS difficult.",
          "English is as hard as maths": "menos … que means less … than, not 'as … as'.",
          "Maths is easier than English": "The first thing named (el inglés) is the one that is menos difícil, so English is the easier one.",
        },
      },
      {
        t: "type", skill: "r-compare",
        q: "Fill the gap: <i>El arte es más divertido ___ la geografía.</i> (than)",
        ans: { es: ["que"] },
        hint: "más … ___ = more … than.",
        why: "más … que = more … than. El arte es más divertido que la geografía.",
        notes: { "como": "como means as or like. Than = que.", "de": "Than = que: más divertido que la geografía.", "porque": "porque means because. Than = que." },
      },
      {
        t: "order", skill: "r-compare",
        q: "Build the sentence: <i>Science is less boring than history.</i>",
        items: ["Las ciencias", "son", "menos", "aburridas", "que la historia"],
        why: "Las ciencias son menos aburridas que la historia. Aburridas ends in -as because las ciencias is a la word and more than one.",
      },
      {
        t: "sort", skill: "v-links",
        q: "<b>pero</b> (but) or <b>porque</b> (because)?",
        bins: ["pero", "porque"],
        items: [
          { x: "Me gusta el arte ___ es divertido.", b: 1, why: "Fun is the reason you like it: porque." },
          { x: "Me gusta el arte ___ es difícil.", b: 0, why: "You like it BUT it is hard: the ideas pull different ways, so pero." },
          { x: "Odio la geografía ___ es aburrida.", b: 1, why: "Boring is the reason you hate it: porque." },
          { x: "La música es divertida ___ el profesor es estricto.", b: 0, why: "Fun, BUT a strict teacher: pero." },
          { x: "Estudio mucho ___ tengo un examen.", b: 1, why: "The test is the reason you study: porque." },
          { x: "Me encanta el inglés ___ a veces es difícil.", b: 0, why: "You love it BUT sometimes it is hard: pero." },
        ],
      },
      {
        t: "type", skill: "v-links",
        q: "Fill the gap: <i>___ la profesora es estricta.</i> (Sometimes)",
        ans: { es: ["a veces"] },
        hint: "Two words. It starts with a…",
        why: "a veces = sometimes. A veces la profesora es estricta.",
        notes: { "veces": "Nearly! Put a in front: a veces.", "aveces": "It is two words: a veces.", "sometimes": "Use Spanish only: a veces." },
      },

      // ───── Part 5: writing (one sentence each: time + I verb, opinion + porque, comparison) ─────
      { t: "learn", pic: "✍️", text: "Part 5: Writing" },
      {
        t: "write", skill: "v-endings",
        q: "Write 3 sentences in Spanish about your school day: a time, an opinion with a reason, and a comparison.",
        coach: {
          kind: "es",
          facts: [
            "Task: 3 sentences about his own school day. 1: a lesson time with a las and an 'I' verb. 2: an opinion with a reason using porque. 3: a comparison with más … que or menos … que.",
            "At a time: a las + hour (a las nueve, a las diez y media). At one o'clock: a la una. After half past: the NEXT hour + menos (8:45 = las nueve menos cuarto).",
            "'I' verbs end in -o: estudio, aprendo, como. Special ones: tengo, soy, voy, estoy. Never va or es for I.",
            "Opinion: me encanta, me gusta, no me gusta, odio + the subject, then porque es … For plural subjects: me encantan las ciencias porque son …",
            "Endings match the noun: el arte es divertido; la música es divertida; los profesores son simpáticos; las clases son divertidas. Interesante, difícil, fácil and útil stay the same for el and la; for more than one: interesantes, difíciles, fáciles, útiles.",
            "Comparing: … es más / menos + describing word + que … The ending matches the FIRST thing named. Plural subjects use son: las ciencias son más interesantes que …",
            "One verb only in each part, never es soy together. Spanish only: y, pero, también, porque, a veces.",
          ],
          model: "A las nueve y media tengo inglés. Me encanta el inglés porque es divertido. Las ciencias son más interesantes que la historia.",
        },
        keys: ["a las", "porque", "que"],
        parts: [
          { k: "s1", label: "Sentence 1: a time and an 'I' verb", hint: "A las … tengo / estudio …", start: "A las " },
          { k: "s2", label: "Sentence 2: an opinion + porque", hint: "Me gusta … porque es …" },
          { k: "s3", label: "Sentence 3: compare with más or menos … que", hint: "El … es más … que …" },
        ],
      },
      { t: "check" },
      { t: "learn", pic: "🎉", text: "Test done! Your mark shows where you stand on time, verbs, endings, comparing and linking.", more: "Next week: endings that match." },
    ],
  },
];
