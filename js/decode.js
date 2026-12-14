// The board uses the reference illustration's 1727 × 910 coordinate system.
const decodeCards = [
  [
    "Play Bow",
    "Play",
    "Front legs down and hips up, followed by a bounce, can invite play.",
    "♥",
    "#ec582f",
    0,
  ],
  [
    "Nudging",
    "Attention",
    "A gentle nudge followed by a look up may ask for attention.",
    "★",
    "#ee9d16",
    4,
  ],
  [
    "Lip Lick",
    "Unsure",
    "A quick tongue flick while backing away can signal uncertainty.",
    "ϟ",
    "#f3a211",
    1,
  ],
  [
    "Sniffing Bowl",
    "Food",
    "Nose near a food bowl before mealtime can suggest interest in food.",
    "🍲",
    "#da512a",
    4,
  ],
  [
    "Seeking Shade",
    "Cool down",
    "Moving away from sun and into shade can help a dog cool down.",
    "❧",
    "#75a83d",
    5,
  ],
  [
    "Paw Lift",
    "Discomfort",
    "Keeping weight off one paw may signal discomfort. Ask an adult to check.",
    "✚",
    "#87ae3a",
    3,
  ],
  [
    "Turning Away",
    "Space",
    "Turning the head away during an approach can ask for more space.",
    "☁",
    "#5c9bc6",
    3,
  ],
  [
    "Approaching",
    "Connect",
    "A loose body and a soft approach can show interest in company.",
    "♣",
    "#299de3",
    4,
  ],
  [
    "Yawning",
    "Rest",
    "A slow yawn followed by settling down can signal tiredness.",
    "☾",
    "#886bc7",
    2,
  ],
  [
    "Lapping",
    "Water",
    "Repeated lapping at a water bowl may mean the dog is thirsty.",
    "💧",
    "#299de3",
    0,
  ],
].map(([behavior, meaning, why, icon, color, pose], id) => ({
  id,
  behavior,
  meaning,
  why,
  icon,
  color,
  pose,
}));
// Each domain owns its meaning IDs. A shot can only offer its bell's domains.
const bellDomains = [
  { "Social Interactions": [0, 7, 1, 6], "Mental State": [2] },
  { Nutrition: [3, 9], "Physical Environment": [4], "Body Health": [5, 8] },
];
const bellPools = bellDomains.map((groups) => Object.values(groups).flat());
const bellNames = ["Happiness", "Health"];
const bellPositions = [
  [454, 237],
  [823, 237],
  [525, 430],
];
const trackShape =
  "M60 547 C175 465 323 562 395 449 S316 334 213 321 C42 306 67 147 223 133 S448 161 625 140 S855 139 980 139 C1163 139 1160 399 1010 418 S783 408 690 454 S431 558 503 561 C760 572 995 511 1253 545";
const lessonFocus = [
  [0, 2, 6],
  [3, 9, 3],
  [4, 6, 4],
  [5, 8, 5],
  [7, 1, 0],
];
const bellFor = (id) => bellPools.findIndex((pool) => pool.includes(id));
function startDecode() {
  const focusIds = focusChallenge.length
    ? [...focusChallenge]
    : [lessonFocus[domain][level]];
  const dogs = [];
  for (let t = 0; t < 2; t++) {
    const chosen = focusIds.filter((id) => bellFor(id) === t);
    const pool = bellPools[t];
    const order = [...chosen, ...pool.filter((id) => !chosen.includes(id))];
    if (chosen.length) order[4] = chosen[0];
    for (let i = 0; i < 5; i++) {
      const id = order[(i + domain + level) % 5];
      dogs[2 * i + t] = { id, progress: (2 * i + t + 0.45) / 10, hit: false };
    }
  }
  if (focusChallenge.length && personalBehavior >= 0) {
    const entry = data.custom[personalBehavior];
    const dog = dogs.find((d) => d.id === focusIds[0]);
    if (entry && dog) {
      dog.customKey = "custom-" + personalBehavior + "-" + dog.id;
      dog.photo = entry.photo;
      dog.label = entry.name;
      dog.note = entry.note;
    }
  }
  const priority = bellFor(focusIds[0]);
  const targets = [0, 1].map(
    (t) => (t ? 50 : 60) + 8 * (2 + level + (priority === t ? 1 : 0)),
  );
  game = {
    mode: 1,
    dogs,
    targets,
    values: [60, 50],
    time: 150 - level * 15,
    running: false,
    paused: false,
    slots: [null, null, null],
    selected: 0,
    target: null,
    guide: 0,
    focusIds,
    finished: false,
  };
  page = "game";
  renderDecode();
}
function dOrb(id) {
  const c = decodeCards[id];
  return `<span class="d-orb" style="--tint:${c.color}" aria-hidden="true">${c.icon}</span>`;
}
function dDog(d) {
  if (d.photo) return `<img class="d-photo" src="${esc(d.photo)}" alt="">`;
  return `<span class="d-pose pose${decodeCards[d.model ?? d.id].pose}"></span>`;
}
function dBell(type) {
  return `<span class="d-bell type${type}"><b>${type ? "✚" : "♥"}</b></span>`;
}
const dogThoughts = [
  ["I bet you can’t catch me!", "I’ll bounce first. Your turn!"],
  [
    "Hey, did you feel my nose on your hand?",
    "I keep nudging your elbow. See me?",
  ],
  [
    "That was loud. I’m taking a tiny step back.",
    "I’m licking my lips. Is that noise over?",
  ],
  [
    "I smell something yummy in here!",
    "My tummy’s rumbling. What’s in my bowl?",
  ],
  [
    "The sun’s so bright. I’ll lie under this tree.",
    "These shady tiles feel nice on my belly.",
  ],
  ["Ouch! I’d rather keep this paw up.", "I’m trying not to step on this paw."],
  [
    "I’ll turn my head. Can you take a step back?",
    "That hug feels a little too close for me.",
  ],
  [
    "I’m coming over with a little wiggle!",
    "I’d like to say hello. Can I sit beside you?",
  ],
  [
    "My eyes keep closing after that long walk.",
    "One big yawn… where’s my blanket?",
  ],
  [
    "My tongue’s so dry after all that running!",
    "Slurp, slurp! I could use another sip.",
  ],
];
function encounter(g, dog) {
  if (!g.running || dog.seen) return;
  dog.seen = true;
  const counts = (data.decodeEncounters ||= {});
  const key = dog.customKey || "model-" + dog.id;
  const count = counts[key] || 0;
  if (count >= 2) return;
  dog.thought = (dog.hints || dogThoughts[dog.id])[count];
  counts[key] = count + 1;
  save();
}
function updateThought(g) {
  const dog = g.dogs[g.target];
  const bubble = app.querySelector(".dog-thought");
  const text =
    dog && dog.wrongUntil < g.time
      ? "wrong bell to answer"
      : dog?.thought || "";
  if (bubble.textContent !== text) bubble.textContent = text;
  bubble.hidden = !text;
  if (!text) return;
  // Prefer a speech tail beside the muzzle, keeping the three choices clear.
  const pose = decodeCards[dog.model ?? dog.id].pose;
  const side = [0, 1, 4].includes(pose) ? 1 : -1;
  const mouthY = dog.y - [19, 46, 48, 53, 48, 25][pose];
  const w = bubble.offsetWidth,
    h = bubble.offsetHeight;
  const center = Math.max(
    w / 2 + 10,
    Math.min(1380 - w / 2, dog.x + side * 32),
  );
  const options = [
    [dog.x + side * (79 + w / 2), mouthY, side > 0 ? "right" : "left"],
    [center, dog.y - 104 - h / 2, "above"],
    [center, dog.y + 55 + h / 2, "below"],
    [dog.x - side * (79 + w / 2), mouthY, side > 0 ? "left" : "right"],
  ];
  const clear = ([x, y]) =>
    x - w / 2 >= 5 &&
    x + w / 2 <= 1385 &&
    y - h / 2 >= 4 &&
    y + h / 2 <= 596 &&
    (!g.question ||
      g.question.obstacles.every(
        ([cx, cy, rx, ry]) =>
          Math.abs(cx - x) > rx + w / 2 || Math.abs(cy - y) > ry + h / 2,
      ));
  const [x, y, position] = options.find(clear) || options[dog.y < 190 ? 2 : 1];
  bubble.style.left = x + "px";
  bubble.style.top = y + "px";
  bubble.dataset.position = position;
  bubble.style.setProperty(
    "--tip",
    Math.max(24 - w / 2, Math.min(w / 2 - 24, dog.x + side * 32 - x)) + "px",
  );
}
const archiveContexts = [
  "Ball appears Fetch begins Wakes up Walks away",
  "Bowl appears Approaches bowl Loud crowd Backs away",
  "Walk ends Falls asleep Doorbell rings Watches door",
];
function filterGuide() {
  const q = (game.query || "").trim().toLowerCase();
  let found = 0;
  for (const row of app.querySelectorAll(".archive-scroll [data-index]")) {
    row.hidden = !row.dataset.index.toLowerCase().includes(q);
    if (!row.hidden) found++;
  }
  const matches = app.querySelector("#guide-results");
  matches.innerHTML = q
    ? decodeCards
        .filter(
          (c) =>
            bellFor(c.id) === game.guide &&
            (c.behavior + " " + c.meaning + " " + c.why)
              .toLowerCase()
              .includes(q),
        )
        .map((c) => btn(c.behavior + " · " + c.meaning, "bell:info:" + c.id))
        .join("")
    : "";
  if (!found && !matches.children.length)
    matches.textContent = "No matches. Try the other bell.";
}
function decodeGuide() {
  const tab = game.guide;
  const rows = ["Bow", "Lip lick", "Lies down"]
    .map((name, row) => {
      const entries = [0, 1]
        .map((col) => {
          const id = tab * 6 + row * 2 + col;
          const body = tab
            ? `<b>${health[id - 6][0]}</b><span>A　${health[id - 6][1]}</span><span>C　${health[id - 6][2]}</span>`
            : "";
          const image = tab
            ? ""
            : `background-position:-${(col ? 1088 : 527) * 0.51}px -${[280, 480, 670][row] * 0.51}px`;
          return `<section class="archive-entry"><small>MEANING ORB ${col + 1}</small>${btn(body, "companion:both:" + id, "archive-art", `aria-label="${names[id]}" style="${image}"`)}<div>${["Frequency", "Accuracy"].map((label, axis) => btn(label + " " + (score(id, axis) || "–") + "/5", "companion:rate:" + id + ":" + axis)).join("")}</div></section>`;
        })
        .join("");
      const index = [
        name,
        row === 0 ? "Play Bow" : "",
        ...(tab
          ? health.slice(row * 2, row * 2 + 2).flat()
          : [archiveContexts[row], ...meanings.slice(row * 2, row * 2 + 2)]),
      ].join(" ");
      return `<article data-index="${esc(index)}"><div class="archive-dog" role="img" aria-label="${name}" style="background-position:-48px -${[280, 480, 670][row] * 0.61}px"></div>${entries}</article>`;
    })
    .join("");
  return `<div class="d-tabs">${bellNames.map((name, t) => btn(name + "<br>Bell", "bell:guide:" + t, tab === t ? "on" : "")).join("")}</div>
 ${btn("Behavior Models & Meaning Orbs　⤢", "bell:archive", "archive-open")}
 <div class="archive-scroll"><div id="guide-results"></div>${rows}${btn("Sources", "companion:sources")}</div>`;
}
function refreshArchive() {
  const list = app.querySelector(".archive-scroll");
  const offset = list.scrollTop;
  app.querySelector("#d-guide-body").innerHTML = decodeGuide();
  app.querySelector(".archive-scroll").scrollTop = offset;
  filterGuide();
  if (!game.archive) return;
  const previous = profileView;
  profileView = game.guide ? "health" : "meanings";
  const content = ratingPage(false);
  profileView = previous;
  game.archive.innerHTML =
    content + tap(20, 4, 95, 88, "Back to game", "bell:return");
}
function closeArchive() {
  game.archive?.remove();
  game.archive = null;
}
function decodeRoad() {
  return `<svg class="d-road" viewBox="0 0 1390 600" aria-hidden="true">
 <defs><linearGradient id="sand" x2="0" y2="1"><stop stop-color="#fff3db"/><stop offset="1" stop-color="#ffe5c8"/></linearGradient>
 <pattern id="grass" width="7" height="7" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r=".6" fill="#ffffff0a"/></pattern></defs>
 <rect width="1390" height="600" fill="url(#grass)"/>
 <g fill="none" stroke-linecap="round" stroke-width="65">
 <path d="${trackShape}" stroke="#0c2e44" opacity=".4" transform="translate(3 16)"/>
 <path d="${trackShape}" stroke="#d8b699" transform="translate(0 9)"/>
 <path id="d-track" d="${trackShape}" stroke="url(#sand)"/></g>
 <g id="trail-marks"></g></svg>
 <i class="decor tree"></i><i class="decor tunnel"></i><i class="decor flag"></i><i class="decor cubes"></i><i class="decor stones"></i>`;
}
function dHeader(g) {
  if (g.map) return contextHeader(g);
  return `<header class="d-top">${btn("", "backgame", "d-back", 'aria-label="Back to levels"')}<strong class="d-clock">${clock(Math.ceil(g.time))}</strong>
 ${bellNames.map((name, t) => `<div class="d-meter m${t}"><b>${name}</b> <span>${g.values[t]} / ${g.targets[t]}</span><div><i style="width:${Math.min(100, (100 * g.values[t]) / g.targets[t])}%"></i></div></div>`).join("")}
 ${btn(g.paused ? "▶" : "Ⅱ", "bell:pause", "d-pause", 'aria-label="Pause or resume"')}</header>`;
}
function dFooter(g) {
  if (g.care && g.running) return responseTray(g);
  const type = g.selected;
  const setup = bellNames
    .map((name, t) =>
      btn(
        dBell(t) +
          (g.map
            ? `<span class="bell-count">${g.slots.filter((v) => v === t).length}/2</span>`
            : "") +
          "<strong>" +
          name +
          " Bell</strong><small>" +
          Object.keys(bellDomains[t]).join(" · ") +
          "</small>",
        "bell:select:" + t,
        "bell-choice " + (type === t ? "picked" : ""),
        `data-place="${t}"`,
      ),
    )
    .join("");
  return `<div class="d-instruction"><strong>${g.running ? "Aim & charge" : g.map ? "Place four bells" : "Place both bells"}</strong><br>${g.running ? "Drag farther for more power" : "Drag or tap a + spot"}</div>
 ${g.running ? '<div class="power">Power <meter min="0" max="1" value="0"></meter> <output>0%</output></div>' : setup}
 <div class="bank-key"><b><i>♥</i> Orange　<i>✚</i> Green</b><br>${g.map ? "Bounce off matching glowing objects" : "Same color bounces · Other color stops"}</div>
 ${btn(g.running ? "How to play" : "Start ▶", g.running ? "bell:help" : "bell:start", "d-start", !g.running && (g.map ? !contextReady(g) : !g.slots.includes(0) || !g.slots.includes(1)) ? "disabled" : "")}`;
}
function renderDecode() {
  const g = game;
  app.innerHTML = `<main class="d-screen"><div class="d-stage${g.map ? " contextual" : ""}">${dHeader(g)}
 ${btn("☰ Guide", "bell:collapse", "show-guide")}
 <aside class="d-guide"><div class="guide-tools"><strong>Guide</strong>${btn('<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><circle cx="10" cy="10" r="7"/><path d="M15 15L22 22"/></svg>', "bell:search", "guide-search", 'aria-label="Search guide"')}${btn("‹", "bell:collapse", "", 'aria-label="Collapse guide"')}</div><input hidden id="guide-query" type="search" placeholder="Search this bell…" aria-label="Search this bell"><section id="d-guide-body">${decodeGuide()}</section>${btn("📖 Learning Note", "notes", "d-notes")}</aside>
 <section class="d-board">${g.map ? contextBoard(g) : decodeRoad() + drawRails()}
 ${g.dogs.map((d, i) => btn((d.fixed ? "" : dDog(d)) + `<small>${esc(d.label || decodeCards[d.id].behavior)}</small>`, "bell:dog:" + i, "d-dog" + (d.fixed ? " painted" : ""), `data-dog="${i}"`)).join("")}
 <div class="dog-thought" role="status" hidden></div><div class="d-slots"></div><div class="d-message" role="status"></div></section>
 <footer class="d-tray">${dFooter(g)}</footer></div></main>`;
  app.querySelector("#guide-query").oninput = (e) => {
    g.query = e.target.value;
    filterGuide();
  };
  sizeDecode();
  if (g.map) {
    g.paths = [...app.querySelectorAll(".map-routes path")];
    for (const path of g.paths) path.lengthPx = path.getTotalLength();
    g.nodes = [...app.querySelectorAll(".d-dog")];
    spaceContextDogs(g);
    drawSlots();
    moveDogs(g, 0);
    tellDecode("Place two Happiness Bells and two Health Bells");
    return;
  }
  const path = app.querySelector("#d-track");
  g.length = path.getTotalLength();
  g.path = path;
  g.nodes = [...app.querySelectorAll(".d-dog")];
  for (let at = 80; at < g.length; at += 146) {
    const a = path.getPointAtLength(at),
      b = path.getPointAtLength(at + 1);
    app
      .querySelector("#trail-marks")
      .insertAdjacentHTML(
        "beforeend",
        `<path transform="translate(${a.x} ${a.y}) rotate(${(Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI})" d="M-14 0H14M5 -7L15 0L5 7" fill="none" stroke="#c89b73" stroke-width="3.5" opacity=".8"/>`,
      );
  }
  drawSlots();
  moveDogs(g, 0);
  tellDecode(
    focusChallenge.length
      ? "Personalized Challenge · Place both bells"
      : `${domain + 1}-${level + 1} · ${domains[domain]} · Place one of each bell`,
  );
}
function sizeDecode() {
  const stage = app.querySelector(".d-stage");
  if (stage)
    stage.style.transform =
      "scale(" + Math.min(innerWidth / 1727, innerHeight / 910) + ")";
}
window.addEventListener("resize", sizeDecode);
function tellDecode(message) {
  const output = app.querySelector(".d-message");
  if (output) output.textContent = message;
}
function drawSlots() {
  const g = game;
  app.querySelector(".d-slots").innerHTML = (g.positions || bellPositions)
    .map(([x, y], i) => {
      const type = g.slots[i];
      if (type == null && g.running)
        return g.map
          ? `<i class="empty-pad" style="left:${x}px;top:${y}px"></i>`
          : "";
      return btn(
        type == null ? "+" : dBell(type),
        "bell:slot:" + i,
        "d-slot",
        `data-slot="${i}" aria-label="${type == null ? "Place" : bellNames[type]} bell ${i + 1}" style="left:${x}px;top:${y}px"`,
      );
    })
    .join("");
  app.querySelector(".d-tray").innerHTML = dFooter(g);
  if (g.care && g.running)
    app.querySelector(".d-stage").classList.add("caring");
}
function moveDogs(g, delta) {
  g.dogs.forEach((d, i) => {
    if (d.hit && d.returnAt != null && g.time <= d.returnAt) {
      delete d.returnAt;
      d.hit = false;
      const node = g.nodes[i];
      node.disabled = false;
      node.className = "d-dog";
      node.innerHTML = dDog(d) + "<small></small>";
      delete node.dataset.zone;
    }
    if (d.hit) return;
    if (g.map) contextMove(g, d, delta);
    else {
      d.progress = (d.progress + delta / (65 - 7 * level)) % 1;
      const pt = g.path.getPointAtLength(d.progress * g.length);
      d.x = pt.x;
      d.y = pt.y;
    }
    const node = g.nodes[i];
    if (g.map && node.dataset.zone !== String(d.zone)) {
      node.dataset.zone = d.zone;
      node.querySelector("small").textContent =
        d.zone + 1 + " · " + (d.label || decodeCards[d.id].behavior);
    }
    node.style.left = d.x + "px";
    node.style.top = d.y + "px";
    node.classList.toggle("targeted", g.target === i);
  });
  updateThought(g);
}
function runDecode(g) {
  let last = performance.now();
  function frame(now) {
    if (game !== g || page !== "game" || !g.running) return;
    const dt = (now - last) / 1000;
    last = now;
    if (
      !dialog.open &&
      !g.paused &&
      !g.question &&
      !g.collection &&
      !g.care?.beat &&
      !g.archive
    ) {
      g.time = Math.max(0, g.time - dt);
      app.querySelector(".d-clock").textContent = clock(Math.ceil(g.time));
      if (!g.time) {
        finishDecode(false);
        return;
      }
      if (g.care) tickCare(g, dt);
      moveDogs(g, dt);
      if (g.flying) advanceShot(g, dt);
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
function setBell(slot, type) {
  const g = game;
  if (g.running) return;
  if (g.map) return placeContext(g, slot, type);
  const old = g.slots.indexOf(type);
  if (old !== -1) g.slots[old] = g.slots[slot];
  g.slots[slot] = type;
  if (!g.slots.includes(1 - type)) g.selected = 1 - type;
  drawSlots();
  tellDecode(
    g.slots.includes(0) && g.slots.includes(1)
      ? "Both bells ready · Press Start"
      : "Place the " + bellNames[1 - type] + " Bell",
  );
}
function decodeAction(action, i, j) {
  const g = game;
  switch (action) {
    case "careTarget":
      return useCareCard(g, g.care.choice, i);
    case "care":
      return careAction(g, i);
    case "continueABC":
      return closeABC(g);
    case "personal":
      personalBehavior = personalBehavior === i ? -1 : i;
      challenge();
      break;
    case "archive":
      cancelBell();
      g.archive = document.createElement("section");
      g.archive.className = "scene companion game-archive";
      app.querySelector(".d-stage").append(g.archive);
      refreshArchive();
      break;
    case "return":
      closeArchive();
      break;
    case "guide":
      g.guide = i;
      refreshArchive();
      break;
    case "search": {
      const input = app.querySelector("#guide-query");
      input.hidden = !input.hidden;
      if (!input.hidden) input.focus();
      else {
        input.value = g.query = "";
        filterGuide();
      }
      break;
    }
    case "answer":
      answerDog(g, i);
      break;
    case "collapse":
      cancelBell();
      app.querySelector(".d-stage").classList.toggle("wide");
      break;
    case "info": {
      const c = decodeCards[i];
      modal(
        esc(c.behavior),
        `<h3>${dOrb(i)} ${c.meaning} · ${bellNames[bellFor(i)]} Bell</h3><p>${c.why}</p>`,
      );
      break;
    }
    case "help":
      if (g.map) {
        modal(
          g.care ? "Care for Their Needs" : "Reinterpret in Context",
          "<p>Place two bells of each color. Tap a placed bell to move it. Drag from a bell to aim and charge, then release.</p><p>Orange hearts bounce off orange objects. Green crosses bounce off green objects. Other objects stop the ball.</p><p>The number beside each dog shows its zone. The first dog you hit decides the question and zone. " + (g.care ? "Match a meaning, then drag one Activity card onto a timed orb. All matching orbs inside the teal oval earn 5 points each. A burst costs 5. Only the activity used recharges for 30 seconds." : "Match its meaning for +8.") + " Reach all four goals.</p>",
        );
        break;
      }
      modal(
        "Using a Meaning Bell",
        "<p>Drag from a bell toward the route you want. Drag farther to charge a longer shot. Release near the bell to cancel.</p><p>Follow the dots. Orange hearts bounce on orange rails, green crosses on green rails. Other edges stop the ball.</p><p>Match the bell to the first dog you hit. Happiness covers Social Interactions and Mental State. Health covers Nutrition, Physical Environment and Body Health. If you use the wrong bell, try again with the other one. Pick its meaning to earn 8 points toward that dog’s goal. Fill both meters before time runs out.</p>",
      );
      break;
    case "select":
      g.selected = i;
      app.querySelector(".d-tray").innerHTML = dFooter(g);
      break;
    case "slot":
      if (!g.running) setBell(i, g.selected);
      break;
    case "start":
      if (
        g.running ||
        (g.map && !contextReady(g)) ||
        !g.slots.includes(0) ||
        !g.slots.includes(1)
      )
        return;
      g.running = true;
      if (g.target != null) encounter(g, g.dogs[g.target]);
      drawSlots();
      tellDecode(
        "Drag from a bell to aim. Release to launch, then pick a meaning.",
      );
      runDecode(g);
      break;
    case "dog":
      if (g.care?.beat || g.question || g.paused || g.flying || g.dogs[i].hit)
        return;
      if (g.holding) return;
      g.target = i;
      encounter(g, g.dogs[i]);
      moveDogs(g, 0);
      tellDecode(
        (g.dogs[i].label || decodeCards[g.dogs[i].id].behavior) +
          (g.running
            ? " · Drag from a bell to aim"
            : " · Place both bells, then start"),
      );
      break;
    case "pause":
      if (!g.running || g.flying) return;
      cancelBell();
      g.paused = true;
      modal(
        "Paused",
        btn("Resume", "close", "primary") +
          btn("Retry", "retry") +
          btn("Level map", "backgame"),
      );
      dialog.addEventListener(
        "close",
        () => {
          g.paused = false;
        },
        { once: true },
      );
      break;
  }
}
let bellGesture = null;
function cancelBell() {
  if (!bellGesture) return;
  bellGesture.round.holding = false;
  bellGesture.layer.remove();
  const meter = app.querySelector(".power meter");
  if (meter) {
    meter.value = 0;
    meter.nextElementSibling.textContent = "0%";
  }
  bellGesture = null;
}
function pointOnBoard(e) {
  const rect = app.querySelector(".d-board").getBoundingClientRect();
  return {
    x: ((e.clientX - rect.left) * 1390) / rect.width,
    y: ((e.clientY - rect.top) * 600) / rect.height,
  };
}
function candidateIds(type, id) {
  const pool = bellPools[type];
  if (!pool?.includes(id)) return [];
  const shuffled = pool.filter((n) => n !== id);
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  const picks = shuffled.slice(0, 3);
  picks[Math.floor(Math.random() * 3)] = id;
  return picks;
}
// The guide and the moving ball share the same route in board coordinates.
const rails = [
  [80, 20, 440, 20, 0],
  [510, 20, 880, 20, 1],
  [950, 20, 1310, 20, 0],
  [20, 75, 20, 267, 1],
  [20, 295, 20, 486, 0],
  [1370, 78, 1370, 270, 0],
  [1370, 301, 1370, 525, 1],
  [125, 580, 421, 580, 1],
  [960, 580, 1290, 580, 0],
];
const ballColors = ["#ff8b0a", "#88bb32"];
function drawRails() {
  return `<svg class="rails" viewBox="0 0 1390 600" aria-hidden="true">${rails.map(([x, y, u, v, t]) => `<g stroke-linecap="round"><path d="M${x} ${y}L${u} ${v}" stroke="#fff0c8" stroke-width="21"/><path d="M${x} ${y}L${u} ${v}" stroke="${ballColors[t]}" stroke-width="16"/><text x="${(x + u) / 2}" y="${(y + v) / 2 + 6}" text-anchor="middle" fill="white" font-size="17">${t ? "✚" : "♥"}</text></g>`).join("")}</svg>`;
}
function route(a, e) {
  const p = pointOnBoard(e);
  let dx = p.x - a.origin.x,
    dy = p.y - a.origin.y;
  const distance = Math.hypot(dx, dy);
  if (distance < 18) return null;
  dx /= distance;
  dy /= distance;
  const power = Math.min(1, distance / 220);
  let left = power * 1620;
  let [x, y] = (a.round.positions || bellPositions)[a.slot];
  // Start at the mouth, along the first leg even when the shot banks.
  x += dx * 38;
  y += dy * 38;
  if (a.round.map)
    return contextRoute(a.round, x, y, dx, dy, left, a.type, power);
  const points = [{ x, y }];
  while (left > 0.01) {
    const tx = dx ? ((dx > 0 ? 1370 : 20) - x) / dx : Infinity;
    const ty = dy ? ((dy > 0 ? 580 : 20) - y) / dy : Infinity;
    const step = Math.min(tx, ty, left);
    x += dx * step;
    y += dy * step;
    left -= step;
    points.push({ x, y });
    if (
      left < 0.01 ||
      !rails.some(
        ([l, t, r, b, k]) =>
          k === a.type &&
          x >= l - 0.01 &&
          x <= r + 0.01 &&
          y >= t - 0.01 &&
          y <= b + 0.01,
      )
    )
      break;
    if (tx < ty) dx = -dx;
    else dy = -dy;
  }
  return { points, power };
}
function faceRoute(slot, points) {
  const [a, b] = points;
  const angle = Math.atan2(b.y - a.y, b.x - a.x) - Math.PI / 2;
  const bell = app.querySelector('[data-slot="' + slot + '"] .d-bell');
  bell.style.transform = "rotate(" + angle + "rad)";
}
function showRoute(a, e) {
  const path = route(a, e),
    power = path?.power || 0;
  const meter = app.querySelector(".power meter");
  meter.value = power;
  meter.nextElementSibling.textContent = Math.round(power * 100) + "%";
  if (!path) {
    a.layer.innerHTML = "";
    return;
  }
  const color = ballColors[a.type],
    points = path.points;
  faceRoute(a.slot, points);
  a.layer.innerHTML = `<svg viewBox="0 0 1390 600"><polyline fill="none" stroke="#ffea99" stroke-width="7" stroke-linecap="round" stroke-dasharray="1 16" points="${points.map((p) => p.x + "," + p.y).join(" ")}"/>${points
    .slice(1)
    .map(
      (p) =>
        `<circle cx="${p.x}" cy="${p.y}" r="12" fill="${color}" stroke="white" stroke-width="3"/>`,
    )
    .join("")}</svg>`;
}
document.addEventListener("pointerdown", (e) => {
  const src = e.target.closest(".d-slot,.bell-choice");
  if (
    !src ||
    e.button !== 0 ||
    bellGesture ||
    game.care?.beat ||
    game.collection ||
    game.question ||
    game.paused ||
    game.flying ||
    game.finished
  )
    return;
  const g = game,
    slot = Number(src.dataset.slot);
  const placing = src.hasAttribute("data-place");
  if (placing === g.running) return;
  e.preventDefault();
  const layer = document.createElement("div");
  layer.className = "d-layer";
  app.querySelector(".d-board").append(layer);
  const type = placing ? Number(src.dataset.place) : g.slots[slot];
  bellGesture = {
    round: g,
    slot,
    type,
    layer,
    placing,
    pointer: e.pointerId,
    origin: pointOnBoard(e),
  };
  src.setPointerCapture(e.pointerId);
  if (placing) {
    layer.innerHTML = '<div class="d-ghost">' + dBell(type) + "</div>";
  } else {
    g.holding = true;
    tellDecode("Drag to aim · Longer drag, longer shot");
  }
});
document.addEventListener("pointermove", (e) => {
  const a = bellGesture;
  if (!a || a.pointer !== e.pointerId) return;
  if (game !== a.round || page !== "game") return cancelBell();
  const { x, y } = pointOnBoard(e);
  if (a.placing) {
    const ghost = a.layer.firstElementChild;
    ghost.style.cssText = `left:${x}px;top:${y}px;display:block`;
    return;
  }
  showRoute(a, e);
});
document.addEventListener("pointerup", (e) => {
  const a = bellGesture;
  if (!a || a.pointer !== e.pointerId) return;
  cancelBell();
  if (
    page !== "game" ||
    game !== a.round ||
    game.care?.beat ||
    game.collection ||
    game.question ||
    game.paused ||
    dialog.open ||
    game.finished
  )
    return;
  if (a.placing) {
    const { x, y } = pointOnBoard(e);
    const slot = (game.positions || bellPositions).findIndex(
      ([sx, sy]) => Math.hypot(sx - x, sy - y) < 80,
    );
    game.selected = a.type;
    if (slot >= 0) setBell(slot, a.type);
    else drawSlots();
  } else {
    const path = route(a, e);
    if (!path) return tellDecode("Drag away from the bell to launch.");
    const ball = document.createElement("div");
    ball.className = "ball-shot";
    ball.style.backgroundColor = ballColors[a.type];
    ball.textContent = a.type ? "✚" : "♥";
    app.querySelector(".d-board").append(ball);
    faceRoute(a.slot, path.points);
    game.flying = { ...path, slot: a.slot, ball, next: 1, ...path.points[0] };
    tellDecode("");
    advanceShot(game, 0);
  }
});
for (const event of ["pointercancel", "lostpointercapture"])
  document.addEventListener(event, (e) => {
    if (bellGesture?.pointer === e.pointerId) cancelBell();
  });
window.addEventListener("blur", cancelBell);
function advanceShot(g, dt) {
  const shot = g.flying;
  let remaining = dt * (650 + shot.power * 510);
  while (remaining > 0) {
    const end = shot.points[shot.next];
    const length = Math.hypot(end.x - shot.x, end.y - shot.y);
    const dx = (end.x - shot.x) / length,
      dy = (end.y - shot.y) / length;
    const step = Math.min(length, remaining);
    // Earliest circle entry along this segment, independent of dog array order.
    let first = Infinity,
      index = -1;
    g.dogs.forEach((dog, i) => {
      if (dog.hit) return;
      const x = dog.x - shot.x,
        y = dog.y - 30 - shot.y;
      const along = x * dx + y * dy,
        side = x * dy - y * dx;
      const radius = g.map ? 42 : 52;
      if (Math.abs(side) > radius) return;
      const half = Math.sqrt(radius ** 2 - side ** 2),
        entry = Math.max(0, along - half);
      if (along + half >= 0 && entry <= step && entry < first) {
        first = entry;
        index = i;
      }
    });
    if (index >= 0) {
      shot.ball.remove();
      g.flying = null;
      askDog(g, index, shot.slot);
      return;
    }
    shot.x += step * dx;
    shot.y += step * dy;
    remaining -= step;
    if (step === length && ++shot.next === shot.points.length) {
      shot.ball.remove();
      g.flying = null;
      tellDecode("Missed! Adjust your angle or drag farther.");
      return;
    }
  }
  shot.ball.style.left = shot.x + "px";
  shot.ball.style.top = shot.y + "px";
}
function askDog(g, i, slot) {
  g.target = i;
  const dog = g.dogs[i];
  const type = g.slots[slot];
  if (bellFor(dog.id) !== type) {
    // Use the round countdown so pausing also preserves the feedback.
    dog.wrongUntil = g.time - 2.5;
    moveDogs(g, 0);
    tellDecode("Try the " + bellNames[bellFor(dog.id)] + " Bell.");
    return;
  }
  delete dog.wrongUntil;
  encounter(g, dog);
  moveDogs(g, 0);
  const ids = candidateIds(type, dog.id);
  const [x, y] = (g.positions || bellPositions)[slot];
  const board = app.querySelector(".d-board");
  const fan = document.createElement("div");
  fan.className = "meaning-fan";
  fan.setAttribute("role", "group");
  fan.setAttribute("aria-label", "Choose a meaning");
  // Keep the fan opposite the hit dog when there is space below.
  const direction =
    y < 213 || (y < 338 && dog.y < y && Math.abs(dog.x - x) < 225) ? 1 : -1;
  const source = board.querySelector('[data-slot="' + slot + '"]');
  source.classList.add("casting");
  source.querySelector(".d-bell").style.transform =
    "rotate(" + (direction < 0 ? 180 : 0) + "deg)";
  const obstacles = [[x, y, 56, 54]];
  fan.innerHTML = ids
    .map((id, n) => {
      const left = Math.max(190, Math.min(1200, x)) + (n - 1) * 122;
      const top = y + direction * (n === 1 ? 169 : 109);
      obstacles.push([left, top + 15, 65, 62]);
      return btn(
        dOrb(id) +
          "<small>" +
          (dog.answer && id === dog.id ? dog.answer : decodeCards[id].meaning) +
          "</small>",
        "bell:answer:" + id,
        "d-option",
        `style="left:${left}px;top:${top}px"`,
      );
    })
    .join("");
  board.append(fan);
  g.question = { i, ids, fan, source, obstacles };
  updateThought(g);
  board.classList.add("choosing");
  const label =
    (g.map ? g.map.names[dog.zone] + " · " : "") +
    (dog.label || decodeCards[dog.id].behavior);
  tellDecode(label + (dog.cue ? " · " + dog.cue : "") + " · Choose a meaning");
  fan.querySelector("button").focus({ preventScroll: true });
}
function answerDog(g, id) {
  if (!g.question?.ids.includes(id)) return;
  const i = g.question.i,
    d = g.dogs[i];
  g.question.fan.remove();
  g.question.source.classList.remove("casting");
  app.querySelector(".d-board").classList.remove("choosing");
  g.question = null;
  if (id !== d.id) {
    tellDecode("Look again at the dog’s posture and try another shot.");
    return;
  }
  const type = bellFor(id),
    card = decodeCards[id];
  d.hit = true;
  g.target = null;
  updateThought(g);
  const node = g.nodes[i];
  node.className = "d-dog decoded";
  node.disabled = true;
  node.innerHTML = dOrb(id) + `<em>+8 ${type ? "✚" : "♥"}</em>`;
  const meterIndex = g.map ? d.zone * 2 + type : type;
  // A bonus hit in an already completed zone must not exhaust another zone's supply.
  if (
    g.map &&
    !g.care &&
    !d.fixed &&
    g.values[meterIndex] >= g.targets[meterIndex]
  ) {
    d.returnAt = g.time - 2;
  }
  if (!g.care) g.values[meterIndex] += 8;
  if (g.map) {
    const k = historyMeaning[id];
    g.usedOrbs[k] = (g.usedOrbs[k] || 0) + 1;
    g.wave = Math.min(9, g.dogs.filter((d) => d.hit).length);
  }
  app.querySelector(".d-top").outerHTML = dHeader(g);
  tellDecode(
    (g.map ? g.map.names[d.zone] + (g.care ? " · " : " +8 · ") : "") +
      card.meaning +
      " · " +
      (d.label ? d.label : card.why),
  );
  const won = g.values.every((v, t) => v >= g.targets[t]);
  if (g.care) {
    startNeed(g, d, i);
    return openABC(g, d, false);
  }
  if (g.mode === 2) {
    if (d.answer) tellDecode(g.map.names[d.zone] + " +8 · " + d.answer);
    return openABC(g, d, won);
  }
  if (won) finishDecode(true);
}
function finishDecode(success) {
  const g = game;
  cancelBell();
  g.finished = true;
  clearRun(success);
  const results = g.dogs
    .filter((d) => d.hit)
    .map(
      (d) =>
        `<li>${esc(d.label || decodeCards[d.id].behavior)} → ${decodeCards[d.id].meaning}</li>`,
    )
    .join("");
  if (g.map) {
    dialog.querySelector(".modal p").innerHTML =
      g.map.names
        .map(
          (n, z) =>
            n +
            " · " +
            bellNames
              .map(
                (name, t) =>
                  name + " " + g.values[2 * z + t] + "/" + g.targets[2 * z + t],
              )
              .join(" · "),
        )
        .join("<br>") +
      "<br>" +
      (success
        ? g.care
          ? "All four goals met and all needs fulfilled!"
          : "All four goals met! Response level unlocked."
        : "Try again to reach all four goals.");
    dialog.addEventListener(
      "close",
      () => {
        if (game === g && page === "game") go("hub");
      },
      { once: true },
    );
    return;
  }
  dialog.querySelector(".modal p").innerHTML =
    `Happiness ${g.values[0]} / ${g.targets[0]} · Health ${g.values[1]} / ${g.targets[1]}<br>${success ? "Both goals reached!" : "Try again to reach both goals."}`;
  dialog
    .querySelector(".modal p")
    .insertAdjacentHTML("afterend", "<ul>" + results + "</ul>");
  dialog.addEventListener(
    "close",
    () => {
      if (game === g && page === "game") go("decode");
    },
    { once: true },
  );
}
