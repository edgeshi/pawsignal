let aim = null;
function endAim() {
  if (!aim) return;
  aim.menu.remove();
  aim.line.remove();
  aim = null;
}
document.addEventListener("pointerdown", (e) => {
  const tower = e.target.closest(".spot.selected");
  if (!tower || !game.running || game.paused || aim || e.button !== 0) return;
  const bounds = tower.getBoundingClientRect(),
    x = bounds.x + bounds.width / 2,
    y = bounds.y + bounds.height / 2;
  const menu = document.createElement("div"),
    line = document.createElement("div");
  menu.className = "orb-menu";
  line.className = "aim-line";
  document.body.append(menu, line);
  const width = Math.min(360, innerWidth - 12);
  menu.style.width = width + "px";
  menu.innerHTML = orbs
    .map((name, i) => `<span data-ammo="${i}">${orb(i)} ${name}</span>`)
    .join("");
  menu.style.left =
    Math.max(6, Math.min(innerWidth - width - 6, x - width / 2)) + "px";
  menu.style.top =
    (y > menu.offsetHeight + 30
      ? y - menu.offsetHeight - 26
      : Math.min(innerHeight - menu.offsetHeight - 4, y + 26)) + "px";
  line.style.left = x + "px";
  line.style.top = y + "px";
  aim = { x, y, menu, line, tower, id: e.pointerId, ammo: null, locked: false };
  tower.setPointerCapture(e.pointerId);
  e.preventDefault();
});
document.addEventListener("pointermove", (e) => {
  const a = aim;
  if (!a || a.id !== e.pointerId) return;
  const item = document
    .elementFromPoint(e.clientX, e.clientY)
    ?.closest("[data-ammo]");
  if (item && !a.locked) {
    a.menu.querySelector(".active")?.classList.remove("active");
    item.classList.add("active");
    a.ammo = Number(item.dataset.ammo);
    return;
  }
  if (
    a.ammo === null ||
    a.menu.contains(document.elementFromPoint(e.clientX, e.clientY))
  )
    return;
  a.locked = true;
  a.menu.hidden = true;
  const dx = e.clientX - a.x,
    dy = e.clientY - a.y;
  a.line.style.width = Math.hypot(dx, dy) + "px";
  a.line.style.transform = "rotate(" + Math.atan2(dy, dx) + "rad)";
});
document.addEventListener("pointercancel", endAim);
document.addEventListener("lostpointercapture", (e) => {
  if (aim?.id === e.pointerId) endAim();
});
document.addEventListener("pointerup", (e) => {
  const a = aim;
  if (!a || a.id !== e.pointerId) return;
  endAim();
  if (
    !a.locked ||
    !game.running ||
    game.paused ||
    dialog.open ||
    !a.tower.isConnected
  )
    return;
  const dx = e.clientX - a.x,
    dy = e.clientY - a.y,
    len = Math.hypot(dx, dy);
  if (len < 8) return;
  let target = null,
    nearest = Infinity;
  document.querySelectorAll(".zone").forEach((zone, zi) =>
    zone.querySelectorAll(".dog").forEach((dog, di) => {
      const d = game.zones[zi].dogs[di];
      if (d.hit) return;
      const r = dog.getBoundingClientRect(),
        x = r.x + r.width / 2 - a.x,
        y = r.y + r.height / 2 - a.y;
      const along = (x * dx + y * dy) / len,
        across = Math.abs(x * dy - y * dx) / len;
      if (
        along > 0 &&
        along < nearest &&
        across < Math.min(r.width, r.height) * 0.45
      ) {
        target = { zi, d };
        nearest = along;
      }
    }),
  );
  const g = game;
  g.usedOrbs[a.ammo] = (g.usedOrbs[a.ammo] || 0) + 1;
  if (target && target.d.answer === a.ammo) {
    target.d.hit = true;
    const z = g.zones[target.zi];
    if (g.mode === 1) {
      const stat = [3, 4, 5].includes(a.ammo) ? "health" : "happiness";
      g[stat] = Math.min(100, g[stat] + 8);
    } else {
      z.h = Math.min(z.hg, z.h + 25);
      z.m = Math.min(z.mg, z.m + 25);
    }
    g.message = "Matched! " + orbs[a.ammo] + ".";
  } else
    g.message = target
      ? "Look again at the dog’s behavior and context."
      : "Missed. Aim the arrow toward a dog.";
  render();
  const shot = document.createElement("div");
  shot.className = "orb-flight";
  shot.innerHTML = orb(a.ammo);
  shot.style.left = a.x + "px";
  shot.style.top = a.y + "px";
  document.body.append(shot);
  const travel = target ? nearest : Math.hypot(innerWidth, innerHeight);
  shot.animate(
    [
      { transform: "translate(-50%,-50%)" },
      {
        transform: `translate(calc(-50% + ${(dx / len) * travel}px),calc(-50% + ${(dy / len) * travel}px))`,
      },
    ],
    350,
  ).onfinish = () => shot.remove();
});
