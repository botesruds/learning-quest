/* Science Unit 5 thinking tasks (format as in packs/science-u2/think.js): fill-the-gap cards and question makers,
   Sentence-Phrase-Word on each day's Library dispatch, and one "Explain it" Brain check rune per day.
   No Map Room mind-map for this unit yet. */

export const GAPS = {
  1: [{ text: "Gravity is a ___ force: it acts at a ___.", ans: ["non-contact", "distance"], bank: ["non-contact", "distance", "contact", "push"] },
      { text: "Gravity is an ___ force between any two ___.", ans: ["attractive", "masses"], bank: ["attractive", "masses", "pushing", "colours"] }],
  2: [{ text: "Mass is measured in ___. Weight is measured in ___.", ans: ["kilograms", "newtons"], bank: ["kilograms", "newtons", "metres", "seconds"] },
      { text: "On the Moon your ___ stays the same, but your ___ gets smaller.", ans: ["mass", "weight"], bank: ["mass", "weight", "height", "speed"] }],
  3: [{ text: "Weight = mass × ___ field strength.", ans: ["gravitational"], bank: ["gravitational", "magnetic", "electric"] },
      { text: "On Earth, g = ___ N/kg, so a 3 kg bag weighs ___ N.", ans: ["10", "30"], bank: ["10", "30", "3", "13"] }],
  4: [{ text: "A planet with more ___ has a stronger pull. A planet with a bigger ___ has a weaker pull at its surface.", ans: ["mass", "radius"], bank: ["mass", "radius", "colour", "temperature"] },
      { text: "The Moon's g is ___ than Earth's, so a rover weighs ___ there.", ans: ["smaller", "less"], bank: ["smaller", "less", "bigger", "more"] }],
  5: [{ text: "An orbit is a balance between ___ motion and the pull of ___.", ans: ["forward", "gravity"], bank: ["forward", "gravity", "backward", "friction"] },
      { text: "Too slow and the moon falls ___. Too fast and it ___.", ans: ["in", "escapes"], bank: ["in", "escapes", "stops", "spins"] }],
  6: [{ text: "The ___ pulls the Earth about 180 times harder than the ___ does.", ans: ["Sun", "Moon"], bank: ["Sun", "Moon", "Mars", "Jupiter"] },
      { text: "If gravity stopped, the Moon would move off in a ___ line.", ans: ["straight"], bank: ["straight", "curved", "circular"] }],
  7: [{ text: "Stars release energy by nuclear ___, joining hydrogen to make ___.", ans: ["fusion", "helium"], bank: ["fusion", "helium", "burning", "oxygen"] },
      { text: "___ stars are the coolest and ___ stars are the hottest.", ans: ["Red", "blue"], bank: ["Red", "blue", "Yellow", "green"] }],
  8: [{ text: "A galaxy is a huge group of ___ held together by ___.", ans: ["stars", "gravity"], bank: ["stars", "gravity", "planets", "magnetism"] },
      { text: "The Sun is one star in the ___ Way galaxy.", ans: ["Milky"], bank: ["Milky", "Solar", "Silver"] }],
  9: [{ text: "The seasons are caused by the ___ of the Earth's ___.", ans: ["tilt", "axis"], bank: ["tilt", "axis", "distance", "speed"] },
      { text: "When the Sun is high, its light is ___. When it is low, its light is ___ out.", ans: ["concentrated", "spread"], bank: ["concentrated", "spread", "blocked", "bent"] }],
  10: [{ text: "When it is summer in the ___ hemisphere, it is winter in the ___ hemisphere.", ans: ["northern", "southern"], bank: ["northern", "southern", "eastern", "western"] },
       { text: "The further a place is from the ___, the more its day length changes.", ans: ["equator"], bank: ["equator", "Sun", "sea"] }],
  11: [{ text: "One astronomical unit is the distance from the ___ to the ___.", ans: ["Earth", "Sun"], bank: ["Earth", "Sun", "Moon", "Mars"] },
       { text: "Kilometres are impractical in space because the numbers are too ___.", ans: ["big"], bank: ["big", "small", "slow"] }],
  12: [{ text: "A light year measures ___, not ___.", ans: ["distance", "time"], bank: ["distance", "time", "mass", "speed"] },
       { text: "Light travels about ___ km every second.", ans: ["300,000"], bank: ["300,000", "300", "3"] }],
};

/* sentence indexes are 0-based into the dispatch's text array (reading.js) */
export const SPW = {
  1: { best: [3, 6], phrase: "the same gravity", word: "gravity", why: "It says what joins the apple and the Moon, which is the point of the text." },
  2: { best: [6, 5], phrase: "the pull of gravity", word: "weight", why: "It gives the difference between mass and weight that the whole bag story shows." },
  3: { best: [1, 6], phrase: "weight equals mass times gravitational field strength", word: "formula", why: "Every later sentence uses this formula." },
  4: { best: [5, 7], phrase: "mass and also on its size", word: "mass", why: "It explains every example in the text: the Moon, Jupiter and Saturn." },
  5: { best: [6, 5], phrase: "bend its path into an orbit", word: "gravity", why: "It explains how the mission succeeded: gravity caught Hope once it slowed down." },
  6: { best: [7, 3], phrase: "precise calculations of gravity and orbits", word: "gravity", why: "It sums up why each step of the landing worked." },
  7: { best: [1, 5], phrase: "come from Arabic", word: "Arabic", why: "The whole text is about where these star names came from." },
  8: { best: [5, 7], phrase: "hundreds of billions of galaxies", word: "galaxies", why: "It is the big conclusion the photo led to." },
  9: { best: [2, 3], phrase: "length of the year", word: "year", why: "It is the measurement the title and the rest of the text are about." },
  10: { best: [5, 6], phrase: "leans towards the Sun", word: "hemisphere", why: "It explains the difference between Sydney and London." },
  11: { best: [6, 3], phrase: "helps us look after the Earth", word: "satellites", why: "It joins the gravity science and the help for the planet." },
  12: { best: [7, 6], phrase: "the evidence on both sides", word: "evidence", why: "It is the writer's advice for any debatable question." },
};

const I = (w, hint) => ({ w, hint });
export const EXPLAIN = {
  1: { q: "Explain why gravity is called a non-contact force.", starter: "Gravity is a non-contact force because", model: "Gravity is a non-contact force because it pulls objects towards each other without them touching, acting at a distance across empty space.",
       must: [I(["touch", "contact"], "Do the objects need to touch?"), I(["distance", "space", "apart", "far"], "Where does it act?")] },
  2: { q: "Explain why mass and weight are not the same.", starter: "Mass and weight are different because", model: "Mass and weight are different because mass is the amount of matter in kilograms and stays the same, but weight is the force of gravity on it in newtons and changes with gravity.",
       must: [I(["matter", "stuff", "amount"], "What is mass?"), I(["force", "pull", "gravity"], "What is weight?"), I(["same", "change", "changes", "different"], "Which one changes?")] },
  3: { q: "Explain how to find the weight of a 5 kg bag on Earth.", starter: "To find the weight,", model: "To find the weight, multiply the mass by g: 5 kg × 10 N/kg = 50 N.",
       must: [I(["multiply", "times", "×", "x 10", "x10"], "What do you do with the mass and g?"), I(["50"], "What is the answer?")] },
  4: { q: "Explain why a rover weighs less on Mars than on Earth.", starter: "A rover weighs less on Mars because", model: "A rover weighs less on Mars because Mars has a smaller gravitational field strength, so gravity pulls each kilogram less, even though its mass is the same.",
       must: [I(["g ", "field strength", "gravity", "pull"], "What is different on Mars?"), I(["smaller", "less", "weaker", "lower"], "Bigger or smaller?")] },
  5: { q: "Explain why the Moon doesn't fall into the Earth.", starter: "The Moon doesn't fall into the Earth because", model: "The Moon doesn't fall into the Earth because it moves forward fast while gravity pulls it in, so its path keeps bending round the Earth in an orbit.",
       must: [I(["forward", "sideways", "moving", "moves", "speed", "fast"], "What is the Moon doing as well as falling?"), I(["gravity", "pull"], "What pulls it in?")] },
  6: { q: "Explain what would happen to the Moon if gravity stopped.", starter: "If gravity stopped, the Moon would", model: "If gravity stopped, the Moon would fly off in a straight line, because nothing would pull it towards the Earth to bend its path.",
       must: [I(["straight"], "What shape would its path be?"), I(["pull", "gravity", "nothing"], "Why: what is missing?")] },
  7: { q: "Explain how the Sun produces energy.", starter: "The Sun produces energy by", model: "The Sun produces energy by nuclear fusion in its core, where hydrogen joins to make helium and releases light and heat.",
       must: [I(["fusion", "fuse", "fusing"], "What is the process called?"), I(["hydrogen", "helium"], "Which gas is used?")] },
  8: { q: "Explain how a galaxy compares with our Solar System.", starter: "A galaxy is", model: "A galaxy is far bigger than our Solar System: the Solar System has one star, but the Milky Way galaxy has billions of stars held together by gravity.",
       must: [I(["bigger", "larger", "huge"], "Which is bigger?"), I(["billion", "many stars", "lots of stars", "millions"], "How many stars?")] },
  9: { q: "Explain how the Earth's tilt causes summer.", starter: "The tilt causes summer because", model: "The tilt causes summer because the half of the Earth leaning towards the Sun gets the Sun high in the sky, so its light is concentrated, and the days are longer.",
       must: [I(["lean", "towards", "tilted toward"], "Which half has summer?"), I(["high", "concentrated", "direct", "longer", "long"], "What is different about the sunlight?")] },
  10: { q: "Explain why it is summer in Sydney when it is winter in Dubai.", starter: "It is summer in Sydney when it is winter in Dubai because", model: "It is summer in Sydney when it is winter in Dubai because they are in opposite hemispheres, and when the south leans towards the Sun the north leans away.",
        must: [I(["hemisphere", "south", "north"], "Where are the two cities?"), I(["lean", "tilt", "towards", "away"], "What does the tilt do?")] },
  11: { q: "Explain why kilometres are impractical for space distances.", starter: "Kilometres are impractical because", model: "Kilometres are impractical because space distances are so large that the numbers have far too many zeros to read and compare.",
        must: [I(["big", "large", "huge", "far", "zeros", "long"], "What is the problem with the numbers?")] },
  12: { q: "Explain why astronomers use light years for distances between stars.", starter: "Astronomers use light years because", model: "Astronomers use light years because distances between stars are trillions of kilometres, and a light year, the distance light travels in a year, turns them into small numbers.",
        must: [I(["distance", "far", "travels"], "What does a light year measure?"), I(["small", "easier", "simpler", "trillion", "big", "huge", "zeros"], "Why is that helpful?")] },
};

export const MAPS = {};
