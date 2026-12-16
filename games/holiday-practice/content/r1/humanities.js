// Round 1, Individuals and Societies: "Our Precious Earth" (exam Wed 6 Jan).
// Three activities: weather and climate, reading climate graphs, latitude.

/* ---------- small inline SVG pictures ---------- */
const FONT = 'font-family="system-ui,-apple-system,Segoe UI,sans-serif"';
const MONTHS = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];

// Climate graph: red line = temperature (LEFT axis, 0 to 40 °C), blue bars = rainfall (RIGHT axis, 0 to rainMax mm).
// focus "temp" or "rain" fades the other part, for teaching cards.
function climateGraph(title, temp, rain, rainMax, focus) {
  const W = 440, H = 312, L = 54, R = 62, T = 46, B = 42, pw = W - L - R, ph = H - T - B;
  const x = i => L + pw * (i + 0.5) / 12;
  const yt = v => T + ph * (1 - v / 40);
  const yr = v => T + ph * (1 - v / rainMax);
  const dimT = focus === "rain" ? 0.2 : 1, dimR = focus === "temp" ? 0.2 : 1;
  let s = `<svg viewBox="0 0 ${W} ${H}" width="100%" style="max-width:560px" role="img" aria-label="Climate graph: ${title}" ${FONT}>`;
  s += `<text x="${W / 2}" y="26" text-anchor="middle" font-size="18" font-weight="700" fill="#141C2B">${title}</text>`;
  for (let v = 0; v <= 40; v += 5) {
    const y = yt(v).toFixed(1);
    s += `<line x1="${L}" x2="${L + pw}" y1="${y}" y2="${y}" stroke="${v % 10 ? "#EEF2F7" : "#D5DCE6"}"/>`;
    s += `<text x="${L - 7}" y="${(+y + 4.5).toFixed(1)}" text-anchor="end" font-size="13" fill="#B81E33" opacity="${dimT}">${v}</text>`;
    if (v % 10 === 0) s += `<text x="${L + pw + 7}" y="${(+y + 4.5).toFixed(1)}" font-size="13" fill="#1F5FAF" opacity="${dimR}">${rainMax * v / 40}</text>`;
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

// Rounded example data (not one real city), Jan to Dec.
const DESERT = { t: [19, 20, 23, 27, 31, 33, 35, 36, 33, 29, 24, 21], r: [15, 20, 15, 5, 0, 0, 0, 0, 0, 0, 5, 10] };
const FOREST = { t: [27, 27, 27, 28, 28, 27, 27, 27, 28, 28, 28, 27], r: [250, 270, 310, 280, 240, 120, 90, 70, 90, 130, 180, 220] };
const desertGraph = f => climateGraph("A desert city", DESERT.t, DESERT.r, 40, f);
const forestGraph = f => climateGraph("A rainforest city", FOREST.t, FOREST.r, 400, f);

// Torch on paper: straight = small bright spot, tilted = big dim patch.
const TORCH = `<svg viewBox="0 0 440 256" width="100%" style="max-width:520px" role="img" aria-label="A torch shining straight down makes a small bright spot; a tilted torch makes a big dim patch" ${FONT}>
<rect x="20" y="194" width="400" height="10" fill="#E6E9EF"/>
<polygon points="100,80 120,80 135,194 85,194" fill="#FFD84D" opacity="0.45"/>
<rect x="100" y="20" width="20" height="60" rx="3" fill="#55617A"/><rect x="96" y="76" width="28" height="8" rx="2" fill="#2B3445"/>
<ellipse cx="110" cy="195" rx="25" ry="7" fill="#FFB800"/>
<polygon points="262.7,83.6 247.3,96.4 260,194 420,194" fill="#FFF0A8" opacity="0.6"/>
<polygon points="262.7,83.6 247.3,96.4 202.3,42.4 217.7,29.6" fill="#55617A"/>
<ellipse cx="340" cy="195" rx="80" ry="7" fill="#FFF0A8" stroke="#E8C84A"/>
<text x="110" y="228" text-anchor="middle" font-size="15" font-weight="700" fill="#141C2B">Straight down</text>
<text x="110" y="248" text-anchor="middle" font-size="14" fill="#141C2B">small, bright spot</text>
<text x="340" y="228" text-anchor="middle" font-size="15" font-weight="700" fill="#141C2B">Tilted</text>
<text x="340" y="248" text-anchor="middle" font-size="14" fill="#141C2B">big, dim patch</text>
</svg>`;

// The Sun's rays on the Earth: the same width of sunlight covers a small area at the equator and a big area near the pole.
const RAYS = `<svg viewBox="0 0 440 304" width="100%" style="max-width:520px" role="img" aria-label="Equal beams of sunlight: a small area lit at the equator, a big area lit near the North Pole" ${FONT}>
<rect x="10" y="135" width="240" height="30" fill="#FFD84D" opacity="0.7"/>
<rect x="10" y="35" width="240" height="30" fill="#FFD84D" opacity="0.7"/>
<circle cx="250" cy="150" r="120" fill="#CFE3F7" stroke="#2B3445" stroke-width="2"/>
<line x1="130" x2="370" y1="150" y2="150" stroke="#D7263D" stroke-width="2" stroke-dasharray="6 4"/>
<path d="M130.9 135 A120 120 0 0 0 130.9 165" fill="none" stroke="#FF7A00" stroke-width="7"/>
<path d="M215.7 35 A120 120 0 0 0 165.3 65" fill="none" stroke="#FF7A00" stroke-width="7"/>
<text x="250" y="22" text-anchor="middle" font-size="14" font-weight="700" fill="#141C2B">North Pole</text>
<text x="376" y="155" font-size="14" font-weight="700" fill="#D7263D">Equator</text>
<text x="16" y="105" font-size="14" font-weight="700" fill="#8A6A00">Sun's rays →</text>
<text x="16" y="155" font-size="13" fill="#141C2B">Small area: hot</text>
<text x="16" y="55" font-size="13" fill="#141C2B">Big area: cold</text>
<text x="220" y="296" text-anchor="middle" font-size="14" fill="#141C2B">Same beam, bigger area near the pole</text>
</svg>`;

// Latitude zones on a globe.
const ZONES = `<svg viewBox="0 0 460 334" width="100%" style="max-width:540px" role="img" aria-label="Globe showing latitude lines and the tropical, temperate and polar zones" ${FONT}>
<defs><clipPath id="hum-globe"><circle cx="230" cy="165" r="140"/></clipPath></defs>
<g clip-path="url(#hum-globe)">
<rect x="90" y="25" width="280" height="11.6" fill="#DCEBFA"/>
<rect x="90" y="36.6" width="280" height="72.6" fill="#BFE3B4"/>
<rect x="90" y="109.2" width="280" height="111.6" fill="#FFD27F"/>
<rect x="90" y="220.8" width="280" height="72.6" fill="#BFE3B4"/>
<rect x="90" y="293.4" width="280" height="11.6" fill="#DCEBFA"/>
</g>
<circle cx="230" cy="165" r="140" fill="none" stroke="#2B3445" stroke-width="2"/>
<g stroke="#55617A" stroke-dasharray="4 4"><line x1="88" x2="372" y1="36.6" y2="36.6"/><line x1="88" x2="372" y1="109.2" y2="109.2"/><line x1="88" x2="372" y1="220.8" y2="220.8"/><line x1="88" x2="372" y1="293.4" y2="293.4"/></g>
<line x1="88" x2="372" y1="165" y2="165" stroke="#D7263D" stroke-width="2.5"/>
<g font-size="13" fill="#141C2B" text-anchor="end">
<text x="84" y="41">66.5°N</text><text x="84" y="113">23.5°N</text><text x="84" y="170" fill="#D7263D" font-weight="700">0° Equator</text><text x="84" y="225">23.5°S</text><text x="84" y="298">66.5°S</text>
</g>
<text x="230" y="17" text-anchor="middle" font-size="13" fill="#141C2B">90°N North Pole</text>
<text x="230" y="327" text-anchor="middle" font-size="13" fill="#141C2B">90°S South Pole</text>
<g font-size="14" font-weight="700" fill="#141C2B">
<text x="378" y="34">Polar</text><text x="378" y="78">Temperate</text><text x="378" y="170">Tropical</text><text x="378" y="262">Temperate</text><text x="378" y="304">Polar</text>
</g>
</svg>`;

export default [
  /* =====================================================================
     1. Weather or climate?
     ===================================================================== */
  {
    id: "hum-1",
    subject: "humanities",
    day: "2026-12-14",
    title: "Weather or climate?",
    pic: "🌦️",
    goal: "Tell weather from climate, and meet the five climate factors",
    skills: {
      "wc-define": "I can say what weather and climate mean",
      "wc-sort": "I can tell a weather fact from a climate fact",
      "w-elements": "I can name the elements of weather",
      "c-factors": "I can name the factors that affect climate",
      "wc-explain": "I can explain the difference between weather and climate",
    },
    steps: [
      { t: "learn", pic: "🌦️", text: "Weather = the conditions of the air at one place and one time.", more: "Is it hot? Rainy? Windy? Cloudy? That is weather. It changes day to day." },
      { t: "learn", pic: "📅", text: "Climate = the average weather of a place over a long time.", more: "Scientists usually average about 30 years of weather." },
      {
        t: "mcq", skill: "wc-define", q: "What is climate?",
        c: ["Average weather over about 30 years", "The weather at one place on one day", "The temperature at noon on a hot day", "The amount of rain in one big storm"],
        a: 0,
        why: "Climate is the long-term average: about 30 years of weather.",
        notes: {
          "The weather at one place on one day": "One day is weather. Climate is the average over many years.",
          "The temperature at noon on a hot day": "One reading at one time is weather, not climate.",
          "The amount of rain in one big storm": "One storm is a weather event. Climate is the long-term pattern.",
        },
      },
      {
        t: "mcq", skill: "wc-define", q: "What is weather?",
        c: ["The conditions of the air right now", "The average conditions over 30 years", "The plants that grow there", "How far a place is from the equator"],
        a: 0,
        why: "Weather is what the air is doing now: hot or cold, wet or dry, windy or still.",
        notes: {
          "The average conditions over 30 years": "That is climate. Weather is just now, or one day.",
          "The plants that grow there": "Plants depend on the climate, but they are not the weather.",
          "How far a place is from the equator": "That is latitude. It affects climate, but it is not weather.",
        },
      },
      { t: "learn", pic: "🙂 / 🧑", text: "A trick: weather is your mood today. Climate is your personality.", more: "Your mood changes by the hour. Your personality changes very slowly." },
      {
        t: "sort", skill: "wc-sort", q: "Weather or climate?", bins: ["Weather", "Climate"],
        items: [
          { x: "It is raining in Dubai right now", b: 0, why: "Right now = one time. That is weather." },
          { x: "Dubai has hot summers and mild winters", b: 1, why: "This is the usual pattern, year after year. That is climate." },
          { x: "Tomorrow will be windy and cloudy", b: 0, why: "A forecast for one day is weather." },
          { x: "Dubai gets very little rain each year", b: 1, why: "'Each year' means a long-term pattern. That is climate." },
          { x: "A sandstorm hit Dubai this morning", b: 0, why: "This morning = one time. That is weather." },
          { x: "Most of Dubai's rain falls in winter", b: 1, why: "This is the usual pattern over many years. That is climate." },
        ],
      },
      { t: "learn", pic: "🏙️☀️🌵", text: "Dubai has a hot desert climate.", more: "Very hot summers, mild winters and very little rain. Most of its rain falls in winter." },
      {
        t: "mcq", skill: "wc-sort", q: "Which sentence is about Dubai's climate?",
        c: ["Dubai usually has very hot summers", "It is foggy in Dubai this morning", "A big storm hit Dubai last night", "It will be 24°C in Dubai on Friday"],
        a: 0,
        why: "'Usually' tells you it is the long-term pattern. That is climate.",
        notes: {
          "It is foggy in Dubai this morning": "This morning is one time, so it is weather.",
          "A big storm hit Dubai last night": "One storm on one night is weather.",
          "It will be 24°C in Dubai on Friday": "A forecast for one day is weather.",
        },
      },
      {
        t: "type", skill: "wc-define", q: "Climate is the average weather over a long time. Usually about how many years?",
        ans: { num: 30 },
        why: "Climate is usually worked out from about 30 years of weather.",
        hint: "It is more than 20 and less than 40.",
        notes: { "1": "One year is too short. One odd year could give the wrong picture.", "10": "Close, but scientists usually use about 30 years.", "100": "Too long. Scientists usually use about 30 years." },
      },
      {
        t: "type", skill: "wc-define", q: "Fill the gap: ______ is the average weather of a place over a long time.",
        ans: { words: ["climate"] },
        why: "Climate = the long-term average weather.",
        hint: "It starts with c.",
        notes: { "weather": "Weather is just one time. The long-term average is climate." },
      },
      {
        t: "mcq", skill: "wc-define", q: "It rained in Dubai for two days last week. Does that change Dubai's climate?",
        c: ["No, climate is the long-term average", "Yes, the climate is now a wet one", "Yes, any rain changes the climate", "No, because rain is not part of weather"],
        a: 0,
        why: "Two wet days are weather. Dubai's climate is still dry, because climate is the average over about 30 years.",
        notes: {
          "Yes, the climate is now a wet one": "Two days cannot change a 30-year average. That rain was weather.",
          "Yes, any rain changes the climate": "Climate changes very slowly, over many years, not after one wet week.",
          "No, because rain is not part of weather": "Rain IS part of weather. The reason is that climate is the long-term average.",
        },
      },
      { t: "learn", pic: "🌡️ 🌧️ 💨 ☁️ ☀️ 💧", text: "Weather has elements: the parts we measure.", more: "Temperature, rainfall, wind, cloud, sunshine and humidity (how damp the air is)." },
      {
        t: "type", skill: "w-elements", q: "Name ONE element of weather.",
        ans: { words: ["temperature", "rain", "rainfall", "precipitation", "wind", "cloud", "clouds", "sunshine", "humidity"] },
        why: "Elements of weather: temperature, rainfall, wind, cloud, sunshine, humidity.",
        hint: "Think: what does a weather app show you?",
        notes: { "latitude": "Latitude is a factor that affects climate. An element is something we measure each day, like temperature." },
      },
      { t: "learn", pic: "🌍", text: "Climate has factors: the reasons a place is hot or cold, wet or dry.", more: "You will meet five factors this week." },
      { t: "learn", pic: "🌐 ⛰️", text: "Latitude: how far north or south of the equator. Altitude: how high the land is above the sea." },
      { t: "learn", pic: "🌊 🔄 💨", text: "Distance from the sea. Ocean currents: warm or cold water moving round the world.", more: "Prevailing winds: the wind that blows most often." },
      {
        t: "sort", skill: "c-factors", q: "Element of weather, or factor that affects climate?", bins: ["Element of weather", "Factor that affects climate"],
        items: [
          { x: "Temperature", b: 0, why: "We measure temperature every day. It is an element of weather." },
          { x: "Latitude", b: 1, why: "Latitude is a reason a place is hot or cold. It is a factor." },
          { x: "Rainfall", b: 0, why: "We measure rainfall every day. It is an element of weather." },
          { x: "Altitude", b: 1, why: "Height above the sea changes the climate. It is a factor." },
          { x: "Wind speed", b: 0, why: "Today's wind speed is weather. It is an element." },
          { x: "Ocean currents", b: 1, why: "Warm or cold currents change the climate of the coast. It is a factor." },
          { x: "Cloud cover", b: 0, why: "How cloudy it is today is weather. It is an element." },
          { x: "Prevailing winds", b: 1, why: "The wind that blows MOST often, year after year, shapes the climate. It is a factor." },
        ],
      },
      {
        t: "mcq", skill: "c-factors", q: "Which factor means how far a place is from the equator?",
        c: ["Latitude", "Altitude", "Prevailing winds", "Ocean currents"],
        a: 0,
        why: "Latitude = how far north or south of the equator.",
        notes: {
          "Altitude": "Altitude is how HIGH the land is, not how far from the equator.",
          "Prevailing winds": "Prevailing winds are the winds that blow most often.",
          "Ocean currents": "Ocean currents are moving water in the sea.",
        },
      },
      {
        t: "type", skill: "c-factors", q: "Which factor means how high the land is above the sea?",
        ans: { words: ["altitude"] },
        why: "Altitude = height above sea level.",
        hint: "It starts with al…",
        notes: { "latitude": "Latitude is distance from the equator. Height is altitude." },
      },
      {
        t: "mcq", skill: "w-elements", q: "Which one is an element of weather?",
        c: ["Cloud cover", "Latitude", "Altitude", "Ocean currents"],
        a: 0,
        why: "Cloud cover is measured day by day. It is an element of weather.",
        notes: {
          "Latitude": "Latitude is a factor that affects climate, not an element of weather.",
          "Altitude": "Altitude is a factor that affects climate, not an element of weather.",
          "Ocean currents": "Ocean currents are a factor that affects climate, not an element of weather.",
        },
      },
      { t: "learn", pic: "✍️", text: "Point + Evidence. Point: answer the question in one sentence. Evidence: give an example.", more: "Use 'but' or 'whereas' to show a difference." },
      {
        t: "write", skill: "wc-explain", q: "What is the difference between weather and climate?",
        coach: {
          kind: "pe",
          facts: [
            "Weather = the day-to-day conditions of the atmosphere (temperature, rain, wind, cloud) at one place and one time.",
            "Climate = the average weather of a place over a long time, usually about 30 years.",
            "Weather can change hour to hour and day to day. Climate changes very slowly.",
            "Example of weather: it is raining in Dubai this afternoon, or a sandstorm hit Dubai this morning.",
            "Example of climate: Dubai has a hot desert climate, with very hot summers, mild winters and very little rain, which falls mostly in winter.",
            "A good answer gives both meanings, shows the difference (for example with 'but' or 'whereas') and gives an example of each.",
          ],
          model: "Weather is the conditions of the atmosphere at one place and time, whereas climate is the average weather of a place over a long time, usually about 30 years. For example, a sandstorm in Dubai this morning is weather, but Dubai's climate is hot desert, with very hot summers, mild winters and very little rain.",
        },
        parts: [
          { k: "point", label: "Point", hint: "Say what weather is AND what climate is, in one sentence. Use 'whereas' or 'but'.", start: "Weather is " },
          { k: "evidence", label: "Evidence", hint: "Give one example of weather and one example of climate. Use Dubai.", start: "For example, in Dubai " },
        ],
      },
      { t: "check" },
      { t: "learn", pic: "🌟", text: "Weather = now. Climate = the 30-year average.", more: "Next time: reading climate graphs." },
    ],
  },

  /* =====================================================================
     2. Reading climate graphs
     ===================================================================== */
  {
    id: "hum-2",
    subject: "humanities",
    day: "2026-12-15",
    title: "Reading climate graphs",
    pic: "📊",
    goal: "Read the line, the bars and the axes of a climate graph",
    skills: {
      "g-parts": "I can say what the bars, the line and the axes show",
      "g-read": "I can find the hottest, coldest and wettest months",
      "g-range": "I can work out the temperature range",
      "g-pattern": "I can spot the rain pattern and match a graph to a biome",
      "g-describe": "I can describe a climate graph with numbers and units",
      "wc-sort": "I can tell a weather fact from a climate fact",
      "c-factors": "I can name the factors that affect climate",
    },
    wait: 5,   // answers wait 5 seconds on each new screen: on Monday he did all of hum-1 in 4 minutes
    passages: {
      desert: desertGraph(),
      forest: forestGraph(),
    },
    steps: [
      // Warm-up from Monday: he sorted three Dubai CLIMATE facts as weather, and missed prevailing winds as a factor.
      { t: "learn", pic: "🔁", text: "Quick warm-up from Monday.", more: "Weather = one time, like today or this morning. Climate = the usual pattern, year after year. A fact about Dubai can be either, so ask: is it one time, or every year?" },
      {
        t: "sort", skill: "wc-sort", q: "Weather or climate?", bins: ["Weather", "Climate"],
        items: [
          { x: "Dubai is hot every summer", b: 1, why: "'Every summer' is a pattern, year after year. That is climate." },
          { x: "It is 38 °C in Dubai today", b: 0, why: "Today = one time. That is weather." },
          { x: "Dubai gets very little rain in a normal year", b: 1, why: "'In a normal year' is the usual pattern. That is climate." },
          { x: "It rained in Dubai last Tuesday", b: 0, why: "Last Tuesday = one time. That is weather." },
          { x: "Winters in Dubai are usually mild", b: 1, why: "'Usually' means the long-term pattern. That is climate." },
        ],
      },
      { t: "learn", pic: "🌬️", text: "Prevailing winds = the wind that blows MOST often, year after year.", more: "Because it is the usual wind over many years, it is a factor that affects climate. Today's wind is weather." },
      {
        t: "mcq", skill: "c-factors", q: "Which one is a factor that affects climate?",
        c: ["Prevailing winds", "Today's wind speed", "This morning's cloud cover", "Yesterday's rainfall"],
        a: 0,
        why: "Prevailing winds blow the same way year after year, so they shape the climate.",
        notes: {
          "Today's wind speed": "Today = one time. That is an element of weather.",
          "This morning's cloud cover": "This morning = one time. That is an element of weather.",
          "Yesterday's rainfall": "Yesterday = one time. That is an element of weather.",
        },
      },
      { t: "learn", pic: desertGraph(), text: "A climate graph shows the climate of one place for a whole year.", more: "These numbers are rounded examples, not one real city." },
      { t: "learn", pic: desertGraph("temp"), text: "The red line = the average temperature each month.", more: "Read it on the LEFT axis, in °C." },
      { t: "learn", pic: desertGraph("rain"), text: "The blue bars = the rainfall each month.", more: "Read them on the RIGHT axis, in mm (millimetres)." },
      {
        t: "mcq", skill: "g-parts", q: "On a climate graph, what do the blue bars show?",
        c: ["Rainfall each month", "Temperature each month", "Hours of sunshine", "Wind speed each month"],
        a: 0,
        why: "Blue bars = rainfall, read on the right axis in mm.",
        notes: {
          "Temperature each month": "Temperature is the red line, not the bars.",
          "Hours of sunshine": "A climate graph shows temperature and rainfall only.",
          "Wind speed each month": "A climate graph shows temperature and rainfall only.",
        },
      },
      {
        t: "mcq", skill: "g-parts", q: "On these graphs, where do you read the temperature?",
        c: ["On the left-hand axis", "On the right-hand axis", "Along the bottom", "In the graph title"],
        a: 0,
        why: "Red line, red numbers, LEFT axis.",
        notes: {
          "On the right-hand axis": "The right axis is blue: it is for rainfall in mm.",
          "Along the bottom": "The bottom shows the months, J to D.",
          "In the graph title": "The title names the place. Read numbers from the axes.",
        },
      },
      {
        t: "type", skill: "g-parts", q: "Rainfall is measured in mm. What does mm stand for?",
        ans: { words: ["millimetres", "millimeters", "millimetre", "millimeter"] },
        why: "mm = millimetres. 10 mm = 1 cm.",
        hint: "It is a very small unit of length: milli…",
      },
      { t: "learn", pic: "🔴⬆️", text: "Hottest month: find the HIGHEST red dot.", more: "Then look straight down to read the month." },
      {
        t: "mcq", skill: "g-read", p: "desert", q: "Which is the hottest month in the desert city?",
        c: ["August", "June", "January", "October"],
        a: 0,
        why: "The highest red dot is above A for August.",
        notes: {
          "June": "June is hot, but the line keeps rising after June. Find the very highest dot.",
          "January": "January has the LOWEST red dot. That is the coldest month.",
          "October": "The line is already falling by October.",
        },
      },
      {
        t: "mcq", skill: "g-read", p: "desert", q: "About how hot is the desert city in August?",
        c: ["About 36°C", "About 26°C", "About 30°C", "About 20°C"],
        a: 0,
        why: "Go up to the highest red dot, then across to the LEFT axis: just above 35, so about 36°C.",
        notes: {
          "About 26°C": "Read the LEFT axis from the dot. It is above the 35 line.",
          "About 30°C": "The August dot is above the 35 line, not on the 30 line.",
          "About 20°C": "20°C is about January. August is the highest dot.",
        },
      },
      {
        t: "mcq", skill: "g-read", p: "desert", q: "Which is the coldest month in the desert city?",
        c: ["January", "July", "March", "November"],
        a: 0,
        why: "The lowest red dot is January, about 19°C.",
        notes: {
          "July": "July is one of the hottest months. Look for the LOWEST dot.",
          "March": "March is warmer than January. Look for the lowest dot.",
          "November": "November is warmer than January. Look for the lowest dot.",
        },
      },
      { t: "learn", pic: "🟦⬆️", text: "Wettest month: find the TALLEST blue bar.", more: "Read across to the RIGHT axis for the mm." },
      {
        t: "mcq", skill: "g-read", p: "desert", q: "Which is the wettest month in the desert city?",
        c: ["February", "August", "November", "December"],
        a: 0,
        why: "The tallest blue bar is February, about 20 mm.",
        notes: {
          "August": "August is the hottest month, but it has no rain. Look at the bars, not the line.",
          "November": "November has only a small bar: about 5 mm.",
          "December": "December has a small bar. February's bar is taller.",
        },
      },
      { t: "learn", pic: "🔝 − 🔽", text: "Temperature range = hottest − coldest.", more: "It shows how much the temperature changes over the year." },
      {
        t: "type", skill: "g-range", q: "Desert city: hottest 36°C (August), coldest 19°C (January). What is the temperature range in °C?",
        ans: { num: 17 },
        why: "36 − 19 = 17°C.",
        hint: "Take the coldest away from the hottest.",
        notes: { "55": "You added them. Range means take away: 36 − 19.", "-17": "Take the smaller from the bigger: 36 − 19.", "36": "That is just the hottest. Now take away the coldest." },
      },
      { t: "learn", pic: forestGraph(), text: "Now a rainforest city. Look: its rain axis goes up to 400 mm!", more: "Always check the numbers on each axis before you read." },
      {
        t: "mcq", skill: "g-read", p: "forest", q: "Which is the wettest month in the rainforest city?",
        c: ["March", "May", "January", "October"],
        a: 0,
        why: "The tallest blue bar is March, about 310 mm.",
        notes: {
          "May": "May is wet, but March's bar is taller.",
          "January": "January is wet, but March's bar is taller.",
          "October": "October's bar is short. Look for the tallest one.",
        },
      },
      {
        t: "type", skill: "g-range", p: "forest", q: "Rainforest city: hottest 28°C, coldest 27°C. What is the temperature range in °C?",
        ans: { num: 1 },
        why: "28 − 27 = 1°C. The temperature hardly changes all year.",
        hint: "Take the coldest away from the hottest.",
        notes: { "55": "You added them. Range means take away: 28 − 27.", "28": "That is just the hottest. Now take away the coldest." },
      },
      { t: "learn", pic: "🌧️🌧️🌧️ ☀️☀️☀️", text: "A wet season = months in a row with lots of rain. A dry season = months in a row with little or none." },
      {
        t: "mcq", skill: "g-pattern", p: "desert", q: "When does the desert city get its rain?",
        c: ["In the cooler months", "In the hottest months", "The same every month", "In one month only"],
        a: 0,
        why: "The bars are from November to April, the cooler months. May to October has 0 mm.",
        notes: {
          "In the hottest months": "The hottest months (June to September) have no bars at all.",
          "The same every month": "Six months have no rain at all, so it is not the same every month.",
          "In one month only": "Six months have some rain: November to April.",
        },
      },
      {
        t: "sort", skill: "g-pattern", q: "Which graph does this fit?", bins: ["Desert city", "Rainforest city"],
        items: [
          { x: "About 70 mm of rain a year", b: 0, why: "The desert's bars are tiny: about 70 mm in a whole year." },
          { x: "About 2250 mm of rain a year", b: 1, why: "The rainforest's bars are huge: over 2000 mm a year." },
          { x: "A temperature range of 17°C", b: 0, why: "Desert: 36 − 19 = 17°C." },
          { x: "Hot every month, range of 1°C", b: 1, why: "Rainforest: 27 to 28°C all year." },
          { x: "Six months with 0 mm", b: 0, why: "The desert has no rain from May to October." },
          { x: "Rain every single month", b: 1, why: "Every rainforest bar is at least 70 mm." },
        ],
      },
      {
        t: "mcq", skill: "g-pattern", q: "A graph shows 27 to 28°C every month and about 2250 mm of rain a year. Which biome fits?",
        c: ["Tropical rainforest", "Hot sandy desert", "Frozen Arctic tundra", "Cold conifer forest"],
        a: 0,
        why: "Hot all year AND lots of rain all year: tropical rainforest.",
        notes: {
          "Hot sandy desert": "A desert is hot but very dry: under 250 mm of rain a year.",
          "Frozen Arctic tundra": "Tundra is below freezing for most of the year.",
          "Cold conifer forest": "Conifer forests have freezing winters. This place is hot all year.",
        },
      },
      { t: "learn", pic: "🔍", text: "Describe = say what the graph shows: the pattern, then numbers with units.", more: "Example: The temperature rises from 19°C in January to a peak of 36°C in August." },
      {
        t: "mcq", skill: "g-describe", p: "desert", q: "Which sentence describes the rainfall best?",
        c: ["Rain peaks at 20 mm in February", "It rains quite a lot sometimes", "The rain is low in the winter", "There is not very much rain"],
        a: 0,
        why: "The best sentence has a month AND a number with a unit.",
        notes: {
          "It rains quite a lot sometimes": "No month and no number. Which month? How many mm?",
          "The rain is low in the winter": "Most of the rain is in winter. And it needs a number with mm.",
          "There is not very much rain": "True, but give a number with a unit, such as about 70 mm a year.",
        },
      },
      {
        t: "write", skill: "g-describe", p: "desert", q: "Describe the climate graph of the desert city.",
        coach: {
          kind: "pe",
          facts: [
            "Desert city (rounded example data). Temperature (°C), January to December: 19, 20, 23, 27, 31, 33, 35, 36, 33, 29, 24, 21.",
            "Rainfall (mm), January to December: 15, 20, 15, 5, 0, 0, 0, 0, 0, 0, 5, 10.",
            "Hottest month: August, 36°C. Coldest month: January, 19°C. Temperature range: 36 − 19 = 17°C.",
            "The temperature rises from January to a peak in August, then falls again.",
            "Wettest month: February, 20 mm. No rain from May to October. Total about 70 mm a year. The rain falls in the cooler months (November to April).",
            "Describe means say what the graph shows, with numbers, units and months. No need to explain why.",
            "A good answer gives the overall pattern (Point) and backs it up with numbers and units (Evidence).",
          ],
          model: "The desert city is hot and very dry. The temperature rises from 19°C in January to a peak of 36°C in August, then falls again, so the range is 17°C. It gets only about 70 mm of rain a year, with the most in February (20 mm) and no rain at all from May to October.",
        },
        parts: [
          { k: "point", label: "Point", hint: "Give the overall pattern in one sentence: hot or mild? wet or dry?", start: "The desert city has a " },
          { k: "evidence", label: "Evidence", hint: "Give numbers with units and months: the hottest, the coldest, the range, the wettest, the total rain.", start: "The hottest month is " },
        ],
      },
      { t: "check" },
      { t: "learn", pic: "🌟", text: "Red line, left axis, °C. Blue bars, right axis, mm.", more: "Next time: why the equator is hot." },
    ],
  },

  /* =====================================================================
     3. Latitude: why the equator is hot
     ===================================================================== */
  {
    id: "hum-3",
    subject: "humanities",
    day: "2026-12-16",
    title: "Latitude: why the equator is hot",
    pic: "☀️",
    goal: "Explain why places near the equator are hotter than places near the poles",
    skills: {
      "lat-define": "I can say what latitude is",
      "lat-angle": "I can explain how the angle of the Sun's rays changes the heat",
      "lat-chain": "I can put the steps of the latitude chain in order",
      "lat-zones": "I can sort places into tropical, temperate and polar zones",
      "lat-explain": "I can explain why the equator is hotter than the poles",
      "wc-sort": "I can tell a weather fact from a climate fact",
      "c-factors": "I can name the factors that affect climate",
    },
    wait: 5,   // answers wait 5 seconds on each new screen (on Rudi's yes, 16 Dec)
    steps: [
      // Warm-up (moved here on Rudi's yes, 16 Dec): hum-2 was done before its warm-up went live.
      { t: "learn", pic: "🔁", text: "Quick warm-up from Monday.", more: "Weather = one time, like today or this morning. Climate = the usual pattern, year after year. A fact about Dubai can be either, so ask: is it one time, or every year?" },
      {
        t: "sort", skill: "wc-sort", q: "Weather or climate?", bins: ["Weather", "Climate"],
        items: [
          { x: "Dubai is hot every summer", b: 1, why: "'Every summer' is a pattern, year after year. That is climate." },
          { x: "It is 38 °C in Dubai today", b: 0, why: "Today = one time. That is weather." },
          { x: "Dubai gets very little rain in a normal year", b: 1, why: "'In a normal year' is the usual pattern. That is climate." },
          { x: "It rained in Dubai last Tuesday", b: 0, why: "Last Tuesday = one time. That is weather." },
          { x: "Winters in Dubai are usually mild", b: 1, why: "'Usually' means the long-term pattern. That is climate." },
        ],
      },
      { t: "learn", pic: "🌬️", text: "Prevailing winds = the wind that blows MOST often, year after year.", more: "Because it is the usual wind over many years, it is a factor that affects climate. Today's wind is weather." },
      {
        t: "mcq", skill: "c-factors", q: "Which one is a factor that affects climate?",
        c: ["Prevailing winds", "Today's wind speed", "This morning's cloud cover", "Yesterday's rainfall"],
        a: 0,
        why: "Prevailing winds blow the same way year after year, so they shape the climate.",
        notes: {
          "Today's wind speed": "Today = one time. That is an element of weather.",
          "This morning's cloud cover": "This morning = one time. That is an element of weather.",
          "Yesterday's rainfall": "Yesterday = one time. That is an element of weather.",
        },
      },
      { t: "learn", pic: "🌍☀️", text: "Big question: why is it hot at the equator and freezing at the poles?", more: "The answer is the angle of the Sun's rays." },
      { t: "learn", pic: ZONES, text: "Latitude = how far north or south of the equator a place is.", more: "It is measured in degrees (°). The equator is 0°. The poles are 90°." },
      {
        t: "mcq", skill: "lat-define", q: "What is the latitude of the equator?",
        c: ["0°", "90°", "45°", "180°"],
        a: 0,
        why: "The equator is the starting line: 0°.",
        notes: {
          "90°": "90° is the North Pole or the South Pole.",
          "45°": "45° is halfway between the equator and a pole.",
          "180°": "Latitude only goes from 0° to 90° north or south.",
        },
      },
      {
        t: "type", skill: "lat-define", q: "What is the latitude of the North Pole? Type the number.",
        ans: { num: 90 },
        why: "The poles are 90° north and 90° south.",
        hint: "It is a right angle.",
        notes: { "0": "0° is the equator. The poles are as far from it as you can go.", "180": "Latitude only goes up to 90° north or south." },
      },
      {
        t: "mcq", skill: "lat-define", q: "Latitude tells you how far a place is…",
        c: ["North or south of the equator", "East or west of Greenwich", "High above the level of the sea", "Away from the nearest big ocean"],
        a: 0,
        why: "Latitude = distance north or south of the equator, in degrees.",
        notes: {
          "East or west of Greenwich": "East or west is longitude. Latitude is north or south.",
          "High above the level of the sea": "Height above the sea is altitude.",
          "Away from the nearest big ocean": "That is distance from the sea, another climate factor.",
        },
      },
      { t: "learn", pic: TORCH, text: "Try this with a torch and paper.", more: "Shine it straight down: a small, bright spot. Tilt it: a big, dim patch." },
      { t: "learn", pic: "🔦 = 🔦", text: "It is the same torch with the same energy.", more: "Spread over a bigger area, each bit of paper gets less." },
      {
        t: "mcq", skill: "lat-angle", q: "You tilt the torch. What happens to the patch of light?",
        c: ["It gets bigger and dimmer", "It gets smaller and brighter", "It stays the same", "It turns a different colour"],
        a: 0,
        why: "Tilting spreads the same light over a bigger area, so each bit is dimmer.",
        notes: {
          "It gets smaller and brighter": "That happens when you point it straight down.",
          "It stays the same": "Try it: the patch stretches out when you tilt.",
          "It turns a different colour": "The colour stays the same. The size and brightness change.",
        },
      },
      { t: "learn", pic: RAYS, text: "At the equator the Sun is high in the sky. Its rays hit the ground straight on.", more: "Near the poles the Sun is low. Its rays hit at a low angle, like the tilted torch." },
      {
        t: "mcq", skill: "lat-angle", q: "Near the poles, how do the Sun's rays hit the ground?",
        c: ["At a low angle, spread out", "Straight on, in a small spot", "Through a thinner atmosphere", "More quickly than at the equator"],
        a: 0,
        why: "The Sun is low near the poles, so the rays hit at a low angle and spread out.",
        notes: {
          "Straight on, in a small spot": "That is the equator, where the Sun is high.",
          "Through a thinner atmosphere": "Low rays travel through MORE atmosphere, not less.",
          "More quickly than at the equator": "Sunlight travels at the same speed everywhere. The angle is what changes.",
        },
      },
      {
        t: "type", skill: "lat-angle", q: "Fill the gap: at the equator, the Sun's energy is packed into a ______ area.",
        ans: { words: ["small"] },
        why: "Straight-on rays pack the energy into a small area, so it gets very hot.",
        hint: "Think of the torch pointing straight down.",
        notes: { "big": "A big area is near the poles, where the rays are low.", "large": "A large area is near the poles, where the rays are low." },
      },
      { t: "learn", pic: "☀️ ↘️ 🌫️🌫️🌫️", text: "A second reason: low rays travel through more atmosphere.", more: "Some energy is soaked up or bounced away on the way, so less reaches the ground." },
      {
        t: "mcq", skill: "lat-angle", q: "Why does more atmosphere make the poles colder?",
        c: ["Less energy reaches the ground", "It adds cold air from space", "It turns the sunlight into wind", "It blocks every bit of light"],
        a: 0,
        why: "The longer the path through the air, the more energy is lost on the way, so less reaches the ground.",
        notes: {
          "It adds cold air from space": "The air does not bring in cold. It takes away some of the Sun's energy.",
          "It turns the sunlight into wind": "The air soaks up or bounces away some energy. It does not turn it into wind.",
          "It blocks every bit of light": "Not every bit: some light still gets through, just less.",
        },
      },
      { t: "learn", pic: "🚫📏", text: "Myth: the equator is hot because it is closer to the Sun.", more: "No! The Sun is about 150 million km away. The equator is hardly any closer. The ANGLE matters." },
      {
        t: "mcq", skill: "lat-angle", q: "A friend says: 'The equator is hot because it is closer to the Sun.' Are they right?",
        c: ["No, it is the angle of the rays", "Yes, it is far closer to the Sun", "Yes, it faces the Sun all night", "No, the equator gets less light"],
        a: 0,
        why: "The distance is almost the same. Straight-on rays at the equator pack the energy into a small area.",
        notes: {
          "Yes, it is far closer to the Sun": "The Sun is about 150 million km away. The equator is hardly any closer.",
          "Yes, it faces the Sun all night": "The equator has night too, every day, as the Earth spins.",
          "No, the equator gets less light": "The equator gets MORE energy on each bit of ground, not less.",
        },
      },
      {
        t: "order", skill: "lat-chain", q: "Put the chain in order: why the equator is hot.",
        items: ["The Sun is high in the sky at the equator", "Its rays hit the ground straight on", "The energy is packed into a small area", "So the ground and air heat up a lot"],
        why: "High Sun → straight-on rays → energy packed in → very hot.",
      },
      {
        t: "order", skill: "lat-chain", q: "Put the chain in order: why the poles are cold.",
        items: ["The Sun is low in the sky near the poles", "Its rays hit the ground at a low angle", "The same energy spreads over a big area", "Each bit of ground gets less heat, so it is cold"],
        why: "Low Sun → low-angle rays → energy spread out → cold.",
      },
      { t: "learn", pic: ZONES, text: "Latitude splits the Earth into zones, north and south.", more: "Tropical: 0° to 23.5°. Temperate: 23.5° to 66.5°. Polar: 66.5° to 90°." },
      {
        t: "sort", skill: "lat-zones", q: "Which zone? Use the latitude.", bins: ["Tropical", "Temperate", "Polar"],
        items: [
          { x: "Singapore (1°N)", b: 0, why: "1° is between 0° and 23.5°: tropical." },
          { x: "London (51°N)", b: 1, why: "51° is between 23.5° and 66.5°: temperate." },
          { x: "Antarctica (about 80°S)", b: 2, why: "80° is between 66.5° and 90°: polar." },
          { x: "Mumbai (19°N)", b: 0, why: "19° is between 0° and 23.5°: tropical." },
          { x: "New York (41°N)", b: 1, why: "41° is between 23.5° and 66.5°: temperate." },
          { x: "North Pole (90°N)", b: 2, why: "90° is the pole itself: polar." },
          { x: "Sydney (34°S)", b: 1, why: "34° south is between 23.5° and 66.5°: temperate." },
        ],
      },
      { t: "learn", pic: "🏙️ 25°N", text: "Dubai is at about 25°N, just north of the tropics (23.5°N).", more: "It is called subtropical: still very hot, with a hot desert climate." },
      {
        t: "mcq", skill: "lat-zones", q: "Dubai is at about 25°N. Where is that?",
        c: ["Just north of the tropics", "Right on the equator line", "Inside the Arctic Circle", "In the southern hemisphere"],
        a: 0,
        why: "The tropics end at 23.5°N. Dubai, at 25°N, is just north of that line.",
        notes: {
          "Right on the equator line": "The equator is 0°. Dubai is 25° north of it.",
          "Inside the Arctic Circle": "The Arctic Circle is at 66.5°N, much further north.",
          "In the southern hemisphere": "N means north. Dubai is in the northern hemisphere.",
        },
      },
      {
        t: "type", skill: "lat-zones", q: "Which zone is usually the hottest: tropical, temperate or polar? Type one word.",
        ans: { words: ["tropical"] },
        why: "The tropical zone is nearest the equator, where the Sun's rays hit most directly.",
        hint: "It is the zone around the equator.",
        notes: { "polar": "The polar zones are the coldest: the rays hit at the lowest angle.", "temperate": "Temperate is in the middle: warm summers, cool winters." },
      },
      { t: "learn", pic: "✍️", text: "PEEL: Point, Evidence, Explain, Link.", more: "Point: answer. Evidence: a fact or example. Explain: how it causes heat. Link: back to the question." },
      {
        t: "write", skill: "lat-explain", q: "Explain why places near the equator are hotter than places near the poles.", keys: ["equator", "poles", "hotter"],
        coach: {
          kind: "peel",
          facts: [
            "Latitude = distance north or south of the equator, in degrees: 0° at the equator, 90° at the poles.",
            "At the equator the Sun is high in the sky, so its rays hit the ground straight on (directly).",
            "Direct rays concentrate the Sun's energy on a small area, so the ground and the air heat up a lot.",
            "Near the poles the Sun is low in the sky, so its rays hit at a low angle and spread the same energy over a bigger area, so each part gets less heat.",
            "Low-angle rays also pass through more atmosphere, which soaks up or bounces away some of the energy, so less reaches the ground.",
            "Torch analogy: a torch pointing straight down makes a small, bright spot; a tilted torch makes a big, dim patch.",
            "Examples: Singapore (about 1°N) is hot all year; Antarctica, around the South Pole, is the coldest continent.",
            "It is NOT because the equator is closer to the Sun: the Sun is about 150 million km away and the difference in distance is tiny.",
          ],
          model: "Places near the equator are hotter than places near the poles because of the angle of the Sun's rays. At the equator the Sun is high in the sky, so its rays hit the ground straight on, for example in Singapore at about 1°N. This concentrates the energy on a small area, like a torch shining straight down, so the ground and air heat up a lot. Near the poles the rays hit at a low angle, so the same energy spreads over a bigger area and passes through more atmosphere. This is why Antarctica is freezing while places near the equator are hot all year.",
        },
        parts: [
          { k: "point", label: "Point", hint: "Finish the sentence: it is about the angle of the Sun's rays.", start: "Places near the equator are hotter than places near the poles because " },
          { k: "evidence", label: "Evidence", hint: "Give a fact: where is the Sun in the sky at the equator, and near the poles? Name a place.", start: "At the equator, " },
          { k: "explain", label: "Explain", hint: "Explain how the angle changes the heat: small area or big area? Use the torch idea.", start: "This means that " },
          { k: "link", label: "Link", hint: "Link back to the question.", start: "So the equator is hotter than the poles because " },
        ],
      },
      { t: "check" },
      { t: "learn", pic: "🌟", text: "High Sun → straight rays → energy packed in → hot.", more: "Low Sun → low rays → energy spread out → cold." },
    ],
  },
];
