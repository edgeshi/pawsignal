function start(mode) {
  dialog.close();
  if (mode === 1) return startDecode();
  startContext(mode);
}
function renderGame() {
  renderDecode();
}
function meter(label, value, max = 100) {
  return `<div class="meter"><small>${label} ${value}/${max}</small><progress max="${max}" value="${value}"></progress></div>`;
}
const clock = (t) =>
  `${Math.floor(t / 60)
    .toString()
    .padStart(2, "0")}:${(t % 60).toString().padStart(2, "0")}`;
