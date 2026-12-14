// Artwork coordinates. Pads, dogs, road splines and collision surfaces share one transform.
const contextMaps = [
  {
    file: "assets/map-school.webp",
    size: [1358, 668],
    names: ["School Gate", "Reading Garden"],
    pads: [
      [102, 205],
      [385, 421],
      [276, 487],
      [678, 239],
      [731, 173],
      [1092, 492],
      [900, 617],
      [1264, 282],
    ],
    dogs: [
      [323, 570, 7],
      [706, 320, 7],
      [907, 490, 1],
    ],
    glows: [
      [294, 319, 102, 51, 0],
      [195, 409, 78, 36, 1],
      [933, 271, 49, 48, 0],
      [1118, 391, 89, 52, 1],
      [1276, 78, 29, 35, 0],
    ],
    paths: [
      "M98 602 L302 602 Q350 602 402 550 L755 263 Q797 209 944 221 Q1070 231 1155 278 Q1235 266 1262 107",
      "M98 602 Q277 518 124 455 C-10 402 15 240 183 231 L415 230 C540 221 571 333 694 345 C829 355 769 569 1060 569 C1272 569 1300 360 1155 278 Q1235 266 1262 107",
    ],
    zone: (x, y) => (x > 635 ? 1 : 0),
  },
  {
    file: "assets/map-play.webp",
    size: [2048, 1013],
    names: ["Bus Zone", "Park / Play"],
    pads: [
      [295, 415],
      [256, 733],
      [364, 825],
      [765, 242],
      [787, 614],
      [1214, 269],
      [1212, 612],
      [1175, 883],
      [1510, 860],
      [1630, 689],
      [1660, 440],
    ],
    dogs: [
      [765, 377, 0],
      [1124, 757, 0],
    ],
    glows: [
      [440, 297, 79, 62, 1],
      [598, 899, 82, 58, 0],
      [1640, 263, 60, 59, 0],
      [1837, 864, 73, 84, 1],
      [1920, 534, 50, 68, 0],
    ],
    paths: [
      "M108 639 L308 633 C560 620 571 394 759 394 L1204 394 C1386 391 1420 604 1585 604 L1881 604",
      "M108 639 L308 633 C490 633 456 810 680 810 Q776 747 895 813 L1262 800 C1438 792 1441 604 1585 604 L1881 604",
    ],
    zone: (x, y) => (x > (y > 630 ? 926 : 1040) ? 1 : 0),
  },
  {
    file: "assets/map-travel.webp",
    size: [1358, 660],
    names: ["Ticket Hall", "Train Platform"],
    pads: [
      [217, 248],
      [317, 420],
      [234, 534],
      [836, 576],
      [860, 283],
      [964, 430],
      [1069, 419],
      [1185, 293],
    ],
    dogs: [
      [1027, 577, 6],
      [148, 450, 7],
      [725, 330, 0],
    ],
    glows: [
      [139, 313, 76, 38, 1],
      [447, 310, 63, 36, 0],
      [483, 594, 61, 38, 0],
      [677, 119, 32, 45, 0],
      [954, 306, 43, 51, 1],
      [1188, 182, 52, 36, 1],
      [78, 91, 33, 42, 0],
    ],
    paths: [
      "M1250 598 Q1094 577 881 621 Q814 641 697 604 L303 611 C-75 568 80 524 182 441 L259 360 Q309 318 377 366 Q456 390 539 349 L838 349 Q946 415 1037 348 Q1095 309 1133 360 L1171 432",
      "M1250 598 L1034 598 L1171 432 L1133 360 Q1095 309 1037 348 Q946 415 838 349 L539 349 Q456 390 377 366 Q309 318 259 360 L182 441 Q113 483 84 518",
    ],
    zone: (x, y) => (y < 325 || (x > 733 && y < 563) ? 1 : 0),
  },
  {
    file: "assets/map-home.webp",
    size: [1358, 672],
    names: ["Kitchen", "Living Room"],
    pads: [
      [67, 411],
      [160, 489],
      [245, 563],
      [391, 433],
      [795, 555],
      [1165, 530],
      [1265, 203],
    ],
    dogs: [
      [144, 346, 0],
      [531, 500, 7],
      [934, 577, 1],
    ],
    glows: [
      [330, 279, 102, 59, 0],
      [507, 230, 48, 31, 1],
      [1123, 182, 56, 32, 1],
      [1119, 450, 47, 26, 0],
      [893, 385, 34, 47, 0],
    ],
    paths: [
      "M83 176 C223 212 -25 380 182 380 L418 380 Q586 380 519 246",
      "M339 555 Q389 516 462 526 L614 526 C707 526 653 609 839 609 L1174 609 Q1273 609 1273 482 L1273 333 Q1273 239 1155 239 L758 235 Q648 235 648 373 L648 480",
      "M338 555 Q410 516 462 526 L620 526 Q651 526 651 480 L651 360 Q651 235 762 235 L957 235 L957 311 L847 311 Q798 311 798 359 L798 446 L994 446 L994 311 L957 311",
    ],
    zone: (x, y) => (x > 625 ? 1 : 0),
  },
  {
    file: "assets/map-vet.webp",
    size: [1348, 664],
    names: ["Waiting Room", "Exam Room"],
    pads: [
      [44, 288],
      [141, 430],
      [418, 402],
      [552, 556],
      [776, 549],
      [888, 555],
      [1210, 299],
      [1244, 423],
    ],
    dogs: [
      [215, 309, 7],
      [352, 521, 7],
      [975, 333, 7],
    ],
    glows: [
      [300, 438, 69, 55, 0],
      [497, 231, 48, 43, 1],
      [815, 253, 36, 42, 0],
      [1071, 248, 84, 44, 1],
      [841, 470, 40, 42, 1],
      [1245, 558, 34, 44, 0],
    ],
    paths: [
      "M62 180 C193 180 11 323 204 323 L435 316 Q519 315 592 373 L757 389 L826 340 L1080 340 Q1120 341 1068 382 L969 452 L1144 454 Q1191 454 1128 496 L965 596 L1225 596",
      "M62 599 Q124 599 202 560 C356 535 526 561 553 411 L592 373 L792 218",
    ],
    zone: (x, y) => (x > 605 ? 1 : 0),
  },
];
// The upper flight of stairs links the platform to the left-hand exit.
contextMaps[2].paths.push(
  "M1250 598 L1034 598 L1171 432 L1133 360 Q1095 309 1037 348 Q946 415 838 349 L867 292 L746 218 L78 123",
);
const historyMeaning = [0, 1, 2, 3, 4, 5, 6, 7, 6, 3];
const careMaps = [
  "assets/gold-school.webp",
  "assets/gold-play.webp",
  "assets/gold-travel.webp",
  "assets/gold-home.webp",
  "assets/gold-vet.webp",
];
function startContext(mode = 2) {
  const map = contextMaps[scenario],
    sx = 1390 / map.size[0],
    sy = 600 / map.size[1];
  const positions = map.pads.map(([x, y]) => [x * sx, y * sy]);
  const dogs = map.dogs.map(([x, y, id]) => ({
    id,
    fixed: true,
    x: x * sx,
    y: y * sy + 30,
    zone: map.zone(x, y),
  }));
  const prefs = focus().orb;
  for (let t = 0; t < 2; t++) {
    const pool = bellPools[t]
      .slice()
      .sort(
        (a, b) =>
          Number(prefs.includes(historyMeaning[b])) -
          Number(prefs.includes(historyMeaning[a])),
      );
    for (let j = 0; j < (t ? 5 : 5 - map.dogs.length); j++) {
      const i = 2 * j + t;
      dogs.push({
        id: pool[(j + level) % 5],
        path:
          scenario === 3 && t === 1
            ? j === 0
              ? 0
              : 1 + (j % 2)
            : (j + t) % map.paths.length,
        progress: (i + 0.38) / 10,
      });
    }
  }
  game = {
    mode,
    care: mode === 3 ? { cool: {}, page: 0, choice: null } : null,
    map,
    positions,
    sx,
    sy,
    dogs,
    slots: positions.map(() => null),
    selected: 0,
    guide: 0,
    target: null,
    values: [60, 50, 60, 50],
    targets: (mode === 3 ? [65,55,65,55] : [68,58,68,58]).map(
      (v, i) =>
        v + (mode === 3 ? 5 : 8) * (level === 2 || (level === 1 && (i === 0 || i === 3)) ? 1 : 0),
    ),
    time: 150 - level * 15,
    running: false,
    paused: false,
    finished: false,
    usedOrbs: {},
    usedCards: {},
    wave: 0,
    objects: map.glows.map(([x, y, w, h, type]) => ({
      x: x * sx,
      y: y * sy,
      rx: w * sx + 11,
      ry: h * sy + 11,
      type,
    })),
  };
  prepareABC(game);
  page = "game";
  renderDecode();
}
function contextBoard(g) {
  return `<img draggable="false" class="map-art" src="${g.care ? careMaps[scenario] : g.map.file}" alt="${g.map.names.join(" and ")}"><svg class="map-routes" preserveAspectRatio="none" viewBox="0 0 1390 600" aria-hidden="true">${g.map.paths.map((d) => `<path d="${d}" fill="none"/>`).join("")}${g.objects.map((o) => `<ellipse cx="${o.x}" cy="${o.y}" rx="${o.rx - 7}" ry="${o.ry - 7}" fill="none" stroke="${ballColors[o.type]}" stroke-width="3" opacity=".68"/>`).join("")}</svg>`;
}
function contextHeader(g) {
  return `<header class="d-top context-head">${btn("←", "backgame", "context-back", 'aria-label="Back to levels"')}<div class="context-title"><b>${g.mode} · ${scenarios[scenario]}</b><small>${g.care ? "Care for Their Needs" : "Reinterpret in Context"} · ${g.mode}-${level + 1}</small></div><strong class="d-clock">${clock(Math.ceil(g.time))}</strong>${g.map.names
    .map(
      (name, z) =>
        `<section><b>${z + 1} · ${name}</b>${bellNames
          .map((n, t) => {
            const i = z * 2 + t;
            return `<div class="zone-bar z${t}"><span>${t ? "✚" : "♥"} ${n}　${g.values[i]} / ${g.targets[i]}</span><div><i style="width:${Math.min(100, (100 * g.values[i]) / g.targets[i])}%"></i></div></div>`;
          })
          .join("")}</section>`,
    )
    .join(
      "",
    )}${btn("❚❚", "bell:pause", "d-pause", 'aria-label="Pause or resume"')}</header>`;
}
function contextMove(g, d, dt) {
  if (d.fixed) return;
  const path = g.paths[d.path];
  d.progress = (d.progress + (dt * (48 + level * 9)) / path.lengthPx) % 1;
  const p = path.getPointAtLength(d.progress * path.lengthPx);
  d.x = p.x * g.sx;
  d.y = p.y * g.sy;
  d.zone = g.map.zone(p.x, p.y);
}
function contextReady(g) {
  return [0, 1].every((t) => g.slots.filter((v) => v === t).length === 2);
}
function placeContext(g, slot, type) {
  if (g.slots[slot] != null) {
    g.selected = g.slots[slot];
    g.slots[slot] = null;
  } else if (g.slots.filter((t) => t === type).length < 2) {
    g.slots[slot] = type;
    if (g.slots.filter((t) => t === type).length === 2) g.selected = 1 - type;
  } else {
    tellDecode("Tap a placed bell to move it.");
    return;
  }
  drawSlots();
  tellDecode(
    contextReady(g)
      ? "Ready · Tap a bell to move it or press Start"
      : "Place two of each bell · Tap a placed bell to move it",
  );
}
// Intersect a ray with the nearest expanded ellipse, then reflect about its surface normal.
function contextRoute(g, x, y, dx, dy, left, type, power) {
  const points = [{ x, y }];
  for (let bounce = 0; bounce < 12 && left > 0.01; bounce++) {
    let step = Math.min(
        left,
        dx ? ((dx > 0 ? 1380 : 10) - x) / dx : Infinity,
        dy ? ((dy > 0 ? 590 : 10) - y) / dy : Infinity,
      ),
      hit = null;
    for (const o of g.objects) {
      const u = (x - o.x) / o.rx,
        v = (y - o.y) / o.ry,
        a = dx / o.rx,
        b = dy / o.ry;
      const A = a * a + b * b,
        B = u * a + v * b,
        D = B * B - A * (u * u + v * v - 1);
      if (D < 0) continue;
      const dist = (-B - Math.sqrt(D)) / A;
      if (dist > 0.001 && dist < step) {
        step = dist;
        hit = o;
      }
    }
    if (step <= 0) break;
    x += step * dx;
    y += step * dy;
    left -= step;
    points.push({ x, y });
    if (!hit || hit.type !== type) break;
    const nx = (x - hit.x) / hit.rx ** 2,
      ny = (y - hit.y) / hit.ry ** 2;
    const k = (2 * (dx * nx + dy * ny)) / (nx * nx + ny * ny);
    dx -= k * nx;
    dy -= k * ny;
  }
  return points.length > 1 ? { points, power } : null;
}
// Spread initial models along their own paths, including at shared junctions.
function spaceContextDogs(g) {
  const occupied = g.positions.map(([x, y]) => [x, y + 20, 0.6]);
  for (const d of g.dogs) {
    if (!d.fixed) {
      let best = -1,
        start = d.progress;
      for (let n = 0; n < 48; n++) {
        d.progress = n / 48;
        contextMove(g, d, 0);
        const room = Math.min(
          d.x,
          1390 - d.x,
          ...occupied.map(
            ([x, y, f]) => Math.hypot((d.x - x) * 0.75, d.y - y) / f,
          ),
        );
        if (room > best) {
          start = d.progress;
          best = room;
        }
      }
      d.progress = start;
      contextMove(g, d, 0);
    }
    occupied.push([d.x, d.y, 1]);
  }
}

// A pair is shared across levels. Profile IDs reuse its artwork and real-life ratings.
const abcPairs = [
  [
    [
      "Wants play",
      "Ball appears",
      "Fetch begins",
      "I bounce when you pick up that round toy.",
      0,
    ],
    [
      "Stretching",
      "Wakes up",
      "Walks away",
      "I reach my paws out after a long nap.",
      1,
    ],
  ],
  [
    [
      "Wants a greeting",
      "You arrive",
      "You say hello",
      "I bump your hand when you come in.",
    ],
    [
      "Asks for more",
      "Petting stops",
      "You offer your hand",
      "I nudge your hand just as you pull it away.",
    ],
  ],
  [
    [
      "Expects food",
      "Bowl appears",
      "Approaches bowl",
      "I smell something delicious in my bowl.",
      2,
    ],
    [
      "Unsure",
      "Loud crowd",
      "Backs away",
      "I take a little step back when voices get loud.",
      3,
    ],
  ],
  [
    [
      "Waiting for food",
      "Bowl is set down",
      "Checks the bowl",
      "I follow the smell of my bowl.",
    ],
    [
      "Ready to eat",
      "Meal is served",
      "Starts eating",
      "I hear kibble tumble into my dish.",
    ],
  ],
  [
    [
      "Needs shade",
      "Sun gets bright",
      "Moves under cover",
      "I follow the shadow across the ground.",
    ],
    [
      "Cooling down",
      "Warm room",
      "Finds cool tile",
      "I like how this floor feels on my belly.",
    ],
  ],
  [
    [
      "Sore paw",
      "Rough ground",
      "Avoids stepping",
      "I keep one foot off those pebbles.",
    ],
    [
      "Tender paw",
      "After a walk",
      "Walks gingerly",
      "I put my paw down very slowly.",
    ],
  ],
  [
    [
      "Needs distance",
      "Someone leans in",
      "Steps away",
      "I turn my nose away as you lean closer.",
    ],
    [
      "Needs a pause",
      "Petting continues",
      "Moves aside",
      "I look away when the pats keep coming.",
    ],
  ],
  [
    [
      "Says hello",
      "A friend arrives",
      "Sniffs gently",
      "I wiggle as I walk up to my friend.",
    ],
    [
      "Wants company",
      "You sit down",
      "Settles beside you",
      "I follow you to the bench.",
    ],
  ],
  [
    [
      "Ready for a nap",
      "Long outing",
      "Falls asleep",
      "I can barely keep my eyes open.",
    ],
    [
      "Needs a break",
      "Activity ends",
      "Lies down",
      "I let out a big yawn after our game.",
    ],
  ],
  [
    [
      "Thirsty",
      "After a walk",
      "Drinks water",
      "My tongue feels dry after our walk.",
    ],
    [
      "Cooling off",
      "After running",
      "Takes several sips",
      "I stop by my bowl after a fast run.",
    ],
  ],
];
// A waking bow and a food-related lip lick use the existing Health answer slots.
function prepareABC(g) {
  for (const d of g.dogs) {
    if (d.fixed) continue;
    if (d.id === 8 && level === 1) {
      Object.assign(d, {
        model: 0,
        label: "Bow",
        cue: "Just woke up",
        answer: "Stretching",
        customKey: "abc-waking-bow",
        hints: [
          "I just opened my eyes after a nap.",
          "I reach forward, then stroll away.",
        ],
      });
    }
    if (d.id === 3 && level === 2) {
      Object.assign(d, {
        model: 2,
        label: "Lip Lick",
        cue: "Bowl appears",
        answer: "Expects food",
        customKey: "abc-meal-lick",
        hints: [
          "I hear a dish clink beside me.",
          "I can smell what’s in that bowl.",
        ],
      });
    }
  }
}
function openABC(g, d, won) {
  const model = d.model ?? d.id;
  const active =
    model === 0
      ? Number(d.id === 8)
      : model === 2
        ? Number(d.id === 2)
        : d.zone;
  const book = (data.abcBook ||= {});
  const key = JSON.stringify([dogName(), model]);
  const known = (book[key] ||= {});
  const fresh = !known[active];
  known[active] = g.map.names[d.zone];
  save();
  const panel = document.createElement("section");
  panel.className = "abc-panel";
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-modal", "true");
  panel.setAttribute("aria-label", "Behavior Models & Meaning Orbs");
  const stageEl = app.querySelector(".d-stage");
  for (const child of stageEl.children) child.inert = true;
  stageEl.append(panel);
  g.collection = { panel, won };
  const row = model === 0 ? 0 : model === 2 ? 1 : -1;
  const portrait =
    row < 0
      ? dDog(d)
      : `<div class="archive-dog" style="background-position:-48px -${[280, 480][row] * 0.61}px"></div>`;
  const cards = abcPairs[model]
    .map(([title, before, after, hint, profile], i) => {
      const head = `<h3>Meaning Orb ${i + 1}</h3>`;
      if (!known[i])
        return `<div>${head}<article class="abc-lock"><i>?</i><div><b>Unknown</b><p>“${hint}”</p></div></article></div>`;
      const art =
        profile != null
          ? `<span class="abc-sprite" style="background-position:-${profile % 2 ? 1116 : 550}px -${profile < 2 ? 288 : 482}px"></span>`
          : dOrb(model);
      const rating = profile ?? 100 + model * 2 + i;
      return `<div>${head}<article class="${i === active ? "abc-current" : ""}"><div class="abc-info">${art}<div><b>${title}</b><p><em>A</em> ${before}</p><p><em>C</em> ${after}</p></div></div>
 <div class="abc-ratings">${["Frequency", "Accuracy"].map((label, axis) => `<label>${label} <select aria-label="${title} ${label}" data-rating="${rating}" data-axis="${axis}"><option value="">–/5</option>${[1, 2, 3, 4, 5].map((n) => `<option value="${n}" ${score(rating, axis) === n ? "selected" : ""}>${n}/5</option>`).join("")}</select></label>`).join("")}</div></article></div>`;
    })
    .join("");
  panel.innerHTML = `<div class="abc-sheet"><div class="abc-banner"><strong>${fresh ? "New context unlocked" : "Context revisited"} · ${g.map.names[d.zone]}</strong><span>${Object.keys(known).length}/2 collected</span></div><div class="abc-grid"><div><h3>Behavior Models<small>B · Behavior</small></h3><article class="abc-model">${portrait}${row < 0 ? `<b>${decodeCards[model].behavior}</b>` : ""}</article></div>${cards}</div><div class="abc-base"><span>A · What happened before　　 C · What happened next</span>${btn(won ? "See results ›" : "Continue ›", "bell:continueABC")}</div></div>`;
  panel.onchange = (e) => {
    const { rating, axis } = e.target.dataset;
    if (!rating) return;
    const values = (dogRatings()[rating] ||= {});
    values[axis] = Number(e.target.value);
    save();
    if (Number(rating) < 12) refreshArchive();
  };
  panel.querySelector("button").focus({ preventScroll: true });
}
function closeABC(g) {
  if (!g.collection) return;
  const { panel, won } = g.collection;
  panel.remove();
  g.collection = null;
  for (const child of app.querySelector(".d-stage").children)
    child.inert = false;
  if (won) finishDecode(true);
}
