import { BLUE_X, FACEOFF_EZ_X, FACEOFF_R, RINK_W } from "./rink";
import { simRand } from "./rng";
import { useGame } from "./store";
import type { Referee, RefPose, Skater, World } from "./sim";

let world!: World;
let attackDir!: (side: "home" | "away") => number;
let defendDir!: (side: "home" | "away") => number;
let faceYaw!: (side: "home" | "away") => number;
let leftWingSign!: (attack: number) => number;
let turnToward!: (yaw: number, tx: number, tz: number, rate: number, dt: number) => number;
let forwardRoleOf!: (mates: Skater[], s: Skater) => "left" | "center" | "right" | "bumper";
let centerForward!: (list: Skater[], side: "home" | "away") => Skater | undefined;
let laneZ!: (count: number, i: number, span: number) => number;
let refStayPut!: WeakSet<Referee>;
let refOnAbsorb!: WeakSet<Referee>;

/** Filled once from sim.ts after world and the sim helpers exist. No import cycle. */
export function bindFaceoffSim(bind: {
  world: World;
  attackDir: (side: "home" | "away") => number;
  defendDir: (side: "home" | "away") => number;
  faceYaw: (side: "home" | "away") => number;
  leftWingSign: (attack: number) => number;
  turnToward: (yaw: number, tx: number, tz: number, rate: number, dt: number) => number;
  forwardRoleOf: (mates: Skater[], s: Skater) => "left" | "center" | "right" | "bumper";
  centerForward: (list: Skater[], side: "home" | "away") => Skater | undefined;
  laneZ: (count: number, i: number, span: number) => number;
  refStayPut: WeakSet<Referee>;
  refOnAbsorb: WeakSet<Referee>;
}): void {
  world = bind.world;
  attackDir = bind.attackDir;
  defendDir = bind.defendDir;
  faceYaw = bind.faceYaw;
  leftWingSign = bind.leftWingSign;
  turnToward = bind.turnToward;
  forwardRoleOf = bind.forwardRoleOf;
  centerForward = bind.centerForward;
  laneZ = bind.laneZ;
  refStayPut = bind.refStayPut;
  refOnAbsorb = bind.refOnAbsorb;
}

export const REF_STAND = 0.68;
export const REF_BOARD_Z = RINK_W / 2 - 1.15;
export const REF_QUAD_X = BLUE_X + 4.5;

export function dropperLane(): 1 | -1 {
  if (useGame.getState().clockMode === "practice") return 1;
  if (Math.abs(world.faceZ) > 0.8) return world.faceZ >= 0 ? 1 : -1;
  return world.refLane >= 0 ? 1 : -1;
}

export function refsOnIce(): Referee[] {
  const mode = useGame.getState().clockMode;
  if (mode === "practice") return [world.ref];
  if (mode === "drill") return [world.ref2];
  if (mode === "game") return [world.ref, world.ref2, world.ref3, world.ref4];
  return [world.ref, world.ref2];
}

export function refQuadrant(r: Referee): { sx: 1 | -1; sz: 1 | -1 } | null {
  if (r === world.ref) return { sx: 1, sz: 1 };
  if (r === world.ref2) return { sx: 1, sz: -1 };
  if (r === world.ref3) return { sx: -1, sz: 1 };
  if (r === world.ref4) return { sx: -1, sz: -1 };
  return null;
}

export function poseEveryRef(pose: RefPose): void {
  for (const r of [world.ref, world.ref2, world.ref3, world.ref4]) {
    r.pose = pose;
    r.poseT = 0;
  }
}

export function parkRefAway(r: Referee): void {
  r.x = 0;
  r.z = -80;
  r.vx = 0;
  r.vz = 0;
  r.struck = 0;
  r.tumble = 0;
  refStayPut.delete(r);
  refOnAbsorb.delete(r);
}

export function parkRefQuadrant(r: Referee): void {
  const q = refQuadrant(r);
  if (!q) return;
  r.x = q.sx * REF_QUAD_X;
  r.z = q.sz * REF_BOARD_Z;
  r.yaw = 0;
  r.pose = "idle";
  r.poseT = 0;
  r.handY = 1.38;
  r.vx = 0;
  r.vz = 0;
  r.struck = 0;
  r.tumble = 0;
  refStayPut.delete(r);
  refOnAbsorb.delete(r);
}

export function refForLane(lane: number): Referee {
  return lane >= 0 ? world.ref : world.ref2;
}

export function placeRefsForFaceoff(): void {
  const dLane = dropperLane();
  const drop = refForLane(dLane);
  const other = refForLane(-dLane);
  drop.x = world.faceX;
  drop.z = world.faceZ + dLane * REF_STAND;
  drop.yaw = 0;
  drop.pose = "drop";
  drop.poseT = 0;
  drop.handY = 1.38;
  drop.vx = 0;
  drop.vz = 0;
  drop.struck = 0;
  drop.tumble = 0;
  refStayPut.delete(drop);
  refOnAbsorb.delete(drop);
  other.x = world.faceX;
  other.z = -dLane * REF_BOARD_Z;
  other.yaw = 0;
  other.pose = "idle";
  other.poseT = 0;
  other.handY = 1.38;
  other.vx = 0;
  other.vz = 0;
  other.struck = 0;
  other.tumble = 0;
  refStayPut.delete(other);
  refOnAbsorb.delete(other);
  if (useGame.getState().clockMode === "practice") {
    world.ref2.x = 0;
    world.ref2.z = -80;
    world.ref2.vx = 0;
    world.ref2.vz = 0;
    world.ref2.struck = 0;
    world.ref2.tumble = 0;
    refStayPut.delete(world.ref2);
    refOnAbsorb.delete(world.ref2);
  }
  if (useGame.getState().clockMode === "game") {
    parkRefQuadrant(world.ref3);
    parkRefQuadrant(world.ref4);
  } else {
    parkRefAway(world.ref3);
    parkRefAway(world.ref4);
  }
}

export function refBackInPlay(): boolean {
  if (world.stoppage) return false;
  if (world.faceoff && world.faceoffPhase !== "live") return false;
  if (world.drillWon && world.goalTicker > 0) return false;
  return true;
}

export function holdCheckedRef(r: Referee, netX: number, dt: number): void {
  r.vx = 0;
  r.vz = 0;
  r.yaw = turnToward(r.yaw, netX - r.x, -r.z, 10, dt);
  r.pose = "goal";
}

/** Boards side for each team's center-ice 2D+4F fourth winger. Rolled once per faceoff. */
const centerWideWingSign = { home: 1, away: 1 };

/** Root offset. Posed reach toward the dot is 0.269 m, so this stops just outside the center-line paint. */
export const FACEOFF_DOT_X = 0.393;
/** Extra wingers on one hash. The crouch reaches about 1.6 m, so 2.2 m still crosses. */
const FACEOFF_WING_X = 1.64;
/** Center-ice 2D+4F fourth winger, just inside the side boards (RINK_W/2 ≈ 12.95). */
const CENTER_WIDE_WING_Z = 11.8;
/** Usual wing hash is FACEOFF_R + 0.55. End-zone 2D+4F wings sit 0.32 m inside that. */
const EZ_FOUR_WING_Z = FACEOFF_R + 0.23;
/** Defending D: closer than FACEOFF_R + 1.05, and inside the old ±3.4 m lanes. */
const EZ_FOUR_DEF_D_X = FACEOFF_R + 0.2;
const EZ_FOUR_DEF_D_Z = 2.3;
/** Attacking boards-side D, wider and deeper than the standard hash. */
const EZ_FOUR_ATT_BOARD_D_X = FACEOFF_R + 1.05 + 0.6;
const EZ_FOUR_ATT_BOARD_D_Z = 3.4 + 0.7;
/** Attacking center-side D, wider toward center ice and a little less deep. */
const EZ_FOUR_ATT_CENTER_D_X = FACEOFF_R + 1.05 - 0.45;
const EZ_FOUR_ATT_CENTER_D_Z = 3.4 + 0.85;
/** Defending extra forward stands on this ring, just outside the paint. */
const EZ_FOUR_RING = FACEOFF_R + 0.48;
/** A skater body is 0.42 m. Roots inside this radius sit on the faceoff paint. */
const EZ_FOUR_BODY = FACEOFF_R + 0.42;

export function faceoffWingX(zOff: number): number {
  const minR = FACEOFF_R + 0.08;
  if (Math.hypot(FACEOFF_WING_X, zOff) >= minR) return FACEOFF_WING_X;
  return Math.sqrt(minR * minR - zOff * zOff);
}

/** End-zone dots. Neutral-zone dots sit near FACEOFF_NZ_X and stay on the old stack. */
function endZoneFaceoff(ox: number, oz: number): boolean {
  return Math.abs(Math.abs(ox) - FACEOFF_EZ_X) < 0.75 && Math.abs(oz) > 0.5;
}

/**
 * End-zone 2D+4F. Defending side tightens toward the circle. Attacking side
 * spreads the defense and parks the extra forward one wing-gap toward center ice.
 * Wing and defense signs come from leftWingSign. The extra uses the dot's
 * center-ice side, so a right-side dot mirrors the same shape.
 */
function parkEndZoneFour(
  side: "home" | "away",
  ox: number,
  oz: number,
  sign: number,
  mates: Skater[],
  extras: Skater[],
  ds: Skater[],
  skip: number,
): void {
  const defending = ox * sign > 0;
  const boards = Math.sign(oz) || 1;
  const center = -boards;
  const leftSign = -leftWingSign(attackDir(side));
  const spot = (s: Skater, xOff: number, zOff: number) => {
    const ring = Math.hypot(xOff, zOff);
    if (ring < EZ_FOUR_BODY) {
      const k = EZ_FOUR_BODY / Math.max(ring, 1e-4);
      xOff *= k;
      zOff *= k;
    }
    s.x = ox + sign * xOff;
    s.z = oz + zOff;
    s.vx = 0;
    s.vz = 0;
    s.yaw = faceYaw(side);
  };
  const extra = extras[extras.length - 1]!;
  for (const s of extras) {
    if (s === extra) continue;
    const role = forwardRoleOf(mates, s);
    const roleSign = role === "left" ? leftSign : -leftSign;
    spot(s, FACEOFF_WING_X, roleSign * EZ_FOUR_WING_Z);
  }
  if (defending) {
    const midZ = (EZ_FOUR_DEF_D_Z + EZ_FOUR_WING_Z) / 2;
    const ringX = Math.sqrt(Math.max(EZ_FOUR_RING * EZ_FOUR_RING - midZ * midZ, 0.36));
    spot(extra, ringX, center * midZ);
  } else {
    spot(extra, FACEOFF_WING_X, center * (2 * EZ_FOUR_WING_Z));
  }
  ds.filter((s) => s.id !== skip)
    .sort((a, b) => a.id - b.id)
    .forEach((s, i) => {
      const sideSign = Math.sign(laneZ(2, i, 1) * leftWingSign(attackDir(side))) || 1;
      if (defending) {
        spot(s, EZ_FOUR_DEF_D_X, sideSign * EZ_FOUR_DEF_D_Z);
        return;
      }
      const onBoards = sideSign === boards;
      spot(
        s,
        onBoards ? EZ_FOUR_ATT_BOARD_D_X : EZ_FOUR_ATT_CENTER_D_X,
        sideSign * (onBoards ? EZ_FOUR_ATT_BOARD_D_Z : EZ_FOUR_ATT_CENTER_D_Z),
      );
    });
}

export function parkFaceoffWingers(skaters: Skater[], homeDot: number, awayDot: number): void {
  const ox = world.faceX;
  const oz = world.faceZ;
  const centerIce = Math.abs(ox) < 0.5 && Math.abs(oz) < 0.5;
  for (const side of ["home", "away"] as const) {
    const sign = defendDir(side);
    const skip = side === "home" ? homeDot : awayDot;
    const mates = skaters
      .filter((s) => s.side === side && s.kind === "winger")
      .sort((a, b) => a.id - b.id);
    const extras = mates.filter((s) => s.id !== skip);
    const ds = skaters.filter((s) => s.side === side && s.kind === "defense");
    if (endZoneFaceoff(ox, oz) && extras.length === 3 && ds.length === 2) {
      parkEndZoneFour(side, ox, oz, sign, mates, extras, ds, skip);
      continue;
    }
    const hashFourth = extras.length === 3 && ds.length === 1;
    // Last extra on a center-ice 2D+4F drop. Other dots keep the close stack.
    const wideFourth = centerIce && extras.length === 3 && ds.length === 2;
    // leftWingSign is the rush boards side. Facing attack (faceYaw), the skater's left is the other z.
    const leftSign = -leftWingSign(attackDir(side));
    const zSpread = extras.length <= 1 ? FACEOFF_R + 0.5 : FACEOFF_R + 0.55;
    let hashed = false;
    const seen = { left: 0, right: 0 };
    for (const s of extras) {
      const role = forwardRoleOf(mates, s);
      const wingSide = role === "left" ? "left" : "right";
      const n = seen[wingSide]++;
      if (hashFourth && n > 0 && !hashed) {
        hashed = true;
        const hashZ = (world.refLane >= 0 ? 1 : -1) * 3.4;
        s.x = ox + sign * (FACEOFF_R + 1.05);
        s.z = oz + hashZ;
        s.vx = 0;
        s.vz = 0;
        s.yaw = faceYaw(side);
        continue;
      }
      if (wideFourth && s === extras[extras.length - 1]) {
        const zOff = centerWideWingSign[side] * CENTER_WIDE_WING_Z;
        s.x = ox + sign * faceoffWingX(zOff);
        s.z = oz + zOff;
        s.vx = 0;
        s.vz = 0;
        s.yaw = faceYaw(side);
        continue;
      }
      const roleSign = wingSide === "left" ? leftSign : -leftSign;
      const zOff = roleSign * (zSpread + n * 1.15);
      s.x = ox + sign * faceoffWingX(zOff);
      s.z = oz + zOff;
      s.vx = 0;
      s.vz = 0;
      s.yaw = faceYaw(side);
    }
    ds.filter((s) => s.id !== skip)
      .sort((a, b) => a.id - b.id)
      .forEach((s, i, left) => {
        // laneZ puts the lower id on -z. Away attacks +x, so that is already their left.
        // Home attacks the other way, and leftWingSign flips only that pair.
        const zOff = laneZ(Math.max(1, left.length), i, 3.4) * leftWingSign(attackDir(side));
        s.x = ox + sign * (FACEOFF_R + 1.05);
        s.z = oz + zOff;
        s.vx = 0;
        s.vz = 0;
        s.yaw = faceYaw(side);
      });
  }
}

export function placeFaceoff(skaters: Skater[]): {
  userId: number;
  homeDot: number;
  awayDot: number;
} {
  centerWideWingSign.home = simRand() < 0.5 ? 1 : -1;
  centerWideWingSign.away = simRand() < 0.5 ? 1 : -1;
  const homeSkate = skaters.filter((s) => s.side === "home" && s.kind !== "goalie");
  // The center takes the dot. With no forwards, defenders stay on the
  // defense line and the goalie stays in the crease.
  const taker = centerForward(skaters, "home");
  const user = taker ?? homeSkate[0] ?? skaters.find((s) => s.side === "home");
  const userId = user?.id ?? -1;
  const ox = world.faceX;
  const oz = world.faceZ;
  if (taker) {
    taker.x = ox + defendDir("home") * FACEOFF_DOT_X;
    taker.z = oz;
    taker.yaw = faceYaw("home");
    taker.vx = 0;
    taker.vz = 0;
  }
  const foe = centerForward(skaters, "away");
  if (foe) {
    foe.x = ox + defendDir("away") * FACEOFF_DOT_X;
    foe.z = oz;
    foe.yaw = faceYaw("away");
    foe.vx = 0;
    foe.vz = 0;
  }
  const homeDot = taker?.id ?? -1;
  const awayDot = foe?.id ?? -1;
  parkFaceoffWingers(skaters, homeDot, awayDot);
  return { userId, homeDot, awayDot };
}
