// config.js — every tunable number of THE VOWEL THIEF in one place.

export const CONFIG = {
  /** Cases (rounds) in one full game. Cases 3, 6 and 9 are Double Heists. */
  totalCases: 10,
  /** Cases that are Double Heists (two words, one shared vowel tray). */
  doubleHeistCases: [3, 6, 9],
  /** Ink (lives) per word: a wrong vowel costs one ink. */
  inkPerWord: 3,
  /** Seconds on the clock for one word. */
  secondsPerWord: 60,
  /** Base points for solving a word, before bonuses. */
  basePoints: 100,
  /** Base points for each word of a Double Heist. */
  basePointsDouble: 150,
  /** Fastest-solve time bonus, shrinking linearly to 0 at the time limit. */
  maxTimeBonus: 50,
  /** Points lost on a wrong vowel. */
  wrongPenalty: 15,
  /** Points a hint costs. One hint per word. */
  hintCost: 25,
  /** Streak multiplier: 1 + 0.25 per solved word in a row, capped here. */
  maxStreakMultiplier: 3,
  /** Word-length bands per case: [min, max] letters. */
  lengthBands: [
    [4, 4], [4, 5], [4, 4], [5, 6], [5, 6],
    [5, 5], [6, 7], [6, 7], [6, 6], [7, 10],
  ],
  /** End-of-game ranks by final score. A perfect run scores ~5,200;
      a good run that restores most words lands around 2,500–3,500. */
  ranks: [
    { min: 3800, title: "MASTER WORD DETECTIVE", blurb: "The thief has met his match. Not a single vowel is safe from you." },
    { min: 2800, title: "SENIOR WORD DETECTIVE", blurb: "Sharp eyes, sharp mind. The thief is getting nervous." },
    { min: 1800, title: "WORD DETECTIVE", blurb: "A solid case file. Keep hunting and the thief will slip." },
    { min: 900, title: "ROOKIE SLEUTH", blurb: "You caught some vowels, but the thief still has tricks up his sleeve." },
    { min: 0, title: "TRAINEE", blurb: "The thief got away this time. Study the clues and try again!" },
  ],
};

/** The thief's taunts, shown after a word is solved. */
export const THIEF_NOTES = [
  "The thief left a note: “You found that one. I have thousands more.”",
  "The thief left a note: “Lucky guess. The next word bites.”",
  "The thief left a note: “Those vowels were mine! …Fine, take them.”",
  "The thief left a note: “You call that detective work? …Okay, it was.”",
  "The thief left a note: “I stole them fair and square! …Mostly.”",
  "The thief left a note: “Enjoy this one. My best heists are still coming.”",
];

/** How the game explains itself on the how-to-play screen. */
export const HOW_TO_PLAY = [
  { k: "THE CRIME", v: "A thief stole every vowel (A E I O U) from ten words. Only the consonants are left." },
  { k: "YOUR JOB", v: "Read the clue, then put the vowels back. Click a vowel button or press A E I O U on your keyboard." },
  { k: "THE CATCH", v: "A wrong vowel costs 1 ink and 15 points — and that vowel is ruled out for that blank. 3 ink per word. No ink left and the word escapes." },
  { k: "DOUBLE HEIST", v: "Cases 3, 6 and 9 steal TWO words at once and give you exactly the vowels they need. Spend them wisely — a vowel used on the wrong word is gone." },
  { k: "HINT", v: "Stuck? Press H (or the Hint button) to reveal one vowel. It costs 25 points, once per word." },
  { k: "SCORING", v: "100 points per word (150 in a Double Heist) + a speed bonus, multiplied by your streak. Solve fast, solve in a row." },
];
