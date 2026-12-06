// main.js — boots THE VOWEL THIEF: builds the shell, wires the buttons
// and keys, paints the screen for the current phase, and ticks the
// one-second clock while a case is in play.

import { createGame, startCase, nextCase, restart, tick, selectBlank } from "./state.js";
import {
  buildShell, renderTopbar, renderHowTo, renderPlaying,
  renderCaseDone, renderGameOver,
} from "./render.js";
import { bindKeyboard, attemptVowel, undoLast } from "./input.js";
import { useHint } from "./state.js";
import { soundClick, soundSolved, soundLost, soundGameOver, toggleMute } from "./sound.js";
import { applyShot, shotFromUrl, seedFromUrl } from "./shots.js";

const root = document.getElementById("app");
const els = buildShell(root);
const game = createGame(seedFromUrl());
const shot = shotFromUrl();

// Sounds that follow state changes: count solved/lost words and the
// phase, and chime once when one of them moves.
let seenSolved = 0;
let seenLost = 0;
let seenPhase = game.phase;

function redraw() {
  renderTopbar(els, game);
  if (game.phase === "howto") renderHowTo(els, game);
  else if (game.phase === "playing") {
    renderPlaying(
      els, game,
      (w, b) => {
        if (selectBlank(game, w, b)) soundClick();
        redraw();
      },
      (v) => { attemptVowel(game, v); redraw(); },
      () => { const r = useHint(game); if (r.ok) soundClick(); redraw(); },
    );
  } else if (game.phase === "caseDone") renderCaseDone(els, game);
  else renderGameOver(els, game);

  if (game.solvedWords > seenSolved) { soundSolved(); seenSolved = game.solvedWords; }
  if (game.lostWords > seenLost) { soundLost(); seenLost = game.lostWords; }
  if (game.phase === "gameOver" && seenPhase !== "gameOver") soundGameOver();
  seenPhase = game.phase;
}

// The screen's buttons call back into the game through these hooks.
game._onStart = () => { soundClick(); startCase(game); redraw(); };
game._onNext = () => { soundClick(); nextCase(game); redraw(); };
game._onRestart = () => { soundClick(); restart(game); redraw(); };

els.muteBtn.addEventListener("click", () => { toggleMute(); redraw(); });

bindKeyboard(game, redraw);

if (shot) {
  // A screenshot scene: fixed state, no ticking clock, no interaction.
  applyShot(game, shot);
  redraw();
} else {
  redraw();
  // The clock: one tick a second while a case is in play.
  window.setInterval(() => {
    if (game.phase === "playing") {
      tick(game);
      redraw();
    }
  }, 1000);
}

// Undo is exposed for the footer hint and for tests.
window.__vowelThief = { game, undoLast };
