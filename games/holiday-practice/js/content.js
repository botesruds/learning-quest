/* All Holiday Practice activities. Each round is one folder of subject files (format in ../CONTENT.md).
   A new round: add its files below. Activities keep their ids for good, because saves and the log use them. */
import sci1 from "../content/r1/science.js";
import hum1 from "../content/r1/humanities.js";
import eng1 from "../content/r1/english.js";
import mat1 from "../content/r1/maths.js";
import spa1 from "../content/r1/spanish.js";
import sci2 from "../content/r2/science.js";
import hum2 from "../content/r2/humanities.js";
import eng2 from "../content/r2/english.js";
import mat2 from "../content/r2/maths.js";
import spa2 from "../content/r2/spanish.js";
import sciT1 from "../content/t1/science.js";
import humT1 from "../content/t1/humanities.js";
import engT1 from "../content/t1/english.js";
import matT1 from "../content/t1/maths.js";
import spaT1 from "../content/t1/spanish.js";

export const SUBJECTS = [
  { k: "science", name: "Science", color: "#0B8577" },
  { k: "humanities", name: "Humanities", color: "#B4560F" },
  { k: "english", name: "English", color: "#7A45C9" },
  { k: "maths", name: "Maths", color: "#2E5FB8" },
  { k: "spanish", name: "Spanish", color: "#BF3B5E" },
];
const order = k => SUBJECTS.findIndex(s => s.k === k);
const r1 = [...sci1, ...hum1, ...eng1, ...mat1, ...spa1].map(a => Object.assign({ round: 1 }, a));
const r2 = [...sci2, ...hum2, ...eng2, ...mat2, ...spa2, ...sciT1, ...humT1, ...engT1, ...matT1, ...spaT1].map(a => Object.assign({ round: 2 }, a));
export const ACTIVITIES = [...r1, ...r2]
  .sort((a, b) => a.day.localeCompare(b.day) || order(a.subject) - order(b.subject));
export const byId = id => ACTIVITIES.find(a => a.id === id);
export const subjectOf = a => SUBJECTS.find(s => s.k === a.subject) || SUBJECTS[0];
