let fromHomeCollection = false;
let profileView = "profile";
const companion = (data.companion ||= {
  ratings: {},
  routine: 1,
  edits: {},
  words: ["Play", "Water"],
  love: ["Soft ball", "Good job", "Sit together"],
});
const dogName = () => (data.name === "My Dog" ? "Milo" : data.name);
const meanings = [
  "Wants play",
  "Stretching",
  "Expects food",
  "Unsure",
  "Resting",
  "Waiting",
];
const health = [
  ["Warming up", "After a nap", "Moves freely"],
  ["Needs a pause", "After running", "Stops playing"],
  ["Thirsty", "After a walk", "Drinks water"],
  ["Hungry", "Meal time", "Goes to bowl"],
  ["Cooling down", "Warm room", "Finds cool tile"],
  ["Tired", "Long outing", "Falls asleep"],
];
const responses = [
  "Ready?",
  "Bring it",
  "Praise",
  "Treat",
  "Fetch",
  "Tug",
  "Hello",
  "Give space",
  "Water",
  "Quiet time",
  "Rest stop",
  "Soft praise",
  "All done",
];
const names = [...meanings, ...health.map((row) => row[0]), ...responses];
const examples = [
  [4, 5],
  [3, 3],
  [5, 4],
  [3, 4],
  [4, 5],
  [4, 4],
  ...health.map(() => [0, 0]),
  [4, 5],
  [3, 4],
  [5, 5],
  [4, 4],
  [5, 5],
  [4, 4],
];
const plans = [
  [
    "Greet Milo",
    "Home",
    [
      [0, "Door opens", 6, 7],
      [1, "Milo approaches", 11, 2],
      [3, "Settles down", 9, 12],
    ],
  ],
  [
    "Fetch",
    "Park",
    [
      [0, "Milo bows", 0, 6],
      [2, "Ball in play", 4, 1],
      [10, "Ball returned", 2, 3, 12],
    ],
  ],
  [
    "Rest stop",
    "Car trip",
    [
      [0, "Car parked", 10, 7],
      [2, "At the stop", 8, 9],
      [8, "Back in car", 11, 2],
    ],
  ],
  [
    "Refill water",
    "Kitchen",
    [
      [0, "Bowl is empty", 8, 0],
      [1, "Milo drinks", 7, 9],
      [3, "Walks away", 12, 11],
    ],
  ],
  [
    "Quiet break",
    "Vet clinic",
    [
      [0, "Waiting room", 7, 9],
      [3, "Milo settles", 11, 2],
      [6, "Visit ends", 12, 3],
    ],
  ],
];
function dogRatings() {
  if (dogName() === "Milo") return companion.ratings;
  const profiles = (companion.otherRatings ||= {});
  return (profiles["dog:" + dogName()] ||= {});
}
function score(id, axis) {
  return (
    dogRatings()[id]?.[axis] ??
    (dogName() === "Milo" ? examples[id]?.[axis] : 0) ??
    0
  );
}
function plan(i) {
  return companion.edits[i] || plans[i];
}
function personalize(text) {
  return esc(text.replaceAll("Milo", dogName()));
}
function frame(x, y, w, h) {
  if (profileView === "responses")
    return `left:${100*x/1448}%;top:${100*y/1086}%;width:${100*w/1448}%;height:${100*h/1086}%`;
  const main = profileView === "profile";
  return `left:${(100 * x) / (main ? 1722 : 1721)}%;top:${(100 * y) / (main ? 913 : 914)}%;width:${(100 * w) / (main ? 1722 : 1721)}%;height:${(100 * h) / (main ? 913 : 914)}%`;
}
function tap(x, y, w, h, label, action, content = "", style = "") {
  return btn(
    content,
    action,
    "hot " + style,
    `aria-label="${esc(label)}" title="${esc(label)}" style="${frame(x, y, w, h)}"`,
  );
}
function patch(x, y, w, h, text, cls = "") {
  return `<div class="p-label ${cls}" style="${frame(x, y, w, h)}">${text}</div>`;
}
function renderResponses() {
  let html = tap(24,5,74,68,"Back",fromHomeCollection ? "profileback" : "companion:main")
    + tap(950,5,251,68,"7-Day Streak","streak")
    + tap(1203,5,67,68,"Notifications","notifications")
    + tap(1272,5,66,68,"Settings","settings")
    + tap(1345,3,83,74,"Profile","companion:main");
  if(dogName()!=="Milo"){
    const name=esc(dogName());
    html+=patch(185,42,700,31,"Choose how to respond when "+name+" wants to play.")
      +patch(310,115,570,61,"For "+name+" · Wants play")
      +patch(963,115,403,61,"Real-life ratings with "+name);
  }
  responses.slice(0,6).forEach((name,i)=>{
    const id=12+i, x=[157,591,1025][Math.floor(i/2)], y=i%2?916:547;
    html+=tap(x-24,y-225,315,219,name,"companion:both:"+id);
    ["Frequency","Usefulness"].forEach((label,axis)=>{
      const changed=dogName()!=="Milo"||dogRatings()[id]?.[axis]!=null;
      html+=tap(x,y+axis*46,267,40,name+" "+label,"companion:rate:"+id+":"+axis,
        changed?label+"　"+(score(id,axis)||"–")+"/5":"","rating "+(changed?"filled":""));
    });
  });
  app.innerHTML=`<main class="screen"><div class="scene companion" style="width:min(100vw,133.33333dvh);aspect-ratio:1448/1086;background-image:url('assets/response-collection.webp')">${html}</div></main>`;
}
function renderProfile() {
  if (profileView === "responses") return renderResponses();
  const main = profileView === "profile",
    response = profileView === "responses";
  const width = main ? 1722 : 1721,
    height = main ? 913 : 914;
  const url = main
    ? "assets/profile.webp"
    : response
      ? "assets/responses.webp"
      : "assets/meanings.webp";
  let html =
    tap(28, 7, 88, 82, "Back", main || fromHomeCollection ? "profileback" : "companion:main") +
    tap(1145, 10, 272, 77, "7-Day Streak", "streak") +
    tap(1422, 10, 78, 76, "Notifications", "notifications") +
    tap(1503, 8, 83, 80, "Settings", "settings") +
    tap(
      1594,
      5,
      100,
      86,
      "Profile",
      main ? "companion:options" : "companion:main",
    );
  html += main ? dashboard() : ratingPage(response);
  app.innerHTML = `<main class="screen"><div class="scene companion" style="width:min(100vw,${(100 * width) / height}dvh);aspect-ratio:${width}/${height};background-image:url('${url}')">${html}</div></main>`;
}
function dashboard() {
  let html =
    tap(26, 817, 481, 69, "Specific needs or meaning", "companion:meanings") +
    tap(1213, 815, 489, 73, "More responses to dogs", "companion:responses") +
    tap(28, 163, 476, 130, "Edit dog profile", "companion:options") +
    tap(585, 210, 242, 56, "Upload photo", "capture:0") +
    tap(870, 153, 310, 74, "My Avatar", "companion:avatar") +
    tap(1340, 448, 247, 52, "Edit routine", "companion:edit") +
    tap(1644, 168, 56, 52, "Edit timeline", "companion:edit");
  if (data.photo)
    html += patch(
      59,
      210,
      101,
      89,
      `<img src="${esc(data.photo)}" alt="Dog photo">`,
      "dog-photo",
    );
  if (dogName() !== "Milo") {
    html +=
      patch(616, 167, 211, 44, esc(dogName())) +
      patch(182, 236, 238, 38, esc(dogName()) + " · 3 yr · Mixed");
  }
  ["Signals", "Needs", "Favorites"].forEach(
    (label, i) =>
      (html += tap(
        33,
        293 + 38 * i,
        464,
        38,
        label,
        i === 2 ? "companion:love:0" : "companion:meanings",
      )),
  );
  html += tap(
    35,
    409,
    466,
    143,
    "Edit communication buttons",
    "companion:words",
  );
  if (companion.words.length !== 2 || companion.words.join() !== "Play,Water")
    html += patch(
      42,
      449,
      447,
      94,
      companion.words.map(esc).join(" · ") + "　＋",
    );
  ["Shared play", "Gentle praise", "Quiet time"].forEach((label, i) => {
    const changed =
      companion.love[i] !== ["Soft ball", "Good job", "Sit together"][i];
    html += tap(
      35,
      605 + 68 * i,
      462,
      65,
      label,
      "companion:love:" + i,
      changed ? esc(label + " · " + companion.love[i]) : "",
      changed ? "filled" : "",
    );
  });
  for (let i = 0; i < 3; i++) {
    html +=
      tap(545 + i * 98, 785, 95, 104, outfits[i], "outfit:" + i) +
      tap(
        881 + i * 96,
        785,
        95,
        104,
        ["Hoodie", "T-shirt", "Jacket"][i],
        "companion:wear:" + i,
      );
  }
  if (data.outfit)
    html += patch(546, 735, 292, 50, esc(outfits[data.outfit]) + " ✓");
  if (companion.avatar)
    html += patch(
      881,
      735,
      285,
      50,
      ["Hoodie", "T-shirt", "Jacket"][companion.avatar] + " ✓",
    );
  html +=
    tap(533, 736, 310, 52, "Dog outfits", "companion:clothes") +
    tap(868, 736, 307, 52, "Avatar outfits", "companion:avatar") +
    tap(550, 590, 78, 97, "Rotate dog", "companion:portrait") +
    tap(1080, 590, 88, 97, "Rotate avatar", "companion:avatar");
  const selected = companion.routine;
  scenarios.forEach((label, i) => {
    const overlay =
      selected !== 1 || companion.edits[i] || (i === 0 && dogName() !== "Milo");
    html += tap(
      1215,
      222 + i * 45,
      481,
      44,
      label,
      "companion:plan:" + i,
      overlay ? `<b>${label}</b><span>${personalize(plan(i)[0])}</span>` : "",
      overlay ? "filled routine-row " + (selected === i ? "chosen" : "") : "",
    );
  });
  const [title, place, steps] = plan(selected);
  const custom =
    selected !== 1 || companion.edits[selected] || dogName() !== "Milo";
  if (custom)
    html += patch(
      1206,
      510,
      306,
      55,
      personalize(title) + " · " + steps.at(-1)[0] + " min · " + esc(place),
    );
  html += tap(
    1515,
    512,
    186,
    54,
    "Frequently used cards",
    "companion:responses",
  );
  steps.forEach(([time, context, ...ids], i) => {
    const card = rankCards(ids)[0];
    const y = 609 + i * 59;
    if (custom)
      html += patch(
        1242,
        y,
        310,
        55,
        `<b>${time} min</b>　${personalize(context)}`,
        "phase",
      );
    const changed = custom || card !== [0, 4, 2][i];
    html += tap(
      1552,
      y,
      145,
      56,
      responses[card],
      "companion:phase:" + i,
      changed ? esc(responses[card]) : "",
      changed ? "filled" : "",
    );
  });
  return html;
}
function rankCards(ids) {
  return [...ids].sort(
    (a, b) =>
      score(b + 12, 0) - score(a + 12, 0) ||
      score(b + 12, 1) - score(a + 12, 1),
  );
}
function ratingPage(response) {
  const medical = profileView === "health";
  let html = "";
  if (!response) {
    if (medical)
      html +=
        patch(356, 106, 357, 66, "HAPPINESS BELL") +
        patch(720, 106, 337, 66, "HEALTH BELL", "navy");
    html +=
      tap(355, 104, 360, 70, "Happiness Bell", "companion:meanings") +
      tap(720, 104, 340, 70, "Health Bell", "companion:health") +
      tap(1480, 103, 81, 74, "Create orb card", "capture:1") +
      tap(1567, 102, 84, 75, "Edit profile", "companion:options") +
      tap(702, 850, 293, 63, "Sources", "companion:sources");
  }
  if (dogName() !== "Milo") {
    html += patch(
      225,
      49,
      917,
      37,
      response
        ? "Choose how to respond when " + esc(dogName()) + " wants to play."
        : "Compare what " +
            esc(dogName()) +
            "’s behavior could mean in different situations.",
    );
    html += patch(
      response ? 1140 : 1100,
      response ? 133 : 109,
      response ? 498 : 377,
      response ? 80 : 61,
      "Real-life ratings with " + esc(dogName()),
    );
    if (response)
      html += patch(
        365,
        134,
        731,
        82,
        "For " + esc(dogName()) + " · Wants play",
      );
  }
  for (let i = 0; i < 6; i++) {
    const id = i + (response ? 12 : medical ? 6 : 0),
      row = Math.floor(i / 2),
      col = i % 2;
    const y = (response ? [400, 610, 820] : [409, 601, 791])[row];
    const x = (response ? [427, 1031] : [550, 1107])[col];
    if (medical) {
      const [name, before, after] = health[i];
      html += patch(
        x - 20,
        y - 128,
        534,
        128,
        `<b>${name}</b><span>A　${before}</span><span>C　${after}</span>`,
        "interpretation",
      );
    }
    const labels = ["Frequency", response ? "Usefulness" : "Accuracy"];
    labels.forEach((label, axis) => {
      const value = score(id, axis);
      const changed =
        dogName() !== "Milo" || medical || dogRatings()[id]?.[axis] != null;
      html += tap(
        x + axis * (response ? 282 : 257),
        y,
        response ? 272 : 242,
        response ? 48 : 43,
        names[id] + " " + label,
        "companion:rate:" + id + ":" + axis,
        changed ? label + "　" + (value || "–") + "/5" : "",
        "rating " + (changed ? "filled" : ""),
      );
    });
    html += tap(
      x - 15,
      y - 122,
      response ? 570 : 525,
      119,
      names[id],
      "companion:both:" + id,
    );
  }
  return html;
}
function showRatings(id, axis) {
  const labels = ["Frequency", id < 12 ? "Accuracy" : "Usefulness"];
  const prompt = [
    "How often does this happen?",
    id < 12
      ? "How often does this meaning fit the situation?"
      : "How helpful is this response?",
  ];
  const scales = [
    "Rarely · Almost always",
    id < 12 ? "Poor fit · Very close fit" : "Not helpful · Very helpful",
  ];
  const axes = axis === undefined ? [0, 1] : [axis];
  modal(
    esc(names[id]) + " · " + esc(dogName()),
    axes
      .map((a) => {
        const saved = dogRatings()[id]?.[a] != null;
        return `<h3>${labels[a]}</h3><p>${prompt[a]}</p><div class="row">${[1, 2, 3, 4, 5].map((n) => btn(n, "companion:score:" + id + ":" + (a * 10 + n), score(id, a) === n ? "selected" : "")).join("")}</div><p>1–5 · ${scales[a]}</p><small>${saved ? "Your rating" : score(id, a) ? "Example rating · Choose a number to replace it." : "No rating yet"}</small>`;
      })
      .join("") + btn("Done", "close", "primary"),
  );
}
function editPlan() {
  const [title, place, steps] = plan(companion.routine);
  const field = (label, value, type = "text") =>
    `<label class="field">${label}<input type="${type}" required maxlength="28" min="0" max="1440" value="${esc(String(value))}"></label>`;
  modal(
    "Edit routine · " + scenarios[companion.routine],
    `<form id="plan-editor"><div class="row">${field("Activity", title)}${field("Place", place)}</div>${steps.map(([time, context, ...ids], i) => `<fieldset><legend>Phase ${i + 1}</legend><div class="row">${field("Minute", time, "number")}${field("Context", context)}</div><p>Choose cards for this phase</p>${responses.map((name, n) => `<label class="card-choice"><input type="checkbox" value="${n}" ${ids.includes(n) ? "checked" : ""}>${name}</label>`).join("")}</fieldset>`).join("")}<p role="alert"></p><button class="primary">Save routine</button></form>`,
  );
  const form = dialog.querySelector("form");
  form.onsubmit = (e) => {
    e.preventDefault();
    const rows = [...form.querySelectorAll("fieldset")].map((el) => [
      +el.querySelector("input").value,
      el.querySelector("[type=text]").value.trim(),
      ...[...el.querySelectorAll(":checked")].map((c) => +c.value),
    ]);
    const [name, location] = [
      ...form.querySelectorAll(":scope > .row input"),
    ].map((el) => el.value.trim());
    if (
      !name ||
      !location ||
      rows.some(
        ([t, c, ...ids], i) => !c || !ids.length || (i && t <= rows[i - 1][0]),
      )
    ) {
      form.querySelector("[role=alert]").textContent =
        "Fill in each field, use increasing times and choose at least one card per phase.";
      return;
    }
    companion.edits[companion.routine] = [name, location, rows];
    finishProfileEdit();
  };
}
function finishProfileEdit() {
  save();
  dialog.close();
  renderProfile();
}
function companionAction(action, i, j) {
  const inDecode = page === "game" && !!game.nodes;
  if (inDecode && (action === "health" || action === "meanings")) {
    game.guide = Number(action === "health");
    refreshArchive();
    return;
  }
  if (inDecode && action === "options") {
    modal(
      "Real-life ratings",
      "<p>Choose Frequency or Accuracy under a meaning to rate it for " +
        esc(dogName()) +
        ".</p>",
    );
    return;
  }
  switch (action) {
    case "main":
    case "health":
    case "meanings":
    case "responses":
      if(action==="main") fromHomeCollection=false;
      profileView = action === "main" ? "profile" : action;
      dialog.close();
      renderProfile();
      return;
    case "rate":
      showRatings(i, j);
      return;
    case "both":
      showRatings(i);
      return;
    case "score": {
      const axis = Math.floor(j / 10);
      (dogRatings()[i] ||= {})[axis] = j % 10;
      const both = dialog.querySelectorAll("h3").length === 2;
      save();
      if (inDecode) refreshArchive();
      else renderProfile();
      if (both) showRatings(i);
      else dialog.close();
      return;
    }
    case "plan":
      companion.routine = i;
      break;
    case "edit":
      editPlan();
      return;
    case "phase": {
      const [time, context, ...ids] = plan(companion.routine)[2][i];
      modal(
        time + " min · " + personalize(context),
        `<p>Cards for this phase, ordered by frequency with ${esc(dogName())}. Select a card to rate it.</p>${rankCards(
          ids,
        )
          .map((n) =>
            btn(
              responses[n] + " · " + (score(n + 12, 0) || "–") + "/5",
              "companion:both:" + (n + 12),
            ),
          )
          .join(" ")}<p>${btn("Edit routine", "companion:edit")}</p>`,
      );
      return;
    }
    case "love":
    case "words": {
      const words = action === "words";
      modal(
        words ? "Communication Buttons" : "Personalized Love Language",
        `<label class="field">${words ? "Separate buttons with commas" : "What does " + esc(dogName()) + " enjoy?"}<input id="preference" maxlength="${words ? 60 : 24}" value="${esc(words ? companion.words.join(", ") : companion.love[i])}"></label>${btn("Save", "companion:" + (words ? "savewords" : "savelove:" + i), "primary")}`,
      );
      return;
    }
    case "savewords":
    case "savelove": {
      const input = dialog.querySelector("#preference").value.trim();
      if (!input) return;
      if (action === "savewords") {
        const list = input
          .split(/[,，]/)
          .map((x) => x.trim())
          .filter(Boolean);
        if (!list.length) return;
        companion.words = list;
      } else companion.love[i] = input;
      break;
    }
    case "avatar":
      modal(
        "My Avatar",
        choices(["Hoodie", "T-shirt", "Jacket"], "companion:wear", [
          companion.avatar || 0,
        ]),
      );
      return;
    case "wear":
      companion.avatar = i;
      break;
    case "clothes":
      modal("Change outfit", choices(outfits, "outfit", [data.outfit]));
      return;
    case "portrait": {
      modal(
        esc(dogName()),
        `<div class="portrait"><img alt="Dog" src="${esc(data.photo || art[3])}"><span class="outfit">${["🟠", "🧶", "🧢", "🟡", "🟩", "🎀"][data.outfit]}</span></div><label>Rotate preview <input type="range" min="0" max="360" value="0"></label>`,
      );
      dialog.querySelector("input").oninput = (e) =>
        (dialog.querySelector(".portrait img").style.transform =
          "rotateY(" + e.target.value + "deg)");
      return;
    }
    case "options":
      modal(
        "Profile",
        `<div class="row">${btn("Edit dog name", "rename")}${btn("Upload photo", "capture:0")}${btn("Card & Orb Library", "library:0")}${btn("Refine Profile", "refine")}${btn("Rotate preview", "companion:portrait")}</div>`,
      );
      return;
    case "sources":
      modal(
        "Sources",
        '<p>Read each example as a possible interpretation. A is what happened before the behavior, B is the behavior, and C is what happened next.</p><p><a href="https://doi.org/10.3390/ani10101870" target="_blank" rel="noopener">Mellor et al. (2020) · The Five Domains Model</a></p><p>Scores shown before your first rating are examples for Milo.</p>',
      );
      return;
  }
  finishProfileEdit();
}
let draftPhoto = "",
  draftText = "",
  draftType = 0;
function capture(type) {
  draftPhoto = "";
  draftText = "";
  draftType = type;
  modal(
    type === 1 ? "Create a New Orb Card" : "Capture & Create Cards",
    `<p>Upload a photo or describe what you saw and what happened around it.</p><label class="field">Upload Photo <input id="photo" type="file" accept="image/*"></label><label class="field">Description <textarea id="description" placeholder="Lip lick near a crowded bus stop"></textarea></label>${btn("View Analysis", "analysis", "primary")}`,
  );
  document.querySelector("#photo").addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const url = URL.createObjectURL(file),
      img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas"),
        scale = Math.min(1, 480 / Math.max(img.width, img.height));
      canvas.width = img.width * scale;
      canvas.height = img.height * scale;
      canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
      draftPhoto = canvas.toDataURL("image/jpeg", 0.8);
      URL.revokeObjectURL(url);
    };
    img.onerror = () => URL.revokeObjectURL(url);
    img.src = url;
  });
}
function notes() {
  modal(
    "Learning Notes",
    `<p>Record the behavior, what happened immediately before it, and what happened next.</p><ul>${data.notes.map((x) => "<li>" + esc(x) + "</li>").join("")}</ul><label class="field">New observation<textarea id="note" placeholder="What did your dog do after the walk?"></textarea></label>${btn("Save Note", "savenote", "primary")}`,
  );
}
