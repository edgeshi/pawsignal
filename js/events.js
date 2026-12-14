document.addEventListener("dragstart", (e) => {
  const b = e.target.closest("[data-drag]");
  if (b) e.dataTransfer.setData("text/plain", b.dataset.drag);
});
document.addEventListener("dragover", (e) => {
  if (e.target.closest("[data-drop]")) e.preventDefault();
});
document.addEventListener("drop", (e) => {
  const target = e.target.closest("[data-drop]");
  if (!target || page !== "game") return;
  e.preventDefault();
  const text = e.dataTransfer.getData("text/plain");
  if (!/^\d+$/.test(text)) return;
  const n = Number(text);
  if (n >= (game.mode === 3 ? cards.length : 2)) return;
  game.selected = n;
  action(target.dataset.drop);
});
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-action]");
  if (b && !b.disabled) action(b.dataset.action);
});
function action(value) {
  const [a, b, c, d] = value.split(":"),
    n = Number(b),
    j = Number(c);
  if (a === "bell") return decodeAction(b, j, Number(d));
  switch (a) {
    case "close":
      dialog.close();
      break;
    case "go":
      dialog.close();
      go(b);
      break;
    case "hub":
      scenario = 0;
      level = 0;
      stage = n;
      focusChallenge = [];
      go("hub");
      break;
    case "decode":
      domain = n;
      level = j;
      focusChallenge = [];
      if (j === 2 && !data.clears["1:" + n + "-1"]) {
        modal(
          "Level Locked",
          "<p>Clear the second level in this domain to unlock the third.</p>",
        );
        break;
      }
      start(1);
      break;
    case "select":
      scenario = n;
      level = j;
      render();
      break;
    case "level":
      level = (level + n + 3) % 3;
      render();
      break;
    case "tab":
      stage = n;
      render();
      break;
    case "play":
      if (stage === 2 || !locked()) start(stage);
      break;
    case "recommend":
      scenario = 1;
      level = 0;
      stage = 3;
      start(3);
      break;
    case "daily":
      modal(
        "Daily Goal",
        `<p>Complete today’s challenge.</p><h3>Park Play: Read & Respond</h3>${btn("Play Recommended Level", "recommend", "primary")}`,
      );
      break;
    case "streak":
      modal(
        "🔥 7-Day Streak",
        `<p>Keep practicing with today’s Daily Goal.</p>${btn("Daily Goal", "daily", "primary")}`,
      );
      break;
    case "notifications":
      modal("Notifications", "<p>Park Play is ready in your Daily Goal.</p>");
      break;
    case "settings":
      modal(
        "Settings",
        `<p>Game interactions support drag-and-drop or selecting a card or tower and then selecting its target.</p>${btn("Done", "close", "primary")}`,
      );
      break;
    case "progress":
      modal(
        "Progress",
        `<p>${data.attempts} completed runs · ${Object.keys(data.clears).length} distinct levels cleared.</p>`,
      );
      break;
    case "history":
      modal(
        "All Attempts",
        history().length
          ? history()
              .map(
                (r) =>
                  `<details class="box"><summary>${esc(r.date)} · Score ${r.score}</summary><p>Top Orbs: ${esc(r.orbs.join(", ") || "—")}</p><p>Top Cards: ${esc(r.cards.join(", ") || "—")}</p></details>`,
              )
              .join("")
          : "<p>No attempts for this level yet.</p>",
      );
      break;
    case "autofill":
      data.focus[key()] = {
        orb: scenarioZones[scenario].map((z) => z[3]),
        card: [0, 1, [5, 3, 4, 4, 5][scenario]],
      };
      save();
      render();
      break;
    case "focus":
      focusModal(b);
      break;
    case "toggle": {
      const f = focus(),
        v = f[b];
      if (v.includes(j)) f[b] = v.filter((x) => x !== j);
      else if (v.length < 4) v.push(j);
      save();
      render();
      focusModal(b);
      break;
    }
    case "challenge":
      personalBehavior = -1;
      focusChallenge = [];
      challenge();
      break;
    case "challengeorb":
      focusChallenge = focusChallenge.includes(n)
        ? focusChallenge.filter((x) => x !== n)
        : [...focusChallenge, n].slice(-3);
      challenge();
      break;
    case "startchallenge":
      domain = 0;
      level = 0;
      start(1);
      break;
    case "routine":
      routine();
      break;
    case "add":
      if (data.routine.length < 10) data.routine.push(n);
      save();
      routine();
      break;
    case "remove":
      data.routine.splice(n, 1);
      save();
      routine();
      break;
    case "startroutine":
      routineIndex = 0;
      scenario = data.routine[0];
      level = 0;
      start(data.clears["2:" + key()] ? 3 : 2);
      break;
    case "nextroutine":
      if (game.mode === 2) {
        start(3);
        break;
      }
      routineIndex++;
      if (routineIndex >= data.routine.length) {
        routineIndex = -1;
        go("hub");
        modal("Routine Complete", "<p>Your entire routine is complete.</p>");
        break;
      }
      scenario = data.routine[routineIndex];
      start(data.clears["2:" + key()] ? 3 : 2);
      break;
    case "backgame":
      dialog.close();
      routineIndex = -1;
      stage = game.mode === 1 ? 2 : game.mode;
      go(game.mode === 1 ? "decode" : "hub");
      break;
    case "retry":
      start(game.mode);
      break;
    case "nextstage":
      stage = 3;
      start(3);
      break;
    case "pause":
      game.paused = !game.paused;
      render();
      break;
    case "wave":
      wave();
      break;
    case "guide":
      game.guide = n;
      render();
      break;
    case "guideinfo":
      inspectGuide(n);
      break;
    case "choose":
      game.selected = n;
      render();
      break;
    case "spot":
      if (!game.running && !game.paused && game.selected !== null) {
        game.zones[n].slots[j] = { type: 0 };
        game.message = "Tower placed. Add another or press Start.";
        render();
      }
      break;
    case "orbinfo":
      modal("Meaning Orb", `<p>${orb(n)} ${orbs[n]}</p>`);
      break;
    case "abc":
      modal(
        "ABC Reinterpretation",
        `<p>Same behavior, different antecedent and consequence.</p><div class="grid">${game.zones.map((z) => `<div class="box"><h3>${z.name}</h3><p><b>A</b> · ${z.a}</p><p><b>B</b> · Play Bow</p><p><b>C</b> · ${z.c}</p><p>${orb(z.dogs[0].answer)} ${orbs[z.dogs[0].answer]}</p></div>`).join("")}</div>`,
      );
      break;
    case "need":
      applyCard(n);
      break;
    case "rhythm": {
      const elapsed = (performance.now() - game.rhythm.start) % 1550,
        need = game.zones[0].needs[game.rhythm.i],
        perfect = elapsed > 620 && elapsed < 980,
        bonus = perfect ? 16 : 6;
      need.time += bonus;
      game.happiness = Math.min(100, game.happiness + (perfect ? 8 : 3));
      for (const id of [0, 1])
        game.usedCards[id] = (game.usedCards[id] || 0) + 1;
      dialog.close();
      game.message =
        (perfect ? "Perfect!" : "Good try!") +
        " +" +
        bonus +
        " seconds for this need.";
      render();
      break;
    }
    case "notes":
      notes();
      break;
    case "savenote": {
      const input = document.querySelector("#note");
      if (input.value.trim()) {
        data.notes.push(input.value.trim().slice(0, 1200));
        save();
      }
      notes();
      break;
    }
    case "profile":
      if (page !== "profile") profileBack = page;
      profileView = "profile";
      dialog.close();
      go("profile");
      break;
    case "companion":
      companionAction(b, j, Number(d));
      break;
    case "profileback":
      go(profileBack);
      break;
    case "outfit":
      data.outfit = n;
      dialog.close();
      save();
      render();
      break;
    case "rename":
      modal(
        "Edit Dog Profile",
        `<label class="field">Dog Name<input id="dogname" value="${esc(data.name)}" maxlength="36"></label>${btn("Save", "savename", "primary")}`,
      );
      break;
    case "savename":
      data.name = document.querySelector("#dogname").value.trim() || "My Dog";
      save();
      dialog.close();
      render();
      break;
    case "vocab":
      modal(
        "Recommended Button",
        `<p>${["fetch", "quiet space", "soft praise", "outside", "play", "water"][n]}</p>`,
      );
      break;
    case "library":
      modal("Card & Orb Library", library(n));
      break;
    case "cardinfo": {
      const custom = data.custom.filter((x) => x.type === n),
        count = [
          behaviors.length,
          orbs.length,
          3,
          2,
          2,
          cards.length - 3,
          1,
          1,
        ][n],
        entry = custom[j - count];
      modal(
        "Card Details",
        entry
          ? `<h3>${esc(entry.name)}</h3><p>${esc(entry.note)}</p>${entry.photo ? `<img alt="Uploaded observation" src="${entry.photo}" style="max-width:180px;border-radius:18px">` : ""}<p>${btn("Back to Library", "library:" + n)}</p>`
          : `<p>${esc([behaviors, orbs, ["Crowded place", "Toys nearby", "Owner nearby"], ["A calming signal", "Good dog!"], ["Calm praise", "Small treat"], cards.slice(3), ["Happiness Orb"], ["Health Orb"]][n][j])}</p>${btn("Back to Library", "library:" + n)}`,
      );
      break;
    }
    case "capture":
      capture(n);
      break;
    case "analysis": {
      draftText = document
        .querySelector("#description")
        .value.trim()
        .slice(0, 1000);
      if (!draftText && !draftPhoto) {
        document
          .querySelector("#description")
          .setCustomValidity("Add a photo or description first.");
        document.querySelector("#description").reportValidity();
        document.querySelector("#description").setCustomValidity("");
        break;
      }
      const lip = /lip|lick/i.test(draftText),
        play = /bow|play/i.test(draftText);
      draftText ||= "Photo observation";
      modal(
        "View Analysis",
        `<p>Example interpretations from the prototype guide. Observe the context before choosing a meaning.</p><div class="grid"><div class="box"><b>Supported possibilities</b><p>${lip ? "Mild stress or self-soothing" : play ? "Invitation to play" : "Check posture, movement, and distance"}</p></div><div class="box"><b>Alternative meanings</b><p>Anticipation, alertness, or a response to something nearby.</p></div><div class="box"><b>Context clues</b><p>${esc(draftText)}</p></div></div><p>${btn("Create Card", "createcard", "primary")}${draftPhoto && page === "profile" ? btn("Use as Profile Photo", "usephoto") : ""}</p>`,
      );
      break;
    }
    case "createcard":
      modal(
        "New Cards in Library",
        `<label class="field">Card Name<input id="cardname" value="${esc(draftText.slice(0, 56))}" maxlength="56"></label><label class="field">Meaning or observation<textarea id="cardnote">${esc(draftText)}</textarea></label>${btn("Add to Library", "savecard", "primary")}`,
      );
      break;
    case "savecard": {
      const name = document.querySelector("#cardname").value.trim();
      if (!name) return;
      data.custom.push({
        type: draftType,
        name,
        note: document.querySelector("#cardnote").value.slice(0, 1000),
        photo: draftPhoto,
      });
      save();
      modal("Card & Orb Library", library(draftType));
      break;
    }
    case "usephoto":
      data.photo = draftPhoto;
      save();
      dialog.close();
      render();
      break;
    case "refine": {
      const used = Object.values(data.history)
          .flat()
          .flatMap((r) => r.cards),
        observations = data.notes.length,
        conf = Math.min(
          80,
          60 + Math.min(10, used.length * 2) + Math.min(10, observations * 5),
        );
      modal(
        "Refine Profile & Recommendations",
        `<div class="grid"><div class="box"><h3>Gameplay + Notes</h3><p>${used.length} recorded card results · ${observations} real-world notes</p>${btn("Add Observation", "notes")}</div><div class="box"><h3>Profile Updates</h3><p>Fetch preference · example confidence</p>${meter("Before", 60)}${meter("After", conf)}</div><div class="box"><h3>Recommendations</h3><p>Routine · short calm walk</p><p>Shared activity · tug after school</p><p>Communication · calm praise and treat</p><p>Button vocabulary · outside / play / water</p></div></div>`,
      );
      break;
    }
  }
}
render();
