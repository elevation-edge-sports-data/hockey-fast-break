/**
 * Session random stream for simulation rolls.
 * A new play session draws a seed. setSimSeed locks one for debugging.
 * setSimRandom replaces the draw entirely (tests that need a constant roll).
 */

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function drawSessionSeed(): number {
  const cryptoApi = globalThis.crypto;
  if (cryptoApi && typeof cryptoApi.getRandomValues === "function") {
    const buf = new Uint32Array(1);
    cryptoApi.getRandomValues(buf);
    return buf[0]!;
  }
  return (Math.random() * 0x100000000) >>> 0;
}

let seed = 0;
let rng = mulberry32(0);
let locked = false;
let override: (() => number) | null = null;

/** Seed in effect for this session. */
export function simSeedNow(): number {
  return seed;
}

/** Next sim roll in [0, 1). An override, when set, replaces the seeded stream. */
export function simRand(): number {
  if (override) return override();
  return rng();
}

function applySeed(next: number): void {
  seed = next >>> 0;
  rng = mulberry32(seed);
}

/**
 * New seed for a new session.
 * A seed locked with setSimSeed stays until clearSimSeed.
 */
export function beginSimSession(): void {
  if (locked) return;
  applySeed(drawSessionSeed());
}

/** Force this seed and keep it across new sessions until clearSimSeed. */
export function setSimSeed(next: number): void {
  if (!Number.isFinite(next)) return;
  applySeed(next);
  locked = true;
}

/** Drop a debug lock and draw a fresh session seed. */
export function clearSimSeed(): void {
  locked = false;
  beginSimSession();
}

/**
 * Replace the draw with a function, or pass null to use the seeded stream again.
 * Does not change the locked seed.
 */
export function setSimRandom(next: (() => number) | null): void {
  override = next;
}
