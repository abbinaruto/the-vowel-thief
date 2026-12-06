// random.js — small seeded RNG (mulberry32) so a game can be replayed
// exactly from its seed, and screenshot scenes are reproducible.

/** Make a deterministic random function from an integer seed. */
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Fisher-Yates shuffle that returns a new array, driven by `rand`. */
export function shuffled(items, rand) {
  const out = items.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** Pick `count` distinct items from `pool` using `rand`. */
export function pickDistinct(pool, count, rand) {
  return shuffled(pool, rand).slice(0, Math.min(count, pool.length));
}

/** A random integer in [min, max] from `rand`. */
export function intIn(rand, min, max) {
  return min + Math.floor(rand() * (max - min + 1));
}
