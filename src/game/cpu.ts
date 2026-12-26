import { BLUE_X, GOAL_LINE_X } from "./rink";
import { simRand } from "./rng";
import { SKATER_STICK_LEN } from "./stickSide";
import { useGame } from "./store";
import type { Skater, World } from "./sim";

/** Same shape as the private alias in sim.ts. That alias is not exported. */
export type CarrierWish = { wx: number; wz: number; mag: number; burst: boolean };
/** Same shape as the private alias in sim.ts. That alias is not exported. */
export type FarPlay = { flip: boolean; bank: -1 | 0 | 1; high: boolean };

let world!: World;
let attackDir!: (side: "home" | "away") => number;
let defendDir!: (side: "home" | "away") => number;
let userPressIds!: (holder: Skater) => { primary: number; second: number };
let readNzSafetyFrame!: () => number;
let writeNzSafetyFrame!: (frame: number) => void;
let readNzSafetyId!: () => number;
let writeNzSafetyId!: (id: number) => void;
let nearestFoe!: (s: Skater) => { d: number; foe: Skater | null };
let passTraffic!: (x0: number, z0: number, x1: number, z1: number, side: "home" | "away") => number;
let teammatesOf!: (from: Skater) => Skater[];
let userIdle!: () => boolean;
let passOrigin!: (s: Skater) => { x: number; z: number };
let cpuReleaseSharp!: (x: number, z: number, attack: number) => number;
let defendersInLane!: (shooter: Skater) => number;
let laneBlocked!: (
  x0: number,
  z0: number,
  x1: number,
  z1: number,
  side: "home" | "away",
) => boolean;
let carrierInOffensiveZone!: (holder: Skater | null) => boolean;
let oddManTriangleRush!: (holder: Skater) => boolean;
let bestPassTarget!: (from: Skater, ax: number, az: number, requireAim?: boolean) => Skater | null;
let aiPass!: (s: Skater, mate: Skater) => boolean;
let cpuMul!: (kind: "off" | "def" | "g") => number;
let whiffHot!: () => boolean;
let shootAtNet!: (s: Skater) => void;

/** Filled once from sim.ts after world and the sim helpers exist. No import cycle. */
export function bindCpuSim(bind: {
  world: World;
  attackDir: (side: "home" | "away") => number;
  defendDir: (side: "home" | "away") => number;
  userPressIds: (holder: Skater) => { primary: number; second: number };
  readNzSafetyFrame: () => number;
  writeNzSafetyFrame: (frame: number) => void;
  readNzSafetyId: () => number;
  writeNzSafetyId: (id: number) => void;
  nearestFoe: (s: Skater) => { d: number; foe: Skater | null };
  passTraffic: (x0: number, z0: number, x1: number, z1: number, side: "home" | "away") => number;
  teammatesOf: (from: Skater) => Skater[];
  userIdle: () => boolean;
  passOrigin: (s: Skater) => { x: number; z: number };
  cpuReleaseSharp: (x: number, z: number, attack: number) => number;
  defendersInLane: (shooter: Skater) => number;
  laneBlocked: (x0: number, z0: number, x1: number, z1: number, side: "home" | "away") => boolean;
  carrierInOffensiveZone: (holder: Skater | null) => boolean;
  oddManTriangleRush: (holder: Skater) => boolean;
  bestPassTarget: (from: Skater, ax: number, az: number, requireAim?: boolean) => Skater | null;
  aiPass: (s: Skater, mate: Skater) => boolean;
  cpuMul: (kind: "off" | "def" | "g") => number;
  whiffHot: () => boolean;
  shootAtNet: (s: Skater) => void;
}): void {
  world = bind.world;
  attackDir = bind.attackDir;
  defendDir = bind.defendDir;
  userPressIds = bind.userPressIds;
  readNzSafetyFrame = bind.readNzSafetyFrame;
  writeNzSafetyFrame = bind.writeNzSafetyFrame;
  readNzSafetyId = bind.readNzSafetyId;
  writeNzSafetyId = bind.writeNzSafetyId;
  nearestFoe = bind.nearestFoe;
  passTraffic = bind.passTraffic;
  teammatesOf = bind.teammatesOf;
  userIdle = bind.userIdle;
  passOrigin = bind.passOrigin;
  cpuReleaseSharp = bind.cpuReleaseSharp;
  defendersInLane = bind.defendersInLane;
  laneBlocked = bind.laneBlocked;
  carrierInOffensiveZone = bind.carrierInOffensiveZone;
  oddManTriangleRush = bind.oddManTriangleRush;
  bestPassTarget = bind.bestPassTarget;
  aiPass = bind.aiPass;
  cpuMul = bind.cpuMul;
  whiffHot = bind.whiffHot;
  shootAtNet = bind.shootAtNet;
}

let cpuOtKey = -1;
let cpuOtId = -2;
let cpuOtYes = false;
/** Breakaway deke already sold this rush. cut is the lateral sign, opposite the goalie pull. */
export const cpuDekeAt = new Map<number, { t: number; cut: number }>();
/** When the carrier started waiting on a developing odd-man one-timer. */
export const cpuOtLook = new Map<number, number>();
/** Away CPU who has held the puck since cpuCarrySince. -1 when that possession is not live. */
let cpuCarryId = -1;
let cpuCarrySince = -1;
let cpuCarryFrame = Number.NaN;
const CPU_STALL_D = 3.5;
const CPU_STALL_FORWARD = 5.5;
const CPU_DALLY_D = 1.6;
const CPU_DALLY_ANY = 2.4;
const CPU_DALLY_SPEED = 2.2;

/** Cached one-timer roll for this pass and shooter. Null when it has not been rolled. */
export function cpuOtRoll(lastPass: number, id: number): boolean | null {
  if (cpuOtKey === lastPass && cpuOtId === id) return cpuOtYes;
  return null;
}

/** Remember the one-timer roll. cpuOneTimerAttempt writes this once per pass. */
export function setCpuOtRoll(lastPass: number, id: number, yes: boolean): void {
  cpuOtKey = lastPass;
  cpuOtId = id;
  cpuOtYes = yes;
}

/** dropSkater forgets a removed skater's one-timer roll. */
export function clearCpuOtId(id: number): void {
  if (cpuOtId === id) cpuOtId = -2;
}

/** rewriteSkaterId retargets the one-timer roll. */
export function retargetCpuOtId(from: number, to: number): void {
  if (cpuOtId === from) cpuOtId = to;
}

/** resetWorld clears the away carry clock. The rush maps stay on cpuDekeAt and cpuOtLook. */
export function resetCpuCarryClock(): void {
  cpuCarryId = -1;
  cpuCarrySince = -1;
  cpuCarryFrame = Number.NaN;
}

/** dropSkater drops a removed skater out of the pass-chain hold. */
export function releasePassChainHoldId(id: number): void {
  if (passChainHoldId === id) passChainHoldId = -1;
}

/** rewriteSkaterId retargets the pass-chain hold. */
export function retargetPassChainHoldId(from: number, to: number): void {
  if (passChainHoldId === from) passChainHoldId = to;
}

export function ensureCpuCarryClock(): void {
  if (cpuCarryFrame === world.time) return;
  cpuCarryFrame = world.time;
  const id = world.puck.owner;
  const s = id !== null ? world.skaters[id] : null;
  const live =
    !!s &&
    s.side === "away" &&
    s.id !== world.userId &&
    s.kind !== "goalie" &&
    !world.faceoff &&
    !world.stoppage &&
    !world.whistle;
  if (!live || s.id !== cpuCarryId) {
    cpuCarryId = live ? s.id : -1;
    cpuCarrySince = live ? world.time : -1;
  }
}

function cpuCarryAge(): number {
  return cpuCarrySince < 0 ? 0 : world.time - cpuCarrySince;
}

/** world.time minus seconds already counted in the current 4s window. */
let passChainHold: number | null = null;
let passChainHoldId = -1;
/**
 * Seconds already counted, frozen while the user's pass is in the air.
 * Null while the countdown is running.
 */
let passChainPaused: number | null = null;
/** world.time of the release this freeze belongs to. Matches lastPass. */
let passChainPauseAt = -1;
/** lastPass timestamp already added, so one catch cannot count twice. */
let passChainNoted = -1;

function publishPassChain(): void {
  const n = world.passChain;
  const ui = useGame.getState();
  if (ui.passChain !== n) ui.setPassChain(n);
}

export function resetPassChain(): void {
  passChainHold = null;
  passChainHoldId = -1;
  passChainPaused = null;
  passChainPauseAt = -1;
  passChainNoted = -1;
  if (world.passChain !== 0) world.passChain = 0;
  publishPassChain();
}

function clearPassChain(): void {
  passChainHold = null;
  passChainHoldId = -1;
  passChainPaused = null;
  passChainPauseAt = -1;
  if (world.passChain !== 0) world.passChain = 0;
  publishPassChain();
}

/** A home teammate who was the target takes a live pass. Time does not do this. */
export function noteChainReception(s: Skater): void {
  if (world.stoppage || world.faceoff || world.whistle === "goal") return;
  if (s.side !== "home" || world.lastPassTo !== s.id) return;
  if (!(world.lastShoot < world.lastPass)) return;
  const passer = world.lastPasser !== null ? world.skaters[world.lastPasser] : undefined;
  if (!passer || passer.side !== "home" || passer.id === s.id) return;
  if (passChainNoted === world.lastPass) return;
  passChainNoted = world.lastPass;
  world.passChain += 1;
  publishPassChain();
  if (passChainPaused !== null && world.lastPass === passChainPauseAt) resumePassChainHold(s.id);
}

/** A clear that is not a pass ends the hold. Under 4s does not subtract. */
export function stopPassChainHold(id: number): void {
  if (id !== world.userId) return;
  passChainHold = null;
  passChainHoldId = -1;
  passChainPaused = null;
  passChainPauseAt = -1;
}

/** Freeze the 4s countdown on the user's pass release. Flight does not count. */
export function pausePassChainHold(id: number): void {
  if (id !== world.userId || passChainPaused !== null) return;
  let elapsed = 0;
  if (passChainHold !== null && passChainHoldId === id) {
    elapsed = Math.max(0, world.time - passChainHold);
  }
  if (elapsed >= 4) {
    const steps = Math.floor(elapsed / 4);
    elapsed -= steps * 4;
    const next = Math.max(0, world.passChain - steps);
    if (next !== world.passChain) {
      world.passChain = next;
      publishPassChain();
    }
  }
  passChainPaused = elapsed;
  passChainPauseAt = world.time;
  passChainHold = null;
  passChainHoldId = -1;
}

/** Continue the frozen window. The gap since the release is not added. */
function resumePassChainHold(id: number): void {
  if (passChainPaused === null) return;
  const elapsed = passChainPaused;
  passChainPaused = null;
  passChainPauseAt = -1;
  passChainHold = world.time - elapsed;
  passChainHoldId = id;
}

export function syncPassChainHold(): void {
  const owner = world.puck.owner !== null ? world.skaters[world.puck.owner] : undefined;
  if (owner?.side === "away") {
    clearPassChain();
    return;
  }
  if (passChainPaused !== null) {
    // The pass is still out, or the user has it back. Do not count the gap.
    if (owner?.id === world.userId) resumePassChainHold(owner.id);
    return;
  }
  if (passChainHold !== null && owner?.id === passChainHoldId) return;
  if (owner?.id !== world.userId) {
    passChainHold = null;
    passChainHoldId = -1;
    return;
  }
  // Origin is the frame the user has the puck, never lastPass.
  if (passChainHold === null || passChainHoldId !== owner.id) {
    passChainHold = world.time;
    passChainHoldId = owner.id;
  }
}

export function tickPassChainHold(): void {
  if (passChainPaused !== null) return;
  if (passChainHold === null || world.puck.owner !== passChainHoldId) return;
  const elapsed = world.time - passChainHold;
  if (elapsed < 4) return;
  const steps = Math.floor(elapsed / 4);
  passChainHold += steps * 4;
  const next = Math.max(0, world.passChain - steps);
  if (next === world.passChain) return;
  world.passChain = next;
  publishPassChain();
}

export function cpuPokeTune(): { reach: number } {
  const n = world.passChain;
  if (n >= 3) return { reach: 0.55 };
  if (n === 2) return { reach: 0.72 };
  if (n === 1) return { reach: 0.95 };
  return { reach: 1.22 };
}

/**
 * CPU is closer to its own goal than the carrier, and the carrier sits in a
 * ±30° cone along the line from the CPU away from that goal mouth.
 */
export function cpuBetweenCarrier(s: Skater, holder: Skater): boolean {
  const mouthX = defendDir(s.side) * GOAL_LINE_X;
  const cpuGoal = Math.hypot(s.x - mouthX, s.z);
  const carrierGoal = Math.hypot(holder.x - mouthX, holder.z);
  if (carrierGoal <= cpuGoal + 0.05) return false;
  const dx = holder.x - s.x;
  const dz = holder.z - s.z;
  const d = Math.hypot(dx, dz);
  if (d < 3 || d > 12) return false;
  const axisX = s.x - mouthX;
  const axisZ = s.z;
  const axis = Math.hypot(axisX, axisZ) || 1;
  const dot = (dx * axisX + dz * axisZ) / (d * axis);
  const ang = Math.acos(Math.max(-1, Math.min(1, dot)));
  return ang <= Math.PI / 6;
}

export function cpuOffensiveBackBand(s: Skater): boolean {
  if (s.kind === "goalie" || world.puck.owner !== s.id) return false;
  const past = s.x * attackDir(s.side) - BLUE_X;
  return past >= 0 && past <= SKATER_STICK_LEN;
}

export function cpuNzDefenderId(): number {
  if (readNzSafetyFrame() === world.time) return readNzSafetyId();
  writeNzSafetyFrame(world.time);
  const own = defendDir("away");
  const defs: Skater[] = [];
  for (const p of world.skaters) {
    if (p.side !== "away" || p.kind !== "defense") continue;
    if (p.stun > 0.45 || p.struck > 0.5) continue;
    defs.push(p);
  }
  if (!defs.length) {
    writeNzSafetyId(-1);
    return -1;
  }
  const holder = world.puck.owner !== null ? world.skaters[world.puck.owner] : null;
  let primary = -1;
  if (holder && holder.id === world.userId && holder.kind !== "goalie" && holder.side === "home") {
    primary = userPressIds(holder).primary;
  }
  const pool = defs.filter((d) => d.id !== primary);
  const choices = pool.length ? pool : defs;
  choices.sort((a, b) => b.x * own - a.x * own || a.id - b.id);
  const picked = choices[0]!.id;
  writeNzSafetyId(picked);
  return picked;
}

export function cpuCanChase(s: Skater): boolean {
  if (s.kind === "goalie" || s.id === world.userId) return false;
  if (s.smashKind > 0 || s.dive > 0.2) return false;
  if (s.stun > 0.45 || s.struck > 0.5 || s.tumble !== 0) return false;
  return true;
}

/** How good a finish is from here. The crease counts. A point look does not match it. */
function cpuFinishChance(mate: Skater, attack: number): number {
  const depth = (attack * GOAL_LINE_X - mate.x) * attack;
  const lat = Math.abs(mate.z);
  let score = 0.6;
  if (depth >= -0.55 && depth < 7.2 && lat < 8) score += 8;
  else if (depth >= -0.55 && depth < 14 && lat < 11) score += 3.4;
  else if (depth >= -0.55 && depth < 20) score += 0.8;
  score += Math.max(0, 3.2 - Math.abs(depth - 4.5)) * 0.2;
  score -= Math.max(0, lat - 4) * 0.15;
  return score;
}

/** Open, high-chance targets outrank a contested look through traffic. */
export function cpuTargetRank(from: Skater, mate: Skater): number {
  const dist = Math.hypot(mate.x - from.x, mate.z - from.z);
  const traffic = passTraffic(from.x, from.z, mate.x, mate.z, from.side);
  const attack = attackDir(from.side);
  const depth = (attack * GOAL_LINE_X - mate.x) * attack;
  const finish = cpuFinishChance(mate, attack);
  const open = Math.min(4.5, nearestFoe(mate).d);
  const inside = depth > -0.55 && depth < 18 ? (18 - depth) * 0.06 : 0;
  const deep = depth >= 18 ? Math.min(1.8, 0.9 + (depth - 18) * 0.15) : 0;
  return finish + inside + open * 0.32 - deep - dist * 0.06 - traffic * 5.5;
}

/**
 * Clean teammate who should take the pass instead of a contested or covered one.
 * A pass through traffic is not kept when this player can be reached cleanly.
 * A clear lane stays unless the receiver is inside stick range.
 * A look inside 18 m is not traded for a player behind that line.
 */
export function cpuCleanerMate(from: Skater, mate: Skater): Skater | null {
  const traffic = passTraffic(from.x, from.z, mate.x, mate.z, from.side);
  const cover = nearestFoe(mate).d;
  if (traffic === 0 && cover >= 1.8) return null;
  const attack = attackDir(from.side);
  const mateDepth = (attack * GOAL_LINE_X - mate.x) * attack;
  const slotLook = mateDepth > -0.55 && mateDepth < 18;
  const penalty = traffic >= 2 ? 4 : traffic > 0 ? 2.2 : 1.6;
  let best: Skater | null = null;
  let bestScore = cpuTargetRank(from, mate) - penalty;
  for (const m of teammatesOf(from)) {
    if (m.id === mate.id || m.stun > 0.2 || m.struck > 0.35 || m.dive > 0 || m.tumble !== 0)
      continue;
    if (passTraffic(from.x, from.z, m.x, m.z, from.side) > 0) continue;
    const dist = Math.hypot(m.x - from.x, m.z - from.z);
    if (dist < 2.6 || dist > 26) continue;
    const depth = (attack * GOAL_LINE_X - m.x) * attack;
    if (slotLook && depth >= 18) continue;
    const score = cpuTargetRank(from, m);
    if (score > bestScore) {
      bestScore = score;
      best = m;
    }
  }
  return best;
}

/** Shot the normal block would take. A close checker should not lose this to the rush. */
export function cpuCarrierShotOpen(s: Skater, distMouth: number): boolean {
  if (world.time - world.lastShoot <= 0.55) return false;
  if (distMouth >= 11.5 || distMouth <= 1.15 || Math.abs(s.z) >= 6.2) return false;
  const idle = userIdle() && s.side === "away";
  const pressure = nearestFoe(s).d;
  return distMouth < (idle ? 10.4 : 8.2) || pressure < (idle ? 4.4 : 3.4) || Math.abs(s.z) < 3.2;
}

/** Higher is a straighter look at the net. Sharp corners and traffic score lower. */
function cpuLook(s: Skater, attack: number): number {
  const from = passOrigin(s);
  const sharp = cpuReleaseSharp(from.x, from.z, attack);
  const depth = (attack * GOAL_LINE_X - from.x) * attack;
  const slot = depth > 3.2 && depth < 13 && Math.abs(from.z) < 4.2 ? 0.28 : 0;
  const traffic = nearestFoe(s).d < 2.2 ? 0.22 : defendersInLane(s) > 0 ? 0.12 : 0;
  return 1 - sharp + slot - traffic;
}

/** Teammate with a clearly better angle. A slot look is not given up for a small edge. */
export function cpuBetterLookMate(s: Skater, attack: number): Skater | null {
  const from = passOrigin(s);
  const sharp = cpuReleaseSharp(from.x, from.z, attack);
  const margin = sharp < 0.28 ? 0.38 : 0.16;
  let best: Skater | null = null;
  let bestScore = cpuLook(s, attack) + margin;
  const mouth = attack * GOAL_LINE_X;
  for (const m of teammatesOf(s)) {
    if (m.stun > 0.3 || m.struck > 0.35 || m.dive > 0 || m.tumble !== 0) continue;
    const depth = (mouth - m.x) * attack;
    if (depth < 2.2 || depth > 18 || Math.abs(m.z) > 10) continue;
    const md = Math.hypot(m.x - s.x, m.z - s.z);
    if (md < 3.2 || md > 18) continue;
    if (laneBlocked(s.x, s.z, m.x, m.z, s.side) || passTraffic(s.x, s.z, m.x, m.z, s.side) > 0)
      continue;
    const score = cpuLook(m, attack);
    if (score > bestScore) {
      bestScore = score;
      best = m;
    }
  }
  return best;
}

export function cpuStallDue(s: Skater, pressure: number): boolean {
  if (s.side !== "away" || s.id === world.userId || s.kind === "goalie") return false;
  if (!carrierInOffensiveZone(s)) return false;
  if (pressure < 2.35) return false;
  const age = cpuCarryAge();
  const limit = s.kind === "defense" ? CPU_STALL_D : CPU_STALL_FORWARD;
  if (age < limit) return false;
  const slow = Math.hypot(s.vx, s.vz) < CPU_DALLY_SPEED;
  return s.kind === "defense" || slow || Math.abs(s.z) >= 6.2;
}

export function cpuStallWish(s: Skater, attack: number, distMouth: number): CarrierWish | null {
  const mate = bestPassTarget(s, attack, 0);
  if (mate) {
    const md = Math.hypot(mate.x - s.x, mate.z - s.z);
    if (md > 3.2 && md < 18 && world.time - world.lastPass > 1.15 && aiPass(s, mate)) {
      return { wx: 0, wz: 0, mag: 0.2, burst: false };
    }
  }
  const idle = userIdle();
  const shootOk =
    simRand() <
    (idle ? 0.52 : 0.28) + cpuMul("off") * (idle ? 0.5 : 0.72) + (whiffHot() ? 0.42 : 0);
  if (
    shootOk &&
    world.time - world.lastShoot > 0.55 &&
    distMouth < 14 &&
    distMouth > 1.15 &&
    Math.abs(s.z) < 12
  ) {
    shootAtNet(s);
    return { wx: 0, wz: 0, mag: 0.15, burst: false };
  }
  return null;
}

export function cpuDefenders(side: "home" | "away"): Skater[] {
  return world.skaters
    .filter((p) => p.side === side && p.kind === "defense" && p.id !== world.userId)
    .sort((a, b) => a.id - b.id);
}

export function cpuCarrierDallying(holder: Skater | null): boolean {
  if (!holder || holder.side !== "away" || holder.id !== cpuCarryId) return false;
  if (!carrierInOffensiveZone(holder)) return false;
  if (oddManTriangleRush(holder)) return false;
  const slow = Math.hypot(holder.vx, holder.vz) < CPU_DALLY_SPEED;
  if (!slow) return false;
  const age = cpuCarryAge();
  if (holder.kind === "defense" && age > CPU_DALLY_D) return true;
  return age > CPU_DALLY_ANY;
}

export function cpuFarPlay(): FarPlay {
  // No high flip. A random loft was clearing the far crossbar.
  const r = simRand();
  if (r < 0.5) return { flip: false, bank: 0, high: false };
  if (r < 0.75) return { flip: false, bank: -1, high: false };
  return { flip: false, bank: 1, high: false };
}

export function cpuAttacking(): boolean {
  const owner = world.puck.owner !== null ? world.skaters[world.puck.owner] : null;
  if (owner?.side === "away") return true;
  if (owner?.side === "home") return false;
  const last =
    world.lastShooter !== null
      ? world.skaters[world.lastShooter]
      : world.lastPasser !== null
        ? world.skaters[world.lastPasser]
        : undefined;
  return last?.side === "away" && world.puck.x * defendDir("home") > -BLUE_X - 1.2;
}
