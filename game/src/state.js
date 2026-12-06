// state.js — the pure game logic of THE VOWEL THIEF. No DOM here:
// this file can be driven by the page, by the screenshot scenes, or by
// a test harness, and the rules stay the same everywhere.

import { CONFIG, THIEF_NOTES } from "./config.js";
import { VOWELS, isVowel, wordsInRange } from "./words.js";
import { mulberry32, pickDistinct, intIn } from "./random.js";

/** Phases the screen can be in. */
export const PHASES = ["howto", "playing", "caseDone", "gameOver"];

/** Build a fresh game from a seed. Case order and words are fixed by it. */
export function createGame(seed) {
  const rand = mulberry32(seed);
  const used = new Set();
  const cases = [];
  for (let i = 0; i < CONFIG.totalCases; i++) {
    const caseNo = i + 1;
    const isDouble = CONFIG.doubleHeistCases.includes(caseNo);
    const [min, max] = CONFIG.lengthBands[i];
    const pool = wordsInRange(min, max).filter((e) => !used.has(e.w));
    const count = isDouble ? 2 : 1;
    let picked = pickDistinct(pool, count, rand);
    if (isDouble) {
      // A Double Heist is only interesting when the shared tray holds
      // several different vowels: re-draw a few times for a varied pair.
      for (let attempt = 0; attempt < 8; attempt++) {
        const vowels = new Set(picked.flatMap((e) => [...e.w].filter(isVowel)));
        if (vowels.size >= 3) break;
        const retry = pickDistinct(pool, count, rand);
        if (retry.length === count) picked = retry;
      }
    }
    picked.forEach((e) => used.add(e.w));
    cases.push({ no: caseNo, double: isDouble, words: picked });
  }
  return {
    seed,
    cases,
    caseIndex: 0,
    phase: "howto",
    score: 0,
    streak: 0,
    bestStreak: 0,
    solvedWords: 0,
    lostWords: 0,
    guesses: 0,
    wrongGuesses: 0,
    hintsUsed: 0,
    wordStates: [],
    tray: null,
    selected: { word: 0, blank: 0 },
    message: "",
    lastGain: 0,
    thiefNote: "",
    caseScore: 0,
  };
}

/** One word's live state inside a case. */
function newWordState(entry) {
  const blanks = [...entry.w]
    .map((ch, pos) => ({ pos, letter: ch, filled: "", hinted: false, ruledOut: [] }))
    .filter((b) => isVowel(b.letter));
  return {
    entry,
    blanks,
    ink: CONFIG.inkPerWord,
    hintUsed: false,
    status: "active", // active | solved | lost
    timeLeft: CONFIG.secondsPerWord,
    solvedIn: 0,
  };
}

/** Start the case at `game.caseIndex` (0-based) and reset its words. */
export function startCase(game) {
  const c = game.cases[game.caseIndex];
  game.wordStates = c.words.map(newWordState);
  game.phase = "playing";
  game.message = c.double
    ? "DOUBLE HEIST — two words, one vowel tray. Spend every vowel wisely!"
    : "Restore the stolen vowels!";
  game.lastGain = 0;
  game.caseScore = 0;
  game.thiefNote = "";
  if (c.double) {
    // The tray holds exactly the vowels both words need — no spares.
    const tray = { A: 0, E: 0, I: 0, O: 0, U: 0 };
    for (const ws of game.wordStates) {
      for (const b of ws.blanks) tray[b.letter]++;
    }
    game.tray = tray;
  } else {
    game.tray = null;
  }
  selectFirstEmptyBlank(game);
}

/** Point the selection at the first empty blank of the first active word. */
export function selectFirstEmptyBlank(game) {
  for (let w = 0; w < game.wordStates.length; w++) {
    const ws = game.wordStates[w];
    if (ws.status !== "active") continue;
    const b = ws.blanks.findIndex((x) => !x.filled);
    if (b >= 0) {
      game.selected = { word: w, blank: b };
      return;
    }
  }
}

/** Select a specific blank (clicking a tile). Only active words, empty blanks. */
export function selectBlank(game, word, blank) {
  const ws = game.wordStates[word];
  if (!ws || ws.status !== "active") return false;
  if (ws.blanks[blank] && !ws.blanks[blank].filled) {
    game.selected = { word, blank };
    return true;
  }
  return false;
}

/** Try vowel `v` in the selected blank. Returns what happened. */
export function tryVowel(game, v) {
  if (game.phase !== "playing") return { ok: false, why: "not-playing" };
  v = String(v).toUpperCase();
  if (!VOWELS.includes(v)) return { ok: false, why: "not-a-vowel" };
  const { word, blank } = game.selected;
  const ws = game.wordStates[word];
  if (!ws || ws.status !== "active") return { ok: false, why: "no-word" };
  const slot = ws.blanks[blank];
  if (!slot || slot.filled) return { ok: false, why: "filled" };
  if (slot.ruledOut.includes(v)) return { ok: false, why: "ruled-out" };

  // In a Double Heist the tray must still hold that vowel.
  if (game.tray && game.tray[v] <= 0) {
    game.message = `The tray is out of ${v} — it was spent on the other word!`;
    return { ok: false, why: "tray-empty" };
  }

  game.guesses++;
  if (slot.letter === v) {
    slot.filled = v;
    if (game.tray) game.tray[v]--;
    if (ws.blanks.every((b) => b.filled)) solveWord(game, ws);
    else {
      game.message = `Yes — ${v} belongs there!`;
      selectFirstEmptyBlank(game);
    }
    return { ok: true, correct: true };
  }

  // Wrong vowel: ruled out for this blank, costs ink and points.
  slot.ruledOut.push(v);
  game.wrongGuesses++;
  ws.ink--;
  game.score = Math.max(0, game.score - CONFIG.wrongPenalty);
  if (ws.ink <= 0) {
    loseWord(game, ws);
    return { ok: true, correct: false, lost: true };
  }
  game.message = `No — ${v} does not belong there. It is ruled out for that blank.`;
  return { ok: true, correct: false };
}

/** Reveal one blank of the selected word. Costs points, once per word. */
export function useHint(game) {
  if (game.phase !== "playing") return { ok: false, why: "not-playing" };
  const ws = game.wordStates[game.selected.word];
  if (!ws || ws.status !== "active") return { ok: false, why: "no-word" };
  if (ws.hintUsed) {
    game.message = "You already used this word's hint.";
    return { ok: false, why: "used" };
  }
  const open = ws.blanks.filter((b) => !b.filled);
  if (open.length === 0) return { ok: false, why: "solved" };
  const slot = open[0];
  slot.filled = slot.letter;
  slot.hinted = true;
  ws.hintUsed = true;
  game.hintsUsed++;
  game.score = Math.max(0, game.score - CONFIG.hintCost);
  if (game.tray) game.tray[slot.letter]--;
  game.message = `Hint: a ${slot.letter} goes there. (−${CONFIG.hintCost} points)`;
  if (ws.blanks.every((b) => b.filled)) solveWord(game, ws);
  else selectFirstEmptyBlank(game);
  return { ok: true };
}

/** Score a solved word and check whether the case is over. */
function solveWord(game, ws) {
  ws.status = "solved";
  ws.solvedIn = CONFIG.secondsPerWord - ws.timeLeft;
  const c = game.cases[game.caseIndex];
  const base = c.double ? CONFIG.basePointsDouble : CONFIG.basePoints;
  const timeBonus = Math.round(
    CONFIG.maxTimeBonus * (ws.timeLeft / CONFIG.secondsPerWord),
  );
  game.streak++;
  game.bestStreak = Math.max(game.bestStreak, game.streak);
  const mult = Math.min(
    CONFIG.maxStreakMultiplier,
    1 + 0.25 * (game.streak - 1),
  );
  const gain = Math.round((base + timeBonus) * mult);
  game.score += gain;
  game.lastGain = gain;
  game.caseScore += gain;
  game.solvedWords++;
  game.thiefNote = THIEF_NOTES[intIn(mulberry32(game.seed + game.solvedWords), 0, THIEF_NOTES.length - 1)];
  game.message = `SOLVED! ${ws.entry.w} — +${gain} points${game.streak > 1 ? ` (streak ×${mult.toFixed(2).replace(/\.?0+$/, "")})` : ""}`;
  if (game.wordStates.every((w) => w.status !== "active")) endCase(game);
  else selectFirstEmptyBlank(game);
}

/** A word ran out of ink or time: the thief escapes with it. */
function loseWord(game, ws) {
  ws.status = "lost";
  game.lostWords++;
  game.streak = 0;
  game.message = `Out of ink — the thief escapes with ${ws.entry.w}!`;
  if (game.wordStates.every((w) => w.status !== "active")) endCase(game);
  else selectFirstEmptyBlank(game);
}

/** One second of clock for every active word. */
export function tick(game) {
  if (game.phase !== "playing") return;
  for (const ws of game.wordStates) {
    if (ws.status !== "active") continue;
    ws.timeLeft--;
    if (ws.timeLeft <= 0) {
      ws.timeLeft = 0;
      loseWord(game, ws);
    }
  }
}

/** Wrap a finished case up and move to the next phase. */
function endCase(game) {
  if (game.caseIndex + 1 >= CONFIG.totalCases) {
    game.phase = "gameOver";
  } else {
    game.phase = "caseDone";
  }
}

/** Advance from the case-done screen to the next case. */
export function nextCase(game) {
  if (game.phase !== "caseDone") return false;
  game.caseIndex++;
  startCase(game);
  return true;
}

/** Restart the whole game with the same seed (same words, new run). */
export function restart(game) {
  const fresh = createGame(game.seed);
  Object.assign(game, fresh);
}

/** Rank for a final score. */
export function rankFor(score) {
  for (const r of CONFIG.ranks) if (score >= r.min) return r;
  return CONFIG.ranks[CONFIG.ranks.length - 1];
}

/** Share of guesses that were right, as a whole percent. */
export function accuracy(game) {
  if (game.guesses === 0) return 100;
  return Math.round(
    ((game.guesses - game.wrongGuesses) / game.guesses) * 100,
  );
}
