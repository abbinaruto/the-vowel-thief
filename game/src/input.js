// input.js — keyboard and button input for THE VOWEL THIEF.
// Keys: A E I O U try a vowel, Backspace undoes the last filled blank
// of the active word, H asks for a hint, Enter advances, M mutes.

import { VOWELS } from "./words.js";
import { tryVowel, useHint, nextCase, selectBlank } from "./state.js";
import { soundCorrect, soundWrong, soundClick, toggleMute } from "./sound.js";

/** Undo the most recently filled blank of the active word. */
export function undoLast(game) {
  if (game.phase !== "playing") return false;
  const ws = game.wordStates[game.selected.word];
  if (!ws || ws.status !== "active") return false;
  for (let i = ws.blanks.length - 1; i >= 0; i--) {
    const b = ws.blanks[i];
    // A hinted letter is never undone; skip it and keep looking.
    if (b.filled && !b.hinted) {
      b.filled = "";
      game.selected = { word: game.selected.word, blank: i };
      game.message = "Undid that vowel.";
      return true;
    }
  }
  return false;
}

/** Handle one vowel attempt and play its sound. Returns the result. */
export function attemptVowel(game, v) {
  const res = tryVowel(game, v);
  if (res.ok && res.correct) soundCorrect();
  else if (res.ok && !res.correct) soundWrong();
  return res;
}

/** Wire the keyboard. `redraw` repaints after every action. */
export function bindKeyboard(game, redraw) {
  window.addEventListener("keydown", (ev) => {
    if (ev.metaKey || ev.ctrlKey || ev.altKey) return;
    const key = ev.key.toUpperCase();
    if (game.phase === "howto" && (key === "ENTER" || key === " ")) {
      ev.preventDefault();
      game._onStart && game._onStart();
      return;
    }
    if (game.phase === "caseDone" && key === "ENTER") {
      ev.preventDefault();
      game._onNext && game._onNext();
      return;
    }
    if (game.phase === "gameOver" && key === "ENTER") {
      ev.preventDefault();
      game._onRestart && game._onRestart();
      return;
    }
    if (game.phase !== "playing") return;
    if (VOWELS.includes(key)) {
      ev.preventDefault();
      attemptVowel(game, key);
      redraw();
    } else if (key === "BACKSPACE") {
      ev.preventDefault();
      if (undoLast(game)) soundClick();
      redraw();
    } else if (key === "H") {
      ev.preventDefault();
      const res = useHint(game);
      if (res.ok) soundClick();
      redraw();
    } else if (key === "M") {
      toggleMute();
      redraw();
    }
  });
}
