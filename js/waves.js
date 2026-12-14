function clearRun(success) {
  const g = game;
  g.running = false;
  const top = (obj, names) =>
    Object.entries(obj)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(([i]) => names[i]);
  if (g.mode > 1) {
    (data.history[key()] ||= []).unshift({
      date: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
      score: success ? 100 : g.wave * 10,
      orbs: top(g.usedOrbs, orbs),
      cards: top(g.usedCards, cards),
    });
    data.history[key()].splice(20);
  }
  if (success) {
    data.attempts++;
    if (g.mode !== 1 || !focusChallenge.length)
      data.clears[
        g.mode + ":" + (g.mode === 1 ? domain + "-" + level : key())
      ] = true;
  }
  save();
  modal(
    success ? "⭐ Level Clear" : "Time’s Up",
    `<p>${success ? (g.mode === 2 ? "All zone goals met. Your corresponding response level is unlocked." : "Well done! Your progress is saved.") : "Review the guide and try another run."}</p><div class="row">${btn("Back to Level Map", "backgame")}${btn("Retry", "retry")}${success && g.mode === 2 && routineIndex < 0 ? btn("Play Response Level", "nextstage", "primary") : ""}${success && routineIndex >= 0 ? btn("Continue Routine", "nextroutine", "primary") : ""}</div>`,
  );
}
function wave() {
  const g = game;
  if (g.paused) return;
  if (!g.running) {
    if (g.mode !== 3 && !g.zones.some((z) => z.slots.some(Boolean))) return;
    g.running = true;
    g.message =
      g.mode === 3
        ? "Drag response or activity cards to the matching need."
        : "Hold a tower, slide to an orb, aim toward a dog, then release.";
    render();
    return;
  }
  if (g.mode === 3) {
    if (g.zones[0].needs.every((n) => n.count >= 3)) {
      clearRun(true);
      return;
    }
    g.message = "Fulfill each need before advancing. Rewards extend the timer.";
  } else if (g.zones.every((z) => z.dogs.every((d) => d.hit))) {
    if (g.mode === 1 || g.zones.every((z) => z.h >= z.hg && z.m >= z.mg)) {
      clearRun(true);
      return;
    }
    g.wave++;
    g.zones.forEach((z) => z.dogs.forEach((d) => (d.hit = false)));
    g.message =
      "Wave " + g.wave + " · confirm each meaning again as the dogs return.";
  } else g.message = "Match every dog before advancing.";
  render();
}
