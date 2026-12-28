import { GOALIE_STICK_LEN } from "./goalieStance";
import {
  BLUE_X,
  CREASE_R,
  FACEOFF_SPOT_Z,
  GOAL_D,
  GOAL_LINE_X,
  GOAL_RED_R,
  GOAL_W,
  resolveCage,
  RINK_L,
  segmentHitsCage,
} from "./rink";
import type { Skater, World } from "./sim";

/** Same shape as the private rail sample in sim.ts. That alias is not exported. */
type RailSample = { t: number; x: number; z: number; nx: number; nz: number };

let world!: World;
let attackDir!: (side: "home" | "away") => number;
let defendDir!: (side: "home" | "away") => number;
let faceYaw!: (side: "home" | "away") => number;
let turnToward!: (yaw: number, tx: number, tz: number, rate: number, dt: number) => number;
let zoneAtX!: (x: number) => 0 | 1 | -1;
let goalieFromLine!: (side: "home" | "away", x: number) => number;
let goalieCircleTop!: () => number;
let stickBlade!: (s: Skater) => { x: number; z: number };
let goaliePostClear!: (s: Skater) => number;
let goalieRouteBlocked!: (
  x0: number,
  z0: number,
  x1: number,
  z1: number,
  radius: number,
) => boolean;
let goalieLineDepth!: (s: Skater) => number;
let chaseRoom!: () => number;
let onIce!: (x: number, z: number, radius: number) => { tx: number; tz: number };
let goalieYawHand!: (s: Skater) => 1 | -1 | 0;
let goalieYawOpen!: (s: Skater, hand: 1 | -1 | 0) => number;
let boardPassLoose!: () => boolean;
let boardRailSamples!: () => RailSample[] | null;
let railCatchPoint!: (p: RailSample) => { tx: number; tz: number };
let railCoverTime!: (dist: number, goalie: boolean) => number;
let railSamplePlayable!: (s: Skater, p: RailSample, catchPt: { tx: number; tz: number }) => boolean;
let canReachBoardRail!: (s: Skater) => boolean;
let earliestRailMeetT!: (s: Skater, samples: RailSample[]) => number | null;
let finishRailSpot!: (s: Skater, tx: number, tz: number) => { tx: number; tz: number };
let boardPassRemainsInAttackingZone!: () => boolean;

/** Filled once from sim.ts after world and the sim helpers exist. No import cycle. */
export function bindGoalieSim(bind: {
  world: World;
  attackDir: (side: "home" | "away") => number;
  defendDir: (side: "home" | "away") => number;
  faceYaw: (side: "home" | "away") => number;
  turnToward: (yaw: number, tx: number, tz: number, rate: number, dt: number) => number;
  zoneAtX: (x: number) => 0 | 1 | -1;
  goalieFromLine: (side: "home" | "away", x: number) => number;
  goalieCircleTop: () => number;
  stickBlade: (s: Skater) => { x: number; z: number };
  goaliePostClear: (s: Skater) => number;
  goalieRouteBlocked: (x0: number, z0: number, x1: number, z1: number, radius: number) => boolean;
  goalieLineDepth: (s: Skater) => number;
  chaseRoom: () => number;
  onIce: (x: number, z: number, radius: number) => { tx: number; tz: number };
  goalieYawHand: (s: Skater) => 1 | -1 | 0;
  goalieYawOpen: (s: Skater, hand: 1 | -1 | 0) => number;
  boardPassLoose: () => boolean;
  boardRailSamples: () => RailSample[] | null;
  railCatchPoint: (p: RailSample) => { tx: number; tz: number };
  railCoverTime: (dist: number, goalie: boolean) => number;
  railSamplePlayable: (s: Skater, p: RailSample, catchPt: { tx: number; tz: number }) => boolean;
  canReachBoardRail: (s: Skater) => boolean;
  earliestRailMeetT: (s: Skater, samples: RailSample[]) => number | null;
  finishRailSpot: (s: Skater, tx: number, tz: number) => { tx: number; tz: number };
  boardPassRemainsInAttackingZone: () => boolean;
}): void {
  world = bind.world;
  attackDir = bind.attackDir;
  defendDir = bind.defendDir;
  faceYaw = bind.faceYaw;
  turnToward = bind.turnToward;
  zoneAtX = bind.zoneAtX;
  goalieFromLine = bind.goalieFromLine;
  goalieCircleTop = bind.goalieCircleTop;
  stickBlade = bind.stickBlade;
  goaliePostClear = bind.goaliePostClear;
  goalieRouteBlocked = bind.goalieRouteBlocked;
  goalieLineDepth = bind.goalieLineDepth;
  chaseRoom = bind.chaseRoom;
  onIce = bind.onIce;
  goalieYawHand = bind.goalieYawHand;
  goalieYawOpen = bind.goalieYawOpen;
  boardPassLoose = bind.boardPassLoose;
  boardRailSamples = bind.boardRailSamples;
  railCatchPoint = bind.railCatchPoint;
  railCoverTime = bind.railCoverTime;
  railSamplePlayable = bind.railSamplePlayable;
  canReachBoardRail = bind.canReachBoardRail;
  earliestRailMeetT = bind.earliestRailMeetT;
  finishRailSpot = bind.finishRailSpot;
  boardPassRemainsInAttackingZone = bind.boardPassRemainsInAttackingZone;
}

/** +1 is the blocker side of this goalie (world +Z when attackDir > 0). */
export const goalieYawSide = new Map<number, 1 | -1>();

export function goalieOwnEnd(s: Skater): 1 | -1 {
  return (defendDir(s.side) >= 0 ? 1 : -1) as 1 | -1;
}

/**
 * Puck x is in this goalie's defensive zone.
 * zoneAtX counts the ice behind their own goal line as their end.
 * Neutral ice and the other end do not.
 */
export function goalieDefendZone(side: "home" | "away", x: number): boolean {
  const end = defendDir(side) > 0 ? 1 : -1;
  return zoneAtX(x) === end;
}

export function creaseCrash(g: Skater): number {
  const side = defendDir(g.side);
  const netX = side * GOAL_LINE_X;
  let best = Infinity;
  for (const o of world.skaters) {
    if (o.side === g.side || o.kind === "goalie") continue;
    const fromLine = -side * (o.x - netX);
    if (fromLine < -0.4 || fromLine > CREASE_R + 1.4) continue;
    if (Math.abs(o.z) > 2.6) continue;
    const d = Math.hypot(o.x - g.x, o.z - g.z);
    if (d < best) best = d;
  }
  return best;
}

export function goalieOutOfCrease(s: Skater): boolean {
  const fromLine = (s.x - defendDir(s.side) * GOAL_LINE_X) * attackDir(s.side);
  if (fromLine < -0.06) return true;
  const r = CREASE_R + 0.12;
  return !(fromLine <= r && fromLine * fromLine + s.z * s.z <= r * r);
}

/**
 * Loose-puck goal line, in meters past the goal line toward the end boards.
 * A puck this far behind, or farther, is behind-net play and is not clamped.
 */
const GOALIE_LOOSE_BEHIND_PUCK = 1;
/** The goalie may sit this far past the same line while that puck is still in front. */
const GOALIE_LOOSE_LINE_PAD = 0.2;
/** Pull toward center ice while the goalie is already past that pad. */
const GOALIE_LOOSE_LINE_PULL = 2;

/**
 * Loose puck still in front of this goalie's net.
 * end +1 defends +GOAL_LINE_X. Behind the line is +x, and the pad is line + 0.2.
 * end -1 defends -GOAL_LINE_X. Behind the line is -x, and the pad is line - 0.2.
 * A puck at line - 4 is in front on either end (depth negative). Depth >= 1 turns this off.
 */
export function goalieLooseLineGate(s: Skater): { end: 1 | -1; limit: number } | null {
  if (s.kind !== "goalie" || world.puck.owner !== null) return null;
  const end = goalieOwnEnd(s);
  const line = end * GOAL_LINE_X;
  if (!((world.puck.x - line) * end < GOALIE_LOOSE_BEHIND_PUCK)) return null;
  return { end, limit: line + end * GOALIE_LOOSE_LINE_PAD };
}

/**
 * Already past the pad. end +1 forces vx <= -2. end -1 forces vx >= +2,
 * because vx * end <= -2 points at center ice on both ends.
 */
export function pullGoalieLooseLine(s: Skater): void {
  const gate = goalieLooseLineGate(s);
  if (!gate) return;
  if ((s.x - gate.limit) * gate.end <= 0) return;
  if (s.vx * gate.end > -GOALIE_LOOSE_LINE_PULL) s.vx = -GOALIE_LOOSE_LINE_PULL * gate.end;
}

/**
 * X after velocity integration, before it is stored.
 * A new step may land on the pad. A goalie already past it steps with the pull
 * and is not snapped to the pad.
 */
export function goalieLooseLineX(s: Skater, dt: number): number {
  const nextX = s.x + s.vx * dt;
  const gate = goalieLooseLineGate(s);
  if (!gate) return nextX;
  const { end, limit } = gate;
  if ((s.x - limit) * end > 0) {
    pullGoalieLooseLine(s);
    return s.x + s.vx * dt;
  }
  if ((nextX - limit) * end > 0) {
    if (s.vx * end > 0) s.vx -= end * (s.vx * end);
    return limit;
  }
  return nextX;
}

/** Where a loose puck is a goalie play, before the chase roll. */
export function goalieLooseGeometry(g: Skater): boolean {
  const puck = world.puck;
  if (puck.owner !== null || world.stoppage || world.faceoff) return false;
  if (g.stun > 0.12 || g.struck > 0.18 || g.tumble !== 0) return false;
  if (puck.y > 1.25) return false;
  const end = defendDir(g.side);
  const mouth = end * GOAL_LINE_X;
  const fromLine = goalieFromLine(g.side, puck.x);
  const behindLine = puck.x * end > GOAL_LINE_X - 0.08;
  const nearNet = Math.hypot(puck.x - mouth, puck.z) < 2.5 && puck.x * end > BLUE_X - 2.5;
  // Either circle top: out to 20 ft + radius, and only as wide as those tops.
  const atCircleTop =
    fromLine >= -0.05 &&
    fromLine <= goalieCircleTop() + 0.05 &&
    Math.abs(puck.z) <= FACEOFF_SPOT_Z + 0.05;
  const spd = Math.hypot(puck.vx, puck.vz);
  if (!behindLine && !nearNet && !atCircleTop) return false;
  if (!behindLine && (spd > 6.5 || (puck.vx * end > 4.5 && spd > 7))) return false;
  return true;
}

/** Stick length from the body or the blade. Same reach as a user goalie poke. */
export function goalieReaches(g: Skater, x: number, z: number): boolean {
  const blade = stickBlade(g);
  const reach = GOALIE_STICK_LEN + 0.2;
  return Math.hypot(x - g.x, z - g.z) <= reach || Math.hypot(x - blade.x, z - blade.z) <= reach;
}

/** Crease poke only. The blade has to be on the puck. The 1.53 m body halo stays on goalieReaches. */
export function goalieCreaseBlade(g: Skater, x: number, z: number): boolean {
  const blade = stickBlade(g);
  return Math.hypot(x - blade.x, z - blade.z) <= 0.24;
}

/**
 * Behind this goalie's goal line, toward his end boards.
 * In front of the net, including an attacking-zone rim, is not this.
 */
export function puckBehindOwnNet(g: Skater, x: number): boolean {
  return x * defendDir(g.side) > GOAL_LINE_X - 0.08;
}

export function goalieCreasePoint(s: Skater): { x: number; z: number } {
  const end = goalieOwnEnd(s);
  const mouth = end * GOAL_LINE_X;
  const creaseX = end * (GOAL_LINE_X - 0.85);
  const spot = { x: creaseX, z: 0 };
  const depth = (s.x - mouth) * end;
  const behind = depth > 0.05;
  const against = resolveCage(s.x, s.z, s.radius, true).hit;
  if (!behind && !against && !segmentHitsCage(s.x, s.z, spot.x, spot.z)) return spot;

  const post = goaliePostClear(s);
  const side = (Math.sign(s.z) || Math.sign(world.puck.z) || 1) as 1 | -1;
  const sideZ = side * post;
  // Outside the pipe counts as wide. The boards-side spot is further out, and the
  // cage will not let him stand on it while he is still on the goal line.
  const wide = Math.abs(s.z) >= GOAL_W / 2 + s.radius + GOAL_RED_R + 0.12;
  const maxDepth = RINK_L / 2 - GOAL_LINE_X - s.radius - 0.12;
  const backX = mouth + end * Math.min(Math.max(depth, GOAL_D + s.radius + 0.36), maxDepth);
  const flank = { x: creaseX, z: sideZ };
  const frontSide = { x: mouth - end * 0.42, z: sideZ };
  const candidates: { x: number; z: number }[] = [];
  if (!wide && behind) candidates.push({ x: s.x, z: sideZ });
  if (wide || !behind) candidates.push(flank);
  candidates.push(frontSide);
  if (behind) candidates.push({ x: backX, z: sideZ });
  if (!goalieRouteBlocked(s.x, s.z, spot.x, spot.z, s.radius)) candidates.push(spot);
  for (const c of candidates) {
    if (!goalieRouteBlocked(s.x, s.z, c.x, c.z, s.radius)) return c;
  }
  return { x: behind ? s.x : frontSide.x, z: sideZ };
}

/**
 * Home goalie retrieve behind his own net.
 * The in-front latch stays for every other sample. This opens only for a rail
 * point behind his own line within 1.6 s. A skater who reaches that catch
 * sooner keeps it. If the goalie already has a strict rail meet, he still has
 * to win goalieFirstToBoardPuck. A crease skate that the one-timer window
 * misses is allowed when nobody else is closer.
 */
export function homeGoalieBehindNetSpot(g: Skater): { tx: number; tz: number } | null {
  if (g.side !== "home" || g.kind !== "goalie") return null;
  if (!boardPassLoose()) return null;
  const samples = boardRailSamples();
  if (!samples) return null;
  // A crease-to-net skate is longer than the one-timer window in railSamplePlayable.
  const skateLate = 1.25;
  let best: { t: number; tx: number; tz: number; late: number } | null = null;
  for (const p of samples) {
    if (p.t > 1.6) break;
    if (!puckBehindOwnNet(g, p.x)) continue;
    const catchPt = railCatchPoint(p);
    const dist = Math.hypot(catchPt.tx - g.x, catchPt.tz - g.z);
    if (dist > 14) continue;
    const late = railCoverTime(dist, true) - p.t;
    if (!railSamplePlayable(g, p, catchPt) && late > skateLate) continue;
    if (!best || p.t < best.t) best = { t: p.t, tx: catchPt.tx, tz: catchPt.tz, late };
  }
  if (!best) return null;
  for (const o of world.skaters) {
    if (o.id === g.id || !canReachBoardRail(o)) continue;
    const late = railCoverTime(Math.hypot(best.tx - o.x, best.tz - o.z), false) - best.t;
    if (late <= best.late) return null;
  }
  const mine = earliestRailMeetT(g, samples);
  if (mine !== null && !goalieFirstToBoardPuck(g)) return null;
  return finishRailSpot(g, best.tx, best.tz);
}

/**
 * Wide of the near post first, then behind the line.
 * skateGoalieTo ignores distance that points behind the goal line, and a
 * straight line from the crease runs into the cage.
 */
export function goalieBehindRoute(g: Skater, tx: number, tz: number): { tx: number; tz: number } {
  const end = goalieOwnEnd(g);
  const mouth = end * GOAL_LINE_X;
  const clear = goaliePostClear(g);
  const side = (Math.sign(tz) || Math.sign(world.puck.z) || Math.sign(g.z) || 1) as 1 | -1;
  const wide = g.z * side >= clear - 0.2;
  const depth = Math.min(chaseRoom(), Math.max(GOAL_D + g.radius + 0.55, (tx - mouth) * end));
  if (!wide && goalieLineDepth(g) < 0.15) {
    return onIce(mouth - end * 0.4, side * (clear + 0.25), g.radius);
  }
  return onIce(mouth + end * depth, side * Math.max(clear, Math.abs(tz)), g.radius);
}

export function goalieRailZone(s: Skater, tx: number, tz: number): boolean {
  const end = goalieOwnEnd(s);
  const mouth = end * GOAL_LINE_X;
  const behind = (tx - mouth) * end;
  const inFront = (mouth - tx) * end;
  if (Math.hypot(tx - s.x, tz - s.z) > 14) return false;
  if (behind >= -0.4 && behind < chaseRoom() + 1.2) return true;
  return inFront >= -0.5 && inFront < BLUE_X + 8;
}

/**
 * True when this goalie meets the rail sooner than every other skater.
 * A tie stays in the crease. The clock is railCoverTime, same as the skater chase.
 */
export function goalieFirstToBoardPuck(g: Skater): boolean {
  const samples = boardRailSamples();
  if (!samples) return false;
  const mine = earliestRailMeetT(g, samples);
  if (mine === null) return false;
  for (const o of world.skaters) {
    if (o.id === g.id || !canReachBoardRail(o)) continue;
    const theirs = earliestRailMeetT(o, samples);
    if (theirs !== null && theirs <= mine) return false;
  }
  return true;
}

/** Attacking-zone rims are refused. Other board pucks require the goalie to be first. */
export function goalieMayChaseBoard(g: Skater): boolean {
  if (!boardPassLoose()) return true;
  if (boardPassRemainsInAttackingZone()) return false;
  return goalieFirstToBoardPuck(g);
}

/** One turnToward. Matches the old crease rate. */
const GOALIE_YAW_RATE = 7;
/** Blocker board offset already used by onBlockerSave. Bias uses this reach. */
const GOALIE_YAW_REACH = 0.42;
const GOALIE_YAW_BIAS_MAX = 0.35;
/** Lateral deadzone so a puck on the chest does not flip the open side. */
const GOALIE_YAW_DEAD = 0.12;

function wrapPi(d: number): number {
  let a = d;
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
}

function goalieOnIceX(s: Skater, x: number): boolean {
  const defend = defendDir(s.side);
  const mouth = defend * GOAL_LINE_X;
  return (mouth - x) * defend > -0.35;
}

/**
 * While the shooter still has it, look at the stick blade (the release).
 * meetZ is the same depth compression the crease slide uses, and only
 * stands in when the blade is not up-ice of the goalie.
 */
function goalieOwnedMeet(s: Skater, blade: { x: number; z: number }): { x: number; z: number } {
  const defend = defendDir(s.side);
  const attack = attackDir(s.side);
  const mouth = defend * GOAL_LINE_X;
  const depth = Math.max(0.5, Math.abs(s.x - mouth));
  const along = Math.max(depth, Math.abs(blade.x - mouth));
  const zMax = GOAL_W / 2 - (s.side === "home" ? 0.18 : 0.32);
  const meetZ = Math.max(-zMax, Math.min(zMax, blade.z * (depth / along)));
  if ((blade.x - s.x) * attack > 0.35) return { x: blade.x, z: blade.z };
  return { x: s.x + attack * 1.5, z: meetZ };
}

export function goalieThreatPoint(s: Skater): { x: number; z: number } | null {
  const puck = world.puck;
  const holder = puck.owner !== null ? world.skaters[puck.owner] : null;
  if (holder && holder.side !== s.side && holder.kind !== "goalie" && goalieOnIceX(s, holder.x)) {
    const blade = stickBlade(holder);
    if (goalieOnIceX(s, blade.x)) return goalieOwnedMeet(s, blade);
  }
  if (goalieOnIceX(s, puck.x)) return { x: puck.x, z: puck.z };
  let best = Infinity;
  let found: { x: number; z: number } | null = null;
  for (const o of world.skaters) {
    if (o.side === s.side || o.kind === "goalie" || !goalieOnIceX(s, o.x)) continue;
    const d = Math.hypot(o.x - s.x, o.z - s.z);
    if (d < best) {
      best = d;
      found = o;
    }
  }
  return found;
}

export function goalieThreatYaw(s: Skater): number {
  const rest = faceYaw(s.side);
  const threat = goalieThreatPoint(s);
  if (!threat) {
    goalieYawSide.delete(s.id);
    return rest;
  }
  const dx = threat.x - s.x;
  const dz = threat.z - s.z;
  const dist = Math.hypot(dx, dz);
  const hand = goalieYawHand(s);
  const open = goalieYawOpen(s, hand);
  const blockerDir = attackDir(s.side) > 0 ? 1 : -1;
  const lateral = dz * blockerDir;
  let side = goalieYawSide.get(s.id);
  if (lateral > GOALIE_YAW_DEAD) side = 1;
  else if (lateral < -GOALIE_YAW_DEAD) side = -1;
  if (side === 1 || side === -1) goalieYawSide.set(s.id, side);

  let dYaw: number;
  if (dist < 0.08) {
    dYaw = wrapPi(s.yaw - rest);
  } else {
    const bias =
      hand === 0
        ? 0
        : hand * Math.min(GOALIE_YAW_BIAS_MAX, Math.atan(GOALIE_YAW_REACH / Math.max(dist, 0.45)));
    dYaw = wrapPi(Math.atan2(-dx, -dz) + bias - rest);
  }
  if (dYaw > open) dYaw = open;
  if (dYaw < -open) dYaw = -open;
  // Blocker side stays at or below square. Glove side stays at or above it.
  if (side === 1) dYaw = Math.min(0, dYaw);
  else if (side === -1) dYaw = Math.max(0, dYaw);
  return rest + dYaw;
}

export function faceGoalieThreat(s: Skater, dt: number): void {
  const target = goalieThreatYaw(s);
  s.yaw = turnToward(s.yaw, -Math.sin(target), -Math.cos(target), GOALIE_YAW_RATE, dt);
}

/**
 * Chest stays on the ice side of this goalie's own net.
 * The save hand turns toward the threat. Nothing turns the chest into the cage.
 */
export function orientGoalieOut(s: Skater, dt: number): void {
  if (s.dive > 0 || s.tumble !== 0 || s.stun > 0.08) return;
  if (world.puck.owner === s.id) {
    goalieYawSide.delete(s.id);
    const rest = faceYaw(s.side);
    s.yaw = turnToward(s.yaw, -Math.sin(rest), -Math.cos(rest), GOALIE_YAW_RATE, dt);
    return;
  }
  faceGoalieThreat(s, dt);
}
