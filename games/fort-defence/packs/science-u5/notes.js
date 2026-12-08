/* Science Unit 5: a note for the most common wrong choices in the Brain checks and riddles, keyed by the wrong choice's
   text (js/mistakes.js attachNotes looks up "question|choice" first, then the choice alone). Shown under a wrong pick. */
const N = {};

N[1] = {
  "It only acts when objects touch": "That's a contact force, like a kick. Gravity pulls a falling ball with nothing touching it.",
  "It only works far out in space, away from planets": "Gravity works right here: it is why a dropped ball falls.",
  "Gravity only works on very big planets": "Every mass pulls. Small masses just make a pull too tiny to feel.",
  "Australia is on the top half of the Earth, under the Sun": "There is no 'top'. Gravity pulls towards the Earth's centre from every side.",
  "Mountains have no gravity of their own, only planets do": "Mountains do pull, a tiny bit. The Earth wins because it is huge and close.",
  "A push from the air above us": "Gravity is a pull between masses, not air pushing. It works in empty space too.",
  "Space has no gravity at all, so the pull stops": "Gravity reaches far into space. That's what holds the Moon. It just gets weaker with distance.",
};
N[2] = {
  "Newtons are just a bigger kind of kilogram": "They measure different things: kilograms measure matter, newtons measure force.",
  "The Moon has no gravity at all": "The Moon does have gravity, about 1.6 N/kg. That's why astronauts landed and walked there.",
  "The object loses mass on the way": "Nothing is taken away, so the mass stays the same. Only the pull changes.",
  "They are the same, just in different units": "They are different quantities. Mass stays the same everywhere; weight changes with gravity.",
  "The mass gets smaller on the Moon, so less pulls": "The mass stays the same. The Moon just pulls each kilogram more weakly.",
  "The mass gets smaller once it is on the Moon": "The mass stays the same. The Moon just pulls each kilogram more weakly.",
};
N[3] = {
  "Weight is always ten times bigger than mass": "Only on Earth, because g = 10 N/kg. On the Moon the number would be 1.6 times.",
  "m = W × g, and 30 × 10 = 300": "Working backwards from weight, you divide by g, not multiply.",
  "Mass and weight are the same number": "They have different units and different numbers: 3 kg weighs 30 N on Earth.",
  "W = 500 ÷ 10": "The formula multiplies. But first change 500 g into 0.5 kg.",
  "Multiply 60 by 10": "That would give the weight of a 60 kg mass. To find mass from weight, divide.",
};
N[4] = {
  "The rover loses mass in space": "The rover keeps every bit of its mass. Mars just pulls each kilogram less.",
  "Mars is further from the Sun, so the Sun pulls it less": "The Sun's distance doesn't set a planet's surface g. Mars's own mass and size do.",
  "The Moon is closer to the Sun, which pulls things off it": "g at the surface depends on the Moon's own mass and size, not the Sun.",
  "23 kg, because 230 ÷ 10 = 23": "230 N was the weight on Jupiter, so you must divide by Jupiter's g (23), not 10.",
  "g gets smaller": "More mass means a stronger pull, so g gets bigger.",
  "W = 20 ÷ 23": "Weight is mass TIMES g, so 20 × 23.",
};
N[5] = {
  "The Earth's gravity doesn't reach as far out as the Moon is": "It does. Gravity is what bends the Moon's path round the Earth.",
  "The Moon is too light to be pulled": "Every mass is pulled. The Moon is pulled all the time: it's falling round us.",
  "It would escape into space": "That happens when it's too fast. Too slow, and gravity wins.",
  "Moons always move in straight lines": "They only move in straight lines if nothing pulls them. Gravity curves the path.",
};
N[6] = {
  "The Sun is closer than the Moon": "The Moon is much closer. The Sun wins because of its enormous mass.",
  "The Moon has no gravity": "The Moon does pull on the Earth: it makes the tides. It's just much weaker than the Sun's pull.",
  "The Moon would pull it away from the Sun": "The Moon's gravity would stop too. With no pull at all, the Earth goes straight on.",
};
N[7] = {
  "It is the hottest planet nearby": "The Sun isn't a planet. Planets don't make their own light; stars do, by fusion.",
  "Red stars are nearer to the Earth": "Colour shows temperature, not distance. Red stars are cooler.",
  "The red dwarf": "Small red dwarfs use their fuel slowly and live longest. Big blue giants burn out first.",
  "The biggest and brightest star anywhere in the galaxy": "Many stars are much bigger than the Sun, like red supergiants.",
};
N[8] = {
  "The Milky Way is a cloud that orbits around the Sun": "It's the other way round: the Sun is one of billions of stars inside the Milky Way.",
  "Astronomers visited each galaxy in a spaceship": "Galaxies are millions of light years away. They counted galaxies in a photo and scaled up.",
  "A galaxy is about the same size as one solar system, just with more planets": "A galaxy has billions of stars. A solar system has just one.",
};
N[9] = {
  "The distance from the Sun never changes at all during the year": "It changes a little. But the Earth is closest in January, in the north's winter, so distance can't cause summer.",
  "The Sun is much closer to the Earth at midday": "The distance hardly changes in a day. A high Sun concentrates its light.",
  "It is much closer to the Sun than the other half is": "Both halves are about the same distance from the Sun. The difference is the angle of the light.",
  "The tilt changes all the time, every day, as the Earth moves round": "The tilt stays pointing the same way in space. The Earth moving round the Sun is what changes.",
};
N[10] = {
  "London is closer to the Sun": "London isn't closer. It is further from the equator, so its day length changes more.",
  "The southern half is always further from the Sun, all through the year": "Both halves are about the same distance. The tilt makes them take turns leaning in.",
  "It is very close to the Sun": "Singapore is almost on the equator, where day length hardly changes.",
};
N[11] = {
  "Kilometres are not accurate enough for measuring anything in space": "Kilometres are accurate. The problem is the giant numbers with too many zeros.",
  "It is shorter than a kilometre": "1 AU is about 150 million km: much longer.",
  "Stars are closer than the planets": "Stars are much further. The nearest is about 268,000 AU away.",
};
N[12] = {
  "It is how long a star takes to send out its light": "Don't be fooled by 'year'. A light year is how far light travels in a year.",
  "Stars only shine once a year": "Stars shine all the time. The light year is just a unit of distance.",
  "The AU is a time, not a distance": "The AU is a distance (Earth to Sun). It's just too small for stars.",
};

export const NOTES = N;
