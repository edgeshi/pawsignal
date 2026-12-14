// Feature 3 shares the context board and its single game clock.
const careDeck = [
  "Ready?",
  "Bring it",
  "Praise",
  "Treat",
  "Fetch",
  "Sniff Walk",
  "Puzzle Toy",
  "Tug",
  "Quiet Space",
  "Water Break",
  "Meal",
  "Ask an Adult",
];
const careActions = [
  [4, 7],
  [5, 6, 7],
  [8],
  [10],
  [8, 9],
  [11],
  [8],
  [5, 7],
  [8],
  [9],
];
const careIcons = ["🏡", "💧", "🥣", "🤝"];
function activityFor(d) {
  return d.model === 0 ? [8] : careActions[d.id];
}
function responseTray(g) {
  const alt = g.care.page;
  const entries = [0, 1, 2, 3, ...(alt ? [8, 9, 10, 11] : [4, 5, 6, 7])];
  return `<div class="care-cards">${entries.map((id, n) => btn(id < 8 ? "" : `<b>${careIcons[id - 8]}</b>${careDeck[id]}`, "bell:care:" + id, "care-card" + (id >= 8 ? " alt" : ""), `data-care="${id}" title="${careDeck[id]}" aria-label="${careDeck[id]}" style="left:${[157, 291, 460, 593, 768, 905, 1042, 1179][n]}px"`)).join("")}
 ${btn("", "bell:care:12", "care-more", 'aria-label="Switch activity cards" title="More activities"')}
 ${btn("CD <output>Ready</output>", "bell:care:13", "care-cd", 'aria-label="Card help and cooldown"')}
 ${btn("", "bell:care:14", "care-next", 'aria-label="Next Wave"')}
 </div><div class="power">Power <meter min="0" max="1" value="0"></meter><output>0%</output></div>`;
}
function refreshCare(g) {
  app.querySelector(".d-tray").innerHTML = responseTray(g);
  paintCare(g);
}
function paintCare(g) {
  let shortest = Infinity;
  for (const node of app.querySelectorAll("[data-care]")) {
    const id = Number(node.dataset.care),
      left = Math.ceil(g.care.cool[id] || 0);
    if (left > 0) shortest = Math.min(shortest, left);
    node.disabled = left > 0;
    node.classList.toggle("in-use", g.care.choice === id);
    node.dataset.left = clock(left);
  }
  app.querySelector(".care-cd output").textContent =
    shortest === Infinity ? "Ready" : clock(shortest);
}
function careActive(g) {
  return (
    page === "game" &&
    g?.care &&
    g.running &&
    !g.paused &&
    !g.archive &&
    !g.question &&
    !g.collection &&
    !g.flying &&
    !g.holding &&
    !g.care.beat &&
    !dialog.open
  );
}
function careAction(g, id) {
  if (!careActive(g)) return;
  if (id === 12) {
    g.care.page ^= 1;
    g.care.choice = null;
    refreshCare(g);
    return;
  }
  if (id === 13) {
    modal(
      "Care for their needs",
      "<p>Each matched orb gets 20 seconds. Drag the activity named under it onto the orb, or tap a card and then the orb. Use ••• for more activities.</p><p>Activities help nearby matching orbs too. While a card cools down, try Ready? or Bring it. Tap twice in 2 seconds, then choose Praise or Treat within 6 seconds to gain 16 seconds once per orb.</p><p>Each fulfilled need earns 5 points. A burst costs 5. Only the activity you use recharges for 30 seconds. Meet all four goals with no pending orbs to win.</p>",
    );
    return;
  }
  if (id === 14) {
    if (g.dogs.some((d) => d.need))
      return tellDecode("Take care of the timed orbs before the next wave.");
    if (!g.dogs.some((d) => d.hit))
      return tellDecode("Match a dog and fulfill its need first.");
    g.dogs.forEach((d, i) => {
      if (d.hit) restoreModel(g, d, i);
    });
    tellDecode("New wave · Match the returning dogs.");
    return;
  }
  if (g.care.cool[id] > 0) return;
  g.care.choice = g.care.choice === id ? null : id;
  paintCare(g);
  tellDecode(
    g.care.choice == null
      ? "Select a card or aim a bell."
      : careDeck[id] + " · Tap a timed orb",
  );
}
function startNeed(g, d, i) {
  const node = g.nodes[i],
    activity = activityFor(d)[0];
  d.need = { seconds: 20, extended: false };
  node.disabled = false;
  node.className = "d-dog live-need" + (d.y < 85 ? " low-clock" : "");
  node.dataset.need = i;
  node.classList.toggle("pup-left", d.x > 1060);
  node.dataset.action = "bell:careTarget:" + i;
  node.style.setProperty("--ring", ballColors[bellFor(d.id)]);
  node.innerHTML = `<time>00:20</time>${dOrb(d.id)}<small>${careDeck[activity]}</small>`;
  node.insertAdjacentHTML("beforeend", '<span class="talk-pup"></span>');
  sayNeed(
    g,
    i,
    g.care.cool[activity] > 0
      ? "My activity is cooling down. Talk to me!"
      : "I’d like " + careDeck[activity] + "! You can talk to me, too.",
  );
  g.care.page = Number(activity >= 8);
  g.care.choice = null;
  refreshCare(g);
  tellDecode("Drag " + careDeck[activity] + " onto the orb before it bursts.");
}
function restoreModel(g, d, i) {
  delete d.need;
  delete d.returnAt;
  d.hit = false;
  const node = g.nodes[i];
  delete node.dataset.need;
  delete node.dataset.zone;
  node.className = "d-dog" + (d.fixed ? " painted" : "");
  node.disabled = false;
  node.dataset.action = "bell:dog:" + i;
  node.innerHTML = (d.fixed ? "" : dDog(d)) + "<small></small>";
}
function tickCare(g, dt) {
  let change = false;
  for (const id of Object.keys(g.care.cool)) {
    const before = g.care.cool[id],
      after = Math.max(0, before - dt);
    if (Math.ceil(before) !== Math.ceil(after)) change = true;
    if (after === 0) delete g.care.cool[id];
    else g.care.cool[id] = after;
  }
  if (change) paintCare(g);
  g.dogs.forEach((d, i) => {
    if (!d.need) return;
    const node = g.nodes[i],
      need = d.need;
    if (need.speech > 0 && (need.speech -= dt) <= 0)
      node.querySelector(".pup-talk")?.remove();
    need.seconds -= dt;
    if (
      need.seconds <= 6 &&
      !(need.speech > 0) &&
      !need.warned &&
      !need.extended
    ) {
      need.warned = true;
      sayNeed(g, i, "I’m running out of time! Talk to me!");
    }
    if (need.seconds <= 0) {
      const k = d.zone * 2 + bellFor(d.id);
      g.values[k] = Math.max(0, g.values[k] - 5);
      const burst = document.createElement("div");
      burst.className = "care-burst";
      burst.style.cssText = `left:${d.x}px;top:${d.y - 30}px`;
      burst.textContent = "✷ −5";
      node.parentElement.append(burst);
      setTimeout(() => burst.remove(), 850);
      restoreModel(g, d, i);
      app.querySelector(".d-top").outerHTML = dHeader(g);
      tellDecode(
        g.map.names[d.zone] + " · " + bellNames[k % 2] + " −5 · Match again.",
      );
      return;
    }
    const seconds = Math.ceil(need.seconds);
    if (seconds !== need.display) {
      need.display = seconds;
      node.querySelector("time").textContent = clock(seconds);
      node.classList.toggle("urgent", seconds <= 5);
      node.style.setProperty("--remaining", Math.min(seconds, 20) * 5 + "%");
    }
  });
}
function useCareCard(g, id, i) {
  const d = g.dogs[i];
  if (!careActive(g) || !d?.need || id == null || g.care.cool[id] > 0) return;
  g.care.choice = null;
  paintCare(g);
  const activities = activityFor(d);
  if (id < 2) {
    if (d.need.extended)
      return sayNeed(
        g,
        i,
        "I’ve waited already. Can we try " + careDeck[activities[0]] + "?",
        true,
      );
    if (id === 1 && !activities.includes(4) && !activities.includes(7))
      return sayNeed(g, i, "I’m not chasing a toy right now. Try Ready?", true);
    return startBeat(g, i);
  }
  if (id < 4)
    return sayNeed(g, i, "Talk to me before offering a reward!", true);
  if (!activities.includes(id))
    return tellDecode(
      "That’s not what I need. Can we try " + careDeck[activities[0]] + "?",
    );
  let count = 0;
  g.dogs.forEach((other, n) => {
    if (
      !other.need ||
      !activityFor(other).includes(id) ||
      !inCareRange(d, other)
    )
      return;
    delete other.need;
    count++;
    const node = g.nodes[n];
    delete node.dataset.need;
    node.disabled = true;
    node.className = "d-dog fulfilled";
    node.replaceChildren();
    const kind = bellFor(other.id),
      meter = other.zone * 2 + kind;
    g.values[meter] = Math.min(100, g.values[meter] + 5);
    const fx = document.createElement("div");
    fx.className = "care-gain";
    fx.style.cssText =
      "left:" + other.x + "px;top:" + other.y + "px;color:" + ballColors[kind];
    fx.textContent = (kind ? "✚" : "♥") + " +5";
    node.parentElement.append(fx);
    setTimeout(() => fx.remove(), 1150);
  });
  showCareRange(g, d, id, true);
  app.querySelector(".d-top").outerHTML = dHeader(g);
  const key = [0, 0, 1, 1, 3, 4, 5, 6, 7, 8, 2, 2][id];
  g.usedCards[key] = (g.usedCards[key] || 0) + 1;
  g.care.cool[id] = 30;
  paintCare(g);
  tellDecode(
    "✓ " + careDeck[id] + " · " + count + " fulfilled · +" + count * 5,
  );
  if (
    !g.dogs.some((d) => d.need) &&
    g.values.every((v, k) => v >= g.targets[k])
  )
    finishDecode(true);
}
function sayNeed(g, i, message, alert = false) {
  const node = g.nodes[i],
    d = g.dogs[i];
  if (!d.need) return;
  const bubble = document.createElement("span");
  node.querySelector(".pup-talk")?.remove();
  bubble.className =
    "pup-talk" + (d.x > 1060 ? " west" : "") + (alert ? " missed" : "");
  bubble.setAttribute("role", alert ? "alert" : "status");
  bubble.textContent = message;
  node.append(bubble);
  d.need.speech = 3;
  if (alert) tellDecode("⚠ No response · Timer keeps ticking");
}
let beatAudio;
function chime(freq) {
  if (!window.AudioContext) return;
  try {
    const ctx = (beatAudio ||= new AudioContext());
    if (ctx.state === "suspended") ctx.resume();
    const tone = ctx.createOscillator(),
      gain = ctx.createGain();
    tone.frequency.value = freq;
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);
    tone.connect(gain).connect(ctx.destination);
    tone.start();
    tone.stop(ctx.currentTime + 0.16);
  } catch {}
}
function startBeat(g, i) {
  const d = g.dogs[i],
    stageNode = app.querySelector(".d-stage"),
    board = stageNode.querySelector(".d-board");
  const layer = document.createElement("div");
  layer.className = "buy-time";
  const panel = document.createElement("section");
  layer.append(panel);
  const x = Math.max(223, Math.min(1167, d.x)),
    y = Math.max(192, Math.min(408, d.y - 24));
  panel.style.cssText = "left:" + x + "px;top:" + y + "px";
  const blocked = [...stageNode.children]
    .filter((n) => n !== board)
    .concat([...board.children])
    .filter((n) => !n.inert);
  blocked.forEach((n) => (n.inert = true));
  board.append(layer);
  stageNode.classList.add("listening");
  const beat = (g.care.beat = { panel, start: performance.now(), hits: 0 });
  const timers = [];
  function later(fn, ms) {
    timers.push(setTimeout(fn, ms));
  }
  function reset() {
    timers.forEach(clearTimeout);
    timers.length = 0;
  }
  const reward = activityFor(d).some((a) => [6, 10, 11].includes(a)) ? 3 : 2;
  function end(message, status, success = false) {
    if (g.care.beat !== beat) return;
    reset();
    layer.remove();
    blocked.forEach((n) => (n.inert = false));
    stageNode.classList.remove("listening");
    g.care.beat = null;
    if (game !== g || page !== "game") return;
    sayNeed(g, i, message, !success);
    tellDecode(status + " · Countdown resumes");
    if (success) chime(980);
  }
  const frozen = clock(Math.ceil(d.need.seconds));
  panel.innerHTML =
    "<header>Ⅱ Game paused　•　" +
    frozen +
    '</header><div class="listen-line"><i></i><strong role="status">I’m listening! Tap twice as the notes reach the ring.</strong></div><div class="beat-controls"></div>';
  const hint = panel.querySelector("strong"),
    controls = panel.querySelector(".beat-controls");
  function pickReward() {
    reset();
    hint.textContent =
      reward === 2
        ? "I love hearing “Good dog!”"
        : "I’d love a little crunchy bite!";
    controls.innerHTML =
      '<b>✓ Perfect! Choose a reward · <output>6</output>s</b><button aria-label="Praise"></button><button aria-label="Treat"></button>';
    const choices = controls.querySelectorAll("button");
    choices.forEach(
      (button, n) =>
        (button.onclick = () => {
          if (n + 2 !== reward)
            return end("I was hoping for something else!", "⚠ Wrong reward");
          d.need.seconds += 16;
          d.need.extended = true;
          g.nodes[i].querySelector("time").textContent = clock(
            Math.ceil(d.need.seconds),
          );
          g.nodes[i].classList.remove("urgent");
          g.usedCards[1] = (g.usedCards[1] || 0) + 1;
          end(
            "I can wait a little longer now! +16s",
            "✓ " + frozen + " → " + clock(Math.ceil(d.need.seconds)),
            true,
          );
        }),
    );
    choices[0].focus({ preventScroll: true });
    for (let s = 1; s < 6; s++)
      later(
        () => (controls.querySelector("output").textContent = 6 - s),
        s * 1000,
      );
    later(() => end("I waited for my reward!", "⚠ No reward"), 6000);
  }
  controls.innerHTML =
    '<b>Tap the beat · 2 seconds · <output>0/2</output></b><button class="beat-track" aria-label="Tap the beat"><i>♫</i><i>♪</i></button>';
  const tap = controls.querySelector("button");
  const miss = () =>
    end("I missed the beat. Let’s try again!", "⚠ Missed beat");
  g.usedCards[0] = (g.usedCards[0] || 0) + 1;
  beat.start = performance.now();
  tap.focus({ preventScroll: true });
  chime(330);
  [650, 1500].forEach((t) => later(() => chime(660), t));
  tap.onclick = () => {
    const elapsed = performance.now() - beat.start;
    if (beat.hits >= 2) return;
    if (Math.abs(elapsed - [650, 1500][beat.hits]) > 300) return miss();
    tap.children[beat.hits++].style.visibility = "hidden";
    controls.querySelector("output").textContent = beat.hits + "/2";
    hint.textContent =
      beat.hits === 1 ? "I hear you! One more tap!" : "I heard both beats!";
    chime(830);
  };
  later(() => (beat.hits === 2 ? pickReward() : miss()), 2000);
}
function inCareRange(d, other) {
  return Math.hypot((other.x - d.x) / 245, (other.y - d.y) / 155) <= 1;
}
function showCareRange(g, d, id, success = false) {
  const ring = document.createElement("div");
  ring.className = "care-range" + (success ? " met" : "");
  ring.style.left = d.x + "px";
  ring.style.top = d.y + "px";
  app.querySelector(".d-board").append(ring);
  if (success) setTimeout(() => ring.remove(), 900);
  else
    g.dogs.forEach((o, i) =>
      g.nodes[i].classList.toggle(
        "in-range",
        !!o.need && activityFor(o).includes(id) && inCareRange(d, o),
      ),
    );
  return ring;
}
function clearCareRange(a) {
  a.ring?.remove();
  a.g.nodes.forEach((node) => node.classList.remove("in-range"));
}
let careDrag = null;
document.addEventListener("pointerdown", (e) => {
  const src = e.target.closest("[data-care]");
  if (!src || src.disabled || e.button !== 0 || careDrag || !careActive(game))
    return;
  src.setPointerCapture(e.pointerId);
  careDrag = {
    src,
    g: game,
    id: Number(src.dataset.care),
    pointer: e.pointerId,
    x: e.clientX,
    y: e.clientY,
  };
});
document.addEventListener("pointermove", (e) => {
  const a = careDrag;
  if (!a || a.pointer !== e.pointerId) return;
  if (!a.ghost && Math.hypot(e.clientX - a.x, e.clientY - a.y) < 6) return;
  if (!a.ghost) {
    a.ghost = document.createElement("div");
    a.ghost.className = "care-ghost";
    a.ghost.textContent = careDeck[a.id];
    document.body.append(a.ghost);
  }
  if (a.id >= 4) {
    const target = document
      .elementFromPoint(e.clientX, e.clientY)
      ?.closest("[data-need]");
    const d = a.g.dogs[target?.dataset.need];
    if (a.target !== d || (d && !d.need)) {
      clearCareRange(a);
      a.target = d;
      if (d?.need && activityFor(d).includes(a.id))
        a.ring = showCareRange(a.g, d, a.id);
    }
  }
  a.ghost.style.left = e.clientX + "px";
  a.ghost.style.top = e.clientY + "px";
});
function stopCareDrag(e) {
  const a = careDrag;
  if (!a || a.pointer !== e.pointerId) return;
  careDrag = null;
  if (!a.ghost) return;
  a.ghost.remove();
  clearCareRange(a);
  const suppress = (ev) => ev.stopPropagation();
  a.src.addEventListener("click", suppress, { once: true });
  setTimeout(() => a.src.removeEventListener("click", suppress), 0);
  if (e.type !== "pointerup" || a.g !== game || !careActive(game)) return;
  const node = document
    .elementFromPoint(e.clientX, e.clientY)
    ?.closest("[data-need]");
  if (node) useCareCard(game, a.id, Number(node.dataset.need));
  else tellDecode("Drop the card on an orb with a countdown.");
}
for (const name of ["pointerup", "pointercancel", "lostpointercapture"])
  document.addEventListener(name, stopCareDrag);
