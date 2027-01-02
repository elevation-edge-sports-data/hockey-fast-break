/** Carrier and non-carrier skate decisions. sim.ts fills the bind. */
import {
  FACEOFF_EZ_X,
  GOAL_LINE_X,
  GOAL_W,
  BLUE_X,
  BLUE_LINE_W,
  resolveRink,
  RINK_W,
} from "./rink";
import { simRand } from "./rng";
import {
  cpuDrillShooter,
  holdCpuDrillSpot,
} from "./drill";
import {
  cpuBetterLookMate,
  cpuCanChase,
  cpuCarrierDallying,
  cpuCarrierShotOpen,
  cpuDekeAt,
  cpuNzDefenderId,
  cpuOtLook,
  cpuStallDue,
  cpuStallWish,
  ensureCpuCarryClock,
  type CarrierWish,
} from "./cpu";
import {
  world,
  type Skater,
} from "./types";
import {
  heading,
  integrateSkater,
  keepInBowl,
  turnToward,
} from "./physics";
import { bestPassTarget } from "./puck";
import {
  armedOneTimerPoint,
  attackingEdge,
  bestLooseChaser,
  blendCarrierAvoidance,
  boardCutLive,
  boardPassLoose,
  boardRailSamples,
  caromBoardReceive,
  carrierBelowGoal,
  carrierPush,
  centerReceiveSpot,
  clampDefenseHalf,
  clampDefensePost,
  clampFaceoffPost,
  clampLane,
  clampLowCycle,
  clampPassMeet,
  coversLooseSide,
  dLedRushSpot,
  deepBreakoutSpot,
  defendStackSpot,
  defenseLaneSign,
  defensePossessionSpot,
  depthDefenderId,
  depthMatchSpot,
  dropOzHoldOnEntry,
  endChaseJob,
  faceoffBreakoutLive,
  faceoffHalfSign,
  faceoffPassMissed,
  forwardRole,
  homeBreakoutSpot,
  homeDBluePatrol,
  homeLdGlassMeet,
  homeLwBoardMeet,
  houseDefenderId,
  inPressPeel,
  leftWingSign,
  livePassForOther,
  livePassTo,
  looseOrRebound,
  looseSlidesBy,
  nearestHomePassChaser,
  netCrashSpot,
  noteWingAim,
  oddManComing,
  oddManOneTimerMate,
  oneTimerMeetId,
  ontoPassPuck,
  oppIncoming,
  opposingGoalie,
  ownDotBreakoutSpot,
  ozFarRimSide,
  ozFormationAnchor,
  passClearlyMissed,
  passFlightLine,
  passInterceptAim,
  passOnFaceoffHalf,
  pointBoardReceive,
  puckComingToEnd,
  puckInNeutralZone,
  pushOffCarrierZ,
  railInterceptSpot,
  railPuckGonePast,
  receiveShotPlausible,
  repulsion,
  rushJoinOn,
  rushJoinSpot,
  selectedRailChaser,
  slotAmong,
  spreadHomeWing,
  supportLegal,
  supportSpot,
  updateBoardCircuit,
  userCornerPlan,
  userNetCrasherId,
  userOzBoardPass,
  userPressIds,
  userPuckDefensiveHalf,
  wallBreakoutSpot,
  wingCoversZ,
  wingLeftSign,
  wingRoleSign,
  wrapChaseTarget,
} from "./positioning";

let aiLive!: any;
let cpuMul!: any;
let userMul!: any;
let userIdle!: any;
let refreshCpuBackskate!: any;
let attackDir!: any;
let defendDir!: any;
let nearestFoe!: any;
let chaseEndAt!: any;
let looseEnd!: any;
let retrieveAroundNet!: any;
let thinkGoalie!: any;
let stickBlade!: any;
let puckOzSide!: any;
let offsidesLive!: any;
let sideOzPossession!: any;
let ozShelfX!: any;
let mustHoldOnside!: any;
let boardOneTimerAge!: any;
let shootAtNet!: any;
let aiPass!: any;
let rushCounts!: any;
let defendersInLane!: any;
let dekeCommitOf!: any;
let dekeCommitBlocks!: any;
let disarmDekeBite!: any;
let dekeMissPoint!: any;
let applyDeke!: any;
let whiffHot!: any;
let armCheckSwing!: any;
let boardRailDefense!: any;
let aiHasTarget!: any;
let noteAiTarget!: any;
let noteAiWish!: any;
let exportCanClaim!: any;
let coastProjectedPuck!: any;
let periodEndLive!: any;
let shootoutWinnerDecided!: any;

export function bindAiSim(bind: {
  aiLive: any;
  cpuMul: any;
  userMul: any;
  userIdle: any;
  refreshCpuBackskate: any;
  attackDir: any;
  defendDir: any;
  nearestFoe: any;
  chaseEndAt: any;
  looseEnd: any;
  retrieveAroundNet: any;
  thinkGoalie: any;
  stickBlade: any;
  puckOzSide: any;
  offsidesLive: any;
  sideOzPossession: any;
  ozShelfX: any;
  mustHoldOnside: any;
  boardOneTimerAge: any;
  shootAtNet: any;
  aiPass: any;
  rushCounts: any;
  defendersInLane: any;
  dekeCommitOf: any;
  dekeCommitBlocks: any;
  disarmDekeBite: any;
  dekeMissPoint: any;
  applyDeke: any;
  whiffHot: any;
  armCheckSwing: any;
  boardRailDefense: any;
  aiHasTarget: any;
  noteAiTarget: any;
  noteAiWish: any;
  exportCanClaim: any;
  coastProjectedPuck: any;
  periodEndLive: any;
  shootoutWinnerDecided: any;
}): void {
  aiLive = bind.aiLive;
  cpuMul = bind.cpuMul;
  userMul = bind.userMul;
  userIdle = bind.userIdle;
  refreshCpuBackskate = bind.refreshCpuBackskate;
  attackDir = bind.attackDir;
  defendDir = bind.defendDir;
  nearestFoe = bind.nearestFoe;
  chaseEndAt = bind.chaseEndAt;
  looseEnd = bind.looseEnd;
  retrieveAroundNet = bind.retrieveAroundNet;
  thinkGoalie = bind.thinkGoalie;
  stickBlade = bind.stickBlade;
  puckOzSide = bind.puckOzSide;
  offsidesLive = bind.offsidesLive;
  sideOzPossession = bind.sideOzPossession;
  ozShelfX = bind.ozShelfX;
  mustHoldOnside = bind.mustHoldOnside;
  boardOneTimerAge = bind.boardOneTimerAge;
  shootAtNet = bind.shootAtNet;
  aiPass = bind.aiPass;
  rushCounts = bind.rushCounts;
  defendersInLane = bind.defendersInLane;
  dekeCommitOf = bind.dekeCommitOf;
  dekeCommitBlocks = bind.dekeCommitBlocks;
  disarmDekeBite = bind.disarmDekeBite;
  dekeMissPoint = bind.dekeMissPoint;
  applyDeke = bind.applyDeke;
  whiffHot = bind.whiffHot;
  armCheckSwing = bind.armCheckSwing;
  boardRailDefense = bind.boardRailDefense;
  aiHasTarget = bind.aiHasTarget;
  noteAiTarget = bind.noteAiTarget;
  noteAiWish = bind.noteAiWish;
  exportCanClaim = bind.exportCanClaim;
  coastProjectedPuck = bind.coastProjectedPuck;
  periodEndLive = bind.periodEndLive;
  shootoutWinnerDecided = bind.shootoutWinnerDecided;
}


/**
 * Alone on the goalie. Skate in on an angle, play the existing deke (stick sweep
 * plus the goalie pull), then finish. Do not fire from the high slot.
 */
function steerBreakawayDeke(
  s: Skater,
  attack: number,
  mouth: number,
  distMouth: number,
): CarrierWish {
  let rec = cpuDekeAt.get(s.id);
  const fresh = !rec || world.time - rec.t > 2.6;
  if (fresh && s.deke <= 0.02 && distMouth < 13.5 && distMouth > 2) {
    const cut = s.z >= 0 ? -1 : 1;
    s.deke = 1.05;
    applyDeke(s);
    rec = { t: world.time, cut };
    cpuDekeAt.set(s.id, rec);
  }
  const cut = rec?.cut ?? (s.z >= 0 ? -1 : 1);
  const since = rec ? world.time - rec.t : 99;
  const sold = s.deke <= 0.55;
  if (
    rec &&
    sold &&
    distMouth > 1.25 &&
    world.time - world.lastShoot > 0.4 &&
    (distMouth < 7.6 || (s.deke <= 0.02 && since > 0.35 && distMouth < 8))
  ) {
    shootAtNet(s);
    return { wx: 0, wz: 0, mag: 0.15, burst: false };
  }
  const drive = distMouth < 5.5 ? 0.4 : 6.2;
  const tx = mouth - attack * Math.max(2.4, distMouth - drive);
  const tz = Math.max(-3.2, Math.min(3.2, s.z * 0.2 + cut * (distMouth < 6 ? 2.15 : 1.55)));
  return carrierPush(s, attack, tx, tz, 0.98, false);
}


/**
 * Away CPU only. 2-on-0 passes for a one-timer when a mate can shoot it.
 * A solo breakaway dekes. Anything else, including a defender in the rush, returns null
 * so the existing shot, pass, and skate stay as they are.
 */
function thinkCpuRush(
  s: Skater,
  attack: number,
  mouth: number,
  distMouth: number,
): CarrierWish | null {
  if (!opposingGoalie(s.side)) {
    cpuOtLook.delete(s.id);
    return null;
  }
  const rush = rushCounts(s.side);
  const attacking = distMouth > -0.5 && distMouth < 21;
  if (attacking && rush.defenders === 0 && rush.attackers >= 2) {
    cpuDekeAt.delete(s.id);
    if (nearestFoe(s).d < 3.5 && cpuCarrierShotOpen(s, distMouth)) {
      cpuOtLook.delete(s.id);
      return null;
    }
    const mate = oddManOneTimerMate(s, attack);
    if (mate && world.time - world.lastPass > 0.32) {
      cpuOtLook.delete(s.id);
      if (aiPass(s, mate)) return { wx: 0, wz: 0, mag: 0.2, burst: false };
    }
    const coming = oddManComing(s, attack);
    if (coming && distMouth > 5.5) {
      if (!cpuOtLook.has(s.id)) cpuOtLook.set(s.id, world.time);
      const waited = world.time - (cpuOtLook.get(s.id) ?? world.time);
      if (waited < 0.75) {
        const foe = nearestFoe(s);
        let side = Math.sign(s.z - coming.z) || (s.id % 2 === 0 ? 1 : -1);
        const pressed = foe.foe !== null && foe.d < 5.5;
        if (pressed && foe.foe) {
          const foeSide = Math.sign(foe.foe.z - s.z) || side;
          if (side === foeSide) side = -foeSide;
        }
        const tx = mouth - attack * Math.max(4.2, distMouth - 5);
        const step = pressed ? 2.6 : 1.4;
        const tz = Math.max(-8, Math.min(8, s.z + side * step));
        return carrierPush(s, attack, tx, tz, 0.92, true);
      }
    }
    cpuOtLook.delete(s.id);
    return null;
  }
  cpuOtLook.delete(s.id);
  if (
    rush.defenders === 0 &&
    rush.attackers <= 1 &&
    distMouth > 1.35 &&
    distMouth < 20 &&
    Math.abs(s.z) <= 11 &&
    defendersInLane(s) === 0
  ) {
    return steerBreakawayDeke(s, attack, mouth, distMouth);
  }
  return null;
}


export function shootoutCpuShooter(s: Skater): boolean {
  const so = world.shootout;
  if (!so || so.phase !== "live" || s.kind === "goalie") return false;
  const attempt = so.attempts[so.attempts.length - 1];
  return !!attempt && attempt.side === "away" && s.id === so.shooterId;
}


type ShootoutArc = {
  n: number;
  boards: 1 | -1;
  wide: number;
  turnAt: number;
  release: number;
  slotZ: number;
  deke: boolean;
  deked: boolean;
  /** Brief coast near the hash marks. -1 until it starts. */
  coastUntil: number;
};


let shootoutArc: ShootoutArc | null = null;


/** One wide ride per attempt. The shot is saved for the hashes, not the blue line. */
function shootoutArcFor(): ShootoutArc {
  const n = world.shootout?.attempts.length ?? 0;
  if (shootoutArc && shootoutArc.n === n) return shootoutArc;
  const boards: 1 | -1 = simRand() < 0.5 ? 1 : -1;
  const arc: ShootoutArc = {
    n,
    boards,
    wide: 8.4 + simRand() * 2.6,
    turnAt: 15.2 + simRand() * 6.2,
    release: 6.3 + simRand() * 2.5,
    slotZ: 0,
    deke: simRand() < 0.84,
    deked: false,
    coastUntil: simRand() < 0.55 ? 0 : -1,
  };
  arc.slotZ = boards * (0.35 + simRand() * 1.45);
  shootoutArc = arc;
  return arc;
}


function shootoutArcWish(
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
  let wx = dx / dist;
  let wz = dz / dist;
  if (wx * attack < 0.22) {
    wx = attack * 0.42;
    const nrm = Math.hypot(wx, wz) || 1;
    wx /= nrm;
    wz /= nrm;
  }
  return { wx, wz, mag, burst };
}


/** Carry the puck in. Passes are not a shootout move. The arc, the deke, and the shot stay. */
function thinkShootoutCarry(s: Skater): CarrierWish {
  const attack = attackDir(s.side);
  if (world.puck.owner !== s.id) {
    const dx = world.puck.x - s.x;
    const dz = world.puck.z - s.z;
    const dist = Math.hypot(dx, dz) || 1;
    const wx = dx * attack < 0 ? attack : dx / dist;
    const wz = dx * attack < 0 ? Math.max(-0.35, Math.min(0.35, dz / dist)) : dz / dist;
    return { wx, wz, mag: 1, burst: false };
  }
  const arc = shootoutArcFor();
  const mouth = attack * GOAL_LINE_X;
  const distMouth = (mouth - s.x) * attack;
  const curling = distMouth <= arc.turnAt;
  const nearNet = distMouth < arc.release + 2.8 && distMouth > 4.4;
  if (arc.coastUntil === 0 && nearNet) arc.coastUntil = world.time + 0.14 + simRand() * 0.16;
  const coasting = arc.coastUntil > world.time;
  const mag = coasting ? 0 : 1;
  const burst = !coasting;
  const inSlot = distMouth <= arc.release + 0.45 && distMouth > 4.3 && Math.abs(s.z) < 4.3;
  if (arc.deke && !arc.deked && distMouth < arc.release + 2.6 && distMouth > 4.6) {
    s.deke = 1.05;
    applyDeke(s);
    arc.deked = true;
  }
  const sold = !arc.deke || (arc.deked && s.deke <= 0.6) || distMouth < 5.1;
  if (!coasting && inSlot && sold && world.time - world.lastShoot > 0.45) {
    shootAtNet(s);
    return { wx: attack > 0 ? 1 : -1, wz: 0, mag: 0.2, burst: false };
  }
  let tx: number;
  let tz: number;
  if (!curling) {
    tx = mouth - attack * (arc.turnAt - 1.4);
    tz = arc.boards * arc.wide;
  } else {
    const span = Math.max(0.8, arc.turnAt - arc.release);
    const u = Math.max(0, Math.min(1, (arc.turnAt - distMouth) / span));
    const ease = u * u * (3 - 2 * u);
    tz = arc.boards * arc.wide * (1 - ease) + arc.slotZ * ease;
    const ahead = distMouth > arc.release + 1.4 ? 3.6 : 1.8;
    tx = mouth - attack * Math.max(arc.release - 0.15, distMouth - ahead);
  }
  return shootoutArcWish(s, attack, tx, tz, mag, burst);
}


function thinkCarrier(s: Skater): CarrierWish {
  ensureCpuCarryClock();
  if (decidedShootoutShooter(s)) return { wx: 0, wz: 0, mag: 0, burst: false };
  if (shootoutCpuShooter(s)) return thinkShootoutCarry(s);
  const attack = attackDir(s.side);
  const mouth = attack * GOAL_LINE_X;
  const distMouth = (mouth - s.x) * attack;
  const pressure = nearestFoe(s).d;
  const lane = slotAmong(s, s.kind === "defense" ? "defense" : "winger", 4.6);

  if (s.side === "away" && s.id !== world.userId) {
    const rushWish = thinkCpuRush(s, attack, mouth, distMouth);
    if (rushWish) return rushWish;
  }

  if (cpuStallDue(s, pressure)) {
    const stall = cpuStallWish(s, attack, distMouth);
    if (stall) return stall;
  }

  if (
    world.time - world.lastShoot > 0.55 &&
    distMouth < 11.5 &&
    distMouth > 1.15 &&
    Math.abs(s.z) < 6.2
  ) {
    const idle = userIdle();
    const wantShot =
      distMouth < (idle && s.side === "away" ? 10.4 : 8.2) ||
      pressure < (idle && s.side === "away" ? 4.4 : 3.4) ||
      Math.abs(s.z) < 3.2;
    const shootOk =
      s.side !== "away" ||
      simRand() <
        (idle ? 0.52 : 0.28) + cpuMul("off") * (idle ? 0.5 : 0.72) + (whiffHot() ? 0.42 : 0);
    if (wantShot && shootOk && !(s.side === "home" && s.id !== world.userId)) {
      if (s.side === "away" && s.id !== world.userId) {
        const mate = cpuBetterLookMate(s, attack);
        if (mate && aiPass(s, mate)) return { wx: 0, wz: 0, mag: 0.2, burst: false };
      }
      shootAtNet(s);
      return { wx: 0, wz: 0, mag: 0.15, burst: false };
    }
  }

  if (pressure < 2.35 && world.time - world.lastPass > 1.15) {
    const mate = bestPassTarget(s, attack, 0);
    if (mate) {
      const md = Math.hypot(mate.x - s.x, mate.z - s.z);
      if (md > 3.2 && md < 18 && aiPass(s, mate)) return { wx: 0, wz: 0, mag: 0.2, burst: false };
    }
  }

  let tx = mouth - attack * (distMouth < 9 ? 6.5 : 8.5);
  let tz = lane + (s.id % 2 === 0 ? 1.4 : -1.4);
  if (distMouth < 5.5) {
    tz = s.z >= 0 ? 3.4 : -3.4;
    tx = mouth - attack * 5.8;
  }
  const c = clampLane(tx, tz, attack);
  const dx = c.tx - s.x;
  const dz = c.tz - s.z;
  const dist = Math.hypot(dx, dz) || 1;
  let mag = dist < 1.5 ? 0.18 : 0.95;
  if (s.side === "away") mag *= Math.min(1, 0.45 + cpuMul("off") * 0.55);
  const rep = repulsion(s);
  return {
    wx: dx / dist + rep.x * 0.55,
    wz: dz / dist + rep.z * 0.55,
    mag,
    burst: distMouth > 3 && (s.side !== "away" || cpuMul("off") > 0.42),
  };
}


export function thinkWithoutPuck(s: Skater): { wx: number; wz: number; mag: number; burst: boolean } {
  ensureCpuCarryClock();
  if (decidedShootoutShooter(s)) return { wx: 0, wz: 0, mag: 0, burst: false };
  const bitten = dekeMissWish(s);
  if (bitten) return bitten;
  const attack = attackDir(s.side);
  const own = -attack;
  const ownMouth = own * GOAL_LINE_X;
  const mouth = attack * GOAL_LINE_X;
  const puck = world.puck;
  const holder = puck.owner !== null ? world.skaters[puck.owner] : null;
  const weHave = !!(holder && holder.side === s.side);
  const mates = world.skaters.filter((p) => p.side === s.side && p.kind !== "goalie");
  const ranked = [...mates].sort((a, b) => {
    const da = Math.hypot(a.x - puck.x, a.z - puck.z);
    const db = Math.hypot(b.x - puck.x, b.z - puck.z);
    return da - db;
  });
  const rank = ranked.findIndex((p) => p.id === s.id);
  const ourPassFlight =
    !holder &&
    world.lastPasser !== null &&
    world.skaters[world.lastPasser]?.side === s.side &&
    world.time - world.lastPass < 2.2;
  const passToMe = ourPassFlight && world.lastPassTo === s.id;
  const pivot = holder && weHave ? holder : ourPassFlight ? puck : null;
  const puckAtk = (pivot ? pivot.x : puck.x) * attack;
  const inOz = offsidesLive() ? puckOzSide(puck) === attack : puckAtk > BLUE_X - 0.4;

  dropOzHoldOnEntry();
  updateBoardCircuit();
  let tx = s.x;
  let tz = s.z;
  let wrapDeep = false;
  let ozHoldSkate = false;
  let breakoutHold = false;
  let rushJoin = false;
  let dLedDrive = false;
  let stackHold = false;
  let netCrash = false;
  let cornerHold = false;
  let cornerSettled = false;
  let depthHold = false;
  let shapeHold = false;
  let wallChase = false;
  let rushSpot: { tx: number; tz: number } | null = null;
  let stickChase = false;
  let matePuckChase = false;
  let loosePassChase = false;
  let markedPrimary = false;
  let pointReceive = false;
  let retrieving = false;
  let faceoffDHold = false;
  let faceoffDChase = false;
  let oneTimerMeet = false;
  let passIntercept = false;
  let openEnd: 1 | -1 | 0 = 0;
  let userPress: "on" | "peel" | "hold" | null = null;
  const endJob = endChaseJob(s, holder, passToMe);
  if (endJob) {
    wrapDeep = true;
    openEnd = endJob.end;
    markedPrimary = true;
  }

  let steered = false;
  const ozAnchor = ozFormationAnchor(s, holder, ourPassFlight);
  if (
    !wrapDeep &&
    ozAnchor &&
    s.id !== world.userId &&
    s.id !== (holder?.id ?? -1) &&
    s.kind !== "goalie" &&
    !passToMe
  ) {
    if (holder && s.side === "home" && s.kind === "winger" && s.id === userNetCrasherId(holder)) {
      const st = netCrashSpot(holder);
      tx = st.tx;
      tz = st.tz;
      netCrash = true;
      aiLive.ozHold.delete(s.id);
      steered = true;
    } else {
      const st = userCornerPlan(ozAnchor).get(s.id);
      if (st) {
        tx = st.tx;
        tz = st.tz;
        cornerHold = true;
        aiLive.ozHold.delete(s.id);
        steered = true;
      }
    }
  }
  if (!steered && !wrapDeep && pivot && (weHave || ourPassFlight)) {
    const carrierId = holder?.id ?? -1;
    const joining =
      !passToMe &&
      s.kind !== "goalie" &&
      s.id !== world.userId &&
      s.id !== carrierId &&
      rushJoinOn(pivot, attack);
    const led =
      !passToMe && s.kind !== "goalie" && s.id !== world.userId && s.id !== carrierId
        ? dLedRushSpot(s)
        : null;
    if (led) {
      tx = led.tx;
      tz = led.tz;
      rushSpot = { tx: led.tx, tz: led.tz };
      rushJoin = true;
      dLedDrive = led.drive;
      aiLive.ozHold.delete(s.id);
    } else if (joining) {
      const st = rushJoinSpot(s, carrierId);
      tx = st.tx;
      tz = st.tz;
      rushSpot = st;
      rushJoin = true;
    } else if (s.kind === "defense" && s.id !== world.userId) {
      const looseOut = !holder && puck.x * attack <= attackingEdge();
      const st = defensePossessionSpot(s, pivot, looseOut ? false : inOz);
      tx = st.tx;
      tz = st.tz;
    } else if (s.kind === "defense") {
      // User defenseman. Live play does not steer him; do not hand him a forward spot.
    } else if (!passToMe) {
      if (s.side === "home" && s.kind === "winger" && userPuckDefensiveHalf()) {
        const st = homeBreakoutSpot(s);
        tx = st.tx;
        tz = st.tz;
        breakoutHold = true;
      } else if (holder && s.id === userNetCrasherId(holder)) {
        const st = netCrashSpot(holder);
        tx = st.tx;
        tz = st.tz;
        netCrash = true;
        aiLive.ozHold.delete(s.id);
      } else {
        const st = supportSpot(s, pivot, carrierId);
        tx = st.tx;
        tz = st.tz;
        ozHoldSkate = true;
      }
    }
    if (passToMe) {
      const meet = ontoPassPuck(s);
      tx = meet.x;
      tz = meet.z;
    }
  } else if (
    !steered &&
    !wrapDeep &&
    holder &&
    holder.id === world.userId &&
    holder.kind !== "goalie" &&
    holder.side !== s.side
  ) {
    const ids = userPressIds(holder);
    const on = s.id === ids.primary || s.id === ids.second;
    if (on && !inPressPeel(s.id)) {
      userPress = "on";
      tx = holder.x + Math.max(-1.15, Math.min(1.15, holder.vx * 0.15));
      tz = holder.z + Math.max(-1.15, Math.min(1.15, holder.vz * 0.15));
    } else if (on) {
      userPress = "peel";
      const side = s.id % 2 === 0 ? 1 : -1;
      tx = holder.x - own * 2.55;
      tz = holder.z + side * 1.7;
    } else if (s.kind === "defense") {
      userPress = "hold";
      tx = holder.x + own * 4.6;
      const inOurZone = holder.x * own > BLUE_X - 0.4;
      if (!inOurZone) {
        const blue = own * (BLUE_X - 0.55);
        if (own > 0) tx = Math.min(tx, blue);
        else tx = Math.max(tx, blue);
      }
      tz = holder.z * 0.4 + slotAmong(s, "defense", 2.8) * 0.35;
    } else {
      userPress = "hold";
      const wings = mates.filter((p) => p.kind === "winger");
      const fi = Math.max(
        0,
        wings.findIndex((p) => p.id === s.id),
      );
      const side = wingRoleSign(s) || wingLeftSign(attack);
      tx = holder.x + own * (3.7 + fi * 0.75);
      tz = holder.z * 0.38 + side * (2.5 + fi * 0.55);
      tz = Math.max(-7.2, Math.min(7.2, tz));
    }
  } else if (!steered && !wrapDeep && holder) {
    const closeIdle =
      holder.id === world.userId &&
      (world.idlePokeT > 0.12 || Math.hypot(holder.vx, holder.vz) < 1.25);
    const cpuInDz = s.side === "home" && holder.side === "away" && holder.x * own > BLUE_X - 0.55;
    if (cpuInDz) {
      if (s.kind === "defense" && s.id === houseDefenderId("home")) {
        tx = ownMouth - own * 3.9;
        tz = Math.max(-2.35, Math.min(2.35, holder.z * 0.32));
      } else if (s.kind === "defense") {
        tx = holder.x - attack * 1.7;
        tz = holder.z * 0.68 + (s.id % 2 === 0 ? 1.35 : -1.35);
      } else {
        const wings = mates.filter((p) => p.kind === "winger");
        const fi = Math.max(
          0,
          wings.findIndex((p) => p.id === s.id),
        );
        const side = wingRoleSign(s) || wingLeftSign(attack);
        tx = holder.x - attack * (0.9 + fi * 0.85);
        tz = holder.z + side * (1.85 + fi * 0.7);
        const blue = -attack * (BLUE_X - 0.8);
        if (attack > 0) tx = Math.min(tx, blue);
        else tx = Math.max(tx, blue);
      }
    } else if (s.kind === "defense") {
      const dMates = world.skaters.filter((p) => p.side === s.side && p.kind === "defense");
      const di = Math.max(
        0,
        dMates.findIndex((p) => p.id === s.id),
      );
      const holdAtk = holder.x * attack;
      if (s.side === "home") {
        // Carrier skating back toward our net while still near the offensive blue.
        const leavingOz = holder.vx * attack < -0.85 && holdAtk < BLUE_X + 5;
        if (holdAtk > attackingEdge() && !leavingOz) {
          const p = homeDBluePatrol(s, attack, holder.z, false);
          tx = p.tx;
          tz = p.tz;
        } else if (holdAtk > -BLUE_X - 1.1 || leavingOz) {
          const gap = 2.45 + di * 2.2;
          tx = holder.x - attack * gap;
          tz = clampDefensePost(s, holder.z * 0.35 + defenseLaneSign(s) * 3.3);
          if (leavingOz && holdAtk > attackingEdge()) {
            const shelf = attack * (BLUE_X - 1.05 - di * 0.45);
            if (attack > 0) tx = Math.min(tx, shelf);
            else tx = Math.max(tx, shelf);
          }
        } else {
          const deepest = ownMouth - own * 6.8;
          const highest = -attack * (BLUE_X + 0.2);
          tx = holder.x - attack * 2.6;
          if (attack > 0) tx = Math.max(deepest, Math.min(highest, tx));
          else tx = Math.min(deepest, Math.max(highest, tx));
          tz = clampDefensePost(s, holder.z * 0.72 + defenseLaneSign(s) * 1.6);
        }
      } else {
        const gap = closeIdle ? 2.45 : 1.95;
        tx = holder.x + own * gap;
        const inOurZone = holder.x * own > BLUE_X - 0.4;
        if (!inOurZone) {
          if (own > 0) tx = Math.min(tx, BLUE_X + 2.2);
          else tx = Math.max(tx, -BLUE_X - 2.2);
        }
        tz = slotAmong(s, "defense", 3.6) * 0.72 + holder.z * 0.18;
        const ddx = tx - holder.x;
        const ddz = tz - holder.z;
        const gapNow = Math.hypot(ddx, ddz);
        if (gapNow < 1.55) {
          const k = 1.9 / (gapNow || 1);
          tx = holder.x + ddx * k;
          tz = holder.z + ddz * k;
        }
      }
    } else if (!weHave && rank === 0) {
      const side = s.id % 2 === 0 ? 1.15 : -1.15;
      tx = holder.x + own * (closeIdle ? 0.08 : 1.05);
      tz = holder.z + (closeIdle ? side * 0.18 : side);
    } else if (!weHave && s.side === "home" && rank <= 2) {
      const back = rank === 1 ? 7.4 : 9.6;
      tx = holder.x - attack * back;
      const lane = rank === 1 ? -6.7 : 6.7;
      tz = Math.max(-7.2, Math.min(7.2, holder.z * 0.34 + lane));
    } else if (!weHave) {
      tx = (holder.x + ownMouth) * 0.5;
      tz = Math.max(-7.2, Math.min(7.2, slotAmong(s, "winger", 5.2) * leftWingSign(attack)));
    }
  } else if (!steered && !wrapDeep && rank === 0 && s.kind !== "defense") {
    const meet = ontoPassPuck(s);
    tx = meet.x;
    tz = meet.z;
  } else if (!steered && !wrapDeep && s.kind === "defense") {
    if (s.side === "home") {
      const puckAt = puck.x * attack;
      if (puckAt > attackingEdge()) {
        const p = homeDBluePatrol(s, attack, puck.z, false);
        tx = p.tx;
        tz = p.tz;
      } else if (puckAt > -BLUE_X) {
        tx = puck.x + attack * 1.8;
        tz = clampDefensePost(s, puck.z * 0.5 + defenseLaneSign(s) * 2.2);
      } else {
        const deepest = ownMouth - own * 7.2;
        tx = puck.x - attack * 2.2;
        if (attack > 0) tx = Math.max(deepest, tx);
        else tx = Math.min(deepest, tx);
        tz = clampDefensePost(s, puck.z * 0.65 + defenseLaneSign(s) * 1.8);
      }
    } else {
      // Same goalside gap as a carrier outside the zone: stay with the puck,
      // hold the blue until it actually enters, then sink.
      const gap = 1.95;
      tx = puck.x + own * gap;
      const inOurZone = puck.x * own > BLUE_X - 0.4;
      if (!inOurZone) {
        if (own > 0) tx = Math.min(tx, BLUE_X + 2.2);
        else tx = Math.max(tx, -BLUE_X - 2.2);
      }
      tz = slotAmong(s, "defense", 3.6) * 0.72 + puck.z * 0.18;
      const ddx = tx - puck.x;
      const ddz = tz - puck.z;
      const gapNow = Math.hypot(ddx, ddz);
      if (gapNow < 1.55) {
        const k = 1.9 / (gapNow || 1);
        tx = puck.x + ddx * k;
        tz = puck.z + ddz * k;
      }
    }
  } else if (!steered && !wrapDeep) {
    tx = puck.x + own * 4;
    tz = Math.max(-7.4, Math.min(7.4, slotAmong(s, "winger", 5) * leftWingSign(attack)));
  }

  if (!wrapDeep && !holder && !ourPassFlight && s.side === "away" && s.kind !== "defense") {
    const dPuck = Math.hypot(s.x - puck.x, s.z - puck.z);
    const loose = puck.y < 0.72 && Math.hypot(puck.vx, puck.vz) < 9;
    if (loose && (dPuck < 5.2 || (rank === 0 && dPuck < 10)) && wingCoversZ(s, puck.z)) {
      const meet = ontoPassPuck(s);
      tx = meet.x;
      tz = meet.z;
    }
  }

  if (!holder && aiLive.stickLooseBy >= 0 && world.time < aiLive.stickLooseUntil + 0.85) {
    const poker = world.skaters[aiLive.stickLooseBy];
    if (
      poker &&
      s.side === poker.side &&
      s.id !== world.userId &&
      (s.id === aiLive.stickLooseBy || rank === 0)
    ) {
      const meet = ontoPassPuck(s);
      tx = meet.x;
      tz = meet.z;
      stickChase = true;
      rushJoin = false;
    }
  }

  const defendLoose = s.side === "away" && puckComingToEnd("away");
  if (
    (s.side === "home" || defendLoose) &&
    s.id !== world.userId &&
    s.kind !== "goalie" &&
    !wrapDeep &&
    !livePassForOther(s) &&
    !livePassTo(s.id) &&
    puck.y < 0.85
  ) {
    const dPuck = Math.hypot(s.x - puck.x, s.z - puck.z);
    const flight = passFlightLine(s.x, s.z);
    const homeLoose = s.side === "home";
    const covered =
      homeLoose &&
      looseOrRebound() &&
      dPuck <= 6 &&
      (wingCoversZ(s, puck.z) || dPuck <= 3.2 || flight.perp <= 2.6);
    const slides = homeLoose && looseSlidesBy(s);
    const best =
      bestLooseChaser(s.side) === s.id &&
      (homeLoose
        ? flight.perp <= 3.8 && flight.along > -2.6 && dPuck < 14
        : dPuck < 18 && coversLooseSide(s, puck.z));
    if (best) markedPrimary = true;
    if (covered || slides || best) {
      const meet = ontoPassPuck(s);
      tx = meet.x;
      tz = meet.z;
      ozHoldSkate = false;
      matePuckChase = true;
      rushJoin = false;
      cornerHold = false;
      breakoutHold = false;
      netCrash = false;
    }
  }

  // No aimed receiver on this home pass: the nearest teammate leaves the
  // blue-line stack and skates onto the puck, even outside PASS_CONE.
  if (
    s.side === "home" &&
    s.id !== world.userId &&
    s.kind !== "goalie" &&
    !wrapDeep &&
    nearestHomePassChaser() === s.id
  ) {
    markedPrimary = true;
    const spot = ontoPassPuck(s);
    tx = spot.x;
    tz = spot.z;
    loosePassChase = true;
    ozHoldSkate = false;
    breakoutHold = false;
    rushJoin = false;
  }

  tx = clampOnsideX(s, tx);
  const endLoose = !holder && !world.faceoff && !world.stoppage ? looseEnd(puck) : 0;
  const liveReception = passToMe && !passClearlyMissed(s);
  if (!retrieving && endLoose !== 0 && !wrapDeep && !liveReception) {
    const dPuck = Math.hypot(s.x - puck.x, s.z - puck.z);
    if (passToMe || rank === 0 || dPuck < 6.2 || (s.kind === "defense" && dPuck < 14)) {
      const chase = retrieveAroundNet(s, puck, endLoose);
      tx = chase.tx;
      tz = chase.tz;
      retrieving = true;
      openEnd = endLoose;
      rushJoin = false;
    }
  }
  if (endJob) {
    const chase = endJob.holder
      ? wrapChaseTarget(s, endJob.holder)
      : retrieveAroundNet(s, puck, endJob.end);
    tx = chase.tx;
    tz = chase.tz;
    retrieving = true;
    openEnd = endJob.end;
    wrapDeep = true;
    ozHoldSkate = false;
    breakoutHold = false;
    rushJoin = false;
  }
  const cycleLow =
    cornerHold &&
    !retrieving &&
    !stickChase &&
    !matePuckChase &&
    !loosePassChase &&
    openEnd === 0 &&
    carrierBelowGoal(tx, attack);
  const c = cycleLow
    ? clampLowCycle(tx, tz, attack)
    : openEnd !== 0
      ? clampLane(tx, tz, attack, openEnd)
      : passToMe || matePuckChase || loosePassChase
        ? clampPassMeet(tx, tz)
        : clampLane(tx, tz, attack);
  if (userPress === "on" && holder && openEnd === 0) {
    const line = own * GOAL_LINE_X;
    const deep = line - own * 1.05;
    if (own > 0) {
      const want = Math.min(holder.x, deep);
      if (c.tx < want) c.tx = want;
    } else {
      const want = Math.max(holder.x, deep);
      if (c.tx > want) c.tx = want;
    }
  }
  c.tx = clampOnsideX(s, c.tx);
  c.tx = holdHomeDefenseX(s, c.tx);
  if (s.kind === "winger") {
    const looseChase = !holder && !ourPassFlight && rank === 0;
    if (breakoutHold || rushJoin || netCrash || cornerHold) {
      noteWingAim(s.id, c.tx, c.tz);
    } else if (
      !passToMe &&
      !stickChase &&
      !retrieving &&
      !looseChase &&
      !matePuckChase &&
      !loosePassChase
    ) {
      const spread = spreadHomeWing(s, c.tx, c.tz);
      let steer = spread;
      if (ozHoldSkate) {
        const held = aiLive.ozHold.get(s.id);
        const ownerId = holder?.id ?? -1;
        const spreadLegal =
          !!pivot && supportLegal(s, pivot, attack, spread.tx, spread.tz, ownerId);
        const heldLegal =
          !!held && !!pivot && supportLegal(s, pivot, attack, held.tx, held.tz, ownerId);
        if (held && heldLegal && !spreadLegal) {
          steer = { tx: held.tx, tz: held.tz };
          noteWingAim(s.id, held.tx, held.tz);
        } else if (held) {
          held.tx = spread.tx;
          held.tz = spread.tz;
        }
      }
      c.tx = steer.tx;
      c.tz = steer.tz;
    } else {
      noteWingAim(s.id, c.tx, c.tz);
    }
  }
  if (
    openEnd === 0 &&
    !rushJoin &&
    s.side === "away" &&
    s.kind === "defense" &&
    !matePuckChase &&
    puckInNeutralZone() &&
    s.id === cpuNzDefenderId()
  ) {
    const ownSide = defendDir("away");
    if (c.tx * ownSide <= 0) {
      // Red line is not their side. Park just past center, toward the CPU net.
      c.tx = ownSide * 1.2;
      if (userPress === "on" || userPress === "peel") userPress = "hold";
    }
  }
  const boardSide = openEnd === 0 && !wrapDeep ? userOzBoardPass() : 0;
  const rimSide = openEnd === 0 && !wrapDeep ? ozFarRimSide() : 0;
  if (
    boardSide !== 0 &&
    s.side === "home" &&
    s.id !== world.userId &&
    s.kind !== "goalie" &&
    s.id === selectedRailChaser()
  ) {
    const attack = attackDir("home");
    const wall = boardSide * (RINK_W / 2 - 1.7);
    if (s.kind === "defense") {
      // A rim belongs to the far-side lane, not the half-sign meet.
      const receive = rimSide === 0 ? pointBoardReceive(s, boardSide) : null;
      if (receive) {
        c.tx = receive.tx;
        c.tz = receive.tz;
        pointReceive = true;
      } else {
        const defs = world.skaters.filter((p) => p.side === s.side && p.kind === "defense");
        const di = Math.max(
          0,
          defs.findIndex((p) => p.id === s.id),
        );
        c.tx = attack * (BLUE_X + 0.35 + di * 0.85);
        c.tz = wall * (di === 0 ? 1 : 0.7);
      }
    } else {
      const wings = world.skaters.filter((p) => p.side === s.side && p.kind === "winger");
      const fi = Math.max(
        0,
        wings.findIndex((p) => p.id === s.id),
      );
      const dot = attack * FACEOFF_EZ_X;
      const low = attack * (GOAL_LINE_X - 2.8);
      const meet = ontoPassPuck(s);
      let x = meet.x;
      if ((dot - x) * attack > 0) x = dot;
      x += attack * Math.min(fi, 2) * 1.5;
      if ((x - low) * attack > 0) x = low;
      c.tx = x;
      c.tz = wall;
    }
  }
  if (
    holder &&
    holder.id === world.userId &&
    s.side === holder.side &&
    s.id !== holder.id &&
    s.kind !== "goalie" &&
    !passToMe &&
    !retrieving &&
    !matePuckChase &&
    !loosePassChase &&
    !cornerHold &&
    openEnd === 0
  ) {
    const minD = netCrash ? 2.4 : 6.2;
    const sep = pushOffCarrierZ(c.tx, c.tz, holder.x, holder.z, minD);
    c.tx = clampOnsideX(s, sep.tx);
    const zPad = RINK_W / 2 - 1.6;
    c.tz = Math.max(-zPad, Math.min(zPad, sep.tz));
  }
  if (s.side === "away" && s.kind === "defense" && s.id === depthDefenderId() && openEnd === 0) {
    const spot = depthMatchSpot(s);
    if (spot) {
      c.tx = spot.tx;
      c.tz = spot.tz;
      depthHold = true;
      userPress = null;
    }
  }
  if (boardCutLive(s) && openEnd === 0) {
    c.tx = aiLive.boardCutX;
    c.tz = aiLive.boardCutZ;
    if (userPress === "on" || userPress === "peel") userPress = null;
  }
  // Half-ice lock is last so a puck-side gap, a point swap, or a board pass
  // cannot drag both defensemen onto one corner. A net wrap and a live lane
  // cut still cross. The carrier and the human defenseman are not steered here.
  // A point receiving on the pass line is already on his half, closer to the
  // boards than the normal spacing inset, so the lock would pull him off the puck.
  if (
    s.kind === "defense" &&
    s.id !== world.userId &&
    s.id !== puck.owner &&
    openEnd === 0 &&
    !retrieving &&
    !boardCutLive(s) &&
    !pointReceive &&
    !passToMe &&
    !loosePassChase &&
    !matePuckChase
  ) {
    // Already between his boards and the far post: do not mirror him across.
    if (c.tz * defenseLaneSign(s) < -GOAL_W / 2) c.tz = clampDefenseHalf(s, c.tz);
  }
  if (
    s.kind === "winger" &&
    s.id !== world.userId &&
    openEnd === 0 &&
    !passToMe &&
    !retrieving &&
    !wrapDeep &&
    !matePuckChase
  ) {
    const receive = centerReceiveSpot(s.id);
    if (receive) {
      c.tx = receive.tx;
      c.tz = receive.tz;
      shapeHold = true;
    }
  }
  if (s.id !== world.userId && s.kind !== "goalie" && s.id !== puck.owner) {
    const deep = deepBreakoutSpot(s);
    if (deep) {
      c.tx = deep.tx;
      c.tz = deep.tz;
      shapeHold = true;
      depthHold = false;
      breakoutHold = false;
      rushJoin = false;
      cornerHold = false;
      ozHoldSkate = false;
      netCrash = false;
      if (userPress === "on" || userPress === "peel") userPress = null;
      const carrier = puck.owner !== null ? world.skaters[puck.owner] : null;
      if (carrier) s.yaw = turnToward(s.yaw, carrier.x - s.x, carrier.z - s.z, 9, 0.016);
    }
  }
  // After the half-ice lock. Half-wall defensemen keep the skater's left and
  // right, which is the other side of that lock.
  if (!wrapDeep && !retrieving && openEnd === 0 && !passToMe && s.id !== puck.owner) {
    const shaped = wallBreakoutSpot(s);
    if (shaped) {
      c.tx = shaped.tx;
      c.tz = shaped.tz;
      shapeHold = true;
      depthHold = false;
      breakoutHold = false;
      rushJoin = false;
      cornerHold = false;
      ozHoldSkate = false;
      netCrash = false;
      userPress = null;
      const carrier = puck.owner !== null ? world.skaters[puck.owner] : null;
      wallChase =
        !!carrier && carrier.side !== s.side && s.kind === "winger" && forwardRole(s) !== "center";
    }
  }
  // Faceoff-win pass back to the defense. Stay on the faceoff half: hold a
  // short receive step while the pass is coming, then chase a miss without
  // crossing the far post or the other defenseman.
  if (
    s.kind === "defense" &&
    s.id !== world.userId &&
    s.id !== puck.owner &&
    openEnd === 0 &&
    faceoffBreakoutLive(s.side)
  ) {
    const half = faceoffHalfSign(s);
    const spot = aiLive.faceoffDSpot.get(s.id);
    const baseX = spot?.x ?? s.x;
    const baseZ = spot?.z ?? s.z;
    const passer = world.lastPasser !== null ? world.skaters[world.lastPasser] : undefined;
    const teamPass =
      !holder &&
      !!passer &&
      passer.side === s.side &&
      world.time - world.lastPass < 2.4 &&
      world.lastShoot <= world.lastPass;
    const named = teamPass && world.lastPassTo === s.id;
    const towardMe = named || (teamPass && passOnFaceoffHalf(half));
    const towardPartner = teamPass && !towardMe && passOnFaceoffHalf(-half);
    const missed = teamPass && faceoffPassMissed(s);
    if (towardMe && !missed) {
      let tx = baseX;
      let tz = baseZ;
      const post = GOAL_W / 2;
      if (aiLive.passMeet && aiLive.passMeet.z * half >= -post * 0.25) {
        const dx = aiLive.passMeet.x - baseX;
        const dz = aiLive.passMeet.z - baseZ;
        const dist = Math.hypot(dx, dz);
        const step = Math.min(2.2, dist);
        if (dist > 0.2) {
          tx = baseX + (dx / dist) * step;
          tz = baseZ + (dz / dist) * step;
        }
      }
      c.tx = tx;
      c.tz = clampFaceoffPost(half, tz);
      faceoffDHold = true;
    } else if (towardPartner && !missed) {
      c.tx = baseX;
      c.tz = clampFaceoffPost(half, baseZ);
      faceoffDHold = true;
    } else if (!holder) {
      const meet = ontoPassPuck(s);
      c.tx = meet.x;
      c.tz = clampFaceoffPost(half, meet.z);
      faceoffDHold = true;
      faceoffDChase = true;
    }
    if (faceoffDHold) {
      shapeHold = false;
      depthHold = false;
      breakoutHold = false;
      rushJoin = false;
      cornerHold = false;
      ozHoldSkate = false;
      netCrash = false;
      loosePassChase = false;
      matePuckChase = false;
      pointReceive = false;
      stickChase = false;
      retrieving = false;
      wallChase = false;
    }
  }
  if (s.id !== world.userId && s.kind !== "goalie" && s.id !== puck.owner && !faceoffDHold) {
    const missed = passClearlyMissed(s);
    const meetPass = passToMe && !missed;
    const chaseLoose =
      missed ||
      (s.side === "home" &&
        !passToMe &&
        !pointReceive &&
        (loosePassChase || nearestHomePassChaser() === s.id));
    if (meetPass || chaseLoose) {
      const meet = ontoPassPuck(s);
      c.tx = meet.x;
      c.tz = meet.z;
      if (chaseLoose) loosePassChase = true;
      cornerHold = false;
      rushJoin = false;
      shapeHold = false;
      depthHold = false;
      breakoutHold = false;
      ozHoldSkate = false;
      netCrash = false;
      wallChase = false;
      retrieving = false;
      openEnd = 0;
      wrapDeep = false;
      if (meetPass || missed) pointReceive = false;
    }
  }
  // After the half-wall and the deep breakout, both of which refuse this carrier.
  // Faceoff hold already won above. A pass chase above also keeps the puck.
  if (
    !faceoffDHold &&
    !wrapDeep &&
    !retrieving &&
    openEnd === 0 &&
    !passToMe &&
    s.id !== puck.owner &&
    s.id !== world.userId &&
    s.kind !== "goalie"
  ) {
    const dotSpot = ownDotBreakoutSpot(s);
    if (dotSpot) {
      c.tx = dotSpot.tx;
      c.tz = dotSpot.tz;
      shapeHold = true;
      depthHold = false;
      breakoutHold = false;
      rushJoin = false;
      cornerHold = false;
      ozHoldSkate = false;
      netCrash = false;
      wallChase = false;
      userPress = null;
    }
  }
  if (
    s.kind === "defense" &&
    s.id !== world.userId &&
    s.id !== puck.owner &&
    !faceoffDHold &&
    !pointReceive &&
    !shapeHold &&
    !depthHold &&
    !matePuckChase
  ) {
    c.tz = clampDefensePost(s, c.tz);
  }
  // Far-side point on a rim: glass first, then just inside the blue.
  // Edited frame 255 is 1.14 m inside the stripe and 0.54 m off the glass.
  // After the pass chase, so a named receive does not drag him down the end wall.
  if (
    rimSide !== 0 &&
    s.side === "home" &&
    s.kind === "defense" &&
    s.id !== world.userId &&
    s.id === selectedRailChaser() &&
    defenseLaneSign(s) === rimSide
  ) {
    const attack = attackDir("home");
    c.tx = attack * (BLUE_X + BLUE_LINE_W * 0.5 + 1.15);
    // 0.54 m off the glass sits outside a carom that has already come inside.
    // Ride the post-bounce z, and stay 1.5–3 m off the wall when the puck is tighter than that.
    const boards = RINK_W / 2;
    const puckOff = boards - Math.abs(world.puck.z);
    // 0.54 m left him on the glass. Stay 1.5–3 m off, or 1.15 m when the puck is not on this wall.
    let inset = 1.15;
    if (Math.sign(world.puck.z) === rimSide && Math.abs(world.puck.z) > 4) {
      inset = Math.min(3, Math.max(1.5, puckOff));
    }
    const tz = rimSide * (boards - inset);
    c.tz = tz;
    pointReceive = true;
    loosePassChase = false;
    matePuckChase = false;
  }
  dLedDrive = false;
  if (
    !faceoffDHold &&
    !wrapDeep &&
    !retrieving &&
    openEnd === 0 &&
    !passToMe &&
    !loosePassChase &&
    !matePuckChase &&
    !stickChase &&
    s.id !== puck.owner &&
    s.id !== world.userId &&
    s.kind !== "goalie"
  ) {
    const led = dLedRushSpot(s);
    if (led) {
      c.tx = clampOnsideX(s, led.tx);
      c.tz = led.tz;
      rushSpot = { tx: c.tx, tz: c.tz };
      rushJoin = true;
      shapeHold = true;
      dLedDrive = led.drive;
      ozHoldSkate = false;
      breakoutHold = false;
      cornerHold = false;
      netCrash = false;
      depthHold = false;
      wallChase = false;
      aiLive.ozHold.delete(s.id);
      if (s.kind === "winger") noteWingAim(s.id, c.tx, c.tz);
    }
  }
  const incoming = oppIncoming(s.side);
  if (
    incoming &&
    !faceoffDHold &&
    !wrapDeep &&
    !retrieving &&
    openEnd === 0 &&
    !passToMe &&
    !loosePassChase &&
    !matePuckChase &&
    !stickChase &&
    s.id !== incoming.id &&
    s.id !== world.userId &&
    s.kind !== "goalie"
  ) {
    const st = defendStackSpot(s, incoming);
    c.tx = st.tx;
    c.tz = st.tz;
    stackHold = true;
    shapeHold = true;
    depthHold = false;
    rushJoin = false;
    breakoutHold = false;
    cornerHold = false;
    netCrash = false;
    wallChase = false;
    ozHoldSkate = false;
    userPress = null;
    if (s.kind === "winger") noteWingAim(s.id, c.tx, c.tz);
  }
  // A side-board carom is met on the post-bounce line, not on the glass anchor.
  if (!faceoffDHold) {
    const caromSpot = caromBoardReceive(s);
    if (caromSpot) {
      c.tx = caromSpot.tx;
      c.tz = caromSpot.tz;
      pointReceive = true;
      loosePassChase = false;
      matePuckChase = false;
      shapeHold = false;
      stackHold = false;
      depthHold = false;
      cornerHold = false;
      breakoutHold = false;
      rushJoin = false;
      ozHoldSkate = false;
      netCrash = false;
      wallChase = false;
      retrieving = false;
      openEnd = 0;
      wrapDeep = false;
      userPress = null;
    }
  }
  if (!faceoffDHold) {
    const wingSpot = homeLwBoardMeet(s);
    const ldSpot = wingSpot ? null : homeLdGlassMeet(s);
    const boardSpot = wingSpot ?? ldSpot;
    if (boardSpot) {
      c.tx = boardSpot.tx;
      c.tz = boardSpot.tz;
      const end = chaseEndAt(boardSpot.tx, boardSpot.tz);
      if (end !== 0) {
        openEnd = end;
        wrapDeep = true;
        retrieving = true;
      }
      pointReceive = true;
      loosePassChase = false;
      matePuckChase = false;
      shapeHold = false;
      stackHold = false;
      depthHold = false;
      cornerHold = false;
      breakoutHold = false;
      rushJoin = false;
      ozHoldSkate = false;
      netCrash = false;
      wallChase = false;
      userPress = null;
    }
  }
  // Named receiver, or the nearest skater when the rail selector found no one.
  // Only while the one-timer and the board pass are both still live, so a
  // cleared latch does not send them and does not change their facing.
  if (!faceoffDHold && s.id === boardOneTimerChaseId() && cpuCanChase(s)) {
    const meet = railInterceptSpot(s);
    if (meet) {
      c.tx = meet.tx;
      c.tz = meet.tz;
    } else {
      const loose = ontoPassPuck(s);
      c.tx = loose.x;
      c.tz = loose.z;
    }
    pointReceive = true;
    loosePassChase = false;
    matePuckChase = false;
    shapeHold = false;
    stackHold = false;
    depthHold = false;
    cornerHold = false;
    breakoutHold = false;
    rushJoin = false;
    ozHoldSkate = false;
    netCrash = false;
    wallChase = false;
    retrieving = false;
    openEnd = 0;
    wrapDeep = false;
    userPress = null;
  }
  // After the rail and the carom. An open one-timer who is not the named
  // receiver still has to skate onto the coast, when that beat staying put.
  if (
    !faceoffDHold &&
    !pointReceive &&
    !retrieving &&
    !wrapDeep &&
    openEnd === 0 &&
    s.id === oneTimerMeetId()
  ) {
    const classic = ontoPassPuck(s);
    const shot =
      world.oneTimerArmed && !receiveShotPlausible(s, classic.x, classic.z)
        ? armedOneTimerPoint(s)
        : null;
    const meet = shot ?? classic;
    const held = clampPassMeet(meet.x, meet.z);
    c.tx = held.tx;
    c.tz = held.tz;
    oneTimerMeet = true;
    shapeHold = false;
    stackHold = false;
    depthHold = false;
    cornerHold = false;
    breakoutHold = false;
    rushJoin = false;
    ozHoldSkate = false;
    netCrash = false;
    wallChase = false;
    loosePassChase = false;
    matePuckChase = false;
  }
  // Named receiver. A board carom sits 2.2 m off the glass and turns him
  // back inside while the puck stays on the rail. Keep the coast intercept
  // and face that point until the pass is missed.
  if (passToMe && !passClearlyMissed(s) && s.id !== world.userId && s.kind !== "goalie") {
    const meet = ontoPassPuck(s);
    c.tx = meet.x;
    c.tz = meet.z;
    pointReceive = false;
    oneTimerMeet = false;
    loosePassChase = false;
    matePuckChase = false;
    shapeHold = false;
    stackHold = false;
    rushJoin = false;
    cornerHold = false;
    breakoutHold = false;
    ozHoldSkate = false;
    netCrash = false;
    wallChase = false;
    retrieving = false;
    openEnd = 0;
    wrapDeep = false;
    const faceX = meet.x - s.x;
    const faceZ = meet.z - s.z;
    if (Math.hypot(faceX, faceZ) > 0.35) {
      s.yaw = turnToward(s.yaw, faceX, faceZ, 8, 0.016);
    } else {
      s.yaw = turnToward(s.yaw, puck.x - s.x, puck.z - s.z, 8, 0.016);
    }
  }
  const meet =
    passToMe ||
    oneTimerMeet ||
    pointReceive ||
    loosePassChase ||
    matePuckChase ||
    retrieving ||
    stickChase ||
    faceoffDChase;
  const avoided = blendCarrierAvoidance(s, c.tx, c.tz, meet);
  c.tx = avoided.tx;
  c.tz = avoided.tz;
  const dx = c.tx - s.x;
  const dz = c.tz - s.z;
  const dist = Math.hypot(dx, dz) || 1;
  let mag = dist < 0.85 ? 0 : dist < 1.7 ? 0.22 : dist < 2.8 ? 0.48 : 0.92;
  let burst = false;
  if (wrapDeep) {
    mag = Math.max(mag, dist < 1.1 ? 0.42 : 0.96);
    burst = true;
  }
  if (!weHave && holder && holder.side === "away" && s.side === "home" && s.id !== world.userId) {
    const inDz = holder.x * own > BLUE_X - 0.55;
    if (inDz && s.kind === "winger") {
      mag = Math.max(mag, dist < 1.2 ? 0.55 : 0.97);
      burst = true;
    }
    if (s.kind === "winger" && rank >= 1 && rank <= 2 && (s.x - holder.x) * attack > 0.2) {
      burst = true;
    }
  }
  if (weHave && s.kind === "winger" && dist > 3.2) mag = Math.max(mag, 0.98);
  if (weHave && s.kind === "winger" && inOz) mag = Math.max(mag, dist < 1.15 ? 0.28 : 0.55);
  if ((weHave || ourPassFlight) && holder && dist < 2.4 && mag > 0.14) {
    s.yaw = turnToward(s.yaw, holder.x - s.x, holder.z - s.z, 1.6, 0.016);
  }
  if (
    !weHave &&
    holder &&
    holder.id === world.userId &&
    rank === 0 &&
    s.kind === "winger" &&
    userPress === "on"
  ) {
    mag = Math.max(mag, 0.95);
  }
  if (
    weHave &&
    holder &&
    holder.side === "home" &&
    s.id !== holder.id &&
    !passToMe &&
    nearestFoe(s).d < 3.2
  ) {
    mag = Math.max(mag, 0.78);
    burst = true;
  }
  if (!holder && s.side === "away" && s.kind !== "defense") {
    const dPuck = Math.hypot(s.x - puck.x, s.z - puck.z);
    if (puck.y < 0.72 && dPuck < 5.2) {
      mag = Math.max(mag, dPuck < 1.35 ? 0.82 : 0.98);
    }
  }
  if (s.side === "home" && s.id !== world.userId) {
    mag *= Math.min(1, weHave ? userMul("off") : userMul("def"));
  }
  if (s.kind === "defense") {
    if (s.side === "home") {
      mag = Math.min(1, Math.max(mag, dist > 2.4 ? 0.97 : mag));
      if (inOz) mag = Math.max(mag, 0.48);
      burst = true;
      if (!weHave && holder && holder.side !== s.side && (s.x - holder.x) * attack > 0.2) {
        burst = true;
      }
    } else if (depthHold) {
      mag = Math.max(mag, dist > 2 ? 0.98 : 0.64);
      burst = true;
    } else if (userPress !== "on" && userPress !== "peel") {
      const join = weHave && holder && holder.x * attackDir(s.side) > BLUE_X - 0.35;
      mag = Math.min(mag, join ? 0.9 : 0.72);
    }
  }
  if (userPress === "on") {
    mag = dist < 0.65 ? 0.62 : 1;
    burst = true;
  } else if (userPress === "peel") {
    mag = dist < 0.75 ? 0.3 : 0.9;
  } else if (userPress === "hold") {
    mag =
      s.kind === "winger"
        ? dist > 5
          ? 0.74
          : Math.min(mag, 0.6)
        : dist > 4
          ? 0.8
          : Math.min(mag, 0.68);
    burst = false;
  }
  if (s.side === "away" && s.id !== world.userId) {
    mag *= Math.min(1, weHave ? cpuMul("off") : cpuMul("def"));
  }
  if (retrieving || openEnd !== 0) {
    const src = holder && openEnd !== 0 ? holder : puck;
    const dPuck = Math.hypot(s.x - src.x, s.z - src.z);
    mag = dPuck < 1.15 ? 0.72 : 1;
  }
  if (userPress === "on" && holder) {
    s.yaw = turnToward(s.yaw, holder.x - s.x, holder.z - s.z, 11, 0.016);
  }
  if (ozHoldSkate) {
    const h = aiLive.ozHold.get(s.id);
    if (h) {
      if (dist < 0.55) {
        h.calm = true;
        if (h.settled <= 0) h.settled = world.time;
      } else if (dist > 1.35) {
        h.calm = false;
        h.settled = 0;
      }
      if (h.calm && dist < 1.05) {
        mag = 0;
        burst = false;
      } else {
        mag = Math.max(mag, dist < 3.2 ? 0.78 : 0.96);
        burst = true;
      }
    }
  }
  if (stickChase) {
    const dPuck = Math.hypot(s.x - puck.x, s.z - puck.z);
    mag = dPuck < 0.9 ? 0.78 : 1;
  }
  if (passToMe && !retrieving) {
    mag = dist < 0.45 ? 0 : dist < 1.15 ? 0.55 : 1;
  }
  if (oneTimerMeet && !passToMe && !retrieving) {
    mag = dist < 0.45 ? 0 : dist < 1.15 ? 0.55 : 1;
  }
  if (matePuckChase && !retrieving) {
    const dPuck = Math.hypot(s.x - puck.x, s.z - puck.z);
    const pace = Math.min(1, s.side === "away" ? cpuMul("def") : userMul("def"));
    mag = (dPuck < 0.35 ? 0.15 : 1) * pace;
    s.yaw = turnToward(s.yaw, puck.x - s.x, puck.z - s.z, 8, 0.016);
  }
  if (loosePassChase && !retrieving) {
    mag = dist < 0.45 ? 0.15 : dist < 1.2 ? 0.62 : 1;
    s.yaw = turnToward(s.yaw, puck.x - s.x, puck.z - s.z, 8, 0.016);
  }
  if (pointReceive && !retrieving) {
    mag = dist < 0.4 ? 0.42 : dist < 1.25 ? 0.7 : 1;
  }
  if (breakoutHold) {
    if (dist < 1.35) {
      mag = 0;
      burst = false;
    } else mag = Math.max(mag, 0.98);
  }
  if (rushJoin && rushSpot && pivot && !retrieving) {
    const behind = (pivot.x - s.x) * attack;
    const heldShort = (rushSpot.tx - c.tx) * attack > 0.35;
    const gap = Math.hypot(rushSpot.tx - s.x, rushSpot.tz - s.z);
    if (!heldShort && gap < 1.55) {
      mag = gap < 0.7 ? 0.22 : 0.38;
      burst = false;
    } else if (behind > aiLive.RUSH_JOIN_BEHIND) {
      mag = 0.98;
      burst = true;
    } else {
      mag = Math.max(mag, 0.86);
      burst = false;
    }
  }
  if (netCrash) {
    mag = Math.max(mag, dist > 2.2 ? 0.98 : 0.6);
    burst = true;
  }
  if (cornerHold && holder && cpuCarrierDallying(holder)) {
    aiLive.cornerCalm.delete(s.id);
    const pace = Math.min(1, cpuMul("off"));
    mag = Math.max(mag, (dist > 1.2 ? 0.86 : 0.45) * pace);
    burst = false;
    cornerSettled = false;
  } else if (cornerHold) {
    const rigid = s.kind === "defense";
    const calmIn = rigid ? 0.55 : 1.05;
    const calmOut = rigid ? 0.95 : 1.9;
    const stopIn = rigid ? 0.75 : 1.4;
    let calm = aiLive.cornerCalm.get(s.id) === 1;
    if (dist < calmIn) calm = true;
    else if (dist > calmOut) calm = false;
    aiLive.cornerCalm.set(s.id, calm ? 1 : 0);
    if (calm && dist < stopIn) {
      mag = 0;
      burst = false;
      cornerSettled = true;
    } else {
      mag = Math.max(mag, dist > 3 ? 0.98 : rigid ? 0.9 : 0.7);
      burst = true;
    }
  }
  if (depthHold) {
    mag = Math.max(mag, dist > 2 ? 0.98 : 0.64);
    burst = true;
  }
  if (boardCutLive(s)) {
    mag = Math.max(mag, dist > 1.5 ? 1 : 0.7);
    burst = true;
  }
  if (shapeHold) {
    const carrier = wallChase && puck.owner !== null ? world.skaters[puck.owner] : null;
    const gap = carrier ? Math.hypot(s.x - carrier.x, s.z - carrier.z) : dist;
    const arrived = wallChase ? gap < 1.15 : dist < 0.75;
    if (arrived && !dLedDrive) {
      mag = 0;
      burst = false;
    } else {
      mag = Math.max(mag, 0.98);
      burst = true;
    }
  }
  if (dLedDrive) {
    mag = Math.max(mag, 0.98);
    burst = true;
  }
  if (stackHold) {
    if (dist > 0.85) mag = Math.max(mag, 0.98);
    burst = true;
  }
  if (faceoffDChase) {
    const dPuck = Math.hypot(s.x - puck.x, s.z - puck.z);
    mag = dPuck < 1.05 ? 0.42 : 0.98;
    burst = true;
    s.yaw = turnToward(s.yaw, puck.x - s.x, puck.z - s.z, 8, 0.016);
  } else if (faceoffDHold) {
    mag = dist < 0.4 ? 0 : dist < 1.25 ? 0.38 : 0.86;
    burst = false;
  }
  if (
    pointReceive &&
    !retrieving &&
    !faceoffDHold &&
    s.kind === "defense" &&
    s.side === "home" &&
    s.id !== world.userId
  ) {
    const offTarget = RINK_W / 2 - Math.abs(c.tz);
    const flight = passFlightLine(s.x, s.z);
    // Off the glass and the puck is still arriving.
    if (
      offTarget > 3.2 &&
      flight.spd > 6 &&
      flight.perp < 4.2 &&
      flight.along > -0.8 &&
      flight.along < 12
    ) {
      burst = true;
      if (dist > 1.8) mag = Math.max(mag, 1);
    }
  }
  const rep = repulsion(s);
  const rw = faceoffDHold
    ? 0.04
    : cornerSettled || shapeHold
      ? 0
      : cornerHold
        ? 0.08
        : openEnd !== 0 || retrieving || stickChase
          ? 0.12
          : passToMe ||
              oneTimerMeet ||
              matePuckChase ||
              loosePassChase ||
              pointReceive ||
              passIntercept
            ? 0.06
            : rushJoin
              ? 0.1
              : ozHoldSkate || breakoutHold
                ? 0
                : userPress === "on"
                  ? 0.05
                  : s.side === "home" && weHave && !passToMe
                    ? 1.15
                    : dist < 2
                      ? 0.55
                      : 1;
  let interceptT: number | null = null;
  let interceptPos: { x: number; z: number } | null = null;
  const meeting =
    passIntercept ||
    oneTimerMeet ||
    pointReceive ||
    passToMe ||
    retrieving ||
    wrapDeep ||
    stickChase ||
    matePuckChase ||
    loosePassChase ||
    faceoffDChase;
  if (meeting) {
    if (passIntercept) {
      const aim = passInterceptAim(s);
      if (aim) interceptPos = { x: aim.tx, z: aim.tz };
    }
    const meet = ontoPassPuck(s);
    if (!interceptPos) interceptPos = { x: meet.x, z: meet.z };
    interceptT = meet.t;
  }
  noteAiTarget(
    s.id,
    c.tx,
    c.tz,
    mag,
    burst,
    looseDecisionReason({
      passIntercept,
      oneTimerMeet,
      pointReceive,
      passToMe,
      retrieving,
      wrapDeep,
      stickChase,
      matePuckChase,
      loosePassChase,
      faceoffDChase,
      faceoffDHold,
      userPress,
      netCrash,
      rushJoin,
      cornerHold,
      shapeHold,
      breakoutHold,
      ozHoldSkate,
      stackHold,
      wallChase,
      depthHold,
      burst,
      dist,
    }),
    interceptT,
    interceptPos,
    markedPrimary || passToMe || (passIntercept && aiLive.passInterceptPrimary === s.id),
  );
  return {
    wx: dx / dist + rep.x * rw,
    wz: dz / dist + rep.z * rw,
    mag,
    burst,
  };
}


type LooseWish = { wx: number; wz: number; mag: number; burst: boolean };


export function looseTimeSinceRelease(): number {
  if (world.puck.owner !== null) return 0;
  const event = Math.max(world.lastPass, world.lastShoot, world.lastHitTime);
  const fresh = event >= 0 && world.time - event <= 1 / 60 + 1e-4;
  let at = aiLive.puckReleasedAt;
  if (at === null) at = event >= 0 ? event : world.time;
  else if (fresh && event > at) at = event;
  return Math.max(0, world.time - at);
}


function looseMag(dist: number): number {
  return dist < 0.85 ? 0 : dist < 1.7 ? 0.22 : dist < 2.8 ? 0.48 : 0.92;
}


export function interceptReachable(s: Skater, x: number, z: number, t: number): boolean {
  if (!(t < 1)) return false;
  const dist = Math.hypot(x - s.x, z - s.z);
  const speed = Math.max(7.5, Math.hypot(s.vx, s.vz));
  return dist <= speed * Math.max(t, 0.12) + 2.2;
}


function holdPrimaryLock(
  s: Skater,
  x: number,
  z: number,
  t: number,
): { x: number; z: number; t: number } {
  const passAt = world.lastPass;
  if (!aiLive.primaryLooseLock || aiLive.primaryLooseLock.id !== s.id || aiLive.primaryLooseLock.passAt !== passAt) {
    aiLive.primaryLooseLock = { id: s.id, passAt, x, z, t };
    return aiLive.primaryLooseLock;
  }
  if (Math.hypot(x - aiLive.primaryLooseLock.x, z - aiLive.primaryLooseLock.z) > 3) {
    aiLive.primaryLooseLock.x = x;
    aiLive.primaryLooseLock.z = z;
    aiLive.primaryLooseLock.t = t;
  }
  return aiLive.primaryLooseLock;
}


function keepAheadOfVelocity(s: Skater, tx: number, tz: number): { x: number; z: number } {
  const sp = Math.hypot(s.vx, s.vz);
  if (sp < 0.45) return { x: tx, z: tz };
  const along = ((tx - s.x) * s.vx + (tz - s.z) * s.vz) / sp;
  if (along >= 0.35) return { x: tx, z: tz };
  const lead = Math.max(4, 0.35 - along);
  const ice = resolveRink(s.x + (s.vx / sp) * lead, s.z + (s.vz / sp) * lead, s.radius);
  return { x: ice.x, z: ice.z };
}


function pointAhead(s: Skater, x: number, z: number): boolean {
  const sp = Math.hypot(s.vx, s.vz);
  if (sp < 0.45) return true;
  return (x - s.x) * s.vx + (z - s.z) * s.vz >= -0.05;
}


function trajectoryAimSamples(): { t: number; x: number; z: number; bounced: boolean }[] {
  const rail = boardRailSamples();
  if (rail && rail.length > 1) {
    const out: { t: number; x: number; z: number; bounced: boolean }[] = [];
    let bounced = false;
    for (let i = 0; i < rail.length; i++) {
      const p = rail[i]!;
      if (p.t > 2 + 1e-6) break;
      if (!bounced && i >= 2) {
        const a = rail[i - 1]!;
        const b = rail[i - 2]!;
        const d1x = a.x - b.x;
        const d1z = a.z - b.z;
        const d2x = p.x - a.x;
        const d2z = p.z - a.z;
        const n1 = Math.hypot(d1x, d1z);
        const n2 = Math.hypot(d2x, d2z);
        if (n1 > 0.05 && n2 > 0.05 && (d1x * d2x + d1z * d2z) / (n1 * n2) < 0.72) bounced = true;
      }
      out.push({ t: p.t, x: p.x, z: p.z, bounced });
    }
    if (out.length > 0) return out;
  }
  return coastProjectedPuck();
}


function aheadOnCorrectSide(s: Skater): { x: number; z: number } {
  const sp = Math.hypot(s.vx, s.vz);
  const puck = world.puck;
  const psp = Math.hypot(puck.vx, puck.vz);
  let dx = 1;
  let dz = 0;
  if (sp > 0.8) {
    dx = s.vx / sp;
    dz = s.vz / sp;
  } else if (psp > 0.4) {
    dx = puck.vx / psp;
    dz = puck.vz / psp;
  }
  const side = Math.sign(s.z) || Math.sign(puck.z) || 1;
  let x = s.x + dx * 6;
  let z = s.z + dz * 6;
  if (z * side < 0) z = side * Math.max(2, Math.abs(s.z));
  const ice = resolveRink(x, z, s.radius);
  return { x: ice.x, z: ice.z };
}


function postBounceOrAhead(s: Skater): { x: number; z: number; t: number } {
  const speed = Math.max(7.5, Math.hypot(s.vx, s.vz));
  for (const p of trajectoryAimSamples()) {
    if (!p.bounced) continue;
    const dist = Math.hypot(p.x - s.x, p.z - s.z);
    if (dist > speed * Math.max(p.t, 0.05) + 1.5) continue;
    if (!pointAhead(s, p.x, p.z)) continue;
    return { x: p.x, z: p.z, t: p.t };
  }
  const ahead = aheadOnCorrectSide(s);
  return { x: ahead.x, z: ahead.z, t: 0.4 };
}


/** Distance was closing, then opened after the puck crossed this skater's x. Latches for the pass. */
function primaryNearMiss(s: Skater): boolean {
  const puck = world.puck;
  const d = Math.hypot(s.x - puck.x, s.z - puck.z);
  const prev = aiLive.loosePuckDist.get(s.id);
  const closing = aiLive.looseClosing.get(s.id) === true;
  const passed = (puck.x - s.x) * puck.vx > 0.15;
  if (prev !== undefined && d > prev + 0.02 && closing && passed) {
    aiLive.looseMissId = s.id;
    aiLive.looseMissPass = world.lastPass;
  }
  aiLive.looseClosing.set(s.id, prev !== undefined && d < prev - 0.015);
  aiLive.loosePuckDist.set(s.id, d);
  return aiLive.looseMissId === s.id && aiLive.looseMissPass === world.lastPass;
}


function looseFramePlan(): LoosePlan {
  if (aiLive.loosePlanFrame === world.time && aiLive.loosePlan) return aiLive.loosePlan;
  aiLive.loosePlanFrame = world.time;
  if (aiLive.primaryLooseLock && aiLive.primaryLooseLock.passAt !== world.lastPass) aiLive.primaryLooseLock = null;
  if (aiLive.looseMissPass !== world.lastPass) {
    aiLive.looseMissId = -1;
    aiLive.looseMissPass = world.lastPass;
    aiLive.loosePuckDist.clear();
    aiLive.looseClosing.clear();
  }
  const rawId = world.puck.owner === null ? world.lastPassTo : null;
  const primary = rawId !== null ? world.skaters[rawId] : undefined;
  const primaryId = primary && primary.kind !== "goalie" ? primary.id : null;
  let nearMiss = false;
  let missAim: { x: number; z: number; t: number } | null = null;
  const skater = primaryId !== null ? world.skaters[primaryId] : undefined;
  if (skater) {
    nearMiss = primaryNearMiss(skater);
    if (nearMiss) missAim = postBounceOrAhead(skater);
  }
  aiLive.loosePlan = { primaryId, timeSince: looseTimeSinceRelease(), nearMiss, missAim };
  return aiLive.loosePlan;
}


/** Read interceptors this frame already chose. Does not plan a new one. */
function looseExtraId(primaryId: number | null): number | null {
  if (aiLive.passInterceptFrame === world.time) {
    if (aiLive.passInterceptPrimary >= 0 && aiLive.passInterceptPrimary !== primaryId)
      return aiLive.passInterceptPrimary;
    for (const id of aiLive.passIntercepts.keys()) {
      if (id !== primaryId) return id;
    }
  }
  if (aiLive.otMeetFrame === world.time && aiLive.otMeetId >= 0 && aiLive.otMeetId !== primaryId) return aiLive.otMeetId;
  if (boardOtChaseFrame === world.time && boardOtChaseId >= 0 && boardOtChaseId !== primaryId)
    return boardOtChaseId;
  return null;
}


function supportOrigin(primary: Skater, plan: LoosePlan): { x: number; z: number } {
  if (plan.nearMiss && plan.missAim) return plan.missAim;
  if (
    aiLive.primaryLooseLock &&
    aiLive.primaryLooseLock.id === primary.id &&
    aiLive.primaryLooseLock.passAt === world.lastPass
  ) {
    return { x: aiLive.primaryLooseLock.x, z: aiLive.primaryLooseLock.z };
  }
  const meet = ontoPassPuck(primary);
  return { x: meet.x, z: meet.z };
}


function supportLaneTarget(s: Skater, px: number, pz: number): { x: number; z: number } {
  const role = s.kind === "defense" ? null : forwardRole(s);
  let sign = 0;
  let meters = 7;
  if (s.kind === "defense") {
    sign = defenseLaneSign(s) || (s.z >= pz ? 1 : -1);
  } else if (role === "left") {
    sign = wingRoleSign(s) || 1;
  } else if (role === "right") {
    sign = wingRoleSign(s) || -1;
  } else if (role === "bumper") {
    sign = wingRoleSign(s) || 1;
    meters = 8;
  } else {
    sign = Math.sign(s.z - pz) || Math.sign(s.z) || 1;
    meters = 6;
  }
  const place = (z: number) => resolveRink(px, z, s.radius);
  let spot = place(pz + sign * meters);
  if (Math.hypot(spot.x - px, spot.z - pz) >= 5.95) return { x: spot.x, z: spot.z };
  for (const dir of [sign, -sign]) {
    for (let m = 6; m <= 8.01; m += 0.5) {
      const tried = place(pz + dir * m);
      if (Math.hypot(tried.x - px, tried.z - pz) >= 5.95) return { x: tried.x, z: tried.z };
    }
  }
  return { x: spot.x, z: spot.z };
}


function steerAt(s: Skater, tx: number, tz: number, mag: number, burst: boolean): LooseWish {
  const dx = tx - s.x;
  const dz = tz - s.z;
  const dist = Math.hypot(dx, dz) || 1;
  const rep = repulsion(s);
  return { wx: dx / dist + rep.x * 0.06, wz: dz / dist + rep.z * 0.06, mag, burst };
}


function steerPrimary(s: Skater, wish: LooseWish, plan: LoosePlan): LooseWish {
  const note = aiLive.aiNotes.get(s.id);
  const claim = exportCanClaim(s);
  const forceBurst = plan.timeSince <= 1 && !claim;
  let tx = note?.hasTarget ? note.targetX : s.x;
  let tz = note?.hasTarget ? note.targetZ : s.z;
  let interceptT = note?.interceptT ?? null;
  let reason = note?.reason ?? "hold";
  let effort = note?.effortSet ? note.effort : wish.mag;
  let replaced = false;
  if (plan.nearMiss && plan.missAim) {
    tx = plan.missAim.x;
    tz = plan.missAim.z;
    interceptT = plan.missAim.t;
    reason = "chase_current";
    replaced = true;
  } else if (
    plan.timeSince < 0.8 &&
    note?.hasTarget &&
    interceptT !== null &&
    interceptReachable(s, tx, tz, interceptT)
  ) {
    const lock = holdPrimaryLock(s, tx, tz, interceptT);
    tx = lock.x;
    tz = lock.z;
    interceptT = lock.t;
    effort = 1;
    reason = Math.hypot(tx - s.x, tz - s.z) > 3 ? "burst_early" : "intercept";
    replaced = true;
  }
  if (s.burst > 0 && !s.backskate && Math.hypot(s.vx, s.vz) > 0.45) {
    const ahead = keepAheadOfVelocity(s, tx, tz);
    if (Math.hypot(ahead.x - tx, ahead.z - tz) > 0.05) {
      tx = ahead.x;
      tz = ahead.z;
      replaced = true;
    }
  }
  const moved =
    !note?.hasTarget ||
    Math.hypot(tx - note.targetX, tz - note.targetZ) > 0.2 ||
    (plan.nearMiss && plan.missAim !== null);
  if (replaced && moved) {
    noteAiTarget(
      s.id,
      tx,
      tz,
      effort,
      forceBurst || wish.burst,
      reason,
      interceptT,
      { x: tx, z: tz },
      true,
    );
    return steerAt(s, tx, tz, wish.mag, wish.burst);
  }
  if (note) {
    note.primary = true;
    if (effort === 1) note.effort = 1;
    if (forceBurst) note.burstRequested = true;
    if (replaced) {
      note.targetX = tx;
      note.targetZ = tz;
      note.reason = reason;
      note.interceptT = interceptT;
      note.interceptX = tx;
      note.interceptZ = tz;
    }
  }
  return wish;
}


function steerSupport(s: Skater, wish: LooseWish, origin: { x: number; z: number }): LooseWish {
  const lane = supportLaneTarget(s, origin.x, origin.z);
  const dist = Math.hypot(lane.x - s.x, lane.z - s.z);
  const mag = looseMag(dist);
  noteAiTarget(s.id, lane.x, lane.z, mag, wish.burst, "support_lane", null, null, false);
  return steerAt(s, lane.x, lane.z, mag, wish.burst);
}


export function thinkAi(s: Skater, dt: number): { wx: number; wz: number; mag: number; burst: boolean } {
  if (periodEndLive() || (s.kind === "goalie" && shootoutWinnerDecided())) {
    if (s.kind === "goalie") {
      integrateSkater(s, 0, 0, 0, false, dt);
      keepInBowl(s);
    }
    return { wx: 0, wz: 0, mag: 0, burst: false };
  }
  if (decidedShootoutShooter(s)) return { wx: 0, wz: 0, mag: 0, burst: false };
  if (s.kind === "goalie") {
    thinkGoalie(s, dt);
    if (!aiHasTarget(s.id)) noteAiWish(s, 0, 0, 0, false, "goalie");
    return { wx: 0, wz: 0, mag: 0, burst: false };
  }
  const drillCpu = cpuDrillShooter();
  if (drillCpu && s.id === drillCpu.id) {
    holdCpuDrillSpot(s);
    if (world.puck.owner === s.id && !world.drillWon && !world.faceoff && !world.stoppage) {
      shootAtNet(s);
    }
    holdCpuDrillSpot(s);
    return { wx: 0, wz: 0, mag: 0, burst: false };
  }
  const bitten = dekeMissWish(s);
  if (bitten) return bitten;
  if (s.dive > 0) return { wx: 0, wz: 0, mag: 0, burst: false };
  if (world.puck.owner === s.id) {
    const wish = thinkCarrier(s);
    if (!aiHasTarget(s.id)) noteAiWish(s, wish.wx, wish.wz, wish.mag, wish.burst, "carry");
    return wish;
  }
  const loose = thinkWithoutPuck(s);
  if (!aiHasTarget(s.id)) noteAiWish(s, loose.wx, loose.wz, loose.mag, loose.burst, "hold");
  return loose;
}


function defendUserCarrier(s: Skater, holder: Skater): void {
  if ((aiLive.pressPeelEnd.get(s.id) ?? -1) > world.time) return;
  const ids = userPressIds(holder);
  if (s.id !== ids.primary && s.id !== ids.second) return;
  const dx = holder.x - s.x;
  const dz = holder.z - s.z;
  const d = Math.hypot(dx, dz);
  const { fx, fz } = heading(s.yaw);
  const ahead = dx * fx + dz * fz;
  if (d > 2.15 || ahead < -0.15) return;
  const blade = stickBlade(s);
  const dBlade = Math.hypot(blade.x - world.puck.x, blade.z - world.puck.z);
  if (dBlade > 1.42) return;
  s.yaw = Math.atan2(-dx, -dz);
  const idle = world.time - world.lastUserActT > 3;
  const hitP = (idle ? 0.36 : 0.11) * (s.kind === "defense" ? 1 : 0.4);
  const hit = simRand() < hitP;
  if (hit) {
    s.hit = 0.42;
    armCheckSwing(s);
    const wind = 0.5;
    const peel = idle ? 0.55 : 0.84;
    aiLive.pressPeelAt.set(s.id, world.time + wind);
    aiLive.pressPeelEnd.set(s.id, world.time + wind + peel);
  } else {
    s.poke = 0.36;
    aiLive.pressPeelAt.set(s.id, world.time + 0.62);
    aiLive.pressPeelEnd.set(s.id, world.time + 0.62);
  }
}


/**
 * Defender on the shot line into the net mouth.
 * Puck (0, 0), mouth (10, 0), defender (5, 1) is 1 m off that line.
 * The attack component of velocity must be above 4.2.
 */
export function shotBlockLane(
  s: Skater,
  puckX: number,
  puckZ: number,
  vx: number,
  attack: number,
): boolean {
  const netX = attack * GOAL_LINE_X;
  if (!(vx * attack > 4.2)) return false;
  const abx = netX - puckX;
  const abz = -puckZ;
  const ab = Math.hypot(abx, abz);
  const lateral =
    ab < 1e-4
      ? Math.hypot(s.x - puckX, s.z - puckZ)
      : Math.abs((s.x - puckX) * abz - (s.z - puckZ) * abx) / ab;
  const depth = (netX - s.x) * attack;
  const puckDepth = (netX - puckX) * attack;
  return lateral <= 1 && depth > 0.25 && depth < 13 && depth < puckDepth;
}


export function cpuDefend(s: Skater): void {
  refreshCpuBackskate(s);
  if (periodEndLive()) return;
  if (decidedShootoutShooter(s)) return;
  if (dekeCommitBlocks(s.id)) {
    disarmDekeBite(s);
    return;
  }
  if (s.id === world.userId || s.kind === "goalie") return;
  if (s.side === "home" && s.kind !== "defense") return;
  if (s.stun > 0.04 || s.struck > 0.18) return;
  if (world.faceoff || world.stoppage) return;
  const puck = world.puck;
  const holder = puck.owner !== null ? world.skaters[puck.owner] : null;
  if (holder && holder.side === s.side) return;

  const shooter = world.lastShooter !== null ? world.skaters[world.lastShooter] : null;
  const sinceShot = world.time - world.lastShoot;
  if (
    !holder &&
    shooter &&
    shooter.side !== s.side &&
    sinceShot < 0.72 &&
    s.dive <= 0 &&
    s.poke <= 0
  ) {
    const attack = attackDir(shooter.side);
    const dPuck = Math.hypot(s.x - puck.x, s.z - puck.z);
    const diveP = s.side === "away" ? 0.48 * cpuMul("def") : userIdle() ? 0.05 : 0.2;
    if (shotBlockLane(s, puck.x, puck.z, puck.vx, attack) && simRand() < diveP) {
      s.dive = 1.5;
      s.poke = 0.52;
      const sp = Math.hypot(s.vx, s.vz);
      if (sp > 0.2) s.yaw = Math.atan2(-s.vx / sp, -s.vz / sp);
      return;
    }
  }

  if (!holder || holder.kind === "goalie") return;
  if (s.poke > 0 || s.hit > 0 || s.dive > 0) return;
  if (holder.id === world.userId && holder.side !== s.side) {
    defendUserCarrier(s, holder);
    return;
  }
  const dx = holder.x - s.x;
  const dz = holder.z - s.z;
  const d = Math.hypot(dx, dz);
  const { fx, fz } = heading(s.yaw);
  const ahead = dx * fx + dz * fz;
  if (d > 2.4 || ahead < -0.35) return;
  s.yaw = Math.atan2(-dx, -dz);
  const def = s.side === "away" ? cpuMul("def") : userIdle() ? 0.32 : 0.7;
  const roll = simRand();
  if (roll < 0.026 * def) {
    s.poke = 0.36;
  } else if (
    s.side === "away" &&
    s.kind === "defense" &&
    world.time - world.lastUserActT >= 2.5 &&
    roll < 0.0032 * def &&
    d < 2.12 &&
    ahead > 0.12
  ) {
    s.hit = 0.42;
    armCheckSwing(s);
  }
}


/**
 * Keep a defender's aim from retreating through the attacking blue line.
 * A target that is still outside is brought up to the shelf so he joins.
 * A target already deeper in the zone is left there.
 */
function holdHomeDefenseX(s: Skater, tx: number): number {
  if (s.kind !== "defense") return tx;
  if (s.id === world.userId || s.id === world.puck.owner) return tx;
  if (world.puck.owner === null && world.puck.x * attackDir(s.side) <= attackingEdge()) return tx;
  if (passClearlyMissed(s)) return tx;
  if (!sideOzPossession(s.side)) return tx;
  const shelf = ozShelfX(s);
  const attack = attackDir(s.side);
  return attack > 0 ? Math.max(tx, shelf) : Math.min(tx, shelf);
}


function clampOnsideX(s: Skater, tx: number): number {
  if (!mustHoldOnside(s)) return tx;
  const attack = attackDir(s.side);
  const cap = attack * (BLUE_X - 0.5);
  return attack > 0 ? Math.min(tx, cap) : Math.max(tx, cap);
}


let boardOtChaseFrame = Number.NaN;

let boardOtChaseId = -1;


/**
 * Who should still skate at a live board one-timer.
 * The named receiver keeps going after the 2.2s tape clock, until the rail
 * has gone past him. Then the defenseman on that side wall goes. An unnamed
 * rim already has the rail chaser. If that selector found nobody, the nearest
 * home skater goes so the puck is not ignored.
 */
export function boardOneTimerChaseId(): number {
  if (boardOtChaseFrame === world.time) return boardOtChaseId;
  boardOtChaseFrame = world.time;
  boardOtChaseId = -1;
  // Teammate chase keeps the 3s cap. A self rim shot may still be live until 3.6s.
  if (!world.oneTimerArmed || !boardPassLoose() || boardOneTimerAge() > aiLive.BOARD_ONE_TIMER_CAP)
    return -1;
  const passer = world.lastPasser !== null ? world.skaters[world.lastPasser] : undefined;
  if (!passer || passer.side !== "home") return -1;
  const samples = boardRailSamples();
  if (world.lastPassTo !== null) {
    const t = world.skaters[world.lastPassTo];
    if (
      t &&
      t.side === "home" &&
      t.kind !== "goalie" &&
      t.id !== passer.id &&
      t.id !== world.userId &&
      samples &&
      !railPuckGonePast(t, samples)
    ) {
      boardOtChaseId = t.id;
      return boardOtChaseId;
    }
  }
  const wall = boardRailDefense();
  if (
    wall &&
    wall.id !== world.userId &&
    cpuCanChase(wall) &&
    samples &&
    !railPuckGonePast(wall, samples)
  ) {
    boardOtChaseId = wall.id;
    return boardOtChaseId;
  }
  if (selectedRailChaser() >= 0) return -1;
  const puck = world.puck;
  let best = -1;
  let bestD = Infinity;
  for (const s of world.skaters) {
    if (s.side !== "home" || s.kind === "goalie" || s.id === world.userId || s.id === passer.id)
      continue;
    if (!cpuCanChase(s)) continue;
    const d = Math.hypot(s.x - puck.x, s.z - puck.z);
    if (d < bestD - 0.001 || (Math.abs(d - bestD) <= 0.001 && (best < 0 || s.id < best))) {
      bestD = d;
      best = s.id;
    }
  }
  boardOtChaseId = best;
  return best;
}


function dekeMissWish(s: Skater): { wx: number; wz: number; mag: number; burst: boolean } | null {
  const c = dekeCommitOf(s.id);
  if (!c) return null;
  disarmDekeBite(s);
  if (c.freeze) {
    s.stun = Math.max(s.stun, c.until - world.time);
    s.vx = 0;
    s.vz = 0;
    return { wx: 0, wz: 0, mag: 0, burst: false };
  }
  const deker = world.skaters[c.deker];
  if (!deker) {
    s.stun = Math.max(s.stun, c.until - world.time);
    s.vx = 0;
    s.vz = 0;
    return { wx: 0, wz: 0, mag: 0, burst: false };
  }
  const toX = deker.x - s.x;
  const toZ = deker.z - s.z;
  const toD = Math.hypot(toX, toZ) || 1;
  const closing = s.vx * (toX / toD) + s.vz * (toZ / toD);
  if (closing > 0) {
    s.vx -= (toX / toD) * closing;
    s.vz -= (toZ / toD) * closing;
  }
  const miss = dekeMissPoint(deker, c, s);
  const dx = miss.x - s.x;
  const dz = miss.z - s.z;
  const dist = Math.hypot(dx, dz) || 1;
  return { wx: dx / dist, wz: dz / dist, mag: 1, burst: false };
}


export type LoosePlan = {
  primaryId: number | null;
  timeSince: number;
  nearMiss: boolean;
  missAim: { x: number; z: number; t: number } | null;
};


function looseDecisionReason(f: {
  passIntercept: boolean;
  oneTimerMeet: boolean;
  pointReceive: boolean;
  passToMe: boolean;
  retrieving: boolean;
  wrapDeep: boolean;
  stickChase: boolean;
  matePuckChase: boolean;
  loosePassChase: boolean;
  faceoffDChase: boolean;
  faceoffDHold: boolean;
  userPress: "on" | "peel" | "hold" | null;
  netCrash: boolean;
  rushJoin: boolean;
  cornerHold: boolean;
  shapeHold: boolean;
  breakoutHold: boolean;
  ozHoldSkate: boolean;
  stackHold: boolean;
  wallChase: boolean;
  depthHold: boolean;
  burst: boolean;
  dist: number;
}): string {
  const early = f.burst && f.dist > 3;
  if (f.passIntercept) return early ? "burst_early" : "intercept_pre_bounce";
  if (f.oneTimerMeet || f.pointReceive || f.passToMe) return early ? "burst_early" : "intercept";
  if (
    f.retrieving ||
    f.wrapDeep ||
    f.stickChase ||
    f.matePuckChase ||
    f.loosePassChase ||
    f.faceoffDChase
  ) {
    return early ? "burst_early" : "chase_current";
  }
  if (f.userPress === "on" || f.userPress === "peel")
    return early ? "burst_early" : "chase_current";
  if (f.userPress === "hold" || f.depthHold) return "gap";
  if (f.faceoffDHold) return "support_lane";
  if (
    f.netCrash ||
    f.rushJoin ||
    f.cornerHold ||
    f.shapeHold ||
    f.breakoutHold ||
    f.ozHoldSkate ||
    f.stackHold ||
    f.wallChase
  ) {
    return early ? "burst_early" : "support_lane";
  }
  return "hold";
}


/** On-ice shooter after the series is over. Do not walk them back to the puck. */
function decidedShootoutShooter(s: Skater): boolean {
  const so = world.shootout;
  return !!so && s.kind !== "goalie" && s.id === so.shooterId && shootoutWinnerDecided();
}
