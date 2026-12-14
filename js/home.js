const screens = {
  home: [1727, 910, art[0]],
  decode: [1703, 923, art[1]],
  context: [1724, 912, art[2]],
  response: [1723, 913, "assets/response.webp"],
};

function bounds(x, y, w, h) {
  const [width, height] =
    screens[page === "hub" ? (stage === 3 ? "response" : "context") : page];
  return `left:${(100 * x) / width}%;top:${(100 * y) / height}%;width:${(100 * w) / width}%;height:${(100 * h) / height}%`;
}
function hot(x, y, w, h, label, action) {
  return btn(
    "",
    action,
    "hot",
    `aria-label="${label}" title="${label}" style="${bounds(x, y, w, h)}"`,
  );
}
function go(next) {
  page = next;
  render();
}
function focus() {
  return (data.focus[key()] ||= { orb: [1, 2, 0], card: [0, 1, 3] });
}
function history() {
  return data.history[key()] || [];
}
function render() {
  if (page === "game") {
    renderGame();
    return;
  }
  if (page === "profile") {
    renderProfile();
    return;
  }
  const hub = page === "hub";
  const gold = stage === 3;
  const theme = hub ? (gold ? "response" : "context") : page;
  const [width, height, image] = screens[theme];
  const shift = page === "decode" ? -22 : gold && hub ? -7 : 0;
  let html =
    hot(1144 + shift, 16, 250, 72, "7-Day Streak", "streak") +
    hot(1403 + shift, 15, 63, 72, "Notifications", "notifications") +
    hot(1480 + shift, 15, 66, 72, "Settings", "settings") +
    hot(1558 + shift, 10, 85, 85, "Profile", "profile");
  if (page === "home") {
    html += '<span class="profile-label">Profile</span>';
    html +=
      hot(170, 303, 408, 342, "Decode Behaviors", "go:decode") +
      hot(599, 98, 488, 287, "Reinterpret in Context", "hub:2") +
      hot(1090, 300, 310, 344, "Respond to Needs", "hub:3");
    ["Profile", "Card & Orb Library", "Learning Notes", "Progress"].forEach(
      (name, i) => {
        html += hot(
          1408,
          125 + i * 108,
          263,
          100,
          name,
          ["profile", "library:0", "notes", "progress"][i],
        );
      },
    );
    html +=
      hot(89, 719, 342, 175, "Daily Goal", "daily") +
      hot(438, 725, 601, 161, "Park Play: Read & Respond", "recommend") +
      hot(1045, 733, 432, 148, "Recommended Cards / Orbs", "daily") +
      hot(1490, 753, 122, 117, "Play Recommended Level", "recommend");
  } else if (page === "decode") {
    html += hot(32, 9, 84, 86, "Home", "go:home");
    [
      [214, 389, 110],
      [666, 270, 113],
      [1137, 389, 111],
      [172, 703, 117],
      [1150, 716, 123],
    ].forEach(([x, y, step], d) => {
      for (let l = 0; l < 3; l++) {
        const left = x + l * step;
        html += hot(
          left,
          y,
          98,
          70,
          domains[d] + " " + (d + 1) + "-" + (l + 1),
          "decode:" + d + ":" + l,
        );
        if (data.clears["1:" + d + "-" + l]) html += stars(left, y, 98);
      }
    });
    html += hot(595, 790, 458, 92, "Personalized Challenge", "challenge");
  } else {
    html += hot(83, 11, 83, 82, "Home", "go:home") + hubControls(gold);
  }
  app.innerHTML = `<main class="screen"><div class="scene ${theme}" style="width:min(100vw,${(100 * width) / height}dvh);aspect-ratio:${width}/${height};background-image:url('${image}')">${html}</div></main>`;
}
function stars(x, y, w) {
  return `<span class="earned" style="${bounds(x + 5, y + (w === 98 ? 34 : 26), w - 10, 27)}">★★★</span>`;
}
function hubControls(gold) {
  const offset = gold ? -6 : 0;
  let html = "";
  const rows = [
    [325, 290, 87],
    [746, 286, 86],
    [175, 534, 83],
    [832, 551, 83],
    [505, 688, 88],
  ];
  const labels = [
    [293, 114, 235],
    [689, 114, 275],
    [140, 355, 282],
    [805, 363, 269],
    [501, 525, 225],
  ];
  rows.forEach(([x, y, step], s) => {
    const [left, top, w] = labels[s];
    html += hot(left + offset, top, w, 84, scenarios[s], "select:" + s + ":0");
    for (let l = 0; l < 3; l++) {
      const pos = x + step * l + (gold ? -4 : 0);
      html += hot(
        pos,
        y,
        76,
        58,
        scenarios[s] + " " + (l + 1),
        "select:" + s + ":" + l,
      );
      if (data.clears[stage + ":" + key(s, l)]) html += stars(pos, y, 76);
    }
  });
  html += hot(220, 778, 875, 114, "Personalized Routine", "routine");
  const box = (x, y, w, h) => bounds(x + offset, y, w, h);
  if (scenario === 0 && stage === 2)
    html += `<div class="scenario-name" style="${box(1391, 145, 258, 116)}"><b>School Day</b>Context: School Gate, Reading Garden</div>`;
  if (scenario !== 0) {
    const [x, y] = [
      [0, 0],
      [740, 185],
      [143, 430],
      [835, 443],
      [500, 590],
    ][scenario];
    html += `<div class="scenario-art" style="${box(1127, 126, 257, 191)};background-position:-${(100 * (x + offset)) / screens[gold ? "response" : "context"][0]}cqw -${(100 * y) / 1724}cqw"></div>
 <div class="scenario-name" style="${box(1391, 145, 258, 116)}"><b>${scenarios[scenario]}</b>Context: ${stage === 2 ? contextMaps[scenario].names.join(", ") : contexts[scenario]}</div>`;
  }
  html +=
    hot(1143 + offset, 340, 54, 59, "Previous level", "level:-1") +
    hot(1578 + offset, 340, 54, 59, "Next level", "level:1");
  for (const n of [2, 3]) {
    const x = n === 2 ? 1244 : 1414;
    const label = "Level " + n + "-" + (level + 1);
    html += level
      ? btn(
          label,
          "tab:" + n,
          "map-pill " + (stage === n ? "active" : ""),
          `style="${box(x, 345, 118, 46)}"`,
        )
      : hot(x + offset, 345, 118, 46, label, "tab:" + n);
  }
  html +=
    hot(1335 + offset, 434, 136, 53, "Auto Fill", "autofill") +
    hot(1490 + offset, 434, 145, 53, "Custom", "focus:orb");
  const f = focus();
  for (const kind of ["orb", "card"]) {
    const isOrb = kind === "orb",
      x = isOrb ? 1141 : 1380;
    const defaults = isOrb ? [1, 2, 0] : [0, 1, 3];
    if (String(f[kind]) === String(defaults)) {
      html += hot(
        x + offset,
        518,
        239,
        isOrb ? 138 : 62,
        isOrb ? "Key Orbs" : "Key Cards",
        "focus:" + kind,
      );
    } else {
      html += `<div class="map-items" style="${box(x, 518, 239, isOrb ? 138 : 112)}">${f[kind].map((i) => btn(isOrb ? orb(i) : cardIcons[i], "focus:" + kind, "", `title="${isOrb ? orbs[i] : cards[i]}"`)).join("")}${btn("+", "focus:" + kind)}</div>`;
    }
  }
  html += hot(1473 + offset, 692, 164, 59, "All Attempts", "history");
  const best = history()
    .slice()
    .sort((a, b) => b.score - a.score)[0];
  html += btn(
    best
      ? `🏆 Best Run · ${esc(best.date)}<br>${esc([...best.orbs, ...best.cards].join(", "))}`
      : "",
    "history",
    best ? "run-summary" : "hot",
    `aria-label="Best Run" style="${box(1140, 748, 489, 72)}"`,
  );
  if (level === 0)
    html += hot(
      1482 + offset,
      837,
      168,
      53,
      "Play Level " + stage + "-1",
      "play",
    );
  else {
    const blocked = gold && locked();
    if (blocked)
      html += `<span class="unlock-note" style="${box(1135, 846, 341, 40)}">Clear Level 2-${level + 1} to unlock.</span>`;
    html += btn(
      "Play Level " + stage + "-" + (level + 1),
      "play",
      "map-pill active",
      `style="${box(1483, 840, 165, 47)}" ${blocked ? "disabled" : ""}`,
    );
  }
  return html;
}
function modal(title, html) {
  dialog.innerHTML = `<section class="modal"><div class="row spread"><h2>${title}</h2>${btn("✕", "close", "", 'aria-label="Close"')}</div>${html}</section>`;
  if (!dialog.open) dialog.showModal();
}
function choices(items, action, chosen = []) {
  return `<div class="grid">${items.map((v, i) => btn(v, action + ":" + i, chosen.includes(i) ? "selected" : "")).join("")}</div>`;
}
function library(tab) {
  libraryTab = tab;
  const types = [
    "Behavior Card",
    "Meaning Card",
    "Context Card",
    "Communication Card",
    "Reward Card",
    "Activity Card",
    "Happiness Orb",
    "Health Orb",
  ];
  const built = [
    behaviors,
    orbs,
    ["Crowded place", "Toys nearby", "Owner nearby"],
    ["A calming signal", "Good dog!"],
    ["Calm praise", "Small treat"],
    cards.slice(3),
    ["Happiness Orb · +10 Happiness"],
    ["Health Orb · +10 Health"],
  ][tab];
  const entries = [
    ...built.map((name) => ({ name })),
    ...data.custom.filter((c) => c.type === tab),
  ];
  return `<div class="row">${types.map((x, i) => btn(x, "library:" + i, i === tab ? "selected" : "")).join("")}</div><div class="grid" style="margin:12px 0">${entries.map((e, i) => btn(esc(e.name), "cardinfo:" + tab + ":" + i)).join("")}</div><div class="row">${btn("＋ Create a New Behavior Card", "capture:0")}${btn("＋ Create a New Orb Card", "capture:1")}${btn("Capture & Create Cards", "capture:0", "primary")}</div>`;
}
