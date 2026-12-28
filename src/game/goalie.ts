import { GOALIE_STICK_LEN } from "./goalieStance";
import { simRand } from "./rng";
import {
  BLUE_X,
  CREASE_R,
  FACEOFF_SPOT_Z,
  GOAL_D,
  GOAL_LINE_X,
  GOAL_RED_R,
  GOAL_W,
  resolveCage,
  resolveRink,
  RINK_L,
  segmentHitsCage,
} from "./rink";
import type { GoalieZKind, Puck, Skater, World } from "./sim";

/** Same shape as the private rail sample in sim.ts. That alias is not exported. */
type RailSample = { t: number; x: number; z: number; nx: number; nz: number };
/** Same shape as the private iron threat in sim.ts. That alias is not exported. */
type IronThreat = { kind: "bar" | "post"; z: number; y: number };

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
let PUCK_Y!: number;
let postContact!: (side: 1 | -1) => { zPost: number; y: number } | null;
let barContact!: (side: 1 | -1) => { z: number; y: number } | null;
let ironThreat!: (side: 1 | -1) => IronThreat | null;
let shotMouthCrossZ!: (s: Skater) => number | null;
let limitReleasedCreaseZ!: (s: Skater, proposedZ: number) => number;
let collideSkater!: (s: Skater) => void;
let cpuReleaseSharp!: (x: number, z: number, attack: number) => number;
let releaseCoverPz!: (id: number) => number | null;
let skaterLocal!: (s: Skater, x: number, z: number) => { lx: number; lz: number };
let goalieHandSavePose!: (s: Skater) => "goalieGloveSave" | "goalieBlockerSave" | null;
let ironDefensePose!: (s: Skater) => string | null;
let shotTopCornerHand!: (s: Skater) => "blocker" | "glove" | null;
let goaliePokeCheckPose!: (s: Skater) => boolean;
let goalieZKind!: (s: Skater) => GoalieZKind | null;
let goalieButterflyPose!: (s: Skater) => boolean;
let boardPassLoose!: () => boolean;
let boardRailSamples!: () => RailSample[] | null;
let railCatchPoint!: (p: RailSample) => { tx: number; tz: number };
let railCoverTime!: (dist: number, goalie: boolean) => number;
let railSamplePlayable!: (s: Skater, p: RailSample, catchPt: { tx: number; tz: number }) => boolean;
let canReachBoardRail!: (s: Skater) => boolean;
let earliestRailMeetT!: (s: Skater, samples: RailSample[]) => number | null;
let finishRailSpot!: (s: Skater, tx: number, tz: number) => { tx: number; tz: number };
let boardPassRemainsInAttackingZone!: () => boolean;
let integrateSkater!: (
  s: Skater,
  wx: number,
  wz: number,
  mag: number,
  burst: boolean,
  dt: number,
) => void;
let keepInBowl!: (s: Skater) => void;
let noteAiTarget!: (
  id: number,
  x: number,
  z: number,
  effort: number,
  burst: boolean,
  reason: string,
  interceptT: number | null,
  interceptPos: { x: number; z: number } | null,
  primary?: boolean,
) => void;
let ontoPassPuck!: (s: Skater) => { x: number; z: number; late: number; t: number };
let retrieveAroundNet!: (s: Skater, puck: Puck, end: 1 | -1) => { tx: number; tz: number };
let GOALIE_HOLD!: number;
let PASS_FULL_HOLD!: number;
let SAUCE_FULL_HOLD!: number;
let SHOT_FULL_HOLD!: number;
let nearestFoe!: (s: Skater) => { d: number; foe: Skater | null };
let opposingGoalie!: (side: "home" | "away") => boolean;
let clearPassTarget!: (from: Skater, ax: number, az: number, aimed: boolean) => Skater | null;
let doGoalieOutlet!: (
  s: Skater,
  mx: number,
  my: number,
  saucer: boolean,
  fromUser?: boolean,
) => void;
let withChargedPass!: (
  holdS: number,
  saucer: boolean,
  sauceHoldS: number,
  fire: () => void,
  goalie?: boolean,
  clear?: boolean,
) => void;
let tapePass!: (s: Skater, mate: Skater, saucer: boolean, receiveY?: number) => boolean;
let freeAimToLane!: (
  s: Skater,
  ax: number,
  az: number,
  saucer: boolean,
  keepLane?: boolean,
) => void;
let rideDir!: (nx: number, nz: number, ax: number, az: number, attack: number) => 1 | -1;
let launchGlassRide!: (
  s: Skater,
  ax: number,
  az: number,
  nx: number,
  nz: number,
  dir: 1 | -1,
) => void;
let goalieLengthPlay!: (
  s: Skater,
  play: { flip: boolean; bank: -1 | 0 | 1; high: boolean },
  registerShot?: boolean,
) => void;
let goalieShotChargeMps!: (holdS: number) => number;
let goalieSkateCap!: (s: Skater) => number;
let pausePassChainHold!: (id: number) => void;
let stopPassChainHold!: (id: number) => void;
let noteGoaliePlayRelease!: (s: Skater) => void;
let shootoutBlocksPuckPlay!: () => boolean;
let goaliePuckHold!: (s: Skater) => { x: number; z: number };
let noteUserPossession!: (nextOwner: number | null) => void;
let noteControl!: (s: Skater, via: "play" | "receive") => void;
let noteChainReception!: (s: Skater) => void;
let readPassReleaseIce!: () => boolean;
let readPassReleaseAt!: () => number;
let readPassReleaseCharge!: () => number;
let readChargedPassPower!: () => number | null;
let writeChargedPassPower!: (power: number | null) => void;
let periodEndLive!: () => boolean;
let shotAtThisNet!: (side: 1 | -1) => boolean;
let noteRelease!: (how: "poke", s: Skater, pin?: boolean) => void;
let launchPuck!: (s: Skater, vx: number, vz: number, vy?: number) => void;
let failShootoutRebound!: () => void;
let glassRideLive!: () => boolean;
let goalieStickLoose!: (id: number) => boolean;
let markGoalieStickLoose!: (id: number) => void;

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
  PUCK_Y: number;
  postContact: (side: 1 | -1) => { zPost: number; y: number } | null;
  barContact: (side: 1 | -1) => { z: number; y: number } | null;
  ironThreat: (side: 1 | -1) => IronThreat | null;
  shotMouthCrossZ: (s: Skater) => number | null;
  limitReleasedCreaseZ: (s: Skater, proposedZ: number) => number;
  collideSkater: (s: Skater) => void;
  cpuReleaseSharp: (x: number, z: number, attack: number) => number;
  releaseCoverPz: (id: number) => number | null;
  skaterLocal: (s: Skater, x: number, z: number) => { lx: number; lz: number };
  goalieHandSavePose: (s: Skater) => "goalieGloveSave" | "goalieBlockerSave" | null;
  ironDefensePose: (s: Skater) => string | null;
  shotTopCornerHand: (s: Skater) => "blocker" | "glove" | null;
  goaliePokeCheckPose: (s: Skater) => boolean;
  goalieZKind: (s: Skater) => GoalieZKind | null;
  goalieButterflyPose: (s: Skater) => boolean;
  boardPassLoose: () => boolean;
  boardRailSamples: () => RailSample[] | null;
  railCatchPoint: (p: RailSample) => { tx: number; tz: number };
  railCoverTime: (dist: number, goalie: boolean) => number;
  railSamplePlayable: (s: Skater, p: RailSample, catchPt: { tx: number; tz: number }) => boolean;
  canReachBoardRail: (s: Skater) => boolean;
  earliestRailMeetT: (s: Skater, samples: RailSample[]) => number | null;
  finishRailSpot: (s: Skater, tx: number, tz: number) => { tx: number; tz: number };
  boardPassRemainsInAttackingZone: () => boolean;
  integrateSkater: (
    s: Skater,
    wx: number,
    wz: number,
    mag: number,
    burst: boolean,
    dt: number,
  ) => void;
  keepInBowl: (s: Skater) => void;
  noteAiTarget: (
    id: number,
    x: number,
    z: number,
    effort: number,
    burst: boolean,
    reason: string,
    interceptT: number | null,
    interceptPos: { x: number; z: number } | null,
    primary?: boolean,
  ) => void;
  ontoPassPuck: (s: Skater) => { x: number; z: number; late: number; t: number };
  retrieveAroundNet: (s: Skater, puck: Puck, end: 1 | -1) => { tx: number; tz: number };
  GOALIE_HOLD: number;
  PASS_FULL_HOLD: number;
  SAUCE_FULL_HOLD: number;
  SHOT_FULL_HOLD: number;
  nearestFoe: (s: Skater) => { d: number; foe: Skater | null };
  opposingGoalie: (side: "home" | "away") => boolean;
  clearPassTarget: (from: Skater, ax: number, az: number, aimed: boolean) => Skater | null;
  doGoalieOutlet: (s: Skater, mx: number, my: number, saucer: boolean, fromUser?: boolean) => void;
  withChargedPass: (
    holdS: number,
    saucer: boolean,
    sauceHoldS: number,
    fire: () => void,
    goalie?: boolean,
    clear?: boolean,
  ) => void;
  tapePass: (s: Skater, mate: Skater, saucer: boolean, receiveY?: number) => boolean;
  freeAimToLane: (s: Skater, ax: number, az: number, saucer: boolean, keepLane?: boolean) => void;
  rideDir: (nx: number, nz: number, ax: number, az: number, attack: number) => 1 | -1;
  launchGlassRide: (s: Skater, ax: number, az: number, nx: number, nz: number, dir: 1 | -1) => void;
  goalieLengthPlay: (
    s: Skater,
    play: { flip: boolean; bank: -1 | 0 | 1; high: boolean },
    registerShot?: boolean,
  ) => void;
  goalieShotChargeMps: (holdS: number) => number;
  goalieSkateCap: (s: Skater) => number;
  pausePassChainHold: (id: number) => void;
  stopPassChainHold: (id: number) => void;
  noteGoaliePlayRelease: (s: Skater) => void;
  shootoutBlocksPuckPlay: () => boolean;
  goaliePuckHold: (s: Skater) => { x: number; z: number };
  noteUserPossession: (nextOwner: number | null) => void;
  noteControl: (s: Skater, via: "play" | "receive") => void;
  noteChainReception: (s: Skater) => void;
  readPassReleaseIce: () => boolean;
  readPassReleaseAt: () => number;
  readPassReleaseCharge: () => number;
  readChargedPassPower: () => number | null;
  writeChargedPassPower: (power: number | null) => void;
  periodEndLive: () => boolean;
  shotAtThisNet: (side: 1 | -1) => boolean;
  noteRelease: (how: "poke", s: Skater, pin?: boolean) => void;
  launchPuck: (s: Skater, vx: number, vz: number, vy?: number) => void;
  failShootoutRebound: () => void;
  glassRideLive: () => boolean;
  goalieStickLoose: (id: number) => boolean;
  markGoalieStickLoose: (id: number) => void;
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
  PUCK_Y = bind.PUCK_Y;
  postContact = bind.postContact;
  barContact = bind.barContact;
  ironThreat = bind.ironThreat;
  shotMouthCrossZ = bind.shotMouthCrossZ;
  limitReleasedCreaseZ = bind.limitReleasedCreaseZ;
  collideSkater = bind.collideSkater;
  cpuReleaseSharp = bind.cpuReleaseSharp;
  releaseCoverPz = bind.releaseCoverPz;
  skaterLocal = bind.skaterLocal;
  goalieHandSavePose = bind.goalieHandSavePose;
  ironDefensePose = bind.ironDefensePose;
  shotTopCornerHand = bind.shotTopCornerHand;
  goaliePokeCheckPose = bind.goaliePokeCheckPose;
  goalieZKind = bind.goalieZKind;
  goalieButterflyPose = bind.goalieButterflyPose;
  boardPassLoose = bind.boardPassLoose;
  boardRailSamples = bind.boardRailSamples;
  railCatchPoint = bind.railCatchPoint;
  railCoverTime = bind.railCoverTime;
  railSamplePlayable = bind.railSamplePlayable;
  canReachBoardRail = bind.canReachBoardRail;
  earliestRailMeetT = bind.earliestRailMeetT;
  finishRailSpot = bind.finishRailSpot;
  boardPassRemainsInAttackingZone = bind.boardPassRemainsInAttackingZone;
  integrateSkater = bind.integrateSkater;
  keepInBowl = bind.keepInBowl;
  noteAiTarget = bind.noteAiTarget;
  ontoPassPuck = bind.ontoPassPuck;
  retrieveAroundNet = bind.retrieveAroundNet;
  GOALIE_HOLD = bind.GOALIE_HOLD;
  PASS_FULL_HOLD = bind.PASS_FULL_HOLD;
  SAUCE_FULL_HOLD = bind.SAUCE_FULL_HOLD;
  SHOT_FULL_HOLD = bind.SHOT_FULL_HOLD;
  nearestFoe = bind.nearestFoe;
  opposingGoalie = bind.opposingGoalie;
  clearPassTarget = bind.clearPassTarget;
  doGoalieOutlet = bind.doGoalieOutlet;
  withChargedPass = bind.withChargedPass;
  tapePass = bind.tapePass;
  freeAimToLane = bind.freeAimToLane;
  rideDir = bind.rideDir;
  launchGlassRide = bind.launchGlassRide;
  goalieLengthPlay = bind.goalieLengthPlay;
  goalieShotChargeMps = bind.goalieShotChargeMps;
  goalieSkateCap = bind.goalieSkateCap;
  pausePassChainHold = bind.pausePassChainHold;
  stopPassChainHold = bind.stopPassChainHold;
  noteGoaliePlayRelease = bind.noteGoaliePlayRelease;
  shootoutBlocksPuckPlay = bind.shootoutBlocksPuckPlay;
  goaliePuckHold = bind.goaliePuckHold;
  noteUserPossession = bind.noteUserPossession;
  noteControl = bind.noteControl;
  noteChainReception = bind.noteChainReception;
  readPassReleaseIce = bind.readPassReleaseIce;
  readPassReleaseAt = bind.readPassReleaseAt;
  readPassReleaseCharge = bind.readPassReleaseCharge;
  readChargedPassPower = bind.readChargedPassPower;
  writeChargedPassPower = bind.writeChargedPassPower;
  periodEndLive = bind.periodEndLive;
  shotAtThisNet = bind.shotAtThisNet;
  noteRelease = bind.noteRelease;
  launchPuck = bind.launchPuck;
  failShootoutRebound = bind.failShootoutRebound;
  glassRideLive = bind.glassRideLive;
  goalieStickLoose = bind.goalieStickLoose;
  markGoalieStickLoose = bind.markGoalieStickLoose;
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

/** Time the goalie first sat behind his own goal line. Cleared once he is out. */
export const goalieBehindSince = new Map<number, number>();
/** After the end-line shove, skate home before chasing behind the net again. */
export const goalieNetEscape = new Set<number>();
const GOALIE_END_HOLD = 1.05;

/** Boards side of the near post, just in front of the goal line. */
function shoveGoalieBoardsSide(s: Skater): void {
  const end = goalieOwnEnd(s);
  const mouth = end * GOAL_LINE_X;
  const side = (Math.sign(s.z) || Math.sign(world.puck.z) || 1) as 1 | -1;
  const ice = resolveRink(mouth - end * 0.5, side * (goaliePostClear(s) + 0.4), s.radius);
  s.x = ice.x;
  s.z = ice.z;
  const cage = resolveCage(s.x, s.z, s.radius, true);
  if (cage.hit) {
    const again = resolveRink(cage.x, cage.z, s.radius);
    s.x = again.x;
    s.z = again.z;
  }
  s.vx = 0;
  s.vz = 0;
}

export function goalieOnPuckBehind(s: Skater): boolean {
  const puck = world.puck;
  if (puck.owner === s.id) return true;
  if (puck.owner !== null || world.stoppage || world.faceoff) return false;
  const end = goalieOwnEnd(s);
  if (puck.x * end <= GOAL_LINE_X - 0.08) return false;
  if (Math.hypot(puck.x - s.x, puck.z - s.z) > 1.7) return false;
  return !resolveCage(s.x, s.z, s.radius, true).hit;
}

/** True when he should abandon the net and skate to the crease. */
export function keepGoalieOffNet(s: Skater, allowShove: boolean): boolean {
  if (s.kind !== "goalie") return false;
  const down = s.stun > 0.18 || s.struck > 0.18 || s.tumble !== 0;
  const behind = goalieLineDepth(s) > 0.05;
  if (!behind) {
    goalieBehindSince.delete(s.id);
    if (!down && goalieNetEscape.has(s.id) && !goalieOutOfCrease(s)) goalieNetEscape.delete(s.id);
  } else if (!down && goalieOnPuckBehind(s)) {
    goalieBehindSince.delete(s.id);
  } else if (!goalieBehindSince.has(s.id)) {
    goalieBehindSince.set(s.id, world.time);
  }
  const since = goalieBehindSince.get(s.id);
  const held = behind && since !== undefined ? world.time - since : 0;
  const mayShove =
    allowShove &&
    !down &&
    behind &&
    held >= GOALIE_END_HOLD &&
    !(world.whistle === "goal" && world.stoppageT < 1.22) &&
    !(world.faceoff && world.faceoffPhase !== "live");
  if (mayShove) {
    shoveGoalieBoardsSide(s);
    goalieBehindSince.delete(s.id);
    goalieNetEscape.add(s.id);
  }
  if (down) return false;
  return goalieNetEscape.has(s.id);
}

/**
 * Loose-puck skates stop at the tops of the two end-zone circles.
 * Behind the goal line is a net retrieve and is left alone.
 * A puck already in the old near-net bubble may still be wider than the dots.
 */
export function clampGoalieLooseSkate(s: Skater, tx: number, tz: number): { x: number; z: number } {
  const end = defendDir(s.side);
  const mouth = end * GOAL_LINE_X;
  const attack = attackDir(s.side);
  const from = (tx - mouth) * attack;
  if (from < 0.08) return { x: tx, z: tz };
  const top = goalieCircleTop();
  const x = from > top ? mouth + attack * top : tx;
  const puck = world.puck;
  const wideNear =
    Math.abs(puck.z) > FACEOFF_SPOT_Z + 0.05 &&
    Math.hypot(puck.x - mouth, puck.z) < 7.5 &&
    puck.x * end > BLUE_X - 2.5;
  if (wideNear) return { x, z: tz };
  const side = FACEOFF_SPOT_Z;
  const z = tz > side ? side : tz < -side ? -side : tz;
  return { x, z };
}

export function goalieRetrievePoint(s: Skater): { x: number; z: number } {
  const end = (defendDir(s.side) >= 0 ? 1 : -1) as 1 | -1;
  const at = retrieveAroundNet(s, world.puck, end);
  return clampGoalieLooseSkate(s, at.tx, at.tz);
}

export function skateGoalieTo(s: Skater, tx: number, tz: number, dt: number): void {
  const mouth = defendDir(s.side) * GOAL_LINE_X;
  const attack = attackDir(s.side);
  const top = goalieCircleTop();
  let aimX = tx;
  let goalFrom = (aimX - mouth) * attack;
  if (goalFrom > top) {
    aimX = mouth + attack * top;
    goalFrom = top;
  }
  const aimZ = tz;
  const dx = aimX - s.x;
  const dz = aimZ - s.z;
  const d = Math.hypot(dx, dz) || 1;
  const here = (s.x - mouth) * attack;
  const room = Math.hypot(Math.max(0, goalFrom - here), aimZ - s.z);
  let mag = d < 0.28 ? 0 : 1;
  if (room < 1.35) mag = Math.min(mag, Math.max(0, room / 1.35));
  const loose = world.puck.owner === null;
  noteAiTarget(
    s.id,
    aimX,
    aimZ,
    mag,
    goalieOutOfCrease(s),
    loose ? "chase_current" : "support_lane",
    loose ? ontoPassPuck(s).t : null,
    loose ? { x: aimX, z: aimZ } : null,
  );
  integrateSkater(s, dx / d, dz / d, mag, goalieOutOfCrease(s), dt);
  const after = (s.x - mouth) * attack;
  if (goalFrom >= top - 0.08 && after > goalFrom) {
    s.x = mouth + attack * goalFrom;
    const out = s.vx * attack;
    if (out > 0) s.vx -= attack * out;
  }
  if (Math.abs(Math.abs(aimZ) - FACEOFF_SPOT_Z) <= 0.04 && Math.abs(s.z) > FACEOFF_SPOT_Z) {
    const sign = Math.sign(s.z) || Math.sign(aimZ) || 1;
    s.z = sign * FACEOFF_SPOT_Z;
    if (s.vz * sign > 0) s.vz = 0;
  }
  orientGoalieOut(s, dt);
  keepInBowl(s);
}

export function skateGoalieBehind(g: Skater, tx: number, tz: number, dt: number): void {
  const via = goalieBehindRoute(g, tx, tz);
  const dx = via.tx - g.x;
  const dz = via.tz - g.z;
  const d = Math.hypot(dx, dz) || 1;
  const behindMag = d < 0.35 ? 0.45 : 1;
  noteAiTarget(g.id, via.tx, via.tz, behindMag, true, "chase_current", null, {
    x: via.tx,
    z: via.tz,
  });
  integrateSkater(g, dx / d, dz / d, behindMag, true, dt);
  orientGoalieOut(g, dt);
  keepInBowl(g);
}

export function chaseDumpIn(s: Skater, dt: number): boolean {
  if (s.side !== "home" || s.id === world.userId) return false;
  if (world.whistle || world.faceoff) return false;
  const puck = world.puck;
  if (puck.owner !== null) return false;
  const spd = Math.hypot(puck.vx, puck.vz);
  const def = defendDir("home");
  if (spd > 13.2 && puck.vx * def > 6.5 && Math.abs(puck.z) < 2.4) return false;
  const inHome = puck.x * def > BLUE_X - 5;
  const comingHome = puck.vx * def > 2 && puck.x * def > -8;
  if (!inHome && !comingHome) return false;
  if (puck.x * def > GOAL_LINE_X - 0.08) {
    const behindNet = homeGoalieBehindNetSpot(s);
    if (!behindNet) return false;
    skateGoalieBehind(s, behindNet.tx, behindNet.tz, dt);
    return true;
  }
  if (goalieFromLine("home", puck.x) > goalieCircleTop() + 0.05) return false;
  const lookX = puck.x + puck.vx * 0.28;
  const lookZ = puck.z + puck.vz * 0.28;
  if (boardPassLoose()) {
    if (!goalieMayChaseBoard(s)) return false;
  } else {
    const gD = Math.hypot(s.x - lookX, s.z - lookZ);
    const gEta = gD / 6.6;
    let awayEta = 99;
    for (const o of world.skaters) {
      if (o.side !== "away" || o.kind === "goalie") continue;
      const d = Math.hypot(o.x - lookX, o.z - lookZ);
      const closing = 10.8 + Math.hypot(o.vx, o.vz) * 0.12;
      const eta = d / Math.max(2.4, closing);
      if (eta < awayEta) awayEta = eta;
    }
    if (gEta + 0.38 >= awayEta) return false;
  }
  skateGoalieTo(s, lookX, lookZ, dt);
  return true;
}

export function goalieGlovePuck(s: Skater): { x: number; y: number; z: number } {
  const yaw = s.yaw + Math.PI;
  const c = Math.cos(yaw);
  const si = Math.sin(yaw);
  if (s.coverPose > 0.35 && s.gloveFlash <= 0.12) {
    const lz = 0.34;
    return {
      x: s.x + lz * si,
      y: PUCK_Y,
      z: s.z + lz * c,
    };
  }
  const flash = Math.max(0, s.gloveFlash);
  const up = flash > 0.55 ? 1 : flash > 0.12 ? (flash - 0.12) / 0.43 : 0;
  // Catcher is body +X. Home yaw −π/2 (mesh π/2) puts that at world −Z.
  const lx = 0.5;
  const ly = 0.58 + up * 1.02;
  const lz = 0.26 + up * 0.1;
  return {
    x: s.x + lx * c + lz * si,
    y: ly,
    z: s.z - lx * si + lz * c,
  };
}

export function updateCoverPose(dt: number): void {
  const puck = world.puck;
  for (const s of world.skaters) {
    if (s.kind !== "goalie") {
      s.coverPose = 0;
      continue;
    }
    if (s.gloveFlash > 0) s.gloveFlash = Math.max(0, s.gloveFlash - dt);
    if (s.celebrate > 0.05 && world.whistle === "goal" && world.goalSide === s.side) {
      const ck = 1 - Math.exp(-10 * dt);
      s.coverPose += (0 - s.coverPose) * ck;
      if (s.coverPose < 0.01) s.coverPose = 0;
      updateGoaliePads(s, dt);
      continue;
    }
    const holding = puck.owner === s.id;
    const crash = creaseCrash(s);
    const moving = Math.hypot(s.vx, s.vz) > 1.5;
    const scoredOn = world.whistle === "goal" && !!world.goalSide && s.side !== world.goalSide;
    const coverZone = goalieDefendZone(s.side, puck.x);
    const freezeHold = coverZone && holding && !moving && (s.side === "home" || crash <= 2.15);
    const nearLoose =
      coverZone &&
      !scoredOn &&
      puck.owner === null &&
      world.coverT > 0.12 &&
      Math.hypot(s.x - puck.x, s.z - puck.z) < 1.15;
    const whistleCover =
      world.stoppage && world.whistle === "cover" && Math.hypot(s.x - puck.x, s.z - puck.z) < 2.6;
    const flashing = s.gloveFlash > 0.12;
    const scooping = scoredOn && world.stoppageT < 1.28;
    const want = scooping
      ? world.stoppageT < 0.95
        ? 1
        : Math.max(0.14, 1 - (world.stoppageT - 0.95) * 2.2)
      : scoredOn || flashing
        ? 0
        : freezeHold || nearLoose || whistleCover
          ? 1
          : 0;
    const k = 1 - Math.exp(-(scoredOn ? 5.5 : want > 0.5 ? 11 : 7) * dt);
    s.coverPose += (want - s.coverPose) * k;
    if (s.coverPose < 0.01) s.coverPose = 0;
    updateGoaliePads(s, dt);
  }
}

export function updateGoaliePads(s: Skater, dt: number): void {
  if (s.celebrate > 0.05 && world.whistle === "goal" && s.side === world.goalSide) {
    const stand = 0.18;
    const pkUp = 1 - Math.exp(-6 * dt);
    s.lPad += (stand - s.lPad) * pkUp;
    s.rPad += (stand - s.rPad) * pkUp;
    s.lean += (0.02 - s.lean) * pkUp;
    return;
  }
  const puck = world.puck;
  const side = defendDir(s.side);
  const netX = side * GOAL_LINE_X;
  const towardCenter = -side * (puck.x - netX);
  const zone = GOAL_LINE_X - BLUE_X;
  const inMyEnd = towardCenter > -1.2 && towardCenter < zone + 1.4;
  const past = (puck.x - netX) * side;
  const nearEnd =
    past > -0.55 &&
    Math.abs(puck.x - netX) < 4.6 &&
    (Math.abs(puck.z) > GOAL_W / 2 - 0.12 || past > 0.04);
  let lWant = 15 / 90;
  let rWant = 15 / 90;
  let leanWant = 0.08;
  if (world.whistle === "offside") {
    const idle = 15 / 90;
    const pk = 1 - Math.exp(-3.1 * dt);
    s.lPad += (idle - s.lPad) * pk;
    s.rPad += (idle - s.rPad) * pk;
    s.lean += (0.08 - s.lean) * pk;
    return;
  }
  if (world.whistle === "goal" && world.goalSide && s.side !== world.goalSide) {
    if (world.stoppageT < 1.08) {
      lWant = 0.52;
      rWant = 0.52;
      leanWant = 0.34;
    } else {
      lWant = 15 / 90;
      rWant = 15 / 90;
      leanWant = 0.1;
    }
    const pkUp = 1 - Math.exp(-5.2 * dt);
    s.lPad += (lWant - s.lPad) * pkUp;
    s.rPad += (rWant - s.rPad) * pkUp;
    s.lean += (leanWant - s.lean) * pkUp;
    return;
  }
  const postPlay = postContact(goalieOwnEnd(s));
  const barPlay = postPlay ? null : barContact(goalieOwnEnd(s));
  if (postPlay && s.tumble === 0 && s.struck <= 0.18) {
    const onBlocker = (Math.sign(postPlay.zPost) || 1) === (attackDir(s.side) > 0 ? 1 : -1);
    lWant = onBlocker ? 0.62 : 0.24;
    rWant = onBlocker ? 0.24 : 0.62;
    leanWant = 0.3;
  } else if (barPlay && s.tumble === 0 && s.struck <= 0.18) {
    lWant = 0.55;
    rWant = 0.55;
    leanWant = 0.3;
  } else if (s.coverPose > 0.35) {
    lWant = 0.52;
    rWant = 0.52;
    leanWant = 0.28;
  } else if (nearEnd) {
    const left = puck.z < s.z;
    lWant = left ? 0.48 : 0.18;
    rWant = left ? 0.18 : 0.48;
    leanWant = 0.24;
  } else if (inMyEnd) {
    const d = Math.hypot(puck.x - s.x, puck.z - s.z);
    const shot = puck.owner === null && Math.hypot(puck.vx, puck.vz) > 8;
    let spread = 15 / 90;
    if (d < 8) spread = 15 / 90 + (1 - d / 8) * 0.28;
    if (d < 3.2) spread = Math.max(spread, 0.38);
    if (shot) spread = Math.max(spread, 0.42);
    const bias = Math.max(-0.12, Math.min(0.12, (puck.z - s.z) * 0.18));
    lWant = Math.max(15 / 90, Math.min(0.52, spread - bias));
    rWant = Math.max(15 / 90, Math.min(0.52, spread + bias));
    leanWant = 0.12 + spread * 0.16;
  }
  const pk = 1 - Math.exp(-3.1 * dt);
  s.lPad += (lWant - s.lPad) * pk;
  s.rPad += (rWant - s.rPad) * pk;
  s.lean += (leanWant + s.coverPose * 0.12 - s.lean) * pk;
}

/** Butterfly and poke stay nearly square. Upright hands may open to the cage guard. */
const GOALIE_YAW_SQUARE = 0.45;

/**
 * Save facing.
 * faceYaw for attack +X is −π/2. heading (−sin yaw, −cos yaw) is then world +X.
 * Increasing yaw turns that heading toward world −Z, the glove (body +X).
 * Attack −X is the mirror: +π/2 faces −X, and increasing yaw still opens the glove.
 * Blocker bias is the negative delta. The ±π/2 clamp is the old cage guard.
 */
export function goalieYawHand(s: Skater): 1 | -1 | 0 {
  const manual = goalieHandSavePose(s);
  if (manual === "goalieGloveSave") return 1;
  if (manual === "goalieBlockerSave") return -1;
  const iron = ironDefensePose(s);
  if (iron === "goalieUprightGlove" || iron === "goalieGloveSave") return 1;
  if (iron === "goalieUprightBlocker" || iron === "goalieBlockerSave") return -1;
  const corner = shotTopCornerHand(s);
  if (corner === "glove") return 1;
  if (corner === "blocker") return -1;
  return 0;
}

export function goalieYawOpen(s: Skater, hand: 1 | -1 | 0): number {
  if (hand !== 0) return Math.PI / 2;
  if (goaliePokeCheckPose(s)) return GOALIE_YAW_SQUARE;
  if (goalieZKind(s) === "butterfly" || goalieButterflyPose(s)) return GOALIE_YAW_SQUARE;
  return Math.PI / 2;
}

/**
 * Latched at the dive press so the slide can turn yaw without flipping the pose.
 * skaterLocal +X is the goalie's left. Facing +X (yaw −π/2), world +Z is lx −1,
 * the blocker side. goalieDivingStickSave leans left (body x > 0).
 * goalieDivingGloveSave leans right, onto the blocker.
 */
export const goalieDiveSave = new Map<number, "goalieDivingStickSave" | "goalieDivingGloveSave">();

export function goalieDivePoseFor(
  s: Skater,
  dx: number,
  dz: number,
): "goalieDivingStickSave" | "goalieDivingGloveSave" {
  let lx = 0;
  if (Math.hypot(dx, dz) > 0.05) lx = skaterLocal(s, s.x + dx, s.z + dz).lx;
  if (Math.abs(lx) < 0.08) lx = skaterLocal(s, world.puck.x, world.puck.z).lx;
  return lx >= 0 ? "goalieDivingStickSave" : "goalieDivingGloveSave";
}

export function noteGoalieDiveSide(s: Skater, dx: number, dz: number): void {
  goalieDiveSave.set(s.id, goalieDivePoseFor(s, dx, dz));
}

/** Pose for a goalie whose dive is already running. */
export function goalieDiveSavePose(s: Skater): "goalieDivingStickSave" | "goalieDivingGloveSave" {
  const held = goalieDiveSave.get(s.id);
  if (held) return held;
  const posed = goalieDivePoseFor(s, s.vx, s.vz);
  goalieDiveSave.set(s.id, posed);
  return posed;
}

/** Where the pad stacks on a post: body just inside the pipe, still in front of the line. */
export function postSaveAnchor(g: Skater, zPost: number): { x: number; z: number } {
  const end = goalieOwnEnd(g);
  const mouth = end * GOAL_LINE_X;
  const pad = 0.36 * (g.side === "home" ? 1.22 : 0.88);
  const sign = Math.sign(zPost) || 1;
  const z = sign * Math.min(Math.abs(zPost) - pad, GOAL_W / 2 - 0.08);
  return { x: mouth - end * 0.62, z };
}

/** Home seal speed. Away is a tenth slower and still reaches the anchor. */
function ironSlideRate(s: Skater): number {
  return s.side === "home" ? 7.2 : 7.1;
}

/** Butterfly or slide onto the post. Does not stop because the puck will ding. */
export function slideGoalieToPost(s: Skater, zPost: number, dt: number): void {
  const spot = postSaveAnchor(s, zPost);
  spot.z = limitReleasedCreaseZ(s, spot.z);
  const dx = spot.x - s.x;
  const dz = spot.z - s.z;
  const dist = Math.hypot(dx, dz);
  const rate = ironSlideRate(s);
  const step = Math.min(dist, rate * dt);
  if (dist > 1e-5) {
    s.x += (dx / dist) * step;
    s.z += (dz / dist) * step;
  }
  s.trackZ = spot.z;
  s.trackVz = 0;
  s.vx = 0;
  s.vz = 0;
  s.lean = 0.26;
  const onBlocker = (Math.sign(zPost) || 1) === (attackDir(s.side) > 0 ? 1 : -1);
  if (onBlocker) {
    s.lPad = Math.max(s.lPad, 0.62);
    s.poke = Math.max(s.poke, 0.46);
  } else {
    s.rPad = Math.max(s.rPad, 0.62);
  }
  collideSkater(s);
  faceGoalieThreat(s, dt);
}

/**
 * Body just in front of the crossbar, inside the posts.
 * Same depth as the post stack: not clamped to crease zMax.
 */
function barSaveAnchor(g: Skater, zBar: number): { x: number; z: number } {
  const end = goalieOwnEnd(g);
  const mouth = end * GOAL_LINE_X;
  const hw = GOAL_W / 2 - 0.2;
  const z = Math.max(-hw, Math.min(hw, zBar));
  return { x: mouth - end * 0.62, z };
}

/** Slide onto the crossbar. No poke: that flare must not beat the inbound save. */
export function slideGoalieToBar(s: Skater, zBar: number, dt: number): void {
  const spot = barSaveAnchor(s, zBar);
  spot.z = limitReleasedCreaseZ(s, spot.z);
  const dx = spot.x - s.x;
  const dz = spot.z - s.z;
  const dist = Math.hypot(dx, dz);
  const rate = ironSlideRate(s);
  const step = Math.min(dist, rate * dt);
  if (dist > 1e-5) {
    s.x += (dx / dist) * step;
    s.z += (dz / dist) * step;
  }
  s.trackZ = spot.z;
  s.trackVz = 0;
  s.vx = 0;
  s.vz = 0;
  s.lean = 0.26;
  s.lPad = Math.max(s.lPad, 0.55);
  s.rPad = Math.max(s.rPad, 0.55);
  collideSkater(s);
  faceGoalieThreat(s, dt);
}

/**
 * Post seal is only for a sharp near-post look.
 * Ordinary angles, far-post threats, and centered releases fall through
 * to mouth tracking (intercept / release cover).
 * Bar threats are unaffected.
 */
function nearPostSealAllowed(s: Skater, threat: IronThreat): boolean {
  if (threat.kind !== "post") return false;
  const puck = world.puck;
  const end = goalieOwnEnd(s);
  const attack = -end;

  const stored = releaseCoverPz(s.id);
  const releaseZ = stored === null ? puck.z : stored;
  const releaseSide = Math.sign(releaseZ) || 0;
  if (releaseSide === 0) return false;

  // Near post only.
  if (Math.sign(threat.z) !== releaseSide) return false;

  // Sharp: large angle off the goal line, or close to the end line.
  const sharp = cpuReleaseSharp(puck.x, releaseZ, attack);
  const fromLine = (end * GOAL_LINE_X - puck.x) * end;
  const closeToEnd = fromLine < 2.5;
  if (sharp < 0.45 && !closeToEnd) return false;

  return true;
}

/** Post or bar seal for either goalie. A clear miss returns false and leaves him alone. */
export function sealIronThreat(s: Skater, dt: number): boolean {
  if (s.kind !== "goalie") return false;
  if (s.stun > 0.04 || s.struck > 0.18 || s.tumble !== 0) return false;
  const ironPlay = ironThreat(goalieOwnEnd(s));
  if (!ironPlay) return false;
  // Only a sharp near-post look may seal. Everything else guards the mouth.
  if (ironPlay.kind === "post" && !nearPostSealAllowed(s, ironPlay)) return false;
  // One-timers: the forward sweep can latch a post the shot never meets.
  // A crossing on the other post, or well inside, is a false seal.
  if (ironPlay.kind === "post") {
    const cross = shotMouthCrossZ(s);
    if (cross !== null) {
      const opposite = Math.sign(cross) !== Math.sign(ironPlay.z) && Math.abs(cross) > 0.18;
      const wellInside = Math.abs(cross) < GOAL_W / 2 - 0.22 && Math.abs(cross - ironPlay.z) > 0.28;
      if (opposite || wellInside) return false;
    }
  }
  s.dive = 0;
  goalieDiveSave.delete(s.id);
  if (ironPlay.kind === "post") slideGoalieToPost(s, ironPlay.z, dt);
  else slideGoalieToBar(s, ironPlay.z, dt);
  return true;
}

/** Loose-play roll for one look. resetWorld, dropSkater, and rewriteSkaterId still touch it. */
export const playLooseMem = new Map<number, { key: string; yes: boolean }>();

function etaToSpot(s: Skater, x: number, z: number): number {
  const d = Math.hypot(s.x - x, s.z - z);
  const spd = Math.max(7.5, Math.hypot(s.vx, s.vz));
  return d / spd;
}

function attackerPressingNet(g: Skater): boolean {
  const end = defendDir(g.side);
  const mouth = end * GOAL_LINE_X;
  for (const o of world.skaters) {
    if (o.side === g.side || o.kind === "goalie") continue;
    if (o.stun > 0.35 || o.struck > 0.4) continue;
    const fromLine = (mouth - o.x) * end;
    if (fromLine > 0.4 && fromLine < 8 && Math.abs(o.z) < 3.2) return true;
  }
  return false;
}

export function goaliePlayLoose(g: Skater): boolean {
  if (!goalieLooseGeometry(g)) return false;
  if (boardPassLoose()) return goalieMayChaseBoard(g);
  const puck = world.puck;
  const end = defendDir(g.side);
  const behindLine = puck.x * end > GOAL_LINE_X - 0.08;
  const spd = Math.hypot(puck.vx, puck.vz);
  const lookX = puck.x + puck.vx * 0.18;
  const lookZ = puck.z + puck.vz * 0.18;
  const gD = Math.hypot(g.x - lookX, g.z - lookZ);
  const gEta = gD / Math.max(8, goalieSkateCap(g) * 0.82);
  let aEta = 99;
  for (const o of world.skaters) {
    if (o.side === g.side || o.kind === "goalie") continue;
    if (o.stun > 0.35 || o.struck > 0.4) continue;
    const eta = etaToSpot(o, lookX, lookZ);
    if (eta < aEta) aEta = eta;
  }
  let band: "free" | "no" | "risk" = "free";
  if (gD < 2.4 && spd < 8) band = "free";
  else if (aEta + 0.5 < gEta) band = "no";
  else if (aEta <= gEta + 0.25) band = "risk";
  const key = `${band}:${behindLine ? 1 : 0}:${Math.round(lookX / 2)}:${Math.round(lookZ / 2)}`;
  const prev = playLooseMem.get(g.id);
  if (prev && prev.key === key) return prev.yes;
  let yes = true;
  if (band === "no") yes = false;
  else if (band === "risk") yes = !attackerPressingNet(g) && simRand() < 0.65;
  playLooseMem.set(g.id, { key, yes });
  return yes;
}

/**
 * The user is steering at a loose puck. Idle chases use goalieLooseSkate.
 * This does not call goaliePlayLoose, so the chase roll stays where it was.
 */
export function goalieUserChasingLoose(s: Skater): boolean {
  if (s.id !== world.userId || s.kind !== "goalie") return false;
  if (!goalieLooseGeometry(s)) return false;
  const puck = world.puck;
  const dx = puck.x - s.x;
  const dz = puck.z - s.z;
  const dist = Math.hypot(dx, dz);
  const spd = Math.hypot(s.vx, s.vz);
  if (spd >= 0.75 && dist > 0.2) {
    const toward = (s.vx * dx + s.vz * dz) / (spd * dist);
    if (toward > 0.28) return true;
  }
  return spd < 0.75 && goalieOutOfCrease(s) && dist < 5 && dist > 0.2;
}

/** Up-ice aim for a CPU goalie who is not using the camera stick. */
function cpuGoalieUpIce(s: Skater): { ax: number; az: number } {
  const attack = attackDir(s.side);
  const foe = nearestFoe(s).foe;
  let az = 0;
  if (foe && Math.abs(foe.z - s.z) < 8) az = foe.z >= s.z ? -0.42 : 0.42;
  const m = Math.hypot(attack, az) || 1;
  return { ax: attack / m, az: az / m };
}

/** Empty net, or a quiet lane in front of the far goalie. */
export function cpuGoalieShotLook(s: Skater): boolean {
  const attack = attackDir(s.side);
  if (!opposingGoalie(s.side)) return Math.abs(s.z) < 14;
  if (Math.abs(s.z) > 10) return false;
  const netX = attack * GOAL_LINE_X;
  const span = (netX - s.x) * attack;
  let lane = 0;
  for (const o of world.skaters) {
    if (o.side === s.side || o.kind === "goalie") continue;
    const along = (o.x - s.x) * attack;
    if (along < 3 || along > span - 1) continue;
    if (Math.abs(o.z) > 7) continue;
    lane++;
  }
  return lane <= 1;
}

function takeCpuGoaliePlay(
  outlet: number,
  sauce: number,
  clear: number,
  shot: number,
): "outlet" | "sauce" | "clear" | "shot" {
  const w = [outlet, sauce, clear, shot].map((n) => Math.max(0, n));
  const sum = w[0]! + w[1]! + w[2]! + w[3]! || 1;
  let roll = simRand() * sum;
  if ((roll -= w[0]!) <= 0) return "outlet";
  if ((roll -= w[1]!) <= 0) return "sauce";
  if ((roll -= w[2]!) <= 0) return "clear";
  return "shot";
}

/**
 * Behind the net, no one open. A moderate sauce and a strong pass ride the
 * near-side glass. Under the clear line, so it keeps the sauce height profile.
 */
export function cpuGoalieGlassFromBehind(s: Skater): void {
  const attack = attackDir(s.side);
  const side = (Math.sign(s.z) || 1) as 1 | -1;
  let ax = attack * 0.86;
  let az = side * 0.5;
  const n = Math.hypot(ax, az) || 1;
  ax /= n;
  az /= n;
  const dir = rideDir(0, side, ax, az, attack);
  withChargedPass(
    PASS_FULL_HOLD * 0.8,
    true,
    0.6,
    () => {
      launchGlassRide(s, ax, az, 0, side, dir);
    },
    true,
    false,
  );
  finishCpuGoaliePass(s, null);
}

export function finishCpuGoaliePass(s: Skater, mateId: number | null): void {
  world.lastPass = world.time;
  world.lastPasser = s.id;
  world.lastPassX = s.x;
  world.lastPassZ = s.z;
  world.coverT = 0;
  s.coverPose = 0;
  if (mateId !== null) pausePassChainHold(s.id);
  else stopPassChainHold(s.id);
  noteGoaliePlayRelease(s);
}

/** Full saucer: tape to an open teammate, or up the open ice when nobody is there. */
export function cpuGoalieSauce(s: Skater): void {
  const mate = clearPassTarget(s, attackDir(s.side), 0, false);
  withChargedPass(
    PASS_FULL_HOLD,
    true,
    SAUCE_FULL_HOLD,
    () => {
      if (mate) tapePass(s, mate, true);
      else {
        s.yaw = faceYaw(s.side);
        const aim = cpuGoalieUpIce(s);
        freeAimToLane(s, aim.ax, aim.az, true, true);
      }
    },
    true,
    false,
  );
  finishCpuGoaliePass(s, mate ? mate.id : world.lastPassTo);
}

/** Same full-rink lob the user goalie fires on a straight shot. */
export function cpuGoalieLengthShot(s: Skater): void {
  s.yaw = faceYaw(s.side);
  const prev = readChargedPassPower();
  writeChargedPassPower(goalieShotChargeMps(SHOT_FULL_HOLD));
  try {
    goalieLengthPlay(s, { flip: true, bank: 0, high: true });
  } finally {
    writeChargedPassPower(prev);
  }
  s.windup = 0;
  s.follow = 0.2;
}

/**
 * One release once the away CPU goalie is allowed to play the puck.
 * Outlet stays the usual play. A saucer and a length shot take the rest,
 * weighted by pressure, a teammate, and how long he has held it.
 */
export function playCpuGoaliePuck(s: Skater, crash: number): void {
  const veryOpen = !Number.isFinite(crash) || crash > 3.8;
  const mate = clearPassTarget(s, attackDir(s.side), 0, false);
  const mateDist = mate ? Math.hypot(mate.x - s.x, mate.z - s.z) : 99;
  const mateRoom = mate ? nearestFoe(mate).d : 0;
  const goodTarget = !!mate && mateRoom >= 3.2;
  const stretch = goodTarget && mateDist >= 15;
  const pressed = !veryOpen || nearestFoe(s).d < 4.5;
  const looked = Math.min(1, Math.max(0, (world.coverT - GOALIE_HOLD) / 0.85));
  const shotLook = cpuGoalieShotLook(s);

  // A free teammate keeps the outlet. Pressure or no teammate used to add a clear.
  // That weight is a normal saucer now. Nothing in this roll leaves over the glass.
  let outlet = 0.56;
  let sauce = 0.26;
  let clear = 0.06;
  let shot = 0.12;
  if (goodTarget && pressed) {
    outlet = 0.4;
    sauce = 0.22;
    clear = 0.26;
    shot = 0.12;
  } else if (goodTarget && stretch) {
    outlet = 0.34;
    sauce = 0.36;
    clear = 0.12;
    shot = 0.18;
  } else if (!goodTarget && (pressed || looked > 0.45)) {
    outlet = 0.16;
    sauce = 0.18;
    clear = 0.42;
    shot = 0.24;
  } else if (!goodTarget) {
    outlet = 0.22;
    sauce = 0.3;
    clear = 0.16;
    shot = 0.32;
  }
  if (shotLook) {
    shot += 0.08;
    outlet -= 0.04;
    clear -= 0.04;
  } else {
    const keep = shot * 0.22;
    const moved = shot - keep;
    shot = keep;
    outlet += moved * 0.45;
    sauce += moved * 0.2;
    clear += moved * 0.35;
  }
  if (looked > 0.45 && pressed) {
    clear += 0.1;
    outlet = Math.max(0, outlet - 0.1);
  }

  sauce += Math.max(0, clear);
  const play = takeCpuGoaliePlay(outlet, sauce, 0, shot);
  if (play === "sauce") cpuGoalieSauce(s);
  else if (play === "shot") cpuGoalieLengthShot(s);
  else doGoalieOutlet(s, 0, 0, veryOpen);
}

/** Ice pass from either team. Sauces, shots, and loose pucks do not qualify. */
export function teammateIcePass(g: Skater, y: number): boolean {
  if (y > 0.5 || !readPassReleaseIce() || readPassReleaseAt() !== world.lastPass) return false;
  if (!(world.lastPass > world.lastShoot)) return false;
  if (world.time - world.lastPass > 2.2) return false;
  if (world.goalieSaveT >= world.lastPass || world.lastHitTime >= world.lastPass) return false;
  if (world.lastPasser === null || world.lastPasser === g.id) return false;
  const passer = world.skaters[world.lastPasser];
  return !!passer;
}

/** Hold past half, released in the passer's own zone. The crease poke still bats this. */
export function hardOwnZoneIcePass(g: Skater): boolean {
  if (!teammateIcePass(g, world.puck.y)) return false;
  if (!(readPassReleaseCharge() > 0.5) || world.lastPasser === null) return false;
  const passer = world.skaters[world.lastPasser];
  return !!passer && goalieDefendZone(passer.side, world.lastPassX);
}

/**
 * Ordinary ice pass from either team. A hold past half, released in the
 * passer's own zone, stays on the crease poke.
 */
export function goalieKeepsIcePass(g: Skater, y: number): boolean {
  return teammateIcePass(g, y) && !hardOwnZoneIcePass(g);
}

/** Same hold a goalie uses after a pad catch. The pass is not a new release. */
export function grantGoalieIcePass(g: Skater): void {
  if (shootoutBlocksPuckPlay() || goalieClaimBlocked()) return;
  const puck = world.puck;
  const hold = goaliePuckHold(g);
  if (!segmentHitsCage(puck.x, puck.z, hold.x, hold.z)) {
    puck.x = hold.x;
    puck.z = hold.z;
  }
  noteUserPossession(g.id);
  puck.owner = g.id;
  puck.y = PUCK_Y;
  puck.vx = g.vx;
  puck.vz = g.vz;
  puck.vy = 0;
  noteControl(g, "receive");
  noteChainReception(g);
  world.coverT = 0;
  world.coverSideZ = puck.z;
  world.goalieShot = null;
  g.follow = 0;
  g.windup = 0;
  g.poke = 0;
  g.coverPose = Math.max(g.coverPose, 0.55);
  world.oneTimerArmed = false;
  world.oneTimerSlap = false;
  world.oneTimerPass = false;
  world.oneTimerSaucer = false;
}

/**
 * Set when a goal is registered. A goalie must not become the owner again
 * until resetSkaters starts the next faceoff.
 */
let goalScoredClaimLock = false;

export function goalieClaimBlocked(): boolean {
  return goalScoredClaimLock;
}

export function setGoalieClaimLock(locked: boolean): void {
  goalScoredClaimLock = locked;
}

/** Body-to-puck disk. Same length goalieDefendCarry uses for a poke. */
const GOALIE_TEAM_CLAIM_REACH = GOALIE_STICK_LEN + 0.2;
/** Continuous time inside that disk before the defending goalie takes the puck. */
const GOALIE_TEAM_CLAIM_S = 0.5;
/** Defending-goalie claim timer. resetWorld still clears it. */
export const goalieTeamClaimT = new Map<number, number>();

/**
 * The user's own goalie takes the puck when the carrier skates into him.
 * Opponent goalies are not affected.
 */
export function ownGoalieTakeUserPuck(user: Skater): void {
  if (shootoutBlocksPuckPlay() || goalieClaimBlocked()) return;
  if (periodEndLive() || world.faceoff || world.stoppage) return;
  if (user.kind === "goalie" || world.puck.owner !== user.id) return;
  const g = world.skaters.find((s) => s.kind === "goalie" && s.side === user.side);
  if (!g || g.tumble !== 0 || g.dive > 0.04 || g.stun > 0.2) return;
  const reach = g.radius + user.radius + 0.45;
  if (Math.hypot(user.x - g.x, user.z - g.z) > reach) return;
  const hold = goaliePuckHold(g);
  noteUserPossession(g.id);
  world.puck.owner = g.id;
  world.puck.x = hold.x;
  world.puck.z = hold.z;
  world.puck.y = PUCK_Y;
  world.puck.vx = g.vx;
  world.puck.vz = g.vz;
  world.puck.vy = 0;
  noteControl(g, "play");
}

/**
 * Defending goalie takes a same-team carry, or a loose puck, after it stays
 * inside poke reach for GOALIE_TEAM_CLAIM_S. An opponent owner never qualifies.
 * Runs after stepPuck, so loose pickup, saves, and crease pokes have already fired.
 */
export function claimDefendingGoaliePuck(dt: number): void {
  if (
    periodEndLive() ||
    world.faceoff ||
    world.stoppage ||
    shootoutBlocksPuckPlay() ||
    goalieClaimBlocked()
  ) {
    goalieTeamClaimT.clear();
    return;
  }
  const puck = world.puck;
  for (const g of world.skaters) {
    if (g.kind !== "goalie") continue;
    const drop = () => goalieTeamClaimT.delete(g.id);
    if (puck.owner === g.id || g.tumble !== 0 || g.dive > 0.04 || g.stun > 0.2) {
      drop();
      continue;
    }
    if (!goalieDefendZone(g.side, puck.x)) {
      drop();
      continue;
    }
    const holder = puck.owner !== null ? world.skaters[puck.owner] : null;
    if (holder && (holder.side !== g.side || holder.kind === "goalie")) {
      drop();
      continue;
    }
    // A crease poke just played this puck. Leave that result alone for its lock.
    if (goalieStickLoose(g.id)) {
      drop();
      continue;
    }
    if (puck.owner === null) {
      const end = goalieOwnEnd(g);
      if ((shotAtThisNet(end) && puck.vx * end > 4.5) || puck.y > 0.5) {
        drop();
        continue;
      }
    }
    if (Math.hypot(puck.x - g.x, puck.z - g.z) > GOALIE_TEAM_CLAIM_REACH) {
      drop();
      continue;
    }
    const end = goalieOwnEnd(g);
    const goalieDepth = g.x * end;
    const puckDepth = puck.x * end;
    if (puckDepth > goalieDepth + 0.15) {
      drop();
      continue;
    }
    const t = (goalieTeamClaimT.get(g.id) ?? 0) + dt;
    if (t < GOALIE_TEAM_CLAIM_S) {
      goalieTeamClaimT.set(g.id, t);
      continue;
    }
    const hold = goaliePuckHold(g);
    if (segmentHitsCage(puck.x, puck.z, hold.x, hold.z)) {
      goalieTeamClaimT.set(g.id, t);
      continue;
    }
    noteUserPossession(g.id);
    puck.owner = g.id;
    puck.x = hold.x;
    puck.z = hold.z;
    puck.y = PUCK_Y;
    puck.vx = g.vx;
    puck.vz = g.vz;
    puck.vy = 0;
    noteControl(g, "play");
    world.coverT = 0;
    world.coverSideZ = puck.z;
    world.goalieShot = null;
    g.follow = 0;
    g.windup = 0;
    g.poke = 0;
    drop();
    break;
  }
}

export function goalieAgainstCage(s: Skater): boolean {
  if (resolveCage(s.x, s.z, s.radius, true).hit) return true;
  const end = goalieOwnEnd(s);
  return goalieRouteBlocked(s.x, s.z, end * (GOAL_LINE_X - 0.85), 0, s.radius);
}

/**
 * Behind the goal line and still between the posts, the twine's outward
 * push is into the end boards. Slide to the boards side of the post instead.
 */
export function redirectGoalieCagePush(
  s: Skater,
  dx: number,
  dz: number,
): { dx: number; dz: number } {
  const end = goalieOwnEnd(s);
  const mouth = end * GOAL_LINE_X;
  const pocket = GOAL_W / 2 + 0.2;
  const depth = (s.x - mouth) * end;
  if (depth > 0.02 && Math.abs(s.z) < pocket && dx * end > 0) {
    const side = (Math.sign(s.z) || Math.sign(world.puck.z) || 1) as 1 | -1;
    return {
      dx: 0,
      dz: side * Math.max(0.08, Math.min(0.24, pocket + s.radius - Math.abs(s.z))),
    };
  }
  return { dx, dz };
}

/** A goalie already behind his line, between the posts, cannot step deeper into the cage. */
export function stopGoalieDeeperIntoCage(s: Skater): void {
  const end = goalieOwnEnd(s);
  const mouth = end * GOAL_LINE_X;
  const pocket = GOAL_W / 2 + 0.2;
  const depth = (s.x - mouth) * end;
  const deeper = s.vx * end;
  if (depth > 0.02 && Math.abs(s.z) < pocket && deeper > 0) s.vx -= end * deeper;
}

/** Ice in front of this net, inside the crease semicircle. */
function puckInOwnCrease(x: number, z: number, end: 1 | -1): boolean {
  const mouth = end * GOAL_LINE_X;
  const depth = (mouth - x) * end;
  if (depth < -0.02 || depth > CREASE_R + 0.05) return false;
  return Math.hypot(depth, z) <= CREASE_R + 0.05;
}

/**
 * A free puck on the ice will cross this goalie's crease inside his stick.
 * Shots stay on the save path. An ordinary ice pass from either team is a catch, not a poke.
 */
export function goalieCreasePokeThreat(g: Skater): boolean {
  const puck = world.puck;
  if (puck.owner !== null || world.whistle || world.stoppage) return false;
  if (g.stun > 0.2 || g.tumble !== 0 || g.dive > 0.2) return false;
  if (puck.y > 0.5 || goalieKeepsIcePass(g, puck.y)) return false;
  const spd = Math.hypot(puck.vx, puck.vz);
  if (spd < 4) return false;
  const end = goalieOwnEnd(g);
  if (shotAtThisNet(end) && puck.vx * end > 4.5) return false;
  const mouth = end * GOAL_LINE_X;
  const coming = puck.vx * end > 0.8 || puckInOwnCrease(puck.x, puck.z, end);
  if (!coming && (mouth - puck.x) * end > CREASE_R + 0.5) return false;
  const horizon = Math.min(0.4, (CREASE_R + Math.abs((mouth - puck.x) * end) + 0.4) / spd);
  const steps = 8;
  for (let i = 0; i <= steps; i++) {
    const t = (horizon * i) / steps;
    const x = puck.x + puck.vx * t;
    const z = puck.z + puck.vz * t;
    if (!puckInOwnCrease(x, z, end)) continue;
    if (goalieCreaseBlade(g, x, z)) return true;
  }
  return false;
}

/** Bat a loose puck out of the crease. The puck stays where the stick met it. */
export function disruptWithGoaliePoke(g: Skater): boolean {
  if (periodEndLive()) return false;
  const puck = world.puck;
  if (puck.owner !== null) return false;
  if (goalieStickLoose(g.id)) return false;
  g.poke = Math.max(g.poke, 0.52);
  const x = puck.x;
  const z = puck.z;
  const y = puck.y;
  const out = defendDir(g.side);
  const dz = puck.z - g.z;
  noteRelease("poke", g);
  launchPuck(g, -out * 10, Math.sign(dz || puck.z || 1) * 6, 0.28);
  puck.x = x;
  puck.z = z;
  puck.y = y;
  world.lastPass = world.time;
  world.lastPasser = g.id;
  world.lastPassTo = null;
  world.oneTimerArmed = false;
  world.oneTimerSlap = false;
  world.oneTimerPass = false;
  world.oneTimerSaucer = false;
  markGoalieStickLoose(g.id);
  // A live attempt with no result yet ends on this contact, the same as a pad stop.
  const so = world.shootout;
  const attempt = so?.attempts[so.attempts.length - 1];
  if (so?.phase === "live" && attempt && !attempt.result) {
    world.goalieSaveT = world.time;
    failShootoutRebound();
  }
  return true;
}

/**
 * The segment just integrated. The first crease point inside the stick is the contact.
 * The rest of that segment does not play.
 */
function goalieCanCreasePoke(g: Skater, puck: Puck): boolean {
  if (g.stun > 0.2 || g.tumble !== 0 || g.dive > 0.2) return false;
  const spd = Math.hypot(puck.vx, puck.vz);
  if (spd < 4) return false;
  const end = goalieOwnEnd(g);
  return !(shotAtThisNet(end) && puck.vx * end > 4.5);
}

export function tryGoalieCreasePoke(
  puck: Puck,
  prevX: number,
  prevZ: number,
  prevY: number,
): boolean {
  if (periodEndLive() || puck.owner !== null || world.whistle || glassRideLive()) return false;
  const dist = Math.hypot(puck.x - prevX, puck.z - prevZ, puck.y - prevY);
  const n = Math.max(1, Math.min(16, Math.ceil(dist / 0.12)));
  for (const g of world.skaters) {
    if (g.kind !== "goalie" || !goalieCanCreasePoke(g, puck)) continue;
    for (let i = 1; i <= n; i++) {
      const u = i / n;
      const x = prevX + (puck.x - prevX) * u;
      const z = prevZ + (puck.z - prevZ) * u;
      const y = prevY + (puck.y - prevY) * u;
      if (y > 0.5 || !puckInOwnCrease(x, z, goalieOwnEnd(g)) || !goalieCreaseBlade(g, x, z))
        continue;
      puck.x = x;
      puck.z = z;
      puck.y = Math.max(PUCK_Y, y);
      if (goalieKeepsIcePass(g, puck.y)) {
        grantGoalieIcePass(g);
        return true;
      }
      return disruptWithGoaliePoke(g);
    }
  }
  return false;
}
