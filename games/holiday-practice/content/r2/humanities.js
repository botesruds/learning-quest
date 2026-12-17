// Round 2, Individuals and Societies: "Analysing Climate and Biomes" (exam Wed 6 Jan).
// Three activities: biomes and their climates, describing and comparing climate graphs, biomes as systems and human impact.
// Every activity has wait: 5 (answers wait 5 seconds on each new screen), because he rushed hum-1 in 4 minutes.

/* ---------- small inline SVG pictures (climate graph helper copied from round 1, extended for below-zero temperatures) ---------- */
const FONT = 'font-family="system-ui,-apple-system,Segoe UI,sans-serif"';
const MONTHS = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];
const MON3 = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const neg = v => String(v).replace("-", "−");

// Climate graph: red line = temperature (LEFT axis, tMin to tMax °C), blue bars = rainfall (RIGHT axis, 0 to rainMax mm).
// focus "temp" or "rain" fades the other part. Every graph says "Rounded example data" under its title.
function climateGraph(title, temp, rain, o = {}) {
  const { rainMax = 400, focus, tMin = 0, tMax = 40 } = o;
  const span = tMax - tMin;
  const W = 440, H = 320, L = 54, R = 62, T = 56, B = 42, pw = W - L - R, ph = H - T - B;
  const x = i => L + pw * (i + 0.5) / 12;
  const yt = v => T + ph * (1 - (v - tMin) / span);
  const yr = v => T + ph * (1 - v / rainMax);
  const dimT = focus === "rain" ? 0.2 : 1, dimR = focus === "temp" ? 0.2 : 1;
  let s = `<svg viewBox="0 0 ${W} ${H}" width="100%" style="max-width:560px" role="img" aria-label="Climate graph: ${title}, rounded example data" ${FONT}>`;
  s += `<text x="${W / 2}" y="24" text-anchor="middle" font-size="18" font-weight="700" fill="#141C2B">${title}</text>`;
  s += `<text x="${W / 2}" y="42" text-anchor="middle" font-size="12" fill="#55617A">Rounded example data</text>`;
  for (let v = tMin; v <= tMax; v += 5) {
    const y = yt(v).toFixed(1), major = (v - tMin) % 10 === 0;
    const stroke = v === 0 && tMin < 0 ? "#8A94A6" : major ? "#D5DCE6" : "#EEF2F7";
    s += `<line x1="${L}" x2="${L + pw}" y1="${y}" y2="${y}" stroke="${stroke}" stroke-width="${v === 0 && tMin < 0 ? 1.5 : 1}"/>`;
    s += `<text x="${L - 7}" y="${(+y + 4.5).toFixed(1)}" text-anchor="end" font-size="13" fill="#B81E33" opacity="${dimT}">${neg(v)}</text>`;
    if (major) s += `<text x="${L + pw + 7}" y="${(+y + 4.5).toFixed(1)}" font-size="13" fill="#1F5FAF" opacity="${dimR}">${Math.round(rainMax * (v - tMin) / span)}</text>`;
  }
  const bw = pw / 12 * 0.7;
  rain.forEach((v, i) => {
    s += `<rect x="${(x(i) - bw / 2).toFixed(1)}" y="${yr(v).toFixed(1)}" width="${bw.toFixed(1)}" height="${(T + ph - yr(v)).toFixed(1)}" fill="#4A90E2" opacity="${dimR}"/>`;
  });
  s += `<polyline points="${temp.map((v, i) => x(i).toFixed(1) + "," + yt(v).toFixed(1)).join(" ")}" fill="none" stroke="#D7263D" stroke-width="3" opacity="${dimT}"/>`;
  temp.forEach((v, i) => { s += `<circle cx="${x(i).toFixed(1)}" cy="${yt(v).toFixed(1)}" r="4" fill="#D7263D" opacity="${dimT}"/>`; });
  MONTHS.forEach((m, i) => { s += `<text x="${x(i).toFixed(1)}" y="${T + ph + 20}" text-anchor="middle" font-size="14" fill="#141C2B">${m}</text>`; });
  s += `<line x1="${L}" x2="${L}" y1="${T}" y2="${T + ph}" stroke="#B81E33" stroke-width="2" opacity="${dimT}"/>`;
  s += `<line x1="${L + pw}" x2="${L + pw}" y1="${T}" y2="${T + ph}" stroke="#1F5FAF" stroke-width="2" opacity="${dimR}"/>`;
  s += `<line x1="${L}" x2="${L + pw}" y1="${T + ph}" y2="${T + ph}" stroke="#141C2B"/>`;
  s += `<text transform="translate(16 ${T + ph / 2}) rotate(-90)" text-anchor="middle" font-size="13" font-weight="700" fill="#B81E33" opacity="${dimT}">Temperature (°C)</text>`;
  s += `<text transform="translate(${W - 12} ${T + ph / 2}) rotate(90)" text-anchor="middle" font-size="13" font-weight="700" fill="#1F5FAF" opacity="${dimR}">Rainfall (mm)</text>`;
  return s + `</svg>`;
}

// The same numbers as a small table, so he can read exact figures.
function dataTable(d) {
  const row = (label, vals) => `<tr><th>${label}</th>${vals.map(v => `<td>${neg(v)}</td>`).join("")}</tr>`;
  return `<div class="scroll"><table style="font-size:13px"><tr><th></th>${MON3.map(m => `<th>${m}</th>`).join("")}</tr>` +
    row("°C", d.t) + row("mm", d.r) + `</table></div><p class="muted small">Rounded example data, not one real place.</p>`;
}

// Rounded example data (not one real place), January to December.
const DESERT = { t: [19, 20, 23, 27, 31, 33, 35, 36, 33, 29, 24, 21], r: [15, 20, 15, 5, 0, 0, 0, 0, 0, 0, 5, 10] };            // 70 mm, range 17
const FOREST = { t: [27, 27, 27, 28, 28, 27, 27, 27, 28, 28, 28, 27], r: [250, 270, 310, 280, 240, 120, 90, 70, 90, 130, 180, 220] }; // 2250 mm, range 1
const TUNDRA = { t: [-30, -28, -25, -16, -5, 4, 9, 7, 1, -9, -20, -26], r: [10, 10, 10, 10, 15, 25, 40, 40, 30, 20, 15, 10] };    // 235 mm, range 39
const DECID = { t: [4, 5, 7, 9, 13, 16, 18, 17, 15, 11, 7, 5], r: [80, 60, 60, 55, 55, 55, 60, 65, 70, 85, 85, 90] };             // 820 mm, range 14
const SAVANNA = { t: [24, 26, 29, 30, 29, 27, 25, 25, 26, 27, 26, 24], r: [0, 0, 5, 30, 80, 150, 220, 250, 160, 40, 5, 0] };       // 940 mm, range 6
// Mystery graphs for matching (also rounded example data).
const MYST_A = { t: [-24, -25, -21, -12, -2, 5, 9, 7, 2, -7, -16, -22], r: [12, 10, 12, 12, 15, 28, 42, 45, 30, 22, 16, 14] };    // tundra-like
const MYST_B = { t: [27, 27, 27, 26, 24, 22, 22, 24, 27, 29, 29, 28], r: [200, 180, 120, 40, 5, 0, 0, 0, 10, 50, 120, 190] };     // savanna south of the equator

const desertGraph = f => climateGraph("Hot desert", DESERT.t, DESERT.r, { rainMax: 40, focus: f });
const forestGraph = f => climateGraph("Tropical rainforest", FOREST.t, FOREST.r, { rainMax: 400, focus: f });
const tundraGraph = f => climateGraph("Tundra", TUNDRA.t, TUNDRA.r, { rainMax: 50, tMin: -30, tMax: 20, focus: f });
const decidGraph = f => climateGraph("Temperate deciduous forest", DECID.t, DECID.r, { rainMax: 100, focus: f });
const savannaGraph = f => climateGraph("Savanna", SAVANNA.t, SAVANNA.r, { rainMax: 400, focus: f });
const mystAGraph = () => climateGraph("Graph A", MYST_A.t, MYST_A.r, { rainMax: 50, tMin: -30, tMax: 20 });
const mystBGraph = () => climateGraph("Graph B", MYST_B.t, MYST_B.r, { rainMax: 400 });

// Two graphs side by side (stacked on a narrow screen).
const pairOf = (a, b) => `<div style="display:flex;flex-wrap:wrap;gap:8px"><div style="flex:1 1 280px">${a}</div><div style="flex:1 1 280px">${b}</div></div>`;
const PAIR_FIGURES = `<div class="scroll"><table style="font-size:14px">
<tr><th></th><th>Tropical rainforest</th><th>Savanna</th></tr>
<tr><th>Highest temperature</th><td>28°C</td><td>30°C (April)</td></tr>
<tr><th>Lowest temperature</th><td>27°C</td><td>24°C (Jan and Dec)</td></tr>
<tr><th>Temperature range</th><td>1°C</td><td>6°C</td></tr>
<tr><th>Total rain in a year</th><td>about 2250 mm</td><td>about 940 mm</td></tr>
<tr><th>Wettest month</th><td>March, 310 mm</td><td>August, 250 mm</td></tr>
<tr><th>Months with almost no rain</th><td>none</td><td>November to March</td></tr>
</table></div><p class="muted small">Rounded example data, not real places.</p>`;

// The rainforest nutrient cycle.
const CYCLE = `<svg viewBox="0 0 440 300" width="100%" style="max-width:520px" role="img" aria-label="Rainforest nutrient cycle: dead leaves fall, decomposers break them down fast, nutrients go into the thin soil, roots take them up and the trees grow" ${FONT}>
<defs><marker id="hum6-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="#2B3445"/></marker></defs>
<g fill="none" stroke="#2B3445" stroke-width="2.5" marker-end="url(#hum6-arrow)">
<path d="M302 38 Q352 45 354 114"/><path d="M354 186 Q352 255 304 262"/><path d="M136 262 Q88 255 86 186"/><path d="M86 114 Q88 45 136 38"/>
</g>
<g stroke="#2B3445" stroke-width="1.5">
<rect x="140" y="10" width="160" height="56" rx="10" fill="#FFE8C2"/>
<rect x="270" y="120" width="164" height="60" rx="10" fill="#E9DDF7"/>
<rect x="140" y="234" width="160" height="56" rx="10" fill="#E8D7C3"/>
<rect x="6" y="120" width="164" height="60" rx="10" fill="#CDEBC5"/>
</g>
<g font-size="14" fill="#141C2B" text-anchor="middle">
<text x="220" y="33" font-weight="700">🍂 Dead leaves fall</text><text x="220" y="53">to the forest floor</text>
<text x="352" y="145" font-weight="700">🍄 Decomposers</text><text x="352" y="166">break them down fast</text>
<text x="220" y="257" font-weight="700">🟫 Nutrients go</text><text x="220" y="277">into the thin soil</text>
<text x="88" y="145" font-weight="700">🌳 Roots take</text><text x="88" y="166">them up quickly</text>
</g>
<text x="220" y="146" text-anchor="middle" font-size="13" fill="#55617A">Hot + wet</text>
<text x="220" y="164" text-anchor="middle" font-size="13" fill="#55617A">= a fast cycle</text>
</svg>`;

export default [
  /* =====================================================================
     4. What is a biome?
     ===================================================================== */
  {
    id: "hum-4",
    subject: "humanities",
    day: "2026-12-17",
    title: "Five biomes",
    pic: "🌍",
    goal: "Know five biomes: their climate, plants, animals and adaptations",
    skills: {
      "wc-sort": "I can tell a weather fact from a climate fact",
      "c-factors": "I can name the factors that affect climate",
      "b-vocab": "I can use the words biome, vegetation, biotic, abiotic and adaptation",
      "b-climate": "I can describe the climate of five biomes",
      "b-adapt": "I can explain how a plant or animal is adapted to its biome",
      "g-pattern": "I can spot the rain pattern and match a graph to a biome",
    },
    wait: 5,
    passages: {
      savanna: savannaGraph(),
      tundra: tundraGraph(),
      mystA: mystAGraph(),
      mystB: mystBGraph(),
    },
    steps: [
      // Warm-up from Monday (hum-1): he put Dubai climate facts under weather, and Temperature as a climate factor.
      { t: "learn", pic: "🔁", text: "Quick warm-up from Monday.", more: "Ask: is it one time (weather), or the usual pattern year after year (climate)?" },
      {
        t: "sort", skill: "wc-sort", q: "Weather or climate?", bins: ["Weather", "Climate"],
        items: [
          { x: "Dubai's summers are always very hot", b: 1, why: "'Always' means every year. That is the usual pattern: climate." },
          { x: "It is cloudy in Dubai this afternoon", b: 0, why: "This afternoon = one time. That is weather." },
          { x: "Dubai's rain falls mostly in winter", b: 1, why: "This happens year after year. That is climate." },
          { x: "Last night was windy in Dubai", b: 0, why: "Last night = one time. That is weather." },
          { x: "Dubai is dry for most of the year", b: 1, why: "This is the usual pattern over many years. That is climate." },
        ],
      },
      {
        t: "type", skill: "c-factors", q: "Temperature: is it an ELEMENT of weather or a FACTOR that affects climate? Type element or factor.",
        ans: { words: ["element"] },
        why: "We measure temperature every day, so it is an element. Factors are the reasons a place is hot or cold, like latitude.",
        hint: "Can you read it on a thermometer today? Then we measure it.",
        notes: { "factor": "Temperature is something we MEASURE. A factor is a reason, like latitude, that makes the temperature high or low." },
      },
      {
        t: "mcq", skill: "c-factors", q: "Which pair are BOTH factors that affect climate?",
        c: ["Altitude and prevailing winds", "Temperature and distance from the sea", "Rainfall and ocean currents", "Latitude and cloud cover"],
        a: 0,
        why: "Altitude (height of the land) and prevailing winds (the wind that blows most often) are both reasons for a climate.",
        notes: {
          "Temperature and distance from the sea": "Distance from the sea is a factor, but temperature is an element we measure.",
          "Rainfall and ocean currents": "Ocean currents are a factor, but rainfall is an element we measure.",
          "Latitude and cloud cover": "Latitude is a factor, but cloud cover is an element we measure.",
        },
      },

      // What a biome is, and the key words.
      { t: "learn", pic: "🌴 🌵 ❄️", text: "A biome = a large area of the world with a similar climate, vegetation (plants) and animals.", more: "Climate decides the biome: temperature and rain decide which plants grow, and plants decide which animals live there." },
      {
        t: "mcq", skill: "b-vocab", q: "What is a biome?",
        c: ["A big region with similar climate and life", "All the animals that live in one country", "The weather across a whole country on one day", "The type of rock found under a large city"],
        a: 0,
        why: "A biome is a large area with a similar climate, plants and animals, like the tropical rainforest.",
        notes: {
          "All the animals that live in one country": "A biome is about climate, plants AND animals, and it crosses many countries.",
          "The weather across a whole country on one day": "One day is weather. A biome depends on the long-term climate.",
          "The type of rock found under a large city": "Rocks are not what makes a biome. Climate, plants and animals are.",
        },
      },
      {
        t: "type", skill: "b-vocab", q: "Fill the gap: the plants that grow in an area are called its ______.",
        ans: { words: ["vegetation"] },
        why: "Vegetation = the plants that grow in an area.",
        hint: "It starts with veg…",
        notes: { "vegetables": "Close! The word for all the plants in an area is vegetation." },
      },
      { t: "learn", pic: "🐆 🌿 | ☀️ 🌧️ 🪨", text: "Biotic = the living parts: plants, animals, fungi.", more: "Abiotic = the non-living parts: sunlight, temperature, rain, water, rocks and soil." },
      {
        t: "sort", skill: "b-vocab", q: "Biotic or abiotic?", bins: ["Biotic (living)", "Abiotic (non-living)"],
        items: [
          { x: "A jaguar", b: 0, why: "A jaguar is alive: biotic." },
          { x: "Sunlight", b: 1, why: "Sunlight is not alive: abiotic." },
          { x: "Rainfall", b: 1, why: "Rain is not alive: abiotic." },
          { x: "Moss on a rock", b: 0, why: "Moss is a plant, so it is alive: biotic." },
          { x: "Fungi on a dead log", b: 0, why: "Fungi are alive: biotic." },
          { x: "Temperature", b: 1, why: "Temperature is not alive: abiotic." },
          { x: "A cactus", b: 0, why: "A cactus is a plant: biotic." },
          { x: "Rocks", b: 1, why: "Rocks are not alive: abiotic." },
        ],
      },
      { t: "learn", pic: "🐪👣", text: "Adaptation = a feature that helps a living thing survive where it lives.", more: "Example: a camel's wide feet stop it sinking into soft sand." },
      {
        t: "type", skill: "b-vocab", q: "Fill the gap: a feature that helps a living thing survive where it lives is an ______.",
        ans: { words: ["adaptation"] },
        why: "Adaptation = a feature that helps it survive, like a camel's wide feet.",
        hint: "It starts with adapt…",
      },

      // Tropical rainforest.
      { t: "learn", pic: forestGraph(), text: "Tropical rainforest: hot and wet all year.", more: "About 27°C every month and often over 2000 mm of rain a year. Found near the equator, like the Amazon." },
      {
        t: "mcq", skill: "b-climate", q: "Rainforests are near the equator. Why are they hot all year?",
        c: ["The Sun is high all year", "The equator is closer to the Sun", "The trees give off lots of heat", "Warm winds blow in from the poles"],
        a: 0,
        why: "Near the equator the Sun is high in the sky all year, so its rays hit almost straight on. (Remember the torch!)",
        notes: {
          "The equator is closer to the Sun": "That is the myth from Wednesday. It is the ANGLE of the rays, not the distance.",
          "The trees give off lots of heat": "Trees do not heat the forest. The heat comes from the Sun.",
          "Warm winds blow in from the poles": "Winds from the poles are cold, not warm.",
        },
      },
      { t: "learn", pic: "🌳⬆️ 🍃💧", text: "Rainforest trees grow very tall to reach the sunlight.", more: "Many leaves have drip tips: pointed ends that let heavy rain run off quickly." },
      {
        t: "mcq", skill: "b-adapt", q: "Why do many rainforest leaves have drip tips?",
        c: ["To let heavy rain run off", "To catch more of the sunlight", "To keep the leaves warm at night", "To stop animals from eating them"],
        a: 0,
        why: "It rains a lot. Drip tips let the water run off quickly, so it does not sit on the leaf.",
        notes: {
          "To catch more of the sunlight": "Growing tall helps trees reach sunlight. Drip tips are about the rain.",
          "To keep the leaves warm at night": "It is hot all year in the rainforest. Drip tips are about the rain.",
          "To stop animals from eating them": "Drip tips do not protect the leaf. They are about the heavy rain.",
        },
      },

      // Hot desert.
      { t: "learn", pic: desertGraph(), text: "Hot desert: very dry, with under 250 mm of rain a year.", more: "Very hot summers. Nights can be cold, because there are few clouds to keep the heat in. Dubai is in a hot desert." },
      {
        t: "type", skill: "b-climate", q: "A hot desert gets less than how many mm of rain a year? Type just the number.",
        ans: { num: 250 },
        why: "A desert gets under 250 mm of rain a year. This one gets only about 70 mm.",
        hint: "It is a quarter of 1000.",
        notes: { "2000": "Over 2000 mm is the rainforest. Deserts get under 250 mm.", "70": "That is this desert's total. The limit for any desert is 250 mm." },
      },
      { t: "learn", pic: "🌵 🐪 🦊", text: "Cacti store water in thick stems. Spines lose less water than big leaves.", more: "A camel's hump stores fat, not water. A fennec fox's big ears give off heat." },
      {
        t: "mcq", skill: "b-adapt", q: "What does a camel store in its hump?",
        c: ["Fat", "Water", "Sand", "Air"],
        a: 0,
        why: "The hump stores fat, which the camel can use for energy when food is scarce.",
        notes: {
          "Water": "A common myth! The hump stores fat. Camels can still go many days without drinking.",
          "Sand": "The hump is part of the camel's body. It stores fat.",
          "Air": "The hump is not full of air. It stores fat.",
        },
      },

      // Tundra.
      { t: "learn", pic: tundraGraph(), text: "Tundra: below freezing for most of the year, with a short, cool summer.", more: "Little rain or snow. Under it is permafrost: ground that stays frozen all year. Found in the far north, like northern Canada." },
      {
        t: "type", skill: "b-climate", p: "tundra", q: "Look at the tundra graph. How many months are ABOVE 0°C? Type the number.",
        ans: { num: 4 },
        why: "Only June (4°C), July (9°C), August (7°C) and September (1°C) are above 0°C. The summer is short.",
        hint: "Find the thick grey 0 line. Count the red dots above it.",
        notes: { "3": "Look again at September: just above 0, at 1°C.", "8": "Those are the months BELOW 0°C. Count the dots above the 0 line." },
      },
      { t: "learn", pic: "🌱 🦊❄️", text: "Tundra plants, like mosses, grow low, out of the freezing wind.", more: "The Arctic fox has thick fur and small ears to keep heat in. Most Arctic foxes turn white in winter." },
      {
        t: "type", skill: "b-vocab", q: "Fill the gap: ground that stays frozen all year is called ______.",
        ans: { words: ["permafrost"] },
        why: "Permafrost = permanently frozen ground. Only the top layer thaws in summer.",
        hint: "Perma… (permanent) + frost.",
      },

      // Temperate deciduous forest.
      { t: "learn", pic: decidGraph(), text: "Temperate deciduous forest: four seasons, with rain all year.", more: "Warm summers, cool winters. Deciduous trees, like oak, drop their leaves in autumn. The UK has this biome." },
      {
        t: "mcq", skill: "b-adapt", q: "Why do deciduous trees drop their leaves in autumn?",
        c: ["To save water and energy in winter", "To give the animals more food", "Because the leaves get too hot", "To let more of the rain reach the roots"],
        a: 0,
        why: "In winter it is cold and dark. Without leaves, a tree loses less water and saves energy. New leaves grow in spring.",
        notes: {
          "To give the animals more food": "Animals may use fallen leaves, but that is not why the tree drops them.",
          "Because the leaves get too hot": "Autumn and winter are the COOL seasons. The leaves drop to get through the cold.",
          "To let more of the rain reach the roots": "Rain falls all year here. The leaves drop to save water and energy in winter.",
        },
      },

      // Savanna.
      { t: "learn", pic: savannaGraph(), text: "Savanna: hot all year, with a wet season and a dry season.", more: "Grassland with scattered trees, like the baobab, which stores water in its trunk. Zebras move to follow the rain and fresh grass." },
      {
        t: "mcq", skill: "g-pattern", p: "savanna", q: "When is the savanna's wet season?",
        c: ["June to September", "December to March", "Every month of the year", "In April only"],
        a: 0,
        why: "The tall bars are June to September. December to March has almost no rain: the dry season.",
        notes: {
          "December to March": "Those months have almost no rain. That is the DRY season.",
          "Every month of the year": "Five months have 5 mm or less. That is a dry season.",
          "In April only": "April is the hottest month (highest red dot). The tallest bars come later.",
        },
      },

      // Putting it together.
      {
        t: "sort", skill: "b-adapt", q: "Which biome is this adaptation from?", bins: ["Tropical rainforest", "Hot desert", "Tundra"],
        items: [
          { x: "Leaves with drip tips", b: 0, why: "Drip tips let heavy rain run off: rainforest." },
          { x: "A thick stem that stores water", b: 1, why: "Storing water helps a cactus survive the dry desert." },
          { x: "Thick fur that turns white in winter", b: 2, why: "Thick fur keeps the Arctic fox warm, and white hides it in the snow: tundra." },
          { x: "Very tall trees reaching for light", b: 0, why: "The forest is so thick that trees race up to the sunlight: rainforest." },
          { x: "A hump of fat for when food is scarce", b: 1, why: "The camel's hump: desert." },
          { x: "Plants that grow low, out of the wind", b: 2, why: "Mosses hug the ground to escape the freezing wind: tundra." },
          { x: "Big ears that give off heat", b: 1, why: "The fennec fox loses heat through its big ears: desert." },
          { x: "Small ears that keep heat in", b: 2, why: "Small ears lose less heat. The Arctic fox: tundra." },
        ],
      },
      {
        t: "mcq", skill: "g-pattern", p: "mystA", q: "Which biome does Graph A show?",
        c: ["Tundra", "Hot desert", "Savanna", "Tropical rainforest"],
        a: 0,
        why: "Below 0°C for most of the year, a short cool summer (warmest 9°C) and very little rain: tundra.",
        notes: {
          "Hot desert": "It is dry, but a hot desert is hot. This graph is below freezing most of the year.",
          "Savanna": "A savanna is hot all year. This one is freezing most of the year.",
          "Tropical rainforest": "A rainforest is hot and very wet. This is freezing and dry.",
        },
      },
      {
        t: "type", skill: "g-pattern", p: "mystB", q: "Graph B is hot all year, with a wet season and a dry season. Which biome is it? Type one word.",
        ans: { words: ["savanna", "savannah"] },
        why: "Hot all year + a wet season + a dry season = savanna. Its wet season is November to March, because it is south of the equator, where summer comes at a different time of year.",
        hint: "Grassland with scattered trees… It starts with s.",
        notes: { "rainforest": "A rainforest has rain every month. Graph B has months with 0 mm.", "desert": "A desert gets under 250 mm in a whole year. Graph B gets far more." },
      },
      {
        t: "order", skill: "b-climate", q: "Travel north from the equator through Africa and Europe. Put these biomes in the order you meet them.",
        items: ["Tropical rainforest", "Savanna", "Hot desert", "Temperate deciduous forest", "Tundra"],
        why: "Hot and wet at the equator, then a dry season, then the desert near the tropic, then four seasons, then the freezing north. (Other biomes come in between too.)",
      },
      {
        t: "write", skill: "b-adapt", q: "Explain how ONE plant or animal is adapted to the hot desert.", keys: ["adapted", "hot desert"],
        coach: {
          kind: "peel",
          facts: [
            "Hot desert climate: under 250 mm of rain a year. Very hot summers. Nights can be cold because there are few clouds to keep the heat in. Dubai is in a hot desert.",
            "Example desert graph (rounded example data): hottest month August, 36°C; coldest January, 19°C; only about 70 mm of rain a year, with no rain from May to October.",
            "Cactus (deserts of the Americas): stores water in its thick stem; has spines instead of big leaves, so it loses less water; a waxy skin also cuts water loss; wide, shallow roots soak up rain quickly.",
            "Camel (Sahara and Arabian deserts): the hump stores fat, not water; it can go many days without drinking; wide, padded feet stop it sinking into soft sand; long eyelashes and nostrils it can close keep out blowing sand.",
            "Fennec fox (Sahara): very big ears give off heat to keep it cool; it shelters in burrows in the heat of the day.",
            "Adaptation = a feature that helps a living thing survive where it lives.",
            "A good PEEL answer: Point names the living thing and says it is adapted; Evidence gives a desert fact with a figure (for example under 250 mm of rain a year) and names the feature; Explain says how the feature helps it survive; Link returns to the question.",
          ],
          model: "The camel is well adapted to the hot desert. The hot desert gets less than 250 mm of rain a year, and the hottest month can reach about 36°C, so water and food are hard to find. The camel can go many days without drinking and stores fat in its hump to use when food is scarce, and its wide feet stop it sinking into the soft sand. This shows that the camel's features help it survive the hot, dry desert climate.",
        },
        parts: [
          { k: "point", label: "Point", hint: "Name ONE plant or animal (a cactus, a camel or a fennec fox) and say it is adapted to the hot desert.", start: "One living thing that is adapted to the hot desert is the " },
          { k: "evidence", label: "Evidence", hint: "Give a desert fact with a figure (how much rain?), then name the feature.", start: "The hot desert gets " },
          { k: "explain", label: "Explain", hint: "Say HOW the feature helps it survive the heat or the lack of water.", start: "This helps it survive because " },
          { k: "link", label: "Link", hint: "Link back to the question: adapted to the hot desert.", start: "So the " },
        ],
      },
      { t: "check" },
      { t: "learn", pic: "🌟", text: "Five biomes: rainforest, desert, tundra, deciduous forest, savanna.", more: "Climate decides the biome. Next time: describing and comparing climate graphs." },
    ],
  },

  /* =====================================================================
     5. Describing and comparing climate graphs
     ===================================================================== */
  {
    id: "hum-5",
    subject: "humanities",
    day: "2026-12-21",
    title: "Describe and compare graphs",
    pic: "📈",
    goal: "Describe a climate graph with figures, and compare two graphs",
    skills: {
      "c-factors": "I can name the factors that affect climate",
      "g-read": "I can find the hottest, coldest and wettest months",
      "g-range": "I can work out the temperature range",
      "g-total": "I can work out the total rain for a year or a season",
      "g-trend": "I can describe a trend with words, months and figures",
      "g-compare": "I can compare two climate graphs using figures",
    },
    wait: 5,
    passages: {
      savanna: savannaGraph() + dataTable(SAVANNA),
      forest: forestGraph() + dataTable(FOREST),
      tundra: tundraGraph() + dataTable(TUNDRA),
      pair: pairOf(forestGraph(), savannaGraph()) + PAIR_FIGURES,
    },
    steps: [
      // Warm-up from Monday (hum-1): he sorted Temperature as a factor and Prevailing winds as an element.
      { t: "learn", pic: "🔁", text: "Quick warm-up: elements and factors.", more: "Element = something we measure each day, like temperature. Factor = a reason a place has its climate, like latitude." },
      {
        t: "sort", skill: "c-factors", q: "Element of weather, or factor that affects climate?", bins: ["Element of weather", "Factor that affects climate"],
        items: [
          { x: "Temperature", b: 0, why: "We read temperature on a thermometer every day: an element." },
          { x: "Prevailing winds", b: 1, why: "The wind that blows MOST often, year after year, shapes the climate: a factor." },
          { x: "Humidity", b: 0, why: "How damp the air is today: an element we measure." },
          { x: "Distance from the sea", b: 1, why: "Being near or far from the sea changes the climate: a factor." },
          { x: "Hours of sunshine", b: 0, why: "We measure sunshine each day: an element." },
          { x: "Latitude", b: 1, why: "Distance from the equator is a reason for the climate: a factor." },
        ],
      },
      {
        t: "mcq", skill: "c-factors", q: "Dubai is hot partly because it is at about 25°N. Which factor is that?",
        c: ["Latitude", "Temperature", "Altitude", "Humidity"],
        a: 0,
        why: "25°N is a latitude: how far north of the equator Dubai is. The high temperature is the RESULT.",
        notes: {
          "Temperature": "Temperature is the result we measure. The reason (factor) is the latitude.",
          "Altitude": "Altitude is height above the sea. 25°N tells you distance from the equator.",
          "Humidity": "Humidity is an element: how damp the air is.",
        },
      },

      // Describing: trend words.
      { t: "learn", pic: "📈🆚📈", text: "Today: describe a climate graph, then compare two.", more: "Describe = say WHAT the graph shows, with months and figures. Compare = say what is the same and what is different." },
      { t: "learn", pic: "📈 📉 ⛰️ ➡️", text: "Trend = the overall pattern across the year.", more: "Trend words: rises, falls, peaks (reaches its highest), stays steady." },
      {
        t: "mcq", skill: "g-trend", p: "savanna", q: "What does the savanna's temperature do from January to March?",
        c: ["It rises", "It falls", "It stays steady", "It peaks"],
        a: 0,
        why: "24°C, then 26°C, then 29°C: it rises.",
        notes: {
          "It falls": "The numbers go UP: 24, 26, 29.",
          "It stays steady": "Steady means almost no change. It goes up by 5°C.",
          "It peaks": "The peak is one month: the highest point, in April. From January to March it is still rising.",
        },
      },
      {
        t: "mcq", skill: "g-trend", p: "forest", q: "Which words describe the rainforest's temperature through the year?",
        c: ["Stays steady", "Rises sharply", "Falls sharply", "Peaks in July"],
        a: 0,
        why: "It is 27°C or 28°C every month: it stays steady.",
        notes: {
          "Rises sharply": "It never goes above 28°C. The line is almost flat.",
          "Falls sharply": "It never drops below 27°C. The line is almost flat.",
          "Peaks in July": "July is 27°C, the same as most months. There is no real peak.",
        },
      },
      {
        t: "type", skill: "g-read", p: "savanna", q: "Savanna: which month has the most rain? Type the month.",
        ans: { words: ["August", "Aug"] },
        why: "The tallest blue bar is August: 250 mm.",
        hint: "Find the tallest blue bar, or the biggest number in the mm row.",
        notes: { "april": "April is the HOTTEST month: the highest red dot. For rain, find the tallest bar.", "july": "July is wet (220 mm), but August is wetter." },
      },
      {
        t: "type", skill: "g-read", p: "savanna", q: "How much rain falls in the savanna in August? Type just the number of mm.",
        ans: { num: 250 },
        why: "August: 250 mm. Always give the unit (mm) when you write it.",
        hint: "Look in the mm row of the table, under Aug.",
        notes: { "220": "220 mm is July. Look under Aug.", "25": "25 is August's TEMPERATURE (°C). You want the rain, in mm." },
      },
      {
        t: "type", skill: "g-read", p: "forest", q: "Rainforest: which month has the LEAST rain? Type the month.",
        ans: { words: ["August", "Aug"] },
        why: "The shortest blue bar is August: 70 mm. Even the driest month still gets rain.",
        hint: "Find the shortest blue bar.",
        notes: { "march": "March is the WETTEST month: the tallest bar. Find the shortest one.", "july": "July has 90 mm. One month has less." },
      },

      // Range.
      { t: "learn", pic: "🔝 − 🔽", text: "Range = highest temperature − lowest temperature.", more: "It shows how much the temperature changes over the year." },
      {
        t: "type", skill: "g-range", p: "savanna", q: "Savanna: use the table. What is the temperature range in °C?",
        ans: { num: 6 },
        why: "Highest 30°C (April) − lowest 24°C (January and December) = 6°C.",
        hint: "Find the biggest and the smallest number in the °C row. Take one from the other.",
        notes: { "54": "You added them. Range means take away: 30 − 24.", "30": "That is just the highest. Now take away the lowest.", "5": "Check the highest: April is 30°C. 30 − 24 = 6." },
      },
      {
        t: "type", skill: "g-range", p: "tundra", q: "Tundra: warmest month 9°C, coldest month −30°C. What is the range in °C?",
        ans: { num: 39 },
        why: "9 − (−30) = 9 + 30 = 39°C. From −30 up to 0 is 30 degrees, then 0 up to 9 is 9 more.",
        hint: "Count up: from −30 to 0 is 30. From 0 to 9 is 9. Add them.",
        notes: {
          "21": "9 − 30 = −21, but the coldest is MINUS 30. Count up from −30 to 9 instead.",
          "-21": "Taking away a minus number adds: 9 − (−30) = 9 + 30.",
          "30": "That gets you from −30 to 0. Keep going up to 9.",
        },
      },

      // Totals and seasons.
      { t: "learn", pic: "➕🟦", text: "Total rain in a year = add up all 12 bars.", more: "Then give it as a round figure: 'about 940 mm a year'." },
      {
        t: "type", skill: "g-total", q: "Hot desert rainfall (mm), January to December: 15, 20, 15, 5, 0, 0, 0, 0, 0, 0, 5, 10. What is the total for the year?",
        ans: { num: 70 },
        why: "15 + 20 + 15 + 5 + 5 + 10 = 70 mm. The zeros add nothing.",
        hint: "Skip the zeros. Add the six numbers that are left.",
        notes: { "20": "20 is the wettest month. Add all of them.", "60": "Check again: 15 + 20 + 15 + 5 + 5 + 10." },
      },
      {
        t: "type", skill: "g-total", p: "savanna", q: "Savanna, June to September: 150, 220, 250 and 160 mm. What is the total for those four months?",
        ans: { num: 780 },
        why: "150 + 220 + 250 + 160 = 780 mm.",
        hint: "150 + 250 = 400. 220 + 160 = 380. Now add those.",
        notes: { "250": "That is just August. Add all four months." },
      },
      {
        t: "mcq", skill: "g-trend", p: "savanna", q: "The savanna gets about 940 mm a year, and 780 mm falls from June to September. What does that show?",
        c: ["Most of the rain falls in one season", "The rain is spread evenly over the year", "It rains a lot in every single month", "The driest months are June to September"],
        a: 0,
        why: "780 out of 940 mm falls in four months: a clear wet season. The rest of the year is much drier.",
        notes: {
          "The rain is spread evenly over the year": "Four months get most of it, so it is not even.",
          "It rains a lot in every single month": "Several months have 0 mm.",
          "The driest months are June to September": "Those are the WETTEST months.",
        },
      },
      { t: "learn", pic: "🌧️📅", text: "Describe a season with months AND figures.", more: "Example: The wet season lasts from June to September, peaking at 250 mm in August." },
      {
        t: "mcq", skill: "g-trend", p: "savanna", q: "Which sentence describes the savanna's dry season best?",
        c: ["5 mm or less each month, November to March", "It is quite dry at some times of the year", "The rain is a bit lower in the winter months", "There are a few months that have less rain"],
        a: 0,
        why: "The best sentence gives the months AND a figure with a unit.",
        notes: {
          "It is quite dry at some times of the year": "Which months? How dry? Give months and mm.",
          "The rain is a bit lower in the winter months": "It is not 'a bit' lower: it is almost zero. Give months and mm.",
          "There are a few months that have less rain": "Which months? How much? Give months and mm.",
        },
      },
      {
        t: "sort", skill: "g-trend", q: "Does this sentence DESCRIBE (what) or EXPLAIN (why)?", bins: ["Describe (what)", "Explain (why)"],
        items: [
          { x: "Rain peaks at 250 mm in August", b: 0, why: "It says what the graph shows, with a figure: describe." },
          { x: "It is hot because the Sun is high in the sky", b: 1, why: "'Because' gives a reason: explain." },
          { x: "The rainforest's range is only 1°C", b: 0, why: "A figure from the graph: describe." },
          { x: "It rains often because hot, damp air rises", b: 1, why: "'Because' gives a reason: explain." },
          { x: "No month is below 20°C", b: 0, why: "A fact read from the graph: describe." },
        ],
      },

      // Comparing.
      { t: "learn", pic: "🟰 ↔️", text: "Compare = say what is the SAME and what is DIFFERENT.", more: "Same: both, similarly. Different: whereas, however, and words like hotter than or wetter than." },
      {
        t: "sort", skill: "g-compare", p: "pair", q: "Rainforest and savanna: similarity or difference?", bins: ["Similarity (both)", "Difference"],
        items: [
          { x: "Hot all year, above 20°C", b: 0, why: "Rainforest 27 to 28°C, savanna 24 to 30°C: both hot all year." },
          { x: "Total rain: 2250 mm and 940 mm", b: 1, why: "The rainforest gets more than twice as much: a difference." },
          { x: "Months with almost no rain", b: 1, why: "Only the savanna has them (November to March): a difference." },
          { x: "Range: 1°C and 6°C", b: 1, why: "The savanna's temperature changes more: a difference." },
          { x: "Wettest month over 200 mm", b: 0, why: "Rainforest 310 mm, savanna 250 mm: both over 200 mm." },
          { x: "Found in the tropics", b: 0, why: "Both biomes are in the tropics, not far from the equator." },
        ],
      },
      {
        t: "mcq", skill: "g-compare", q: "Which word shows a DIFFERENCE?",
        c: ["whereas", "both", "similarly", "also"],
        a: 0,
        why: "'Whereas' sets two different things side by side.",
        notes: {
          "both": "'Both' shows something the SAME.",
          "similarly": "'Similarly' shows something the SAME.",
          "also": "'Also' adds something the same, not a difference.",
        },
      },
      {
        t: "order", skill: "g-compare", q: "Build the comparison sentence.",
        items: ["The rainforest", "gets about 2250 mm of rain a year,", "whereas the savanna", "gets only about 940 mm."],
        why: "Place 1 + its figure, then 'whereas' + place 2 + its figure.",
      },
      {
        t: "mcq", skill: "g-compare", p: "pair", q: "Which is the best comparison?",
        c: ["The rainforest gets 2250 mm, whereas the savanna gets 940 mm", "The rainforest is very wet, and the savanna is also quite wet too", "The savanna gets 940 mm of rain, which is a lot of rain", "The rainforest is wetter because it is near the equator"],
        a: 0,
        why: "It names BOTH places, gives a figure for each, and uses a compare word.",
        notes: {
          "The rainforest is very wet, and the savanna is also quite wet too": "No figures, and 'also' hides the big difference.",
          "The savanna gets 940 mm of rain, which is a lot of rain": "Only one place. A comparison needs both.",
          "The rainforest is wetter because it is near the equator": "'Because' explains. The question wants a comparison with figures.",
        },
      },
      {
        t: "type", skill: "g-compare", q: "Fill the gap with a compare word: The rainforest's range is 1°C, ______ the savanna's range is 6°C.",
        ans: { words: ["whereas", "while", "whilst", "but"] },
        why: "'Whereas' (or 'while' or 'but') shows the two ranges are different.",
        hint: "A word that shows a difference. It starts with w.",
        notes: {
          "both": "'Both' shows something the same. These ranges are different.",
          "and": "'And' just adds. Use a word that shows a difference.",
          "similarly": "'Similarly' shows something the same. These ranges are different.",
        },
      },
      {
        t: "write", skill: "g-compare", p: "pair", q: "Compare the climates of the tropical rainforest and the savanna. Use figures.", keys: ["rainforest", "savanna"],
        coach: {
          kind: "pe",
          facts: [
            "Both graphs are rounded example data.",
            "Tropical rainforest: temperature 27 to 28°C every month, range 1°C. Rain every month, total about 2250 mm a year. Wettest month March, 310 mm; driest month August, 70 mm.",
            "Savanna: temperature 24°C (January and December) to 30°C (April), range 6°C. Total about 940 mm a year. Wet season June to September (780 mm of the 940 mm), peaking at 250 mm in August. Dry season November to March, 5 mm or less each month.",
            "Similarities: both are hot all year (never below 20°C); both have a wettest month over 200 mm; both are in the tropics.",
            "Differences: the rainforest is much wetter (2250 mm compared with 940 mm); the rainforest has rain every month, whereas the savanna has a long dry season; the savanna's temperature range (6°C) is bigger than the rainforest's (1°C).",
            "Compare means say what is the same and what is different. A good answer gives one similarity and at least one difference, with figures for BOTH places, and uses compare words such as both, whereas, however, wetter than.",
            "It does not need to explain why.",
          ],
          model: "Both the tropical rainforest and the savanna are hot all year, but the rainforest is much wetter. For example, the rainforest stays between 27°C and 28°C, a range of only 1°C, whereas the savanna goes from 24°C to 30°C, a range of 6°C. The rainforest gets about 2250 mm of rain a year, with rain every month, whereas the savanna gets about 940 mm, with a wet season from June to September and 5 mm or less each month from November to March.",
        },
        parts: [
          { k: "point", label: "Point", hint: "One sentence: one way they are the SAME (both…) and one big DIFFERENCE (but… / whereas…).", start: "Both the rainforest and the savanna " },
          { k: "evidence", label: "Evidence", hint: "Give figures for BOTH places: the range and the total rain. Use 'whereas'. Name the savanna's wet and dry seasons.", start: "For example, the rainforest " },
        ],
      },
      { t: "check" },
      { t: "learn", pic: "🌟", text: "Describe: trend word + month + figure + unit.", more: "Compare: both places, a figure for each, and whereas. Next time: biomes as systems." },
    ],
  },

  /* =====================================================================
     6. Biomes as systems, and human impact
     ===================================================================== */
  {
    id: "hum-6",
    subject: "humanities",
    day: "2026-12-22",
    title: "Biomes as systems",
    pic: "🔄",
    goal: "Explain how the parts of the rainforest depend on each other, and what happens when people change them",
    skills: {
      "wc-sort": "I can tell a weather fact from a climate fact",
      "sys-parts": "I can explain how the living and non-living parts of a biome depend on each other",
      "sys-cycle": "I can explain the rainforest nutrient cycle",
      "sys-impact": "I can explain what happens to the system when people change one part",
      "sus-judge": "I can judge whether a use of a biome is sustainable",
      "sys-explain": "I can write a PEEL answer about inter-reliance and human impact",
    },
    wait: 5,
    steps: [
      // Warm-up from Monday (hum-1): Dubai climate facts sorted as weather.
      { t: "learn", pic: "🔁", text: "Quick warm-up: weather or climate?", more: "Time words help. Today, last night, at 3 pm = weather. Usually, every year, in a normal year = climate." },
      {
        t: "sort", skill: "wc-sort", q: "Weather or climate?", bins: ["Weather", "Climate"],
        items: [
          { x: "Singapore is hot and wet all year", b: 1, why: "'All year' is the usual pattern: climate." },
          { x: "It snowed in London last night", b: 0, why: "Last night = one time: weather." },
          { x: "The tundra has long, freezing winters", b: 1, why: "This happens every year: climate." },
          { x: "A heavy shower hit Dubai at 3 pm", b: 0, why: "At 3 pm = one time: weather." },
          { x: "Dubai's driest months are in summer", b: 1, why: "This is the pattern year after year: climate." },
        ],
      },
      {
        t: "mcq", skill: "wc-sort", q: "Which sentence is about Dubai's CLIMATE?",
        c: ["Dubai rarely gets rain in summer", "Dubai had a big storm last Monday night", "It is 30°C in Dubai at noon today", "Dubai is very misty early this morning"],
        a: 0,
        why: "'Rarely … in summer' describes the usual pattern, year after year: climate.",
        notes: {
          "Dubai had a big storm last Monday night": "Last Monday night = one time: weather.",
          "It is 30°C in Dubai at noon today": "Today = one time: weather.",
          "Dubai is very misty early this morning": "This morning = one time: weather.",
        },
      },

      // A biome is a system.
      { t: "learn", pic: "⚙️🔄", text: "A system = parts that work together and depend on each other.", more: "A biome is a system. Its biotic parts (plants, animals) and abiotic parts (climate, soil, water) are all linked. Change one, and the others change." },
      {
        t: "sort", skill: "sys-parts", q: "Parts of the rainforest system: biotic or abiotic?", bins: ["Biotic (living)", "Abiotic (non-living)"],
        items: [
          { x: "Tall trees", b: 0, why: "Trees are alive: biotic." },
          { x: "Heavy rain", b: 1, why: "Rain is not alive: abiotic." },
          { x: "A jaguar", b: 0, why: "A jaguar is alive: biotic." },
          { x: "River water", b: 1, why: "Water is not alive: abiotic." },
          { x: "Fungi", b: 0, why: "Fungi are alive: biotic." },
          { x: "Sunlight", b: 1, why: "Sunlight is not alive: abiotic." },
        ],
      },

      // The nutrient cycle.
      { t: "learn", pic: CYCLE, text: "Plants need nutrients (plant food) from the soil. In the rainforest, nutrients go round in a fast cycle.", more: "Decomposers (fungi, bacteria and insects) break down dead leaves." },
      {
        t: "type", skill: "sys-cycle", q: "Fill the gap: fungi, bacteria and insects that break down dead leaves are called ______.",
        ans: { words: ["decomposers", "decomposer"] },
        why: "Decomposers break down dead things and put the nutrients back into the soil.",
        hint: "They DE-compose things. It starts with d.",
      },
      {
        t: "order", skill: "sys-cycle", q: "Put the nutrient cycle in order, starting with the leaves.",
        items: ["Dead leaves fall to the forest floor", "Decomposers break them down fast", "Nutrients go into the soil", "Tree roots take the nutrients up"],
        why: "Leaves fall → decomposers → nutrients in the soil → roots take them up. Then new leaves grow, and the cycle goes round again.",
      },
      {
        t: "mcq", skill: "sys-cycle", q: "Why do dead leaves rot so fast in the rainforest?",
        c: ["It is hot and wet all year", "The soil is very thick", "There are no animals to eat them", "The trees push them into the soil"],
        a: 0,
        why: "Decomposers work fastest when it is hot and wet, and the rainforest is hot and wet all year. Here the climate (abiotic) speeds up the decomposers (biotic).",
        notes: {
          "The soil is very thick": "Rainforest soil is actually thin. The speed comes from the hot, wet climate.",
          "There are no animals to eat them": "There are lots of animals, including insects that help break leaves down.",
          "The trees push them into the soil": "Trees do not do this. Decomposers break the leaves down.",
        },
      },
      { t: "learn", pic: "🌳💰 🟫😐", text: "Most of the rainforest's nutrients are stored in the plants, not in the soil.", more: "The roots take nutrients up so quickly that the soil stays thin and poor." },
      {
        t: "type", skill: "sys-cycle", q: "Where are most of the rainforest's nutrients stored: in the plants or in the soil? Type one word.",
        ans: { words: ["plants", "plant", "trees", "vegetation", "biomass"] },
        why: "Most nutrients are in the living plants. The soil is thin and poor.",
        hint: "The roots take them up very quickly…",
        notes: { "soil": "Surprising, but no: rainforest soil is thin and poor. The nutrients are mostly in the plants." },
      },
      { t: "learn", pic: "🌳💨☁️🌧️", text: "Rainforest trees give off lots of water vapour through their leaves.", more: "This helps form clouds and rain. Rainforests help make some of their own rain." },
      {
        t: "mcq", skill: "sys-parts", q: "How do the trees help to make the rain?",
        c: ["They give off water vapour", "They stop the clouds moving", "Their roots soak up all the rain", "They cool down the nearby sea"],
        a: 0,
        why: "Leaves give off water vapour, which helps form clouds and rain. Plants (biotic) help the climate (abiotic).",
        notes: {
          "They stop the clouds moving": "Trees do not hold clouds still. They ADD water vapour that forms clouds.",
          "Their roots soak up all the rain": "Roots take up water, but that does not make rain. The water vapour from leaves does.",
          "They cool down the nearby sea": "Many rainforests are far from the sea. The link is water vapour from the leaves.",
        },
      },
      {
        t: "mcq", skill: "sys-parts", q: "A toucan eats fruit, flies off and drops the seeds far away. What link does this show?",
        c: ["Animals help plants spread", "Plants give animals shelter", "Soil gives plants nutrients", "Rain gives animals water"],
        a: 0,
        why: "The toucan spreads the seeds, so new trees grow in new places. The plant feeds the animal, and the animal helps the plant.",
        notes: {
          "Plants give animals shelter": "True in the rainforest, but this example is about the seeds.",
          "Soil gives plants nutrients": "True, but the toucan example is about spreading seeds.",
          "Rain gives animals water": "True, but the toucan example is about spreading seeds.",
        },
      },

      // Human impact: deforestation.
      { t: "learn", pic: "🪓🔥", text: "Deforestation = cutting down or burning large areas of forest.", more: "In the Amazon, the biggest cause is clearing land for cattle ranching. Others: farming, logging, mining and roads." },
      {
        t: "type", skill: "sys-impact", q: "Fill the gap: cutting down or burning large areas of forest is called ______.",
        ans: { words: ["deforestation"] },
        why: "De- (remove) + forest = deforestation.",
        hint: "It starts with de…",
      },
      {
        t: "type", skill: "sys-impact", q: "Name ONE reason people clear rainforest.",
        ans: { words: ["cattle ranching", "cattle", "ranching", "cattle farming", "farming", "farms", "agriculture", "crops", "logging", "timber", "wood", "mining", "mines", "roads", "road building", "building roads", "palm oil", "soy", "soya", "dams"] },
        why: "Cattle ranching (the biggest cause in the Amazon), farming, logging, mining and building roads.",
        hint: "Think: cows, crops, wood, metals, transport.",
      },
      { t: "learn", pic: "🌧️⬇️🟫", text: "When the trees go, heavy rain falls straight onto bare soil.", more: "The rain washes the thin soil and its nutrients away. Roots no longer hold the soil together." },
      {
        t: "order", skill: "sys-impact", q: "Put the chain in order: what happens after deforestation.",
        items: ["Trees are cut down or burned", "Heavy rain falls straight onto bare soil", "The rain washes nutrients and soil away", "After a few years, crops grow badly"],
        why: "No trees → rain hits bare soil → nutrients washed away → poor soil. One change breaks the whole cycle.",
      },
      { t: "learn", pic: "🌳➡️💨🌍", text: "Trees store carbon. Burning them releases carbon dioxide.", more: "Carbon dioxide traps heat in the atmosphere, so it adds to climate change." },
      {
        t: "sort", skill: "sys-impact", q: "After the trees are cut down, is there MORE or LESS of this?", bins: ["More", "Less"],
        items: [
          { x: "Soil being washed away", b: 0, why: "No trees means nothing protects or holds the soil: more erosion." },
          { x: "Nutrients in the soil", b: 1, why: "No new leaves fall, and rain washes nutrients away: fewer nutrients." },
          { x: "Water vapour from leaves", b: 1, why: "Fewer trees, fewer leaves: less water vapour." },
          { x: "Rain made by the forest", b: 1, why: "Less water vapour means fewer clouds from the forest." },
          { x: "Carbon dioxide in the air", b: 0, why: "Burning trees releases it, and fewer trees are left to take it in." },
          { x: "Homes for animals", b: 1, why: "The trees were their food and shelter." },
          { x: "Water running off into rivers", b: 0, why: "Rain runs straight off bare ground into the rivers." },
        ],
      },
      {
        t: "mcq", skill: "sys-impact", q: "After deforestation, why do many animals leave or die out?",
        c: ["Their food and shelter are gone", "The soil becomes too hard to dig", "The rain becomes far too warm", "The air has far too much oxygen"],
        a: 0,
        why: "Animals depend on the trees for food and shelter. Remove the trees and the animals lose both.",
        notes: {
          "The soil becomes too hard to dig": "Most rainforest animals do not dig. They live in and eat from the trees.",
          "The rain becomes far too warm": "The rain does not get warmer. The animals lose the trees they depend on.",
          "The air has far too much oxygen": "Fewer trees does not add oxygen. The animals lose their food and shelter.",
        },
      },
      { t: "learn", pic: "🧊➡️💧", text: "Climate change affects other biomes too.", more: "In the tundra, warming is thawing the permafrost. Thawing ground releases greenhouse gases, which cause more warming." },
      {
        t: "mcq", skill: "sys-impact", q: "Why is thawing permafrost a problem for the whole world?",
        c: ["It releases greenhouse gases", "It makes the tundra much colder", "It stops the short Arctic summer", "It adds lots more ice to the sea"],
        a: 0,
        why: "Thawing ground releases greenhouse gases. They trap more heat, so the warming speeds up: one change leads to more change.",
        notes: {
          "It makes the tundra much colder": "Thawing happens because the tundra is getting WARMER.",
          "It stops the short Arctic summer": "Summers are getting warmer, not stopping.",
          "It adds lots more ice to the sea": "Thawing means melting. It releases gases, not ice.",
        },
      },

      // Sustainability and "protect at all costs?"
      { t: "learn", pic: "♻️👧👴", text: "Sustainable = meeting people's needs today without harming the future.", more: "People in the future will need the forests too." },
      {
        t: "type", skill: "sus-judge", q: "Fill the gap: meeting needs today without harming the future is called being ______.",
        ans: { words: ["sustainable"] },
        why: "Sustainable = it can keep going, year after year, without running out or causing harm.",
        hint: "It starts with sus…",
        notes: { "sustainability": "Nearly! The gap needs the describing word: sustainable." },
      },
      {
        t: "sort", skill: "sus-judge", q: "Sustainable or not sustainable?", bins: ["Sustainable", "Not sustainable"],
        items: [
          { x: "Cutting only some trees and leaving the rest", b: 0, why: "Selective logging: the forest can recover." },
          { x: "Replanting trees after logging", b: 0, why: "New trees replace the old ones for the future." },
          { x: "Burning a huge area for cattle ranching", b: 1, why: "The forest, its soil and its animals are lost for a long time." },
          { x: "Making part of the forest a national park", b: 0, why: "The protected area is kept for the future." },
          { x: "Clearing forest for a new mine", b: 1, why: "The forest is removed and the land is badly damaged." },
          { x: "Eco-tourism with small groups of visitors", b: 0, why: "Visitors pay to see the forest, so keeping it standing earns money." },
          { x: "Clearing new forest each time the soil wears out", b: 1, why: "More and more forest is lost. It cannot keep going." },
        ],
      },
      { t: "learn", pic: "⚖️", text: "Should we protect the rainforest at all costs?", more: "Weigh both sides. The forest stores carbon and is home to wildlife. But local people need land, food and jobs." },
      {
        t: "sort", skill: "sus-judge", q: "Is this a reason FOR protecting it at all costs, or AGAINST?", bins: ["For: protect at all costs", "Against: other needs matter too"],
        items: [
          { x: "It is home to many plants and animals", b: 0, why: "Losing the forest means losing that wildlife: for." },
          { x: "Local families need land to grow food", b: 1, why: "People's needs matter too: against 'at all costs'." },
          { x: "Trees store carbon and slow climate change", b: 0, why: "Cutting them adds to climate change: for." },
          { x: "Logging and farming give people jobs", b: 1, why: "Jobs and income matter: against 'at all costs'." },
          { x: "Washed-away soil takes a very long time to recover", b: 0, why: "The damage is hard to undo: for." },
          { x: "Countries earn money from selling wood and beef", b: 1, why: "Countries need money for schools and hospitals: against 'at all costs'." },
        ],
      },
      {
        t: "mcq", skill: "sus-judge", q: "Protect the rainforest at all costs? Which judgement is the most BALANCED?",
        c: ["Protect most, and let people use some land sustainably", "Protect every tree and move all the families out of it", "Clear most of it, because jobs matter much more than trees", "Don't worry, because a cleared forest grows back fast"],
        a: 0,
        why: "A balanced judgement weighs both sides: it protects the system but still lets people meet their needs sustainably.",
        notes: {
          "Protect every tree and move all the families out of it": "Many Indigenous peoples have lived in the rainforest for thousands of years. This ignores their needs.",
          "Clear most of it, because jobs matter much more than trees": "This ignores the soil, the wildlife, the rain and the climate. It is one-sided.",
          "Don't worry, because a cleared forest grows back fast": "Once the thin soil is washed away, the forest takes a very long time to recover.",
        },
      },
      {
        t: "write", skill: "sys-explain", q: "Explain how deforestation affects other parts of the rainforest system.", keys: ["deforestation", "rainforest", "system"],
        coach: {
          kind: "peel",
          facts: [
            "A system = parts that work together and depend on each other. A biome is a system: biotic parts (plants, animals, decomposers) and abiotic parts (climate, soil, water) are linked, so changing one part changes the others.",
            "Deforestation = cutting down or burning large areas of forest. In the Amazon the biggest cause is clearing land for cattle ranching; others are farming, logging, mining and roads.",
            "Nutrient cycle: dead leaves fall, decomposers break them down fast in the hot, wet climate, nutrients go into the thin soil, and roots take them up quickly. Most nutrients are stored in the plants, not the soil.",
            "When trees are removed: no new leaves fall to feed the soil; heavy rain falls straight onto bare soil and washes the soil and its nutrients away; roots no longer hold the soil; after a few years crops grow badly.",
            "Trees give off water vapour through their leaves, which helps form clouds and rain, so fewer trees can mean less rain made by the forest.",
            "Animals lose their food and shelter. Animals such as toucans also spread seeds, so plants and animals depend on each other.",
            "Trees store carbon; burning them releases carbon dioxide, which traps heat and adds to climate change.",
            "A good PEEL answer: Point says deforestation damages other parts because they depend on each other; Evidence gives a fact or example (such as cattle ranching in the Amazon, or rain washing nutrients out of bare soil); Explain follows the chain of effects through at least two parts of the system; Link returns to the question.",
          ],
          model: "Deforestation damages other parts of the rainforest system because all the parts depend on each other. For example, in the Amazon large areas are cleared for cattle ranching. When the trees are removed, no new leaves fall to feed the nutrient cycle, and heavy rain falls straight onto the bare soil and washes the thin soil and its nutrients away, so after a few years crops grow badly. Animals also lose their food and shelter, and burning the trees releases carbon dioxide, which adds to climate change. This shows that changing one part of the system, the trees, also harms the soil, the animals and even the climate.",
        },
        parts: [
          { k: "point", label: "Point", hint: "Answer in one sentence: deforestation harms other parts because the parts depend on each other.", start: "Deforestation affects other parts of the rainforest system because " },
          { k: "evidence", label: "Evidence", hint: "Give a fact or example: a cause (like cattle ranching in the Amazon) or what happens to the soil.", start: "For example, " },
          { k: "explain", label: "Explain", hint: "Follow the chain through at least TWO parts: soil, nutrients, rain, animals or climate.", start: "This means that " },
          { k: "link", label: "Link", hint: "Link back to the question: one change affects the whole system.", start: "This shows that " },
        ],
      },
      { t: "check" },
      { t: "learn", pic: "🌟", text: "A biome is a system: change one part, and the others change too.", more: "Sustainable = meeting needs today without harming the future." },
    ],
  },
];
