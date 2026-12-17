# Holiday Practice: how an activity is written

One activity = one subject, one day, about 20 minutes (roughly 18 to 26 steps, at least 12 of them questions).
Each subject file is an ES module: `content/r1/<subject>.js` with `export default [activity, activity, activity]`.

```js
export default [{
  id: "sci-1",                 // <subject short>-<n>, unique: sci, hum, eng, mat, spa
  subject: "science",          // science | humanities | english | maths | spanish
  day: "2026-12-14",           // the date it is set for (Dubai)
  title: "What the test marks",// short, plain
  pic: "🔬",                   // one emoji for the card
  goal: "Know the four things the science test marks",   // one line, shown on the card
  skills: {                    // 3 to 5 skills; every question names one. Each line is an "I can" sentence.
    "d-strands": "I can name the four things the test marks",
    "d-pros-cons": "I can find a good and a bad side",
  },
  passages: { p1: "<b>Title</b><br>Short text..." },  // optional: texts that questions show above them (reading)
  steps: [ /* screens, in order */ ]
}]
```

## Step types (one idea per screen, one short line, one tap where possible)

- `{t:"learn", pic:"🦴", text:"One short line.", more:"Optional second short line."}`
  Teaching card. Keep text under about 25 words. `pic` is an emoji or a small inline `<svg>` string.
- `{t:"mcq", skill, q:"Question?", c:["right?", "...", "..."], a:0, why:"Why the right one is right.", notes:{"wrong choice text":"Why that one is wrong."}, p:"p1", pic}`
  Multiple choice, 3 or 4 choices. Choices are shuffled by the engine, so position never matters.
  `a` is the index of the right choice in `c` as written. Choices must be similar in length and style:
  the right answer must NOT be the longest or most detailed one. Give a note for each likely wrong choice.
  `p` (optional) names a passage shown above the question.
- `{t:"sort", skill, q:"Weather or climate?", bins:["Weather","Climate"], items:[{x:"Rain today", b:0, why:"..."}, ...]}`
  One item at a time, he taps the bin. 4 to 8 items. `why` optional per item (shown when wrong).
- `{t:"order", skill, q:"Put the steps in order.", items:["first","second","third","fourth"], why:"..."}`
  Items given in the RIGHT order; the engine shuffles them. 3 to 5 items.
- `{t:"type", skill, q:"Simplify 3x + 2x", ans:{expr:"5x", simp:true}, why:"...", hint:"...", notes:{"5x^2":"Adding like terms keeps the power the same."}}`
  Short typed answer. `ans` is one of:
  `{num: 12}` a number; `{expr:"3x+6", simp:true}` an algebra expression (checked by value, simp = must be simplified);
  `{words:["calcium"]}` a key word (small spelling slips accepted); `{es:["estudio matemáticas", "..."]}` Spanish
  (accents and capitals forgiven, but a missing accent is pointed out). `notes` keys are typed wrong answers.
- `{t:"work", skill, q:"Expand and simplify 3(x + 2) + 2(x − 1). Write one line at a time.", start:"3(x+2)+2(x-1)", ans:{expr:"5x+4", simp:true}, lines:2, why:"...", hint:"..."}`
  Maths working: he types his working one line per box (at least `lines` lines, then the answer). The engine checks that
  every line is still equal to `start`, so it can show him exactly which line the slip happened on. Use for multi-step algebra.
- `{t:"write", skill, q:"Question he answers in writing", coach:{kind:"peel"|"pe"|"explain"|"lit"|"es", facts:["fact card line", ...], model:"model answer (never shown)"}, parts:[{k:"point", label:"Point", hint:"Answer the question in one sentence."}, ...]}`
  - The parts come one at a time ("Step 1 of 4"), each with its hint. Give a part `start:"Sentence starter "` to put in the box when he reaches it; he can change it, and the part only counts once he has added his own words. Point/pe/lit writing gets "For example, ", "This shows that " and "Overall, " for evidence, explain and link unless a part gives its own `start` (`start:""` gives none).
  - Optional `keys:["key words", "from the question"]` on the step: shown by the point box and ticked off as he uses them.
  - The coach check stays off until his writing has changed since the last check (two checks at most).
  Written answer marked by the site's AI writing coach against a fixed rubric. Use at most 2 per activity.
  Kinds: `pe` (Point, Evidence), `peel` (Point, Evidence, Explain, Link: science and humanities),
  `explain` (one explanation sentence), `lit` (English: Point, Evidence = quote or detail from the novel, Explain, Link),
  `es` (Spanish sentences: does the task, Spanish only, verbs and endings).
  The facts card must hold everything needed to judge it (for `lit`: what happens in the novel at that point).
- `{t:"check"}` marks where the fix-up starts: the engine then repeats every question he missed first time
  in this activity (once). Put it near the end, before the last `learn` step. Optional; if absent the engine adds it at the end.

## Rules (from Rudi's learning design rules)
- Big idea and the why before the procedure. Teach (learn) then check (question), in small chunks: 1 to 2 learn cards, then 2 to 4 questions.
- Low working memory: short lines, plain words, one thing per screen, concrete and visual (emoji/SVG).
- Every question gets a `why`; every likely wrong answer gets a note that names the misconception kindly.
- Mix question types: no more than 4 mcq in a row.
- Facts must be accurate. If unsure of a fact, leave it out.
- British spelling. No mention of TLAG or GEMS anywhere.

## Tests (`test: true`)

A test is an activity with `test: true`, set for a test day (the first is Friday 18 December, files in `content/t1/`).
The engine runs it differently on the first pass: one go per question, no right/wrong, no notes, no hints and no AI nudge
("Answer saved." instead), a clock in the bar, and a written answer is handed in with one coach check whose lines show on the
end screen. Then the mark, then every question he missed comes back once with the usual feedback (two tries, `why`, `notes`, `hint`).
- Id `<subject short>-t<n>` (sci-t1). Title starts "Week 1 test:". About 20 minutes: 15 to 20 questions, at most one `write`.
- Start with one `learn` card that says how the test works. `learn` cards inside a test are section headings only: no teaching.
- New questions on the same skills as the week's activities (reuse their skill keys so results compare), never copies.
- Still give every question its `why`, `notes` and (for typed answers) `hint`: the fix-up uses them.
- End with `{t:"check"}` and one last `learn` card.
