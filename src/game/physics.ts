import { refsOnIce } from "./faceoff";
import {
  goalieDiveSave,
  goalieLooseLineX,
  goalieOutOfCrease,
  pullGoalieLooseLine,
  redirectGoalieCagePush,
  stopGoalieDeeperIntoCage,
} from "./goalie";
import {
  bounce,
  GOAL_D,
  GOAL_LINE_X,
  resolveCage,
  resolveRink,
  RINK_L,
  RINK_W,
  segmentHitsCage,
} from "./rink";
import type { Referee, Skater } from "./types";
import { world } from "./types";

let faceYaw!: (side: "home" | "away") => number;
let cpuMul!: (kind: "off" | "def" | "g") => number;
let userMul!: (kind: "off" | "def" | "g") => number;
let cageClearZ!: (radius: number) => number;
let chaseRoom!: () => number;
let onIce!: (x: number, z: number, radius: number) => { tx: number; tz: number };
let liveBoardPose!: (s: Skater) => string | null;
let burstPoseWeight!: (id: number) => number;
let goaliePace!: (s: Skater) => number;
let goalieSkateCap!: (s: Skater) => number;
let shootoutCpuShooter!: (s: Skater) => boolean;
let periodEndLive!: () => boolean;
let boardPassLoose!: () => boolean;
let heldBody!: (id: number) => boolean;
let decayGoalieDown!: (s: Skater, dt: number) => void;
let syncCheckCycle!: (s: Skater) => void;
let keepOnside!: (s: Skater) => void;
let keepHomeDefenseInOz!: (s: Skater) => void;
let resistAttackingBlue!: (
  s: Skater,
  dt: number,
  cap: number,
  burst: boolean,
  wx: number,
  mag: number,
) => void;
let noteAiMotor!: (
  id: number,
  burst: boolean,
  effort: number,
  maxSpeed: number,
  accel: number,
) => void;
let keepSkillHitFacing!: (s: Skater) => void;
let keepSkillPokeFacing!: (s: Skater) => void;
let stepCheckClose!: (s: Skater, dt: number) => void;
let noteShoulderCheck!: (s: Skater) => void;
let endCheckSwing!: (id: number) => void;
let noteBackhandWindup!: (s: Skater) => void;
let logGoalieMove!: (s: Skater, tag: string, before: { x: number; z: number }) => void;
let bowlUserChecks!: () => void;
let holdFaceoffGap!: (forReplay?: boolean) => void;
let readShotPlantKeep!: () => number;
let readUserWinding!: () => boolean;
let divePokeRoll!: Map<number, { poke: number; ids: Set<number> }>;
let shoulderCheckArmed!: Map<number, number>;
let userCheckSkaters!: Set<number>;
let userCheckRefs!: Set<Referee>;

/** Filled once from sim.ts before the first skate step. No import cycle. */
export function bindPhysicsSim(bind: {
  faceYaw: (side: "home" | "away") => number;
  cpuMul: (kind: "off" | "def" | "g") => number;
  userMul: (kind: "off" | "def" | "g") => number;
  cageClearZ: (radius: number) => number;
  chaseRoom: () => number;
  onIce: (x: number, z: number, radius: number) => { tx: number; tz: number };
  liveBoardPose: (s: Skater) => string | null;
  burstPoseWeight: (id: number) => number;
  goaliePace: (s: Skater) => number;
  goalieSkateCap: (s: Skater) => number;
  shootoutCpuShooter: (s: Skater) => boolean;
  periodEndLive: () => boolean;
  boardPassLoose: () => boolean;
  heldBody: (id: number) => boolean;
  decayGoalieDown: (s: Skater, dt: number) => void;
  syncCheckCycle: (s: Skater) => void;
  keepOnside: (s: Skater) => void;
  keepHomeDefenseInOz: (s: Skater) => void;
  resistAttackingBlue: (
    s: Skater,
    dt: number,
    cap: number,
    burst: boolean,
    wx: number,
    mag: number,
  ) => void;
  noteAiMotor: (
    id: number,
    burst: boolean,
    effort: number,
    maxSpeed: number,
    accel: number,
  ) => void;
  keepSkillHitFacing: (s: Skater) => void;
  keepSkillPokeFacing: (s: Skater) => void;
  stepCheckClose: (s: Skater, dt: number) => void;
  noteShoulderCheck: (s: Skater) => void;
  endCheckSwing: (id: number) => void;
  noteBackhandWindup: (s: Skater) => void;
  logGoalieMove: (s: Skater, tag: string, before: { x: number; z: number }) => void;
  bowlUserChecks: () => void;
  holdFaceoffGap: (forReplay?: boolean) => void;
  readShotPlantKeep: () => number;
  readUserWinding: () => boolean;
  divePokeRoll: Map<number, { poke: number; ids: Set<number> }>;
  shoulderCheckArmed: Map<number, number>;
  userCheckSkaters: Set<number>;
  userCheckRefs: Set<Referee>;
}): void {
  faceYaw = bind.faceYaw;
  cpuMul = bind.cpuMul;
  userMul = bind.userMul;
  cageClearZ = bind.cageClearZ;
  chaseRoom = bind.chaseRoom;
  onIce = bind.onIce;
  liveBoardPose = bind.liveBoardPose;
  burstPoseWeight = bind.burstPoseWeight;
  goaliePace = bind.goaliePace;
  goalieSkateCap = bind.goalieSkateCap;
  shootoutCpuShooter = bind.shootoutCpuShooter;
  periodEndLive = bind.periodEndLive;
  boardPassLoose = bind.boardPassLoose;
  heldBody = bind.heldBody;
  decayGoalieDown = bind.decayGoalieDown;
  syncCheckCycle = bind.syncCheckCycle;
  keepOnside = bind.keepOnside;
  keepHomeDefenseInOz = bind.keepHomeDefenseInOz;
  resistAttackingBlue = bind.resistAttackingBlue;
  noteAiMotor = bind.noteAiMotor;
  keepSkillHitFacing = bind.keepSkillHitFacing;
  keepSkillPokeFacing = bind.keepSkillPokeFacing;
  stepCheckClose = bind.stepCheckClose;
  noteShoulderCheck = bind.noteShoulderCheck;
  endCheckSwing = bind.endCheckSwing;
  noteBackhandWindup = bind.noteBackhandWindup;
  logGoalieMove = bind.logGoalieMove;
  bowlUserChecks = bind.bowlUserChecks;
  holdFaceoffGap = bind.holdFaceoffGap;
  readShotPlantKeep = bind.readShotPlantKeep;
  readUserWinding = bind.readUserWinding;
  divePokeRoll = bind.divePokeRoll;
  shoulderCheckArmed = bind.shoulderCheckArmed;
  userCheckSkaters = bind.userCheckSkaters;
  userCheckRefs = bind.userCheckRefs;
}

export const WINGER_SPEED = 12.2;
export const WINGER_BURST = 15.4;
const WINGER_ACCEL = 22.4;
const DEFENSE_SPEED = 8.4;
const DEFENSE_BURST = 9.8;
const DEFENSE_ACCEL = 13.6;
export const ICE_DRAG = 0.85;

const TURN = 8.0;

export function heading(yaw: number): { fx: number; fz: number } {
  return { fx: -Math.sin(yaw), fz: -Math.cos(yaw) };
}

export function turnToward(yaw: number, tx: number, tz: number, rate: number, dt: number): number {
  const desired = Math.atan2(-tx, -tz);
  let d = desired - yaw;
  while (d > Math.PI) d -= Math.PI * 2;
  while (d < -Math.PI) d += Math.PI * 2;
  const max = rate * dt;
  if (d > max) d = max;
  if (d < -max) d = -max;
  return yaw + d;
}

/** Passing angle off a low puck, from replay-frame-1548 adjusted. */
export const NET_SUPPORT_DEPTH = 3.5607698106507044;
export const NET_SUPPORT_LAT = 2.906334498247122;

function cageBodySamples(s: Skater): { x: number; z: number; r: number }[] {
  const pts = [{ x: s.x, z: s.z, r: s.radius }];
  const { fx, fz } = heading(s.yaw);
  const rx = -fz;
  const rz = fx;
  // Carrier mesh only. boardBodyRadius is the posed body and does not include the stick.
  // Shoulders, knees, and skates are what pass through the posts, the crossbar's
  // goal-line footprint, the twine, and the white iron. The root disk does not cover them.
  if (s.kind !== "goalie" && world.puck.owner === s.id) {
    const limb = 0.16;
    const fwd = Math.max(0, boardBodyRadius(s) - BOARD_BODY_CLEAR - limb);
    pts.push({ x: s.x + fx * fwd, z: s.z + fz * fwd, r: limb });
    pts.push({ x: s.x + fx * fwd * 0.5, z: s.z + fz * fwd * 0.5, r: limb });
    pts.push({
      x: s.x + fx * fwd * 0.65 + rx * 0.28,
      z: s.z + fz * fwd * 0.65 + rz * 0.28,
      r: limb,
    });
    pts.push({
      x: s.x + fx * fwd * 0.65 - rx * 0.28,
      z: s.z + fz * fwd * 0.65 - rz * 0.28,
      r: limb,
    });
    pts.push({ x: s.x + rx * 0.28, z: s.z + rz * 0.28, r: 0.22 });
    pts.push({ x: s.x - rx * 0.28, z: s.z - rz * 0.28, r: 0.22 });
    pts.push({ x: s.x - fx * 0.55, z: s.z - fz * 0.55, r: 0.2 });
  }
  if (s.dive > 0.04 || (s.kind === "goalie" && s.tumble !== 0)) {
    const reach = s.dive > 0.04 ? 1.15 : 0.85;
    pts.push({ x: s.x + fx * reach * 0.62, z: s.z + fz * reach * 0.62, r: 0.32 });
    pts.push({ x: s.x + fx * reach, z: s.z + fz * reach, r: 0.26 });
    // Dive legs fold under the chest. The old trailing sample sat behind the body.
    const tail = s.dive > 0.04 ? 0.22 : -0.42;
    pts.push({ x: s.x + fx * tail, z: s.z + fz * tail, r: 0.28 });
  }
  const spread = Math.max(s.coverPose, s.lPad, s.rPad);
  if (s.kind === "goalie" && (s.coverPose > 0.08 || spread > 0.32 || s.tumble !== 0)) {
    const wide = s.tumble !== 0 ? 0.72 : 0.38 + spread * 0.5;
    pts.push({ x: s.x + rx * wide, z: s.z + rz * wide, r: 0.3 });
    pts.push({ x: s.x - rx * wide, z: s.z - rz * wide, r: 0.3 });
    const fwd = 0.2 + Math.max(s.coverPose, s.tumble !== 0 ? 0.4 : 0) * 0.5;
    pts.push({ x: s.x + fx * fwd, z: s.z + fz * fwd, r: 0.3 });
  }
  return pts;
}

function separateBodyFromCage(s: Skater): void {
  for (let n = 0; n < 4; n++) {
    let moved = false;
    for (const p of cageBodySamples(s)) {
      const cage = resolveCage(p.x, p.z, p.r, true);
      if (!cage.hit) continue;
      let dx = cage.x - p.x;
      let dz = cage.z - p.z;
      if (dx * dx + dz * dz < 1e-10) continue;
      if (s.kind === "goalie") {
        const aside = redirectGoalieCagePush(s, dx, dz);
        dx = aside.dx;
        dz = aside.dz;
      }
      s.x += dx;
      s.z += dz;
      const vn = s.vx * cage.nx + s.vz * cage.nz;
      if (vn < 0) {
        s.vx -= vn * cage.nx;
        s.vz -= vn * cage.nz;
      }
      if (s.kind === "goalie") stopGoalieDeeperIntoCage(s);
      moved = true;
      break;
    }
    if (!moved) break;
  }
  if (s.kind === "goalie" || !resolveCage(s.x, s.z, s.radius, true).hit) return;
  const near = (Math.abs(s.x - GOAL_LINE_X) <= Math.abs(s.x + GOAL_LINE_X) ? 1 : -1) as 1 | -1;
  const nearMouth = near * GOAL_LINE_X;
  const side = (Math.sign(s.z) || 1) as 1 | -1;
  const clear = cageClearZ(s.radius);
  const past = (s.x - nearMouth) * near;
  if (past > -0.08 && Math.abs(s.z) < clear) {
    s.z = side * clear;
    if (past < GOAL_D + s.radius) s.x = nearMouth - near * 0.35;
    const into = s.vx * near;
    if (into > 0) s.vx -= near * into;
  }
}

/** Steer around the cage. A straight line into the frame is replaced by the outside of the near post. */
function avoidCageSteer(s: Skater, ux: number, uz: number): { ux: number; uz: number } {
  const look = 1.7;
  const x1 = s.x + ux * look;
  const z1 = s.z + uz * look;
  const blocked =
    resolveCage(s.x, s.z, s.radius, true).hit ||
    resolveCage(s.x + ux * 0.6, s.z + uz * 0.6, s.radius, true).hit ||
    segmentHitsCage(s.x, s.z, x1, z1) ||
    resolveCage(x1, z1, s.radius, true).hit;
  if (!blocked) return { ux, uz };
  const near = (Math.abs(s.x - GOAL_LINE_X) <= Math.abs(s.x + GOAL_LINE_X) ? 1 : -1) as 1 | -1;
  const mouth = near * GOAL_LINE_X;
  const side = (Math.sign(s.z) || Math.sign(z1) || 1) as 1 | -1;
  const clear = cageClearZ(s.radius);
  const past = (s.x - mouth) * near;
  const wantBehind = (x1 - mouth) * near > GOAL_D * 0.35;
  let tx: number;
  let tz: number;
  if (wantBehind && (past > 0.2 || Math.abs(s.z) >= clear - 0.08)) {
    const room = chaseRoom();
    const depth = Math.min(room, Math.max(GOAL_D + s.radius + 0.55, past));
    tx = mouth + near * depth;
    tz = side * Math.max(clear, Math.abs(s.z));
  } else {
    tx = mouth - near * NET_SUPPORT_DEPTH;
    tz = side * Math.max(clear, NET_SUPPORT_LAT);
  }
  let ice = onIce(tx, tz, s.radius);
  if (
    segmentHitsCage(s.x, s.z, ice.tx, ice.tz) ||
    resolveCage(ice.tx, ice.tz, s.radius, true).hit
  ) {
    ice = onIce(s.x, side * Math.max(clear + 0.4, Math.abs(s.z)), s.radius);
  }
  const dx = ice.tx - s.x;
  const dz = ice.tz - s.z;
  const len = Math.hypot(dx, dz);
  if (len < 0.08) return { ux: 0, uz: side };
  return { ux: dx / len, uz: dz / len };
}

/**
 * Horizontal reach of the posed body from the skater root, in meters.
 * Sampled from the live meshes (helmet, hands, skates, goalie pads). The stick is not included.
 * Goalie values already include the 1.14 XZ root scale.
 */
const BOARD_BODY_REACH: Record<string, number> = {
  absorb: 1.116,
  autoDeke1: 0.757,
  autoDeke2: 0.594,
  backhandDeke: 0.81,
  backhandFollow: 0.962,
  backhandShot: 0.749,
  backSkate: 0.99,
  bench: 0.713,
  celebrate: 0.446,
  coast: 0.919,
  debug: 0.921,
  default: 0.741,
  dive: 1.972,
  divePoke: 1.94,
  faceoff: 0.955,
  fight: 1.123,
  forehandDeke: 0.667,
  goalieBench: 0.736,
  goalieBlockerSave: 1.181,
  goalieButterfly: 1.028,
  goalieCheer: 0.59,
  goalieCover: 0.802,
  goalieDebug: 1.296,
  goalieDivingGloveSave: 1.558,
  goalieDivingStickSave: 1.637,
  goalieGetUp: 1.317,
  goalieGloveSave: 1.108,
  goalieMid: 0.888,
  goaliePerimeter: 0.897,
  goaliePlay: 0.924,
  goaliePlayPuck1: 0.924,
  goaliePlayPuck2: 0.924,
  goaliePokeCheck: 1.028,
  goalieProtectLeft: 1.217,
  goalieProtectRight: 0.855,
  goalieRage: 0.909,
  goalieRage1: 0.834,
  goalieRage2: 0.886,
  goalieUpright: 0.782,
  goalieUprightBlocker: 1.16,
  goalieUprightGlove: 0.966,
  knockout: 1.063,
  poke: 0.79,
  puckPossess: 0.785,
  puckPossess1: 0.845,
  puckPossess2: 0.785,
  rage: 0.68,
  rage1: 0.735,
  rage2: 0.82,
  ready: 0.838,
  recover: 1.003,
  shoulderCheck1: 1.128,
  shoulderCheck2: 1.128,
  slap: 0.781,
  slapFollow: 0.998,
  snap: 0.854,
  snapFollow: 0.89,
  speedPuckLeft: 1.531,
  speedPuckRight: 1.468,
  strideLeft: 0.984,
  strideRight: 1.014,
  wrist: 1.119,
  wristFollow: 0.971,
};

/** Keeps the outermost body vertex off the board face. */
const BOARD_BODY_CLEAR = 0.04;

function posedBoardReach(name: string | null): number | undefined {
  if (!name) return undefined;
  // Live play blends the first pose into the second. The radius has to cover both.
  if (name === "rage1") return Math.max(BOARD_BODY_REACH.rage1 ?? 0, BOARD_BODY_REACH.rage2 ?? 0);
  if (name === "goalieRage1")
    return Math.max(BOARD_BODY_REACH.goalieRage1 ?? 0, BOARD_BODY_REACH.goalieRage2 ?? 0);
  if (name === "puckPossess1")
    return Math.max(BOARD_BODY_REACH.puckPossess1 ?? 0, BOARD_BODY_REACH.puckPossess2 ?? 0);
  return BOARD_BODY_REACH[name];
}

/** Same pose the mesh will stamp, or the skating state when that hook is not installed. */
function fallbackBoardReach(s: Skater): number {
  const goalie = s.kind === "goalie";
  if (s.dive > 0.04) return goalie ? 1.637 : 1.972;
  if (s.tumble !== 0 && s.struck > 0.1) return goalie ? 1.317 : 1.116;
  if (s.hit > 0) return 1.128;
  if (world.puck.owner === s.id && s.burst > 0 && burstPoseWeight(s.id) >= 0.5) return 1.531;
  if (s.backskate) return 0.99;
  if (world.puck.owner === s.id) return 0.845;
  if (Math.hypot(s.vx, s.vz) > 1.2) return goalie ? 0.782 : 1.014;
  return goalie ? 0.782 : 0.919;
}

export function boardBodyRadius(s: Skater): number {
  const reach = posedBoardReach(liveBoardPose(s)) ?? fallbackBoardReach(s);
  return Math.max(s.radius, reach + BOARD_BODY_CLEAR);
}

function keepSkaterInsideBoards(s: Skater): void {
  if (world.benchDump?.id === s.id) return;
  // Shootout extras sit behind the bench glass. Pulling them in would park them on the ice.
  if (world.shootout && s.z < -RINK_W / 2 - 0.35) return;
  const ice = resolveRink(s.x, s.z, boardBodyRadius(s));
  if (!ice.hit) return;
  s.x = ice.x;
  s.z = ice.z;
  const b = bounce(s.vx, s.vz, ice.nx, ice.nz, s.kind === "goalie" ? 0.08 : 0.32);
  s.vx = b.vx;
  s.vz = b.vz;
}

/** Same skin containPuckBoards uses. A carried puck stops here without a board press. */
const CARRY_BOARD_SKIN = 0.09;

export function clampCarriedOffset(s: Skater): void {
  const puck = world.puck;
  if (puck.owner !== s.id) return;
  const ice = resolveRink(puck.x, puck.z, CARRY_BOARD_SKIN);
  if (!ice.hit) return;
  puck.x = ice.x - ice.nx * 0.002;
  puck.z = ice.z - ice.nz * 0.002;
  const again = resolveRink(puck.x, puck.z, CARRY_BOARD_SKIN);
  if (!again.hit) return;
  puck.x = again.x - again.nx * 0.002;
  puck.z = again.z - again.nz * 0.002;
}

/** Last board correction of the frame. A carry keeps its offset, then that offset is shortened. */
export function settleSkaterBoards(): void {
  const puck = world.puck;
  const carrier = puck.owner !== null ? world.skaters[puck.owner] : undefined;
  const carry = !!carrier && puck.owner === carrier.id;
  const ox = carry ? puck.x - carrier.x : 0;
  const oz = carry ? puck.z - carrier.z : 0;
  for (const s of world.skaters) keepSkaterInsideBoards(s);
  if (!carry || !carrier) return;
  puck.x = carrier.x + ox;
  puck.z = carrier.z + oz;
  clampCarriedOffset(carrier);
}

export function collideSkater(s: Skater): void {
  if (s.kind === "goalie" && s.side === "home") {
    const frame = Math.round(world.time * 60);
    if (frame >= 1666 && frame <= 1672) {
      const b = { x: s.x, z: s.z };
      keepSkaterInsideBoards(s);
      logGoalieMove(s, "  keepInsideBoards", b);
      const b2 = { x: s.x, z: s.z };
      separateBodyFromCage(s);
      logGoalieMove(s, "  separateBodyFromCage", b2);
      return;
    }
  }
  keepSkaterInsideBoards(s);
  separateBodyFromCage(s);
}

export function skateStats(s: Skater, burst: boolean): { cap: number; accel: number } {
  const user = s.id === world.userId;
  const holder = world.puck.owner !== null ? world.skaters[world.puck.owner] : null;
  let cpu = 1;
  if (s.side === "away") {
    cpu =
      s.kind === "goalie"
        ? cpuMul("g")
        : holder && holder.side === "away"
          ? cpuMul("off")
          : cpuMul("def");
  } else {
    cpu =
      s.kind === "goalie" ? userMul("g") : s.kind === "defense" ? userMul("def") : userMul("off");
  }
  if (s.kind === "goalie") {
    // Loose goalies keep 75% of the skate cap. Carrying the puck keeps 50%.
    const pace = goaliePace(s);
    if (user && burst) {
      // Same B burst shape as a user winger, then the goalie pace above.
      const carrying = world.puck.owner === s.id;
      const offPuck = carrying ? 1 : 0.9;
      const skate = s.side === "home" ? userMul("off") : cpuMul("off");
      const burstCap = WINGER_BURST * offPuck * 1.14 * skate * pace;
      const burstAccel = WINGER_ACCEL * (carrying ? 1 : 0.92) * 1.16 * skate;
      if (!goalieOutOfCrease(s)) return { cap: burstCap, accel: burstAccel };
      return {
        cap: Math.max(goalieSkateCap(s), burstCap),
        accel: Math.max(WINGER_ACCEL, burstAccel),
      };
    }
    if (goalieOutOfCrease(s)) return { cap: goalieSkateCap(s), accel: WINGER_ACCEL };
    if (user) return { cap: 6.2 * cpu * pace, accel: 12.4 * cpu };
    return { cap: 5.2 * cpu * pace, accel: 9 * cpu };
  }
  if (shootoutCpuShooter(s)) {
    const carrying = world.puck.owner === s.id;
    const offPuck = carrying ? 1 : 0.9;
    const full = (burst ? WINGER_BURST : WINGER_SPEED) * offPuck;
    return {
      cap: full * 1.14,
      accel: WINGER_ACCEL * (carrying ? 1 : 0.92) * 1.16,
    };
  }
  if (s.kind === "defense") {
    const cap = burst ? DEFENSE_BURST : DEFENSE_SPEED;
    return {
      cap: cap * (user ? 1.12 : 0.9) * cpu,
      accel: DEFENSE_ACCEL * (user ? 1.16 : 0.88) * cpu,
    };
  }
  const carrying = world.puck.owner === s.id;
  const offPuck = carrying ? 1 : 0.9;
  const cap = (burst ? WINGER_BURST : WINGER_SPEED) * offPuck;
  return {
    cap: cap * (user ? 1.14 : 0.9) * cpu,
    accel: WINGER_ACCEL * (carrying ? 1 : 0.92) * (user ? 1.16 : 0.88) * cpu,
  };
}

/**
 * Chest toward the other end, away from the net this skater defends.
 * yaw −π/2 faces +X: heading fx = −sin(yaw), fz = −cos(yaw).
 * Does not read velocity. Callers keep vx/vz on the skate direction.
 */
export function lockBackskateYaw(s: Skater): void {
  s.yaw = faceYaw(s.side);
}

/**
 * Loose puck running up to a skater who would skate past it.
 * Returns the pace to ease toward, or null when this is not a reception.
 */
function incomingPuckPace(
  s: Skater,
  wx: number,
  wz: number,
  mag: number,
  burst: boolean,
): number | null {
  if (periodEndLive()) return null;
  if (burst || s.kind === "goalie") return null;
  if (s.dive > 0.04 || s.stun > 0.08 || s.windup > 0.04 || s.follow > 0.02) return null;
  if (s.tumble !== 0 && s.struck > 0.15) return null;
  if (world.faceoff || world.stoppage || world.whistle) return null;
  const puck = world.puck;
  if (puck.owner !== null || puck.y > 0.45 || Math.abs(puck.vy) > 0.8) return null;
  if (world.lastPasser === s.id && world.time - world.lastPass < 0.4) return null;
  if (
    world.lastShooter === s.id &&
    world.lastShoot >= world.lastPass &&
    world.time - world.lastShoot < 0.4
  )
    return null;
  const dx = s.x - puck.x;
  const dz = s.z - puck.z;
  const dist = Math.hypot(dx, dz);
  if (dist < 0.45 || dist > 7.5) return null;
  const pspd = Math.hypot(puck.vx, puck.vz);
  // A fully charged board pass is faster than 16 m/s for the whole lap.
  // That speed is still a reception. Ordinary passes keep the old cap.
  const onBoard = boardPassLoose();
  if (pspd < 2.4 || (!onBoard && pspd > 16) || pspd > 48) return null;
  const px = puck.vx / pspd;
  const pz = puck.vz / pspd;
  const along = dx * px + dz * pz;
  const perp = Math.abs(-dx * pz + dz * px);
  const alongMax = onBoard ? 18 : 6.5;
  const perpMax = onBoard ? 2.4 : 1.45;
  if (along < 0.45 || along > alongMax || perp > perpMax) return null;
  const eta = along / pspd;
  if (eta < 0.04 || eta > (onBoard ? 1.2 : 0.9)) return null;
  if (mag > 0.5 && wx * px + wz * pz < -0.12) return null;
  // A full-charge rim is faster than any skater. Stay at sprint instead of
  // demanding he already match that speed.
  if (onBoard && pspd > 16) return Math.max(2.4, pspd * 0.94);
  const skateAlong = s.vx * px + s.vz * pz;
  if (skateAlong < pspd * 0.92) return null;
  return Math.max(2.4, pspd * 0.94);
}

/** Radians of stride per meter. strideLeft and strideRight each hold for half a turn. */
const STRIDE_PER_M = 2.35;
/** Speed where those stride poses take over. A dive that has stopped still trades feet this fast. */
const STRIDE_SKATE = 2.6;

export function stepStride(s: Skater, dt: number, speed: number): void {
  s.stride += speed * STRIDE_PER_M * dt;
}

/** Stride phase for a path length. Same radians per meter as stepStride. */
export function strideFromTravel(meters: number): number {
  return Math.max(0, meters) * STRIDE_PER_M;
}

function stepDiveStride(s: Skater, dt: number): void {
  if (s.kind === "goalie") return;
  stepStride(s, dt, Math.max(Math.hypot(s.vx, s.vz), STRIDE_SKATE));
}

/** Positive sine is the left pose, matching strideLeft / strideRight. */
export function stridePair<T>(stride: number, left: T, right: T): T {
  return Math.sin(stride) > 0 ? left : right;
}

export function integrateSkater(
  s: Skater,
  wx: number,
  wz: number,
  mag: number,
  burst: boolean,
  dt: number,
): void {
  if (heldBody(s.id)) return;
  noteAiMotor(s.id, burst, mag, skateStats(s, burst && !s.backskate).cap, 0);
  if (s.poke > 0) {
    s.poke = Math.max(0, s.poke - dt);
    if (s.poke === 0) divePokeRoll.delete(s.id);
  }
  if (
    s.kind === "goalie" &&
    world.whistle !== "goal" &&
    (s.tumble !== 0 || s.struck > 0.18 || s.stun > 0.08)
  ) {
    decayGoalieDown(s, dt);
    s.x = goalieLooseLineX(s, dt);
    s.z += s.vz * dt;
    s.vx *= Math.exp(-2.2 * dt);
    s.vz *= Math.exp(-2.2 * dt);
    pullGoalieLooseLine(s);
    collideSkater(s);
    keepInBowl(s);
    return;
  }
  if (s.struck > 0) s.struck = Math.max(0, s.struck - dt);
  syncCheckCycle(s);
  if (s.dive > 1) {
    s.dive -= 2.6 * dt;
    // Stick outside the skate deadzone: lunge on that command. Inside it, keep
    // the velocity the skater already has. Never steer the slide at the puck.
    let dx = 0;
    let dz = 0;
    let aimed = false;
    if (mag > 0.12) {
      const inv = 1 / mag;
      dx = wx * inv;
      dz = wz * inv;
      aimed = true;
      if (s.id !== world.userId && s.kind !== "goalie") {
        const around = avoidCageSteer(s, dx, dz);
        dx = around.ux;
        dz = around.uz;
      }
      // User, CPU, and goalie dives share this slide. 7 m/s² cannot close a wide gap.
      s.vx += dx * 7 * dt;
      s.vz += dz * 7 * dt;
    } else {
      const sp = Math.hypot(s.vx, s.vz);
      if (sp > 0.2) {
        dx = s.vx / sp;
        dz = s.vz / sp;
        aimed = true;
      }
    }
    s.vx *= Math.exp(-1.6 * dt);
    s.vz *= Math.exp(-1.6 * dt);
    const spDive = Math.hypot(s.vx, s.vz);
    if (spDive > 6.5) {
      s.vx *= 6.5 / spDive;
      s.vz *= 6.5 / spDive;
    }
    if (aimed) s.yaw = turnToward(s.yaw, dx, dz, 4, dt);
    s.x = goalieLooseLineX(s, dt);
    s.z += s.vz * dt;
    collideSkater(s);
    keepOnside(s);
    keepHomeDefenseInOz(s);
    if (s.dive <= 1) s.dive = 0.95;
    stepDiveStride(s, dt);
    return;
  }
  if (s.dive > 0) {
    // 2.5× the old 0.78 rate: get-up after the slide, not the dive itself.
    s.dive = Math.max(0, s.dive - 1.95 * dt);
    if (s.id === world.userId && s.kind !== "goalie" && mag > 0.12) {
      const inv = 1 / mag;
      s.yaw = turnToward(s.yaw, wx * inv, wz * inv, 4, dt);
    }
    s.vx *= Math.exp(-6.2 * dt);
    s.vz *= Math.exp(-6.2 * dt);
    s.x = goalieLooseLineX(s, dt);
    s.z += s.vz * dt;
    collideSkater(s);
    keepOnside(s);
    keepHomeDefenseInOz(s);
    s.lean += (0.04 - s.lean) * Math.min(1, 10 * dt);
    s.bank += (0 - s.bank) * Math.min(1, 10 * dt);
    if (s.dive <= 0) {
      s.stun = Math.max(s.stun, 0.16);
      if (s.kind === "goalie") goalieDiveSave.delete(s.id);
    }
    stepDiveStride(s, dt);
    return;
  }
  if (s.celebrate > 0 && !world.stoppage) s.celebrate = Math.max(0, s.celebrate - dt);
  if (s.stun > 0) {
    s.stun = Math.max(0, s.stun - dt);
    s.vx *= Math.exp(-3 * dt);
    s.vz *= Math.exp(-3 * dt);
    s.x = goalieLooseLineX(s, dt);
    s.z += s.vz * dt;
    collideSkater(s);
    keepOnside(s);
    keepHomeDefenseInOz(s);
    return;
  }
  const stance = s.backskate;
  const skatingBurst = burst && !stance;
  const stats = skateStats(s, skatingBurst || s.deke > 0);
  const planting = s.id === world.userId && s.kind !== "goalie" && readShotPlantKeep() < 1;
  const skillPlant = planting && readUserWinding();
  let cap = stats.cap;
  if (stance) cap *= 0.62;
  if (planting) cap *= readShotPlantKeep();
  const speed = Math.hypot(s.vx, s.vz);

  // End of period keeps the glide. The stick-release brake is for live play.
  if (!skillPlant && mag <= 0.1 && !periodEndLive()) {
    s.vx *= Math.exp(-10 * dt);
    s.vz *= Math.exp(-10 * dt);
  }

  const catchPace = incomingPuckPace(s, wx, wz, mag, skatingBurst);
  // Pace above 16 is a full-charge board pass. Do not ease off a sprint to meet it.
  const boardSprint = catchPace !== null && catchPace > 16;
  if (catchPace !== null && !boardSprint) cap = Math.min(cap, Math.max(cap * 0.94, catchPace));
  let appliedAccel = 0;
  if (!skillPlant && mag > 0.12) {
    const inv = 1 / mag;
    let dx = wx * inv;
    let dz = wz * inv;
    if (s.id !== world.userId && s.kind !== "goalie") {
      const around = avoidCageSteer(s, dx, dz);
      dx = around.ux;
      dz = around.uz;
    }
    const user = s.id === world.userId;
    const turnMul = user ? 1.22 : 0.55;
    const turnSpd = 0.8 + Math.min(1, speed / 7);
    if (!stance && s.kind !== "goalie")
      s.yaw = turnToward(s.yaw, dx, dz, TURN * turnMul * turnSpd, dt);
    const a =
      stats.accel *
      (skatingBurst ? 1.35 : 1) *
      mag *
      (catchPace !== null && !boardSprint ? 0.7 : 1);
    appliedAccel = a;
    s.vx += dx * a * dt;
    s.vz += dz * a * dt;
    if (speed > 0.8) {
      const k = Math.min(1, (user ? 7.6 : 6.4) * dt);
      s.vx += (dx * speed - s.vx) * k;
      s.vz += (dz * speed - s.vz) * k;
    }
  }
  if (stance) lockBackskateYaw(s);

  const drag = ICE_DRAG + (skatingBurst ? -0.15 : 0) + (s.deke > 0 ? -0.4 : 0);
  const damp = Math.exp(-drag * dt);
  s.vx *= damp;
  s.vz *= damp;

  const sp = Math.hypot(s.vx, s.vz);
  if (sp > cap) {
    const m = cap / sp;
    s.vx *= m;
    s.vz *= m;
  }
  // Skill Stick plant ignores the left stick. Hold the glide at the reduced cap
  // instead of damping it to a stop.
  if (skillPlant && sp > 0.2) {
    const glide = Math.hypot(s.vx, s.vz);
    if (glide > 0.2) {
      const m = cap / glide;
      s.vx *= m;
      s.vz *= m;
    }
  }
  if (catchPace !== null) {
    const glide = Math.hypot(s.vx, s.vz);
    if (glide > catchPace) {
      const next = glide + (catchPace - glide) * Math.min(1, 1.35 * dt);
      const m = next / glide;
      s.vx *= m;
      s.vz *= m;
    }
  }

  resistAttackingBlue(s, dt, cap, skatingBurst, wx, mag);

  noteAiMotor(s.id, burst, mag, cap, appliedAccel);
  if (s.id === world.userId) {
    keepSkillHitFacing(s);
    keepSkillPokeFacing(s);
  }
  stepCheckClose(s, dt);
  s.x = goalieLooseLineX(s, dt);
  s.z += s.vz * dt;
  collideSkater(s);
  keepOnside(s);
  keepHomeDefenseInOz(s);

  const now = Math.hypot(s.vx, s.vz);
  stepStride(s, dt, now);
  s.lean += ((now / WINGER_SPEED) * 0.22 - s.lean) * Math.min(1, 8 * dt);
  const lat = !skillPlant && mag > 0.12 ? wx * world.camRx + wz * world.camRz : 0;
  s.bank += (-lat * 0.5 - s.bank) * Math.min(1, 10 * dt);
  if (s.deke > 0) {
    s.bank += (0 - s.bank) * Math.min(1, 12 * dt);
    s.lean += (0.08 - s.lean) * Math.min(1, 8 * dt);
  }
  s.burst = skatingBurst ? 1 : 0;
  if (s.deke > 0) s.deke = Math.max(0, s.deke - dt);
  if (s.follow > 0) {
    s.follow = Math.max(0, s.follow - dt);
    if (s.follow <= 0) s.windup = 0;
  }
  if (s.hit > 0) {
    noteShoulderCheck(s);
    s.hit = Math.max(0, s.hit - dt);
    if (s.hit <= 0) {
      endCheckSwing(s.id);
      shoulderCheckArmed.delete(s.id);
    }
  }
  if (s.windup > 0 && mag < 0.01 && s.follow <= 0) s.windup = Math.max(0, s.windup - dt * 1.6);
  noteBackhandWindup(s);
}

/**
 * Gap past the two radii for a goalie pair.
 * 0.28 stopped the resolver at 1.28, so a skater could sit at ~1.6, inside the pads.
 */
export const GOALIE_SEPARATE_PAD = 1;
/** Same-team pair. Radii sum to 0.84, so the gap stays about 2.4 m. */
const DEFENSE_PAIR_PAD = 1.55;
/** Hip-and-chest gap for two skaters. Inside the 1.5 m user check. Stride skates and a check arm still overlap. */
const SKATER_SEPARATE_MIN = 1.25;

/**
 * Board clamp can shove a teammate back inside the gap. Slide that teammate
 * along the tangent until the center gap holds. The carrier's root stays put.
 */
function slideMateOffCarrier(): void {
  const owner = world.puck.owner;
  if (owner === null) return;
  const carrier = world.skaters[owner];
  if (!carrier || carrier.kind === "goalie") return;
  for (const mate of world.skaters) {
    if (mate.id === carrier.id || mate.side !== carrier.side || mate.kind === "goalie") continue;
    if (heldBody(mate.id) || heldBody(carrier.id)) continue;
    let dx = mate.x - carrier.x;
    let dz = mate.z - carrier.z;
    let dist = Math.hypot(dx, dz);
    if (dist >= SKATER_SEPARATE_MIN) continue;
    if (dist < 1e-4) {
      dx = 0.18;
      dz = 0.08 * ((mate.id % 2) * 2 - 1);
      dist = Math.hypot(dx, dz);
    }
    const need = Math.sqrt(SKATER_SEPARATE_MIN * SKATER_SEPARATE_MIN - dist * dist);
    const tx = -dz / dist;
    const tz = dx / dist;
    const x0 = mate.x;
    const z0 = mate.z;
    const vx0 = mate.vx;
    const vz0 = mate.vz;
    let bestX = x0;
    let bestZ = z0;
    let bestD = dist;
    for (const sign of [1, -1]) {
      mate.x = x0 + tx * need * sign;
      mate.z = z0 + tz * need * sign;
      mate.vx = vx0;
      mate.vz = vz0;
      collideSkater(mate);
      const d = Math.hypot(mate.x - carrier.x, mate.z - carrier.z);
      if (d > bestD) {
        bestD = d;
        bestX = mate.x;
        bestZ = mate.z;
      }
    }
    mate.x = bestX;
    mate.z = bestZ;
    mate.vx = vx0;
    mate.vz = vz0;
    collideSkater(mate);
  }
}

export function separateSkaters(): void {
  bowlUserChecks();
  const arr = world.skaters;
  for (let pass = 0; pass < 3; pass++) {
    for (let i = 0; i < arr.length; i++) {
      const A = arr[i]!;
      for (let j = i + 1; j < arr.length; j++) {
        const B = arr[j]!;
        if (heldBody(A.id) || heldBody(B.id)) continue;
        let dx = B.x - A.x;
        let dz = B.z - A.z;
        let dist = Math.hypot(dx, dz);
        if (dist < 1e-4) {
          dx = 0.18;
          dz = 0.08 * ((A.id % 2) * 2 - 1);
          dist = Math.hypot(dx, dz);
        }
        const celebA =
          world.whistle === "goal" &&
          A.celebrate > 0.05 &&
          A.kind !== "goalie" &&
          A.side === B.side;
        const celebB = world.whistle === "goal" && B.celebrate > 0.05 && B.kind !== "goalie";
        const userA = A.id === world.userId;
        const userB = B.id === world.userId;
        const goalieA = A.kind === "goalie";
        const goalieB = B.kind === "goalie";
        const goaliePair = goalieA !== goalieB;
        const defensePair =
          A.kind === "defense" && B.kind === "defense" && A.side === B.side && !goalieA && !goalieB;
        let pad = goalieA || goalieB ? GOALIE_SEPARATE_PAD : 0.2;
        let wA = goalieA ? (A.struck > 0.2 ? 0.62 : 0.08) : A.struck > 0.2 ? 0.28 : 1;
        let wB = goalieB ? (B.struck > 0.2 ? 0.62 : 0.08) : B.struck > 0.2 ? 0.28 : 1;
        if (defensePair) pad = Math.max(pad, DEFENSE_PAIR_PAD);
        if (celebA && celebB) {
          if (userA !== userB) {
            pad = -0.2;
            if (userA) wB = 0.02;
            else wA = 0.02;
          } else {
            pad = -0.14;
          }
        }
        let min = A.radius + B.radius + pad;
        if (!goalieA && !goalieB) min = Math.max(min, SKATER_SEPARATE_MIN);
        if (!goalieA && !goalieB && A.side === B.side) {
          const owner = world.puck.owner;
          if (owner === A.id) {
            wA = 0;
            wB = 1;
          } else if (owner === B.id) {
            wB = 0;
            wA = 1;
          }
        }
        if (dist >= min) continue;
        const nx = dx / dist;
        const nz = dz / dist;
        const pen = min - dist;
        let rv = (B.vx - A.vx) * nx + (B.vz - A.vz) * nz;
        // Unstruck goalies stay at 0.08 until a skater is actually running into them.
        if (goaliePair && rv < -2.2) {
          const bump = Math.min(0.62, 0.24 + (-rv - 2.2) * 0.045);
          if (goalieA && A.struck <= 0.2) wA = Math.max(wA, bump);
          if (goalieB && B.struck <= 0.2) wB = Math.max(wB, bump);
        }
        const sum = wA + wB;
        A.x -= nx * pen * (wA / sum);
        A.z -= nz * pen * (wA / sum);
        B.x += nx * pen * (wB / sum);
        B.z += nz * pen * (wB / sum);
        if (rv < 0) {
          let jimp = rv * 0.78;
          const aFly =
            userCheckSkaters.has(A.id) && A.struck > 0.35 && A.vx * A.vx + A.vz * A.vz > 20.25;
          const bFly =
            userCheckSkaters.has(B.id) && B.struck > 0.35 && B.vx * B.vx + B.vz * B.vz > 20.25;
          if (goaliePair && aFly === bFly && pen > 0.2) jimp *= 1.4;
          if (defensePair) jimp *= 1.85;
          if (aFly !== bFly) jimp *= 0.15;
          A.vx += nx * jimp * (wA / sum) * 2;
          A.vz += nz * jimp * (wA / sum) * 2;
          B.vx -= nx * jimp * (wB / sum) * 2;
          B.vz -= nz * jimp * (wB / sum) * 2;
        }
      }
    }
  }
  for (const s of arr) collideSkater(s);
  slideMateOffCarrier();
  collideRefs();
  holdFaceoffGap();
}

function refIceRadius(r: Referee): number {
  if (r.tumble !== 0 && r.struck > 0.1) {
    const u = Math.min(1, Math.max(0, 1 - r.struck / 1.68));
    const pitch = Math.min(1.12, u * 1.55);
    const roll = Math.abs(Math.sin(u * 4.6 * r.tumbleSpin)) * 0.48;
    return 0.57 + Math.sin(pitch) * 1.48 + roll * 0.55;
  }
  if (r.struck > 0.2) return 0.42 + Math.min(1, r.struck) * 1.23;
  return 0.42;
}

export function collideRefIce(r: Referee): void {
  const ice = resolveRink(r.x, r.z, refIceRadius(r));
  if (!ice.hit) return;
  r.x = ice.x;
  r.z = ice.z;
  const b = bounce(r.vx, r.vz, ice.nx, ice.nz, 0.32);
  r.vx = b.vx;
  r.vz = b.vz;
}

function collideRefs(): void {
  for (const r of refsOnIce()) {
    const rr = 0.45;
    for (const s of world.skaters) {
      const dx = s.x - r.x;
      const dz = s.z - r.z;
      const dist = Math.hypot(dx, dz);
      const min = s.radius + rr;
      if (dist >= min || dist < 1e-4) continue;
      const nx = dx / dist;
      const nz = dz / dist;
      const pen = min - dist;
      s.x += nx * pen * 0.08;
      s.z += nz * pen * 0.08;
      r.x -= nx * pen * 0.92;
      r.z -= nz * pen * 0.92;
      const rv = s.vx * nx + s.vz * nz;
      if (rv < 0 && !userCheckRefs.has(r)) {
        const fly =
          userCheckSkaters.has(s.id) && s.struck > 0.35 && s.vx * s.vx + s.vz * s.vz > 20.25;
        r.vx += nx * rv * (fly ? 0.2 : 0.85);
        r.vz += nz * rv * (fly ? 0.2 : 0.85);
      }
    }
    collideRefIce(r);
  }
}

export function keepInBowl(s: Skater): void {
  if (world.benchDump?.id === s.id) return;
  s.x = Math.max(-RINK_L / 2 + 0.6, Math.min(RINK_L / 2 - 0.6, s.x));
  s.z = Math.max(-RINK_W / 2 + 0.6, Math.min(RINK_W / 2 - 0.6, s.z));
}
