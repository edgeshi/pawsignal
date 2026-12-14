function focusModal(kind) {
  const f = focus(),
    names = kind === "orb" ? orbs : cards;
  modal(
    kind === "orb" ? "Key Orbs (Interpretation)" : "Key Cards (Response)",
    `<p>Pick up to four to prioritize for this level.</p>${choices(names, "toggle:" + kind, f[kind])}`,
  );
}
let personalBehavior = -1;
function challenge() {
  const custom = data.custom
    .map((entry, i) =>
      entry.type === 0
        ? btn(
            esc(entry.name),
            "bell:personal:" + i,
            personalBehavior === i ? "selected" : "",
          )
        : "",
    )
    .join("");
  const picker = custom
    ? `<h3>My behavior cards</h3><div class="row">${custom}</div><p>Select a card to pair it with the first meaning you choose.</p>`
    : "";
  modal(
    "Personalized Challenge",
    `<p>Choose up to three meanings to practice.</p>${choices(
      decodeCards.map((c) => c.meaning),
      "challengeorb",
      focusChallenge,
    )}${picker}<p>${btn("Start Challenge", "startchallenge", "primary", focusChallenge.length ? "" : "disabled")}</p>`,
  );
}
function routine() {
  modal(
    "Personalized Routine",
    `<p>Combine scenarios into a daily routine.</p><div class="row">${data.routine.map((s, i) => btn(esc(scenarios[s]) + " ×", "remove:" + i)).join("")}</div><h3>Add a Scenario</h3>${choices(scenarios, "add")}<p>${btn("Play Routine", "startroutine", "primary", data.routine.length ? "" : "disabled")}</p>`,
  );
}
function inspectGuide(i) {
  const g = game;
  if (g.mode === 3) return;
  const meaning = g.guide === 1;
  const bodyHints = [
    "Front end lowers while the rear stays up. Watch what happens next.",
    "A quick tongue flick. Check for food, anticipation, or pressure.",
    "An open mouth and slow breath. Check for tiredness and surrounding activity.",
    "The head or body turns away. Look at what the dog is moving away from.",
  ];
  modal(
    meaning ? orbs[i] : behaviors[i],
    `<p>${meaning ? "Compare the body signal with the environment and what happens next." : bodyHints[i]}</p>${btn("Open Card & Orb Library", "library:" + (meaning ? 1 : 0), "primary")}`,
  );
}
