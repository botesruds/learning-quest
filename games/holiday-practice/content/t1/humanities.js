// Week 1 test, Individuals and Societies: "Our Precious Earth" (exam Wed 6 Jan).
// Tests round 1 (hum-1 weather and climate, hum-2 climate graphs, hum-3 latitude) and lightly hum-4 (five biomes).
// Weighted to this week's gaps: weather vs climate (the warm-up never reached him), elements vs factors,
// the latitude of the equator, the latitude chain, and climate zones (hemisphere and typed zone).
// No pictures: the zone map and torch would give the answers away.

export default [
  {
    id: "hum-t1",
    subject: "humanities",
    day: "2026-12-18",
    test: true,
    title: "Week 1 test: climate, latitude and biomes",
    pic: "📝",
    goal: "Show what you know about weather, climate, latitude and biomes",
    skills: {
      "wc-sort": "I can tell a weather fact from a climate fact",
      "c-factors": "I can name the factors that affect climate",
      "lat-define": "I can say what latitude is",
      "lat-angle": "I can explain how the angle of the Sun's rays changes the heat",
      "lat-chain": "I can put the steps of the latitude chain in order",
      "lat-zones": "I can sort places into tropical, temperate and polar zones",
      "b-climate": "I can describe the climate of five biomes",
    },
    wait: 5,   // answers wait 5 seconds on each new screen, as in hum-3 (he rushed hum-1)
    steps: [
      { t: "learn", pic: "📝", text: "Week 1 test. One go per question. No hints. Your mark comes at the end.", more: "Then you fix what you missed. Read every word before you answer." },

      /* ---------- Part 1: weather and climate (Monday) ---------- */
      { t: "learn", pic: "1️⃣", text: "Part 1: Weather and climate" },
      {
        t: "sort", skill: "wc-sort", q: "Weather or climate?", bins: ["Weather", "Climate"],
        items: [
          { x: "Dubai's winters are mild, year after year", b: 1, why: "'Year after year' is the usual pattern. That is climate." },
          { x: "It was 21 °C in Dubai at 8 am today", b: 0, why: "8 am today = one time. That is weather." },
          { x: "In Dubai, the rainy months are usually in winter", b: 1, why: "'Usually' means the long-term pattern. That is climate." },
          { x: "Fog covered Dubai Marina this morning", b: 0, why: "This morning = one time. That is weather." },
          { x: "Dubai gets far less rain than London in a normal year", b: 1, why: "'In a normal year' is the usual pattern. That is climate." },
          { x: "The wind is strong in Dubai this afternoon", b: 0, why: "This afternoon = one time. That is weather." },
        ],
      },
      {
        t: "mcq", skill: "wc-sort", q: "Which sentence is about WEATHER?",
        c: ["Dubai had a sandstorm on Monday", "Dubai's summers are long and hot", "Dubai's winters are usually sunny", "Dubai gets little rain most years"],
        a: 0,
        why: "'On Monday' is one time, so the sandstorm is weather. The others are the usual pattern: climate.",
        notes: {
          "Dubai's summers are long and hot": "This happens every year. That is the pattern: climate.",
          "Dubai's winters are usually sunny": "'Usually' tells you it is the long-term pattern: climate.",
          "Dubai gets little rain most years": "'Most years' is the long-term pattern: climate.",
        },
      },
      {
        t: "sort", skill: "c-factors", q: "Element of weather, or factor that affects climate?", bins: ["Element of weather", "Factor that affects climate"],
        items: [
          { x: "Temperature", b: 0, why: "We read temperature on a thermometer every day. It is an element we measure." },
          { x: "Prevailing winds", b: 1, why: "The wind that blows MOST often, year after year, shapes the climate. It is a factor." },
          { x: "Humidity", b: 0, why: "How damp the air is today is something we measure. It is an element." },
          { x: "Distance from the sea", b: 1, why: "Being near or far from the sea changes the climate. It is a factor." },
          { x: "Hours of sunshine", b: 0, why: "We measure sunshine each day. It is an element." },
          { x: "Ocean currents", b: 1, why: "Warm or cold water moving past a coast changes its climate. It is a factor." },
        ],
      },
      {
        t: "type", skill: "c-factors", q: "Prevailing winds: an ELEMENT of weather or a FACTOR that affects climate? Type element or factor.",
        ans: { words: ["factor"] },
        why: "Prevailing winds are the winds that blow most often, year after year. They are a reason for a climate, so they are a factor.",
        hint: "Is it today's wind, or the wind that blows most often over many years?",
        notes: { "element": "Today's wind speed is an element. PREVAILING winds are the usual winds over many years, so they are a factor." },
      },
      {
        t: "type", skill: "wc-sort", q: "'Dubai is humid in most summers.' Is that weather or climate? Type one word.",
        ans: { words: ["climate"] },
        why: "'In most summers' means the usual pattern, year after year. That is climate.",
        hint: "Is it one time, or the usual pattern year after year?",
        notes: { "weather": "Humidity is an element of weather, but 'in most summers' makes it the long-term pattern: climate." },
      },
      {
        t: "mcq", skill: "c-factors", q: "Why is temperature NOT a factor that affects climate?",
        c: ["It is something we measure", "It only changes in summer", "It is the same everywhere", "It is not part of the weather"],
        a: 0,
        why: "Temperature is an element: we measure it. Factors are the reasons it is high or low, like latitude or altitude.",
        notes: {
          "It only changes in summer": "Temperature changes all year. The point is that we measure it, so it is an element.",
          "It is the same everywhere": "Temperature is very different from place to place. It is an element we measure.",
          "It is not part of the weather": "Temperature IS part of the weather. That is why it is an element, not a factor.",
        },
      },

      /* ---------- Part 2: latitude (Wednesday) ---------- */
      { t: "learn", pic: "2️⃣", text: "Part 2: Latitude" },
      {
        t: "type", skill: "lat-define", q: "The equator is the starting line for latitude. What is its latitude? Type the number of degrees.",
        ans: { num: 0 },
        why: "The equator is 0°. Latitude counts up from there to 90° at each pole.",
        hint: "It is the starting line, so the count begins here.",
        notes: { "180": "Latitude never reaches 180°. The equator is the start: 0°.", "90": "90° is a pole. The equator is the start: 0°.", "360": "Latitude only goes from 0° to 90°. The equator is 0°." },
      },
      {
        t: "mcq", skill: "lat-define", q: "Latitude goes from…",
        c: ["0° to 90° north or south", "0° to 180° north or south", "0° to 360° around the Earth", "0° to 45° north or south"],
        a: 0,
        why: "Latitude starts at 0° at the equator and reaches 90° at the North Pole and the South Pole.",
        notes: {
          "0° to 180° north or south": "180° is used for longitude (east or west), not latitude. Latitude stops at 90°, the poles.",
          "0° to 360° around the Earth": "A full turn is 360°, but latitude stops at the poles: 90°.",
          "0° to 45° north or south": "45° is only halfway to a pole. Latitude goes on to 90°.",
        },
      },
      {
        t: "mcq", skill: "lat-angle", q: "At midday near the equator, where is the Sun?",
        c: ["High in the sky", "Low in the sky", "Below the horizon", "Halfway up the sky"],
        a: 0,
        why: "Near the equator the midday Sun is high, so its rays hit the ground almost straight on.",
        notes: {
          "Low in the sky": "A low Sun is near the poles. Near the equator it is high.",
          "Below the horizon": "At midday the Sun is up. Near the equator it is high in the sky.",
          "Halfway up the sky": "Higher than that: near the equator the midday Sun is almost overhead.",
        },
      },
      {
        t: "type", skill: "lat-angle", q: "Fill the gap: near the poles, the Sun's energy is spread over a ______ area.",
        ans: { words: ["big", "bigger", "large", "larger", "wide", "wider", "huge"] },
        why: "Low-angle rays spread the same energy over a big area, so each bit of ground gets less heat.",
        hint: "Think of the tilted torch: what happens to the patch of light?",
        notes: { "small": "A small area is at the equator, where the rays hit straight on. Near the poles it is spread over a big area.", "smaller": "A smaller area is at the equator. Near the poles it is spread over a big area." },
      },
      {
        t: "order", skill: "lat-chain", q: "Put the chain in order: why a place near a pole is cold.",
        items: ["The place is far from the equator", "The Sun stays low in its sky", "Its rays reach the ground at a low angle", "The energy is spread over a large area", "Each part of the ground gets little heat"],
        why: "Far from the equator → low Sun → low-angle rays → energy spread out → little heat. Start with where the place is.",
      },
      {
        t: "sort", skill: "lat-zones", q: "Which zone? Use the latitude.", bins: ["Tropical", "Temperate", "Polar"],
        items: [
          { x: "Jakarta (about 6°S)", b: 0, why: "6° is between 0° and 23.5°: tropical. South works the same as north." },
          { x: "Paris (about 49°N)", b: 1, why: "49° is between 23.5° and 66.5°: temperate." },
          { x: "Svalbard (about 78°N)", b: 2, why: "78° is between 66.5° and 90°: polar." },
          { x: "Bangkok (about 14°N)", b: 0, why: "14° is between 0° and 23.5°: tropical." },
          { x: "Buenos Aires (about 35°S)", b: 1, why: "35° south is between 23.5° and 66.5°: temperate." },
          { x: "The South Pole (90°S)", b: 2, why: "90° is the pole itself: polar." },
          { x: "Tokyo (about 36°N)", b: 1, why: "36° is between 23.5° and 66.5°: temperate." },
        ],
      },
      {
        t: "mcq", skill: "lat-zones", q: "A town is at 40°S. Which is true?",
        c: ["It is south of the equator", "It is north of the equator", "It is inside the tropics", "It is in the polar zone"],
        a: 0,
        why: "S means south, so it is in the southern hemisphere. 40° is between 23.5° and 66.5°, so it is temperate.",
        notes: {
          "It is north of the equator": "S stands for south. N would mean north of the equator.",
          "It is inside the tropics": "The tropics stop at 23.5°. 40° is further from the equator: temperate.",
          "It is in the polar zone": "The polar zone starts at 66.5°. 40° is temperate.",
        },
      },
      {
        t: "type", skill: "lat-zones", q: "A city is at 10°S. Which zone is it in: tropical, temperate or polar? Type one word.",
        ans: { words: ["tropical"] },
        why: "10° is between 0° and 23.5°, so it is tropical. South of the equator uses the same zones as north.",
        hint: "Is 10 less than 23.5? South uses the same numbers as north.",
        notes: { "temperate": "Temperate starts at 23.5°. 10° is closer to the equator: tropical.", "polar": "Polar starts at 66.5°. 10° is close to the equator: tropical." },
      },
      {
        t: "order", skill: "lat-chain", q: "Put the chain in order: why a place near the equator is hot.",
        items: ["The place is close to the equator", "The midday Sun is high, so rays hit almost straight on", "The energy is packed into a small area", "The ground and the air heat up a lot"],
        why: "Close to the equator → high Sun, straight-on rays → energy packed in → very hot.",
      },

      /* ---------- Part 3: biomes (Thursday) ---------- */
      { t: "learn", pic: "3️⃣", text: "Part 3: Biomes" },
      {
        t: "sort", skill: "b-climate", q: "Which biome has this climate?", bins: ["Tropical rainforest", "Hot desert", "Tundra"],
        items: [
          { x: "About 27 °C in every month", b: 0, why: "Hot and the same all year: tropical rainforest." },
          { x: "Below 0 °C for most of the year", b: 2, why: "Freezing most of the year, with a short cool summer: tundra." },
          { x: "Very hot summers and under 250 mm of rain a year", b: 1, why: "Very hot and very dry: hot desert." },
          { x: "Often over 2000 mm of rain a year", b: 0, why: "Huge amounts of rain: tropical rainforest." },
          { x: "Ground that stays frozen all year (permafrost)", b: 2, why: "Permafrost is under the tundra." },
          { x: "Hot days but cold nights, with few clouds", b: 1, why: "Few clouds let the heat escape at night: hot desert." },
        ],
      },
      {
        t: "mcq", skill: "b-climate", q: "Which biome is hot all year, with a wet season and a dry season?",
        c: ["Savanna", "Tundra", "Tropical rainforest", "Temperate deciduous forest"],
        a: 0,
        why: "Hot all year, plus a wet season and a dry season: savanna, grassland with scattered trees.",
        notes: {
          "Tundra": "Tundra is below freezing for most of the year, not hot.",
          "Tropical rainforest": "A rainforest is hot, but it has rain every month, with no real dry season.",
          "Temperate deciduous forest": "This has four seasons, with cool winters and rain all year.",
        },
      },
      {
        t: "mcq", skill: "lat-angle", q: "The tundra is in the far north. Why is it so cold?",
        c: ["The Sun's rays hit at a low angle", "It is further away from the Sun", "The permafrost makes the air cold", "Strong winds blow the heat away"],
        a: 0,
        why: "Far north = high latitude. The Sun is low, so its rays hit at a low angle and spread their energy over a big area.",
        notes: {
          "It is further away from the Sun": "That is the myth. The distance hardly changes. The ANGLE of the rays is what matters.",
          "The permafrost makes the air cold": "Permafrost is a result of the cold, not the cause. The cause is the low angle of the rays.",
          "Strong winds blow the heat away": "Wind can make it feel colder, but the main reason is the low angle of the Sun's rays.",
        },
      },
      {
        t: "type", skill: "b-climate", q: "A biome is very hot in summer and gets about 100 mm of rain a year. Which biome is it?",
        ans: { words: ["hot desert", "desert"] },
        why: "Very hot with under 250 mm of rain a year: hot desert. Dubai is in one.",
        hint: "Dubai is in this biome.",
        notes: { "tundra": "Tundra is dry too, but it is freezing most of the year, not very hot.", "savanna": "A savanna has a wet season with far more rain than 100 mm.", "rainforest": "A rainforest gets over 2000 mm of rain a year, not 100 mm." },
      },

      /* ---------- Part 4: writing ---------- */
      { t: "learn", pic: "4️⃣", text: "Part 4: Writing", more: "Use PEEL: Point, Evidence, Explain, Link." },
      {
        t: "write", skill: "lat-angle", q: "Colombo is at about 7°N. Stockholm is at about 59°N. Explain why Colombo is hotter than Stockholm.", keys: ["Colombo", "Stockholm", "hotter"],
        coach: {
          kind: "peel",
          facts: [
            "Colombo (Sri Lanka) is at about 7°N, close to the equator. It is hot all year.",
            "Stockholm (Sweden) is at about 59°N, much further from the equator. It has cold winters and mild summers.",
            "Latitude = distance north or south of the equator, in degrees: 0° at the equator, 90° at the poles.",
            "Near the equator the Sun is high in the sky, so its rays hit the ground almost straight on and the energy is packed into a small area, so the ground and air heat up a lot.",
            "Further from the equator the Sun is lower in the sky, so its rays hit at a low angle and the same energy spreads over a bigger area, so each part gets less heat.",
            "Low-angle rays also pass through more atmosphere, which soaks up or bounces away some energy, so less reaches the ground.",
            "Torch idea: straight down = small, bright spot; tilted = big, dim patch.",
            "It is NOT because Colombo is closer to the Sun: the difference in distance is tiny.",
            "A good PEEL answer: Point says it is because of latitude and the angle of the Sun's rays; Evidence uses the two latitudes; Explain says small area versus big area; Link returns to Colombo and Stockholm.",
          ],
          model: "Colombo is hotter than Stockholm because it is much closer to the equator, so the Sun's rays hit it at a higher angle. Colombo is at about 7°N, where the midday Sun is high in the sky, but Stockholm is at about 59°N, where the Sun is much lower. This means that in Colombo the rays hit almost straight on and pack the energy into a small area, like a torch shining straight down, while in Stockholm the same energy is spread over a bigger area and passes through more atmosphere. So Colombo is hotter because its low latitude gives it more concentrated heat from the Sun.",
        },
        parts: [
          { k: "point", label: "Point", hint: "Answer the question in one sentence: it is about latitude and the angle of the Sun's rays.", start: "Colombo is hotter than Stockholm because " },
          { k: "evidence", label: "Evidence", hint: "Use the two latitudes. Where is the Sun in the sky in each place?", start: "Colombo is at about 7°N, " },
          { k: "explain", label: "Explain", hint: "Small area or big area? Use the torch idea.", start: "This means that " },
          { k: "link", label: "Link", hint: "Link back to the question: Colombo and Stockholm.", start: "So Colombo is hotter than Stockholm because " },
        ],
      },
      { t: "check" },
      { t: "learn", pic: "🌟", text: "Test done! Every question you fixed is now stronger.", more: "Your exam on 6 January is on this unit: Our Precious Earth." },
    ],
  },
];
