const art = [
  "assets/home.webp",
  "assets/decode.webp",
  "assets/scenarios.webp",
  "assets/dog.webp",
  "assets/school.webp",
  "assets/play.webp",
  "assets/travel.webp",
  "assets/routine.webp",
  "assets/vet.webp",
];
const app = document.querySelector("#app"),
  dialog = document.querySelector("#dialog");
const domains = [
  "Behavior (Mental State)",
  "Nutrition",
  "Physical Environment",
  "Health",
  "Interactions (Social)",
];
const scenarios = [
  "School Day",
  "Play & Exercise",
  "Travel & Transit",
  "Home Routine",
  "Vet & Care",
];
const contexts = [
  "Class, recess, after school",
  "Play, novelty, breaks",
  "Bus, park, home",
  "Morning, walk, evening",
  "Waiting, checkup, recovery",
];
const behaviors = [
  "Play Bow",
  "Lip Lick",
  "Yawning",
  "Turning Away",
  "Approaching",
  "Sniffing the Bowl",
  "Seeking Shade",
  "Limping",
];
const orbs = [
  "Invitation to Play",
  "Seeking Attention",
  "Overstimulated / Unsure",
  "Wants Food or Water",
  "Needs a Cooler Space",
  "May Feel Discomfort",
  "Needs a Break",
  "Interested in Interaction",
];
const icons = ["▶", "♥", "ϟ", "◉", "⌂", "✚", "☾", "✦"];
const cards = [
  "Verbal",
  "Reward",
  "Activity",
  "Play Fetch",
  "Sniff Walk",
  "Puzzle Toy",
  "Tug",
  "Quiet Space",
  "Water Break",
];
const cardIcons = ["●", "🦴", "◉", "◉", "❧", "✚", "∞", "⌂", "◈"];
const tags = [
  "social",
  "comfort",
  "energy",
  "energy",
  "calm",
  "mental",
  "social",
  "calm",
  "hydration",
];
const outfits = ["Bandana", "Sweater", "Hat", "Raincoat", "Vest", "Bow Tie"];
const defaults = {
  clears: {},
  history: {},
  focus: {},
  custom: [],
  notes: [],
  routine: [3, 0, 1, 2],
  name: "My Dog",
  outfit: 0,
  photo: "",
  attempts: 0,
};
let data;
try {
  data = {
    ...defaults,
    ...JSON.parse(localStorage.getItem("pawsignals-v1") || "{}"),
  };
} catch {
  data = { ...defaults };
}
function save() {
  try {
    localStorage.setItem("pawsignals-v1", JSON.stringify(data));
  } catch {}
}
let page = "home",
  scenario = 0,
  level = 1,
  stage = 2,
  domain = 0,
  game = null,
  profileBack = "home",
  libraryTab = 0,
  focusChallenge = [],
  routineIndex = -1;
const esc = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const btn = (label, action, cls = "", attrs = "") =>
  `<button class="${cls}" data-action="${action}" ${attrs}>${label}</button>`;
const orb = (n) =>
  `<span class="orb ${n % 3 === 0 ? "teal" : n % 3 === 2 ? "blue" : ""}">${icons[n]}</span>`;
const key = (s = scenario, l = level) => s + "-" + l;
const locked = () => !data.clears["2:" + key()] && level !== 0;
