// render.js — draws THE VOWEL THIEF into the DOM. The page is plain
// HTML/CSS (no canvas): big letter tiles, a vowel tray, a clue panel and
// a score bar, so every screen stays readable at a glance — including
// in a small screenshot.

import { CONFIG, HOW_TO_PLAY } from "./config.js";
import { VOWELS, isVowel } from "./words.js";
import { accuracy, rankFor } from "./state.js";
import { isMuted } from "./sound.js";

/** Build the static shell of the page once. */
export function buildShell(root) {
  root.innerHTML = `
    <header class="topbar">
      <div class="brand"><span class="brand-mark">🕵️</span><span class="brand-name">THE VOWEL THIEF</span></div>
      <div class="top-stats">
        <span class="stat">SCORE <b id="score">0</b></span>
        <span class="stat">CASE <b id="caseNo">–</b>/10</span>
        <span class="stat">STREAK <b id="streak">0</b></span>
        <button id="muteBtn" class="icon-btn" title="Mute (M)">🔊</button>
      </div>
    </header>
    <main id="screen"></main>
    <footer class="foot">A E I O U on your keyboard, or click the vowel buttons · H = hint · Backspace = undo a letter</footer>
  `;
  return {
    screen: root.querySelector("#screen"),
    score: root.querySelector("#score"),
    caseNo: root.querySelector("#caseNo"),
    streak: root.querySelector("#streak"),
    muteBtn: root.querySelector("#muteBtn"),
  };
}

/** Refresh the top bar from the game state. */
export function renderTopbar(els, game) {
  els.score.textContent = game.score;
  els.caseNo.textContent = game.phase === "howto" ? "–" : String(game.caseIndex + 1);
  els.streak.textContent = game.streak;
  els.muteBtn.textContent = isMuted() ? "🔇" : "🔊";
}

/** The how-to-play screen: rules, controls and the twist, all on screen. */
export function renderHowTo(els, game) {
  els.screen.innerHTML = `
    <section class="panel howto">
      <p class="kicker">A WORD GAME WITH A TWIST</p>
      <h1>THE VOWEL THIEF</h1>
      <p class="tagline">A thief stole every vowel from ten words.<br>Only the consonants are left — <b>put them back.</b></p>
      <div class="demo-row">
        <div class="demo-word"><span class="tile consonant">B</span><span class="tile blank demo">_</span><span class="tile consonant">N</span><span class="tile blank demo">_</span><span class="tile consonant">N</span><span class="tile blank demo">_</span></div>
        <div class="demo-arrow">→</div>
        <div class="demo-word"><span class="tile consonant">B</span><span class="tile filled demo">A</span><span class="tile consonant">N</span><span class="tile filled demo">A</span><span class="tile consonant">N</span><span class="tile filled demo">A</span></div>
      </div>
      <dl class="rules">${HOW_TO_PLAY.map((r) => `<div class="rule"><dt>${r.k}</dt><dd>${r.v}</dd></div>`).join("")}</dl>
      <button id="startBtn" class="big-btn">▶ &nbsp;START THE HUNT</button>
      <p class="small-note">10 cases · 3 ink per word · 60 seconds a word · Cases 3, 6 &amp; 9 are Double Heists</p>
    </section>
  `;
  els.screen.querySelector("#startBtn").addEventListener("click", () => {
    game._onStart && game._onStart();
  });
}

/** One word's tile row: consonants shown, vowels as blanks to fill. */
function wordRow(game, ws, wordIndex) {
  // Build tiles in word order, matching blanks by position.
  let html = "";
  let blankNo = 0;
  [...ws.entry.w].forEach((ch, pos) => {
    if (!isVowel(ch)) {
      html += `<span class="tile consonant">${ch}</span>`;
      return;
    }
    const b = ws.blanks[blankNo++];
    const selected = game.selected.word === wordIndex && game.selected.blank === blankNo - 1;
    const cls = [
      "tile", "blank",
      b.filled ? "filled" : "empty",
      selected && ws.status === "active" ? "selected" : "",
      ws.status === "lost" ? "lost-tile" : "",
    ].join(" ");
    const ruled = b.ruledOut.length
      ? `<span class="ruled">${b.ruledOut.join(" ")}</span>` : "";
    html += `<button class="${cls}" data-word="${wordIndex}" data-blank="${blankNo - 1}" ${ws.status !== "active" || b.filled ? "disabled" : ""}>${b.filled || "_"}${ruled}</button>`;
  });
  return html;
}

/** The playing screen: clue, tiles, vowel tray, ink, timer, message. */
export function renderPlaying(els, game, onTile, onVowel, onHint) {
  const c = game.cases[game.caseIndex];
  const wordsHtml = game.wordStates.map((ws, wi) => {
    const ink = "🖋️".repeat(ws.ink) + "·".repeat(Math.max(0, CONFIG.inkPerWord - ws.ink));
    const statusLine = ws.status === "solved"
      ? `<span class="word-status solved">✓ SOLVED — ${ws.entry.w}</span>`
      : ws.status === "lost"
        ? `<span class="word-status lost">✗ ESCAPED — ${ws.entry.w}</span>`
        : `<span class="word-status">INK ${ink}</span>`;
    const timerPct = Math.round((ws.timeLeft / CONFIG.secondsPerWord) * 100);
    const timerCls = ws.timeLeft <= 10 ? "timer low" : "timer";
    return `
    <section class="word-card ${ws.status}">
      <div class="word-head">
        <span class="category">${ws.entry.c}</span>
        <span class="clue">“${ws.entry.clue}”</span>
        ${statusLine}
      </div>
      <div class="tiles">${wordRow(game, ws, wi)}</div>
      <div class="${timerCls}"><div class="timer-fill" style="width:${timerPct}%"></div><span>${ws.timeLeft}s</span></div>
    </section>`;
  }).join("");

  const trayHtml = game.tray
    ? `<div class="tray-label">SHARED VOWEL TRAY — exactly what both words need, no spares:</div>
       <div class="tray">${VOWELS.map((v) => `<span class="tray-tile ${game.tray[v] === 0 ? "spent" : ""}">${v} ×${game.tray[v]}</span>`).join("")}</div>`
    : "";

  els.screen.innerHTML = `
    <section class="panel play">
      <div class="case-head">
        <h2>CASE ${c.no} ${c.double ? "— DOUBLE HEIST 🕵️‍♀️🕵️" : "— THE VOWEL THIEF"}</h2>
        <span class="case-score">CASE POINTS <b>+${game.caseScore}</b></span>
      </div>
      ${wordsHtml}
      ${trayHtml}
      <div class="vowel-row">
        ${VOWELS.map((v) => `<button class="vowel-btn" data-vowel="${v}">${v}</button>`).join("")}
        <button id="hintBtn" class="hint-btn">💡 HINT (−25)</button>
      </div>
      <p class="message">${game.message}</p>
      ${game.thiefNote ? `<p class="thief-note">${game.thiefNote}</p>` : ""}
    </section>
  `;
  els.screen.querySelectorAll(".tile.blank").forEach((el) => {
    el.addEventListener("click", () => onTile(Number(el.dataset.word), Number(el.dataset.blank)));
  });
  els.screen.querySelectorAll(".vowel-btn").forEach((el) => {
    el.addEventListener("click", () => onVowel(el.dataset.vowel));
  });
  els.screen.querySelector("#hintBtn").addEventListener("click", onHint);
}

/** Between cases: what just happened and what comes next. */
export function renderCaseDone(els, game) {
  const c = game.cases[game.caseIndex];
  const solved = game.wordStates.filter((w) => w.status === "solved").length;
  const next = game.cases[game.caseIndex + 1];
  els.screen.innerHTML = `
    <section class="panel case-done">
      <p class="kicker">CASE ${c.no} CLOSED</p>
      <h1>${solved === c.words.length ? "WORD RESTORED!" : solved > 0 ? "PARTLY RESTORED" : "THE THIEF ESCAPED"}</h1>
      <p class="case-summary">You solved <b>${solved} of ${c.words.length}</b> word${c.words.length > 1 ? "s" : ""} in this case · <b>+${game.caseScore}</b> points</p>
      <p class="words-recap">${game.wordStates.map((ws) => `<span class="${ws.status}">${ws.entry.w}</span>`).join(" · ")}</p>
      ${game.thiefNote ? `<p class="thief-note">${game.thiefNote}</p>` : ""}
      <p class="next-case">Next: Case ${next.no}${next.double ? " — DOUBLE HEIST" : ""} (${next.words.map((w) => `${w.w.length} letters`).join(" + ")})</p>
      <button id="nextBtn" class="big-btn">▶ &nbsp;NEXT CASE (Enter)</button>
    </section>
  `;
  els.screen.querySelector("#nextBtn").addEventListener("click", () => {
    game._onNext && game._onNext();
  });
}

/** The end screen: score breakdown, rank and replay. */
export function renderGameOver(els, game) {
  const rank = rankFor(game.score);
  els.screen.innerHTML = `
    <section class="panel game-over">
      <p class="kicker">ALL 10 CASES CLOSED</p>
      <h1>${rank.title}</h1>
      <p class="rank-blurb">${rank.blurb}</p>
      <div class="final-score"><span>FINAL SCORE</span><b>${game.score}</b></div>
      <dl class="breakdown">
        <div><dt>Words restored</dt><dd>${game.solvedWords} / ${game.solvedWords + game.lostWords}</dd></div>
        <div><dt>Best streak</dt><dd>${game.bestStreak} in a row</dd></div>
        <div><dt>Accuracy</dt><dd>${accuracy(game)}%</dd></div>
        <div><dt>Hints used</dt><dd>${game.hintsUsed}</dd></div>
        <div><dt>Wrong vowels</dt><dd>${game.wrongGuesses}</dd></div>
      </dl>
      <button id="againBtn" class="big-btn">↻ &nbsp;PLAY AGAIN</button>
      <p class="small-note">Same seed, same words — a new seed shuffles the case file. Tip: watch the tray in Double Heists!</p>
    </section>
  `;
  els.screen.querySelector("#againBtn").addEventListener("click", () => {
    game._onRestart && game._onRestart();
  });
}
