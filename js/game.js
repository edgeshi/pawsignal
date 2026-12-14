function start(mode) {
  dialog.close();
  let zones = [];
  if (mode === 1) {
    const ids = focusChallenge.length
      ? focusChallenge.map((o) => Math.max(0, decodeAnswers.indexOf(o)))
      : [
          decodeSets[domain][level],
          decodeSets[domain][(level + 1) % 3],
          decodeSets[domain][(level + 2) % 3],
        ];
    zones = [
      {
        name: domains[domain],
        dogs: ids.map((b, i) => ({
          b,
          answer: focusChallenge[i] ?? decodeAnswers[b],
          hit: false,
        })),
        slots: [null, null, null],
      },
    ];
  } else if (mode === 2) {
    const order = [0, 1, 2],
      f = focus().orb;
    zones = order.map((j, i) => {
      const [name, a, c, o] = scenarioZones[scenario][j];
      return {
        name,
        a,
        c,
        h: [60, 72, 50][i],
        m: [40, 55, 60][i],
        hg: [80, 100, 100][i],
        mg: [70, 80, 90][i],
        dogs: [{ b: 0, answer: o, hit: false }],
        slots: [null, null],
        focus: f,
      };
    });
  } else {
    const f = focus().card;
    zones = [
      {
        name: scenarios[scenario],
        dogs: [{ b: 0, hit: false }],
        slots: [],
        needs: [
          { label: "Social", time: 12, count: 0, card: 6 },
          {
            label: "Enrichment",
            time: 18,
            count: 0,
            card: f.find((n) => [3, 4, 5].includes(n)) ?? 3,
          },
          { label: "Energy", time: 25, count: 0, card: 3 },
        ],
      },
    ];
  }
  game = {
    mode,
    zones,
    time: mode === 3 ? 200 : 150,
    happiness: mode === 3 ? 65 : 60,
    health: mode === 3 ? 58 : 50,
    running: false,
    paused: false,
    wave: 1,
    selected: null,
    guide: 0,
    message:
      mode === 3
        ? "Match a card to a need, then respond or fulfill."
        : "Drag an Orb Tower to a marked spot, or select it and tap a spot.",
    usedOrbs: {},
    usedCards: {},
    cool: {},
    rhythm: null,
  };
  page = "game";
  render();
}
function meter(label, value, max = 100) {
  return `<div class="meter"><small>${label} ${value}/${max}</small><progress max="${max}" value="${value}"></progress></div>`;
}
const clock = (t) =>
  `${Math.floor(t / 60)
    .toString()
    .padStart(2, "0")}:${(t % 60).toString().padStart(2, "0")}`;
const path = `<svg class="path" viewBox="0 0 600 410" preserveAspectRatio="none" aria-hidden="true"><path d="M-30 318 C 125 390 210 244 109 224 S 65 101 222 115 S 451 204 492 139 S 535 235 450 267 S 402 363 635 323" fill="none" stroke="#589c8d" stroke-opacity=".42" stroke-width="62" transform="translate(0 18)"/><path d="M-30 318 C 125 390 210 244 109 224 S 65 101 222 115 S 451 204 492 139 S 535 235 450 267 S 402 363 635 323" fill="none" stroke="#ffedcc" stroke-width="57"/><path d="M-30 318 C 125 390 210 244 109 224 S 65 101 222 115 S 451 204 492 139 S 535 235 450 267 S 402 363 635 323" fill="none" stroke="#83b9ab" stroke-width="2" stroke-dasharray="12 12"/></svg>`;
function renderGame() {
  const g = game,
    m = g.mode;
  const labels =
    m === 3
      ? ["1 Match", "2 Respond", "3 Fulfill"]
      : m === 2
        ? ["Body", "Meaning", "ABC"]
        : ["Body Language", "Meaning"];
  const guide =
    m === 3
      ? labels
          .map((s, i) => btn(s, "guide:" + i, g.guide === i ? "selected" : ""))
          .join("") +
        `<p>${["Match the card to the need icon.", "Pair verbal praise with a timed reward.", "Repeat a preferred activity three times."][g.guide]}</p>`
      : `<div class="row">${labels.map((s, i) => btn(s, "guide:" + i, g.guide === i ? "selected" : "")).join("")}</div>` +
        (g.guide === 2
          ? btn("Compare ABC across zones", "abc")
          : (g.guide === 1 ? orbs.slice(0, 6) : behaviors.slice(0, 4))
              .map((s, i) =>
                btn((g.guide === 1 ? orb(i) + " " : "") + s, "guideinfo:" + i),
              )
              .join("")) +
        btn("Card & Orb Library", "library:" + g.guide) +
        btn("Learning Note", "notes");
  const meters =
    m === 2
      ? g.zones
          .map(
            (z, i) =>
              `<div class="status"><b>${z.name}</b><small id="zoneMeter${i}">♥ ${z.h}/${z.hg}　✚ ${z.m}/${z.mg}</small></div>`,
          )
          .join("")
      : `<div class="status" id="meters">${meter("♥ Happiness", g.happiness)}${meter("✚ Health", g.health)}</div>`;
  const board = g.zones
    .map(
      (
        z,
        zi,
      ) => `<section class="zone" style="background:${m === 2 ? ["#a7d9e9", "#cbe9ad", "#fbd8af"][zi] : "transparent"}"><h3>${z.name}${m === 2 ? `<small>${z.a}</small>` : ""}</h3><img class="scenery" alt="" src="${art[m === 2 ? [6, 5, 7][zi] : m === 3 ? 5 : 4]}">${path}
 ${z.dogs.map((d, di) => `<img alt="${behaviors[d.b]}" class="dog ${d.hit ? "matched" : ["bow", "lick", "yawn", "away"][d.b] || ""}" style="left:${m === 2 ? 5 : 12 + di * 20}%;top:${m === 2 ? 47 : 36 + (di % 2) * 26}%;animation-play-state:${g.running && !g.paused ? "running" : "paused"}" src="${art[3]}"><span class="caption" style="left:${m === 2 ? 5 : 12 + di * 23}%;top:${m === 2 ? 68 : 54 + (di % 2) * 26}%;font-size:12px">${d.hit ? "✓ " + orbs[d.answer] : behaviors[d.b]}</span>`).join("")}
 ${z.slots.map((s, i) => btn(s ? "🔮" : "+", "spot:" + zi + ":" + i, "spot " + (s ? "selected" : ""), `${!s && g.running ? "hidden" : ""} data-drop="spot:${zi}:${i}" style="left:${[38, 73, 54][i]}%;top:${[38, 62, 72][i]}%" aria-label="${s ? "Use orb tower" : "Place tower"} ${i + 1}"`)).join("")}
 ${(z.needs || []).map((n, i) => btn(orb([1, 3, 2][i]) + `<small>${n.label}</small><b id="need${i}">${n.count >= 3 ? "✓ Fulfilled" : clock(n.time) + " · " + n.count + "/3"}</b>`, "need:" + i, "need", `data-drop="need:${i}" style="left:${[37, 69, 55][i]}%;top:${[27, 59, 78][i]}%"`)).join("")}
 </section>`,
    )
    .join("");
  const tray =
    m === 3
      ? cards
          .map((c, i) =>
            btn(
              cardIcons[i] +
                " " +
                c +
                `<small id="cd${i}">${g.cool[i] ? "CD " + clock(g.cool[i]) : tags[i]}</small>`,
              "choose:" + i,
              g.selected === i ? "selected" : i === 1 ? "orange" : "",
              `draggable="true" data-drag="${i}"`,
            ),
          )
          .join("")
      : g.running
        ? "Hold a tower · Slide to an orb · Aim · Release"
        : btn(
            "🔮 Orb Tower",
            "choose:0",
            g.selected === 0 ? "selected" : "",
            'draggable="true" data-drag="0"',
          );
  app.innerHTML = `<main class="game"><header>${btn("←", "backgame", "", 'aria-label="Back"')}<div class="title"><h1>Level ${m}: ${["", "Decode Body Language", "Reinterpret Behaviors", "Care for Their Needs"][m]}</h1><small>${["", "Match body language with well-being meanings.", "Clear all 3 zone goals.", "Match, time, and repeat to meet each need."][m]}</small></div><div class="status" id="clock">◷ ${clock(g.time)}</div>${meters}${btn(g.paused ? "▶" : "Ⅱ", "pause", "", 'aria-label="Pause or resume"')}</header><div class="body"><aside class="guide"><h3>Guide</h3>${guide}${m === 3 ? btn("Profile", "profile") + btn("Learning Note", "notes") : ""}</aside><div class="board">${board}<div class="feedback" role="status">${esc(g.message)}</div></div></div><footer class="tray">${tray}${btn(!g.running && m !== 3 ? "Start ▶" : "Next Wave ▶", "wave", "primary", m !== 3 && !g.running && !g.zones.some((z) => z.slots.some(Boolean)) ? "disabled" : "")}</footer></main>`;
}
