// Spanish (Language Acquisition, Phase 1), round 2: Unit 2 "Mi vida académica"
// Built from round 1: time (es la / son las, menos cuarto), soy or estoy, endings (-o / -a / plural, "es soy"), comparing.
// Spanish is the content; instructions and explanations are in English.
// Typed answers are kept short: the checker lets one letter slip in answers of 8 letters or more,
// so endings are checked with short words or "type the ending only".

/* ---- small inline pictures ---- */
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
  // ───────────────────────────── Thu 17 Dec ─────────────────────────────
  {
    id: "spa-4",
    subject: "spanish",
    day: "2026-12-17",
    title: "Telling the time properly",
    pic: "🕒",
    goal: "Say any time, and say when a lesson starts",
    skills: {
      "s-verbs": "I can choose tengo, soy or estoy",
      "s-time": "I can read and say the time in Spanish",
      "t-to": "I can say minutes to the hour with menos",
      "t-when": "I can say when something happens with a las / a la",
      "r-detail": "I can find key details: times, opinions and reasons",
    },
    passages: {
      p1:
        "<b>🗓️ El horario de Marta: el lunes</b><br><br>" +
        "8:15 · matemáticas<br>" +
        "9:15 · inglés<br>" +
        "10:15 · el recreo ⚽<br>" +
        "10:45 · ciencias 🔬<br>" +
        "11:45 · historia<br>" +
        "12:45 · la comida 🍽️<br>" +
        "1:30 · educación física 🏃<br>" +
        "2:30 · música 🎵<br>" +
        "3:30 · ¡a casa! 🏠",
    },
    steps: [
      // Warm-up: soy / estoy (round 1: soy alumno, estoy en el patio, estoy cansado were wrong, two still wrong on the retry)
      { t: "learn", pic: "🧩", text: "Quick warm-up: <b>soy</b> or <b>estoy</b>? These mixed up on Monday.", more: "soy = who I am: Soy alumno. · estoy = where I am or how I feel now: Estoy en el patio. Estoy cansado." },
      {
        t: "sort", skill: "s-verbs",
        q: "Which verb fills the gap?",
        bins: ["soy", "estoy"],
        items: [
          { x: "___ alumno.", b: 0, why: "Who you are uses soy: Soy alumno (I am a pupil)." },
          { x: "___ en el patio.", b: 1, why: "Where you are uses estoy: Estoy en el patio." },
          { x: "___ cansado.", b: 1, why: "How you feel right now uses estoy: Estoy cansado." },
          { x: "___ simpático.", b: 0, why: "What you are like as a person uses soy: Soy simpático." },
          { x: "___ en clase.", b: 1, why: "Where you are uses estoy: Estoy en clase." },
          { x: "___ nervioso hoy.", b: 1, why: "How you feel today uses estoy: Estoy nervioso hoy." },
          { x: "___ inteligente.", b: 0, why: "What you are like uses soy: Soy inteligente." },
        ],
      },
      {
        t: "type", skill: "s-verbs",
        q: "Type <b>I am tired</b> in Spanish (2 words).",
        ans: { es: ["estoy cansado", "estoy cansada", "yo estoy cansado", "yo estoy cansada"] },
        hint: "Tired is how you feel now.",
        why: "How you feel now uses estoy: Estoy cansado.",
        notes: { "soy cansado": "Tired is how you feel now, so use estoy: Estoy cansado.", "es cansado": "es = he or she is. For I: Estoy cansado." },
      },

      // Es la una / son las
      { t: "learn", pic: clock(1, 0, "A clock showing one o'clock"), text: "<b>¿Qué hora es?</b> Look at the hour first.", more: "One o'clock is just one: <b>Es la una</b>. Every other hour is more than one: <b>Son las</b> dos, son las tres…" },
      {
        t: "mcq", skill: "s-time", pic: clock(3, 0, "A clock showing three o'clock"),
        q: "¿Qué hora es?",
        c: ["Son las tres", "Es las tres", "Es la tres", "Son las trece"], a: 0,
        why: "Three is more than one, so: Son las tres.",
        notes: { "Es las tres": "Es goes with la una only. For three: Son las tres.", "Es la tres": "Es la is only for one o'clock: Es la una.", "Son las trece": "trece is 13, not 3." },
      },
      {
        t: "sort", skill: "s-time",
        q: "<b>Es la</b> or <b>Son las</b>?",
        bins: ["Es la …", "Son las …"],
        items: [
          { x: "1:00", b: 0, why: "Es la una." },
          { x: "3:00", b: 1, why: "Son las tres." },
          { x: "1:30", b: 0, why: "The hour is still una: Es la una y media." },
          { x: "12:00", b: 1, why: "Son las doce." },
          { x: "7:15", b: 1, why: "Son las siete y cuarto." },
          { x: "1:15", b: 0, why: "The hour is una: Es la una y cuarto." },
        ],
      },
      {
        t: "type", skill: "s-time", pic: clock(1, 0, "A clock showing one o'clock"),
        q: "¿Qué hora es? Type the time.",
        ans: { es: ["es la una"] },
        hint: "Una is just one hour.",
        why: "One o'clock: Es la una.",
        notes: { "son las una": "Una is just one, so use es la: Es la una.", "son la una": "Una is just one, so use es la: Es la una." },
      },

      // Minutes past
      { t: "learn", pic: "🕒", text: "Minutes past the hour: say the hour, then <b>y</b> and the minutes.", more: "y cinco · y diez · y cuarto (15) · y veinte · y media (30)" },
      {
        t: "mcq", skill: "s-time", pic: clock(4, 15, "A clock showing quarter past four"),
        q: "¿Qué hora es?",
        c: ["Son las cuatro y cuarto", "Son las cuatro y media", "Son las tres y cuarto", "Son las cuatro menos cuarto"], a: 0,
        why: "The short hand is just past 4. The long hand is on 3, a quarter of the way round: y cuarto.",
        notes: { "Son las cuatro y media": "Y media is half past: the long hand would be on 6.", "Son las tres y cuarto": "The short hand has just passed 4, so the hour is cuatro.", "Son las cuatro menos cuarto": "That is 3:45. Here the hour has just PASSED 4, so it is y cuarto." },
      },
      {
        t: "type", skill: "s-time", pic: clock(7, 30, "A clock showing half past seven"),
        q: "¿Qué hora es? Start with <i>Son las…</i>",
        ans: { es: ["son las siete y media", "son las siete y treinta"] },
        hint: "Half past = y media.",
        why: "Half past seven: Son las siete y media.",
        notes: { "son las siete y cuarto": "Y cuarto is quarter past. The long hand is on 6: y media.", "son las ocho y media": "The short hand is between 7 and 8, so the hour is still siete." },
      },
      {
        t: "type", skill: "s-time", pic: clock(10, 10, "A clock showing ten past ten"),
        q: "¿Qué hora es? Start with <i>Son las…</i>",
        ans: { es: ["son las diez y diez"] },
        hint: "The long hand is on 2: ten minutes past.",
        why: "Ten past ten: Son las diez y diez.",
        notes: { "son las dos y diez": "The short hand shows the hour: it is near 10. The long hand on 2 means 10 minutes." },
      },

      // Minutes to (menos)
      { t: "learn", pic: "⏩", text: "After half past, go to the <b>NEXT</b> hour and take minutes away with <b>menos</b>.", more: "8:45 = las nueve <b>menos</b> cuarto (nine minus a quarter) · 8:50 = las nueve menos diez" },
      { t: "learn", pic: clock(8, 45, "A clock showing quarter to nine"), text: "This clock says 8:45. The short hand is nearly at 9.", more: "So say the hour that is COMING: <b>Son las nueve menos cuarto.</b>" },
      {
        t: "mcq", skill: "t-to", pic: clock(8, 45, "A clock showing quarter to nine"),
        q: "¿Qué hora es?",
        c: ["Son las nueve menos cuarto", "Son las ocho menos cuarto", "Son las ocho y cuarto", "Son las nueve menos veinte"], a: 0,
        why: "The coming hour is nine, and there is a quarter left: las nueve menos cuarto.",
        notes: { "Son las ocho menos cuarto": "That is 7:45. Menos counts back from the NEXT hour, which is nine.", "Son las ocho y cuarto": "That is 8:15. The long hand would be on 3.", "Son las nueve menos veinte": "That is 8:40. The long hand is on 9: a quarter is left, not twenty minutes." },
      },
      {
        t: "mcq", skill: "t-to",
        q: "<b>Son las once menos diez.</b> What time is it?",
        c: ["10:50", "11:10", "11:50", "10:10"], a: 0,
        why: "Eleven minus ten minutes = 10:50.",
        notes: { "11:10": "11:10 is las once y diez. Menos means take away.", "11:50": "11:50 is las doce menos diez. Menos counts back from eleven.", "10:10": "10:10 is las diez y diez." },
      },
      {
        t: "order", skill: "t-to",
        q: "Put the steps in order to say <b>6:40</b>.",
        items: ["40 is after half past", "So go to the NEXT hour: siete", "Count the minutes left: 20", "Son las siete menos veinte"],
        why: "After half past, go to the next hour (siete) and take away the minutes left (veinte): Son las siete menos veinte.",
      },
      {
        t: "type", skill: "t-to", pic: clock(2, 45, "A clock showing quarter to three"),
        q: "¿Qué hora es? Use <b>menos</b>.",
        ans: { es: ["son las tres menos cuarto", "son las tres menos quince"] },
        hint: "Which hour is coming next?",
        why: "2:45 is a quarter to THREE: Son las tres menos cuarto.",
        notes: { "son las dos menos cuarto": "That is 1:45. Menos counts back from the NEXT hour: tres.", "son las dos y cuarto": "That is 2:15. The long hand is on 9, so it is quarter TO." },
      },
      {
        t: "mcq", skill: "t-to", pic: clock(12, 45, "A clock showing quarter to one"),
        q: "¿Qué hora es? (Careful!)",
        c: ["Es la una menos cuarto", "Son las una menos cuarto", "Son las doce menos cuarto", "Es la doce menos cuarto"], a: 0,
        why: "12:45 is a quarter to ONE. The coming hour is una, so use es la: Es la una menos cuarto.",
        notes: { "Son las una menos cuarto": "The coming hour is una, so use es la.", "Son las doce menos cuarto": "That is 11:45. Menos counts back from the NEXT hour: una.", "Es la doce menos cuarto": "Doce is more than one, and it is not the coming hour here." },
      },

      // a las = at
      { t: "learn", pic: "⏰", text: "<b>¿Qué hora es?</b> = What time is it? → <b>Son las</b> tres.", more: "<b>¿A qué hora…?</b> = At what time…? → <b>A las</b> tres. (At one: a la una.)" },
      {
        t: "mcq", skill: "t-when",
        q: "<i>La clase de inglés es ___ nueve.</i> (at nine)",
        c: ["a las", "son las", "es las", "a la"], a: 0,
        why: "At = a. Nine is more than one, so: a las nueve.",
        notes: { "son las": "Son las nueve means 'it is nine'. For 'at nine' use a las.", "es las": "Es goes with la una only, and 'at' needs a.", "a la": "A la is only for one o'clock: a la una." },
      },
      {
        t: "type", skill: "t-when",
        q: "Type <b>at half past ten</b> in Spanish.",
        ans: { es: ["a las diez y media", "a las diez y treinta"] },
        hint: "Start with a las…",
        why: "At = a las. Half past ten = las diez y media.",
        notes: { "son las diez y media": "That means 'it is 10:30'. For 'at', start with a las.", "a las diez y cuarto": "Y cuarto is quarter past. Half past is y media." },
      },

      // Reading a timetable
      { t: "learn", pic: "🗓️", text: "Now read Marta's timetable for Monday.", more: "Look at the time, then say it in Spanish in your head." },
      {
        t: "mcq", skill: "r-detail", p: "p1",
        q: "¿A qué hora es el recreo?",
        c: ["A las diez y cuarto", "A las diez menos cuarto", "A las once y cuarto", "A las diez y media"], a: 0,
        why: "El recreo is at 10:15: a las diez y cuarto.",
        notes: { "A las diez menos cuarto": "That is 9:45. Break is at 10:15: y cuarto.", "A las once y cuarto": "That is 11:15. Look at the ⚽ line.", "A las diez y media": "That is 10:30. Look at the ⚽ line." },
      },
      {
        t: "type", skill: "r-detail", p: "p1",
        q: "¿A qué hora es la historia? Start with <i>A las…</i>",
        ans: { es: ["a las doce menos cuarto", "a las once y cuarenta y cinco"] },
        hint: "11:45. Which hour is coming next?",
        why: "11:45 is a quarter to TWELVE: a las doce menos cuarto.",
        notes: { "a las once menos cuarto": "That is 10:45, the science lesson. 11:45 is a quarter to twelve.", "son las doce menos cuarto": "For 'at what time', start with a las." },
      },
      {
        t: "sort", skill: "r-detail", p: "p1",
        q: "True or false? Check the timetable.",
        bins: ["True", "False"],
        items: [
          { x: "La clase de ciencias es a las once menos cuarto.", b: 0, why: "10:45 = las once menos cuarto. True." },
          { x: "La comida es a la una menos cuarto.", b: 0, why: "12:45 = la una menos cuarto. True." },
          { x: "La clase de música es a las dos y media.", b: 0, why: "2:30 = las dos y media. True." },
          { x: "La clase de inglés es a las nueve menos cuarto.", b: 1, why: "Inglés is at 9:15: las nueve y cuarto. Menos cuarto would be 8:45." },
          { x: "La clase de matemáticas es a las ocho y cuarto.", b: 0, why: "8:15 = las ocho y cuarto. True." },
          { x: "La educación física es a las dos y media.", b: 1, why: "PE is at 1:30: a la una y media. Music is at 2:30." },
        ],
      },
      {
        t: "type", skill: "t-when", p: "p1",
        q: "PE is at 1:30. Fill the gap: <i>La educación física es a ___ una y media.</i>",
        ans: { es: ["la"] },
        hint: "One o'clock is just one.",
        why: "Una is just one hour, so: a la una y media.",
        notes: { "las": "Una is just one, so use la, not las: a la una y media." },
      },
      {
        t: "write", skill: "t-when",
        q: "Write 3 sentences in Spanish about the times of YOUR school day.",
        coach: {
          kind: "es",
          facts: [
            "Task: 3 sentences about the times of his own school day: when the first lesson is, one lesson at a time, when lessons end.",
            "At a time: a las + hour (a las ocho, a las tres y media). At one o'clock: a la una.",
            "Past the hour: y cinco, y diez, y cuarto, y veinte, y media. To the hour: the NEXT hour + menos (7:45 = las ocho menos cuarto).",
            "Patterns: Mi primera clase es a las … · A las … tengo matemáticas / inglés … · Las clases terminan a las …",
            "One verb only in each sentence (es, tengo or terminan), never two together.",
            "Spanish only: no English words.",
          ],
          model: "Mi primera clase es a las ocho menos diez. A las diez y media tengo matemáticas. Las clases terminan a las tres menos cuarto.",
        },
        keys: ["a las", "menos"],
        parts: [
          { k: "s1", label: "Sentence 1: your first lesson", hint: "Mi primera clase es a las …", start: "Mi primera clase es a las " },
          { k: "s2", label: "Sentence 2: one lesson and its time", hint: "A las … tengo …", start: "A las " },
          { k: "s3", label: "Sentence 3: when lessons end", hint: "Las clases terminan a las …", start: "Las clases terminan a las " },
        ],
      },
      { t: "check" },
      { t: "learn", pic: "🎉", text: "Well done! Es la una, son las dos. After half past: next hour + menos.", more: "And 'at' = a las (a la una). Next time: endings that match." },
    ],
  },

  // ───────────────────────────── Fri 18 Dec ─────────────────────────────
  {
    id: "spa-5",
    subject: "spanish",
    day: "2026-12-21",
    title: "Endings that match",
    pic: "🎭",
    goal: "Make describing words match, and use one verb only",
    skills: {
      "s-subjects": "I can name school subjects in Spanish",
      "v-endings": "I can make describing words end in -o or -a",
      "a-plural": "I can make describing words plural: -os, -as, -es",
      "a-verb": "I can use one verb that matches: soy, es or son",
      "s-opinions": "I can give an opinion and a reason, in Spanish only",
    },
    steps: [
      // Warm-up: el / la (round 1: música went in the el box)
      { t: "learn", pic: "🎵", text: "Quick warm-up: <b>el</b> or <b>la</b>? On Monday, música went in the el box.", more: "Words ending in -a are usually la words: <b>la música</b>. Words ending in -o are usually el words: el teatro." },
      {
        t: "sort", skill: "s-subjects",
        q: "Is it an <b>el</b> word or a <b>la</b> word?",
        bins: ["el", "la"],
        items: [
          { x: "música", b: 1, why: "It ends in -a: la música." },
          { x: "dibujo", b: 0, why: "It ends in -o: el dibujo (art, drawing)." },
          { x: "informática", b: 1, why: "It ends in -a: la informática." },
          { x: "francés", b: 0, why: "Languages are el words: el francés." },
          { x: "tecnología", b: 1, why: "It ends in -a: la tecnología." },
          { x: "arte", b: 0, why: "el arte. Learn this one by heart." },
          { x: "clase", b: 1, why: "la clase. Learn this one by heart." },
          { x: "uniforme", b: 0, why: "el uniforme. Learn this one by heart." },
        ],
      },
      {
        t: "type", skill: "s-subjects",
        q: "Type <b>music</b> in Spanish, with el or la.",
        ans: { es: ["la música"] },
        hint: "It ends in -a.",
        why: "Música ends in -a: la música. (Accent on the ú.)",
        notes: { "el musica": "Música ends in -a, so it is a la word: la música.", "el música": "Música ends in -a, so it is a la word: la música." },
      },

      // -o / -a
      { t: "learn", pic: "👤", text: "Big idea: a describing word copies its noun, like a shadow.", more: "Ask two questions: el or la? One, or more than one?" },
      { t: "learn", pic: "👨‍🏫 👩‍🏫", text: "el word → <b>-o</b> · la word → <b>-a</b>", more: "el profesor simpátic<b>o</b> · la profesora simpátic<b>a</b>" },
      {
        t: "mcq", skill: "v-endings",
        q: "<i>La informática es ___.</i> (fun)",
        c: ["divertida", "divertido", "divertidos", "divertidas"], a: 0,
        why: "La informática is a la word, so the ending is -a: divertida.",
        notes: { "divertido": "-o is for el words. La informática needs -a.", "divertidos": "-os is for more than one el word. There is one subject.", "divertidas": "-as is for more than one. There is one subject: divertida." },
      },
      {
        t: "type", skill: "v-endings",
        q: "<i>La directora es ______.</i> (tall)",
        ans: { es: ["alta"] },
        hint: "Tall = alto or alta. Directora is a la word.",
        why: "La directora → -a: alta.",
        notes: { "alto": "Directora is a la word (a woman), so the ending is -a: alta." },
      },
      {
        t: "type", skill: "v-endings",
        q: "<i>La comida es ______.</i> (good)",
        ans: { es: ["buena"] },
        hint: "Good = bueno or buena. Comida ends in -a.",
        why: "La comida → -a: buena.",
        notes: { "bueno": "Comida is a la word, so the ending is -a: buena." },
      },
      {
        t: "type", skill: "v-endings",
        q: "Type the ending only: <i>El uniforme es aburrid__</i>",
        ans: { es: ["o"] },
        hint: "Uniforme ends in -e. Is it el or la?",
        why: "El uniforme is an el word, so: aburrido.",
        notes: { "a": "Uniforme is an el word (el uniforme), so the ending is -o." },
      },

      // Plurals -os / -as
      { t: "learn", pic: "👥", text: "More than one? Add <b>-s</b>.", more: "-o → <b>-os</b>: los profesores simpáticos · -a → <b>-as</b>: las clases divertidas" },
      {
        t: "sort", skill: "a-plural",
        q: "Which ending for <b>aburrid__</b>?",
        bins: ["-o", "-a", "-os", "-as"],
        items: [
          { x: "el profesor", b: 0, why: "One el word: aburrido." },
          { x: "la profesora", b: 1, why: "One la word: aburrida." },
          { x: "los profesores", b: 2, why: "More than one, los: aburridos." },
          { x: "las profesoras", b: 3, why: "More than one, las: aburridas." },
          { x: "la clase", b: 1, why: "One la word: aburrida." },
          { x: "las clases", b: 3, why: "More than one, las: aburridas." },
          { x: "el libro", b: 0, why: "One el word: aburrido." },
          { x: "los libros", b: 2, why: "More than one, los: aburridos." },
        ],
      },
      {
        t: "type", skill: "a-plural",
        q: "Type the ending only: <i>Las clases son divertid__</i>",
        ans: { es: ["as"] },
        hint: "Two questions: el or la? One or more?",
        why: "Las clases = la word + more than one: divertidas.",
        notes: { "os": "Clases is a la word: -as, not -os.", "a": "There is more than one class, so add -s: -as." },
      },
      {
        t: "type", skill: "a-plural",
        q: "<i>Los libros son ______.</i> (new)",
        ans: { es: ["nuevos"] },
        hint: "New = nuevo / nueva. Los = el word, more than one.",
        why: "Los libros = el word + more than one: nuevos.",
        notes: { "nuevo": "There is more than one book, so add -s: nuevos.", "nuevas": "Libros is an el word (los libros): -os." },
      },
      {
        t: "mcq", skill: "a-plural",
        q: "<i>Mis compañeras son ___.</i> (compañeras = girl classmates)",
        c: ["simpáticas", "simpáticos", "simpática", "simpático"], a: 0,
        why: "Compañeras = girls, more than one: simpáticas.",
        notes: { "simpáticos": "-os is for boys or a mixed group. Compañeras are all girls: -as.", "simpática": "There is more than one, so add -s.", "simpático": "Two changes: girls (-a) and more than one (-s): simpáticas." },
      },

      // -e and consonant endings
      { t: "learn", pic: "✋", text: "Words ending in -e or a consonant stay the same for el and la.", more: "el inglés es útil · la historia es útil · el arte es interesante · la música es interesante" },
      { t: "learn", pic: "➕", text: "More than one: -e adds <b>-s</b>. A consonant adds <b>-es</b>.", more: "interesante → interesantes · fácil → fáciles · difícil → difíciles · útil → útiles" },
      {
        t: "mcq", skill: "a-plural",
        q: "<i>Las ciencias son ___.</i>",
        c: ["interesantes", "interesante", "interesantas", "interesantos"], a: 0,
        why: "Interesante ends in -e, so for more than one just add -s: interesantes.",
        notes: { "interesante": "Las ciencias is more than one, so add -s.", "interesantas": "Words ending in -e do not change to -a. Just add -s.", "interesantos": "Words ending in -e do not change to -o. Just add -s." },
      },
      {
        t: "type", skill: "a-plural",
        q: "<i>Los exámenes son ______.</i> (easy)",
        ans: { es: ["fáciles"] },
        hint: "Fácil ends in a consonant. More than one: add -es.",
        why: "Fácil → fáciles. Keep the accent on the á.",
        notes: { "facil": "There is more than one exam, so add -es: fáciles.", "fácil": "There is more than one exam, so add -es: fáciles.", "facils": "A consonant ending adds -es, not -s: fáciles." },
      },
      {
        t: "type", skill: "v-endings",
        q: "<i>El arte es ______.</i> (useful)",
        ans: { es: ["útil"] },
        hint: "Useful = útil. One subject.",
        why: "One subject, and útil does not change for el or la: El arte es útil.",
        notes: { "utiles": "There is only one subject, so no -es: útil.", "útiles": "There is only one subject, so no -es: útil." },
      },

      // One verb only
      { t: "learn", pic: "☝️", text: "Big idea 2: one verb in each sentence. Never two together.", more: "✗ Es soy alumno. ✓ <b>Soy alumno.</b>" },
      { t: "learn", pic: "🙋 👦 👥", text: "Pick the verb for WHO: <b>soy</b> = I am · <b>es</b> = he / she / it is · <b>son</b> = they are", more: "Soy simpático. La clase es divertida. Las clases son divertidas." },
      {
        t: "sort", skill: "a-verb",
        q: "Which verb: soy, es or son?",
        bins: ["soy", "es", "son"],
        items: [
          { x: "Yo ___ alumno.", b: 0, why: "Yo = I: soy." },
          { x: "La música ___ divertida.", b: 1, why: "One thing (it): es." },
          { x: "Las clases ___ largas.", b: 2, why: "More than one (they): son." },
          { x: "Yo no ___ estricto.", b: 0, why: "Yo = I: Yo no soy estricto." },
          { x: "Mi profesor ___ estricto.", b: 1, why: "One person (he): es." },
          { x: "Las matemáticas ___ difíciles.", b: 2, why: "Las matemáticas is plural: son." },
          { x: "Mis amigos ___ divertidos.", b: 2, why: "More than one (they): son." },
        ],
      },
      {
        t: "mcq", skill: "a-verb",
        q: "Which sentence is correct?",
        c: ["Soy muy simpático.", "Es soy muy simpático.", "Soy es muy simpático.", "Yo es muy simpático."], a: 0,
        why: "One verb only. I am = soy: Soy muy simpático.",
        notes: { "Es soy muy simpático.": "Two verbs together. Take out es.", "Soy es muy simpático.": "Two verbs together. Take out es.", "Yo es muy simpático.": "es = he or she is. With yo, use soy." },
      },
      {
        t: "type", skill: "a-verb",
        q: "Fix it: <i>Es soy alumno.</i> Type the correct sentence.",
        ans: { es: ["soy alumno", "yo soy alumno"] },
        hint: "Take out one verb. Which one means I am?",
        why: "One verb only: Soy alumno.",
        notes: { "es alumno": "es = he or she is. For I am: Soy alumno.", "es soy alumno": "That still has two verbs. Take out es: Soy alumno." },
      },
      {
        t: "type", skill: "a-verb",
        q: "Fix the verb: <i>Las clases <b>es</b> largas.</i> Type the right verb only.",
        ans: { es: ["son"] },
        hint: "Las clases = they.",
        why: "Las clases is more than one, so: Las clases son largas.",
        notes: { "soy": "soy = I am. For more than one: son.", "es": "es is for one thing. Las clases is more than one: son." },
      },
      {
        t: "mcq", skill: "a-plural",
        q: "Pick the correct sentence.",
        c: ["Las clases son aburridas.", "Las clases es aburridas.", "Las clases son aburridos.", "Las clases son aburrida."], a: 0,
        why: "More than one class: son, and la word + plural: aburridas.",
        notes: { "Las clases es aburridas.": "es is for one thing. For las clases: son.", "Las clases son aburridos.": "Clases is a la word: -as.", "Las clases son aburrida.": "More than one class, so add -s: aburridas." },
      },
      {
        t: "order", skill: "a-plural",
        q: "Build the sentence: <i>My teachers are nice but strict.</i>",
        items: ["Mis profesores", "son", "simpáticos", "pero", "estrictos"],
        why: "Mis profesores son simpáticos pero estrictos. More than one, el word: son, -os, -os.",
      },
      {
        t: "write", skill: "s-opinions",
        q: "Write 3 sentences in Spanish about your subjects and teachers. Make every ending match.",
        coach: {
          kind: "es",
          facts: [
            "Task: 3 sentences: one subject with es, one plural subject or group with son, and one teacher. Each needs a describing word with the right ending.",
            "One thing uses es: el arte es divertido; la historia es interesante.",
            "More than one uses son: las matemáticas son difíciles; las ciencias son interesantes; mis compañeros son simpáticos.",
            "Endings: el word -o, la word -a, plural -os / -as. Words ending in -e add -s (interesantes); consonants add -es (fáciles, difíciles, útiles).",
            "Teacher: el profesor es simpático / estricto; la profesora es simpática / estricta.",
            "One verb only in each part of the sentence: never es soy or soy es.",
            "Spanish only. Linking words: y, pero, también, porque.",
          ],
          model: "La historia es interesante pero un poco difícil. Las matemáticas son útiles porque son importantes. Mi profesora de inglés es simpática y divertida.",
        },
        keys: ["es", "son"],
        parts: [
          { k: "s1", label: "Sentence 1: one subject + es", hint: "La historia es … / El arte es …" },
          { k: "s2", label: "Sentence 2: a plural subject + son", hint: "Las matemáticas son … / Las ciencias son …" },
          { k: "s3", label: "Sentence 3: a teacher", hint: "Mi profesor / profesora de … es …", start: "Mi " },
        ],
      },
      { t: "check" },
      { t: "learn", pic: "🎉", text: "Brilliant! Ask: el or la? One or more? Then pick one verb: soy, es or son.", more: "Next time: comparing subjects and schools." },
    ],
  },

  // ───────────────────────────── Mon 21 Dec ─────────────────────────────
  {
    id: "spa-6",
    subject: "spanish",
    day: "2026-12-22",
    title: "Comparing subjects and schools",
    pic: "⚖️",
    goal: "Compare with más … que, menos … que and tan … como",
    skills: {
      "s-time": "I can read and say the time in Spanish",
      "r-compare": "I can compare with más … que and menos … que",
      "c-tan": "I can say 'as … as' with tan … como",
      "v-endings": "I can make describing words end in -o or -a",
      "r-detail": "I can find key details: times, opinions and reasons",
    },
    passages: {
      p1:
        "<b>🏫 Dos colegios</b><br><i>Un blog de Diego, 13 años</i><br><br>" +
        "🆕 Este año tengo un colegio nuevo. Mi colegio nuevo es más grande que mi colegio antiguo. Hay más alumnos y hay una piscina. 🏊<br><br>" +
        "🕘 En mi colegio antiguo, las clases empiezan a las nueve. En mi colegio nuevo, empiezan a las ocho menos cuarto. ¡Es muy temprano! 😴<br><br>" +
        "👕 En los dos colegios hay uniforme. El uniforme nuevo es tan aburrido como el uniforme antiguo.<br><br>" +
        "🎭 Mi asignatura favorita es el teatro porque es creativo. Para mí, el teatro es más divertido que la música. " +
        "Las matemáticas son menos difíciles en mi colegio nuevo porque el profesor explica muy bien.<br><br>" +
        "😊 Mi colegio antiguo es más tranquilo, pero mi colegio nuevo es más interesante.<br><br>" +
        "<i>Help: antiguo = old (the one before) · la piscina = pool · empiezan = they start · temprano = early · tranquilo = calm</i>",
    },
    steps: [
      // Warm-up: telling the time, quarter to and es la una (round 1 gap)
      { t: "learn", pic: "🕒", text: "Quick warm-up: quarter to. It tripped you up last week.", more: "Go to the NEXT hour and take away: 10:45 = las once menos cuarto." },
      {
        t: "mcq", skill: "s-time", pic: clock(10, 45, "A clock showing quarter to eleven"),
        q: "¿Qué hora es?",
        c: ["Son las once menos cuarto", "Son las diez menos cuarto", "Son las diez y cuarto", "Son las once y cuarto"], a: 0,
        why: "The short hand is nearly at 11, with a quarter left: las once menos cuarto.",
        notes: { "Son las diez menos cuarto": "That is 9:45. Menos counts back from the NEXT hour: once.", "Son las diez y cuarto": "That is 10:15. The long hand would be on 3.", "Son las once y cuarto": "That is 11:15. It is not eleven yet." },
      },
      {
        t: "type", skill: "s-time", pic: clock(1, 30, "A clock showing half past one"),
        q: "¿Qué hora es? Type the time.",
        ans: { es: ["es la una y media", "es la una y treinta"] },
        hint: "The hour is una: just one.",
        why: "Half past one: Es la una y media.",
        notes: { "son las una y media": "Una is just one, so use es la: Es la una y media.", "son las dos y media": "The short hand is between 1 and 2, so the hour is still una." },
      },

      // más / menos … que
      { t: "learn", pic: "⚖️", text: "Big idea: compare two things.", more: "<b>más … que</b> = more … than · <b>menos … que</b> = less … than" },
      { t: "learn", pic: "👆", text: "The FIRST thing named is the one that is more (or less).", more: "<b>La historia</b> es más difícil que la informática. → History is the harder one." },
      {
        t: "mcq", skill: "r-compare",
        q: "<b>El inglés es más fácil que el francés.</b> Which one is easier?",
        c: ["English", "French", "Both the same"], a: 0,
        why: "El inglés comes first, and it is más fácil (easier).",
        notes: { "French": "The first thing named (el inglés) is the one that is más fácil.", "Both the same": "más … que means more … than, so they are not the same." },
      },
      {
        t: "mcq", skill: "r-compare",
        q: "<b>La geografía es menos aburrida que la historia.</b> Which one is MORE boring?",
        c: ["History", "Geography", "Both the same"], a: 0,
        why: "Geography is LESS boring, so history is the more boring one.",
        notes: { "Geography": "menos = less. Geography is less boring, so history is more boring.", "Both the same": "menos … que means less … than, so they are not the same." },
      },
      {
        t: "sort", skill: "r-compare",
        q: "Which one is MORE fun?",
        bins: ["el arte", "la música"],
        items: [
          { x: "El arte es más divertido que la música.", b: 0, why: "Art is more fun." },
          { x: "La música es menos divertida que el arte.", b: 0, why: "Music is less fun, so art is more fun." },
          { x: "La música es más divertida que el arte.", b: 1, why: "Music is more fun." },
          { x: "El arte es menos divertido que la música.", b: 1, why: "Art is less fun, so music is more fun." },
          { x: "La música es más aburrida que el arte.", b: 0, why: "Music is more boring, so art is more fun." },
          { x: "El arte es más aburrido que la música.", b: 1, why: "Art is more boring, so music is more fun." },
        ],
      },
      {
        t: "type", skill: "r-compare",
        q: "Fill the gap: <i>La geografía es ___ difícil que las matemáticas.</i> (less)",
        ans: { es: ["menos"] },
        hint: "less … than = ___ … que",
        why: "less … than = menos … que.",
        notes: { "mas": "más means more. Less is menos.", "más": "más means more. Less is menos." },
      },
      {
        t: "type", skill: "r-compare",
        q: "Fill the gap: <i>El arte es más divertido ___ la historia.</i> (than)",
        ans: { es: ["que"] },
        hint: "más … ___",
        why: "más … que = more … than.",
        notes: { "como": "como goes with tan (as … as). With más, use que.", "de": "With más, use que: más divertido que." },
      },

      // ending matches the first thing
      { t: "learn", pic: "🎯", text: "The ending matches the FIRST thing.", more: "<b>La</b> música es más divertid<b>a</b> que el inglés. · <b>El</b> inglés es más divertid<b>o</b> que la música." },
      {
        t: "mcq", skill: "v-endings",
        q: "<i>La historia es más ___ que el arte.</i> (boring)",
        c: ["aburrida", "aburrido", "aburridas", "aburridos"], a: 0,
        why: "The first thing is la historia, a la word: aburrida.",
        notes: { "aburrido": "The ending matches the FIRST thing, la historia: -a.", "aburridas": "There is one subject, so no -s.", "aburridos": "La historia is one la word: aburrida." },
      },
      {
        t: "type", skill: "v-endings",
        q: "Type the ending only: <i>Las ciencias son más interesant__ que la geografía.</i>",
        ans: { es: ["es"] },
        hint: "Las ciencias = more than one. Interesante ends in -e.",
        why: "Las ciencias is more than one: interesante + s = interesantes.",
        notes: { "e": "Las ciencias is more than one, so add -s: interesantes.", "as": "Interesante ends in -e: just add -s. Interesantes, not interesantas.", "a": "Interesante does not change to -a. Las ciencias needs interesantes." },
      },
      {
        t: "order", skill: "r-compare",
        q: "Build the sentence: <i>Maths is less boring than geography.</i>",
        items: ["Las matemáticas", "son", "menos aburridas", "que", "la geografía"],
        why: "Las matemáticas son menos aburridas que la geografía. Plural la word first, so son and -as.",
      },

      // tan … como
      { t: "learn", pic: "🟰", text: "The same? Use <b>tan … como</b> (as … as).", more: "El arte es tan divertido como la música. = Art is as fun as music." },
      {
        t: "mcq", skill: "c-tan",
        q: "<b>El inglés es tan útil como el español.</b> What does it mean?",
        c: ["English is as useful as Spanish", "English is more useful than Spanish", "English is less useful than Spanish"], a: 0,
        why: "tan … como = as … as. They are equally useful.",
        notes: { "English is more useful than Spanish": "More … than would be más … que.", "English is less useful than Spanish": "Less … than would be menos … que." },
      },
      {
        t: "type", skill: "c-tan",
        q: "Fill the gap: <i>La música es tan divertida ___ el arte.</i> (as)",
        ans: { es: ["como"] },
        hint: "tan … ___",
        why: "tan … como = as … as.",
        notes: { "que": "With tan, use como: tan … como. Que goes with más and menos." },
      },
      {
        t: "sort", skill: "c-tan",
        q: "Which pattern?",
        bins: ["más … que", "menos … que", "tan … como"],
        items: [
          { x: "more boring than", b: 0, why: "more … than = más … que: más aburrido que." },
          { x: "less difficult than", b: 1, why: "less … than = menos … que: menos difícil que." },
          { x: "as easy as", b: 2, why: "as … as = tan … como: tan fácil como." },
          { x: "more useful than", b: 0, why: "more … than = más … que: más útil que." },
          { x: "as interesting as", b: 2, why: "as … as = tan … como: tan interesante como." },
          { x: "less fun than", b: 1, why: "less … than = menos … que: menos divertido que." },
        ],
      },

      // Reading: two schools
      { t: "learn", pic: "📰", text: "Now read Diego's blog about two schools.", more: "Title and emoji first. Then use the help line at the bottom." },
      {
        t: "mcq", skill: "r-detail", p: "p1",
        q: "What is the blog mostly about?",
        c: ["His two schools", "His favourite subject", "His school uniform", "His maths teacher"], a: 0,
        why: "The title is Dos colegios (two schools), and almost every line compares them.",
        notes: { "His favourite subject": "Drama is only one line. The title says Dos colegios.", "His school uniform": "The uniform is only one line. The title says Dos colegios.", "His maths teacher": "The teacher is only one detail. The title says Dos colegios." },
      },
      {
        t: "mcq", skill: "r-compare", p: "p1",
        q: "Which school is bigger?",
        c: ["The new one", "The old one", "Both the same"], a: 0,
        why: "Mi colegio nuevo es más grande que mi colegio antiguo: the new one is bigger.",
        notes: { "The old one": "The first thing named, mi colegio nuevo, is más grande.", "Both the same": "más grande que means bigger than, not the same." },
      },
      {
        t: "mcq", skill: "r-detail", p: "p1",
        q: "What time do lessons start at the NEW school?",
        c: ["7:45", "8:45", "9:00", "8:15"], a: 0,
        why: "a las ocho menos cuarto = a quarter to eight = 7:45.",
        notes: { "8:45": "8:45 would be las nueve menos cuarto. Menos counts back from ocho: 7:45.", "9:00": "9:00 is the OLD school.", "8:15": "8:15 would be ocho y cuarto. He says ocho menos cuarto." },
      },
      {
        t: "sort", skill: "r-detail", p: "p1",
        q: "True or false?",
        bins: ["True", "False"],
        items: [
          { x: "The new school has a pool.", b: 0, why: "hay una piscina = there is a pool." },
          { x: "Lessons start earlier at the old school.", b: 1, why: "The old school starts at 9:00, the new one at 7:45. The new one is earlier." },
          { x: "Diego thinks both uniforms are boring.", b: 0, why: "tan aburrido como = as boring as. Both are boring." },
          { x: "Diego thinks music is more fun than drama.", b: 1, why: "el teatro es más divertido que la música: drama is more fun." },
          { x: "Maths is less difficult at the new school.", b: 0, why: "menos difíciles en mi colegio nuevo = less difficult at the new school." },
          { x: "The old school is calmer.", b: 0, why: "Mi colegio antiguo es más tranquilo = the old school is calmer." },
        ],
      },
      {
        t: "type", skill: "c-tan", p: "p1",
        q: "Copy the Spanish for <b>as boring as</b> from the blog.",
        ans: { es: ["tan aburrido como"] },
        hint: "Look at the 👕 line.",
        why: "tan aburrido como = as boring as.",
        notes: { "mas aburrido que": "That would be 'more boring than'. Look for tan … como in the 👕 line." },
      },
      {
        t: "mcq", skill: "r-detail", p: "p1",
        q: "Why is drama Diego's favourite subject?",
        c: ["It is creative", "It is easy", "It is useful", "It is interesting"], a: 0,
        why: "porque es creativo = because it is creative.",
        notes: { "It is easy": "Easy is fácil. Look after porque in the 🎭 line.", "It is useful": "Useful is útil. Look after porque in the 🎭 line.", "It is interesting": "Interesting is interesante. Look after porque in the 🎭 line." },
      },
      {
        t: "type", skill: "r-compare", p: "p1",
        q: "Fill the gap from the blog: <i>Mi colegio antiguo es ___ tranquilo.</i>",
        ans: { es: ["más"] },
        hint: "Look at the 😊 line.",
        why: "Mi colegio antiguo es más tranquilo: the old school is calmer (more calm).",
        notes: { "menos": "Read the 😊 line again: the old school is MORE calm, más tranquilo." },
      },
      {
        t: "write", skill: "r-compare",
        q: "Compare two of YOUR school subjects in Spanish. Give a reason with porque.",
        coach: {
          kind: "es",
          facts: [
            "Task: 2 or 3 sentences comparing two of his own school subjects. Sentence 1: más … que with a reason (porque). Sentence 2: menos … que. Sentence 3 (extra): tan … como.",
            "Patterns: El arte es más divertido que la historia porque es creativo. Las matemáticas son menos aburridas que la geografía. El inglés es tan útil como el español.",
            "más … que and menos … que use que. tan … como uses como.",
            "The ending matches the FIRST subject: la música es más divertida…; el inglés es más divertido…; las ciencias son más interesantes…",
            "Plural subjects use son: las matemáticas son…, las ciencias son…",
            "Useful words: interesante, divertido / divertida, aburrido / aburrida, difícil, fácil, útil, creativo / creativa.",
            "One verb only (es or son), never two together. Spanish only.",
          ],
          model: "Para mí, el arte es más divertido que la historia porque es creativo. Las matemáticas son menos aburridas que la geografía. El inglés es tan útil como el español.",
        },
        keys: ["más", "que", "porque"],
        parts: [
          { k: "s1", label: "Sentence 1: más … que + porque", hint: "El arte es más … que … porque …", start: "Para mí, " },
          { k: "s2", label: "Sentence 2: menos … que", hint: "La … es menos … que …" },
          { k: "s3", label: "Sentence 3: tan … como", hint: "El … es tan … como …" },
        ],
      },
      { t: "check" },
      { t: "learn", pic: "🏆", text: "Great comparing! más … que, menos … que, tan … como.", more: "Remember: the FIRST thing named is the one that is more, less or the same." },
    ],
  },
];
