function applyCard(i) {
  const g = game,
    n = g.zones[0].needs[i],
    c = g.selected;
  if (g.paused || n.count >= 3) return;
  if (c == null) {
    g.message = "Select or drag a card first.";
    render();
    return;
  }
  g.running = true;
  if (c === 0 || c === 1) {
    g.rhythm = { i, start: performance.now() };
    modal(
      "Verbal and Reward Cards: Control Needs",
      `<p>“Good dog!” → tap Treat when the marker reaches the green band.</p><div class="beat"><i></i></div>${btn("🦴 Treat", "rhythm", "orange")}`,
    );
    return;
  }
  const actual = c === 2 ? n.card : c;
  if (actual !== n.card && !(i === 2 && [3, 4, 5].includes(actual))) {
    g.message = "Try " + cards[n.card] + " for this need.";
    render();
    return;
  }
  if (g.cool[actual]) {
    g.message = cards[actual] + " is cooling down.";
    render();
    return;
  }
  n.count++;
  n.time = Math.max(n.time, 8);
  g.cool[actual] = 4;
  g.usedCards[actual] = (g.usedCards[actual] || 0) + 1;
  if (n.count === 3) {
    g.happiness = Math.min(100, g.happiness + 5);
    g.health = Math.min(100, g.health + 10);
  }
  g.message =
    n.count === 3
      ? "Need fulfilled! +5 Happiness · +10 Health"
      : cards[actual] + " · " + n.count + "/3. Repeat after cooldown.";
  render();
}
