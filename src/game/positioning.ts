/** Support spots, rush joins, screens, stacks, caroms, and board-rail meets. */
import {
  reflectBoard,
  FACEOFF_R,
  FACEOFF_EZ_X,
  FACEOFF_SPOT_Z,
  HASH_MARK_INSIDE,
  GOAL_LINE_X,
  GOAL_W,
  BLUE_X,
  BLUE_LINE_W,
  resolveCage,
  resolveRink,
  RINK_L,
  RINK_W,
} from "./rink";
import {
  cpuCanChase,
  cpuDefenders,
  cpuTargetRank,
  type CarrierWish,
} from "./cpu";
import {
  goalieMayChaseBoard,
  goalieRailZone,
  homeGoalieBehindNetSpot,
} from "./goalie";
import {
  laneZ,
  world,
  type Puck,
  type Skater,
  type SkaterKind,
} from "./types";
import {
  heading,
  NET_SUPPORT_DEPTH,
  NET_SUPPORT_LAT,
  WINGER_SPEED,
} from "./physics";
import { puckDrag } from "./puck";

let simLive!: any;
let cpuMul!: any;
let attackDir!: any;
let defendDir!: any;
let nearestFoe!: any;
let goalieCircleTop!: any;
let chaseEndAt!: any;
let aimPastGoal!: any;
let pursueAroundNet!: any;
let puckOzSide!: any;
let zoneAtX!: any;
let attackSign!: any;
let mustHoldOnside!: any;
let teammatesOf!: any;
let nearestBoards!: any;
let rayBoard!: any;
let rideTangent!: any;
let seatOnRide!: any;
let selfBoardShooter!: any;
let rushCounts!: any;

export function bindPositioningSim(bind: {
  simLive: any;
  cpuMul: any;
  attackDir: any;
  defendDir: any;
  nearestFoe: any;
  goalieCircleTop: any;
  chaseEndAt: any;
  aimPastGoal: any;
  pursueAroundNet: any;
  puckOzSide: any;
  zoneAtX: any;
  attackSign: any;
  mustHoldOnside: any;
  teammatesOf: any;
  nearestBoards: any;
  rayBoard: any;
  rideTangent: any;
  seatOnRide: any;
  selfBoardShooter: any;
  rushCounts: any;
}): void {
  simLive = bind.simLive;
  cpuMul = bind.cpuMul;
  attackDir = bind.attackDir;
  defendDir = bind.defendDir;
  nearestFoe = bind.nearestFoe;
  goalieCircleTop = bind.goalieCircleTop;
  chaseEndAt = bind.chaseEndAt;
  aimPastGoal = bind.aimPastGoal;
  pursueAroundNet = bind.pursueAroundNet;
  puckOzSide = bind.puckOzSide;
  zoneAtX = bind.zoneAtX;
  attackSign = bind.attackSign;
  mustHoldOnside = bind.mustHoldOnside;
  teammatesOf = bind.teammatesOf;
  nearestBoards = bind.nearestBoards;
  rayBoard = bind.rayBoard;
  rideTangent = bind.rideTangent;
  seatOnRide = bind.seatOnRide;
  selfBoardShooter = bind.selfBoardShooter;
  rushCounts = bind.rushCounts;
}


type OzSpot = "slot" | "high" | "circle" | "net" | "bumper" | "hash" | "hashNet" | "hashBoard";


export function slotAmong(s: Skater, kind: SkaterKind, span: number): number {
  const mates = world.skaters.filter((p) => p.side === s.side && p.kind === kind);
  const i = mates.findIndex((p) => p.id === s.id);
  return laneZ(mates.length, Math.max(0, i), span);
}


export function homeDBluePatrol(
  s: Skater,
  attack: number,
  puckZ: number,
  pinch: boolean,
): { tx: number; tz: number } {
  const boards = RINK_W / 2 - 1.7;
  const half = defenseLaneSign(s);
  const u = (Math.sin(world.time * 0.4 + s.id * 1.17) + 1) * 0.5;
  let tz = half * u * boards;
  let tx = attack * (BLUE_X + 1.05);
  if (pinch) {
    tx = attack * (BLUE_X + 3.3);
    const sideZ = Math.max(-boards, Math.min(boards, puckZ));
    tz = tz * 0.42 + sideZ * 0.58;
  }
  return { tx, tz: clampDefensePost(s, tz) };
}


export function clampPassMeet(tx: number, tz: number): { tx: number; tz: number } {
  return {
    tx: Math.max(-RINK_L / 2 + 1.1, Math.min(RINK_L / 2 - 1.1, tx)),
    tz: Math.max(-RINK_W / 2 + 1.1, Math.min(RINK_W / 2 - 1.1, tz)),
  };
}


/**
 * Strong-side cycle spot sits below the attacking goal line.
 * clampLane holds every other aim 2.6 m in front of that line.
 */
export function clampLowCycle(tx: number, tz: number, attack: number): { tx: number; tz: number } {
  const end = attack * (RINK_L / 2 - 1.15);
  const blue = attack * (BLUE_X + 0.35);
  let x = tx;
  if (attack > 0) x = Math.min(end, Math.max(blue, x));
  else x = Math.max(end, Math.min(blue, x));
  const z = Math.max(-RINK_W / 2 + 1.05, Math.min(RINK_W / 2 - 1.05, tz));
  return { tx: x, tz: z };
}


export function clampLane(
  tx: number,
  tz: number,
  attack: number,
  openEnd: 1 | -1 | 0 = 0,
): { tx: number; tz: number } {
  let x = tx;
  if (openEnd !== 0) {
    // The puck's end, not the skater's attack end. A backcheck opens the net
    // they are wrapping, and still stops short of the far goal line.
    const endX = openEnd * (RINK_L / 2 - simLive.END_CHASE_PAD);
    x = openEnd > 0 ? Math.min(x, endX) : Math.max(x, endX);
    const farStop = -openEnd * (GOAL_LINE_X - 2.4);
    x = openEnd > 0 ? Math.max(x, farStop) : Math.min(x, farStop);
  } else {
    const mouth = attack * GOAL_LINE_X;
    if (attack > 0) x = Math.min(x, mouth - 2.6);
    else x = Math.max(x, mouth + 2.6);
    const ownMouth = -mouth;
    if (attack > 0) x = Math.max(x, ownMouth + 2.4);
    else x = Math.min(x, ownMouth - 2.4);
  }
  const zPad = openEnd !== 0 ? 1.05 : 1.6;
  const z = Math.max(-RINK_W / 2 + zPad, Math.min(RINK_W / 2 - zPad, tz));
  return { tx: x, tz: z };
}


function userBehindAwayNet(holder: Skater | null): boolean {
  if (!holder || holder.id !== world.userId || holder.side !== "home") return false;
  const attack = attackDir("home");
  return (holder.x - attack * GOAL_LINE_X) * attack > 0.04;
}


function ozDepth(tx: number, attack: number): number {
  return (attack * GOAL_LINE_X - tx) * attack;
}


export function carrierBelowGoal(x: number, attack: number): boolean {
  return (x - attack * GOAL_LINE_X) * attack > 0.04;
}


function inCarrierCorner(
  tx: number,
  tz: number,
  pivot: { x: number; z: number },
  attack: number,
): boolean {
  const depth = ozDepth(tx, attack);
  const side = Math.abs(pivot.z) > 1.4 ? Math.sign(pivot.z) : 0;
  if (depth < 4.2 && side !== 0 && tz * side > 5.2) return true;
  if (depth < 0.15 && side !== 0 && tz * side > 0.6) return true;
  if (depth < 0.15 && Math.abs(tz) > 3.4) return true;
  if (side !== 0) {
    const cx = attack * (RINK_L / 2 - 1.45);
    const cz = side * (RINK_W / 2 - 1.7);
    if (Math.hypot(tx - cx, tz - cz) < 3.5) return true;
  }
  return false;
}


function shotStacked(
  tx: number,
  tz: number,
  pivot: { x: number; z: number },
  attack: number,
): boolean {
  const depth = Math.max(0.35, ozDepth(tx, attack));
  const cDepth = ozDepth(pivot.x, attack);
  if (cDepth < 0.8) {
    return depth < 6.2 && Math.abs(pivot.z) > 2 && tz * pivot.z > 0 && Math.abs(tz - pivot.z) < 2.4;
  }
  const lineZ = pivot.z * (depth / Math.max(0.45, cDepth));
  if (Math.abs(tz - lineZ) < 2.05) return true;
  const angP = Math.atan2(tz, depth);
  const angC = Math.atan2(pivot.z, Math.max(0.45, cDepth));
  return Math.abs(angP - angC) < 0.28;
}


/** Either spot lies on the other's lane to the net. The depth test is not symmetric. */
function lanesShare(ax: number, az: number, bx: number, bz: number, attack: number): boolean {
  return (
    shotStacked(ax, az, { x: bx, z: bz }, attack) || shotStacked(bx, bz, { x: ax, z: az }, attack)
  );
}


export function laneBlocked(
  x0: number,
  z0: number,
  x1: number,
  z1: number,
  side: "home" | "away",
): boolean {
  const dx = x1 - x0;
  const dz = z1 - z0;
  const len2 = dx * dx + dz * dz;
  if (len2 < 6) return false;
  for (const o of world.skaters) {
    if (o.side === side || o.kind === "goalie") continue;
    const t = ((o.x - x0) * dx + (o.z - z0) * dz) / len2;
    if (t < 0.14 || t > 0.86) continue;
    const px = x0 + dx * t;
    const pz = z0 + dz * t;
    if (Math.hypot(o.x - px, o.z - pz) < 1.22) return true;
  }
  return false;
}


function defenderGap(tx: number, tz: number, side: "home" | "away"): number {
  let best = 28;
  for (const o of world.skaters) {
    if (o.side === side || o.kind === "goalie") continue;
    const d = Math.hypot(o.x - tx, o.z - tz);
    if (d < best) best = d;
  }
  return best;
}


function spotCoord(name: OzSpot, attack: number, weak: number): { tx: number; tz: number } {
  const mouth = attack * GOAL_LINE_X;
  const dot = GOAL_LINE_X - FACEOFF_EZ_X;
  let depth = 6;
  let z = 0;
  if (name === "slot") {
    depth = 5.15;
    z = weak * 1.55;
  } else if (name === "high") {
    depth = 10.35;
    z = weak * 2.45;
  } else if (name === "circle") {
    depth = dot;
    z = weak * FACEOFF_SPOT_Z;
  } else if (name === "net") {
    depth = 3.2;
    z = weak * 1.05;
  } else if (name === "bumper") {
    depth = 7.85;
    z = -weak * 1.15;
  } else {
    depth = Math.max(3.05, dot - FACEOFF_R * 0.55);
    z = weak * (FACEOFF_SPOT_Z - 0.35);
  }
  return { tx: mouth - attack * depth, tz: z };
}


function supportWings(side: "home" | "away", holderId: number): Skater[] {
  return world.skaters
    .filter((p) => p.side === side && p.kind === "winger" && p.id !== holderId)
    .sort((a, b) => a.id - b.id);
}


/** Lateral and depth box. Inside both means the spots are on top of each other. */
const WING_Z_SEP = 5;

const WING_X_STAG = 3;

/** Carrier tape in thinkCarrier already refuses a pass at 18 m. */
const SUPPORT_PASS = 17.8;

const SUPPORT_GAP = 3.2;

/** Past the 0.28 stack angle, so one stride of arrival does not close the lane. */
const CARRIER_SIGHT = 0.4;


/** User is carrying. Teammate spots open up; a CPU carrier keeps the old gaps. */
function userCarrying(): boolean {
  const id = world.puck.owner;
  if (id === null || id !== world.userId) return false;
  const h = world.skaters[id];
  return !!h && h.side === "home" && h.kind !== "goalie";
}


function carrySep(): { z: number; x: number } {
  if (userCarrying()) return { z: 6.6, x: 4.2 };
  return { z: WING_Z_SEP, x: WING_X_STAG };
}


function supportTooClose(ax: number, az: number, bx: number, bz: number): boolean {
  const sep = carrySep();
  return Math.abs(az - bz) < sep.z && Math.abs(ax - bx) < sep.x;
}


/** Open space beside the carrier. x stays put so an onside join is not pulled off its line. */
export function pushOffCarrierZ(
  tx: number,
  tz: number,
  px: number,
  pz: number,
  minD: number,
): { tx: number; tz: number } {
  const dx = tx - px;
  const need = minD * minD - dx * dx;
  if (need <= 0.04) return { tx, tz };
  const want = Math.sqrt(need);
  if (Math.abs(tz - pz) >= want - 0.05) return { tx, tz };
  const side = Math.abs(tz - pz) < 0.08 ? (tz >= pz ? 1 : -1) : Math.sign(tz - pz);
  return { tx, tz: pz + side * want };
}


export function readNzSafetyFrame(): number {
  return simLive.nzSafetyFrame;
}

export function writeNzSafetyFrame(frame: number): void {
  simLive.nzSafetyFrame = frame;
}

export function readNzSafetyId(): number {
  return simLive.nzSafetyId;
}

export function writeNzSafetyId(id: number): void {
  simLive.nzSafetyId = id;
}


function wingAimsThisFrame(): Map<number, { tx: number; tz: number }> {
  if (simLive.wingAimFrame !== world.time) {
    simLive.wingAimFrame = world.time;
    simLive.wingAim.clear();
    seedDLedWingAims();
  }
  return simLive.wingAim;
}


/** Rush lanes are known before either wing thinks, so a later spread cannot pull the far wing in. */
function seedDLedWingAims(): void {
  const holder = dLedRushHolder();
  if (!holder) return;
  for (const s of world.skaters) {
    if (s.side !== holder.side || s.kind !== "winger") continue;
    if (s.id === holder.id || s.id === world.userId) continue;
    const spot = dLedRushSpot(s);
    if (!spot) continue;
    simLive.wingAim.set(s.id, { tx: spot.tx, tz: spot.tz });
  }
}


export function noteWingAim(id: number, tx: number, tz: number): void {
  wingAimsThisFrame().set(id, { tx, tz });
}


function wingBias(s: Skater): number {
  const sign = wingRoleSign(s);
  if (sign !== 0) return sign;
  return s.id % 2 === 0 ? 1 : -1;
}


function wingLaneBox(attack: number): { minX: number; maxX: number; minZ: number; maxZ: number } {
  const mouth = attack * GOAL_LINE_X;
  const ownMouth = -mouth;
  const minZ = -RINK_W / 2 + 1.6;
  const maxZ = RINK_W / 2 - 1.6;
  if (attack > 0) return { minX: ownMouth + 2.4, maxX: mouth - 2.6, minZ, maxZ };
  return { minX: mouth + 2.6, maxX: ownMouth - 2.4, minZ, maxZ };
}


function legalWingX(x: number, s: Skater): number {
  const attack = attackDir(s.side);
  const box = wingLaneBox(attack);
  let n = Math.max(box.minX, Math.min(box.maxX, x));
  if (mustHoldOnside(s)) {
    const cap = attack * (BLUE_X - 0.5);
    n = attack > 0 ? Math.min(n, cap) : Math.max(n, cap);
  }
  return n;
}


function occupyHomeWings(
  selfId: number,
  withCarrier: boolean,
): { x: number; z: number; carrier: boolean }[] {
  const self = world.skaters[selfId];
  if (!self) return [];
  const aims = wingAimsThisFrame();
  const holderId = world.puck.owner;
  const out: { x: number; z: number; carrier: boolean }[] = [];
  for (const o of world.skaters) {
    if (o.side !== self.side || o.kind !== "winger" || o.id === selfId) continue;
    if (holderId === o.id) {
      if (withCarrier) out.push({ x: o.x, z: o.z, carrier: true });
      continue;
    }
    if (o.id === world.userId) {
      out.push({ x: o.x, z: o.z, carrier: false });
      continue;
    }
    const aim = aims.get(o.id);
    if (aim) {
      out.push({ x: aim.tx, z: aim.tz, carrier: false });
      continue;
    }
    const h = simLive.ozHold.get(o.id);
    if (h) out.push({ x: h.tx, z: h.tz, carrier: false });
  }
  return out;
}


function homeWingBlocked(tx: number, tz: number, s: Skater): boolean {
  if (s.kind !== "winger") return false;
  const attack = attackDir(s.side);
  for (const p of occupyHomeWings(s.id, false)) {
    if (supportTooClose(tx, tz, p.x, p.z)) return true;
    if (lanesShare(tx, tz, p.x, p.z, attack)) return true;
  }
  return false;
}


export function spreadHomeWing(s: Skater, tx: number, tz: number): { tx: number; tz: number } {
  if (s.kind !== "winger") return { tx, tz };
  const attack = attackDir(s.side);
  const box = wingLaneBox(attack);
  const bias = wingBias(s);
  let x = legalWingX(tx, s);
  let z = Math.max(box.minZ, Math.min(box.maxZ, tz));
  const occ = occupyHomeWings(s.id, true);
  const sep = carrySep();
  const clampZ = (nz: number) => Math.max(box.minZ, Math.min(box.maxZ, nz));
  for (let n = 0; n < 8; n++) {
    let moved = false;
    for (const p of occ) {
      if (supportTooClose(x, z, p.x, p.z)) {
        const dirZ = Math.abs(z - p.z) < 0.08 ? bias : Math.sign(z - p.z) || bias;
        const nz = clampZ(p.z + dirZ * sep.z);
        if (Math.abs(nz - p.z) >= sep.z - 0.05 && !supportTooClose(x, nz, p.x, p.z)) {
          z = nz;
          moved = true;
          continue;
        }
        const dirX = Math.abs(x - p.x) < 0.08 ? -attack : Math.sign(x - p.x) || -attack;
        let nx = legalWingX(p.x + dirX * sep.x, s);
        if (supportTooClose(nx, z, p.x, p.z) || (nx - x) * attack < -0.05) {
          const alt = legalWingX(p.x - dirX * sep.x, s);
          if (!supportTooClose(alt, z, p.x, p.z) && (alt - x) * attack >= -0.05) nx = alt;
        }
        if (
          (nx - x) * attack >= -0.05 &&
          !supportTooClose(nx, z, p.x, p.z) &&
          Math.abs(nx - x) > 0.04
        ) {
          x = nx;
          moved = true;
          continue;
        }
        const nudge = clampZ(z + dirZ * Math.max(1.4, sep.z - Math.abs(z - p.z)));
        if (Math.abs(nudge - p.z) > Math.abs(z - p.z) + 0.25) {
          z = nudge;
          moved = true;
        }
        continue;
      }
      const onCarrierLane = shotStacked(x, z, p, attack);
      const shared = onCarrierLane || (!p.carrier && shotStacked(p.x, p.z, { x, z }, attack));
      if (shared) {
        const dirZ = Math.abs(z - p.z) < 0.08 ? bias : Math.sign(z - p.z) || bias;
        let nz = clampZ(z + dirZ * 2.6);
        const still =
          shotStacked(x, nz, p, attack) ||
          (!p.carrier && shotStacked(p.x, p.z, { x, z: nz }, attack));
        if (still) nz = clampZ(z - dirZ * 2.6);
        if (Math.abs(nz - z) > 0.04) {
          z = nz;
          moved = true;
        }
      }
    }
    if (!moved) break;
  }
  x = legalWingX(x, s);
  z = clampZ(z);
  noteWingAim(s.id, x, z);
  return { tx: x, tz: z };
}


function teammateNear(tx: number, tz: number, s: Skater, holderId: number): boolean {
  if (s.kind !== "winger") return false;
  const attack = attackDir(s.side);
  for (const o of world.skaters) {
    if (o.id === s.id || o.id === holderId || o.side !== s.side || o.kind !== "winger") continue;
    const aim = wingAimsThisFrame().get(o.id);
    const h = simLive.ozHold.get(o.id);
    const px = aim ? aim.tx : h ? h.tx : o.id === world.userId ? o.x : Number.NaN;
    const pz = aim ? aim.tz : h ? h.tz : o.id === world.userId ? o.z : Number.NaN;
    if (!Number.isFinite(px) || !Number.isFinite(pz)) continue;
    if (supportTooClose(tx, tz, px, pz)) return true;
    if (lanesShare(tx, tz, px, pz, attack)) return true;
  }
  return homeWingBlocked(tx, tz, s);
}


export function puckInNeutralZone(): boolean {
  const x = world.puck.x;
  return x >= -BLUE_X + 0.35 && x <= BLUE_X - 0.4;
}


/** A defender between the carrier and the spot. Wider than laneBlocked, so a near miss still hides it. */
function behindDefender(
  pivot: { x: number; z: number },
  tx: number,
  tz: number,
  side: "home" | "away",
): boolean {
  const dx = tx - pivot.x;
  const dz = tz - pivot.z;
  const len2 = dx * dx + dz * dz;
  if (len2 < 4) return false;
  for (const o of world.skaters) {
    if (o.side === side || o.kind === "goalie") continue;
    const t = ((o.x - pivot.x) * dx + (o.z - pivot.z) * dz) / len2;
    if (t < 0.08 || t > 0.94) continue;
    const px = pivot.x + dx * t;
    const pz = pivot.z + dz * t;
    if (Math.hypot(o.x - px, o.z - pz) < 1.7) return true;
  }
  return false;
}


/**
 * Replay-frame-337 adjusted LW, home attacking -x, opposite the puck-side boards.
 * Boards beside the end-zone hash, not a neutral-zone cut.
 */
const D_LED_BOARD_ALONG = 20.447455698759427;

const D_LED_BOARD_Z = 12.292996327550926;

/** Same frame, trailer just inside the attacking blue and on the center line. */
const D_LED_TRAILER_ALONG = 7.927440395050955;

/** Same frame, RW sits this far toward the defending net from the deepest opposing skater. */
const D_LED_SAFETY_GAP = 1.443194390938851;

const D_LED_SAFETY_Z = 12.0780860968478;


/** Goal-side hash line meeting the circle on the center-ice side of that dot. */
function hashCirclePoint(attack: number, sign: number): { tx: number; tz: number } {
  const side = sign < 0 ? -1 : 1;
  const dotX = attack * FACEOFF_EZ_X;
  const dotZ = side * FACEOFF_SPOT_Z;
  const inner = HASH_MARK_INSIDE / 2;
  const reach = Math.sqrt(Math.max(0, FACEOFF_R * FACEOFF_R - inner * inner));
  return { tx: dotX + attack * inner, tz: dotZ - side * reach };
}


/** Boards next to the end-zone hash. `sign` is that wing's wall. */
function hashBoardPoint(attack: number, sign: number): { tx: number; tz: number } {
  const side = sign < 0 ? -1 : 1;
  return { tx: attack * D_LED_BOARD_ALONG, tz: side * D_LED_BOARD_Z };
}


/** `sign` is the ice side. Bumper's coord stores the opposite sign; flip it back. */
function supportCoord(name: OzSpot, attack: number, sign: number): { tx: number; tz: number } {
  if (name === "hashNet") return hashCirclePoint(attack, sign);
  if (name === "hashBoard") return hashBoardPoint(attack, sign);
  const base = spotCoord(name, attack, sign);
  if (name === "bumper") return { tx: base.tx, tz: -base.tz };
  return base;
}


function clampSupportBox(tx: number, tz: number, attack: number): { tx: number; tz: number } {
  const box = wingLaneBox(attack);
  return {
    tx: Math.max(box.minX, Math.min(box.maxX, tx)),
    tz: Math.max(box.minZ, Math.min(box.maxZ, tz)),
  };
}


function clampSupportPass(
  pivot: { x: number; z: number },
  tx: number,
  tz: number,
): { tx: number; tz: number } {
  const dx = tx - pivot.x;
  const dz = tz - pivot.z;
  const dist = Math.hypot(dx, dz);
  if (dist <= SUPPORT_PASS || dist < 0.01) return { tx, tz };
  const k = SUPPORT_PASS / dist;
  return { tx: pivot.x + dx * k, tz: pivot.z + dz * k };
}


/**
 * The rush join already has this forward inside the blue.
 * A support spot may slide, but it may not step back across the line.
 */
function keepSupportInside(s: Skater, tx: number, tz: number): { tx: number; tz: number } {
  const attack = attackDir(s.side);
  const edge = BLUE_X + BLUE_LINE_W * 0.5;
  const along = s.x * attack;
  if (along <= edge + 0.35) return { tx, tz };
  if (tx * attack >= edge + 0.55) return { tx, tz };
  return clampSupportBox(s.x, tz, attack);
}


export function supportLegal(
  s: Skater,
  pivot: { x: number; z: number },
  attack: number,
  tx: number,
  tz: number,
  holderId: number,
): boolean {
  const box = wingLaneBox(attack);
  if (tx < box.minX - 0.02 || tx > box.maxX + 0.02) return false;
  if (tz < box.minZ - 0.02 || tz > box.maxZ + 0.02) return false;
  if (ozDepth(tx, attack) < 2.7) return false;
  const dist = Math.hypot(tx - pivot.x, tz - pivot.z);
  const minD = holderId === world.userId && userCarrying() ? 6.3 : 3.55;
  if (dist < minD || dist >= 18) return false;
  if (inCarrierCorner(tx, tz, pivot, attack)) return false;
  if (laneBlocked(pivot.x, pivot.z, tx, tz, s.side)) return false;
  if (behindDefender(pivot, tx, tz, s.side)) return false;
  if (defenderGap(tx, tz, s.side) < SUPPORT_GAP) return false;
  if (shotStacked(tx, tz, pivot, attack)) return false;
  if (teammateNear(tx, tz, s, holderId)) return false;
  return true;
}


/** A held support spot on the other wing, once the reason to be there is gone. */
function heldOffWing(s: Skater, tz: number): boolean {
  const natural = wingRoleSign(s);
  if (natural === 0) return false;
  return tz * natural < -0.8;
}


function supportHoldSpoiled(
  s: Skater,
  pivot: { x: number; z: number },
  attack: number,
  holderId: number,
  inZone: boolean,
): boolean {
  const prev = simLive.ozHold.get(s.id);
  if (!prev) return true;
  // A missed pass must not leave a wing parked on the opposite point or dot.
  if (heldOffWing(s, prev.tz)) return true;
  if (inZone && !mustHoldOnside(s) && prev.tx * attack < BLUE_X + 0.15) return true;
  return !supportLegal(s, pivot, attack, prev.tx, prev.tz, holderId);
}


/** In the zone: low weak, high strong, bumper opposite. Outside: the same sides, held at the blue. */
function rolePlan(
  role: number,
  weak: number,
  inZone: boolean,
): { name: OzSpot; sign: number; lats: number[] }[] {
  const strong = -weak || 1;
  const slot = role % 3;
  if (!inZone) {
    if (slot === 0) return [{ name: "high", sign: weak, lats: [0, 4.4, 6.4] }];
    if (slot === 1) return [{ name: "high", sign: strong, lats: [0, 4.4, 6.4] }];
    return [{ name: "circle", sign: weak, lats: [0, 3.2] }];
  }
  if (slot === 0) {
    return [
      { name: "slot", sign: weak, lats: [0, 4.4, 6.4] },
      { name: "net", sign: weak, lats: [0, 4.4, 6.4] },
    ];
  }
  if (slot === 1) {
    return [
      { name: "high", sign: strong, lats: [0, 4.4, 6.6] },
      { name: "circle", sign: strong, lats: [0, 3.2] },
    ];
  }
  return [
    { name: "bumper", sign: weak, lats: [7.2, 8.6, 5.8] },
    { name: "high", sign: weak, lats: [6.2, 8.2, 4.4] },
  ];
}


function carrierSight(
  tx: number,
  tz: number,
  pivot: { x: number; z: number },
  attack: number,
): boolean {
  const depth = Math.max(0.35, ozDepth(tx, attack));
  const cDepth = Math.max(0.45, ozDepth(pivot.x, attack));
  return Math.abs(Math.atan2(tz, depth) - Math.atan2(pivot.z, cDepth)) >= CARRIER_SIGHT;
}


function seekRoleSpot(
  s: Skater,
  pivot: { x: number; z: number },
  attack: number,
  name: OzSpot,
  sign: number,
  lats: number[],
  holderId: number,
  clear: boolean,
): { tx: number; tz: number } | null {
  const base = supportCoord(name, attack, sign);
  const baseDepth = ozDepth(base.tx, attack);
  for (const dep of [0, 3.05, -2.2]) {
    for (const lat of lats) {
      const depth = Math.max(2.85, Math.min(16.2, baseDepth + dep));
      let spot = clampSupportBox(xFromOzDepth(attack, depth), base.tz + sign * lat, attack);
      const pulled = clampSupportPass(pivot, spot.tx, spot.tz);
      spot = clampSupportBox(pulled.tx, pulled.tz, attack);
      spot = keepSupportInside(s, spot.tx, spot.tz);
      spot = clampSupportBox(spot.tx, spot.tz, attack);
      if (!supportLegal(s, pivot, attack, spot.tx, spot.tz, holderId)) continue;
      if (clear && !carrierSight(spot.tx, spot.tz, pivot, attack)) continue;
      return spot;
    }
  }
  return null;
}


/** Onside shelf. Stay on the skater's side of the carrier so the skate does not stall on him. */
function seekShelf(
  s: Skater,
  pivot: { x: number; z: number },
  attack: number,
  sign: number,
  holderId: number,
  clear: boolean,
): { tx: number; tz: number } | null {
  const cap = attack * (BLUE_X - 0.55);
  for (const lat of [6.2, 11, 8.4]) {
    let spot = clampSupportBox(cap, sign * lat, attack);
    const pulled = clampSupportPass(pivot, spot.tx, spot.tz);
    spot = clampSupportBox(pulled.tx, pulled.tz, attack);
    if (!supportLegal(s, pivot, attack, spot.tx, spot.tz, holderId)) continue;
    if (clear && !carrierSight(spot.tx, spot.tz, pivot, attack)) continue;
    return spot;
  }
  return null;
}


export function supportSpot(
  s: Skater,
  pivot: { x: number; z: number },
  holderId: number,
): { tx: number; tz: number } {
  const led = dLedRushSpot(s);
  if (led) {
    noteWingAim(s.id, led.tx, led.tz);
    simLive.ozHold.delete(s.id);
    return { tx: led.tx, tz: led.tz };
  }
  if (forwardRole(s) === "bumper") {
    const attack = attackDir(s.side);
    const spot = bumperHighSpot(attack, s);
    const boxed = clampSupportBox(spot.tx, spot.tz, attack);
    const use = spreadHomeWing(s, boxed.tx, boxed.tz);
    noteWingAim(s.id, use.tx, use.tz);
    simLive.ozHold.delete(s.id);
    return use;
  }
  const attack = attackDir(s.side);
  const slotHolder = holderId >= 0 ? world.skaters[holderId] : null;
  if (slotHolder && s.id !== slotHolder.id && s.kind === "winger") {
    const slot = wingSlotSupportSpot(slotHolder, s);
    if (slot) {
      noteWingAim(s.id, slot.tx, slot.tz);
      simLive.ozHold.set(s.id, {
        tx: slot.tx,
        tz: slot.tz,
        until: world.time + 30,
        picked: world.time,
        calm: false,
        settled: 0,
      });
      return slot;
    }
  }
  const now = world.time;
  const prev = simLive.ozHold.get(s.id);
  const inZone = pivot.x * attack > BLUE_X - 0.4;
  const weak = Math.abs(pivot.z) > 1.15 ? -Math.sign(pivot.z) : 1;

  if (prev && !supportHoldSpoiled(s, pivot, attack, holderId, inZone)) {
    const kept = keepSupportInside(s, prev.tx, prev.tz);
    if (
      Math.hypot(kept.tx - prev.tx, kept.tz - prev.tz) < 0.05 ||
      supportLegal(s, pivot, attack, kept.tx, kept.tz, holderId)
    ) {
      prev.tx = kept.tx;
      prev.tz = kept.tz;
      noteWingAim(s.id, kept.tx, kept.tz);
      return { tx: kept.tx, tz: kept.tz };
    }
  }

  const wings = supportWings(s.side, holderId);
  const role = Math.max(
    0,
    wings.findIndex((p) => p.id === s.id),
  );
  const plan = rolePlan(role, weak, inZone);
  const natural = wingRoleSign(s);
  let pick: { tx: number; tz: number } | null = null;
  if (!inZone) {
    const ownSide = Math.sign(s.z - pivot.z) || weak;
    const shelfSigns = natural !== 0 ? [natural] : [ownSide, -ownSide || weak];
    for (const sign of shelfSigns) {
      for (const clear of [true, false]) {
        pick = seekShelf(s, pivot, attack, sign, holderId, clear);
        if (pick && (natural === 0 || pick.tz * natural >= -0.8)) break;
        pick = null;
      }
      if (pick) break;
    }
  }
  if (!pick) {
    // A natural wing searches his own side first and does not flip onto the other point.
    const sideOrder = natural !== 0 ? [1] : [1, -1];
    for (const side of sideOrder) {
      for (const clear of [true, false]) {
        for (const item of plan) {
          let sign = side > 0 ? item.sign : -item.sign || weak;
          if (natural !== 0) sign = natural;
          pick = seekRoleSpot(s, pivot, attack, item.name, sign, item.lats, holderId, clear);
          if (pick && heldOffWing(s, pick.tz)) pick = null;
          if (pick) break;
        }
        if (pick) break;
      }
      if (pick) break;
    }
  }
  if (!pick) {
    const spare = plan[0] ?? { name: "high" as OzSpot, sign: weak, lats: [0] };
    const spareSign = natural !== 0 ? natural : spare.sign;
    const base = supportCoord(spare.name, attack, spareSign);
    const pulled = clampSupportPass(pivot, base.tx, base.tz);
    const boxed = clampSupportBox(pulled.tx, pulled.tz, attack);
    pick = keepSupportInside(s, boxed.tx, boxed.tz);
  }
  const spreadPick = spreadHomeWing(s, pick.tx, pick.tz);
  let use = supportLegal(s, pivot, attack, spreadPick.tx, spreadPick.tz, holderId)
    ? spreadPick
    : pick;
  if (holderId === world.userId && userCarrying()) {
    const pushed = pushOffCarrierZ(use.tx, use.tz, pivot.x, pivot.z, 6.3);
    use = clampSupportBox(pushed.tx, pushed.tz, attack);
  }
  if (heldOffWing(s, use.tz)) {
    use = clampSupportBox(use.tx, natural * Math.max(2.2, Math.abs(use.tz)), attack);
  }
  noteWingAim(s.id, use.tx, use.tz);
  simLive.ozHold.set(s.id, {
    tx: use.tx,
    tz: use.tz,
    until: now + 30,
    picked: now,
    calm: false,
    settled: 0,
  });
  return { tx: use.tx, tz: use.tz };
}


export function wrapChaseTarget(s: Skater, holder: Skater): { tx: number; tz: number } {
  const end = chaseEndAt(holder.x, holder.z) || ((Math.sign(holder.x) || 1) as 1 | -1);
  return pursueAroundNet(s, holder.x, holder.z, holder.vx, holder.vz, end);
}


export function houseDefenderId(side: "home" | "away"): number {
  let d: Skater | null = null;
  for (const p of world.skaters) {
    if (p.side !== side || p.kind !== "defense") continue;
    if (!d || p.id < d.id) d = p;
  }
  return d ? d.id : -1;
}


let endChaseFrame = Number.NaN;

let endChaseKey = "";


function nearestEndChaser(side: "home" | "away", x: number, z: number): number {
  let best = -1;
  let bestD = Infinity;
  const pool: Skater[] = [];
  for (const p of world.skaters) {
    if (p.side !== side || !cpuCanChase(p)) continue;
    pool.push(p);
  }
  const sided = pool.filter((p) => coversLooseSide(p, z));
  const choices = sided.length > 0 ? sided : pool;
  // A board pass is selected by who reaches the moving puck, not who is
  // standing at the spot it is leaving.
  const rail = boardPassLoose() ? boardRailSamples() : null;
  for (const p of choices) {
    let d = Math.hypot(p.x - x, p.z - z);
    if (rail) {
      const late = railArrivalLate(p, rail);
      d = late === null ? d + 40 : late;
    }
    if (d < bestD - 0.001 || (Math.abs(d - bestD) <= 0.001 && (best < 0 || p.id < best))) {
      bestD = d;
      best = p.id;
    }
  }
  return best;
}


/** Nearest eligible CPU on each team that should pursue this end. */
function endChaserIds(
  x: number,
  z: number,
  holderSide: "home" | "away" | null,
): { home: number; away: number } {
  const key = `${world.time}:${holderSide ?? "loose"}:${Math.round(x * 20)}:${Math.round(z * 20)}`;
  if (endChaseFrame === world.time && endChaseKey === key) {
    return { home: simLive.endChaseHome, away: simLive.endChaseAway };
  }
  endChaseFrame = world.time;
  endChaseKey = key;
  simLive.endChaseHome = holderSide === "home" ? -1 : nearestEndChaser("home", x, z);
  simLive.endChaseAway = holderSide === "away" ? -1 : nearestEndChaser("away", x, z);
  return { home: simLive.endChaseHome, away: simLive.endChaseAway };
}


/**
 * Loose puck: nearest CPU on each team. Carrier: nearest CPU on the other team.
 * A pass receiver also goes, so the puck is not left at the mouth.
 */
export function endChaseJob(
  s: Skater,
  holder: Skater | null,
  passToMe: boolean,
): { end: 1 | -1; holder: Skater | null } | null {
  if (!cpuCanChase(s) || world.faceoff || world.stoppage || world.whistle) return null;
  if (passToMe && !passClearlyMissed(s)) return null;
  const puck = world.puck;
  if (holder) {
    const end = chaseEndAt(holder.x, holder.z);
    if (end === 0 || holder.side === s.side) return null;
    const ids = endChaserIds(holder.x, holder.z, holder.side);
    const mine = s.side === "home" ? ids.home : ids.away;
    if (s.id !== mine) return null;
    return { end, holder };
  }
  if (puck.y > 1.25) return null;
  const end = chaseEndAt(puck.x, puck.z);
  if (end === 0) return null;
  // Look ahead on the board path so a fast rim is claimed where it is going.
  const ahead = boardPassLoose() ? boardRailLook() : null;
  const ids = endChaserIds(ahead ? ahead.x : puck.x, ahead ? ahead.z : puck.z, null);
  const mine = s.side === "home" ? ids.home : ids.away;
  if (s.id !== mine && !passToMe) return null;
  return { end, holder: null };
}


export function repulsion(s: Skater): { x: number; z: number } {
  let x = 0;
  let z = 0;
  const carrier = world.puck.owner;
  const passTo = world.lastPassTo === s.id && world.time - world.lastPass < 2.2;
  for (const o of world.skaters) {
    if (o.id === s.id) continue;
    const dx = s.x - o.x;
    const dz = s.z - o.z;
    const d = Math.hypot(dx, dz);
    let min = o.kind === "goalie" || s.kind === "goalie" ? 2.5 : 4.2;
    if (s.side === o.side && s.kind !== "goalie" && o.kind !== "goalie") min = 5.6;
    if (!passTo && carrier === o.id && s.side === o.side && s.kind !== "goalie") min = 5.8;
    if (carrier === s.id || carrier === o.id) min += 0.35;
    if (carrier === s.id && o.side !== s.side && o.kind !== "goalie") min = 6.2;
    if (pressingUserCarrier(s) && (o.id === world.userId || pressingUserCarrier(o))) {
      min = o.id === world.userId ? 0.92 : 1.25;
    }
    if (d < min && d > 0.01) {
      let w = ((min - d) / min) * (carrier === o.id && s.side === o.side ? 2.2 : 1.7);
      if (carrier === s.id && o.side !== s.side && o.kind !== "goalie") {
        const closing = ((s.x - o.x) * o.vx + (s.z - o.z) * o.vz) / d;
        if (closing > 0.35) w *= 1.6;
      }
      x += (dx / d) * w;
      z += (dz / d) * w;
    }
  }
  return { x, z };
}


export function opposingGoalie(side: "home" | "away"): boolean {
  return world.skaters.some((p) => p.kind === "goalie" && p.side !== side);
}


/** Same push the carrier uses at the bottom of thinkCarrier, including the offense slider. */
export function carrierPush(
  s: Skater,
  attack: number,
  tx: number,
  tz: number,
  mag: number,
  burst: boolean,
): CarrierWish {
  const c = clampLane(tx, tz, attack);
  const dx = c.tx - s.x;
  const dz = c.tz - s.z;
  const dist = Math.hypot(dx, dz) || 1;
  const rep = repulsion(s);
  const foe = nearestFoe(s);
  let repW = 0.55;
  if (foe.foe && foe.d < 5.5 && world.puck.owner === s.id) {
    const closing =
      ((s.x - foe.foe.x) * foe.foe.vx + (s.z - foe.foe.z) * foe.foe.vz) / Math.max(0.2, foe.d);
    if (closing > 0.35) repW = 1.15;
  }
  let m = dist < 1.2 ? Math.min(mag, 0.4) : mag;
  if (s.side === "away") m *= Math.min(1, 0.45 + cpuMul("off") * 0.55);
  return {
    wx: dx / dist + rep.x * repW,
    wz: dz / dist + rep.z * repW,
    mag: m,
    burst,
  };
}


/**
 * Opponents in the pass lane, including a goalie who has come out.
 * Wider than laneBlocked, which missed a stick beside the lane and skipped goalies.
 */
export function passTraffic(
  x0: number,
  z0: number,
  x1: number,
  z1: number,
  side: "home" | "away",
): number {
  const dx = x1 - x0;
  const dz = z1 - z0;
  const len2 = dx * dx + dz * dz;
  if (len2 < 4) return 0;
  let n = 0;
  for (const o of world.skaters) {
    if (o.side === side) continue;
    const t = ((o.x - x0) * dx + (o.z - z0) * dz) / len2;
    if (t < 0.1 || t > 0.9) continue;
    const px = x0 + dx * t;
    const pz = z0 + dz * t;
    const reach = o.kind === "goalie" ? 1.65 : 1.9;
    if (Math.hypot(o.x - px, o.z - pz) < reach) n += 1;
  }
  return n;
}


/**
 * Open one-timer target, including a teammate on the crease.
 * A lane through an opponent is skipped. Among open looks, the better finish wins.
 * rushCounts has already required two attackers and no defender.
 */
export function oddManOneTimerMate(s: Skater, attack: number): Skater | null {
  const mouth = attack * GOAL_LINE_X;
  let best: Skater | null = null;
  let bestScore = 0;
  for (const m of teammatesOf(s)) {
    if (m.stun > 0.2 || m.struck > 0.3 || m.dive > 0 || m.tumble !== 0) continue;
    const depth = (mouth - m.x) * attack;
    if (depth < -0.8 || depth > 15.5) continue;
    if (Math.abs(m.z) > 8.8) continue;
    const md = Math.hypot(m.x - s.x, m.z - s.z);
    if (md < 3.4 || md > 17.6) continue;
    const lateral = Math.abs(m.z - s.z);
    if (lateral < 1.5 && (m.x - s.x) * attack < 1.2) continue;
    if (laneBlocked(s.x, s.z, m.x, m.z, s.side) || passTraffic(s.x, s.z, m.x, m.z, s.side) > 0)
      continue;
    const score = cpuTargetRank(s, m) + lateral * 0.03;
    if (score > bestScore) {
      bestScore = score;
      best = m;
    }
  }
  return best;
}


/** Rush teammate not yet in the slot, close enough that a one-timer pass can develop. */
export function oddManComing(s: Skater, attack: number): Skater | null {
  const mouth = attack * GOAL_LINE_X;
  let best: Skater | null = null;
  let bestD = 18;
  for (const m of teammatesOf(s)) {
    if (m.stun > 0.45 || m.struck > 0.5 || m.dive > 0 || m.tumble !== 0) continue;
    const depth = (mouth - m.x) * attack;
    if (depth < 4 || depth > 22) continue;
    const md = Math.hypot(m.x - s.x, m.z - s.z);
    if (md < 3.4 || md > 17.6 || md >= bestD) continue;
    if ((m.x - world.puck.x) * attack < -9) continue;
    const lateral = Math.abs(m.z - s.z);
    const ahead = (m.x - s.x) * attack;
    if (lateral < 1.6 && ahead < 2) continue;
    bestD = md;
    best = m;
  }
  return best;
}


export function inPressPeel(id: number): boolean {
  const a = simLive.pressPeelAt.get(id);
  const b = simLive.pressPeelEnd.get(id);
  if (a === undefined || b === undefined) return false;
  return world.time >= a && world.time < b;
}


export function userPressIds(holder: Skater): { primary: number; second: number } {
  if (simLive.pressCacheT === world.time) return { primary: simLive.pressPrimary, second: simLive.pressSecond };
  const dist = (p: Skater) => Math.hypot(p.x - holder.x, p.z - holder.z);
  const foes: Skater[] = [];
  for (const p of world.skaters) {
    if (p.side === holder.side || p.kind === "goalie") continue;
    if (p.stun > 0.45 || p.struck > 0.5) continue;
    foes.push(p);
  }
  foes.sort((a, b) => dist(a) - dist(b));
  const defs = foes.filter((p) => p.kind === "defense");
  const primary = defs[0] ?? foes[0];
  let second = -1;
  if (primary) {
    const d2 = defs.find((p) => p.id !== primary.id && dist(p) < simLive.PRESS_JOIN);
    if (d2) second = d2.id;
    else {
      const f2 = foes.find(
        (p) => p.id !== primary.id && p.kind !== "defense" && dist(p) < simLive.PRESS_JOIN,
      );
      if (f2) second = f2.id;
    }
  }
  simLive.pressCacheT = world.time;
  simLive.pressPrimary = primary ? primary.id : -1;
  simLive.pressSecond = second;
  return { primary: simLive.pressPrimary, second: simLive.pressSecond };
}


function pressingUserCarrier(s: Skater): boolean {
  if (s.kind === "goalie") return false;
  const holder = world.puck.owner !== null ? world.skaters[world.puck.owner] : null;
  if (!holder || holder.id !== world.userId || holder.kind === "goalie" || holder.side === s.side)
    return false;
  if (inPressPeel(s.id)) return false;
  const ids = userPressIds(holder);
  return s.id === ids.primary || s.id === ids.second;
}


/** Pass still on its way to id. A later shot, save, or hit ends it. */
export function livePassTo(id: number): boolean {
  if (world.puck.owner !== null) return false;
  if (world.lastPassTo !== id) return false;
  if (world.time - world.lastPass > 2.2) return false;
  if (world.lastShoot >= world.lastPass) return false;
  if (world.goalieSaveT >= world.lastPass) return false;
  if (world.lastHitTime >= world.lastPass) return false;
  return true;
}


export function passMeantForUser(): boolean {
  return livePassTo(world.userId);
}


/** Same-side pass addressed to a different skater. */
export function livePassForOther(s: Skater): boolean {
  const to = world.lastPassTo;
  if (to === null || to === s.id || !livePassTo(to)) return false;
  const passer = world.lastPasser !== null ? world.skaters[world.lastPasser] : undefined;
  return !!passer && passer.side === s.side;
}


/** Home pass still on its way. A later shot, save, or hit ends it. */
function homePassInFlight(): boolean {
  if (world.puck.owner !== null || world.faceoff || world.stoppage) return false;
  if (world.lastPasser === null) return false;
  const passer = world.skaters[world.lastPasser];
  if (!passer || passer.side !== "home") return false;
  if (world.time - world.lastPass > 2.2) return false;
  if (world.lastShoot >= world.lastPass) return false;
  if (world.goalieSaveT >= world.lastPass) return false;
  if (world.lastHitTime >= world.lastPass) return false;
  return true;
}


export function passFlightLine(x: number, z: number): { along: number; perp: number; spd: number } {
  const puck = world.puck;
  const spd = Math.hypot(puck.vx, puck.vz);
  const dx = x - puck.x;
  const dz = z - puck.z;
  if (spd < 0.8) return { along: 0, perp: Math.hypot(dx, dz), spd };
  const ux = puck.vx / spd;
  const uz = puck.vz / spd;
  const along = dx * ux + dz * uz;
  const perp = Math.hypot(dx - ux * along, dz - uz * along);
  return { along, perp, spd };
}


/**
 * The aimed receiver is still on this pass.
 * A target off the flight, with no meet point on it, is not taking it.
 * The user keeps a pass that was aimed at him.
 */
function aimedTargetTakingPass(): boolean {
  const id = world.lastPassTo;
  if (id === null || !livePassTo(id)) return false;
  const t = world.skaters[id];
  if (!t || t.side !== "home" || t.kind === "goalie") return false;
  if (t.id === world.userId) return true;
  if (t.stun > 0.45 || t.struck > 0.5 || t.tumble !== 0) return false;
  const body = passFlightLine(t.x, t.z);
  if (body.perp < 2.8 && body.along > -1.2) return true;
  if (body.spd < 1.6 && Math.hypot(t.x - world.puck.x, t.z - world.puck.z) < 7) return true;
  if (simLive.passMeet) {
    const meet = passFlightLine(simLive.passMeet.x, simLive.passMeet.z);
    if (meet.perp < 2.2 && meet.along > -0.5) return true;
  }
  return false;
}


/**
 * The named defender is no longer the reception.
 * The puck left the attacking zone, or it has gone past him.
 */
export function passClearlyMissed(s: Skater): boolean {
  if (world.puck.owner !== null || world.lastPassTo !== s.id) return false;
  if (world.lastPasser === null) return false;
  const passer = world.skaters[world.lastPasser];
  if (!passer || passer.side !== s.side) return false;
  if (world.time - world.lastPass > 2.2) return false;
  if (world.lastShoot >= world.lastPass) return false;
  if (world.goalieSaveT >= world.lastPass || world.lastHitTime >= world.lastPass) return false;
  const attack = attackDir(s.side);
  const edge = attackingEdge();
  if (world.lastPassX * attack > edge - 1 && world.puck.x * attack <= edge) return true;
  const body = passFlightLine(s.x, s.z);
  const dist = Math.hypot(s.x - world.puck.x, s.z - world.puck.z);
  return body.spd > 1 && body.along < -1.2 && dist > 2.4;
}


/** Nearest home skater when a home pass has no one taking it. Ignores PASS_CONE. */
export function nearestHomePassChaser(): number {
  if (simLive.passChaseFrame === world.time) return simLive.passChaseId;
  simLive.passChaseFrame = world.time;
  simLive.passChaseId = -1;
  if (!homePassInFlight() || aimedTargetTakingPass()) return -1;
  const puck = world.puck;
  let best = -1;
  let bestD = Infinity;
  for (const s of world.skaters) {
    if (s.side !== "home" || s.kind === "goalie" || s.id === world.userId) continue;
    if (s.stun > 0.45 || s.struck > 0.5 || s.tumble !== 0) continue;
    const d = Math.hypot(s.x - puck.x, s.z - puck.z);
    if (d < bestD - 0.001 || (Math.abs(d - bestD) <= 0.001 && (best < 0 || s.id < best))) {
      bestD = d;
      best = s.id;
    }
  }
  simLive.passChaseId = best;
  return best;
}


/**
 * Where this pass crosses the offensive edge of the blue stripe.
 * Null when the puck is not running out toward that line.
 */
function passAtBlueEdge(attack: number): { x: number; z: number } | null {
  const puck = world.puck;
  const spd = Math.hypot(puck.vx, puck.vz);
  if (spd < 3.5) return null;
  const ux = puck.vx / spd;
  if (ux * attack >= -0.05 || Math.abs(ux) < 0.08) return null;
  const edge = attack * (BLUE_X + BLUE_LINE_W * 0.5);
  const need = (edge - puck.x) / ux;
  if (!(need > 0.05)) return null;
  const uz = puck.vz / spd;
  return { x: edge, z: puck.z + uz * need };
}


/**
 * Forward's pass to the point, heading for the blue-line / boards corner.
 * The pass-side defenseman meets the puck on its coast and stays far enough
 * inside the stripe that the catch does not walk the puck out. Anyone else
 * keeps the board anchor.
 */
export function pointBoardReceive(s: Skater, boardSide: 1 | -1): { tx: number; tz: number } | null {
  const passer = world.lastPasser !== null ? world.skaters[world.lastPasser] : undefined;
  if (!passer || passer.side !== s.side || passer.kind !== "winger") return null;
  if (s.kind !== "defense" || s.id === world.userId) return null;
  if (world.lastPassTo !== null && world.lastPassTo !== s.id) return null;
  if (defenseHalfSign(s) !== boardSide) return null;
  const attack = attackDir(s.side);
  const edge = BLUE_X + BLUE_LINE_W * 0.5;
  if (s.x * attack < edge - 0.35) return null;
  if (ozDepth(s.x, attack) <= goalieCircleTop()) return null;
  const atBlue = passAtBlueEdge(attack);
  if (!atBlue || atBlue.z * boardSide < FACEOFF_SPOT_Z) return null;
  const puck = world.puck;
  const spd = Math.hypot(puck.vx, puck.vz);
  const ux = puck.vx / spd;
  const uz = puck.vz / spd;
  const flight = passFlightLine(s.x, s.z);
  const shelf = blueInsideX(attack, 2.15);
  let shelfAlong = Infinity;
  if ((shelf - puck.x) * ux > 0.05) shelfAlong = (shelf - puck.x) / ux;
  // Closest point on the pass that is still ahead of the puck and on the
  // offensive side of the safe shelf. Once the puck is by him, he chases it.
  let meet = flight.along > 0 ? flight.along : 0;
  if (meet > shelfAlong) meet = shelfAlong;
  const tx = puck.x + ux * meet;
  const tz = puck.z + uz * meet;
  const clamped = clampPassMeet(tx, tz);
  const onLine = passFlightLine(clamped.tx, clamped.tz);
  if (onLine.perp > 1.35 || onLine.along < -0.35) return null;
  if (clamped.tz * boardSide < 0.4) return null;
  return clamped;
}


/**
 * User pass in the offensive zone running along a side board.
 * 0 when this is not that pass. Otherwise the board's z sign.
 */
export function userOzBoardPass(): 1 | -1 | 0 {
  if (world.puck.owner !== null || world.faceoff || world.stoppage) return 0;
  if (world.lastPasser !== world.userId) return 0;
  if (world.time - world.lastPass > 2.2 || world.lastShoot >= world.lastPass) return 0;
  const attack = attackDir("home");
  const released = world.lastPassX * attack;
  const now = world.puck.x * attack;
  if (released < BLUE_X - 1.2 && now < BLUE_X - 1.2) return 0;
  const spd = Math.hypot(world.puck.vx, world.puck.vz);
  if (spd < 3.5) return 0;
  if (Math.abs(world.puck.vx) < Math.abs(world.puck.vz) * 1.15) return 0;
  const zLine =
    Math.abs(world.puck.z) >= Math.abs(world.lastPassZ) ? world.puck.z : world.lastPassZ;
  if (Math.abs(zLine) < RINK_W / 2 - 7.5) return 0;
  return zLine >= 0 ? 1 : -1;
}


/**
 * Home rim around the attacking end, onto the other wall.
 * A straight up-the-wall pass stays on pointBoardReceive.
 * The sign is the wall the puck is heading for.
 */
export function ozFarRimSide(): 1 | -1 | 0 {
  if (world.puck.owner !== null || world.faceoff || world.stoppage) return 0;
  if (world.lastPasser === null) return 0;
  const passer = world.skaters[world.lastPasser];
  if (!passer || passer.side !== "home" || passer.kind !== "winger") return 0;
  if (world.time - world.lastPass > 2.2 || world.lastShoot >= world.lastPass) return 0;
  if (world.goalieSaveT >= world.lastPass || world.lastHitTime >= world.lastPass) return 0;
  const attack = attackDir("home");
  const released = world.lastPassX * attack;
  const now = world.puck.x * attack;
  if (released < BLUE_X - 1.2 && now < BLUE_X - 1.2) return 0;
  const puck = world.puck;
  // A pass driving back into the zone, mostly along x, is not a rim.
  if (puck.vx * attack > 4 && Math.abs(puck.vx) > Math.abs(puck.vz) * 1.15) return 0;
  const releaseSide: 1 | -1 | 0 =
    Math.abs(world.lastPassZ) > 1.15 ? (world.lastPassZ > 0 ? 1 : -1) : 0;
  const puckSide: 1 | -1 | 0 = Math.abs(puck.z) > 1.15 ? (puck.z > 0 ? 1 : -1) : 0;
  const travelSide: 1 | -1 | 0 = Math.abs(puck.vz) > 2 ? (puck.vz > 0 ? 1 : -1) : 0;
  const onEnd = Math.abs(puck.x) >= RINK_L / 2 - 3.6 && Math.abs(puck.vz) > Math.abs(puck.vx);
  if (onEnd) {
    const heading = travelSide || puckSide;
    if (releaseSide !== 0 && heading !== 0 && heading !== releaseSide) return heading;
    return 0;
  }
  if (
    releaseSide !== 0 &&
    puckSide !== 0 &&
    puckSide !== releaseSide &&
    Math.abs(puck.z) >= RINK_W / 2 - 4.8
  ) {
    return puckSide;
  }
  return 0;
}


/**
 * Point on the pass he can skate onto. Coast uses the puck's ice drag.
 * late is seconds after the puck (negative means he can arrive early). t is that coast time.
 * Callers that only need the point keep reading x and z.
 */
export function ontoPassPuck(s: Skater): { x: number; z: number; late: number; t: number } {
  const puck = world.puck;
  const spd = Math.hypot(puck.vx, puck.vz);
  if (spd < 1.2) return { x: puck.x, z: puck.z, late: 0, t: 0 };
  const drag = puckDrag();
  const ux = puck.vx / spd;
  const uz = puck.vz / spd;
  const skate = 9;
  let bestX = puck.x;
  let bestZ = puck.z;
  let bestLate = Infinity;
  let bestT = 0;
  for (let i = 0; i <= 18; i++) {
    const t = i * 0.1;
    const coast = (spd / drag) * (1 - Math.exp(-drag * t));
    const x = puck.x + ux * coast;
    const z = puck.z + uz * coast;
    const late = Math.hypot(x - s.x, z - s.z) / skate - t;
    if (late < bestLate) {
      bestLate = late;
      bestT = t;
      bestX = x;
      bestZ = z;
    }
    if (late <= 0.02) break;
  }
  return { x: bestX, z: bestZ, late: bestLate, t: bestT };
}


/** Same-side pass still loose. A later shot, save, or hit ends it. */
export function teamPassLive(side: "home" | "away"): boolean {
  if (world.puck.owner !== null || world.faceoff || world.stoppage) return false;
  if (world.lastPasser === null) return false;
  const passer = world.skaters[world.lastPasser];
  if (!passer || passer.side !== side) return false;
  if (world.time - world.lastPass > 2.2) return false;
  if (world.lastShoot >= world.lastPass) return false;
  if (world.goalieSaveT >= world.lastPass || world.lastHitTime >= world.lastPass) return false;
  return true;
}


/** The aimed teammate is still the reception, so nobody else leaves for a one-timer. */
export function namedReceiverOwnsPass(): boolean {
  if (world.lastPassTo === null) return false;
  const named = world.skaters[world.lastPassTo];
  if (!named || named.kind === "goalie") return false;
  const passer = world.lastPasser !== null ? world.skaters[world.lastPasser] : undefined;
  if (!passer || named.side !== passer.side) return false;
  // A self target owns this pass. A passer who is not the target still does not.
  if (named.id === passer.id && !selfBoardShooter(named)) return false;
  if (!teamPassLive(named.side)) return false;
  return !passClearlyMissed(named);
}


/** A one-timer from this ice spot can actually reach the net. */
export function receiveShotPlausible(s: Skater, x: number, z: number): boolean {
  const attack = attackDir(s.side);
  const depth = (attack * GOAL_LINE_X - x) * attack;
  return depth > 1.4 && depth < 22 && Math.abs(z) < 10.5;
}


/** Closest the coasting puck comes to where he already stands. */
function stayOnPassGap(s: Skater): { gap: number; t: number } {
  const puck = world.puck;
  const spd = Math.hypot(puck.vx, puck.vz);
  const here = Math.hypot(s.x - puck.x, s.z - puck.z);
  if (spd < 1.2) return { gap: here, t: 0 };
  const drag = puckDrag();
  const ux = puck.vx / spd;
  const uz = puck.vz / spd;
  let gap = here;
  let at = 0;
  for (let i = 0; i <= 18; i++) {
    const t = i * 0.1;
    const coast = (spd / drag) * (1 - Math.exp(-drag * t));
    const d = Math.hypot(puck.x + ux * coast - s.x, puck.z + uz * coast - s.z);
    if (d < gap) {
      gap = d;
      at = t;
    }
  }
  return { gap, t: at };
}


/** How long a new intercept heading is ignored after he starts skating at one. */
const INTERCEPT_COMMIT_S = 0.4;

/** Speed toward the stored point that blocks a full re-plan. */
const INTERCEPT_SUBSTANTIAL = 6;


export type PassIntercept = {
  tx: number;
  tz: number;
  since: number;
  ux: number;
  uz: number;
  passAt: number;
};


export function clearPassIntercepts(): void {
  simLive.passIntercepts.clear();
  simLive.passInterceptFrame = Number.NaN;
  simLive.passInterceptPrimary = -1;
}


function interceptLive(): { side: "home" | "away" } | null {
  if (teamPassLive("home")) return { side: "home" };
  if (teamPassLive("away")) return { side: "away" };
  return null;
}


function puckTravel(): { ux: number; uz: number; spd: number } {
  const puck = world.puck;
  const spd = Math.hypot(puck.vx, puck.vz);
  if (spd < 0.05) return { ux: 1, uz: 0, spd: 0 };
  return { ux: puck.vx / spd, uz: puck.vz / spd, spd };
}


function speedToward(s: Skater, tx: number, tz: number): number {
  const dx = tx - s.x;
  const dz = tz - s.z;
  const dist = Math.hypot(dx, dz);
  if (dist < 0.05) return 0;
  return (s.vx * dx + s.vz * dz) / dist;
}


function aimAngle(ax: number, az: number, bx: number, bz: number): number {
  const am = Math.hypot(ax, az);
  const bm = Math.hypot(bx, bz);
  if (am < 0.15 || bm < 0.15) return 0;
  const dot = (ax * bx + az * bz) / (am * bm);
  return Math.acos(Math.max(-1, Math.min(1, dot)));
}


/**
 * Point on the coast that he can reach without cutting back toward center.
 * Samples stay on the puck path. Heading breaks a tie. |z| is not a bonus.
 */
function interceptPoint(s: Skater): { x: number; z: number; late: number } {
  const puck = world.puck;
  const travel = puckTravel();
  if (travel.spd < 1.2) {
    const held = clampPassMeet(puck.x, puck.z);
    return { x: held.tx, z: held.tz, late: 0 };
  }
  const drag = puckDrag();
  const skate = 9;
  const vel = Math.hypot(s.vx, s.vz);
  let bestX = puck.x;
  let bestZ = puck.z;
  let bestLate = 0;
  let bestScore = Infinity;
  for (let i = 0; i <= 22; i++) {
    const t = i * 0.08;
    const coast = (travel.spd / drag) * (1 - Math.exp(-drag * t));
    const rawX = puck.x + travel.ux * coast;
    const rawZ = puck.z + travel.uz * coast;
    const held = clampPassMeet(rawX, rawZ);
    const dx = held.tx - s.x;
    const dz = held.tz - s.z;
    const dist = Math.hypot(dx, dz);
    const late = dist / skate - t;
    let align = 0.2;
    if (vel > 2.2 && dist > 0.35) align = (s.vx * dx + s.vz * dz) / (vel * dist);
    const offPath = Math.hypot(held.tx - rawX, held.tz - rawZ);
    const score = Math.max(0, late) * 3.1 + (1 - align) * 1.85 + offPath * 0.8;
    if (score < bestScore) {
      bestScore = score;
      bestX = held.tx;
      bestZ = held.tz;
      bestLate = late;
    }
  }
  return { x: bestX, z: bestZ, late: bestLate };
}


/** Lower is better. Path proximity and the way he is already skating. Center ice is not a bonus. */
function interceptPlanScore(s: Skater, tx: number, tz: number): number {
  const flight = passFlightLine(tx, tz);
  const body = passFlightLine(s.x, s.z);
  const dx = tx - s.x;
  const dz = tz - s.z;
  const dist = Math.hypot(dx, dz) || 1;
  const spd = Math.hypot(s.vx, s.vz);
  const align = spd > 1.4 ? (s.vx * dx + s.vz * dz) / (spd * dist) : 0.25;
  const off = body.perp * (align > 0.55 ? 0.28 : 0.9);
  return (
    flight.perp * 2.5 + off + Math.max(0, -flight.along) * 1.6 + (1 - align) * 4.4 + dist * 0.035
  );
}


function interceptBypassed(s: Skater): boolean {
  const body = passFlightLine(s.x, s.z);
  const dist = Math.hypot(s.x - world.puck.x, s.z - world.puck.z);
  return body.spd > 1 && body.along < -1.2 && dist > 2.4;
}


function puckAboutToBeReached(exceptId: number): boolean {
  const puck = world.puck;
  for (const o of world.skaters) {
    if (o.id === exceptId || o.kind === "goalie") continue;
    const dx = puck.x - o.x;
    const dz = puck.z - o.z;
    const dist = Math.hypot(dx, dz);
    if (dist > 2.1) continue;
    const closing = (o.vx * dx + o.vz * dz) / (dist || 1);
    if (dist < 1.15 || (dist < 1.75 && closing > 1.5)) return true;
  }
  return false;
}


function closingOnIntercept(s: Skater, tx: number, tz: number, late: number): boolean {
  if (late > 1.15) return false;
  const spd = Math.hypot(s.vx, s.vz);
  if (spd < 3.2) return false;
  const towardMeet = speedToward(s, tx, tz);
  if (towardMeet < 3.2 || towardMeet / spd < 0.55) return false;
  const body = passFlightLine(s.x, s.z);
  if (body.perp < 3.2) return true;
  const travel = puckTravel();
  const along = Math.max(0, Math.min(body.along, 30));
  const nearX = world.puck.x + travel.ux * along;
  const nearZ = world.puck.z + travel.uz * along;
  return speedToward(s, nearX, nearZ) > 2.6;
}


/**
 * Stick the intercept while this pass is untouched.
 * A bypass promotes the next skater and leaves the point he is already skating at.
 * A full re-plan needs a clearly better path point and no real speed at the old one.
 * The first 0.4 s ignores a new heading unless someone else is on the puck or the
 * path itself turns hard.
 */
function refreshPassIntercepts(): void {
  if (simLive.passInterceptFrame === world.time) return;
  simLive.passInterceptFrame = world.time;
  const live = interceptLive();
  if (!live) {
    if (simLive.passIntercepts.size > 0) simLive.replayTrajectoryInvalid = true;
    simLive.passIntercepts.clear();
    simLive.passInterceptPrimary = -1;
    return;
  }
  const passAt = world.lastPass;
  const travel = puckTravel();
  for (const [id, rec] of simLive.passIntercepts) {
    if (rec.passAt !== passAt) {
      simLive.replayTrajectoryInvalid = true;
      simLive.passIntercepts.delete(id);
    }
  }
  const passer = world.lastPasser !== null ? world.skaters[world.lastPasser] : undefined;
  type Row = { s: Skater; x: number; z: number; late: number; score: number; heldScore: number };
  const rows: Row[] = [];
  for (const s of world.skaters) {
    if (s.side !== live.side || !cpuCanChase(s)) continue;
    if (passer && s.id === passer.id) continue;
    if (interceptBypassed(s)) {
      simLive.passIntercepts.delete(s.id);
      continue;
    }
    const meet = interceptPoint(s);
    const held = simLive.passIntercepts.get(s.id);
    const freshScore = interceptPlanScore(s, meet.x, meet.z);
    const score = held ? interceptPlanScore(s, held.tx, held.tz) : freshScore;
    const tracking = closingOnIntercept(s, meet.x, meet.z, meet.late);
    if (!held && meet.late > 1.25 && !tracking) continue;
    rows.push({ s, x: meet.x, z: meet.z, late: meet.late, score: freshScore, heldScore: score });
  }
  rows.sort((a, b) => a.heldScore - b.heldScore || a.s.id - b.s.id);
  simLive.passInterceptPrimary = rows.length ? rows[0]!.s.id : -1;
  const keep = new Set<number>();
  for (const row of rows) {
    const primary = row.s.id === simLive.passInterceptPrimary;
    const tracking = closingOnIntercept(row.s, row.x, row.z, row.late);
    const held = simLive.passIntercepts.get(row.s.id);
    const body = passFlightLine(row.s.x, row.s.z);
    const onPath = body.perp < 4.2 && body.along > -1.5 && body.along < 16;
    if (!held && !tracking && !(primary && onPath)) continue;
    if (!held) {
      simLive.passIntercepts.set(row.s.id, {
        tx: row.x,
        tz: row.z,
        since: world.time,
        ux: travel.ux,
        uz: travel.uz,
        passAt,
      });
      keep.add(row.s.id);
      continue;
    }
    keep.add(row.s.id);
    const age = world.time - held.since;
    const inWindow = age < INTERCEPT_COMMIT_S;
    const toward = speedToward(row.s, held.tx, held.tz);
    const substantial = toward > INTERCEPT_SUBSTANTIAL;
    const dirDot = travel.spd > 0.4 ? travel.ux * held.ux + travel.uz * held.uz : 1;
    const dramatic = travel.spd < 2.2 || dirDot < 0.55;
    const arriving = puckAboutToBeReached(row.s.id);
    const oldFlight = passFlightLine(held.tx, held.tz);
    const stillOnPath = oldFlight.perp < 2.6 && oldFlight.along > -1.2 && toward > 1.2;
    if (stillOnPath && !dramatic) continue;
    const freshToward = speedToward(row.s, row.x, row.z);
    const ang = aimAngle(row.s.vx, row.s.vz, row.x - row.s.x, row.z - row.s.z);
    const better = row.heldScore - row.score > 1.8;
    const slide = toward < 1.2 && freshToward > 2.5 && ang < 0.7;
    if (inWindow && !dramatic && !arriving) {
      if (slide) {
        held.tx = row.x;
        held.tz = row.z;
      }
      continue;
    }
    if (substantial && !better && !dramatic && !arriving) {
      if (slide) {
        held.tx = row.x;
        held.tz = row.z;
      }
      continue;
    }
    const reversing = ang > 0.9 && freshToward < 1;
    if (reversing && !dramatic && !arriving) continue;
    if (!(better || dramatic || arriving || slide)) continue;
    held.tx = row.x;
    held.tz = row.z;
    held.since = world.time;
    held.ux = travel.ux;
    held.uz = travel.uz;
  }
  for (const id of simLive.passIntercepts.keys()) {
    if (!keep.has(id)) simLive.passIntercepts.delete(id);
  }
}


/** Committed path point, when this skater is still an interceptor on the live pass. */
export function passInterceptAim(s: Skater): { tx: number; tz: number } | null {
  refreshPassIntercepts();
  const rec = simLive.passIntercepts.get(s.id);
  if (!rec || rec.passAt !== world.lastPass) return null;
  return { tx: rec.tx, tz: rec.tz };
}


/** The pass is running at the net this skater would shoot at. A retrieval is not a one-timer. */
export function passAttacksNet(side: "home" | "away"): boolean {
  const attack = attackDir(side);
  const puck = world.puck;
  if (puck.vx * attack < 2) return false;
  const depth = (attack * GOAL_LINE_X - puck.x) * attack;
  return depth > -2 && depth < 28;
}


/** Still worth skating onto this one-timer. A latched skater keeps going until he arrives. */
function oneTimerMeetLive(s: Skater, arriving: boolean): boolean {
  if (s.kind !== "winger" || !cpuCanChase(s)) return false;
  if (!passAttacksNet(s.side)) return false;
  if (nearestFoe(s).d < 2.6) return false;
  const meet = ontoPassPuck(s);
  const dist = Math.hypot(meet.x - s.x, meet.z - s.z);
  if (meet.late > 0.55) return false;
  if (!arriving && dist < 1.2) return false;
  if (arriving && dist < 0.55) return false;
  if (!receiveShotPlausible(s, meet.x, meet.z)) return false;
  if (!arriving) {
    const stay = stayOnPassGap(s);
    if (stay.gap < 1.05 && receiveShotPlausible(s, s.x, s.z)) return false;
    if (stay.gap < 1.05 && dist < 2.4) return false;
  }
  return true;
}


/**
 * Best-late coast sample that is already a shot, if this winger can still get there.
 * Armed meets only. A carom back up the ice still counts. Ordinary receives stay
 * on ontoPassPuck and its skate of 9, and unarmed meets keep passAttacksNet.
 */
export function armedOneTimerPoint(s: Skater): { x: number; z: number; late: number; t: number } | null {
  const puck = world.puck;
  const spd = Math.hypot(puck.vx, puck.vz);
  if (!world.oneTimerArmed || spd < 1.2) return null;
  const drag = puckDrag();
  const ux = puck.vx / spd;
  const uz = puck.vz / spd;
  let best: { x: number; z: number; late: number; t: number } | null = null;
  for (let i = 0; i <= 22; i++) {
    const t = i * 0.1;
    const coast = (spd / drag) * (1 - Math.exp(-drag * t));
    const x = puck.x + ux * coast;
    const z = puck.z + uz * coast;
    if (!receiveShotPlausible(s, x, z)) continue;
    const late = Math.hypot(x - s.x, z - s.z) / WINGER_SPEED - t;
    if (late > 0.55) continue;
    if (!best || late < best.late) best = { x, z, late, t };
  }
  return best;
}


/**
 * One CPU to skate onto a loose pass that can be a one-timer.
 * The named receiver already uses passToMe. This is the open teammate
 * whose intercept is a shot, when leaving his spot is worth it.
 * The choice sticks for that pass so two skaters do not trade the job.
 * -1 when nobody should abandon where they are.
 */
export function oneTimerMeetId(): number {
  if (simLive.otMeetFrame === world.time) return simLive.otMeetId;
  simLive.otMeetFrame = world.time;
  simLive.otMeetId = -1;
  if (namedReceiverOwnsPass()) {
    simLive.otMeetLatched = -1;
    return -1;
  }
  const passer = world.lastPasser !== null ? world.skaters[world.lastPasser] : undefined;
  if (!passer || !teamPassLive(passer.side)) {
    simLive.otMeetLatched = -1;
    return -1;
  }
  if (simLive.otMeetPass !== world.lastPass) {
    simLive.otMeetPass = world.lastPass;
    simLive.otMeetLatched = -1;
  }
  if (world.oneTimerArmed) {
    const held = simLive.otMeetLatched >= 0 ? world.skaters[simLive.otMeetLatched] : undefined;
    if (
      held &&
      held.side === passer.side &&
      held.kind === "winger" &&
      (oneTimerMeetLive(held, true) || armedOneTimerPoint(held))
    ) {
      simLive.otMeetId = held.id;
      return simLive.otMeetId;
    }
    simLive.otMeetLatched = -1;
    let best = -1;
    let bestScore = -Infinity;
    for (const s of world.skaters) {
      if (s.side !== passer.side || s.id === passer.id || s.kind !== "winger" || !cpuCanChase(s))
        continue;
      if (nearestFoe(s).d < 2.6) continue;
      const classic = ontoPassPuck(s);
      const meet = oneTimerMeetLive(s, false) ? classic : armedOneTimerPoint(s);
      if (!meet) continue;
      const dist = Math.hypot(meet.x - s.x, meet.z - s.z);
      const attack = attackDir(s.side);
      const depth = (attack * GOAL_LINE_X - meet.x) * attack;
      const slot = depth > 3.5 && depth < 15 && Math.abs(meet.z) < 6 ? 1.4 : 0;
      const score =
        slot +
        Math.max(0, 12 - Math.abs(depth - 9)) * 0.08 -
        Math.abs(meet.z) * 0.22 -
        meet.late * 3 -
        dist * 0.04;
      if (score > bestScore) {
        bestScore = score;
        best = s.id;
      }
    }
    simLive.otMeetLatched = best;
    simLive.otMeetId = best;
    return best;
  }
  const latched = simLive.otMeetLatched >= 0 ? world.skaters[simLive.otMeetLatched] : undefined;
  if (latched && latched.side === passer.side && oneTimerMeetLive(latched, true)) {
    simLive.otMeetId = latched.id;
    return simLive.otMeetId;
  }
  simLive.otMeetLatched = -1;
  let best = -1;
  let bestScore = 0.35;
  for (const s of world.skaters) {
    if (s.side !== passer.side || s.id === passer.id || !oneTimerMeetLive(s, false)) continue;
    const meet = ontoPassPuck(s);
    const dist = Math.hypot(meet.x - s.x, meet.z - s.z);
    const attack = attackDir(s.side);
    const depth = (attack * GOAL_LINE_X - meet.x) * attack;
    const slot = depth > 3.5 && depth < 15 && Math.abs(meet.z) < 6 ? 1.4 : 0;
    const score =
      slot +
      Math.max(0, 12 - Math.abs(depth - 9)) * 0.08 -
      Math.abs(meet.z) * 0.22 -
      meet.late * 3 -
      dist * 0.04;
    if (score > bestScore) {
      bestScore = score;
      best = s.id;
    }
  }
  simLive.otMeetLatched = best;
  simLive.otMeetId = best;
  return best;
}


/** Rebound, or a loose puck that is not still a shot in flight. A faceoff stamps lastShoot with lastPass. */
export function looseOrRebound(): boolean {
  const puck = world.puck;
  if (puck.owner !== null || world.faceoff || world.stoppage) return false;
  const sinceSave = world.time - world.goalieSaveT;
  if (sinceSave < 2.6 && world.goalieSaveT >= world.lastShoot) return true;
  const spd = Math.hypot(puck.vx, puck.vz);
  const shotFlight =
    world.time - world.lastShoot < 1.2 &&
    world.lastShoot > world.lastPass &&
    world.lastShoot > simLive.faceoffWonAt + 0.15 &&
    spd > 7.5;
  return !shotFlight;
}


/**
 * Loose puck on this team's side of center, or still coming back toward that net.
 * A shot already in the mouth is not a loose puck to leave the lane for.
 */
export function puckComingToEnd(side: "home" | "away"): boolean {
  const puck = world.puck;
  if (puck.owner !== null || world.faceoff || world.stoppage || world.whistle) return false;
  if (puck.y > 0.85 || shotIntoMouth()) return false;
  const own = defendDir(side);
  const depth = puck.x * own;
  const toward = puck.vx * own;
  if (depth > -0.4) return true;
  return toward > 1.5 && depth > -14;
}


/** Shot still reaches the attacking mouth between the posts. A wide slide does not. */
function shotIntoMouth(): boolean {
  const puck = world.puck;
  const spd = Math.hypot(puck.vx, puck.vz);
  if (spd < 8) return false;
  const attack = attackDir("home");
  if (puck.vx * attack < 7) return false;
  const mouth = attack * GOAL_LINE_X;
  const t = (mouth - puck.x) / puck.vx;
  if (!(t > 0.04 && t < 0.65)) return false;
  return Math.abs(puck.z + puck.vz * t) < GOAL_W / 2 + 0.35;
}


/**
 * The loose puck's line passes this close.
 * Wing half is ignored: the left wing still goes when the puck has crossed the dot.
 */
export function looseSlidesBy(s: Skater): boolean {
  const puck = world.puck;
  if (puck.owner !== null || puck.y >= 0.85) return false;
  const flight = passFlightLine(s.x, s.z);
  if (flight.spd < 2.4) return false;
  if (flight.along <= -2.6 || flight.along >= 12) return false;
  if (shotIntoMouth()) return flight.perp <= 1.35 && flight.along > 0 && flight.along < 5;
  return flight.perp <= 2.5;
}


/** Defense lane, or a wing's own half. A puck near center is either defenseman's. */
export function coversLooseSide(s: Skater, z: number): boolean {
  if (s.kind === "defense") {
    if (Math.abs(z) <= 1.15) return true;
    return z * defenseLaneSign(s) >= -0.45;
  }
  return wingCoversZ(s, z);
}


/** Home skater on the puck's line. Unchanged for rebounds. */
function flightLooseChaser(side: "home" | "away"): number {
  const puck = world.puck;
  if (puck.owner !== null || world.faceoff || world.stoppage || puck.y >= 0.85) return -1;
  if (shotIntoMouth()) return -1;
  let best = -1;
  let bestScore = Infinity;
  for (const s of world.skaters) {
    if (s.side !== side || s.kind === "goalie" || s.id === world.userId) continue;
    if (!cpuCanChase(s)) continue;
    const flight = passFlightLine(s.x, s.z);
    if (flight.spd < 2.4 || flight.along <= -2.6 || flight.along >= 14 || flight.perp > 3.8)
      continue;
    const score =
      flight.perp * 1.6 + Math.max(0, flight.along) * 0.28 + Math.max(0, -flight.along) * 1.8;
    if (
      score < bestScore - 0.001 ||
      (Math.abs(score - bestScore) <= 0.001 && (best < 0 || s.id < best))
    ) {
      bestScore = score;
      best = s.id;
    }
  }
  return best;
}


/**
 * One skater to claim a loose puck coming back to this net.
 * The correct-side defenseman wins when he can still reach it.
 */
function claimLooseEnd(side: "home" | "away"): number {
  if (!puckComingToEnd(side) || !looseOrRebound()) return -1;
  const puck = world.puck;
  let best = -1;
  let bestScore = Infinity;
  for (const s of world.skaters) {
    if (s.side !== side || !cpuCanChase(s)) continue;
    if (!coversLooseSide(s, puck.z)) continue;
    const d = Math.hypot(s.x - puck.x, s.z - puck.z);
    if (d > 18) continue;
    const own = defendDir(side);
    const goalside = (s.x - puck.x) * own;
    let score = d;
    if (s.kind === "defense") score -= 3.2;
    if (goalside > -1.2 && goalside < 8) score -= 1.4;
    if (Math.abs(puck.z) > 0.45 && s.kind === "defense" && puck.z * defenseLaneSign(s) < 0)
      score += 5;
    if (
      score < bestScore - 0.001 ||
      (Math.abs(score - bestScore) <= 0.001 && (best < 0 || s.id < best))
    ) {
      bestScore = score;
      best = s.id;
    }
  }
  return best;
}


/** One skater per side. Home keeps the line chase. Away claims a puck coming back to their end. */
export function bestLooseChaser(side: "home" | "away" = "home"): number {
  if (simLive.pathChaseFrame !== world.time) {
    simLive.pathChaseFrame = world.time;
    simLive.pathChaseId = flightLooseChaser("home");
    simLive.pathChaseAway = claimLooseEnd("away");
  }
  return side === "away" ? simLive.pathChaseAway : simLive.pathChaseId;
}


/** User puck still in his own zone or on the defensive side of center. */
export function userPuckDefensiveHalf(): boolean {
  const puck = world.puck;
  if (puck.owner === null || puck.owner !== world.userId) return false;
  const holder = world.skaters[puck.owner];
  if (!holder || holder.side !== "home") return false;
  return puck.x * attackDir("home") < 0;
}


function forwardSlots(side: "home" | "away"): Skater[] {
  return world.skaters
    .filter((p) => p.side === side && p.kind === "winger")
    .sort((a, b) => a.id - b.id);
}


function homeForwardSlots(): Skater[] {
  return forwardSlots("home");
}


/** Roster slot: the only forward, the middle of three, or the first of two. */
function breakoutCenterSlot(n: number): number {
  if (n <= 2) return 0;
  if (n === 4) return 1;
  return Math.floor((n - 1) / 2);
}


type ForwardRole = "left" | "center" | "right" | "bumper";


/** Same slots as the roster: lower id is LW, then C, then RW. */
export function forwardRoleOf(mates: Skater[], s: Skater): ForwardRole {
  const i = mates.findIndex((p) => p.id === s.id);
  const n = mates.length;
  if (i < 0) return "center";
  if (n >= 4 && i === n - 1) return "bumper";
  const c = breakoutCenterSlot(n);
  if (i === c) return "center";
  return i < c ? "left" : "right";
}


export function centerForward(list: Skater[], side: "home" | "away"): Skater | undefined {
  const mates = list
    .filter((s) => s.side === side && s.kind === "winger")
    .sort((a, b) => a.id - b.id);
  return mates.find((s) => forwardRoleOf(mates, s) === "center");
}

const RUSH_JOIN_PAST = 6;


/**
 * Puck entered an attacking zone. Drop that side's held support spots so a
 * neutral-zone or breakout aim cannot stick after the line.
 */
export function dropOzHoldOnEntry(): void {
  if (simLive.ozEntryFrame === world.time) return;
  simLive.ozEntryFrame = world.time;
  const now = puckOzSide(world.puck);
  if (now !== 0 && now !== simLive.ozEntrySide) {
    const side: "home" | "away" = now === attackSign("home") ? "home" : "away";
    for (const p of world.skaters) {
      if (p.side === side) simLive.ozHold.delete(p.id);
    }
  }
  simLive.ozEntrySide = now;
}


/**
 * Carrier, or a live team pass, is in the neutral zone heading for the
 * attacking blue, or has just crossed it.
 */
export function rushJoinOn(pivot: { x: number; vx: number }, attack: number): boolean {
  if (world.faceoff || world.stoppage || world.whistle) return false;
  const along = pivot.x * attack;
  const vel = pivot.vx * attack;
  const edge = BLUE_X + BLUE_LINE_W * 0.5;
  const inNz = along >= -BLUE_X + 0.15 && along <= edge;
  const justCrossed = along > edge && along < edge + RUSH_JOIN_PAST;
  if (inNz && vel > 0.45) return true;
  return justCrossed;
}


function clearDLedRush(): void {
  simLive.dLedRushId = -1;
  simLive.dLedLaneZ.clear();
}


/**
 * A defenseman carrying through the neutral zone toward the attack.
 * The shape holds until he loses the puck or turns back across his own blue.
 * A defenseman who already has it deep keeps the settled point and corner spots.
 */
function dLedRushHolder(): Skater | null {
  if (world.faceoff || world.stoppage || world.whistle) {
    clearDLedRush();
    return null;
  }
  const id = world.puck.owner;
  if (id === null) {
    clearDLedRush();
    return null;
  }
  const holder = world.skaters[id];
  if (!holder || holder.kind !== "defense") {
    clearDLedRush();
    return null;
  }
  const attack = attackDir(holder.side);
  const along = holder.x * attack;
  const edge = BLUE_X + BLUE_LINE_W * 0.5;
  if (simLive.dLedRushId === holder.id) {
    if (along < -BLUE_X + 0.15) {
      clearDLedRush();
      return null;
    }
    return holder;
  }
  const inNz = along >= -BLUE_X + 0.2 && along <= edge + 0.35;
  if (inNz && holder.vx * attack > 0.45) {
    simLive.dLedRushId = holder.id;
    simLive.dLedLaneZ.clear();
    return holder;
  }
  return null;
}


type DLedSpot = { tx: number; tz: number; drive: boolean };


/** Straight at the locked lane until the attacking blue, then the boards hash. */
function oppositeWingSpot(s: Skater, holder: Skater, attack: number): DLedSpot {
  const sign = -defenseLaneSign(holder) || 1;
  const finish = supportCoord("hashBoard", attack, sign);
  const edge = BLUE_X + BLUE_LINE_W * 0.5;
  if (s.x * attack >= edge - 0.05) return { tx: finish.tx, tz: finish.tz, drive: false };
  let lane = simLive.dLedLaneZ.get(s.id);
  if (lane === undefined) {
    lane = s.z;
    simLive.dLedLaneZ.set(s.id, lane);
  }
  const along = Math.max(edge + 2, finish.tx * attack);
  return { tx: attack * along, tz: lane, drive: true };
}


/** Central, just inside the attacking blue. Extra trailers stay inside the dots. */
function trailerSpot(attack: number, index: number): DLedSpot {
  if (index <= 0) return { tx: attack * D_LED_TRAILER_ALONG, tz: 0, drive: false };
  const side = index % 2 === 0 ? -1 : 1;
  const tz = side * Math.min(FACEOFF_SPOT_Z - 1.4, 2.2 * Math.ceil(index / 2));
  return { tx: attack * D_LED_TRAILER_ALONG, tz, drive: false };
}


/**
 * Same-side wing covers the rushing defenseman's lane.
 * Stay closer to the defending net than the deepest opponent, on the boards.
 * Do not follow a collapsed box below the top of the end-zone circle.
 */
function safetySpot(holder: Skater, attack: number): DLedSpot {
  const side = defenseLaneSign(holder) < 0 ? -1 : 1;
  let deepest = Infinity;
  for (const o of world.skaters) {
    if (o.side === holder.side || o.kind === "goalie") continue;
    const along = o.x * attack;
    if (along < deepest) deepest = along;
  }
  const blue = BLUE_X + BLUE_LINE_W * 0.5 + 0.35;
  let along = Number.isFinite(deepest) ? deepest - D_LED_SAFETY_GAP : blue;
  const cap = FACEOFF_EZ_X - FACEOFF_R;
  if (along > cap) along = cap;
  const back = -GOAL_LINE_X + 2.8;
  if (along < back) along = back;
  return { tx: attack * along, tz: side * D_LED_SAFETY_Z, drive: false };
}


/**
 * Roles while that defenseman leads the rush.
 * Opposite wing, center, trailer, and the same-side wing who takes his point.
 * `drive` keeps the opposite wing from coasting on the blue while still straight.
 */
export function dLedRushSpot(s: Skater): DLedSpot | null {
  const holder = dLedRushHolder();
  if (!holder || holder.side !== s.side || s.id === holder.id || s.id === world.userId) return null;
  if (s.kind === "goalie") return null;
  const attack = attackDir(s.side);
  if (s.kind === "defense") {
    const mates = world.skaters
      .filter(
        (p) =>
          p.side === s.side && p.kind === "defense" && p.id !== holder.id && p.id !== world.userId,
      )
      .sort((a, b) => a.id - b.id);
    const i = Math.max(
      0,
      mates.findIndex((p) => p.id === s.id),
    );
    return trailerSpot(attack, i);
  }
  if (s.kind !== "winger") return null;
  const carrierSide = defenseLaneSign(holder);
  if (forwardRole(s) === "center")
    return { ...supportCoord("hashNet", attack, carrierSide), drive: false };
  if (forwardRole(s) === "bumper") return { ...bumperHighSpot(attack, s), drive: false };
  if (wingRoleSign(s) === carrierSide) return safetySpot(holder, attack);
  return oppositeWingSpot(s, holder, attack);
}


/** Onside lane just inside the attacking blue. Spread so the join does not stack. */
export function rushJoinSpot(s: Skater, carrierId: number): { tx: number; tz: number } {
  const led = dLedRushSpot(s);
  if (led) return { tx: led.tx, tz: led.tz };
  const attack = attackDir(s.side);
  const edge = BLUE_X + BLUE_LINE_W * 0.5;
  const mates = world.skaters
    .filter(
      (p) =>
        p.side === s.side &&
        p.kind === s.kind &&
        p.kind !== "goalie" &&
        p.id !== carrierId &&
        p.id !== world.userId,
    )
    .sort((a, b) => a.id - b.id);
  const n = Math.max(1, mates.length);
  const i = Math.max(
    0,
    mates.findIndex((p) => p.id === s.id),
  );
  if (s.kind === "defense") {
    const carrier = carrierId >= 0 ? world.skaters[carrierId] : undefined;
    const lane = defenseLaneSign(s);
    const puckSide = carrier && Math.abs(carrier.z) > 3 ? Math.sign(carrier.z) : lane;
    const onPuck = lane === puckSide;
    // Advance on his own wing. The puck-side man is 2.2 m off those boards,
    // inside the blue, not cut across the neutral zone to the other half.
    return {
      tx: attack * (edge + (onPuck ? 2.6 : 1.05)),
      tz: lane * (onPuck ? RINK_W / 2 - 2.2 : 7.2),
    };
  }
  if (forwardRole(s) === "bumper") return bumperHighSpot(attack, s);
  // Index 0 sits on -z. Faceoff left is the other side of leftWingSign, so flip with the attack.
  const wingHand = leftWingSign(attack);
  const userCarry = s.side === "home" && carrierId === world.userId;
  if (userCarry) {
    const inset = 1.15 + i * 1.65;
    const lanes = n <= 1 ? [0] : n === 2 ? [-6.6, 6.6] : [-7.8, 0.4, 7.8];
    let tz = lanes[Math.min(i, lanes.length - 1)] ?? (i % 2 === 0 ? -6.6 : 6.6);
    tz *= wingHand;
    const carrier = world.skaters[carrierId];
    if (carrier && Math.abs(tz - carrier.z) < 4.2) tz += tz >= carrier.z ? 4.4 : -4.4;
    return { tx: attack * (edge + inset), tz: Math.max(-9.2, Math.min(9.2, tz)) };
  }
  const inset = 1.85 + (i % 2) * 0.75;
  const tx = attack * (edge + inset);
  const span = n <= 1 ? 0 : Math.min(4.4, (FACEOFF_SPOT_Z * (n - 1)) / n);
  const tz = (n <= 1 ? 0 : ((i / (n - 1)) * 2 - 1) * span) * wingHand;
  return { tx, tz: Math.max(-7.2, Math.min(7.2, tz)) };
}


export function homeBreakoutSpot(s: Skater): { tx: number; tz: number } {
  const attack = attackDir("home");
  const forwards = homeForwardSlots();
  const n = forwards.length;
  const ci = breakoutCenterSlot(n);
  const i = forwards.findIndex((p) => p.id === s.id);
  // Between the defending blue and center, and between the faceoff dots.
  if (i < 0 || i === ci) return { tx: -attack * BLUE_X * 0.5, tz: 0 };
  const sign = (i < ci ? -1 : 1) * leftWingSign(attack);
  const group: number[] = [];
  for (let k = 0; k < n; k++) {
    if (k === ci) continue;
    if (k < ci === i < ci) group.push(k);
  }
  const gi = Math.max(0, group.indexOf(i));
  const count = Math.max(1, group.length);
  const xT = count <= 1 ? 0.5 : 0.28 + (0.5 * gi) / (count - 1);
  const inner = FACEOFF_SPOT_Z + 0.65;
  const outer = RINK_W / 2 - 1.85;
  const zT = count <= 1 ? 0.5 : 0.18 + (0.64 * gi) / (count - 1);
  // Between center and the opposing blue, and between the dots and the boards.
  return { tx: attack * BLUE_X * xT, tz: sign * (inner + (outer - inner) * zT) };
}


/**
 * Meters from the attacking goal line toward center.
 * attack +1, depth 11 → x = GOAL_LINE_X - 11. attack -1 → x = 11 - GOAL_LINE_X.
 */
function xFromOzDepth(attack: number, depth: number): number {
  return attack * (GOAL_LINE_X - depth);
}


export function defenseRole(s: Skater): number {
  const i = cpuDefenders(s.side).findIndex((p) => p.id === s.id);
  return i < 0 ? 0 : i;
}


function strongSideSign(z: number): number {
  return Math.abs(z) > 1.15 ? Math.sign(z) : 1;
}


function boardsZ(): number {
  return RINK_W / 2 - 1.85;
}


function clampBoardsZ(z: number): number {
  const boards = boardsZ();
  return Math.max(-boards, Math.min(boards, z));
}


/** Inner edge of the attacking blue, then a step farther into the zone. */
function blueInsideX(attack: number, step: number): number {
  return attack * (BLUE_X + BLUE_LINE_W * 0.5 + step);
}


/**
 * Deep cycle: strong-side half-wall (high circle if the wall is taken) and a
 * weak-side point. Both stay above the faceoff dots. Net and hash are forward spots.
 */
function deepPointPair(
  attack: number,
  pivot: { x: number; z: number },
  side: "home" | "away",
): [{ tx: number; tz: number }, { tx: number; tz: number }] {
  const strong = strongSideSign(pivot.z);
  const dot = GOAL_LINE_X - FACEOFF_EZ_X;
  const depths = [11.2, 10.2, 12, 9.2];
  const wallZ = [10.6, 11.15, 9.4, 8.2];
  // Wide point first. The inner ones open a lane when a low defender blocks the cross-ice pass.
  const pointZ = [8.8, 10.1, 7.5, 6.6, 5.6, 5];
  const strongSpots: { tx: number; tz: number }[] = [];
  const weakSpots: { tx: number; tz: number }[] = [];
  for (const depth of depths) {
    if (depth <= dot) continue;
    for (const z of wallZ) {
      strongSpots.push({ tx: xFromOzDepth(attack, depth), tz: clampBoardsZ(strong * z) });
    }
    for (const z of pointZ) {
      weakSpots.push({ tx: xFromOzDepth(attack, depth), tz: clampBoardsZ(-strong * z) });
    }
  }
  const circle = Math.min(12, Math.max(9, goalieCircleTop()));
  strongSpots.push({
    tx: xFromOzDepth(attack, circle),
    tz: clampBoardsZ(strong * FACEOFF_SPOT_Z),
  });

  const clearOfCarrier = (spot: { tx: number; tz: number }) =>
    Math.hypot(spot.tx - pivot.x, spot.tz - pivot.z) >= 4;
  const splitOk = (a: { tx: number; tz: number }, b: { tx: number; tz: number }) =>
    Math.abs(a.tz - b.tz) >= 8 && Math.hypot(a.tx - b.tx, a.tz - b.tz) >= 4;
  const laneOpen = (spot: { tx: number; tz: number }) =>
    !laneBlocked(pivot.x, pivot.z, spot.tx, spot.tz, side);
  const gapOk = (spot: { tx: number; tz: number }) => defenderGap(spot.tx, spot.tz, side) >= 3;

  for (const a of strongSpots) {
    if (!clearOfCarrier(a)) continue;
    for (const b of weakSpots) {
      if (!clearOfCarrier(b) || !splitOk(a, b)) continue;
      if (laneOpen(a) && laneOpen(b) && gapOk(a) && gapOk(b)) return [a, b];
    }
  }

  let best: { a: { tx: number; tz: number }; b: { tx: number; tz: number }; score: number } | null =
    null;
  for (const a of strongSpots) {
    if (!clearOfCarrier(a)) continue;
    for (const b of weakSpots) {
      if (!clearOfCarrier(b) || !splitOk(a, b)) continue;
      const open = (laneOpen(a) ? 1 : 0) + (laneOpen(b) ? 1 : 0);
      const score =
        open * 20 + Math.min(defenderGap(a.tx, a.tz, side), defenderGap(b.tx, b.tz, side));
      if (!best || score > best.score) best = { a, b, score };
    }
  }
  if (best) return [best.a, best.b];
  return [strongSpots[0]!, weakSpots[0]!];
}


/** Carrier still high: puck-side a step inside the blue, partner at the far point. */
function highBluePair(
  attack: number,
  pivot: { x: number; z: number },
): [{ tx: number; tz: number }, { tx: number; tz: number }] {
  const strong = strongSideSign(pivot.z);
  const wide = Math.abs(pivot.z) > 8;
  let zNear = clampBoardsZ(strong * (wide ? RINK_W / 2 - 2.2 : 7.4));
  if (!wide && Math.abs(zNear - pivot.z) < 3.6) zNear = clampBoardsZ(pivot.z + strong * 4.3);
  if (!wide && Math.abs(zNear - pivot.z) < 3.6) zNear = clampBoardsZ(pivot.z - strong * 4.3);
  let zFar = clampBoardsZ(-strong * 9.6);
  if (Math.abs(zFar - pivot.z) < 3.6) zFar = clampBoardsZ(-strong * boardsZ());
  if (Math.abs(zFar - zNear) < 8) {
    const dir = Math.sign(zFar - zNear) || -strong;
    zFar = clampBoardsZ(zNear + dir * 8.2);
  }
  const depth = ozDepth(pivot.x, attack);
  const pastBlue = Math.max(0, GOAL_LINE_X - BLUE_X - depth);
  const join = Math.min(6, Math.max(1.15, pastBlue * 0.5));
  return [
    { tx: blueInsideX(attack, join), tz: zNear },
    { tx: blueInsideX(attack, 1.4), tz: zFar },
  ];
}


/** Outside the attacking zone: wide outlets, not a stack on the carrier's line. */
function supportSpread(
  attack: number,
  pivot: { x: number; z: number },
  role: number,
): { tx: number; tz: number } {
  const strong = strongSideSign(pivot.z);
  const sign = role % 2 === 0 ? strong : -strong;
  const wide = role % 2 === 0 && Math.abs(pivot.z) > 8;
  const lane = (wide ? RINK_W / 2 - 2.4 : 6.6) + Math.floor(role / 2) * 1.4;
  let tz = clampBoardsZ(sign * lane);
  if (!wide && Math.abs(tz - pivot.z) < 4) tz = clampBoardsZ(pivot.z + sign * 4.3);
  let tx = pivot.x - attack * 5.4;
  // Carrier is at the attacking blue. The strong-side back joins that line
  // instead of trailing 5 m behind it in the neutral zone.
  if (role % 2 === 0 && pivot.x * attack > BLUE_X - 6) {
    const blueIn = attack * (BLUE_X + 1.1);
    tx = attack > 0 ? Math.max(tx, blueIn) : Math.min(tx, blueIn);
  }
  return { tx, tz };
}


function pairSpot(
  pair: [{ tx: number; tz: number }, { tx: number; tz: number }],
  role: number,
  s: Skater,
): { tx: number; tz: number } {
  const mates = cpuDefenders(s.side);
  if (mates.length === 1) {
    const userD = world.skaters.find(
      (p) => p.id === world.userId && p.side === s.side && p.kind === "defense",
    );
    if (userD) {
      const d0 = Math.hypot(pair[0].tx - userD.x, pair[0].tz - userD.z);
      const d1 = Math.hypot(pair[1].tx - userD.x, pair[1].tz - userD.z);
      return d1 > d0 + 0.4 ? pair[1] : pair[0];
    }
  }
  if (role < 2) {
    const mine = defenseLaneSign(s);
    const spot = pair[role]!;
    const other = pair[role === 0 ? 1 : 0]!;
    // Keep the open spot that already sits on this defenseman's half.
    if (spot.tz * mine < -0.2 && other.tz * mine >= -0.2) return other;
    return spot;
  }
  const shift = (1 + Math.floor(role / 2)) * 2.1;
  const base = pair[role % 2]!;
  const tz = clampDefenseHalf(s, clampBoardsZ(base.tz - Math.sign(base.tz || 1) * shift));
  return { tx: base.tx, tz };
}


/**
 * Possession support for a defenseman. Home and away share attackDir.
 * The user is not passed in. Deep carrier: two point spots. High carrier: staggered blue.
 */
export function defensePossessionSpot(
  s: Skater,
  pivot: { x: number; z: number },
  inOz: boolean,
): { tx: number; tz: number } {
  const led = dLedRushSpot(s);
  if (led) return { tx: led.tx, tz: led.tz };
  const attack = attackDir(s.side);
  const role = defenseRole(s);
  const depth = ozDepth(pivot.x, attack);
  const deep = inOz && (depth <= goalieCircleTop() || carrierBelowGoal(pivot.x, attack));
  let spot = deep
    ? pairSpot(deepPointPair(attack, pivot, s.side), role, s)
    : inOz
      ? pairSpot(highBluePair(attack, pivot), role, s)
      : supportSpread(attack, pivot, role);
  // The other defenseman is already deep. This one keeps the blue.
  if (inOz && partnerCoversNet(s, attack) && spot.tx * attack > BLUE_X + 3) {
    spot = { tx: blueInsideX(attack, 1.2), tz: spot.tz };
  }
  return spot;
}


function partnerCoversNet(s: Skater, attack: number): boolean {
  for (const p of world.skaters) {
    if (p.side !== s.side || p.kind !== "defense" || p.id === s.id) continue;
    if (p.x * attack > BLUE_X + 8) return true;
  }
  return false;
}


/** User rush already through the join window, still carrying speed. One forward crashes. */
function userFastBreak(holder: Skater | null): boolean {
  if (!holder || holder.id !== world.userId || holder.side !== "home" || holder.kind === "goalie")
    return false;
  if (world.faceoff || world.stoppage || world.whistle) return false;
  const attack = attackDir("home");
  const edge = BLUE_X + BLUE_LINE_W * 0.5;
  if (holder.vx * attack < 6.2) return false;
  if (holder.x * attack < edge + RUSH_JOIN_PAST) return false;
  return true;
}


export function userNetCrasherId(holder: Skater | null): number {
  if (!userFastBreak(holder)) return -1;
  if (holder && oddManTriangleRush(holder)) return -1;
  let id = -1;
  for (const p of world.skaters) {
    if (p.side !== "home" || p.kind !== "winger" || p.id === world.userId) continue;
    if (id < 0 || p.id < id) id = p.id;
  }
  return id;
}


export function netCrashSpot(holder: Skater): { tx: number; tz: number } {
  const attack = attackDir("home");
  const weak = Math.abs(holder.z) > 1.4 ? -Math.sign(holder.z) : 1;
  return {
    tx: attack * (GOAL_LINE_X - 3.3),
    tz: Math.max(-3.2, Math.min(3.2, weak * 2.15)),
  };
}


/** Carrier is across his own attacking blue. */
export function carrierInOffensiveZone(holder: Skater | null): boolean {
  if (!holder || holder.kind === "goalie") return false;
  if (world.faceoff || world.stoppage || world.whistle) return false;
  return holder.x * attackDir(holder.side) > BLUE_X + BLUE_LINE_W * 0.5 - 0.05;
}


/** User has the puck across the attacking blue. Teammates use the zone corners, not a blue stack. */
function userInOffensiveZone(holder: Skater | null): boolean {
  if (!holder || holder.id !== world.userId || holder.side !== "home") return false;
  return carrierInOffensiveZone(holder);
}


/**
 * Who the four-corner plan is built around. Home stays on the user-carry gate.
 * CPU keeps the same shape on their rush, and during a pass between the points.
 */
export function ozFormationAnchor(
  s: Skater,
  holder: Skater | null,
  ourPassFlight: boolean,
): Skater | null {
  if (s.side === "home") return holder && userInOffensiveZone(holder) ? holder : null;
  if (holder && holder.side === "away" && carrierInOffensiveZone(holder)) return holder;
  if (holder || !ourPassFlight || world.lastPasser === null) return null;
  const passer = world.skaters[world.lastPasser];
  if (!passer || passer.side !== "away" || passer.kind === "goalie") return null;
  if (world.puck.x * attackDir("away") <= BLUE_X + BLUE_LINE_W * 0.5 - 0.05) return null;
  return passer;
}


let cornerFrame = Number.NaN;

let cornerPlan = new Map<number, { tx: number; tz: number }>();

let centerReceiveFrame = Number.NaN;

let centerReceivePlan: Map<number, { tx: number; tz: number }> | null = null;

/** Screen identities stick for the whole zone possession, so a point-to-point pass does not swap wings. */
let ozScreenIds: number[] = [];

const screenAim = new Map<number, { tx: number; tz: number }>();


export function clearUserOzPlan(): void {
  ozScreenIds = [];
  simLive.cornerCalm.clear();
  screenAim.clear();
  cornerFrame = Number.NaN;
  cornerPlan = new Map();
  centerReceiveFrame = Number.NaN;
  centerReceivePlan = null;
}


export function forwardRole(s: Skater): ForwardRole {
  return forwardRoleOf(forwardSlots(s.side), s);
}


/**
 * +1 is +Z when this side attacks +X. Facing that attack, the skater's right
 * is +Z and the left wing is the other wall. Do not station a left wing here.
 */
export function leftWingSign(attack: number): number {
  return attack >= 0 ? 1 : -1;
}


/** Z sign of the left wing while that side faces its attack. */
export function wingLeftSign(attack: number): number {
  return -leftWingSign(attack);
}


/** Left wing, right wing, or 0 for a center. */
export function wingRoleSign(s: Skater): number {
  const left = wingLeftSign(attackDir(s.side));
  const role = forwardRole(s);
  if (role === "left") return left;
  if (role === "right" || role === "bumper") return -left;
  return 0;
}


function bumperSideSign(attack: number, self: Skater): number {
  const leftSign = wingLeftSign(attack);
  const rightSign = -leftSign;
  let left = 0;
  let right = 0;
  for (const p of world.skaters) {
    if (p.side !== self.side || p.id === self.id || p.kind === "goalie") continue;
    const s = Math.sign(p.z) || 1;
    if (s === leftSign) left++;
    else if (s === rightSign) right++;
  }
  if (left === right) return 0;
  return right > left ? leftSign : rightSign;
}


function bumperHighSpot(attack: number, self: Skater): { tx: number; tz: number } {
  const blue = BLUE_X + BLUE_LINE_W * 0.5;
  const circleTop = FACEOFF_EZ_X - FACEOFF_R;
  const along = (blue + circleTop) * 0.5;
  const sign = bumperSideSign(attack, self);
  return { tx: attack * along, tz: sign * FACEOFF_SPOT_Z * 0.5 };
}


/** Centers and defensemen cover every lane. A wing stays on his own side of the ice. */
export function wingCoversZ(s: Skater, z: number): boolean {
  const sign = wingRoleSign(s);
  if (s.kind !== "winger" || sign === 0) return true;
  return z * sign >= -0.45;
}


/**
 * Lower roster id is the left defenseman, facing this side's attack.
 * The full pair is counted, including the user and the carrier, so a pass
 * or a zone change does not swap who owns which half.
 */
function defenseHalfSign(s: Skater): number {
  const mates = world.skaters
    .filter((p) => p.side === s.side && p.kind === "defense")
    .sort((a, b) => a.id - b.id);
  const i = Math.max(
    0,
    mates.findIndex((p) => p.id === s.id),
  );
  const left = leftWingSign(attackDir(s.side));
  return i % 2 === 0 ? left : -left;
}


/** Offensive edge of the blue stripe, just inside the paint. */
export function attackingEdge(): number {
  return BLUE_X + BLUE_LINE_W * 0.5 - 0.05;
}


/**
 * Left and right for a defenseman in every zone.
 * Lower id is the left defenseman, on the same z as his faceoff spot.
 * defenseHalfSign is the other z; both teams flip it.
 */
export function defenseLaneSign(s: Skater): number {
  return -defenseHalfSign(s);
}


/** Home has the puck across its attacking blue. */
function homePuckAttacking(): boolean {
  if (world.faceoff || world.stoppage || world.whistle) return false;
  const attack = attackDir("home");
  const edge = attackingEdge();
  const puck = world.puck;
  const holder = puck.owner !== null ? world.skaters[puck.owner] : null;
  if (holder) {
    if (holder.side !== "home" || holder.kind === "goalie") return false;
    return holder.x * attack > edge;
  }
  if (world.lastPasser === null || world.time - world.lastPass > 2.2) return false;
  const passer = world.skaters[world.lastPasser];
  if (!passer || passer.side !== "home") return false;
  return puck.x * attack > edge;
}


/**
 * Stay on that half. A target across center is mirrored so a boards spot
 * stays at the boards instead of both defensemen stacking on the red line.
 * Away keeps the faceoff lane. Home uses it while the puck is in the attacking zone.
 */
export function clampDefenseHalf(s: Skater, tz: number): number {
  let sign = defenseLaneSign(s);
  if (s.side === "home" && !homePuckAttacking()) sign = -sign;
  const boards = RINK_W / 2 - 1.85;
  const z = Math.max(-boards, Math.min(boards, tz));
  if (z * sign >= -0.2) return z;
  return Math.max(-boards, Math.min(boards, Math.abs(z) * sign));
}


/** Far post on the other side. A target past it is pulled back. */
export function clampDefensePost(s: Skater, tz: number): number {
  return clampFaceoffPost(defenseLaneSign(s), tz);
}


/**
 * Faceoff left, which is the other z from defenseHalfSign.
 * Lower id stays on that half: +z for home when home attacks -x.
 */
export function faceoffHalfSign(s: Skater): number {
  return -defenseHalfSign(s);
}

const FACEOFF_BREAKOUT_HOLD = 4;


export function noteFaceoffDefense(): void {
  simLive.faceoffWonAt = world.time;
  simLive.faceoffBreakoutUntil = world.time + FACEOFF_BREAKOUT_HOLD;
  simLive.faceoffDSpot.clear();
  for (const s of world.skaters) {
    if (s.kind !== "defense") continue;
    simLive.faceoffDSpot.set(s.id, { x: s.x, z: s.z });
  }
}


/**
 * The first seconds after a faceoff-win pass, while the puck is still on
 * the winner's defensive side of center. Later rush and breakout logic
 * takes over once the puck leaves that side.
 */
export function faceoffBreakoutLive(side: "home" | "away"): boolean {
  if (simLive.faceoffBreakoutUntil < 0 || world.time > simLive.faceoffBreakoutUntil) return false;
  if (world.faceoff || world.stoppage || world.whistle) return false;
  const attack = attackDir(side);
  if (world.puck.x * attack > 1.5) return false;
  if (world.lastPasser === null || world.lastPass + 0.05 < simLive.faceoffWonAt) return false;
  const passer = world.skaters[world.lastPasser];
  return !!passer && passer.side === side;
}


/** Far post on the other defenseman's side. A target past it is pulled back. */
export function clampFaceoffPost(half: number, tz: number): number {
  const boards = RINK_W / 2 - 1.35;
  let z = Math.max(-boards, Math.min(boards, tz));
  const post = GOAL_W / 2;
  if (z * half < -post) z = -half * post;
  return z;
}


export function passOnFaceoffHalf(half: number): boolean {
  const post = GOAL_W / 2;
  if (simLive.passMeet) return simLive.passMeet.z * half >= -post * 0.25;
  const puck = world.puck;
  const spd = Math.hypot(puck.vx, puck.vz);
  if (spd < 1.2) return puck.z * half > 0.8;
  const uz = puck.vz / spd;
  if (puck.z * half > 0.4 && uz * half > -0.2) return true;
  return uz * half > 0.35;
}


/** The puck has gone past this defenseman and is no longer coming back to his spot. */
export function faceoffPassMissed(s: Skater): boolean {
  const puck = world.puck;
  if (puck.owner !== null) return false;
  const spot = simLive.faceoffDSpot.get(s.id) ?? { x: s.x, z: s.z };
  const spd = Math.hypot(puck.vx, puck.vz);
  const dx = spot.x - puck.x;
  const dz = spot.z - puck.z;
  const dist = Math.hypot(dx, dz);
  if (spd <= 1 && dist > 1.8) return true;
  if (spd > 1 && dist > 1.6 && (dx * puck.vx + dz * puck.vz) / spd < -0.3) return true;
  const body = passFlightLine(s.x, s.z);
  return body.spd > 1 && body.along < -1.2 && dist > 2.4;
}


/** Left wings stay above the right dot. Right wings stay below the left dot. */
function clampWingDot(role: "left" | "right" | "bumper", z: number, attack: number): number {
  const boards = RINK_W / 2 - 1.85;
  const dot = FACEOFF_SPOT_Z;
  let tz = Math.max(-boards, Math.min(boards, z));
  if (role === "left") {
    if (attack > 0) tz = Math.max(tz, -dot);
    else tz = Math.min(tz, dot);
  } else if (attack > 0) tz = Math.min(tz, dot);
  else tz = Math.max(tz, -dot);
  return tz;
}


function ozScreens(holder: Skater): number[] {
  const crash = holder.side === "home" ? userNetCrasherId(holder) : -1;
  const forwards = forwardSlots(holder.side).filter((p) => p.id !== holder.id && p.id !== crash);
  const alive = ozScreenIds.filter((id) => forwards.some((p) => p.id === id));
  if (alive.length > 0 && alive.length === ozScreenIds.length) return ozScreenIds;
  if (!carrierInOffensiveZone(holder)) {
    clearUserOzPlan();
    return ozScreenIds;
  }
  const center = forwards.find((p) => forwardRole(p) === "center");
  const wings = forwards.filter((p) => forwardRole(p) !== "center");
  const picked: number[] = [];
  if (center) picked.push(center.id);
  const attack = attackDir(holder.side);
  const leftSign = wingLeftSign(attack);
  const puckSide = Math.abs(holder.z) > 1.2 ? Math.sign(holder.z) : 0;
  const wing =
    wings.find((w) => {
      const side = forwardRole(w) === "left" ? leftSign : -leftSign;
      return puckSide !== 0 && side === puckSide;
    }) ?? (picked.length === 0 ? wings[0] : undefined);
  if (wing && !picked.includes(wing.id) && picked.length < 2) picked.push(wing.id);
  ozScreenIds = picked.slice(0, 2);
  return ozScreenIds;
}


/** Between the goalie and the carrier, in the slot, not on the carrier's skates. */
function screenBetween(holder: Skater, attack: number, zBias: number): { tx: number; tz: number } {
  const mouth = attack * GOAL_LINE_X;
  const gx = mouth - attack * 1.1;
  const dx = holder.x - gx;
  const dz = holder.z;
  const len = Math.hypot(dx, dz) || 1;
  const step = Math.min(Math.max(len * 0.36, 3.2), 6.6);
  const along = Math.max(2.7, Math.min(step, len - 4.8));
  const tx = gx + (dx / len) * along;
  const tz = (dz / len) * along + zBias;
  const depth = Math.max(2.85, Math.min(7.4, (mouth - tx) * attack));
  return {
    tx: mouth - attack * depth,
    tz: Math.max(-FACEOFF_SPOT_Z + 0.35, Math.min(FACEOFF_SPOT_Z - 0.35, tz)),
  };
}


function keepOffCarrier(
  spot: { tx: number; tz: number },
  holder: Skater,
  minD: number,
  attack: number,
): { tx: number; tz: number } {
  let tx = spot.tx;
  let tz = spot.tz;
  const dx0 = tx - holder.x;
  const dz0 = tz - holder.z;
  const d0 = Math.hypot(dx0, dz0);
  if (d0 >= minD) return spot;
  const ux = d0 > 0.2 ? dx0 / d0 : -attack;
  const uz = d0 > 0.2 ? dz0 / d0 : 0;
  const push = minD - d0 + 0.4;
  tx += ux * push;
  tz += uz * push;
  const mouth = attack * GOAL_LINE_X;
  const half = (GOAL_LINE_X - (BLUE_X + BLUE_LINE_W * 0.5)) * 0.5;
  const depth = Math.max(2.7, Math.min(half - 0.3, (mouth - tx) * attack));
  return { tx: mouth - attack * depth, tz };
}


function easeScreen(id: number, tx: number, tz: number): { tx: number; tz: number } {
  const prev = screenAim.get(id);
  if (!prev) {
    const spot = { tx, tz };
    screenAim.set(id, spot);
    return spot;
  }
  if (Math.hypot(prev.tx - tx, prev.tz - tz) < 1.15) return prev;
  const spot = { tx: prev.tx + (tx - prev.tx) * 0.4, tz: prev.tz + (tz - prev.tz) * 0.4 };
  screenAim.set(id, spot);
  return spot;
}


/**
 * Defenseman in the offensive zone, on the boards and still on the blue.
 * The captured point is about 2.1 m inside the stripe and on the wall.
 */
function blueBoardPointCarry(holder: Skater): boolean {
  if (holder.kind !== "defense") return false;
  if (!carrierInOffensiveZone(holder)) return false;
  const attack = attackDir(holder.side);
  const past = holder.x * attack - (BLUE_X + BLUE_LINE_W * 0.5);
  if (past > 4.5) return false;
  return Math.abs(holder.z) >= boardsZ() - 2.4;
}


function passClear(
  side: "home" | "away",
  from: { x: number; z: number },
  tx: number,
  tz: number,
): boolean {
  return !laneBlocked(from.x, from.z, tx, tz, side) && !behindDefender(from, tx, tz, side);
}


/** A checker on the carrier does not close the point outlet. One in the middle of the lane does. */
function outletClip(
  from: { x: number; z: number },
  tx: number,
  tz: number,
  side: "home" | "away",
): boolean {
  const dx = tx - from.x;
  const dz = tz - from.z;
  const len2 = dx * dx + dz * dz;
  if (len2 < 6) return false;
  for (const o of world.skaters) {
    if (o.side === side || o.kind === "goalie") continue;
    const t = ((o.x - from.x) * dx + (o.z - from.z) * dz) / len2;
    if (t < 0.45 || t > 0.9) continue;
    const px = from.x + dx * t;
    const pz = from.z + dz * t;
    if (Math.hypot(o.x - px, o.z - pz) < 1.22) return true;
  }
  return false;
}


function spacedFrom(tx: number, tz: number, taken: { tx: number; tz: number }[]): boolean {
  for (const s of taken) {
    if (Math.hypot(s.tx - tx, s.tz - tz) < 4.8) return false;
  }
  return true;
}


/**
 * Offsets from the captured blue-board point.
 * Strong wing: 0.95 m below the goal line and 2.43 m inside the carrier's wall line.
 * Partner: 1.08 m inside the blue, 6 m off his own boards toward the carrier.
 * Center: depth 8.75, a 0.19 m weak-side shade in the high slot.
 * Weak wing: 4 m from the goal line, 0.586 m inside the weak-side dot.
 * A closed look walks the next offset. A role with no open look keeps its corner spot.
 */
function applyBlueBoardPoint(holder: Skater, plan: Map<number, { tx: number; tz: number }>): void {
  const side = holder.side;
  const attack = attackDir(side);
  const strong = strongSideSign(holder.z);
  const weak = -strong || 1;
  const boards = boardsZ();
  const taken: { tx: number; tz: number }[] = [];
  const room = (tx: number, tz: number) =>
    Math.hypot(tx - holder.x, tz - holder.z) >= 4.5 &&
    defenderGap(tx, tz, side) >= SUPPORT_GAP &&
    spacedFrom(tx, tz, taken);

  for (const d of world.skaters) {
    if (d.side !== side || d.kind !== "defense" || d.id === holder.id || d.id === world.userId)
      continue;
    const half = defenseHalfSign(d);
    if (half * strong > 0) continue;
    const tx = blueInsideX(attack, 1.08);
    const preferred = half * Math.max(3.2, boards - 6);
    const zs = [preferred];
    for (const step of [1.4, 2.6, -1.5, -2.8]) {
      zs.push(half * Math.max(2.4, Math.min(boards, Math.abs(preferred) - step)));
    }
    for (const tz of zs) {
      if (tz * half < 1.5) continue;
      if (!room(tx, tz) || outletClip(holder, tx, tz, side)) continue;
      const spot = { tx, tz: clampDefenseHalf(d, tz) };
      plan.set(d.id, spot);
      taken.push(spot);
      break;
    }
  }

  const forwards = forwardSlots(side).filter((p) => p.id !== holder.id && p.id !== world.userId);
  const left = wingLeftSign(attack);
  const wingSide = (f: Skater) => (forwardRole(f) === "left" ? left : -left);
  const strongWing = forwards.find((f) => forwardRole(f) !== "center" && wingSide(f) === strong);
  const weakWing = forwards.find((f) => forwardRole(f) !== "center" && f !== strongWing);
  const center = forwards.find((f) => forwardRole(f) === "center");

  if (strongWing) {
    const belows = [0.95, 0.55, 1.4, 1.85];
    const insides = [2.43, 1.55, 3.35, 4.3];
    let placed = false;
    for (const below of belows) {
      for (const inside of insides) {
        const tx = attack * (GOAL_LINE_X + below);
        let tz = holder.z - strong * inside;
        tz = Math.max(-boards, Math.min(boards, tz));
        if (tz * strong < FACEOFF_SPOT_Z * 0.35) continue;
        if (!room(tx, tz) || !passClear(side, holder, tx, tz)) continue;
        const spot = { tx, tz };
        plan.set(strongWing.id, spot);
        taken.push(spot);
        placed = true;
        break;
      }
      if (placed) break;
    }
  }

  const slot = { x: xFromOzDepth(attack, 8.75), z: weak * 0.19 };
  if (weakWing) {
    const dot = FACEOFF_SPOT_Z;
    const ladder = [
      { depth: 4, z: weak * (dot - 0.586) },
      { depth: 6.35, z: weak * (dot - 0.35) },
      { depth: 5.15, z: weak * (dot - 1.55) },
      { depth: 7.4, z: weak * 3.1 },
    ];
    for (const item of ladder) {
      if (item.depth < 3.3) continue;
      const tx = xFromOzDepth(attack, item.depth);
      const tz = Math.max(-boards, Math.min(boards, item.z));
      if (Math.abs(tz) > dot + 0.35) continue;
      if (!room(tx, tz)) continue;
      const fromCarrier = passClear(side, holder, tx, tz);
      const fromSlot = passClear(side, slot, tx, tz);
      if (!fromCarrier && !fromSlot) continue;
      const spot = { tx, tz };
      plan.set(weakWing.id, spot);
      taken.push(spot);
      break;
    }
  }

  if (center) {
    const depths = [8.75, 7.7, 9.9, 10.35];
    const lats = [0.19, 1.4, -0.9, 2.6];
    for (const depth of depths) {
      for (const lat of lats) {
        const tx = xFromOzDepth(attack, depth);
        const tz = Math.max(-3.4, Math.min(3.4, weak * lat));
        if (!room(tx, tz) || shotStacked(tx, tz, holder, attack)) continue;
        let options = passClear(side, holder, tx, tz) ? 1 : 0;
        for (const m of taken) {
          const dist = Math.hypot(m.tx - tx, m.tz - tz);
          if (dist < 4.6 || dist > 20) continue;
          if (passClear(side, { x: tx, z: tz }, m.tx, m.tz)) options += 1;
        }
        if (options < 2) continue;
        plan.set(center.id, { tx, tz });
        return;
      }
    }
  }
}


/** A stride inside the dots, toward the net. High-slot support sits here. */
const SLOT_DOT_INSET = 0.5;

/**
 * Below the circle tops, both spots drop this fraction of the carrier's extra depth.
 * Half would bury the weak side; a third keeps the dots and still tracks a deeper carry.
 */
const SLOT_DEPTH_RATE = 0.3;

/** Strong-side wing stays this far off the carrier so the two are not stacked. */
const SLOT_CARRIER_SEP = 7.2;

/** Inside this band the carrier has left his wing, and the center takes that wing. */
const SLOT_CENTRAL = 1.15;


/**
 * Winger with the puck between the dots, from the high slot down to the crease.
 * Wide of the dots and carries still up at the blue keep the old corners.
 */
function wingSlotCarry(holder: Skater): boolean {
  if (holder.kind !== "winger" || forwardRole(holder) === "center") return false;
  if (!carrierInOffensiveZone(holder)) return false;
  const attack = attackDir(holder.side);
  const depth = ozDepth(holder.x, attack);
  if (depth < 0.4 || depth > goalieCircleTop() + 4) return false;
  return Math.abs(holder.z) <= FACEOFF_SPOT_Z;
}


/**
 * Remaining winger keeps his natural side. The center takes the other dot,
 * which is the role switch when the carrier has left that wing empty.
 */
function slotSideSigns(holder: Skater, wing: Skater | undefined): { center: number; wing: number } {
  const attack = attackDir(holder.side);
  const own = wingRoleSign(holder) || wingLeftSign(attack);
  const wingSide = wing && wingRoleSign(wing) !== 0 ? wingRoleSign(wing) : -own || own;
  return { center: -wingSide || own, wing: wingSide };
}


/**
 * In-zone support for the two forwards who do not have the puck.
 * Both anchor on the attacking faceoff dots. Depth follows the carrier.
 * The remaining winger stays on his natural dot. The center takes the other
 * one and shades toward the carrier. A wing on the carrier's side drops
 * toward the net instead of stacking on the puck.
 * Null when this skater is not one of those two spots.
 */
function wingSlotSupportSpot(holder: Skater, mate: Skater): { tx: number; tz: number } | null {
  if (!wingSlotCarry(holder) || mate.id === holder.id || mate.kind !== "winger") return null;
  const mates = forwardSlots(holder.side).filter(
    (p) => p.id !== holder.id && p.id !== world.userId,
  );
  const center = mates.find((p) => forwardRole(p) === "center");
  const wing = mates.find((p) => forwardRole(p) !== "center");
  const role = mate.id === center?.id ? "center" : mate.id === wing?.id ? "wing" : null;
  if (!role) return null;

  const attack = attackDir(holder.side);
  const signs = slotSideSigns(holder, wing ?? undefined);
  const side = role === "center" ? signs.center : signs.wing;
  const off = Math.abs(holder.z);
  const pull =
    role === "center"
      ? Math.min(FACEOFF_SPOT_Z * 0.48, 0.25 + off * 0.8)
      : Math.min(1.3, Math.max(0, off - SLOT_CENTRAL) * 0.55);
  let tz = side * (FACEOFF_SPOT_Z - pull);

  const dotDepth = GOAL_LINE_X - FACEOFF_EZ_X;
  const carrierDepth = ozDepth(holder.x, attack);
  const below = goalieCircleTop() - carrierDepth;
  let depth = dotDepth - SLOT_DOT_INSET;
  if (below > 0) depth -= below * SLOT_DEPTH_RATE;
  depth = Math.max(2.75, Math.min(dotDepth, depth));
  let tx = xFromOzDepth(attack, depth);

  const dx = tx - holder.x;
  const dz = tz - holder.z;
  const dist = Math.hypot(dx, dz);
  if (dist < SLOT_CARRIER_SEP) {
    if (role === "wing" && Math.abs(dz) < SLOT_CARRIER_SEP - 0.02) {
      const need = Math.sqrt(SLOT_CARRIER_SEP * SLOT_CARRIER_SEP - dz * dz);
      const goalX = holder.x + attack * need;
      if ((goalX - tx) * attack > 0) tx = goalX;
    } else if (role === "center" && Math.abs(dx) < SLOT_CARRIER_SEP - 0.02) {
      const need = Math.sqrt(SLOT_CARRIER_SEP * SLOT_CARRIER_SEP - dx * dx);
      if (Math.abs(dz) < need) tz = holder.z + side * need;
    }
  }

  const boxed = clampSupportBox(tx, tz, attack);
  const spot = keepSupportInside(mate, boxed.tx, boxed.tz);
  if (laneBlocked(holder.x, holder.z, spot.tx, spot.tz, holder.side)) return null;
  if (behindDefender(holder, spot.tx, spot.tz, holder.side)) return null;
  if (defenderGap(spot.tx, spot.tz, holder.side) < SUPPORT_GAP) return null;
  if (shotStacked(spot.tx, spot.tz, holder, attack)) return null;
  return spot;
}


/**
 * Four corners while this side carries in the offensive zone.
 * Wings keep one side of the dots. The center, without the puck, fronts the net.
 * Defense stays on a fixed blue-line corner, one man to a half.
 * The corner is far enough inside the stripe that a forehand catch stays
 * in the zone. At 1.15 m the tape crosses the line and the next frame is offside.
 * A defenseman on the offensive blue at the boards replaces that shape.
 * A winger in the slot replaces the two forward corners with the dot anchors.
 */
export function userCornerPlan(holder: Skater): Map<number, { tx: number; tz: number }> {
  if (cornerFrame === world.time) return cornerPlan;
  cornerFrame = world.time;
  const plan = new Map<number, { tx: number; tz: number }>();
  const side = holder.side;
  const attack = attackDir(side);
  const leftSign = wingLeftSign(attack);
  const boards = RINK_W / 2 - 1.85;
  const endX = attack * (GOAL_LINE_X - 2.8);
  const nearBlue = holder.x * attack < BLUE_X + BLUE_LINE_W * 0.5 + 8;
  const slotX = nearBlue ? endX : attack * (GOAL_LINE_X - 7.2);
  const blueX = attack * (BLUE_X + BLUE_LINE_W * 0.5 + 2.15);
  const crash = side === "home" ? userNetCrasherId(holder) : -1;
  const screens = new Set(ozScreens(holder));
  const defs = world.skaters
    .filter(
      (p) => p.side === side && p.kind === "defense" && p.id !== holder.id && p.id !== world.userId,
    )
    .sort((a, b) => a.id - b.id);
  defs.forEach((d) => {
    const half = defenseLaneSign(d);
    plan.set(d.id, { tx: blueX, tz: half * boards });
  });
  for (const f of forwardSlots(side)) {
    if (f.id === holder.id || f.id === world.userId || f.id === crash) continue;
    if (forwardRole(f) === "bumper") {
      plan.set(f.id, bumperHighSpot(attack, f));
      continue;
    }
    const slot = wingSlotSupportSpot(holder, f);
    if (slot) {
      plan.set(f.id, slot);
      continue;
    }
    const role = forwardRole(f);
    if (ozDepth(holder.x, attack) < 1.5 && role !== "center") {
      const wingZ = role === "left" ? wingLeftSign(attack) : -wingLeftSign(attack);
      plan.set(f.id, { tx: xFromOzDepth(attack, NET_SUPPORT_DEPTH), tz: wingZ * NET_SUPPORT_LAT });
      continue;
    }
    if (role === "center" || screens.has(f.id)) {
      const side = role === "left" ? leftSign : role === "right" ? -leftSign : 0;
      const bias = side * (role === "center" ? 0 : FACEOFF_SPOT_Z * 0.92);
      let spot = screenBetween(holder, attack, bias);
      if (role !== "center") {
        const mouth = attack * GOAL_LINE_X;
        const depth = Math.min(8.2, (mouth - spot.tx) * attack + 2.6);
        spot = { tx: mouth - attack * depth, tz: spot.tz };
      }
      spot = keepOffCarrier(spot, holder, role === "center" ? 4.8 : 5.6, attack);
      if (role !== "center") spot = { tx: spot.tx, tz: clampWingDot(role, spot.tz, attack) };
      plan.set(f.id, easeScreen(f.id, spot.tx, spot.tz));
      continue;
    }
    const wingZ = role === "left" ? leftSign : -leftSign;
    const tx = endX * 0.78 + slotX * 0.22;
    const tz = wingZ * boards * 0.84 + wingZ * (FACEOFF_SPOT_Z + 0.8) * 0.16;
    let spot = keepOffCarrier({ tx, tz }, holder, 5.6, attack);
    spot = { tx: spot.tx, tz: clampWingDot(role, spot.tz, attack) };
    plan.set(f.id, spot);
  }
  const placed = forwardSlots(side).filter((p) => plan.has(p.id));
  for (let n = 0; n < 4; n++) {
    let moved = false;
    for (let i = 0; i < placed.length; i++) {
      for (let j = i + 1; j < placed.length; j++) {
        const a = placed[i]!;
        const b = placed[j]!;
        const pa = plan.get(a.id)!;
        const pb = plan.get(b.id)!;
        const dx = pb.tx - pa.tx;
        const dz = pb.tz - pa.tz;
        const dist = Math.hypot(dx, dz);
        if (dist >= 5.1) continue;
        if (wingSlotSupportSpot(holder, a) || wingSlotSupportSpot(holder, b)) continue;
        const push = (5.2 - dist) * 0.5;
        const uz = dist > 0.2 ? dz / dist : leftSign;
        const ux = dist > 0.2 ? dx / dist : 0;
        const shift = (p: Skater, sign: number) => {
          const cur = plan.get(p.id)!;
          const role = forwardRole(p);
          let tz = cur.tz + uz * push * sign;
          let tx = cur.tx + ux * push * sign;
          if (role !== "center") tz = clampWingDot(role, tz, attack);
          const mouth = attack * GOAL_LINE_X;
          const depth = Math.max(2.7, Math.min(8.6, (mouth - tx) * attack));
          plan.set(p.id, { tx: mouth - attack * depth, tz });
        };
        if (forwardRole(a) === "center") shift(b, 1);
        else if (forwardRole(b) === "center") shift(a, -1);
        else {
          shift(a, -1);
          shift(b, 1);
        }
        moved = true;
      }
    }
    if (!moved) break;
  }
  if (blueBoardPointCarry(holder)) applyBlueBoardPoint(holder, plan);
  if (!wingSlotCarry(holder) && oddManTriangleRush(holder)) applyOddManTriangle(holder, plan);
  for (const f of forwardSlots(side)) {
    if (forwardRole(f) !== "bumper" || f.id === holder.id || f.id === world.userId) continue;
    plan.set(f.id, bumperHighSpot(attack, f));
  }
  cornerPlan = plan;
  return plan;
}


/** Forwards already inside the rush window used by rushCounts. */
function rushForwards(side: "home" | "away"): Skater[] {
  const attack = attackDir(side);
  const netX = attack * GOAL_LINE_X;
  const px = world.puck.x;
  return forwardSlots(side).filter((s) => {
    const toNet = (netX - s.x) * attack;
    return toNet > -1.5 && toNet < 22 && (s.x - px) * attack > -9;
  });
}


/**
 * Three forwards in the offensive zone on a 3-on-0 or 3-on-1, carrier already
 * inside the end-zone circles. A wing is carrying, so the center can trail.
 */
export function oddManTriangleRush(holder: Skater): boolean {
  if (holder.kind !== "winger" || forwardRole(holder) === "center") return false;
  if (!carrierInOffensiveZone(holder)) return false;
  const attack = attackDir(holder.side);
  if (ozDepth(holder.x, attack) > goalieCircleTop()) return false;
  if (rushCounts(holder.side).defenders > 1) return false;
  return rushForwards(holder.side).length >= 3;
}


/** Distance off the segment between the two wingers. */
function offWingLane(
  ax: number,
  az: number,
  bx: number,
  bz: number,
  tx: number,
  tz: number,
): boolean {
  const dx = bx - ax;
  const dz = bz - az;
  const len2 = dx * dx + dz * dz;
  if (len2 < 4) return Math.hypot(tx - ax, tz - az) >= 3.2;
  const t = ((tx - ax) * dx + (tz - az) * dz) / len2;
  if (t <= 0.08 || t >= 0.92) return true;
  const px = ax + dx * t;
  const pz = az + dz * t;
  return Math.hypot(tx - px, tz - pz) >= 3.2;
}


/**
 * 3-on-0 triangle from the captured rush.
 * Center trails 6.25 m behind the carrier, 0.78 m toward the puck side, out of
 * the wing-to-wing lane. The other wing is 1.05 m lower than the carrier and
 * 1.08 m inside the far dot, so the three keep a clear angle.
 * A closed look steps along that same shape. Otherwise the corner spot stays.
 */
function applyOddManTriangle(holder: Skater, plan: Map<number, { tx: number; tz: number }>): void {
  const side = holder.side;
  const attack = attackDir(side);
  const strong = strongSideSign(holder.z);
  const depthC = ozDepth(holder.x, attack);
  const left = wingLeftSign(attack);
  const forwards = forwardSlots(side).filter((p) => p.id !== holder.id && p.id !== world.userId);
  const center = forwards.find((p) => forwardRole(p) === "center");
  const wing = forwards.find((p) => forwardRole(p) !== "center");
  const blueDepth = GOAL_LINE_X - (BLUE_X + BLUE_LINE_W * 0.5) - 0.6;

  let wingAt: { x: number; z: number } | null = wing ? { x: wing.x, z: wing.z } : null;
  if (wing) {
    const roleSign = forwardRole(wing) === "left" ? left : -left;
    const widths = [FACEOFF_SPOT_Z - 1.08, FACEOFF_SPOT_Z - 0.15, FACEOFF_SPOT_Z + 0.95];
    const drops = [1.05, 1.45, 0.7];
    let placed = false;
    for (const drop of drops) {
      for (const width of widths) {
        const depth = Math.max(2.9, depthC - drop);
        if (depth > depthC - 0.4) continue;
        const tx = xFromOzDepth(attack, depth);
        const tz = Math.max(-boardsZ(), Math.min(boardsZ(), roleSign * width));
        if (tz * roleSign < 3.6) continue;
        const dist = Math.hypot(tx - holder.x, tz - holder.z);
        if (dist < 4.5 || dist > 18) continue;
        if (defenderGap(tx, tz, side) < SUPPORT_GAP) continue;
        if (!passClear(side, holder, tx, tz)) continue;
        if (shotStacked(tx, tz, holder, attack)) continue;
        plan.set(wing.id, { tx, tz });
        wingAt = { x: tx, z: tz };
        placed = true;
        break;
      }
      if (placed) break;
    }
  }

  if (!center || !wingAt) return;
  const backs = [6.25, 5.15, 7.35];
  const shades = [0.78, 0.2, 1.65];
  for (const back of backs) {
    for (const shade of shades) {
      const depth = Math.min(blueDepth, depthC + back);
      if (depth < depthC + 3.2) continue;
      if (depth < ozDepth(wingAt.x, attack) + 3.2) continue;
      const tx = xFromOzDepth(attack, depth);
      const tz = Math.max(-2.8, Math.min(2.8, strong * shade));
      if (!offWingLane(holder.x, holder.z, wingAt.x, wingAt.z, tx, tz)) continue;
      const toCarrier = Math.hypot(tx - holder.x, tz - holder.z);
      const toWing = Math.hypot(tx - wingAt.x, tz - wingAt.z);
      if (toCarrier < 4.5 || toCarrier > 18 || toWing < 4.5 || toWing > 18) continue;
      if (defenderGap(tx, tz, side) < SUPPORT_GAP) continue;
      if (!passClear(side, holder, tx, tz)) continue;
      if (!passClear(side, wingAt, tx, tz)) continue;
      if (shotStacked(tx, tz, holder, attack)) continue;
      if (shotStacked(tx, tz, wingAt, attack)) continue;
      plan.set(center.id, { tx, tz });
      return;
    }
  }
}


function deepestHomeForward(): Skater | null {
  const attack = attackDir("home");
  let best: Skater | null = null;
  let along = -Infinity;
  for (const p of world.skaters) {
    if (p.side !== "home" || p.kind !== "winger") continue;
    if (p.stun > 0.5 || p.tumble !== 0) continue;
    const a = p.x * attack;
    if (a > along) {
      along = a;
      best = p;
    }
  }
  return best;
}


/** Home has the puck and a forward is already on the attacking side of center. */
function homeRushThreat(): boolean {
  if (world.faceoff || world.stoppage || world.whistle) return false;
  const holder = world.puck.owner !== null ? world.skaters[world.puck.owner] : null;
  const homeHas = !!(holder && holder.side === "home" && holder.kind !== "goalie");
  if (!homeHas && !homePassInFlight()) return false;
  const deep = deepestHomeForward();
  if (!deep) return false;
  return deep.x * attackDir("home") > 0.4;
}


/** One away defender. A second skater may still pursue. Depth wins when he is the only one. */
export function depthDefenderId(): number {
  if (simLive.depthFrame === world.time) return simLive.depthId;
  simLive.depthFrame = world.time;
  simLive.depthId = -1;
  if (!homeRushThreat()) return -1;
  const defs: Skater[] = [];
  for (const p of world.skaters) {
    if (p.side !== "away" || p.kind !== "defense") continue;
    if (p.stun > 0.45 || p.struck > 0.5 || p.tumble !== 0) continue;
    defs.push(p);
  }
  if (!defs.length) return -1;
  const holder = world.puck.owner !== null ? world.skaters[world.puck.owner] : null;
  let primary = -1;
  if (holder && holder.id === world.userId && holder.side === "home" && holder.kind !== "goalie") {
    primary = userPressIds(holder).primary;
  }
  const spare = defs.find((d) => d.id !== primary);
  simLive.depthId = (spare ?? defs[0]!).id;
  return simLive.depthId;
}


/**
 * Other team has the puck and is bringing it toward this net.
 * Not a breakout still behind their own blue.
 * Frames 137–149 of replay-0-488: away LD carries into +x while home is inverted.
 */
export function oppIncoming(side: "home" | "away"): Skater | null {
  if (world.faceoff || world.stoppage || world.whistle) return null;
  const id = world.puck.owner;
  if (id === null) return null;
  const holder = world.skaters[id];
  if (!holder || holder.side === side || holder.kind === "goalie") return null;
  const own = defendDir(side);
  // Still behind their own blue: a breakout, not an entry.
  if (holder.x * own < -BLUE_X - 1.5) return null;
  if (holder.vx * own <= 0.4) return null;
  return holder;
}


/**
 * Meters toward our net from the carrier. Forwards take the high layer.
 * Both defensemen sit past the deepest forward, in front of the goal line.
 * The old home forward gaps (7.4 and 9.6) were deeper than the defense gaps (2.45 and 4.65).
 */
function defendStackAlong(
  side: "home" | "away",
  holder: Skater,
  kind: SkaterKind,
  index: number,
): number {
  const carrierA = holder.x * defendDir(side);
  const netCap = GOAL_LINE_X - 2.6;
  const forwardGaps = [1.35, 2.55, 3.85];
  const defenseGaps = [6.35, 8.05];
  const raw = (gaps: number[], i: number) => {
    const gap = gaps[Math.min(i, gaps.length - 1)] ?? gaps[0]!;
    return Math.min(netCap, carrierA + gap);
  };
  const defenseShallow = raw(defenseGaps, 0);
  if (kind === "defense") return raw(defenseGaps, index);
  return Math.min(raw(forwardGaps, index), defenseShallow - 1.4);
}


/** High forwards, deeper defensemen, while the opponent carries toward this net. */
export function defendStackSpot(s: Skater, holder: Skater): { tx: number; tz: number } {
  const mates = world.skaters
    .filter((p) => p.side === s.side && p.kind === s.kind)
    .sort((a, b) => a.id - b.id);
  const index = Math.max(
    0,
    mates.findIndex((p) => p.id === s.id),
  );
  const own = defendDir(s.side);
  if (s.kind === "winger" && forwardRole(s) === "bumper") {
    const sign = wingRoleSign(s) || bumperSideSign(attackDir(s.side), s);
    const carrierA = holder.x * own;
    const along = Math.min(GOAL_LINE_X - 2.6, carrierA + 8.6);
    const tz = Math.max(-8.6, Math.min(8.6, sign * FACEOFF_SPOT_Z * 0.5));
    return { tx: own * along, tz };
  }
  const tx = own * defendStackAlong(s.side, holder, s.kind, index);
  if (s.kind === "defense") {
    const lane = defenseLaneSign(s);
    const tz = clampDefensePost(s, holder.z * 0.22 + lane * 4.1);
    return { tx, tz };
  }
  const sign = wingRoleSign(s);
  const tz =
    sign === 0
      ? Math.max(-3.1, Math.min(3.1, holder.z * 0.3))
      : Math.max(-8.6, Math.min(8.6, sign * 6.1 + holder.z * 0.12));
  return { tx, tz };
}


/** Same ice depth as the deepest home forward, or hold if already deeper. Lateral stays off his skates. */
export function depthMatchSpot(s: Skater): { tx: number; tz: number } | null {
  const fwd = deepestHomeForward();
  if (!fwd) return null;
  const attack = attackDir("home");
  const mouth = attack * GOAL_LINE_X;
  const minDepth = 1.15;
  let tx = fwd.x;
  const fwdAlong = fwd.x * attack;
  if (s.x * attack > fwdAlong + 0.3) tx = s.x;
  if (attack > 0) tx = Math.min(tx, mouth - minDepth);
  else tx = Math.max(tx, mouth + minDepth);
  let tz = Math.max(-4.2, Math.min(4.2, fwd.z * 0.45));
  if (Math.abs(tz - fwd.z) < 2.2) {
    const dir = fwd.z >= 0 ? -1 : 1;
    tz = Math.max(-4.2, Math.min(4.2, fwd.z + dir * 2.4));
  }
  return { tx, tz };
}


let boardArc = 0;

let boardPrevX = 0;

let boardPrevZ = 0;

let boardPrevId = -1;

let boardCutUntil = -1;

let boardCutCool = -1;

let boardFrame = Number.NaN;


export function boardCutLive(s: Skater): boolean {
  return (
    s.id === simLive.boardCutId &&
    world.time < boardCutUntil &&
    !world.faceoff &&
    !world.stoppage &&
    !world.whistle
  );
}


function boardIntercept(holder: Skater): { tx: number; tz: number } {
  const spd = Math.hypot(holder.vx, holder.vz) || 1;
  const ux = holder.vx / spd;
  const uz = holder.vz / spd;
  let tx = holder.x + ux * 7.2;
  let tz = holder.z + uz * 7.2;
  if (Math.abs(holder.z) >= RINK_W / 2 - 3.6) tz -= Math.sign(holder.z) * 2.6;
  else tx -= Math.sign(holder.x || ux || 1) * 2.4;
  tx = Math.max(-RINK_L / 2 + 1.2, Math.min(RINK_L / 2 - 1.2, tx));
  tz = Math.max(-RINK_W / 2 + 1.3, Math.min(RINK_W / 2 - 1.3, tz));
  return { tx, tz };
}


function pickBoardCutter(holder: Skater): Skater | null {
  const ids = userPressIds(holder);
  const primary = ids.primary >= 0 ? world.skaters[ids.primary] : null;
  if (primary) {
    const dx = holder.x - primary.x;
    const dz = holder.z - primary.z;
    const d = Math.hypot(dx, dz);
    const spd = Math.hypot(holder.vx, holder.vz) || 1;
    const ahead = -((dx * holder.vx + dz * holder.vz) / spd);
    if (d < 3.2 && ahead > 0.4) return null;
  }
  const skip = depthDefenderId();
  let best: Skater | null = null;
  let bestScore = Infinity;
  for (const p of world.skaters) {
    if (p.side === holder.side || p.kind === "goalie") continue;
    if (p.stun > 0.45 || p.struck > 0.5 || p.tumble !== 0) continue;
    if (p.id === skip && p.kind === "defense") continue;
    const d = Math.hypot(p.x - holder.x, p.z - holder.z);
    const score = d + (p.kind === "defense" ? 4 : 0) + (p.id === ids.primary ? 6 : 0);
    if (score < bestScore) {
      bestScore = score;
      best = p;
    }
  }
  return best;
}


/** Long board run by the user. One CPU steps into the lane, then leaves it alone. */
export function updateBoardCircuit(): void {
  if (boardFrame === world.time) return;
  boardFrame = world.time;
  if (world.time >= boardCutUntil) simLive.boardCutId = -1;
  const holder = world.puck.owner !== null ? world.skaters[world.puck.owner] : null;
  const skating =
    !!holder &&
    holder.id === world.userId &&
    holder.side === "home" &&
    holder.kind !== "goalie" &&
    !world.faceoff &&
    !world.stoppage &&
    !world.whistle;
  if (!skating || !holder) {
    boardArc = 0;
    boardPrevId = -1;
    return;
  }
  const near = Math.abs(holder.z) >= RINK_W / 2 - 3.1 || Math.abs(holder.x) >= RINK_L / 2 - 3.4;
  const spd = Math.hypot(holder.vx, holder.vz);
  if (!near || spd < 4) {
    if (!near) boardArc = Math.max(0, boardArc - 6);
    boardPrevX = holder.x;
    boardPrevZ = holder.z;
    boardPrevId = holder.id;
    return;
  }
  if (boardPrevId !== holder.id) {
    boardArc = 0;
    boardPrevX = holder.x;
    boardPrevZ = holder.z;
    boardPrevId = holder.id;
    return;
  }
  const step = Math.hypot(holder.x - boardPrevX, holder.z - boardPrevZ);
  boardPrevX = holder.x;
  boardPrevZ = holder.z;
  if (step > 0.05 && step < 1.2) boardArc += step;
  if (boardArc < 38 || world.time < boardCutCool || simLive.boardCutId >= 0) return;
  const cut = pickBoardCutter(holder);
  if (!cut) {
    boardArc = 24;
    return;
  }
  const spot = boardIntercept(holder);
  simLive.boardCutId = cut.id;
  boardCutUntil = world.time + 0.95;
  boardCutCool = world.time + 7.5;
  simLive.boardCutX = spot.tx;
  simLive.boardCutZ = spot.tz;
  boardArc = 0;
}


/**
 * Half-wall breakout from replay-frame-1657.
 * Canonical ice: this team's defending end is +x, and +z is the left wall
 * (the skater's left while facing up ice). A carry on the right wall flips
 * only the partner and the away center. Wing sides do not flip.
 * The four teammates without the puck patrol the segment from the original
 * spot to the adjusted spot, including the points between. Away RW is the
 * primary forechecker and away LW the secondary: the lane is the side they
 * take, and they follow it in to the carrier. Away defensemen stay on their own left and
 * right and match the deepest home skater. The away center stays up ice of
 * the third-deepest home skater, no further than HALF_WALL_SEP.
 */
function halfWallCarrier(): Skater | null {
  if (world.faceoff || world.stoppage || world.whistle) return null;
  const id = world.puck.owner;
  if (id === null) return null;
  const holder = world.skaters[id];
  if (!holder || holder.kind !== "defense") return null;
  const own = defendDir(holder.side);
  if (holder.x * own < BLUE_X - 0.35) return null;
  const depth = GOAL_LINE_X - holder.x * own;
  if (depth < 0.8 || depth > goalieCircleTop() - 0.35) return null;
  if (Math.abs(holder.z) < FACEOFF_SPOT_Z - 0.45) return null;
  return holder;
}


function clampIceSpot(tx: number, tz: number): { tx: number; tz: number } {
  const xPad = RINK_L / 2 - 1.15;
  const zPad = RINK_W / 2 - 1.35;
  return {
    tx: Math.max(-xPad, Math.min(xPad, tx)),
    tz: Math.max(-zPad, Math.min(zPad, tz)),
  };
}


/** Up-ice gap the away center may keep in front of the third-deepest teammate. */
const HALF_WALL_SEP = 5.651270275108692;

/** How close a forechecker aims along his lane. The lane station is not a stop. */
const HALF_WALL_REACH = 0.45;


/** Original then adjusted, from replay-frame-1657. Defending end +x, left wall +z. */
const HALF_RANGE = {
  partner: {
    a: { x: 25.716591465763795, z: 6.4272120315913766 },
    b: { x: 19.754088738927226, z: -8.382408277293269 },
  },
  lw: {
    a: { x: -3.4978563845666635, z: 9.312509469358371 },
    b: { x: 0.45253845661317615, z: 11.51913246114101 },
  },
  c: {
    a: { x: 4.150569789074841, z: -0.009951409127712842 },
    b: { x: 15.389245187998362, z: 1.9511018340056967 },
  },
  rw: {
    a: { x: -3.4036987197925126, z: -9.303157560823202 },
    b: { x: 5.3401475470701145, z: -12.292418300126593 },
  },
};


/** Lane offset from the carrier. Negative x is toward center. Negative z is toward center off the left wall. */
const HALF_LANE = {
  right: { x: -2.231203141901407, z: -3.10726081195088 },
  left: { x: -0.201869346767506, z: -8.315912466609797 },
};


const HALF_D_LAT = { left: 7.127775424831, right: 5.7765240490572465 };

const HALF_C_Z = -0.7633902732897508;


export type WallPlan = Map<number, { tx: number; tz: number }>;


/** Skater's left while facing his attack. */
function skaterLeftSign(side: "home" | "away"): number {
  return wingLeftSign(attackDir(side));
}


/** +1 when the carrier is on his own left wall. */
function halfWallMirror(holder: Skater): 1 | -1 {
  return holder.z * skaterLeftSign(holder.side) >= 0 ? 1 : -1;
}


function halfIce(own: number, spot: { x: number; z: number }): { tx: number; tz: number } {
  return { tx: own * spot.x, tz: own * spot.z };
}


function halfMirror(
  own: number,
  mirror: number,
  spot: { x: number; z: number },
): { tx: number; tz: number } {
  return { tx: own * spot.x, tz: own * mirror * spot.z };
}


/**
 * Next station on the segment. Arriving at one end turns the player back,
 * so original, adjusted, and the points between are all used.
 */
function rangeAim(
  s: Skater,
  a: { tx: number; tz: number },
  b: { tx: number; tz: number },
): { tx: number; tz: number } {
  const da = Math.hypot(s.x - a.tx, s.z - a.tz);
  const db = Math.hypot(s.x - b.tx, s.z - b.tz);
  let dir = simLive.halfRangeDir.get(s.id);
  if (dir !== 1 && dir !== -1) dir = db >= da ? 1 : -1;
  let dest = dir > 0 ? b : a;
  if (Math.hypot(s.x - dest.tx, s.z - dest.tz) < 1.6) {
    dir = dir > 0 ? -1 : 1;
    dest = dir > 0 ? b : a;
  }
  simLive.halfRangeDir.set(s.id, dir);
  return clampIceSpot(dest.tx, dest.tz);
}


/** Larger means further from this team's goal line toward the other end. */
function halfWallDepth(x: number, own: number): number {
  return GOAL_LINE_X - x * own;
}


function halfWallRanked(holder: Skater, own: number): Skater[] {
  return world.skaters
    .filter((p) => p.side === holder.side && p.kind !== "goalie")
    .sort((a, b) => halfWallDepth(b.x, own) - halfWallDepth(a.x, own) || a.id - b.id);
}


/** Own left or right, at the deepest teammate's depth. */
function halfWallDefenseSpot(d: Skater, depthX: number): { tx: number; tz: number } {
  const mates = world.skaters
    .filter((p) => p.side === d.side && p.kind === "defense")
    .sort((a, b) => a.id - b.id);
  const i = Math.max(
    0,
    mates.findIndex((p) => p.id === d.id),
  );
  const left = skaterLeftSign(d.side);
  const sign = i % 2 === 0 ? left : -left;
  const lat = i % 2 === 0 ? HALF_D_LAT.left : HALF_D_LAT.right;
  return clampIceSpot(depthX, sign * lat);
}


/**
 * High-danger side of the carrier. The old lane station is only the
 * direction. The winger follows that line in instead of stopping on it.
 */
function halfWallForecheck(s: Skater, holder: Skater, own: number): { tx: number; tz: number } {
  const role = forwardRoleOf(forwardSlots(s.side), s);
  if (role === "bumper") {
    const sign = bumperSideSign(attackDir(s.side), s);
    return clampIceSpot(holder.x - own * 6.2, sign * FACEOFF_SPOT_Z * 0.5);
  }
  const off = role === "right" ? HALF_LANE.right : HALF_LANE.left;
  const wall = Math.sign(holder.z) || 1;
  const lx = own * off.x;
  const lz = wall * off.z;
  const len = Math.hypot(lx, lz) || 1;
  return clampIceSpot(
    holder.x + (lx / len) * HALF_WALL_REACH,
    holder.z + (lz / len) * HALF_WALL_REACH,
  );
}


/** Keep the center between the third skater and HALF_WALL_SEP further up ice. */
function halfWallCenterX(s: Skater, thirdX: number, own: number): number {
  const far = thirdX - own * HALF_WALL_SEP;
  const lo = Math.min(thirdX, far);
  const hi = Math.max(thirdX, far);
  if (s.x < lo) return lo;
  if (s.x > hi) return hi;
  return s.x;
}


function wallBreakoutPlan(): WallPlan | null {
  if (simLive.wallFrame === world.time) return simLive.wallPlan;
  simLive.wallFrame = world.time;
  simLive.wallPlan = null;
  const holder = halfWallCarrier();
  if (!holder) return null;
  const own = defendDir(holder.side);
  const mirror = halfWallMirror(holder);
  const spots = new Map<number, { tx: number; tz: number }>();
  const fore: "home" | "away" = holder.side === "home" ? "away" : "home";
  const wings = forwardSlots(holder.side);
  for (const w of wings) {
    if (w.id === holder.id || w.id === world.userId) continue;
    const role = forwardRoleOf(wings, w);
    if (role === "bumper") {
      spots.set(w.id, bumperHighSpot(attackDir(holder.side), w));
    } else {
      const seg =
        role === "center" ? HALF_RANGE.c : role === "left" ? HALF_RANGE.lw : HALF_RANGE.rw;
      spots.set(w.id, rangeAim(w, halfIce(own, seg.a), halfIce(own, seg.b)));
    }
  }
  for (const d of world.skaters) {
    if (
      d.side !== holder.side ||
      d.kind !== "defense" ||
      d.id === holder.id ||
      d.id === world.userId
    )
      continue;
    const seg = HALF_RANGE.partner;
    spots.set(d.id, rangeAim(d, halfMirror(own, mirror, seg.a), halfMirror(own, mirror, seg.b)));
  }
  const ranked = halfWallRanked(holder, own);
  const deepest = ranked[0];
  const third = ranked[Math.min(2, Math.max(0, ranked.length - 1))];
  for (const d of world.skaters) {
    if (d.side !== fore || d.kind !== "defense" || d.id === world.userId) continue;
    if (!deepest) continue;
    spots.set(d.id, halfWallDefenseSpot(d, deepest.x));
  }
  for (const w of forwardSlots(fore)) {
    if (w.id === world.userId) continue;
    const role = forwardRoleOf(forwardSlots(fore), w);
    if (role === "center") {
      if (!third) continue;
      spots.set(w.id, clampIceSpot(halfWallCenterX(w, third.x, own), own * mirror * HALF_C_Z));
    } else {
      spots.set(w.id, halfWallForecheck(w, holder, own));
    }
  }
  simLive.wallPlan = spots;
  return simLive.wallPlan;
}


export function wallBreakoutSpot(s: Skater): { tx: number; tz: number } | null {
  if (s.id === world.userId || s.kind === "goalie" || s.id === world.puck.owner) return null;
  return wallBreakoutPlan()?.get(s.id) ?? null;
}


/**
 * Low offensive-zone catch off a defenseman.
 * The captured receive is 1.71 m off the goal line and 10.23 m to one side.
 * A higher catch, a middle catch, or a pass from a forward keeps the old spots.
 */
function centerDefenseReceive(): Skater | null {
  if (world.faceoff || world.stoppage || world.whistle) return null;
  if (world.lastPasser === null) return null;
  if (world.puck.owner === null && world.time - world.lastPass > 2.2) return null;
  if (world.lastShoot >= world.lastPass) return null;
  if (world.goalieSaveT >= world.lastPass || world.lastHitTime >= world.lastPass) return null;
  const passer = world.skaters[world.lastPasser];
  if (!passer || passer.kind !== "defense") return null;
  let recv: Skater | undefined;
  if (world.puck.owner !== null) {
    recv = world.skaters[world.puck.owner];
    if (!recv || recv.id === passer.id) return null;
  } else {
    if (world.lastPassTo === null) return null;
    recv = world.skaters[world.lastPassTo];
  }
  if (!recv || recv.side !== passer.side || recv.kind !== "winger" || recv.id === passer.id)
    return null;
  const attack = attackDir(recv.side);
  if (recv.x * attack <= BLUE_X + BLUE_LINE_W * 0.5 - 0.05) return null;
  const depth = ozDepth(recv.x, attack);
  const dots = GOAL_LINE_X - FACEOFF_EZ_X;
  if (depth > dots - 0.35) return null;
  if (Math.abs(recv.z) < 4.2) return null;
  return recv;
}


/**
 * Who leaves the corner pile.
 * The roster center, when he is not the receiver, takes the high slot.
 * Otherwise the wing on the receiver's side does, and the far wing changes the angle.
 */
function centerReceiveActors(recv: Skater): { slot: Skater | null; wide: Skater | null } {
  const mates = forwardSlots(recv.side).filter((p) => p.id !== recv.id && p.id !== world.userId);
  const center = mates.find((p) => forwardRole(p) === "center");
  const wings = mates.filter((p) => p !== center);
  if (center) return { slot: center, wide: wings[0] ?? null };
  const strong = strongSideSign(recv.z);
  const left = leftWingSign(attackDir(recv.side));
  const sideOf = (w: Skater) => (forwardRole(w) === "left" ? left : -left);
  const slot = wings.find((w) => sideOf(w) === strong) ?? wings[0] ?? null;
  const wide = wings.find((w) => w !== slot) ?? null;
  return { slot, wide };
}


/**
 * Captured spots, mirrored by the receiver's side.
 * Slot: 7.031 m from the goal line, 1.135 m toward the receiver.
 * Far wing: 0.509 m inside the weak dot. Depth 4.968 m is the net angle
 * atan2(6.197, 4.968), about 0.90 rad, against the receiver's corner angle.
 * The far side is the one away from the goalie when that does not stack on the receiver.
 */
function centerReceiveSpots(recv: Skater): Map<number, { tx: number; tz: number }> | null {
  if (centerReceiveFrame === world.time) return centerReceivePlan;
  centerReceiveFrame = world.time;
  centerReceivePlan = null;
  const side = recv.side;
  const attack = attackDir(side);
  const strong = strongSideSign(recv.z);
  const weak = -strong || 1;
  const goalie = world.skaters.find((p) => p.kind === "goalie" && p.side !== side);
  let far = weak;
  if (goalie && Math.abs(goalie.z) > 0.3) {
    const away = -Math.sign(goalie.z) || weak;
    if (away !== strong) far = away;
  }
  const actors = centerReceiveActors(recv);
  if (!actors.slot && !actors.wide) return null;
  const boards = boardsZ();
  const carrierAngle = Math.atan2(recv.z, Math.max(0.35, ozDepth(recv.x, attack)));
  const open = (tx: number, tz: number, other: { tx: number; tz: number } | null) => {
    const depth = ozDepth(tx, attack);
    if (depth < 2.85 || depth > 16) return false;
    const dist = Math.hypot(tx - recv.x, tz - recv.z);
    if (dist < 4.6 || dist > 22) return false;
    if (defenderGap(tx, tz, side) < SUPPORT_GAP) return false;
    if (goalie && Math.hypot(tx - goalie.x, tz - goalie.z) < 3.3) return false;
    if (!passClear(side, recv, tx, tz)) return false;
    if (shotStacked(tx, tz, recv, attack)) return false;
    if (inCarrierCorner(tx, tz, recv, attack)) return false;
    const angle = Math.atan2(tz, Math.max(0.35, depth));
    if (Math.abs(angle - carrierAngle) < 0.45) return false;
    if (!other) return true;
    if (Math.hypot(tx - other.tx, tz - other.tz) < 5.6) return false;
    if (!passClear(side, { x: tx, z: tz }, other.tx, other.tz)) return false;
    if (lanesShare(tx, tz, other.tx, other.tz, attack)) return false;
    return true;
  };
  let slotSpot: { tx: number; tz: number } | null = null;
  if (actors.slot) {
    for (const depth of [7.031, 8.2, 6.2, 9.35]) {
      for (const shade of [1.135, 0.35, 2.35, -0.55]) {
        const tz = Math.max(-3.5, Math.min(3.5, strong * shade));
        const tx = xFromOzDepth(attack, depth);
        if (Math.abs(Math.atan2(tz, Math.max(0.35, depth))) > 0.55) continue;
        if (!open(tx, tz, null)) continue;
        slotSpot = { tx, tz };
        break;
      }
      if (slotSpot) break;
    }
  }
  let wideSpot: { tx: number; tz: number } | null = null;
  if (actors.wide) {
    const insideDot = FACEOFF_SPOT_Z - 6.197;
    for (const depth of [4.968, 6.05, 3.9, 7.4]) {
      for (const inside of [insideDot, 0.15, 1.15, -0.35]) {
        let az = Math.abs(FACEOFF_SPOT_Z - inside);
        if (goalie && goalie.z * far > 0.35) {
          az = Math.min(boards - 0.4, az + Math.min(1.5, goalie.z * far - 0.35));
        }
        const tz = Math.max(-boards, Math.min(boards, far * az));
        if (tz * far < 3.2) continue;
        const tx = xFromOzDepth(attack, depth);
        if (!open(tx, tz, slotSpot)) continue;
        wideSpot = { tx, tz };
        break;
      }
      if (wideSpot) break;
    }
  }
  const plan = new Map<number, { tx: number; tz: number }>();
  if (actors.slot && slotSpot) plan.set(actors.slot.id, slotSpot);
  if (actors.wide && wideSpot) plan.set(actors.wide.id, wideSpot);
  centerReceivePlan = plan.size ? plan : null;
  return centerReceivePlan;
}


export function centerReceiveSpot(id: number): { tx: number; tz: number } | null {
  const recv = centerDefenseReceive();
  if (!recv || recv.id === id) return null;
  const plan = centerReceiveSpots(recv);
  return plan?.get(id) ?? null;
}


/**
 * Deep breakout, from replay-frame-431 adjusted.
 * Canonical frame: this team's defending end is +x, and the left defenseman
 * has the puck on the glass side of his own goal line. Left is the skater's
 * left while facing up ice, so +z. The other defenseman is the right-boards outlet.
 * Home wingers hold the defensive blue (right wing -z, left wing +z), center between them.
 * Away defensemen sit between those forwards and 2-3 m toward center from the
 * deeper of the center and the wing on that side. Away wings are not held on
 * those captured spots: each one closes on the carrier from his own side of
 * the attacking net. Away center is not on a forecheck and shades to his left,
 * where more of the breakout is.
 * A right-defenseman carry flips every z. World x is defendDir times canonical
 * x. World z is defendDir times that flip times canonical z.
 */
const DEEP_BREAKOUT = {
  partner: { x: 22.036901275787166, z: -12.381784683959195 },
  rw: { x: 7.8485990072680965, z: -12.314751255639495 },
  c: { x: 9.14211388331765, z: 0.1846313355851286 },
  lw: { x: 7.011378586598442, z: 11.170530671737534 },
  awayLd: { x: 4.827588923879963, z: -6.643095191189337 },
  awayRd: { x: 4.558221994821825, z: 6.094372844933041 },
  awayLw: { x: 18.693022451568236, z: -2.2318506218621823 },
  awayC: { x: 23.405233582263286, z: -5.487482569177711 },
  awayRw: { x: 26.327803686366558, z: 6.312345488785609 },
};


export function deepBreakoutCarrier(): Skater | null {
  if (world.faceoff || world.stoppage || world.whistle) return null;
  const id = world.puck.owner;
  if (id === null) return null;
  const holder = world.skaters[id];
  if (!holder || holder.side !== "home" || holder.kind !== "defense") return null;
  const own = defendDir(holder.side);
  const pastGoal = (holder.x - own * GOAL_LINE_X) * own;
  if (pastGoal < 0.35) return null;
  return holder;
}


/** +1 keeps the left-defenseman frame. -1 flips z when the right defenseman has the puck. */
function deepBreakoutMirror(holder: Skater): 1 | -1 {
  return defenseHalfSign(holder) === defendDir(holder.side) ? 1 : -1;
}


function deepBreakoutWorld(
  spot: { x: number; z: number },
  own: number,
  mirror: number,
): { tx: number; tz: number } {
  return { tx: own * spot.x, tz: own * mirror * spot.z };
}


let deepFrame = Number.NaN;

let deepPlan: Map<number, { tx: number; tz: number }> | null = null;


function deepBreakoutPlan(): Map<number, { tx: number; tz: number }> | null {
  if (deepFrame === world.time) return deepPlan;
  deepFrame = world.time;
  deepPlan = null;
  const holder = deepBreakoutCarrier();
  if (!holder) return null;
  const own = defendDir(holder.side);
  const mirror = deepBreakoutMirror(holder);
  const spots = new Map<number, { tx: number; tz: number }>();
  const put = (id: number, spot: { x: number; z: number }) => {
    spots.set(id, deepBreakoutWorld(spot, own, mirror));
  };
  const partner = world.skaters
    .filter(
      (p) =>
        p.side === holder.side &&
        p.kind === "defense" &&
        p.id !== holder.id &&
        p.id !== world.userId,
    )
    .sort((a, b) => a.id - b.id)[0];
  if (partner) put(partner.id, DEEP_BREAKOUT.partner);
  const placeWings = (
    side: "home" | "away",
    low: { x: number; z: number },
    mid: { x: number; z: number },
    high: { x: number; z: number },
  ) => {
    const all = forwardSlots(side);
    for (const w of all) {
      if (w.id === world.userId || w.id === holder.id) continue;
      const role = forwardRoleOf(all, w);
      if (role === "center") put(w.id, mid);
      else if (role === "bumper") spots.set(w.id, bumperHighSpot(attackDir(side), w));
      else if (role === "left") put(w.id, low);
      else put(w.id, high);
    }
  };
  placeWings("home", DEEP_BREAKOUT.lw, DEEP_BREAKOUT.c, DEEP_BREAKOUT.rw);
  for (const d of world.skaters) {
    if (d.side === holder.side || d.kind !== "defense" || d.id === world.userId) continue;
    const codeLeft = defenseHalfSign(d) === leftWingSign(attackDir(d.side));
    put(d.id, codeLeft ? DEEP_BREAKOUT.awayLd : DEEP_BREAKOUT.awayRd);
  }
  const awayMates = forwardSlots("away");
  for (const w of awayMates) {
    if (w.id === world.userId) continue;
    if (forwardRoleOf(awayMates, w) === "center") put(w.id, DEEP_BREAKOUT.awayC);
    else spots.set(w.id, awayBreakoutPursue(w, holder));
  }
  deepPlan = spots;
  return deepPlan;
}


/**
 * Away wing closes on the carrier but stays on his own side of the attacking net.
 * Left is leftWingSign. The other wing never crosses onto that half.
 */
function awayBreakoutPursue(w: Skater, holder: Skater): { tx: number; tz: number } {
  const attack = attackDir(w.side);
  const left = wingLeftSign(attack);
  const role = forwardRoleOf(forwardSlots(w.side), w);
  if (role === "bumper") return bumperHighSpot(attack, w);
  const side = role === "left" ? left : -left;
  const boards = RINK_W / 2 - 0.7;
  const post = GOAL_W / 2 + 0.85;
  const along = holder.z * side;
  const lat = Math.max(post, Math.min(boards, along > 0 ? along : post));
  const tz = side * lat;
  const xPad = RINK_L / 2 - 0.7;
  const mouth = attack * GOAL_LINE_X;
  // Still on the other half: swing out to this side in front of the net, then close.
  const tx = w.z * side < 0.45 ? mouth - attack * 2.4 : Math.max(-xPad, Math.min(xPad, holder.x));
  return { tx, tz };
}


export function deepBreakoutSpot(s: Skater): { tx: number; tz: number } | null {
  if (s.id === world.userId || s.kind === "goalie" || s.id === world.puck.owner) return null;
  return deepBreakoutPlan()?.get(s.id) ?? null;
}


/**
 * Own-zone breakout once the puck is deeper than the end-zone faceoff dot.
 * From replay-frame-1348 adjusted. Canonical defending end is +x and team
 * left is +z. A half-wall carry and a net-behind carry keep their own shapes.
 *
 * The partner matches the puck's depth and holds his own boards, so he does
 * not crowd the carrier. Wings sit just on the defensive side of center, at
 * the boards. The center holds the near blue line, shaded off the puck and
 * still in the slot. Each away defenseman sits OWN_DOT_D_GAP further from
 * the home net than the deepest home skater on that side, on the faceoff dot.
 */
const OWN_DOT_BREAKOUT = {
  lw: { x: 1.6349839693193946, z: 11.880560261897203 },
  c: { x: 7.337056921345413, z: 1.782784275758318 },
  rw: { x: 2.5611692259318803, z: -12.16174687296374 },
};

/** Toward the away net, past the deepest home skater on that side. Frame 1348 gaps are 2.93 m and 3.07 m. */
const OWN_DOT_D_GAP = 3;


function ownDotCarrier(): Skater | null {
  if (world.faceoff || world.stoppage || world.whistle) return null;
  if (deepBreakoutCarrier() || halfWallCarrier()) return null;
  const id = world.puck.owner;
  if (id === null) return null;
  const holder = world.skaters[id];
  if (!holder || holder.side !== "home" || holder.kind !== "defense") return null;
  const own = defendDir(holder.side);
  if (holder.x * own <= BLUE_X - 0.35) return null;
  if (world.puck.x * own <= FACEOFF_EZ_X) return null;
  return holder;
}


/** Team left for the lower id, then the other half. World z sign. */
function ownDotSideSign(d: Skater): number {
  const mates = world.skaters
    .filter((p) => p.side === d.side && p.kind === "defense")
    .sort((a, b) => a.id - b.id);
  const i = Math.max(
    0,
    mates.findIndex((p) => p.id === d.id),
  );
  const left = wingLeftSign(attackDir(d.side));
  return i % 2 === 0 ? left : -left;
}


let ownDotFrame = Number.NaN;

let ownDotPlan: Map<number, { tx: number; tz: number }> | null = null;


function ownDotBreakoutPlan(): Map<number, { tx: number; tz: number }> | null {
  if (ownDotFrame === world.time) return ownDotPlan;
  ownDotFrame = world.time;
  ownDotPlan = null;
  const holder = ownDotCarrier();
  if (!holder) return null;
  const own = defendDir(holder.side);
  const spots = new Map<number, { tx: number; tz: number }>();
  const worldOf = (spot: { x: number; z: number }) => ({ tx: own * spot.x, tz: own * spot.z });
  for (const d of world.skaters) {
    if (
      d.side !== holder.side ||
      d.kind !== "defense" ||
      d.id === holder.id ||
      d.id === world.userId
    ) {
      continue;
    }
    spots.set(d.id, clampIceSpot(world.puck.x, ownDotSideSign(d) * boardsZ()));
  }
  const wings = forwardSlots(holder.side);
  const weak = -(Math.sign(world.puck.z) || Math.sign(holder.z) || 1);
  for (const w of wings) {
    if (w.id === world.userId || w.id === holder.id) continue;
    const role = forwardRoleOf(wings, w);
    if (role === "center") {
      const spot = worldOf(OWN_DOT_BREAKOUT.c);
      spots.set(w.id, { tx: spot.tx, tz: weak * Math.abs(OWN_DOT_BREAKOUT.c.z) });
    } else if (role === "bumper") {
      spots.set(w.id, bumperHighSpot(attackDir(holder.side), w));
    } else if (role === "left") spots.set(w.id, worldOf(OWN_DOT_BREAKOUT.lw));
    else spots.set(w.id, worldOf(OWN_DOT_BREAKOUT.rw));
  }
  const homeOwn = own;
  const homeSpots = [...spots.values()];
  for (const d of world.skaters) {
    if (d.side === holder.side || d.kind !== "defense" || d.id === world.userId) continue;
    const sign = ownDotSideSign(d);
    let bestX = Number.NaN;
    const consider = (x: number, z: number) => {
      if (z * sign <= 0.35) return;
      if (Number.isNaN(bestX) || x * homeOwn < bestX * homeOwn) bestX = x;
    };
    for (const p of world.skaters) {
      if (p.side !== holder.side || p.kind === "goalie") continue;
      consider(p.x, p.z);
    }
    for (const spot of homeSpots) consider(spot.tx, spot.tz);
    consider(holder.x, holder.z);
    if (Number.isNaN(bestX)) {
      const onLeft = sign * own > 0;
      const wing = onLeft ? OWN_DOT_BREAKOUT.lw : OWN_DOT_BREAKOUT.rw;
      bestX = own * wing.x;
    }
    spots.set(d.id, clampIceSpot(bestX - homeOwn * OWN_DOT_D_GAP, sign * FACEOFF_SPOT_Z));
  }
  ownDotPlan = spots;
  return ownDotPlan;
}


export function ownDotBreakoutSpot(s: Skater): { tx: number; tz: number } | null {
  if (s.id === world.userId || s.kind === "goalie" || s.id === world.puck.owner) return null;
  return ownDotBreakoutPlan()?.get(s.id) ?? null;
}


/**
 * Post-bounce ray of a loose side-board pass.
 * A hit still ahead uses reflectBoard. After the boards have already
 * reflected the puck, the live velocity is the ray.
 * Receive spots sit on that ray, and at least 1.5 m off the wall.
 */
const CAROM_RECEIVE_OFF = 2.2;


type CaromFlight = {
  ox: number;
  oz: number;
  vx: number;
  vz: number;
  nx: number;
  nz: number;
  delay: number;
};


let caromFlightFrame = Number.NaN;

let caromFlightCache: CaromFlight | null = null;

let caromOwnsFrame = Number.NaN;

let caromOwnsPass = false;


function passCaromWindow(): boolean {
  if (world.puck.owner !== null || world.faceoff || world.stoppage || world.whistle) return false;
  if (world.lastPasser === null) return false;
  if (world.time - world.lastPass > 2.2 || world.lastShoot >= world.lastPass) return false;
  if (world.goalieSaveT >= world.lastPass || world.lastHitTime >= world.lastPass) return false;
  return true;
}


function looseBoardCarom(): CaromFlight | null {
  if (caromFlightFrame === world.time) return caromFlightCache;
  caromFlightFrame = world.time;
  caromFlightCache = null;
  if (!passCaromWindow()) return null;
  const puck = world.puck;
  const spd = Math.hypot(puck.vx, puck.vz);
  if (spd < 3.5) return null;
  const passer = world.lastPasser !== null ? world.skaters[world.lastPasser] : undefined;
  if (!passer) return null;
  const hitStamp = simLive.passCaromHit;
  if (hitStamp && hitStamp.t >= world.lastPass && world.time - hitStamp.t < 2.2) {
    // Latest reflection. Live velocity is the post-bounce path, side or end.
    caromFlightCache = {
      ox: puck.x,
      oz: puck.z,
      vx: puck.vx,
      vz: puck.vz,
      nx: hitStamp.nx,
      nz: hitStamp.nz,
      delay: 0,
    };
    return caromFlightCache;
  }
  // A glide along the glass is not a bank until it actually reflects.
  if (simLive.boardRide) return null;
  const hit = rayBoard(puck.x, puck.z, puck.vx, puck.vz, 22);
  if (!hit || hit.dist < 0.45) return null;
  const sideWall = Math.abs(hit.nz) >= Math.abs(hit.nx);
  if (sideWall) {
    // Already on that wall's side. A pass crossing to the far boards is not this carom.
    if (hit.nz * puck.z < 1.5) return null;
  } else {
    const attack = attackDir(passer.side);
    if (puck.x * attack < GOAL_LINE_X - 10) return null;
  }
  const approach = puck.vx * hit.nx + puck.vz * hit.nz;
  if (approach < 1.8) return null;
  const refl = reflectBoard(puck.vx, puck.vz, hit.nx, hit.nz);
  if (refl.vx * hit.nx + refl.vz * hit.nz > -2) return null;
  if (!sideWall && refl.vx * attackDir(passer.side) > -1.5) return null;
  const knee = (hit.dist * puckDrag()) / spd;
  if (!(knee > 0 && knee < 0.92)) return null;
  const delay = -Math.log(1 - knee) / puckDrag();
  if (world.lastPassTo !== null) {
    const mate = world.skaters[world.lastPassTo];
    if (mate && mate.side === passer.side) {
      const toMate = Math.hypot(mate.x - puck.x, mate.z - puck.z);
      if (hit.dist > toMate - 0.45) return null;
    }
  }
  caromFlightCache = {
    ox: hit.x - hit.nx * 0.2,
    oz: hit.z - hit.nz * 0.2,
    vx: refl.vx,
    vz: refl.vz,
    nx: hit.nx,
    nz: hit.nz,
    delay,
  };
  return caromFlightCache;
}


function caromPerp(x: number, z: number, ray: CaromFlight): { along: number; perp: number } {
  const spd = Math.hypot(ray.vx, ray.vz) || 1;
  const ux = ray.vx / spd;
  const uz = ray.vz / spd;
  const dx = x - ray.ox;
  const dz = z - ray.oz;
  const along = dx * ux + dz * uz;
  const perp = Math.hypot(dx - ux * along, dz - uz * along);
  return { along, perp };
}


/** A straight up-the-wall point meet already owns this pass. A rim does not. */
function classicPointOwnsCarom(ray: CaromFlight): boolean {
  if (caromOwnsFrame === world.time) return caromOwnsPass;
  caromOwnsFrame = world.time;
  caromOwnsPass = false;
  const sideSign = Math.abs(ray.nz) > 0.45 ? Math.sign(ray.nz) : Math.sign(world.lastPassZ);
  if (sideSign === 0) return false;
  const side = (sideSign < 0 ? -1 : 1) as 1 | -1;
  for (const s of world.skaters) {
    if (s.kind !== "defense") continue;
    if (pointBoardReceive(s, side)) {
      caromOwnsPass = true;
      break;
    }
  }
  return caromOwnsPass;
}


function caromReceiverId(ray: CaromFlight): number {
  const passer = world.lastPasser !== null ? world.skaters[world.lastPasser] : undefined;
  if (!passer) return -1;
  const eligible = (s: Skater) =>
    s.side === passer.side &&
    s.id !== passer.id &&
    s.id !== world.userId &&
    s.kind !== "goalie" &&
    s.stun <= 0.45 &&
    s.tumble === 0;
  if (world.lastPassTo !== null) {
    const named = world.skaters[world.lastPassTo];
    if (named && eligible(named)) return named.id;
  }
  // Whoever can arrive on the post-bounce line. A defenseman glued to the
  // glass the puck is leaving loses to the one who can meet it.
  const release = Math.sign(world.lastPassZ) || Math.sign(ray.oz) || 0;
  let bestD = -1;
  let bestLate = Infinity;
  let laneLate = Infinity;
  let laneId = -1;
  let nearId = -1;
  let nearScore = Infinity;
  for (const s of world.skaters) {
    if (!eligible(s)) continue;
    const spot = caromPerp(s.x, s.z, ray);
    if (spot.along < -14 || spot.along > 40) continue;
    if (s.kind === "defense") {
      const late = caromSample(s, ray).late;
      if (late < bestLate) {
        bestLate = late;
        bestD = s.id;
      }
      if (release !== 0 && defenseLaneSign(s) === release && late < laneLate) {
        laneLate = late;
        laneId = s.id;
      }
    }
    const score = spot.perp * 2 + Math.max(0, -spot.along) * 0.2 + (s.kind === "defense" ? 0 : 4);
    if (score < nearScore) {
      nearScore = score;
      nearId = s.id;
    }
  }
  if (bestD >= 0 && bestLate < 1.15) return bestD;
  if (laneId >= 0 && laneLate < 1.8) return laneId;
  if (nearId >= 0 && nearScore < 16) return nearId;
  return -1;
}


function caromSample(s: Skater, ray: CaromFlight): { x: number; z: number; late: number } {
  const spd = Math.hypot(ray.vx, ray.vz);
  const ux = ray.vx / spd;
  const uz = ray.vz / spd;
  const drag = puckDrag();
  const skate = 9;
  let bestX = ray.ox;
  let bestZ = ray.oz;
  let bestLate = Infinity;
  for (let i = 0; i <= 30; i++) {
    const t = i * 0.08;
    const coast = (spd / drag) * (1 - Math.exp(-drag * t));
    const x = ray.ox + ux * coast;
    const z = ray.oz + uz * coast;
    const late = Math.hypot(x - s.x, z - s.z) / skate - (ray.delay + t);
    if (late < bestLate) {
      bestLate = late;
      bestX = x;
      bestZ = z;
    }
    if (late <= 0.02) break;
  }
  return { x: bestX, z: bestZ, late: bestLate };
}


function caromMeetPoint(s: Skater, ray: CaromFlight): { tx: number; tz: number } {
  const sampled = caromSample(s, ray);
  let bestX = sampled.x;
  let bestZ = sampled.z;
  const w = nearestBoards(bestX, bestZ);
  let tx = bestX;
  let tz = bestZ;
  if (w.dist < 1.5) {
    const push = CAROM_RECEIVE_OFF - w.dist;
    tx -= w.nx * push;
    tz -= w.nz * push;
  }
  const meet = clampPassMeet(tx, tz);
  const attack = attackDir(s.side);
  const laned = clampLane(meet.tx, meet.tz, attack);
  tx = laned.tx;
  tz = laned.tz;
  if (resolveCage(tx, tz, s.radius, true).hit) {
    const end = (Math.sign(tx) || 1) as 1 | -1;
    const clear = aimPastGoal(tx, tz, 0, 0, end, s.radius);
    tx = clear.tx;
    tz = clear.tz;
  }
  return clampPassMeet(tx, tz);
}


/**
 * D-to-D rim around the attacking end. The exit wall is the other side
 * from the release. A bank that stays on the release wall and comes back
 * out (same side, toward center) is not this.
 */
function rimOutletLive(): boolean {
  if (world.puck.owner !== null || world.faceoff || world.stoppage || world.whistle) return false;
  if (world.lastPasser === null || world.lastShoot >= world.lastPass) return false;
  if (world.goalieSaveT >= world.lastPass || world.lastHitTime >= world.lastPass) return false;
  const age = world.time - world.lastPass;
  if (age <= 2.2) return true;
  const passer = world.skaters[world.lastPasser];
  if (!passer) return false;
  const attack = attackDir(passer.side);
  const puck = world.puck;
  return age < 4.5 && puck.x * attack > BLUE_X - 0.4 && Math.abs(puck.z) > 8;
}


function dToDRimOutlet(): { sign: 1 | -1; attack: number } | null {
  if (!rimOutletLive()) return null;
  const passer = world.lastPasser !== null ? world.skaters[world.lastPasser] : undefined;
  if (!passer || passer.kind === "goalie") return null;
  const release = Math.sign(world.lastPassZ);
  if (release === 0 || Math.abs(world.lastPassZ) < 6) return null;
  const attack = attackDir(passer.side);
  const puck = world.puck;
  const along = puck.vx * attack;
  const onReleaseSide = Math.sign(puck.z || release) === release && Math.abs(puck.z) > 5;
  if (onReleaseSide && along < -3) return null;
  const toEnd = along > 3 && puck.x * attack > BLUE_X - 1;
  const onEnd = puck.x * attack > GOAL_LINE_X - 2.4;
  const crossed = Math.abs(puck.z) > 5 && Math.sign(puck.z) !== release;
  if (!toEnd && !onEnd && !crossed) return null;
  const exit = crossed ? (Math.sign(puck.z) < 0 ? -1 : 1) : release < 0 ? 1 : -1;
  return { sign: exit, attack };
}


/**
 * Exit-wall rim whose path comes off the glass through this defenseman.
 * Glass rides stay on the wall anchor. A sample already out of the zone,
 * on the other half, or too far from his x is ignored.
 */
function rimInsideExitMeet(
  s: Skater,
  outletSign: 1 | -1,
  attack: number,
): { tx: number; tz: number } | null {
  const samples = boardRailSamples();
  if (!samples) return null;
  const boards = RINK_W / 2;
  let best: { dx: number; t: number; x: number; z: number } | null = null;
  for (const p of samples) {
    if (p.t > 2) break;
    // Still the glass ride. rimOutletMeet's wall anchor plays that.
    if (boards - Math.abs(p.z) < 2.6) continue;
    if (Math.sign(p.z || outletSign) !== outletSign && Math.abs(p.z) > 1.5) continue;
    // Do not follow a sample that has left the attacking zone.
    if (p.x * attack < BLUE_X + 1.2) continue;
    const dx = Math.abs(p.x - s.x);
    if (dx > 8) continue;
    const late = railCoverTime(Math.hypot(p.x - s.x, p.z - s.z), false) - p.t;
    if (late > 0.4 && dx > 3.5) continue;
    if (!best || dx < best.dx - 0.35 || (dx <= best.dx + 0.35 && p.t < best.t)) {
      best = { dx, t: p.t, x: p.x, z: p.z };
    }
  }
  if (!best) return null;
  const laned = clampLane(best.x, best.z, attack);
  const cage = resolveCage(laned.tx, laned.tz, s.radius, true).hit
    ? aimPastGoal(laned.tx, laned.tz, 0, 0, (Math.sign(laned.tx) || 1) as 1 | -1, s.radius)
    : laned;
  return clampPassMeet(cage.tx, cage.tz);
}


/** Hold the other defenseman about 2 m off the exit wall until the rim reaches him. */
function rimOutletMeet(s: Skater): { tx: number; tz: number } | null {
  const outlet = dToDRimOutlet();
  if (!outlet) return null;
  if (s.kind !== "defense" || s.id === world.userId || s.id === world.lastPasser) return null;
  const passer = world.lastPasser !== null ? world.skaters[world.lastPasser] : undefined;
  if (!passer || passer.side !== s.side) return null;
  if (defenseLaneSign(s) !== outlet.sign) return null;
  const boards = RINK_W / 2;
  const puck = world.puck;
  const attack = outlet.attack;
  // The wrap already has an off-glass crossing he can reach. Step there now,
  // while the glass anchor would still be holding his x.
  const inside = rimInsideExitMeet(s, outlet.sign, attack);
  if (inside) return inside;
  const onExit = Math.sign(puck.z) === outlet.sign && Math.abs(puck.z) > 6;
  // The carom has come well inside the wall. Meet that line instead of the glass.
  if (onExit && boards - Math.abs(puck.z) > 3.2) return null;
  // 2.1 m off the glass while the rim is on the far side. Once it is on this
  // wall, step to about 1 m inside the puck, and never more than 3 m off the wall.
  let tz = outlet.sign * (boards - 2.1);
  if (onExit && Math.abs(puck.x - s.x) < 14) {
    const touch = puck.z - outlet.sign * 0.95;
    const far = outlet.sign * (boards - 3);
    tz = outlet.sign > 0 ? Math.max(far, touch) : Math.min(far, touch);
  }
  let tx = s.x;
  if (onExit) {
    // Meet the ride inside the zone. Do not stand past the blue and let it exit.
    const shelf = attack * (BLUE_X + 2.2);
    tx = puck.x;
    if (tx * attack < BLUE_X + 2.2) tx = shelf;
  }
  const laned = clampLane(tx, tz, attack);
  const cage = resolveCage(laned.tx, laned.tz, s.radius, true).hit
    ? aimPastGoal(laned.tx, laned.tz, 0, 0, (Math.sign(laned.tx) || 1) as 1 | -1, s.radius)
    : laned;
  return clampPassMeet(cage.tx, cage.tz);
}


/** The defenseman whose lane is the wall the pass left. */
function releaseLaneDefense(s: Skater): boolean {
  if (s.kind !== "defense" || s.id === world.userId || s.id === world.lastPasser) return false;
  const passer = world.lastPasser !== null ? world.skaters[world.lastPasser] : undefined;
  if (!passer || passer.side !== s.side) return false;
  const release = Math.sign(world.lastPassZ);
  if (release === 0 || Math.abs(world.lastPassZ) < 6) return false;
  return defenseLaneSign(s) === release;
}


/** Reflected path has left the release wall, toward center or the other side. */
function bankLeftReleaseWall(release: number): boolean {
  const puck = world.puck;
  if (Math.abs(puck.z) > 2.5 && Math.sign(puck.z) !== release) return true;
  if (!simLive.passCaromHit || simLive.passCaromHit.t < world.lastPass) return false;
  return puck.vz * release < -1.2;
}


/**
 * Before the carom, the release-side defenseman holds about 2 m off his wall.
 * After the puck has reflected off that wall, he meets the post-bounce line.
 */
function releaseSideBankMeet(s: Skater): { tx: number; tz: number } | null {
  if (!passCaromWindow() || !releaseLaneDefense(s)) return null;
  const release = Math.sign(world.lastPassZ) as 1 | -1;
  const attack = attackDir(s.side);
  const puck = world.puck;
  // A rim leaving his wall toward the other boards is not his catch. Chasing
  // that ray walks him across the ice. Hold ~2 m off his own wall instead.
  const crossed = Math.abs(puck.z) > 2.5 && Math.sign(puck.z) !== release;
  const onHisWall = !crossed && Math.sign(puck.z) === release && Math.abs(puck.z) > 10;
  const wrapping =
    crossed ||
    (!onHisWall &&
      puck.vz * release < -1.2 &&
      Math.abs(puck.vz) > Math.abs(puck.vx) * 0.8 &&
      puck.vx * attack > 2);
  if (!bankLeftReleaseWall(release) || wrapping || onHisWall) {
    // 1.5 m off the wall while the puck is elsewhere on his side. Close to
    // 1.35 m when it is near his X so the stick can reach a glass puck.
    const boards = RINK_W / 2;
    // A rim already on the glass is played at stick range. A bank that has
    // not settled on the wall keeps the 1.5 m hold so he can still step in
    // to the post-bounce line.
    const riding = Math.abs(puck.vz) < Math.abs(puck.vx) * 0.35 && Math.abs(puck.z) > 10;
    const inset = riding && Math.abs(puck.x - s.x) < 14 ? 1.15 : 1.5;
    const tz = release * (boards - inset);
    let tx = s.x;
    const onWall = !crossed && Math.sign(puck.z) === release && Math.abs(puck.z) > 8;
    if (onWall) {
      // A fast rim already on the glass and still coming to his x: hold that
      // x and close to the glass. A bank that is still leaving the wall keeps
      // tracking the puck. Chasing a 30 m/s ride pulls him into a pass he misses.
      const alongWall = Math.abs(puck.vz) < Math.abs(puck.vx) * 0.35 && Math.abs(puck.z) > 10;
      const closing = alongWall && (s.x - puck.x) * puck.vx > 0 && Math.abs(puck.x - s.x) > 2.5;
      tx = closing ? s.x : puck.x;
      if (tx * attack < BLUE_X + 2.2) tx = attack * (BLUE_X + 2.2);
      const cap = attack * (GOAL_LINE_X - 2.4);
      tx = attack > 0 ? Math.min(tx, cap) : Math.max(tx, cap);
    }
    const held = clampLane(tx, tz, attack);
    held.tz = tz;
    return clampPassMeet(held.tx, held.tz);
  }
  const ray = looseBoardCarom();
  if (ray && !classicPointOwnsCarom(ray)) return caromMeetPoint(s, ray);
  const boards = RINK_W / 2;
  const off = boards - Math.abs(world.puck.z);
  const tz = off < 1.5 ? Math.sign(world.puck.z || release) * (boards - 2) : world.puck.z;
  const spot = clampLane(world.puck.x, tz, attack);
  return clampPassMeet(spot.tx, spot.tz);
}


/**
 * Loose board pass. A ride or a bank flag is not enough by itself.
 * A rim is a post-release contact plus at least RIM_ALONG meters along the wall.
 * A bank is a post-release contact that actually turns the puck.
 * Sitting near the glass, or a touch while the carrier still has it, is not this.
 */
const RIM_ALONG = 3.5;

/** Against the wall. The old 2.2 m band is not near enough. */
const RIM_NEAR = 1;

/** Into-wall speed above this is still approaching the boards, not riding them. */
const RIM_INTO = 1;

const BANK_TURN = (18 * Math.PI) / 180;


export function clearBoardNear(): void {
  simLive.rimFor = Number.NaN;
  simLive.rimAt = -1;
  simLive.rimAlong = 0;
  simLive.rimBank = false;
  simLive.rimTouched = false;
  simLive.rimOffWall = false;
  simLive.rimX = 0;
  simLive.rimZ = 0;
}


/** The pass has been released and the puck is loose. Windup and possession do not count. */
function loosePassLive(): boolean {
  const puck = world.puck;
  if (puck.owner !== null || world.faceoff || world.stoppage || world.whistle) return false;
  if (world.lastPasser === null || world.lastShoot >= world.lastPass) return false;
  if (world.goalieSaveT >= world.lastPass || world.lastHitTime >= world.lastPass) return false;
  if (world.time + 1e-4 < world.lastPass) return false;
  return true;
}


function dirAngle(ax: number, az: number, bx: number, bz: number): number {
  const am = Math.hypot(ax, az) || 1;
  const bm = Math.hypot(bx, bz) || 1;
  const d = (ax * bx + az * bz) / (am * bm);
  return Math.acos(Math.max(-1, Math.min(1, d)));
}


/**
 * Distance to the rink outline, plus speed along and into the flat wall
 * the puck is actually beside. The corner arc's normal is not that wall.
 */
export function boardVelocity(puck: Puck): { dist: number; along: number; into: number } {
  const w = nearestBoards(puck.x, puck.z);
  const side = Math.abs(w.nz) >= Math.abs(w.nx);
  const nx = side ? 0 : Math.sign(w.nx) || (puck.x >= 0 ? 1 : -1);
  const nz = side ? Math.sign(w.nz) || (puck.z >= 0 ? 1 : -1) : 0;
  const into = puck.vx * nx + puck.vz * nz;
  const tx = puck.vx - into * nx;
  const tz = puck.vz - into * nz;
  return { dist: w.dist, along: Math.hypot(tx, tz), into };
}


export function ridingWall(slide: { dist: number; along: number; into: number }): boolean {
  if (slide.dist > RIM_NEAR) return false;
  if (slide.along < 3.5) return false;
  return Math.abs(slide.into) <= RIM_INTO;
}


function beginRimPass(): void {
  if (simLive.rimFor === world.lastPass) return;
  simLive.rimFor = world.lastPass;
  simLive.rimAlong = 0;
  simLive.rimOffWall = false;
  simLive.rimBank = false;
  simLive.rimTouched = false;
  simLive.rimX = world.puck.x;
  simLive.rimZ = world.puck.z;
  simLive.rimAt = -1;
}


/** A loose-pass board hit. Owned pucks and pre-pass frames must not call this. */
/** Pass-scoped. Stays set after the puck leaves the wall until the next launchPuck. */
export function noteBoardLeavePass(): void {
  if (simLive.boardLeavePass) return;
  const puck = world.puck;
  if (puck.owner !== null || world.lastPasser === null) return;
  if (world.lastShoot >= world.lastPass) return;
  const intent =
    simLive.boardPassIntent === "rim" || simLive.boardPassIntent === "bank" || simLive.boardPassIntent === "carom";
  if (intent || nearestBoards(puck.x, puck.z).dist <= RIM_NEAR) simLive.boardLeavePass = true;
}


export function noteLooseBoardHit(
  vx0: number,
  vz0: number,
  vx1: number,
  vz1: number,
  nx: number,
  nz: number,
  vnIn: number,
): void {
  if (!loosePassLive()) return;
  simLive.boardLeavePass = true;
  const vnOut = vx1 * nx + vz1 * nz;
  const turn = dirAngle(vx0, vz0, vx1, vz1);
  const bank = turn >= BANK_TURN || (vnIn > 1.5 && vnOut < -0.35);
  beginRimPass();
  simLive.rimTouched = true;
  if (bank) {
    simLive.rimBank = true;
    simLive.passCaromHit = { t: world.time, nx, nz };
  }
}


/** The ride has reached the glass. Distance still has to be earned after this. */
export function noteRimTouch(): void {
  if (!loosePassLive()) return;
  beginRimPass();
  simLive.rimTouched = true;
}


function noteRimRun(): boolean {
  const pass = world.lastPass;
  const puck = world.puck;
  const slide = boardVelocity(puck);
  const near = ridingWall(slide);
  if (simLive.rimFor !== pass) {
    simLive.rimFor = pass;
    simLive.rimAt = world.time;
    simLive.rimBank = false;
    simLive.rimTouched = false;
    simLive.rimX = puck.x;
    simLive.rimZ = puck.z;
    // Joining a pass that is already running the wall credits travel since release.
    // A pass first seen off the wall does not. Near the glass with no ride is not this.
    simLive.rimOffWall = !near;
    simLive.rimAlong = near ? slide.along * Math.max(0, world.time - pass) : 0;
    return simLive.rimAlong >= RIM_ALONG;
  }
  if (simLive.rimAt === world.time) return simLive.rimBank || simLive.rimAlong >= RIM_ALONG;
  const prev = simLive.rimAt;
  simLive.rimAt = world.time;
  if (simLive.rimBank || simLive.rimAlong >= RIM_ALONG) return true;
  if (!near) {
    simLive.rimOffWall = true;
    simLive.rimAlong = 0;
    simLive.rimX = puck.x;
    simLive.rimZ = puck.z;
    return false;
  }
  // Proximity alone never starts the meter. A post-release hit has to come first,
  // unless this pass was already on the wall when we first saw it.
  if (!simLive.rimTouched && simLive.rimOffWall) return false;
  const gap = prev < 0 ? 0 : Math.min(0.05, Math.max(0, world.time - prev));
  simLive.rimAlong += slide.along * gap;
  simLive.rimX = puck.x;
  simLive.rimZ = puck.z;
  return simLive.rimAlong >= RIM_ALONG;
}


export function boardPassLoose(): boolean {
  const puck = world.puck;
  if (puck.owner !== null || world.faceoff || world.stoppage || world.whistle) {
    clearBoardNear();
    return false;
  }
  if (world.lastPasser === null || world.lastShoot >= world.lastPass) {
    clearBoardNear();
    return false;
  }
  if (world.goalieSaveT >= world.lastPass || world.lastHitTime >= world.lastPass) {
    clearBoardNear();
    return false;
  }
  if (world.time - world.lastPass > 8) {
    clearBoardNear();
    return false;
  }
  if (Math.hypot(puck.vx, puck.vz) < 3.5 && !simLive.rimBank && simLive.rimAlong < RIM_ALONG) return false;
  return noteRimRun();
}


export type RailPt = { t: number; x: number; z: number; nx: number; nz: number };


/**
 * Where this loose board pass will be. A rim follows the glass. A bank uses
 * the stored outgoing velocity, otherwise reflectBoard at the next hit.
 * Samples are every tenth of a second out to four seconds.
 */
/** Geometry only. Does not touch the rim meter. */
export function simulateBoardRail(): RailPt[] {
  const puck = world.puck;
  const pts: RailPt[] = [];
  let x = puck.x;
  let z = puck.z;
  let vx = puck.vx;
  let vz = puck.vz;
  let glide = simLive.boardRide?.phase === "glide";
  let speed = glide && simLive.boardRide ? simLive.boardRide.speed : Math.hypot(vx, vz);
  let dir: 1 | -1 = simLive.boardRide?.dir ?? 1;
  let bankLeft = simLive.boardBank;
  const dt = 0.05;
  for (let t = 0; t <= 4; t += dt) {
    const w = nearestBoards(x, z);
    if (pts.length === 0 || t - pts[pts.length - 1].t >= 0.099) {
      pts.push({ t, x, z, nx: w.nx, nz: w.nz });
    }
    if (glide) {
      if (speed < 2.5) break;
      const tang = rideTangent(w.nx, w.nz, vx, vz, dir);
      const m = Math.hypot(tang.tx, tang.tz) || 1;
      x += (tang.tx / m) * speed * dt;
      z += (tang.tz / m) * speed * dt;
      vx = (tang.tx / m) * speed;
      vz = (tang.tz / m) * speed;
      const seat = seatOnRide(x, z, vx, vz, dir);
      x = seat.x;
      z = seat.z;
      continue;
    }
    if (bankLeft) {
      const dx = bankLeft.hx - x;
      const dz = bankLeft.hz - z;
      const dist = Math.hypot(dx, dz);
      const spd = Math.hypot(vx, vz);
      if (dist < spd * dt + 0.45 || dist < 0.8) {
        x = bankLeft.hx;
        z = bankLeft.hz;
        vx = bankLeft.vx;
        vz = bankLeft.vz;
        bankLeft = null;
      }
    }
    const damp = Math.exp(-puckDrag() * dt);
    x += vx * dt;
    z += vz * dt;
    vx *= damp;
    vz *= damp;
    const spd = Math.hypot(vx, vz);
    if (spd < 2.5) break;
    if (simLive.boardRide?.phase === "seek" && !glide) {
      const hit = nearestBoards(x, z);
      if (hit.dist < 0.28 || resolveRink(x, z, 0.02).hit) {
        glide = true;
        dir = simLive.boardRide.dir;
        speed = simLive.boardRide.speed;
        const seat = seatOnRide(x, z, vx, vz, dir);
        x = seat.x;
        z = seat.z;
        vx = seat.tx * speed;
        vz = seat.tz * speed;
      }
      continue;
    }
    if (resolveRink(x, z, 0.09).hit) {
      const hit = nearestBoards(x, z);
      const vn = vx * hit.nx + vz * hit.nz;
      if (vn > 0.75) {
        const b = reflectBoard(vx, vz, hit.nx, hit.nz);
        vx = b.vx;
        vz = b.vz;
      } else if (vn > 0) {
        vx -= vn * hit.nx;
        vz -= vn * hit.nz;
      }
      x = hit.x - hit.nx * 0.2;
      z = hit.z - hit.nz * 0.2;
    }
  }
  return pts;
}


export function boardRailSamples(): RailPt[] | null {
  if (simLive.railFrame === world.time) return simLive.railCache;
  simLive.railFrame = world.time;
  simLive.railCache = null;
  if (!boardPassLoose()) return null;
  const pts = simulateBoardRail();
  simLive.railCache = pts.length > 0 ? pts : null;
  return simLive.railCache;
}


/** A point a third of a second ahead on the board path, for chase selection. */
function boardRailLook(): { x: number; z: number } | null {
  const samples = boardRailSamples();
  if (!samples || samples.length === 0) return null;
  const ahead = samples.find((p) => p.t >= 0.35) ?? samples[samples.length - 1];
  return { x: ahead.x, z: ahead.z };
}


/** Seconds to cover `dist` from a standstill, then at skate cap. */
export function railCoverTime(dist: number, goalie: boolean): number {
  const a = goalie ? 5.5 : 7.2;
  const cap = goalie ? 6.4 : 9.2;
  const tCap = cap / a;
  const dCap = 0.5 * a * tCap * tCap;
  if (dist <= dCap) return Math.sqrt((2 * Math.max(0, dist)) / a);
  return tCap + (dist - dCap) / cap;
}


function railArrivalLate(s: Skater, samples: RailPt[]): number | null {
  const goalie = s.kind === "goalie";
  let best: number | null = null;
  for (const p of samples) {
    const late = railCoverTime(Math.hypot(p.x - s.x, p.z - s.z), goalie) - p.t;
    if (late <= 0.3 && (best === null || late < best)) best = late;
  }
  return best;
}


/**
 * Stand at stick range off the glass. The shaft is 1.24 m and the rim
 * rides about 0.16 m off the boards, so 1.15 m is the catch. A post-bounce
 * line already 1.5 m or more inside is met on that line.
 */
export function railCatchPoint(p: RailPt): { tx: number; tz: number } {
  const w = nearestBoards(p.x, p.z);
  const inset = w.dist < 1.5 ? 1.15 : w.dist;
  return { tx: w.x - w.nx * inset, tz: w.z - w.nz * inset };
}


export function finishRailSpot(s: Skater, tx: number, tz: number): { tx: number; tz: number } {
  const attack = attackDir(s.side);
  const end = chaseEndAt(tx, tz);
  let spot = clampLane(tx, tz, attack, end);
  const boards = RINK_W / 2;
  // clampLane's 1.6 m pad would push a 1.5 m catch back off the stick.
  // Restore that inset, then clampPassMeet keeps him on the ice.
  if (Math.abs(tz) >= boards - 3 && Math.abs(tz) <= boards - 1.05) spot = { tx: spot.tx, tz };
  if (resolveCage(spot.tx, spot.tz, s.radius, true).hit) {
    const clear = aimPastGoal(
      spot.tx,
      spot.tz,
      0,
      0,
      (Math.sign(spot.tx) || 1) as 1 | -1,
      s.radius,
    );
    spot = clear;
  }
  return clampPassMeet(spot.tx, spot.tz);
}


let ozBoardPassKey = "";

let ozBoardPassLatched = false;


export function clearOzBoardPass(): void {
  ozBoardPassKey = "";
  ozBoardPassLatched = false;
}


/**
 * Ice in an end that is still on the center side of that goal line.
 * Behind the net is a retrieve, not this.
 */
function boardPassFrontOfNet(): boolean {
  const end = zoneAtX(world.puck.x);
  if (end === 0) return false;
  return (end * GOAL_LINE_X - world.puck.x) * end > 0.2;
}


/**
 * Board pass the goalie must leave alone while it stays in front of a net.
 * That is a pass released in the passer's attacking zone and still there,
 * or any board pass that has ridden the ice in front of a goal line.
 * The latch stays for that pass. A wrap behind the home goalie's own net
 * is not this refusal: homeGoalieBehindNetSpot bypasses it when he is first.
 * A puck in neutral ice, or already behind the goal line without that ride, is not this.
 */
export function boardPassRemainsInAttackingZone(): boolean {
  if (!boardPassLoose()) {
    clearOzBoardPass();
    return false;
  }
  const key = `${world.lastPass}:${world.lastPasser}:${world.lastPassX}`;
  if (key !== ozBoardPassKey) {
    ozBoardPassKey = key;
    ozBoardPassLatched = false;
  }
  const passer = world.lastPasser !== null ? world.skaters[world.lastPasser] : undefined;
  if (passer) {
    const end = attackSign(passer.side);
    if (zoneAtX(world.lastPassX) === end && zoneAtX(world.puck.x) === end)
      ozBoardPassLatched = true;
  }
  if (boardPassFrontOfNet()) ozBoardPassLatched = true;
  return ozBoardPassLatched;
}


/** Same late / near-x test boardRailMeet uses before it sends someone to the glass. */
export function railSamplePlayable(s: Skater, p: RailPt, catchPt: { tx: number; tz: number }): boolean {
  const goalie = s.kind === "goalie";
  if (goalie && !goalieRailZone(s, catchPt.tx, catchPt.tz)) return false;
  const dist = Math.hypot(catchPt.tx - s.x, catchPt.tz - s.z);
  const late = railCoverTime(dist, goalie) - p.t;
  const dx = Math.abs(p.x - s.x);
  const nearX = dx <= 6 && railCoverTime(Math.abs(catchPt.tz - s.z), goalie) <= p.t + 0.35;
  return late <= 0.3 || nearX;
}


/** Earliest rail time this skater can play. Null when the chase would not send him. */
export function earliestRailMeetT(s: Skater, samples: RailPt[]): number | null {
  const maxT = s.kind === "goalie" ? 1.6 : 4;
  let best: number | null = null;
  for (const p of samples) {
    if (p.t > maxT) break;
    const catchPt = railCatchPoint(p);
    if (!railSamplePlayable(s, p, catchPt)) continue;
    if (best === null || p.t < best) best = p.t;
  }
  return best;
}


export function canReachBoardRail(s: Skater): boolean {
  if (s.kind === "goalie" || s.id === world.puck.owner) return false;
  if (s.smashKind > 0 || s.dive > 0.2) return false;
  if (s.stun > 0.45 || s.struck > 0.5 || s.tumble !== 0) return false;
  if (world.lastPasser === s.id && world.time - world.lastPass < 0.55) return false;
  return true;
}


/**
 * The puck has left this skater. No upcoming rail sample is still theirs,
 * and a point meet does not name them either.
 */
export function railPuckGonePast(s: Skater, samples: RailPt[]): boolean {
  if (earliestRailMeetT(s, samples) !== null) return false;
  const sideSign = Math.sign(world.puck.z || world.lastPassZ);
  if (sideSign !== 0 && s.kind === "defense") {
    const side = (sideSign < 0 ? -1 : 1) as 1 | -1;
    if (pointBoardReceive(s, side)) return false;
  }
  return true;
}


/** Earliest glass catch this skater can still play. Null once the puck is past them. */
export function railInterceptSpot(s: Skater): { tx: number; tz: number } | null {
  const samples = boardRailSamples();
  if (!samples) return null;
  let best: { t: number; tx: number; tz: number } | null = null;
  for (const p of samples) {
    if (p.t > 4) break;
    const catchPt = railCatchPoint(p);
    if (!railSamplePlayable(s, p, catchPt)) continue;
    if (!best || p.t < best.t) best = { t: p.t, tx: catchPt.tx, tz: catchPt.tz };
  }
  if (!best) return null;
  return finishRailSpot(s, best.tx, best.tz);
}


let railChaserFrame = Number.NaN;

let railChaserId = -1;


/**
 * One skater for this board pass, on either team.
 * The named receiver wins when they can still take it. Otherwise the
 * single skater who meets the rail soonest. Anyone the puck has gone past
 * is left on their normal spot.
 */
export function selectedRailChaser(): number {
  if (railChaserFrame === world.time) return railChaserId;
  railChaserFrame = world.time;
  railChaserId = -1;
  if (!boardPassLoose()) return -1;
  const samples = boardRailSamples();
  if (!samples) return -1;

  const ray = looseBoardCarom();
  if (ray && !classicPointOwnsCarom(ray)) {
    const id = caromReceiverId(ray);
    const named = id >= 0 ? world.skaters[id] : undefined;
    const namedT = named ? earliestRailMeetT(named, samples) : null;
    // A loose nearest-on-the-ray guess is not a clear receiver. A named
    // target, or someone who can still meet the rail promptly, is.
    if (
      named &&
      !railPuckGonePast(named, samples) &&
      (world.lastPassTo === named.id || (namedT !== null && namedT < 1.2))
    ) {
      railChaserId = named.id;
      return railChaserId;
    }
  }
  if (world.lastPassTo !== null) {
    const named = world.skaters[world.lastPassTo];
    if (
      named &&
      named.kind !== "goalie" &&
      named.id !== world.userId &&
      !railPuckGonePast(named, samples)
    ) {
      railChaserId = named.id;
      return railChaserId;
    }
  }
  const sideSign = Math.sign(world.puck.z || world.lastPassZ);
  if (sideSign !== 0) {
    const side = (sideSign < 0 ? -1 : 1) as 1 | -1;
    for (const s of world.skaters) {
      if (s.kind !== "defense" || s.id === world.userId) continue;
      if (pointBoardReceive(s, side) && !railPuckGonePast(s, samples)) {
        railChaserId = s.id;
        return railChaserId;
      }
    }
  }

  let best: Skater | null = null;
  let bestT = Infinity;
  let bestD = Infinity;
  for (const s of world.skaters) {
    if (!canReachBoardRail(s) || railPuckGonePast(s, samples)) continue;
    const t = earliestRailMeetT(s, samples);
    if (t === null) continue;
    const d = Math.hypot(s.x - world.puck.x, s.z - world.puck.z);
    const sooner = t < bestT - 0.05;
    const tied =
      Math.abs(t - bestT) <= 0.05 &&
      (d < bestD - 0.05 || (Math.abs(d - bestD) <= 0.05 && (!best || s.id < best.id)));
    if (sooner || tied) {
      best = s;
      bestT = t;
      bestD = d;
    }
  }
  railChaserId = best ? best.id : -1;
  return railChaserId;
}


/**
 * Same-side teammates who may skate this board pass.
 * The named receiver is included when the puck has not gone past him.
 * So is any other teammate with a playable rail meet. This does not pick a winner.
 * selectedRailChaser remains the single priority id.
 */
function sameSideRailMate(s: Skater): boolean {
  if (s.kind === "goalie" || s.id === world.userId) return false;
  if (!canReachBoardRail(s) || !boardPassLoose()) return false;
  const passer = world.lastPasser !== null ? world.skaters[world.lastPasser] : undefined;
  if (!passer || passer.side !== s.side || passer.id === s.id) return false;
  const samples = boardRailSamples();
  if (!samples || railPuckGonePast(s, samples)) return false;
  if (world.lastPassTo === s.id) return true;
  return earliestRailMeetT(s, samples) !== null;
}


/**
 * The board path where it crosses this skater's x, if he can get there
 * from a standstill. On the glass the catch is 1.15 m off the boards.
 * A post-bounce line already inside is met on that line.
 */
export function boardRailMeet(s: Skater): { tx: number; tz: number } | null {
  if (s.id === world.userId || s.id === world.puck.owner) return null;
  if (s.kind === "goalie") {
    if (s.stun > 0.2 || s.tumble !== 0 || s.struck > 0.3 || s.dive > 0.2) return null;
    const behindNet = homeGoalieBehindNetSpot(s);
    if (behindNet) return behindNet;
    if (!goalieMayChaseBoard(s)) return null;
  } else if (!cpuCanChase(s)) return null;
  if (world.lastPasser === s.id && world.time - world.lastPass < 0.55) return null;
  const sideSign = Math.sign(world.puck.z || world.lastPassZ);
  if (s.kind === "defense" && sideSign !== 0) {
    const side = (sideSign < 0 ? -1 : 1) as 1 | -1;
    if (pointBoardReceive(s, side)) return null;
  }
  const samples = boardRailSamples();
  if (!samples) return null;
  const goalie = s.kind === "goalie";
  const maxT = goalie ? 1.6 : 4;
  // Meet the pass where it crosses his x. Skating back toward the puck
  // shortens the time he has to close on the glass.
  let best: { t: number; tx: number; tz: number; dx: number } | null = null;
  for (const p of samples) {
    if (p.t > maxT) break;
    const catchPt = railCatchPoint(p);
    if (!railSamplePlayable(s, p, catchPt)) continue;
    const dx = Math.abs(p.x - s.x);
    if (!best || dx < best.dx - 0.35 || (dx <= best.dx + 0.35 && p.t < best.t)) {
      best = { t: p.t, tx: catchPt.tx, tz: catchPt.tz, dx };
    }
  }
  if (!best) return null;
  return finishRailSpot(s, best.tx, best.tz);
}


/**
 * A board puck has reached this defenseman's X on his wing.
 * Close to 1.35 m off that wall so the stick can play it.
 */
function boardPuckAtMyX(s: Skater): { tx: number; tz: number } | null {
  if (s.kind !== "defense" || s.id === world.userId || s.id === world.puck.owner) return null;
  const puck = world.puck;
  if (puck.owner !== null) return null;
  const boards = RINK_W / 2;
  if (boards - Math.abs(puck.z) > 2.2) return null;
  const side = (Math.sign(puck.z) < 0 ? -1 : 1) as 1 | -1;
  if (defenseLaneSign(s) !== side) return null;
  if (Math.abs(puck.x - s.x) > 4.2) return null;
  const attack = attackDir(s.side);
  let tx = puck.x;
  if (tx * attack < BLUE_X + 1.6) tx = attack * (BLUE_X + 1.6);
  const tz = side * (boards - 1.35);
  const held = clampLane(tx, tz, attack);
  held.tz = tz;
  if (resolveCage(held.tx, held.tz, s.radius, true).hit) {
    const clear = aimPastGoal(
      held.tx,
      held.tz,
      0,
      0,
      (Math.sign(held.tx) || 1) as 1 | -1,
      s.radius,
    );
    return clampPassMeet(clear.tx, clear.tz);
  }
  return clampPassMeet(held.tx, held.tz);
}


/**
 * Board-rail spot for the priority chaser and for every same-side teammate
 * who can still meet the rail. A skater the puck has gone past still gets
 * null, and the normal spot stands.
 * The priority id remains selectedRailChaser: named lastPassTo, then the
 * carom receiver, then the soonest meet.
 */
export function caromBoardReceive(s: Skater): { tx: number; tz: number } | null {
  if (s.kind === "goalie" || s.id === world.userId) return null;
  // An ice pass near the glass is not a receive. Rim distance or a real bank first.
  if (!boardPassLoose()) return null;
  if (s.id !== selectedRailChaser() && !sameSideRailMate(s)) return null;
  const along = boardPuckAtMyX(s);
  if (along) return along;
  const rim = rimOutletMeet(s);
  if (rim) return rim;
  const side = releaseSideBankMeet(s);
  if (side) return side;
  const sideSign = Math.sign(world.puck.z || world.lastPassZ);
  if (boardPassLoose() && sideSign !== 0 && s.kind === "defense") {
    const point = pointBoardReceive(s, (sideSign < 0 ? -1 : 1) as 1 | -1);
    if (point) return point;
  }
  const ray = looseBoardCarom();
  if (ray && !classicPointOwnsCarom(ray) && s.id === caromReceiverId(ray)) {
    return caromMeetPoint(s, ray);
  }
  if (!boardPassLoose()) return null;
  return railInterceptSpot(s);
}


function railPastGoal(x: number): number {
  const end = (x >= 0 ? 1 : -1) as 1 | -1;
  return (x - end * GOAL_LINE_X) * end;
}


/** Wide ice where the end boards turn into the side boards. */
function railIsCorner(p: RailPt): boolean {
  if (Math.abs(p.nx) > 0.3 && Math.abs(p.nz) > 0.3) return true;
  const past = railPastGoal(p.x);
  return Math.abs(p.z) > 6.5 && past > -2.2 && past < 3.4 && Math.abs(p.x) > GOAL_LINE_X - 2.4;
}


/**
 * First board meet for the home left wing. He does not have to be the
 * global rail chaser. Behind the end line wins when he arrives before the
 * puck. Otherwise the corner (late <= 0.3), otherwise the side boards at
 * his x. No reachable meet leaves the support spot alone.
 */
export function homeLwBoardMeet(s: Skater): { tx: number; tz: number } | null {
  if (s.side !== "home" || s.kind !== "winger" || s.id === world.userId) return null;
  if (forwardRole(s) !== "left" || !cpuCanChase(s) || !boardPassLoose()) return null;
  const samples = boardRailSamples();
  if (!samples) return null;
  let endMeet: { t: number; tx: number; tz: number } | null = null;
  let cornerMeet: { t: number; tx: number; tz: number } | null = null;
  let sideMeet: { t: number; dx: number; tx: number; tz: number } | null = null;
  for (const p of samples) {
    if (p.t > 4) break;
    const catchPt = railCatchPoint(p);
    const late = railCoverTime(Math.hypot(catchPt.tx - s.x, catchPt.tz - s.z), false) - p.t;
    const past = railPastGoal(p.x);
    const corner = railIsCorner(p);
    if (past > 0.12 && late <= 0 && (!endMeet || p.t < endMeet.t)) {
      endMeet = { t: p.t, tx: catchPt.tx, tz: catchPt.tz };
    }
    if (corner && late <= 0.3 && (!cornerMeet || p.t < cornerMeet.t)) {
      cornerMeet = { t: p.t, tx: catchPt.tx, tz: catchPt.tz };
    }
    if (past <= 0.12 && !corner && Math.abs(p.z) > RINK_W / 2 - 4.2) {
      const dx = Math.abs(p.x - s.x);
      if (dx <= 3.2 && late <= 0.3) {
        const closer = !sideMeet || dx < sideMeet.dx - 0.15;
        const tied = !!sideMeet && Math.abs(dx - sideMeet.dx) <= 0.15 && p.t < sideMeet.t;
        if (closer || tied) sideMeet = { t: p.t, dx, tx: catchPt.tx, tz: catchPt.tz };
      }
    }
  }
  const pick = endMeet ?? cornerMeet ?? (sideMeet ? { tx: sideMeet.tx, tz: sideMeet.tz } : null);
  if (!pick) return null;
  return finishRailSpot(s, pick.tx, pick.tz);
}


function homeLeftDefense(s: Skater): boolean {
  if (s.side !== "home" || s.kind !== "defense" || s.id === world.userId) return false;
  let best: Skater | null = null;
  for (const p of world.skaters) {
    if (p.side !== "home" || p.kind !== "defense") continue;
    if (!best || p.id < best.id) best = p;
  }
  return best?.id === s.id;
}


/**
 * Home left defenseman already on his wall. A rim inside 14 m of his x
 * and within about 2 m of the catch line is played now. The aim is up the
 * glass toward the puck so the skate yaw turns before the puck arrives.
 * Other skaters stay on the single-chaser rule.
 */
export function homeLdGlassMeet(s: Skater): { tx: number; tz: number } | null {
  if (!homeLeftDefense(s) || !cpuCanChase(s) || !boardPassLoose()) return null;
  const puck = world.puck;
  const side = defenseLaneSign(s);
  if (side === 0 || Math.sign(puck.z) !== side) return null;
  const boards = RINK_W / 2;
  if (boards - Math.abs(puck.z) > 2.4) return null;
  const gapX = s.x - puck.x;
  if (gapX * puck.vx <= 0) return null;
  const distX = Math.abs(gapX);
  if (distX > 14 || distX < 0.35) return null;
  const catchZ = side * (boards - 1.15);
  if (Math.abs(s.z - catchZ) > 2.15) return null;
  const toward = Math.sign(puck.x - s.x) || 1;
  const lead = Math.min(1.6, distX * 0.35);
  let tx = s.x + toward * lead;
  if ((tx - puck.x) * toward > 0) tx = puck.x;
  return finishRailSpot(s, tx, catchZ);
}


const TEAMMATE_AVOID_RANGE = 3.4;

const TEAMMATE_AVOID_MAX = 1.8;


/**
 * Finished formation point, slid off a nearby teammate who has the puck.
 * Spots outside TEAMMATE_AVOID_RANGE are unchanged. Puck-meet targets are not spots.
 */
export function blendCarrierAvoidance(
  s: Skater,
  tx: number,
  tz: number,
  meet: boolean,
): { tx: number; tz: number } {
  if (meet || s.kind === "goalie" || s.id === world.userId) return { tx, tz };
  const owner = world.puck.owner;
  if (owner === null || owner === s.id) return { tx, tz };
  const carrier = world.skaters[owner];
  if (!carrier || carrier.side !== s.side) return { tx, tz };
  const dx = tx - carrier.x;
  const dz = tz - carrier.z;
  const d = Math.hypot(dx, dz);
  if (d >= TEAMMATE_AVOID_RANGE) return { tx, tz };
  const push = (1 - d / TEAMMATE_AVOID_RANGE) * TEAMMATE_AVOID_MAX;
  let ux = 0;
  let uz = 0;
  if (d < 0.05) {
    const side =
      s.kind === "defense" ? defenseLaneSign(s) || 1 : wingRoleSign(s) || (s.id % 2 === 0 ? 1 : -1);
    uz = side;
  } else {
    ux = dx / d;
    uz = dz / d;
  }
  return { tx: tx + ux * push, tz: tz + uz * push };
}
