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
const bellPools = [
  [0, 2, 7, 1, 6],
  [3, 9, 4, 5, 8],
];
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
const bellFor = (id) => (bellPools[0].includes(id) ? 0 : 1);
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
  return `<span class="d-pose pose${decodeCards[d.id].pose}"></span>`;
}
function dBell(type) {
  return `<span class="d-bell type${type}"></span>`;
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
  dog.thought = dogThoughts[dog.id][count];
  counts[key] = count + 1;
  save();
}
function updateThought(g) {
  const dog = g.dogs[g.target];
  const bubble = app.querySelector(".dog-thought");
  const text = dog?.thought || "";
  if (bubble.textContent !== text) bubble.textContent = text;
  bubble.hidden = !text;
  if (!text) return;
  const x = Math.min(1210, Math.max(180, dog.x));
  bubble.style.left = x + "px";
  bubble.style.top = (dog.y < 190 ? dog.y + 47 : dog.y - 108) + "px";
  bubble.style.setProperty("--tip", dog.x - x + "px");
  bubble.classList.toggle("below", dog.y < 190);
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
      return `<article><div class="archive-dog" role="img" aria-label="${name}" style="background-position:-48px -${[280, 480, 670][row] * 0.61}px"></div>${entries}</article>`;
    })
    .join("");
  return `<div class="d-tabs">${bellNames.map((name, t) => btn(name + "<br>Bell", "bell:guide:" + t, tab === t ? "on" : "")).join("")}</div>
 ${btn("Behavior Models & Meaning Orbs　⤢", "bell:archive", "archive-open")}
 <div class="archive-scroll">${rows}${btn("Sources", "companion:sources")}</div>`;
}
function refreshArchive() {
  const list = app.querySelector(".archive-scroll");
  const offset = list.scrollTop;
  app.querySelector("#d-guide-body").innerHTML = decodeGuide();
  app.querySelector(".archive-scroll").scrollTop = offset;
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
  return `<header class="d-top">${btn("", "backgame", "d-back", 'aria-label="Back to levels"')}<strong class="d-clock">${clock(Math.ceil(g.time))}</strong>
 ${bellNames.map((name, t) => `<div class="d-meter m${t}"><b>${name}</b> <span>${g.values[t]} / ${g.targets[t]}</span><div><i style="width:${Math.min(100, (100 * g.values[t]) / g.targets[t])}%"></i></div></div>`).join("")}
 ${btn(g.paused ? "▶" : "Ⅱ", "bell:pause", "d-pause", 'aria-label="Pause or resume"')}</header>`;
}
function dFooter(g) {
  const type = g.selected;
  return `<div class="d-instruction"><strong>${g.running ? "Choose a dog" : "Select a Meaning Bell"}</strong><br>${g.running ? "Hold · Slide · Release" : "Drag to a + or tap a spot"} ${btn("ⓘ", "bell:help", "d-help", 'aria-label="How to play"')}</div>
 ${bellNames.map((name, t) => btn(dBell(t) + `<strong>${name} Bell</strong><small>${t ? "Nutrition / Physical<br>Environment / Health" : "Behavioral Interactions /<br>Mental State"}</small>`, "bell:select:" + t, "bell-choice " + (type === t ? "picked" : ""), `data-place="${t}"`)).join("")}
 <section class="d-preview"><b>Meaning Orbs Preview</b><br>5 possible meanings per bell<div>${bellPools[type].map((id) => btn(dOrb(id), "bell:info:" + id, "", `aria-label="${decodeCards[id].meaning}" title="${decodeCards[id].meaning}"`)).join("")}</div></section>
 ${btn(g.running ? "How to<br>play" : "Start<br>▶", g.running ? "bell:help" : "bell:start", "d-start", !g.running && (!g.slots.includes(0) || !g.slots.includes(1)) ? "disabled" : "")}`;
}
function renderDecode() {
  const g = game;
  app.innerHTML = `<main class="d-screen"><div class="d-stage">${dHeader(g)}
 <aside class="d-guide">${btn("Guide <span>⌃</span>", "bell:collapse", "d-heading")}<section id="d-guide-body">${decodeGuide()}</section>${btn("📖 Learning Note", "notes", "d-notes")}</aside>
 <section class="d-board">${decodeRoad()}
 ${g.dogs.map((d, i) => btn(dDog(d) + `<small>${esc(d.label || decodeCards[d.id].behavior)}</small>`, "bell:dog:" + i, "d-dog", `data-dog="${i}"`)).join("")}
 <div class="dog-thought" role="status" hidden></div><div class="d-slots"></div><div class="d-message" role="status"></div></section>
 <footer class="d-tray">${dFooter(g)}</footer></div></main>`;
  sizeDecode();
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
  app.querySelector(".d-slots").innerHTML = bellPositions
    .map(([x, y], i) => {
      const type = g.slots[i];
      if (type == null && g.running) return "";
      return btn(
        type == null ? "+" : dBell(type),
        "bell:slot:" + i,
        "d-slot",
        `data-slot="${i}" aria-label="${type == null ? "Place" : bellNames[type]} bell ${i + 1}" style="left:${x}px;top:${y}px"`,
      );
    })
    .join("");
  app.querySelector(".d-tray").innerHTML = dFooter(g);
}
function moveDogs(g, delta) {
  g.dogs.forEach((d, i) => {
    if (d.hit) return;
    d.progress = (d.progress + delta / (65 - 7 * level)) % 1;
    const pt = g.path.getPointAtLength(d.progress * g.length);
    d.x = pt.x;
    d.y = pt.y;
    const node = g.nodes[i];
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
    if (!dialog.open && !g.paused && !g.flying && !g.archive) {
      g.time = Math.max(0, g.time - dt);
      app.querySelector(".d-clock").textContent = clock(Math.ceil(g.time));
      if (!g.time) {
        finishDecode(false);
        return;
      }
      moveDogs(g, g.holding ? 0 : dt);
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
function setBell(slot, type) {
  const g = game;
  if (g.running) return;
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
      app.querySelector("#d-guide-body").innerHTML = decodeGuide();
      break;
    case "collapse":
      app.querySelector("#d-guide-body").hidden =
        !app.querySelector("#d-guide-body").hidden;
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
      modal(
        "Using a Meaning Bell",
        '<img src="assets/bell-tutorial.webp" style="width:100%" alt="Press and hold the bell, slide to an orb and release to fire."><p>Place one of each bell on two + spots. Tap a dog to lock on, then hold a bell and slide to a meaning. Lift to fire. Each match adds 8 points. Reach both goals before time runs out.</p>',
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
      if (g.running || !g.slots.includes(0) || !g.slots.includes(1)) return;
      g.running = true;
      if (g.target != null) encounter(g, g.dogs[g.target]);
      drawSlots();
      tellDecode("Tap a dog, then hold a bell and slide to an orb.");
      runDecode(g);
      break;
    case "dog":
      if (g.paused || g.flying || g.dogs[i].hit) return;
      if (g.holding) return;
      g.target = i;
      encounter(g, g.dogs[i]);
      moveDogs(g, 0);
      tellDecode(
        (g.dogs[i].label || decodeCards[g.dogs[i].id].behavior) +
          (g.running
            ? " · Hold a bell to choose a meaning"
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
  const shuffled = pool.filter((n) => n !== id);
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  const picks = shuffled.slice(0, 3);
  if (pool.includes(id)) picks[Math.floor(Math.random() * 3)] = id;
  return picks;
}
function openFan(a) {
  const g = a.round;
  const [x, y] = bellPositions[a.slot];
  if (g.target == null) {
    let nearest = Infinity;
    g.dogs.forEach((dog, i) => {
      const distance = Math.hypot(dog.x - x, dog.y - y);
      if (!dog.hit && distance < nearest) {
        nearest = distance;
        g.target = i;
      }
    });
  }
  const dog = g.dogs[g.target];
  encounter(g, dog);
  moveDogs(g, 0);
  const angle = Math.atan2(dog.y - y, dog.x - x);
  const distance = Math.hypot(dog.x - x, dog.y - y);
  let fanAngle = distance < 235 ? angle + Math.PI : angle;
  if (y > 400 && Math.sin(fanAngle) > 0.3) fanAngle = -Math.PI / 2;
  const ids = candidateIds(a.type, dog.id);
  a.options = ids.map((id, i) => {
    const theta = fanAngle + (i - 1) * 0.78;
    return {
      id,
      x: x + Math.cos(theta) * 153,
      y: Math.min(520, y + Math.sin(theta) * 153),
    };
  });
  a.layer.innerHTML =
    `<div class="d-aim" style="left:${x}px;top:${y}px;width:${distance}px;transform:rotate(${angle}rad)"></div>
 <div class="open-bell" style="left:${x}px;top:${y}px;transform:translate(-50%,-50%) rotate(${angle + Math.PI / 2}rad)"><span>${a.type ? "✚" : "♥"}</span></div>` +
    a.options
      .map(
        ({ id, x, y }) =>
          `<div class="d-option" data-choice="${id}" style="left:${x}px;top:${y}px">${dOrb(id)}<small>${decodeCards[id].meaning}</small></div>`,
      )
      .join("");
  tellDecode(bellNames[a.type] + " Bell · Slide to a meaning and release");
}
document.addEventListener("pointerdown", (e) => {
  const src = e.target.closest(".d-slot,.bell-choice");
  if (
    !src ||
    e.button !== 0 ||
    bellGesture ||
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
    choice: null,
  };
  src.setPointerCapture(e.pointerId);
  if (placing) {
    layer.innerHTML = '<div class="d-ghost">' + dBell(type) + "</div>";
  } else {
    g.holding = true;
    openFan(bellGesture);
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
  const option = a.options.find((o) => Math.hypot(x - o.x, y - o.y) < 52);
  if (option) a.choice = option.id;
  else if (
    Math.hypot(x - bellPositions[a.slot][0], y - bellPositions[a.slot][1]) < 58
  )
    a.choice = null;
  a.layer.querySelectorAll(".d-option").forEach((node) => {
    node.classList.toggle("chosen", Number(node.dataset.choice) === a.choice);
    node.classList.toggle(
      "dim",
      a.choice != null && Number(node.dataset.choice) !== a.choice,
    );
  });
});
document.addEventListener("pointerup", (e) => {
  const a = bellGesture;
  if (!a || a.pointer !== e.pointerId) return;
  cancelBell();
  if (
    page !== "game" ||
    game !== a.round ||
    game.paused ||
    dialog.open ||
    game.finished
  )
    return;
  if (a.placing) {
    const { x, y } = pointOnBoard(e);
    const slot = bellPositions.findIndex(
      ([sx, sy]) => Math.hypot(sx - x, sy - y) < 80,
    );
    game.selected = a.type;
    if (slot >= 0) setBell(slot, a.type);
    else drawSlots();
  } else if (a.choice != null) fireMeaning(a);
  else tellDecode("Hold the bell and slide onto an orb before lifting.");
});
for (const event of ["pointercancel", "lostpointercapture"])
  document.addEventListener(event, (e) => {
    if (bellGesture?.pointer === e.pointerId) cancelBell();
  });
window.addEventListener("blur", cancelBell);
function fireMeaning(a) {
  const g = a.round,
    i = g.target,
    d = g.dogs[i],
    card = decodeCards[d.id];
  const reason = d.label
    ? "Your card pairs " + d.label + " with " + card.meaning + "."
    : card.why;
  const [x, y] = bellPositions[a.slot];
  const shot = document.createElement("div");
  shot.className = "d-flight";
  shot.style.left = x + "px";
  shot.style.top = y + "px";
  shot.innerHTML = dOrb(a.choice);
  app.querySelector(".d-board").append(shot);
  g.flying = true;
  const dx = d.x - x,
    dy = d.y - y - 25;
  const motion = shot.animate(
    [
      { transform: "translate(0,0)" },
      { transform: `translate(${dx / 2}px,${dy / 2 - 45}px)` },
      { transform: `translate(${dx}px,${dy}px)` },
    ],
    { duration: 380, easing: "ease-out" },
  );
  motion.onfinish = () => {
    shot.remove();
    g.flying = false;
    if (game !== g || page !== "game" || g.finished) return;
    if (a.choice !== d.id) {
      if (d.thought) {
        tellDecode("Try again. Listen to the dog and look at its posture.");
        return;
      }
      tellDecode(
        decodeCards[a.choice].meaning +
          "? " +
          reason +
          " Try the " +
          bellNames[bellFor(d.id)] +
          " Bell.",
      );
      return;
    }
    d.hit = true;
    g.target = null;
    updateThought(g);
    const node = g.nodes[i];
    node.className = "d-dog decoded";
    node.disabled = true;
    node.innerHTML = dOrb(d.id) + `<em>+8 ${a.type ? "✚" : "♥"}</em>`;
    g.values[a.type] += 8;
    app.querySelector(".d-top").outerHTML = dHeader(g);
    tellDecode(card.meaning + " · " + reason);
    if (g.values.every((value, t) => value >= g.targets[t])) finishDecode(true);
  };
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
