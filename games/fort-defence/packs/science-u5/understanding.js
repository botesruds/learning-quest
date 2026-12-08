/* Riddles (understanding questions) for Science Unit 5: explain why, and spot the mistake in a student's explanation.
   Asked after Train and after a Challenge win. Keyed by topic id. Choices are shuffled when shown; the right one is first here. */
export const UNDERSTANDING = {
  1: [
    { k: "mistake", q: "Sami explained gravity. Which line is wrong?", lines: ["Gravity is a non-contact force.", "It attracts any two masses.", "It only works when objects touch.", "The Earth's pull is strong because its mass is huge."], bad: 2, fixes: ["It works at a distance, without touching.", "It only works on things made of metal.", "It only works in outer space."], fix: 0, why: "Gravity acts at a distance: that's what non-contact means." },
    { k: "why", q: "A spacecraft travels away from the Earth. Why does the Earth's pull on it get weaker?", c: ["Gravity gets weaker with distance", "The spacecraft loses its mass", "Space has no gravity at all, so the pull stops"], a: 0, why: "The further apart two masses are, the weaker the pull between them. There is still gravity in space." },
  ],
  2: [
    { k: "mistake", q: "Lina explained mass and weight. Which line is wrong?", lines: ["Mass is the amount of matter.", "Mass is measured in kilograms.", "Weight is measured in kilograms too.", "Weight changes on other planets."], bad: 2, fixes: ["Weight is measured in newtons.", "Weight is measured in metres.", "Weight is measured in grams, like small masses."], fix: 0, why: "Weight is a force, so it is measured in newtons (N)." },
    { k: "why", q: "A 1 kg mass hangs on a newton meter on Earth and then on the Moon. Why is the Moon reading smaller?", c: ["The Moon's gravity pulls it more weakly", "The mass gets smaller once it is on the Moon", "The spring is broken on the Moon"], a: 0, why: "The mass is the same 1 kg, but the Moon pulls each kilogram with only 1.6 N." },
  ],
  3: [
    { k: "mistake", q: "Yusuf worked out the weight of a 500 g book on Earth. Which line is wrong?", lines: ["W = m × g", "W = 500 × 10", "W = 5000 N"], bad: 1, fixes: ["W = 0.5 × 10", "W = 500 ÷ 10", "W = 50 × 10"], fix: 0, why: "Change 500 g to 0.5 kg first. 0.5 × 10 = 5 N." },
    { k: "method", q: "A newton meter reads 60 N on Earth. How do you find the mass?", c: ["Divide 60 by 10", "Multiply 60 by 10", "Add 10 to 60"], a: 0, why: "m = W ÷ g = 60 ÷ 10 = 6 kg." },
  ],
  4: [
    { k: "mistake", q: "Maya worked out a 20 kg robot's weight on Jupiter (g = 23 N/kg). Which line is wrong?", lines: ["W = m × g", "W = 20 × 10", "W = 200 N"], bad: 1, fixes: ["W = 20 × 23", "W = 20 ÷ 23", "W = 23 ÷ 20"], fix: 0, why: "On Jupiter you must use Jupiter's g, 23 N/kg: 20 × 23 = 460 N." },
    { k: "why", q: "Planet Z has the same size as the Earth but twice the mass. What happens to its g?", c: ["It is bigger than Earth's", "It is smaller than Earth's", "It is exactly the same"], a: 0, why: "Same distance to the centre, but more mass: a stronger pull." },
  ],
  5: [
    { k: "mistake", q: "Ali explained orbits. Which line is wrong?", lines: ["The Earth's gravity pulls the Moon in.", "The Moon is also moving forward fast.", "There is no gravity that far out in space.", "So the Moon keeps falling round the Earth."], bad: 2, fixes: ["Gravity reaches the Moon and bends its path.", "Gravity pushes the Moon away from the Earth.", "The Moon has stopped moving forward."], fix: 0, why: "Gravity reaches far into space. It is what bends the Moon's path." },
    { k: "why", q: "In the class model, a marble circles inside a bowl. Why does it slowly spiral into the middle?", c: ["Friction slows it down, so the pull wins", "The bowl's own gravity gets much stronger near the middle", "The marble gets heavier as it rolls"], a: 0, why: "Friction slows it down. With less forward speed, the pull to the middle wins. Real moons in space have almost no friction." },
  ],
  6: [
    { k: "mistake", q: "Zara explained the Earth, Moon and Sun. Which line is wrong?", lines: ["The Sun's gravity keeps the Earth in orbit.", "The Moon pulls the Earth harder than the Sun does.", "The Earth's gravity keeps the Moon in orbit.", "Without gravity, both would move in straight lines."], bad: 1, fixes: ["The Sun pulls the Earth much harder than the Moon does.", "The Moon and the Sun don't pull the Earth at all.", "Only the Moon can pull on the Earth."], fix: 0, why: "The Sun's huge mass means its pull on the Earth is about 180 times the Moon's." },
  ],
  7: [
    { k: "mistake", q: "Omar explained stars. Which line is wrong?", lines: ["The Sun is a star.", "Stars release energy by fusion.", "Red stars are the hottest stars.", "The Sun is a medium-sized star."], bad: 2, fixes: ["Red stars are the coolest stars.", "Red stars are the biggest stars.", "Red stars are made of iron."], fix: 0, why: "For stars, red is the coolest colour and blue is the hottest." },
    { k: "why", q: "Why doesn't the Sun burn out like a campfire after a few hours?", c: ["Fusion releases far more energy than burning", "The Sun is refilled by comets that crash into it every day", "The Sun is not really hot inside"], a: 0, why: "Fusion of hydrogen releases enormous energy, enough to keep the Sun shining for about 10 billion years." },
  ],
  8: [
    { k: "mistake", q: "Leo described our place in space. Which line is wrong?", lines: ["The Earth orbits the Sun.", "The Sun is in the Solar System.", "The Milky Way is inside the Solar System.", "There are billions of galaxies."], bad: 2, fixes: ["The Solar System is inside the Milky Way.", "The Milky Way is inside the Moon.", "The Milky Way is a small part of the Solar System."], fix: 0, why: "The Solar System is a tiny part of the Milky Way galaxy." },
  ],
  9: [
    { k: "mistake", q: "Nia explained the seasons. Which line is wrong?", lines: ["The Earth's axis is tilted by 23.5°.", "In summer we are much closer to the Sun.", "The half leaning in gets a higher Sun.", "Its days are longer, so it heats up more."], bad: 1, fixes: ["In summer our half leans towards the Sun.", "In summer the Sun gets much bigger.", "In summer the Earth spins faster."], fix: 0, why: "Distance isn't the cause. The Earth is actually closest to the Sun in January." },
    { k: "why", q: "Why does a torch pointed straight down heat a spot more than a tilted torch?", c: ["The same light falls on a smaller area", "The torch gets closer to the floor", "Tilted torches give out less light"], a: 0, why: "Straight down, the energy is concentrated. Tilted, it spreads out over more ground." },
  ],
  10: [
    { k: "why", q: "Tromsø in Norway is very far north. What happens there in December?", c: ["The Sun hardly rises, or not at all", "The days are about 12 hours long", "It has its longest days of the year"], a: 0, why: "Far from the equator, day length changes hugely. In midwinter Tromsø has weeks without sunrise." },
    { k: "mistake", q: "Kai wrote about day length. Which line is wrong?", lines: ["In June, London has long days.", "In June, Sydney has long days too.", "Singapore has about 12 hours all year.", "At the equinoxes, day and night are about equal."], bad: 1, fixes: ["In June, Sydney has short days.", "In June, Sydney has 24-hour days.", "In June, Sydney has no sunlight."], fix: 0, why: "Sydney is in the south, so June is its winter, with short days (about 10 hours)." },
  ],
  11: [
    { k: "method", q: "Which unit would you use for the distance from the Sun to Jupiter?", c: ["Astronomical units", "Centimetres", "Light years"], a: 0, why: "Planet distances fit the AU: Jupiter is about 5.2 AU from the Sun." },
    { k: "why", q: "In a corridor model, Neptune is 30 m from the Sun. Why is Mercury only 0.4 m away?", c: ["All distances are shrunk by the same amount", "Mercury is the smallest planet, so it goes nearest", "Mercury moves the fastest"], a: 0, why: "A scale model keeps the pattern: Mercury really is about 75 times closer to the Sun than Neptune." },
  ],
  12: [
    { k: "mistake", q: "Eli explained the light year. Which line is wrong?", lines: ["Light travels about 300,000 km every second.", "A light year is how long light takes to reach us.", "One light year is about 9.5 trillion km.", "Proxima Centauri is about 4.2 light years away."], bad: 1, fixes: ["A light year is how far light travels in a year.", "A light year is how bright a star is.", "A light year is how long one year lasts on a star."], fix: 0, why: "A light year is a distance: how far light goes in one year." },
    { k: "why", q: "A star is 100 light years away. Why do we see it as it was 100 years ago?", c: ["Its light took 100 years to reach us", "Telescopes are built to show the past on purpose", "Stars stop shining after 100 years"], a: 0, why: "Light needs one year for every light year it travels." },
  ],
};
