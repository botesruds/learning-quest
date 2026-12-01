/* Science Unit 2: "Another way" cards. One per day, explaining the day's idea a second, different way from the lesson.
   Shown by AnotherWay (js/qui.js) when Oliver is stuck: after a lost Challenge, at the forge, before a repair, on Practise now.
   Format: { h, b (html), v? (a function returning a picture), after? (html), rule? (one line) }. Written 1 December 2026. */
import { h } from "../../js/qcore.js";

const tbl = (head, rows) => h("div", { class: "vis", html: `<table class="tbl"><tr>${head.map(x => `<th>${x}</th>`).join("")}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</table>` });

const A = {};

A[1] = {
  h: "Like tools in a toolbox",
  b: `<p>A hammer and a pair of scissors are different shapes because they do different jobs. You can't cut paper with a hammer.</p><p>Cells are the same. Look at the shape, then guess the job:</p>`,
  v: () => tbl(["Cell", "Shape", "Job"], [["🩸 Red blood cell", "Dented disc, no nucleus", "Carry lots of oxygen"], ["⚡ Nerve cell", "Long and thin, like a wire", "Carry messages a long way"], ["🌱 Root hair cell", "A long finger", "Reach into soil for water"]]),
  rule: "Shape tells you the job. Form fits function.",
};

A[2] = {
  h: "A cell is like your school",
  b: `<p>Every part of a cell has a job, like the parts of a school.</p>`,
  v: () => tbl(["Part", "In a school", "Its job"], [["Nucleus", "Head teacher's office", "Holds the instructions (DNA) and controls the cell"], ["Cell membrane", "Gate with a guard", "Controls what goes in and out"], ["Cytoplasm", "Corridors and classrooms", "Where most of the work happens"], ["Mitochondria", "The generator", "Release energy (respiration)"]]),
  after: `<p>Plant cells add three more: a <b>cell wall</b> (a strong fence for support), <b>chloroplasts</b> (solar panels that make food from light) and a <b>vacuole</b> (a water tank that keeps the cell firm).</p>`,
  rule: "Name the part, then say its job in school words.",
};

A[3] = {
  h: "Four the same, three extra",
  b: `<p>Plant and animal cells share <b>four</b> parts: nucleus, membrane, cytoplasm and mitochondria.</p><p>Plants add <b>three</b> extras. Think about a plant's life: it stands still in the sun all day.</p><p><b>W</b>all: to stand up without a skeleton.<br><b>C</b>hloroplasts: to make food from the sun.<br><b>V</b>acuole: to store water and keep the cells firm.</p>`,
  after: `<p>Root cells are plant cells, but they live in the dark, so they have no chloroplasts. They still have a wall and a vacuole.</p>`,
  rule: "Plants add W, C, V: wall, chloroplasts, vacuole.",
};

A[4] = {
  h: "Like zooming a map",
  b: `<p>On a map app, you start <b>zoomed out</b> to find your town, then zoom in. If you start zoomed right in, you can't find anything.</p><p>A microscope works the same way. Start on the <b>lowest power</b> lens to find the cells, then turn to a higher one.</p><p>The coarse focus makes big jumps. On high power the lens is almost touching the slide, so only use the <b>fine focus</b>, which makes tiny moves.</p>`,
  after: `<p>Lowering the cover slip at an angle is like lowering a lid slowly onto soup: it pushes the air out, so no bubbles get trapped.</p>`,
  rule: "Zoom out to find it, zoom in to see it. Fine focus only on high power.",
};

A[5] = {
  h: "A crowded corridor",
  b: `<p>At the end of a lesson, one classroom is packed and the corridor is empty. Nobody pushes anyone, but people spread out into the empty space.</p><p>Particles do the same. They spread from where there are <b>lots</b> (high concentration) to where there are <b>few</b> (low concentration). That's <b>diffusion</b>.</p>`,
  after: `<p>When everyone is evenly spread out, people still move about, but the crowd stops changing. Diffusion is the same.</p><p>If everyone runs, they spread out faster. Warm particles move faster too, so diffusion is quicker when it's warm.</p>`,
  rule: "From crowded to empty, all on their own. Warmer means faster.",
};

A[6] = {
  h: "Bricks to a house",
  b: `<p>Think of building a house:</p>`,
  v: () => tbl(["House", "Body", "What it is"], [["🧱 A brick", "Cell", "The smallest building block"], ["A wall of bricks", "Tissue", "Lots of the same kind of cell"], ["A room", "Organ", "Different tissues working together, like the heart"], ["Rooms that work together", "Organ system", "Organs with one big job, like moving blood"], ["🏠 The whole house", "Organism", "A whole living thing"]]),
  after: `<p>Take out bricks and the wall gets weak, then the room, then the house. That's why damage to cells can affect the whole body.</p>`,
  rule: "Cell → tissue → organ → organ system → organism. Each is built from the one before.",
};

A[7] = {
  h: "Remember the four jobs",
  b: `<p>Remember them with: <b>S</b>ome <b>P</b>eople <b>M</b>ake <b>M</b>oney.</p><p><b>S</b>upport: like tent poles, bones hold you up.<br><b>P</b>rotect: like a helmet, bones guard soft organs.<br><b>M</b>ove: muscles pull on bones at joints.<br><b>M</b>ake blood: marrow inside bones makes blood cells.</p>`,
  after: `<p>A jellyfish has no bones. In the water, the water holds it up. On the beach it flops, because nothing supports it.</p>`,
  rule: "Support, Protect, Move, Make blood: Some People Make Money.",
};

A[8] = {
  h: "Sports kit for your organs",
  b: `<p>Your bones are like protective sports kit:</p>`,
  v: () => tbl(["Bone", "Like…", "Protects"], [["Skull", "A cycling helmet ⛑️", "The brain"], ["Ribcage", "A cage with gaps", "The heart and lungs"], ["Spine", "Beads on a string", "The spinal cord (the string)"]]),
  after: `<p>Helmets are curved for a reason: a curve spreads a hit over a bigger area. The skull and ribs are curved for the same reason.</p><p>The ribs have gaps so your chest can move when you breathe.</p>`,
  rule: "Match each bone to the soft organ it guards.",
};

A[9] = {
  h: "A factory inside your bones",
  b: `<p>Bones aren't just a frame. Inside many of them is <b>red bone marrow</b>, a factory that never closes.</p><p>It makes three products:</p>`,
  v: () => tbl(["Product", "Like…", "Job"], [["Red blood cells", "Delivery vans 🚚", "Carry oxygen"], ["White blood cells", "Security guards 🛡️", "Fight germs"], ["Platelets", "Plasters 🩹", "Clot blood to seal a cut"]]),
  after: `<p>Red blood cells wear out after about 120 days, so the factory makes millions every second. The heart only pumps blood. It doesn't make any.</p>`,
  rule: "Red marrow makes red cells, white cells and platelets.",
};

A[10] = {
  h: "Ropes, not sticks",
  b: `<p>Try pushing something with a rope. You can't. A rope can only <b>pull</b>.</p><p>Muscles are like ropes. They pull by getting shorter, and they never push.</p><p>A <b>tendon</b> is the knot that ties the muscle-rope to a bone. It mustn't stretch, or the pull would be lost.</p><p>A <b>ligament</b> is a strap that ties bone to bone at a joint.</p>`,
  after: `<p>The joint is like a door hinge: the bones turn around it when the muscle pulls.</p>`,
  rule: "Muscles pull, never push. Tendon: muscle to bone. Ligament: bone to bone.",
};

A[11] = {
  h: "Two ropes on a door",
  b: `<p>Imagine opening and closing a door using only ropes. One rope can pull it open, but it can't push it shut. You need a <b>second rope</b> on the other side.</p><p>Your arm is the same:</p><p>💪 <b>Biceps</b> contracts and pulls: the arm <b>bends</b>. The triceps relaxes.<br>💪 <b>Triceps</b> contracts and pulls: the arm <b>straightens</b>. The biceps relaxes.</p>`,
  after: `<p>If both pulled at once, it would be a tug of war and nothing would move. So one pulls while the other goes slack. That's why it's called an antagonistic pair: they work against each other, taking turns.</p>`,
  rule: "One pulls, the other relaxes. Swap to go back.",
};

A[12] = {
  h: "A bone bank account",
  b: `<p>Think of your bones as a savings account. You're paying in most right now, while you grow.</p>`,
  v: () => tbl(["Pay in ✅", "Take out ❌"], [["Weight-bearing exercise (running, jumping)", "No exercise, or no weight to carry (astronauts)"], ["Calcium (milk, cheese, greens)", "Smoking"], ["Vitamin D (sunlight), which helps you use calcium", "Poor diet"]]),
  after: `<p>In old age, bones can lose density and become brittle. That's osteoporosis. Bigger savings now help later.</p><p>Sprain or strain? <b>Strain</b> has a <b>t</b> for <b>t</b>endon (and muscle). A <b>sprain</b> hurts a ligament.</p>`,
  rule: "Exercise, calcium and vitamin D pay into your bones.",
};

A[13] = {
  h: "A fair race",
  b: `<p>Two friends race. One wears trainers and runs on grass, and the other wears flip-flops and runs on sand. Who's faster? You can't tell why, because <b>two things</b> changed.</p><p>A fair test changes only <b>one</b> thing:</p><p><b>Independent:</b> the one thing <b>I</b> change (the exercise).<br><b>Dependent:</b> what I measure, the <b>data</b> (pulse rate).<br><b>Control:</b> everything kept the same (same person, same time, rest in between).</p>`,
  after: `<p>A strong hypothesis fills in this frame: "If I change ___, then ___ will ___, because ___ (the science)."</p>`,
  rule: "Change one thing, measure one thing, keep everything else the same.",
};

export const ANOTHER = A;
