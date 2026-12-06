// sound.js — tiny WebAudio bleeps, no audio files. Everything is an
// oscillator, so the game ships no sound assets at all.

let ctx = null;
let muted = false;

/** True when sound is off. */
export function isMuted() {
  return muted;
}

/** Flip the mute switch. Returns the new state. */
export function toggleMute() {
  muted = !muted;
  return muted;
}

function audio() {
  if (muted) return null;
  try {
    if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === "suspended") void ctx.resume();
    return ctx;
  } catch {
    return null;
  }
}

/** Play one short tone: frequency in Hz, length in seconds. */
function blip(freq, seconds, type = "sine", when = 0, gain = 0.08) {
  const ac = audio();
  if (!ac) return;
  const t0 = ac.currentTime + when;
  const osc = ac.createOscillator();
  const g = ac.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  g.gain.setValueAtTime(gain, t0);
  g.gain.exponentialRampToValueAtTime(0.001, t0 + seconds);
  osc.connect(g).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + seconds + 0.02);
}

/** A correct vowel: a bright rising pair. */
export function soundCorrect() {
  blip(660, 0.09);
  blip(880, 0.12, "sine", 0.07);
}

/** A wrong vowel: a low dull buzz. */
export function soundWrong() {
  blip(160, 0.18, "square", 0, 0.05);
}

/** A word solved: a little three-note fanfare. */
export function soundSolved() {
  blip(523, 0.1);
  blip(659, 0.1, "sine", 0.09);
  blip(784, 0.16, "sine", 0.18);
}

/** A word lost: a falling sigh. */
export function soundLost() {
  blip(392, 0.15, "triangle");
  blip(262, 0.25, "triangle", 0.12);
}

/** The game is over: a short closing phrase. */
export function soundGameOver() {
  blip(523, 0.12);
  blip(659, 0.12, "sine", 0.11);
  blip(784, 0.12, "sine", 0.22);
  blip(1047, 0.22, "sine", 0.33);
}

/** A button click. */
export function soundClick() {
  blip(440, 0.05, "sine", 0, 0.04);
}
