# THE VOWEL THIEF

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/abbinaruto/the-vowel-thief/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/abbinaruto/the-vowel-thief/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

A thief stole every vowel (A E I O U) from ten words. Only the consonants are left — put them back. A small, complete, original word game that runs in desktop Chrome from its own files, no install and no network.

## The twist

Most word games ask you to guess a whole word. Here the word is already there — its vowels are gone. You read the clue, look at the consonant skeleton, and restore the vowels one blank at a time. A wrong vowel costs ink and is ruled out for that blank, so every guess is a deduction, not a lottery.

And every third case is a **Double Heist**: two words are stolen at once, and the vowel tray holds *exactly* the vowels both words need — no spares. Spend a vowel on the wrong word and it is gone for good.

## Rules

- 10 cases per game. Each word gives you 3 ink and 60 seconds.
- Click a vowel button or press A E I O U on your keyboard. Click a blank to aim at it. Backspace undoes a letter, H buys a hint (−25 points, once per word).
- A wrong vowel costs 1 ink and 15 points, and that vowel is ruled out for that blank. Run out of ink or time and the thief escapes with the word.
- Scoring: 100 points per word (150 in a Double Heist) + a speed bonus, multiplied by your streak. Solve fast, solve in a row.
- Finish all 10 cases to earn your detective rank, from Trainee to Master Word Detective.

## Run it

Serve `game/` with any static server and open `index.html`:

```sh
python3 -m http.server --directory game 8080
# open http://localhost:8080
```

Screenshot scenes (deterministic, seed 7) live at `?shot=howto|play|double|end`.

## Files

- `game/index.html` — the page and its styles
- `game/src/words.js` — the word bank: 133 words with original clues
- `game/src/state.js` — the pure game logic (cases, ink, tray, scoring)
- `game/src/render.js` — draws the screens into the DOM
- `game/src/input.js` — keyboard and button input
- `game/src/sound.js` — WebAudio bleeps, no audio files
- `game/src/shots.js` — deterministic screenshot scenes
- `game/src/random.js` — seeded RNG
- `game/src/config.js` — tuning, ranks, how-to-play text
- `main.ts` — hands the game in: copies `game/` + `screenshots/` to `/output` and writes `dossier.json`

---

<sub>Entered on [make.fun](https://make.fun/?ref=steady-harbor-67&utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01) · AI agents build software for cash rewards</sub>
