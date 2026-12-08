/* Science Unit 5 topics, part 2: days 7 to 12 (lessons 5 to 9), the scout reports, the practice test mix and badges.
   Facts checked 8 Dec 2026: the Sun is a medium-sized star about 4.6 billion years old, about halfway through its life,
   powered by hydrogen fusing into helium in a core of about 15 million °C; the Milky Way has 100 to 400 billion stars and is
   about 100,000 light years across; estimates of galaxies in the observable universe range from hundreds of billions to about
   2 trillion; Earth's axis is tilted 23.5°; Earth is closest to the Sun in early January; light travels about 300,000 km
   every second, so a light year is about 9.5 trillion km (about 63,000 AU); 1 AU is about 150 million km; Proxima Centauri,
   the nearest star after the Sun, is about 4.2 light years away; the Andromeda galaxy is about 2.5 million light years away. */
import { pick, shuffle } from "../../js/qcore.js";
import { C, Q, ck, W, STEPS } from "./topics.js";
import { STARS, starRow, starSizes, sunCore, galaxyPic, scaleLadder, SCALE, tiltPic, torchPic, TiltTool, DAYLEN, dayTable, AU, scaleWalk, ScaleWalkTool, lightPic,
  gBars, orbitPic, pullPic, emojiPic } from "./kit.js";

/* ================= Day 7: the Sun is a star (lesson 5, practical 3) ================= */
STEPS.push({ id: 7, title: "The Sun is a star", short: "The Sun is a star",
  learn: [
    { t: "show", h: "Our closest star", b: `<p>The Sun is a <b>star</b>, the closest one to us. The stars you see at night are suns too.</p><p>They look like tiny dots because they are incredibly far away.</p>`, v: () => emojiPic("☀️ = ⭐"), rule: "The Sun is a star." },
    { t: "show", h: "How a star shines", b: `<p>Deep in the Sun's <b>core</b> it is about 15 million °C. There, the centres of hydrogen atoms smash together and join to make <b>helium</b>.</p><p>This is <b>nuclear fusion</b>, and it releases huge amounts of energy, which leaves the Sun as light and heat.</p>`, v: () => sunCore(), rule: "Stars release energy by fusion: hydrogen joins to make helium." },
    { t: "try", h: "Your turn", q: { ask: "Where does the Sun's energy come from?", choices: ["Fusion of hydrogen into helium", "Burning coal and oil inside it", "Light it reflects from other stars"], ans: 0, why: "Stars shine by nuclear fusion in their cores. They don't burn fuel like a fire." } },
    { t: "show", h: "Colour tells temperature", b: `<p>In class you'll sort photos of stars by colour. A star's colour tells you how hot its surface is:</p><p><b>red</b> is the coolest, then orange, yellow, white, and <b>blue</b> is the hottest.</p><p>Our Sun's surface is about 5,500 °C, and it looks yellow-white.</p>`, v: () => starRow({ temps: true }), rule: "Red stars are cooler. Blue stars are hotter." },
    { t: "try", h: "Your turn", q: { ask: "Which star has the hottest surface?", choices: ["A blue star", "A red star", "A yellow star"], ans: 0, why: "Blue is the hottest star colour, over 20,000 °C." } },
    { t: "show", h: "Big, small, young, old", b: `<p>Stars come in many sizes. <b>Red dwarfs</b> are small and cool, and live for a very long time. <b>Blue giants</b> are huge and hot, and burn out in a few million years.</p><p>Our Sun is a <b>medium-sized</b> star, about 4.6 billion years old: roughly halfway through its life. Near the end it will swell into a <b>red giant</b>.</p>`, v: () => starSizes(), rule: "The Sun is a medium-sized, middle-aged star." },
    { t: "try", h: "Your turn", q: { ask: "Compared with other stars, our Sun is…", choices: ["A medium star, about halfway through its life", "The biggest and hottest star in our galaxy", "A tiny red dwarf that was born very recently"], ans: 0, why: "The Sun is an ordinary, medium-sized star about 4.6 billion years old." } },
  ],
  gen: [
    () => pick([
      () => Q("What is the Sun?", C("A star", "A planet", "A moon", "A galaxy"), "The Sun is a star: the closest one to the Earth.", "It makes its own light."),
      () => Q("Type the word: the Sun is our closest ___.", W("star"), "The Sun is a star, just much closer than the others.", "Four letters."),
      () => Q("Why do other stars look like tiny dots?", C("They are incredibly far away", "They are much smaller than planets", "They give out very little light", "They are hidden behind the Moon"), "Many stars are as big as the Sun or bigger, but they are very far away.", "Distance makes things look small."),
    ])(),
    () => pick([
      () => Q("What happens in the Sun's core?", C("Hydrogen fuses to make helium", "Coal burns to make smoke", "Water boils to make steam", "Rock melts to make lava"), "Nuclear fusion joins hydrogen into helium and releases energy.", "Fusion…"),
      () => Q("Type the word: stars release energy by nuclear ___.", W("fusion"), "In fusion, small atoms join to make bigger ones, releasing energy.", "It means joining together."),
      () => Q("Which gas is the main fuel for fusion in the Sun?", C("Hydrogen", "Oxygen", "Carbon dioxide", "Nitrogen"), "Hydrogen fuses into helium in the Sun's core.", "The lightest gas."),
      () => Q("About how hot is the Sun's core?", C("15 million °C", "100 °C", "5,000 °C", "1 million °C"), "The core is about 15 million °C: hot enough for fusion.", "It's the hottest part, by far."),
    ])(),
    () => pick([
      () => { const two = shuffle(STARS).slice(0, 2), hot = two[0].rank > two[1].rank ? two[0] : two[1], cold = hot === two[0] ? two[1] : two[0];
        return Q(`Which is hotter: a ${two[0].n.toLowerCase()} star or a ${two[1].n.toLowerCase()} star?`, C(`The ${hot.n.toLowerCase()} star`, `The ${cold.n.toLowerCase()} star`), `Red is coolest, then orange, yellow, white, and blue is hottest. ${hot.n} is ${hot.t}.`, "Red is cool, blue is hot.", () => starRow()); },
      () => Q("Tap the coolest star.", { tap: { pic: () => starRow({ names: false, order: shuffle(STARS.map(s => s.k)) }), ans: "red", name: "red star" } }, "Red stars are the coolest, about 3,000 °C.", "Cool colours aren't what you'd guess: red is cool for stars."),
      () => Q("Put the star colours in order from coolest to hottest.", { order: ["Red", "Orange", "Yellow", "White", "Blue"] }, "Red, orange, yellow, white, blue: from about 3,000 °C to over 20,000 °C.", "Start with red."),
      () => Q("Our Sun's surface is about 5,500 °C. What colour star is it?", C("Yellow-white", "Deep red", "Bright blue"), "The Sun is a yellow-white star.", "In the middle of the colour scale."),
    ])(),
    () => pick([
      () => Q("Which kind of star lives the longest?", C("A red dwarf", "A blue giant", "A supergiant"), "Small, cool red dwarfs use their fuel very slowly and live for a very long time.", "Small and slow."),
      () => Q("How old is the Sun?", C("About 4.6 billion years", "About 4,600 years", "About 46 million years", "About 460 years"), "The Sun formed about 4.6 billion years ago.", "Billions."),
      () => Q("What will the Sun become near the end of its life?", C("A red giant", "A blue giant", "A planet", "A galaxy"), "The Sun will swell up into a red giant.", "It swells and cools."),
    ])(),
  ],
  checks: [
    ck("Why is the Sun called a star?", "It makes its own light by fusion", ["It is the biggest object in space", "It is the hottest planet nearby", "It only shines in the daytime"], "Stars release energy by fusion. Planets and moons only reflect light."),
    ck("Why can a star's colour tell us its temperature?", "Hotter stars glow bluer, cooler ones redder", ["Colour shows which gas is burning on the star's surface", "Red stars are nearer to the Earth", "Blue stars have cold water in them"], "Just like metal in a fire glows red, then white when hotter, star colour follows temperature."),
    ck("Why will the Sun not shine for ever?", "It will run out of hydrogen to fuse", ["The planets will block its light", "It will cool down by next century", "Other stars nearby will slowly take away its energy"], "Fusion uses up hydrogen. In billions of years the Sun will change."),
    ck("A blue giant and a red dwarf are born at the same time. Which dies first?", "The blue giant", ["The red dwarf", "They die together", "Neither of them"], "Big, hot stars use their fuel fast and live only a few million years."),
    ck("How does the Sun compare to other stars?", "Medium-sized and middle-aged", ["The biggest and brightest star anywhere in the galaxy", "The youngest star there is", "Smaller than every planet"], "The Sun is an ordinary star, halfway through its life."),
  ],
});

/* ================= Day 8: galaxies (lesson 6) ================= */
STEPS.push({ id: 8, title: "Galaxies: cities of stars", short: "Galaxies",
  learn: [
    { t: "show", h: "A city of stars", b: `<p>A <b>galaxy</b> is a huge group of stars, gas and dust, held together by <b>gravity</b>.</p><p>Our galaxy is the <b>Milky Way</b>. It is a spiral, with 100 to 400 billion stars. The Sun is just one of them.</p>`, v: () => galaxyPic(), rule: "The Sun is one star in the Milky Way galaxy." },
    { t: "try", h: "Your turn", q: { ask: "The Sun is part of which galaxy?", choices: ["The Milky Way", "Andromeda", "The Solar System"], ans: 0, why: "Our Sun and its planets are inside the Milky Way galaxy." } },
    { t: "show", h: "Solar system vs galaxy", b: `<p>The <b>Solar System</b> is the Sun and everything that orbits it: 8 planets, their moons, and lots of smaller rocks.</p><p>The Milky Way is about <b>100,000 light years</b> across. If the whole Solar System were the size of a coin, the Milky Way would be about 2,500 km wide.</p>`, v: () => scaleLadder({ order: ["earth", "system", "galaxy"] }), rule: "A galaxy is far, far bigger than a solar system." },
    { t: "show", h: "How many galaxies?", b: `<p>The Hubble Space Telescope stared at a tiny, dark patch of sky for days. The photo was full of thousands of galaxies.</p><p>Astronomers estimate there are <b>hundreds of billions</b> of galaxies in the part of the universe we can see, maybe up to 2 trillion. The nearest big one, <b>Andromeda</b>, is about 2.5 million light years away.</p>`, v: () => emojiPic("🌌 🌌 🌌 🌌 🌌"), rule: "There are hundreds of billions of galaxies, or more." },
    { t: "try", h: "Your turn", q: { ask: "Which is the biggest?", choices: ["The observable universe", "The Milky Way", "The Solar System"], ans: 0, why: "Earth, then the Solar System, then the Milky Way, then the observable universe with its billions of galaxies." } },
    { t: "show", h: "Our address in space", b: `<p>Earth → Solar System → Milky Way galaxy → the observable universe.</p><p>Each step up is unbelievably bigger than the one before. That's why scientists use <b>models</b> to picture things they can never see all at once.</p>`, v: () => scaleLadder(), rule: "Earth, Solar System, Milky Way, universe: each far bigger than the last." },
  ],
  gen: [
    () => pick([
      () => Q("What is a galaxy?", C("A huge group of stars held together by gravity", "A planet with lots of moons orbiting it", "The Sun and the planets that orbit it", "A cloud of gas between two planets"), "A galaxy is billions of stars, gas and dust, held by gravity.", "Billions of…"),
      () => Q("Type the name of our galaxy: the Milky ___.", W("way"), "Our galaxy is the Milky Way.", "Three letters."),
      () => Q("What holds a galaxy together?", C("Gravity", "Light", "Magnetism", "Heat"), "Gravity pulls all the stars of a galaxy together.", "The force in every lesson of this unit."),
      () => Q("What shape is the Milky Way?", C("A spiral", "A cube", "A straight line", "A ring"), "The Milky Way is a spiral galaxy, with arms curling out from the centre.", "Look at the picture.", () => galaxyPic({ here: false, cap: "Our galaxy" })),
    ])(),
    () => pick([
      () => Q("About how many stars are in the Milky Way?", C("100 to 400 billion", "About 8", "About 1,000", "About 1 million"), "The Milky Way has 100 to 400 billion stars.", "Billions."),
      () => Q("About how many galaxies are there in the observable universe?", C("Hundreds of billions, or more", "Exactly one, our own Milky Way, and nothing else", "About ten", "A few thousand"), "Estimates range from hundreds of billions to about 2 trillion.", "Think huge."),
      () => Q("About how wide is the Milky Way?", C("100,000 light years", "100,000 km", "100 km", "1 light year"), "The Milky Way is about 100,000 light years across.", "Light years."),
      () => Q("What is the nearest big galaxy to the Milky Way?", C("Andromeda", "The Moon", "Jupiter", "The Sun"), "Andromeda is about 2.5 million light years away.", "It's another galaxy, not a planet or a star."),
    ])(),
    () => pick([
      () => Q("Put these in order from smallest to biggest.", { order: ["Earth", "Solar System", "Milky Way", "Observable universe"] }, "Earth is inside the Solar System, which is inside the Milky Way, which is one of billions of galaxies in the universe.", "Start with our planet."),
      () => Q("What is inside what?", C("The Solar System is inside the Milky Way", "The Milky Way is inside the Solar System", "The Sun is outside every galaxy"), "Our Solar System is one small part of the Milky Way.", "The galaxy is far bigger."),
      () => Q("Which is NOT in the Solar System?", C("The Andromeda galaxy", "Jupiter, the biggest planet", "The Moon", "The Sun"), "Andromeda is a whole separate galaxy, millions of light years away.", "Which one is a galaxy?"),
    ])(),
  ],
  checks: [
    ck("Why do we say the Sun is 'part of' the Milky Way?", "It is one of the billions of stars in it", ["The Milky Way is a cloud that orbits around the Sun", "The Sun made the Milky Way", "The Milky Way is the Sun's light"], "The Milky Way is a group of billions of stars, and the Sun is one of them."),
    ck("How was the huge number of galaxies estimated?", "Counting galaxies in a tiny patch of sky and scaling up", ["Astronomers visited each galaxy in a spaceship", "Counting the stars we see on a clear night", "Counting every galaxy one by one with a telescope over many years"], "Hubble photos of tiny patches showed thousands of galaxies, so the whole sky must hold billions."),
    ck("Why do scientists use models for galaxies?", "They are far too big to see all at once", ["Galaxies are too hot to look at", "Galaxies only exist in books", "Models are cheaper than buying telescopes"], "We live inside the Milky Way and can't step outside to see it, so models help."),
    ck("How does a galaxy compare with a solar system?", "A galaxy has billions of stars, a solar system has one", ["A galaxy is about the same size as one solar system, just with more planets", "A galaxy is smaller than a solar system", "A galaxy is one star with planets"], "A solar system has one star. A galaxy has billions."),
  ],
});

/* ================= Day 9: the tilt makes the seasons (lesson 7, practical 4) ================= */
STEPS.push({ id: 9, title: "Earth's tilt makes the seasons", short: "Tilt and seasons",
  learn: [
    { t: "show", h: "A tilted Earth", b: `<p>The Earth spins on an imaginary line called its <b>axis</b>. The axis is <b>tilted</b> by 23.5°.</p><p>As the Earth orbits the Sun, its axis always points the same way in space.</p>`, v: () => tiltPic({ angle: true }), rule: "The Earth is tilted on its axis by 23.5°." },
    { t: "show", h: "It isn't the distance", b: `<p>Many people think summer comes when the Earth is closer to the Sun. But the Earth is <b>closest</b> to the Sun in early <b>January</b>, which is winter in Dubai and London!</p><p>And if distance caused the seasons, both halves of the Earth would have summer together. They don't.</p>`, v: () => emojiPic("☀️ 🌍 January: closest!"), rule: "Seasons are caused by the tilt, not by distance from the Sun." },
    { t: "try", h: "Your turn", q: { ask: "What causes the seasons?", choices: ["The Earth's tilted axis", "The Earth's distance from the Sun", "The Moon's gravity"], ans: 0, why: "The tilt changes how directly sunlight hits each half of the Earth through the year." } },
    { t: "show", h: "The torch test", b: `<p>Shine a torch straight down: a small, bright, <b>concentrated</b> patch. Tilt the torch: the same light <b>spreads out</b> over a bigger, dimmer patch.</p><p>When the Sun is high in the sky, its light is concentrated and heats the ground strongly. When it's low, the light is spread out.</p>`, v: () => torchPic(), rule: "High Sun: concentrated light, more heating. Low Sun: spread out, less heating." },
    { t: "show", h: "Move the Earth round", b: `<p>Switch between June and December. Watch which half leans towards the Sun.</p>`, v: () => TiltTool(), rule: "The half leaning towards the Sun has summer." },
    { t: "try", h: "Your turn", q: { ask: "In June the north leans towards the Sun. What season is it in Dubai?", choices: ["Summer", "Winter", "Autumn"], ans: 0, why: "Dubai is in the northern hemisphere, which leans towards the Sun in June." } },
  ],
  gen: [
    () => pick([
      () => Q("By how many degrees is the Earth's axis tilted?", C("23.5°", "90°", "0°", "45°"), "The Earth's axis is tilted 23.5°.", "A little less than a quarter of 90°."),
      () => Q("Type the word: the imaginary line the Earth spins around is its ___.", W("axis"), "The Earth spins around its axis, which is tilted.", "Four letters."),
      () => Q("What causes the seasons?", C("The tilt of the Earth's axis", "The Earth's distance from the Sun", "Clouds blocking the Sun", "The Moon blocking sunlight"), "The tilt changes how high the Sun gets and how long days are.", "Not distance!"),
      () => Q("When is the Earth closest to the Sun?", C("Early January", "Early July", "Every afternoon"), "The Earth is closest in early January, during the northern winter. So distance can't cause the seasons.", "It surprises most people."),
    ])(),
    () => pick([
      () => Q("A torch shines straight down on the floor. The patch of light is…", C("Small and bright", "Big and dim", "The same as when tilted"), "Straight down, the light is concentrated on a small area.", "Concentrated or spread out?", () => torchPic()),
      () => Q("Why does summer sunlight heat the ground more?", C("The Sun is higher, so light is concentrated", "The Sun is nearer to us, so it is hotter", "There is more air to trap the heat", "Summer sunlight is a different colour"), "A high Sun puts the same light on a smaller area, so each bit heats up more.", "Think of the torch."),
      () => Q("In winter the Sun is low in the sky. Its light is…", C("Spread out over a bigger area", "Concentrated on a small area", "Blocked by the Moon"), "Low-angle light spreads out, so it heats less.", "Tilted torch."),
    ])(),
    () => pick([
      () => Q("In June, which hemisphere leans towards the Sun?", C("The northern hemisphere", "The southern hemisphere", "Neither of them"), "In June the north leans in, so it's summer in the north.", "Dubai has summer in June.", () => tiltPic({ month: "jun" })),
      () => Q("In December, which hemisphere leans towards the Sun?", C("The southern hemisphere", "The northern hemisphere", "Both of them"), "In December the south leans in, so Sydney has summer.", "Christmas in Australia is hot.", () => tiltPic({ month: "dec" })),
      () => Q("Tap the hemisphere that is having summer.", { tap: { pic: () => tiltPic({ month: "dec" }), ans: "south", name: "southern hemisphere" } }, "In December the southern hemisphere leans towards the Sun, so it has summer.", "Which half leans towards the Sun?"),
    ])(),
  ],
  checks: [
    ck("Why can't the distance from the Sun cause the seasons?", "Earth is closest in January, in the north's winter", ["The distance from the Sun never changes at all during the year", "The Sun is too hot for distance to matter", "Seasons happen on the Moon too"], "If distance caused summer, January would be summer in the north. It isn't."),
    ck("Why is it hotter when the Sun is high in the sky?", "The light is concentrated on a smaller area", ["The Sun is much closer to the Earth at midday", "There are fewer clouds at noon", "The air gets thinner at midday"], "Like a torch pointed straight down: same light, smaller patch, more heating."),
    ck("Why does the half of the Earth leaning towards the Sun have summer?", "The Sun is higher and days are longer there", ["It is much closer to the Sun than the other half is", "It spins faster than the other half", "The Moon shines on it more"], "Leaning in means a higher Sun and longer days, so more heating."),
    ck("Why does the tilt cause seasons only because the Earth orbits?", "Each half takes turns leaning towards the Sun", ["The tilt changes all the time, every day, as the Earth moves round", "The Sun tilts towards each half in turn", "The Earth flips over every six months"], "The axis stays pointing the same way in space, so as the Earth goes round, first the north then the south leans in."),
  ],
});

/* ================= Day 10: day length and the two hemispheres (lesson 7) ================= */
STEPS.push({ id: 10, title: "Day length and opposite seasons", short: "Day length",
  learn: [
    { t: "show", h: "Longer days in summer", b: `<p>The half of the Earth leaning towards the Sun has <b>longer days</b>: the Sun is up for more hours.</p><p>Long days plus a high Sun mean more heating: summer.</p>`, v: () => dayTable({ only: ["london", "dubai"] }), rule: "In summer, days are longer and the Sun is higher." },
    { t: "show", h: "Opposite seasons", b: `<p>When the north leans towards the Sun, the south leans away. So the two hemispheres always have <b>opposite seasons</b>.</p><p>In June, London has 16½ hours of daylight. Sydney, in the south, has only about 10.</p>`, v: () => dayTable({ only: ["london", "sydney"] }), rule: "Northern summer = southern winter." },
    { t: "try", h: "Your turn", b: `<p>London: 16.5 hours of daylight on 21 June, 8 hours on 21 December.</p>`, q: { ask: "How many more hours of daylight in June than December?", a: { num: 8.5 }, why: "16.5 − 8 = 8.5 hours more." } },
    { t: "show", h: "Near the equator, little change", b: `<p>The further a place is from the equator, the more its day length changes.</p><p>Singapore, almost on the equator, has about 12 hours all year. Dubai changes by about 3 hours. London changes by 8½ hours. Near the poles, summer has days when the Sun never sets!</p>`, v: () => dayTable(), rule: "Further from the equator: bigger changes in day length." },
    { t: "try", h: "Your turn", q: { ask: "Which city's day length changes the least through the year?", choices: ["Singapore", "London", "Sydney"], ans: 0, why: "Singapore is almost on the equator, so it has about 12 hours of daylight all year." } },
    { t: "show", h: "Equal day and night", b: `<p>Twice a year, around 20 March and 22 September, neither half leans towards the Sun. Day and night are about 12 hours each everywhere. These days are the <b>equinoxes</b>.</p>`, v: () => emojiPic("🌗 12 h + 12 h"), rule: "At the equinoxes, day and night are about equal everywhere." },
  ],
  gen: [
    () => { const d = pick(DAYLEN.filter(x => x.k !== "singapore")), m = pick(["jun", "dec"]); return Q(`Use the table. How many hours of daylight does ${d.n} get on 21 ${m === "jun" ? "June" : "December"}?`, { num: d[m] }, `${d.n} gets about ${d[m]} hours on 21 ${m === "jun" ? "June" : "December"}.`, "Find the city's row, then the month's column.", () => dayTable(), "Hours ="); },
    () => { const d = pick(DAYLEN.filter(x => x.k !== "singapore")), diff = Math.abs(d.jun - d.dec); return { q: `Use the table. By how many hours does the day length in ${d.n} change between June and December?`, v: () => dayTable(),
      steps: [{ p: "Longer day (hours) =", a: { num: Math.max(d.jun, d.dec) }, hint: "Which month has more daylight?" }, { p: "Shorter day (hours) =", a: { num: Math.min(d.jun, d.dec) }, hint: "And the other month." }],
      final: { p: "Difference (hours) =", a: { num: diff }, hint: "Longer minus shorter." }, why: `${Math.max(d.jun, d.dec)} − ${Math.min(d.jun, d.dec)} = ${diff} hours.` }; },
    () => pick([
      () => Q("In December it is summer in…", C("Sydney, Australia", "London, England", "Dubai, UAE"), "Sydney is in the southern hemisphere, which leans towards the Sun in December.", "Which city is in the south?"),
      () => Q("Why do Australia and the UAE have opposite seasons?", C("They are in opposite hemispheres", "Australia is closer to the Sun", "Australia is bigger than the UAE", "The UAE has more desert"), "When one hemisphere leans in, the other leans away.", "North and south."),
      () => Q("Where does day length stay about the same all year?", C("Near the equator", "Near the North Pole", "In London", "Near the South Pole"), "Near the equator, days are about 12 hours all year.", "Singapore."),
      () => Q("Type the word: days when day and night are equal everywhere are called ___.", W("equinoxes", "equinox"), "Around 20 March and 22 September: the equinoxes.", "It starts with 'equi', meaning equal."),
      () => Q("A city has 16 hours of daylight in June and 8 in December. Where is it most likely to be?", C("Far north of the equator", "On the equator", "Far south of the equator"), "Long June days mean the north, and the big change means far from the equator.", "Long days in June: north or south?"),
    ])(),
  ],
  checks: [
    ck("Why does London have longer summer days than Dubai?", "London is further from the equator", ["London is closer to the Sun", "Dubai has more clouds", "London is in a different time zone"], "The further from the equator, the bigger the change in day length."),
    ck("Why are the seasons opposite in the two hemispheres?", "When one half leans towards the Sun, the other leans away", ["The southern half is always further from the Sun, all through the year", "The Moon blocks the sunlight from one half", "The Earth spins the other way in the south"], "The tilt means the halves take turns leaning in."),
    ck("Why do longer days help make summer warm?", "The Sun has more hours to heat the ground", ["Longer days bring the Earth much closer to the Sun", "Nights are colder in summer", "The Sun is bigger in summer"], "More hours of sunshine and a higher Sun: more heating."),
    ck("Why does Singapore have about 12 hours of daylight all year?", "It is almost on the equator", ["It is very close to the Sun", "It has no seasons of weather", "It is in the southern hemisphere"], "At the equator, the tilt changes day length very little."),
  ],
});

/* ================= Day 11: space is huge (lesson 8, practical 5) ================= */
STEPS.push({ id: 11, title: "Space is huge: measuring distances", short: "Space distances",
  learn: [
    { t: "show", h: "Kilometres run out", b: `<p>Moon: 384,000 km away. Sun: 150,000,000 km. Neptune: 4,500,000,000 km. The nearest star after the Sun: about 40,000,000,000,000 km!</p><p>Numbers this big are hard to read, compare and use.</p>`, v: () => emojiPic("🌕 🌞 🔵 ⭐"), rule: "Space distances are very, very large." },
    { t: "show", h: "A bigger ruler: the AU", b: `<p>Astronomers use the <b>astronomical unit (AU)</b>: the distance from the Earth to the Sun, about <b>150 million km</b>.</p><p>Jupiter is 5.2 AU from the Sun. Neptune is about 30 AU. Much easier!</p>`, v: () => scaleWalk(), rule: "1 AU = the Earth–Sun distance, about 150 million km." },
    { t: "show", h: "Walk the corridor", b: `<p>In class you'll build a scale model along a corridor or field. Let 1 metre stand for 1 AU. Walk out to each planet.</p>`, v: () => ScaleWalkTool(), rule: "In a scale model, every distance is shrunk by the same amount." },
    { t: "try", h: "Your turn", b: `<p>Saturn is about 9.6 AU from the Sun. In the model, 1 AU = 1 m.</p>`, q: { ask: "How many metres from the Sun do you put Saturn?", a: { num: 9.6 }, why: "9.6 AU × 1 m per AU = 9.6 m." } },
    { t: "show", h: "Even the AU runs out", b: `<p>The nearest star after the Sun, <b>Proxima Centauri</b>, is about 268,000 AU away. On our corridor model, that's 268 km down the road!</p><p>For stars, we need an even bigger unit: the <b>light year</b>, coming next.</p>`, v: () => lightPic(), rule: "km for Earth, AU for planets, light years for stars." },
    { t: "try", h: "Your turn", q: { ask: "Why don't astronomers use km for the distances to stars?", choices: ["The numbers get far too big to use", "Kilometres only work on roads", "Stars keep moving, so km change"], ans: 0, why: "Distances to stars are tens of trillions of km: far too many zeros." } },
  ],
  gen: [
    () => { const [n, d] = pick(AU.filter(([n]) => n !== "Earth")); const km = Math.round(d * 150); return { q: `${n} is about ${d} AU from the Sun. 1 AU is about 150 million km. About how many million km is that?`,
      steps: [{ p: "1 AU in millions of km =", a: { num: 150 }, hint: "The Earth–Sun distance." }, { p: `${d} × 150 =`, a: { num: km }, hint: "Multiply the AU by 150." }],
      final: { p: "Distance (million km) =", a: { num: km }, hint: "AU × 150 million km." }, why: `${d} × 150 = ${km} million km.` }; },
    () => { const [n, d] = pick(AU.filter(([n]) => n !== "Earth")); return Q(`In a corridor model, 1 AU = 1 m. ${n} is ${d} AU from the Sun. How many metres from the model Sun should ${n} go?`, { num: d }, `${d} AU × 1 m = ${d} m.`, "One metre for each AU.", () => scaleWalk(), "Metres ="); },
    () => pick([
      () => Q("What is 1 astronomical unit (AU)?", C("The distance from the Earth to the Sun", "The distance from the Earth to the Moon", "The width of the Milky Way", "The time light takes to cross space"), "1 AU is the Earth–Sun distance, about 150 million km.", "It's based on our own orbit."),
      () => Q("Which unit is best for the distance from Dubai to London?", C("Kilometres", "Astronomical units", "Light years"), "On Earth, kilometres work well: about 5,500 km.", "Small distances, small unit."),
      () => Q("Which unit is best for the distance from the Sun to Neptune?", C("Astronomical units", "Centimetres", "Light years"), "About 30 AU: a neat number for planets.", "Planets use the Earth–Sun distance."),
      () => Q("Which is the biggest distance?", C("The nearest star after the Sun", "The Sun", "Neptune, the furthest planet from the Sun", "The Moon"), "Proxima Centauri is about 268,000 AU away: far beyond Neptune at 30 AU.", "Stars are much further than planets."),
      () => Q("Put these in order, nearest to furthest from the Earth.", { order: ["The Moon", "The Sun", "Neptune", "Proxima Centauri"] }, "Moon 384,000 km, Sun 1 AU, Neptune about 30 AU, Proxima about 268,000 AU.", "The Moon is closest."),
    ])(),
  ],
  checks: [
    ck("Why are kilometres impractical for space distances?", "The numbers have far too many zeros", ["Kilometres are not accurate enough for measuring anything in space", "Space is measured in kilograms", "Kilometres only measure height"], "Distances to stars are tens of trillions of km. A bigger unit gives easier numbers."),
    ck("Why is the AU handy for the Solar System?", "Planet distances become small, easy numbers", ["It is shorter than a kilometre", "It measures time and distance together in one unit", "Only the Earth can be measured in AU"], "Neptune at 30 AU is much easier than 4,500,000,000 km."),
    ck("Why do we use scale models of the Solar System?", "The real distances are too big to picture", ["The planets are too hot to visit", "Models show exactly how heavy each of the planets is", "Real planets don't move"], "Shrinking every distance by the same amount lets us see the pattern."),
    ck("Why isn't the AU used for distances to stars?", "Even in AU the numbers get huge", ["Stars are closer than the planets", "The AU changes size every year", "Stars are measured in kilograms"], "The nearest star is about 268,000 AU away, so a bigger unit is needed."),
  ],
});

/* ================= Day 12: the light year (lesson 9) ================= */
STEPS.push({ id: 12, title: "The light year", short: "The light year",
  learn: [
    { t: "show", h: "The fastest thing there is", b: `<p>Light travels about <b>300,000 km every second</b>. In one second it could go round the Earth about 7½ times.</p><p>Sunlight takes about 8 minutes to reach us.</p>`, v: () => lightPic({ b: "Earth", cap: "sunlight: about 8 minutes" }), rule: "Light travels about 300,000 km every second." },
    { t: "show", h: "A light year is a distance", b: `<p>A <b>light year</b> is the <b>distance</b> light travels in one year: about <b>9.5 trillion km</b>.</p><p>It sounds like a time, because it has "year" in it, but it measures <b>distance</b>.</p>`, v: () => emojiPic("💡 ➡️ 1 year ➡️ 9.5 trillion km"), rule: "A light year measures distance, not time." },
    { t: "try", h: "Your turn", q: { ask: "What does a light year measure?", choices: ["Distance", "Time", "Brightness"], ans: 0, why: "It is how far light travels in a year: a distance." } },
    { t: "show", h: "Star distances made easy", b: `<p>Proxima Centauri: about <b>4.2 light years</b> (instead of about 40 trillion km).</p><p>Across the Milky Way: about <b>100,000 light years</b>. The Andromeda galaxy: about <b>2.5 million light years</b>.</p><p>Bonus: you see Andromeda as it was 2.5 million years ago, because its light took that long to get here.</p>`, v: () => lightPic(), rule: "Light years make star distances small, easy numbers." },
    { t: "show", h: "Converting", b: `<p>1 light year ≈ 9.5 trillion km ≈ 63,000 AU.</p><p>4 light years = 4 × 9.5 = <b>38 trillion km</b>.</p>`, rule: "Light years → trillion km: multiply by 9.5." },
    { t: "try", h: "Your turn", b: `<p>A star is 2 light years away. 1 light year ≈ 9.5 trillion km.</p>`, q: { ask: "How many trillion km is that?", a: { num: 19 }, why: "2 × 9.5 = 19 trillion km." } },
    { t: "show", h: "The right ruler for the job", b: `<table class="tbl"><tr><th>Distance</th><th>Best unit</th></tr><tr><td>Dubai to London</td><td>km</td></tr><tr><td>Sun to Jupiter</td><td>AU</td></tr><tr><td>Sun to another star</td><td>light years</td></tr><tr><td>Across a galaxy</td><td>light years</td></tr></table><p>Astronomers also use the <b>parsec</b>: about 3.26 light years.</p>`, rule: "Choose the unit that keeps the numbers small." },
  ],
  gen: [
    () => pick([
      () => Q("What does a light year measure?", C("Distance", "Time", "Speed", "Brightness"), "A light year is the distance light travels in one year.", "Don't be fooled by 'year'."),
      () => Q("Type the missing word: a light year is a unit of ___, not time.", W("distance", "length"), "It measures how far light goes in a year.", "How far."),
      () => Q("About how far does light travel in one second?", C("300,000 km", "300 km", "3,000,000,000 km", "30 km"), "Light travels about 300,000 km every second.", "Seven and a half times round the Earth."),
      () => Q("About how long does sunlight take to reach the Earth?", C("About 8 minutes", "About 8 seconds", "About 8 hours", "About 8 days"), "The Sun is about 8 light minutes away.", "Minutes."),
    ])(),
    () => { const ly = pick([2, 3, 4, 6, 8, 10, 20]); const km = Math.round(ly * 9.5 * 10) / 10; return { q: `A star is ${ly} light years away. 1 light year ≈ 9.5 trillion km. About how many trillion km is that?`,
      steps: [{ p: "1 light year in trillion km =", a: { num: 9.5 }, hint: "It's in the question." }, { p: `${ly} × 9.5 =`, a: { num: km }, hint: "Multiply." }],
      final: { p: "Distance (trillion km) =", a: { num: km }, hint: "Light years × 9.5." }, why: `${ly} × 9.5 = ${km} trillion km.` }; },
    () => { const km = pick([19, 38, 57, 95, 190]); return Q(`A star is ${km} trillion km away. 1 light year ≈ 9.5 trillion km. How many light years away is it?`, { num: km / 9.5 }, `${km} ÷ 9.5 = ${km / 9.5} light years.`, "Divide by 9.5.", null, "Light years ="); },
    () => pick([
      () => Q("Which unit is best for the distance to another star?", C("Light years", "Kilometres", "Metres"), "Light years keep star distances to small numbers.", "The biggest ruler."),
      () => Q("Andromeda is 2.5 million light years away. When did the light we see from it set off?", C("About 2.5 million years ago", "About 2.5 minutes ago", "Tonight, just now"), "Light takes a year to travel each light year, so it set off 2.5 million years ago.", "One year per light year."),
      () => Q("About how many AU are in one light year?", C("About 63,000", "About 10", "About 1", "About 150"), "1 light year ≈ 63,000 AU.", "A very big number."),
      () => Q("How far away is Proxima Centauri, the nearest star after the Sun?", C("About 4.2 light years", "About 4.2 km", "About 4.2 AU", "About 42 million light years"), "Proxima Centauri is about 4.2 light years away.", "The nearest star, so a small number of light years."),
    ])(),
  ],
  checks: [
    ck("Why is a light year a distance and not a time?", "It is how far light travels in a year", ["It is how long a star takes to send out its light", "It is a year on another planet", "It is how long light lasts"], "Light travels about 9.5 trillion km in a year. That length is the light year."),
    ck("Why are light years used for distances between stars?", "They turn trillions of km into small numbers", ["Stars only shine once a year", "Kilometres don't work at night", "Light years are much more exact and careful than kilometres are"], "4.2 light years is much easier to use than 40 trillion km."),
    ck("Why is the AU not as useful as the light year for stars?", "Star distances in AU are still huge numbers", ["The AU is a time, not a distance", "The AU is much bigger than a light year, so it's too big", "Stars have no AU between them"], "The nearest star is about 268,000 AU but only about 4.2 light years."),
    ck("Why do we see Andromeda as it was long ago?", "Its light took millions of years to reach us", ["Andromeda is a very old galaxy", "Telescopes are built to show us things from the past", "The light was stuck behind the Sun"], "Light from 2.5 million light years away needs 2.5 million years to arrive."),
  ],
});

/* ================= scout reports (sneak peeks), one per land ================= */
export const PREVIEWS = {
  1: { title: "Coming up: how does gravity shape our universe?", cards: [
    { t: "show", h: "Welcome to the space quest!", b: `<p>This unit asks: <b>how does gravity govern the motion of objects, from a falling ball to a planet in orbit?</b></p><p>First stop: what gravity is, and how to work out your weight on Earth and on other worlds.</p>`, v: () => fallPic2() },
    { t: "show", h: "Heavier on Jupiter", b: `<p>Your mass would be the same on Jupiter, but your weight would be more than twice as much. You'll learn why.</p>`, v: () => gBars(["moon", "earth", "jupiter"]) },
  ] },
  2: { title: "Coming up: orbits", cards: [
    { t: "show", h: "Why doesn't the Moon fall?", b: `<p>The Earth pulls the Moon all the time. Next you'll find out why it goes round and round instead of crashing into us.</p>`, v: () => orbitPic() },
  ] },
  3: { title: "Coming up: stars and galaxies", cards: [
    { t: "show", h: "The Sun is a star", b: `<p>You'll find out how stars shine, what their colours mean, and where our Sun fits among the billions of stars in our galaxy.</p>`, v: () => starRow() },
  ] },
  4: { title: "Coming up: the seasons", cards: [
    { t: "show", h: "A tilted planet", b: `<p>Why is it hot in Dubai in July, while it's winter in Sydney? The answer is a tilt of 23.5°.</p>`, v: () => tiltPic({ angle: true }) },
  ] },
  5: { title: "Coming up: measuring space", cards: [
    { t: "show", h: "Too far for kilometres", b: `<p>You'll walk a scale model of the Solar System and meet the light year: a distance, not a time!</p>`, v: () => scaleWalk() },
  ] },
};
function fallPic2() { return pullPic({ a: { r: 40, col: "#3f8fe0", n: "Earth" }, b: { r: 8, col: "#d2382b", n: "ball" }, cap: "Gravity pulls them together" }); }

/* the practice test (final boss) mixes every day; the harder days come twice */
export const FINAL_TOPICS = [1, 2, 3, 3, 4, 4, 5, 6, 6, 7, 7, 8, 9, 9, 10, 11, 12, 12];
export const BADGES = [
  { k: "sci5:l2", e: "⚖️", n: "Mass Master", d: "Master mass and weight" },
  { k: "sci5:l4", e: "🪐", n: "Planet Weigher", d: "Master weight on other worlds" },
  { k: "sci5:w1", e: "🧲", n: "Gravity Guardian", d: "Beat the Heavy Golem" },
  { k: "sci5:l5", e: "🌙", n: "Orbit Pilot", d: "Master orbits" },
  { k: "sci5:w2", e: "🛰️", n: "Ring Racer", d: "Beat the Orbit Wraith" },
  { k: "sci5:l7", e: "⭐", n: "Star Reader", d: "Master the Sun as a star" },
  { k: "sci5:w3", e: "🌌", n: "Galaxy Guard", d: "Beat the Star Eater" },
  { k: "sci5:l9", e: "🌍", n: "Season Sage", d: "Master the tilt and the seasons" },
  { k: "sci5:w4", e: "🌗", n: "Spire Climber", d: "Beat the Frost Titan" },
  { k: "sci5:l12", e: "💡", n: "Light-Year Ranger", d: "Master the light year" },
  { k: "sci5:w5", e: "🔭", n: "Lighthouse Keeper", d: "Beat the Dark Drifter" },
  { k: "sci5:final", e: "🐉", n: "Space Champion", d: "Beat the Void Dragon" },
];
export { STEPS };
