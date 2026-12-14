setInterval(() => {
  if (page !== "game" || !game.running || game.paused || dialog.open) return;
  const g = game;
  if (g.mode === 1) return;
  g.time--;
  const clockEl = document.querySelector("#clock");
  if (clockEl) clockEl.textContent = "◷ " + clock(g.time);
  if (g.time <= 0) {
    clearRun(false);
    return;
  }
  if (g.mode === 3) {
    g.zones[0].needs.forEach((n, i) => {
      if (n.count < 3) {
        n.time = Math.max(0, n.time - 1);
        const el = document.querySelector("#need" + i);
        if (el) el.textContent = clock(n.time) + " · " + n.count + "/3";
        if (n.time === 0 && g.time % 5 === 0)
          g.happiness = Math.max(0, g.happiness - 1);
      }
    });
    Object.keys(g.cool).forEach((i) => {
      g.cool[i] = Math.max(0, g.cool[i] - 1);
      const el = document.querySelector("#cd" + i);
      if (el) el.textContent = g.cool[i] ? "CD " + clock(g.cool[i]) : tags[i];
    });
    const meters = document.querySelector("#meters");
    if (meters)
      meters.innerHTML =
        meter("♥ Happiness", g.happiness) + meter("✚ Health", g.health);
  }
}, 1000);
