import { cpuTargetRank } from "./cpu";
import { steppingGhost } from "./drill";
import { simRand } from "./rng";
import { useGame } from "./store";
import { world, type Puck, type Skater } from "./types";
import {
  BOARD_H,
  GOAL_H,
  GOAL_LINE_X,
  GOAL_W,
  GOAL_WHITE_R,
  bounce,
  cageBaseStrike,
  cageDepthAt,
  glassHeightAt,
  reflectBoard,
  resolveRink,
  segmentHitsCage,
  wallTop,
} from "./rink";
import {
  clampCarriedOffset,
  heading,
} from "./physics";
import {
  clampDrillScoreSpeed,
  drillReboundNet,
  drillScoreSoft,
  getDrillEncoreLive,
  getDrillFromPass,
  getDrillNetTouch,
  getDrillPuckFrozen,
  getDrillPuckLive,
  getDrillWinKicked,
  getDrillWinLodged,
  getDrillWinPuck,
  holdDrillPin,
  recycleDrillPuck,
  releaseDrillNetPuck,
  setDrillNetTouch,
  setDrillPassSide,
  setDrillPipeHit,
  settleDrillEncore,
  stepDrillCards,
  stepDrillGhosts,
  stepDrillWinPuck,
  tickDrill,
  tickScrimmage,
} from "./drill";
import {
  tryGoalieCreasePoke,
} from "./goalie";

let bankOtFirstSlot!: { current: any };
let bankOtPassSlot!: { current: any };
let boardBankSlot!: { current: any };
let boardHitStepSlot!: { current: any };
let boardLeavePassSlot!: { current: any };
let boardPassIntentSlot!: { current: any };
let boardRideSlot!: { current: any };
let chargedClearSlot!: { current: any };
let chargedPassPowerSlot!: { current: any };
let chargedSauceSlot!: { current: any };
let diveBlockSeatIdSlot!: { current: any };
let goalieBankLiveSlot!: { current: any };
let heightProfileSlot!: { current: any };
let ironResolvedSlot!: { current: any };
let lineCrossXSlot!: { current: any };
let lineCrossYSlot!: { current: any };
let lineCrossZSlot!: { current: any };
let lineSaveSideSlot!: { current: any };
let meshAbsorbShotSlot!: { current: any };
let meshContactUsedSlot!: { current: any };
let oneTimerRearmOpenSlot!: { current: any };
let passCaromHitSlot!: { current: any };
let passMeetSlot!: { current: any };
let passReleaseAtSlot!: { current: any };
let passReleaseChargeSlot!: { current: any };
let passReleaseIceSlot!: { current: any };
let passSpeedCutForSlot!: { current: any };
let releaseSlot!: { current: any };
let releasePinSlot!: { current: any };
let rimRideSlot!: { current: any };
let sauceFlatNextSlot!: { current: any };
let sauceLandChargeSlot!: { current: any };
let sauceMayLeaveSlot!: { current: any };
let shotIronSlot!: { current: any };
let postMemoKeySlot!: { current: any };
let barMemoKeySlot!: { current: any };
let BASE_IRON_Y!: any;
let CROSSBAR_R!: any;
let PASS_ARRIVE!: any;
let PASS_CHECK_BEFORE!: any;
let PASS_CHECK_CUT!: any;
let PASS_CONE!: any;
let PASS_FULL_HOLD!: any;
let PASS_FULL_MPH!: any;
let PASS_TAP_MPH!: any;
let PLATEAU_FULL_S!: any;
let PLATEAU_PASS_AT!: any;
let PUCK_R!: any;
let SAUCE_BOARD_CLAMP_BELOW!: any;
let SAUCE_FULL_HOLD!: any;
let SAUCE_LOW_Y!: any;
let SAUCE_MODERATE_AT!: any;
let aimIsBoard!: any;
let allowWrapTuck!: any;
let alongWallSide!: any;
let alreadyInCageOrBehind!: any;
let applyGoalieSave!: any;
let attackDir!: any;
let beginGoalBank!: any;
let beginPassSpeedTrack!: any;
let blockDiveBodies!: any;
let blockLaneTouch!: any;
let blockStanceShot!: any;
let blockUprightShot!: any;
let boardPress!: any;
let bounceWallName!: any;
let cageZone!: any;
let cancelOneTimerIfBoardMissed!: any;
let carrierIntoOwnMouth!: any;
let checkOffside!: any;
let clearBoardNear!: any;
let clearShotShape!: any;
let clearShotTrack!: any;
let clearedMouthOnEntry!: any;
let cornerSnipeLive!: any;
let crossedGoalMouth!: any;
let defendingGoalie!: any;
let dropInsideNet!: any;
let ejectFromCage!: any;
let fitCpuSaucer!: any;
let goalieCoversMouth!: any;
let goaliePuckHold!: any;
let goalieShotSide!: any;
let holdMeshRest!: any;
let inCageVolume!: any;
let interceptGoalieFlight!: any;
let keepCarriedPuckSolid!: any;
let keepOwnCageSolid!: any;
let kickGoalieMiss!: any;
let laneBlocked!: any;
let launchGlassRide!: any;
let lineSaveRebound!: any;
let lineSaveWhiff!: any;
let lineTouchAt!: any;
let maybeCreaseDeflect!: any;
let maybeCrowdStoppage!: any;
let maybeRedirect!: any;
let mouthAt!: any;
let mouthTopY!: any;
let nearestBoards!: any;
let nearestFoe!: any;
let noteExportBounce!: any;
let noteLooseBoardHit!: any;
let noteLooseRelease!: any;
let notePuckCollision!: any;
let noteRimTouch!: any;
let noteShootoutContacts!: any;
let noteShotOnGoal!: any;
let onGloveSave!: any;
let onIce!: any;
let overWall!: any;
let passerCheckedAt!: any;
let periodEndLive!: any;
let placeOnWall!: any;
let puckClearsFlatDive!: any;
let puckFullyInNet!: any;
let puckVolumeMaxY!: any;
let rayBoard!: any;
let rearBasePipeStrike!: any;
let reboundCageBase!: any;
let reflectCylinder!: any;
let releasePracticeGoalPuck!: any;
let rememberOnIce!: any;
let sealCageShell!: any;
let sealTopShelf!: any;
let seatDiveBlockContact!: any;
let seatGlassRide!: any;
let seatPuckOnContact!: any;
let segmentCircle!: any;
let settleBoardPass!: any;
let shellAlongLimit!: any;
let shootoutLive!: any;
let shotAtThisNet!: any;
let shotFromOutsideOz!: any;
let spillCheckedPuck!: any;
let stepBoardGlide!: any;
let stepGoalBank!: any;
let stepRimRide!: any;
let stickBlade!: any;
let stopForGoal!: any;
let stripByGoalie!: any;
let teammatesOf!: any;
let tickFrozenPuck!: any;
let tickTopShelfFreeze!: any;
let tryDefendPost!: any;
let tryGoalieSweep!: any;
let tryPickup!: any;
let trySave!: any;
let updateWrapFlag!: any;
let userStickCommitHolds!: any;
let writeRebound!: any;

/** Filled once from sim.ts before the puck is launched. No import cycle. */
export function bindPuckSim(bind: {
  bankOtFirstSlot: { current: any };
  bankOtPassSlot: { current: any };
  boardBankSlot: { current: any };
  boardHitStepSlot: { current: any };
  boardLeavePassSlot: { current: any };
  boardPassIntentSlot: { current: any };
  boardRideSlot: { current: any };
  chargedClearSlot: { current: any };
  chargedPassPowerSlot: { current: any };
  chargedSauceSlot: { current: any };
  diveBlockSeatIdSlot: { current: any };
  goalieBankLiveSlot: { current: any };
  heightProfileSlot: { current: any };
  ironResolvedSlot: { current: any };
  lineCrossXSlot: { current: any };
  lineCrossYSlot: { current: any };
  lineCrossZSlot: { current: any };
  lineSaveSideSlot: { current: any };
  meshAbsorbShotSlot: { current: any };
  meshContactUsedSlot: { current: any };
  oneTimerRearmOpenSlot: { current: any };
  passCaromHitSlot: { current: any };
  passMeetSlot: { current: any };
  passReleaseAtSlot: { current: any };
  passReleaseChargeSlot: { current: any };
  passReleaseIceSlot: { current: any };
  passSpeedCutForSlot: { current: any };
  releaseSlot: { current: any };
  releasePinSlot: { current: any };
  rimRideSlot: { current: any };
  sauceFlatNextSlot: { current: any };
  sauceLandChargeSlot: { current: any };
  sauceMayLeaveSlot: { current: any };
  shotIronSlot: { current: any };
  BASE_IRON_Y: any;
  CROSSBAR_R: any;
  PASS_ARRIVE: any;
  PASS_CHECK_BEFORE: any;
  PASS_CHECK_CUT: any;
  PASS_CONE: any;
  PASS_FULL_HOLD: any;
  PASS_FULL_MPH: any;
  PASS_TAP_MPH: any;
  PLATEAU_FULL_S: any;
  PLATEAU_PASS_AT: any;
  PUCK_R: any;
  SAUCE_BOARD_CLAMP_BELOW: any;
  SAUCE_FULL_HOLD: any;
  SAUCE_LOW_Y: any;
  SAUCE_MODERATE_AT: any;
  aimIsBoard: any;
  allowWrapTuck: any;
  alongWallSide: any;
  alreadyInCageOrBehind: any;
  applyGoalieSave: any;
  attackDir: any;
  beginGoalBank: any;
  beginPassSpeedTrack: any;
  blockDiveBodies: any;
  blockLaneTouch: any;
  blockStanceShot: any;
  blockUprightShot: any;
  boardPress: any;
  bounceWallName: any;
  cageZone: any;
  cancelOneTimerIfBoardMissed: any;
  carrierIntoOwnMouth: any;
  checkOffside: any;
  clearBoardNear: any;
  clearShotShape: any;
  clearShotTrack: any;
  clearedMouthOnEntry: any;
  cornerSnipeLive: any;
  crossedGoalMouth: any;
  defendingGoalie: any;
  dropInsideNet: any;
  ejectFromCage: any;
  fitCpuSaucer: any;
  goalieCoversMouth: any;
  goaliePuckHold: any;
  goalieShotSide: any;
  holdMeshRest: any;
  inCageVolume: any;
  interceptGoalieFlight: any;
  keepCarriedPuckSolid: any;
  keepOwnCageSolid: any;
  kickGoalieMiss: any;
  laneBlocked: any;
  launchGlassRide: any;
  lineSaveRebound: any;
  lineSaveWhiff: any;
  lineTouchAt: any;
  maybeCreaseDeflect: any;
  maybeCrowdStoppage: any;
  maybeRedirect: any;
  mouthAt: any;
  mouthTopY: any;
  nearestBoards: any;
  nearestFoe: any;
  noteExportBounce: any;
  noteLooseBoardHit: any;
  noteLooseRelease: any;
  notePuckCollision: any;
  noteRimTouch: any;
  noteShootoutContacts: any;
  noteShotOnGoal: any;
  onGloveSave: any;
  onIce: any;
  overWall: any;
  passerCheckedAt: any;
  periodEndLive: any;
  placeOnWall: any;
  puckClearsFlatDive: any;
  puckFullyInNet: any;
  puckVolumeMaxY: any;
  rayBoard: any;
  rearBasePipeStrike: any;
  reboundCageBase: any;
  reflectCylinder: any;
  releasePracticeGoalPuck: any;
  rememberOnIce: any;
  sealCageShell: any;
  sealTopShelf: any;
  seatDiveBlockContact: any;
  seatGlassRide: any;
  seatPuckOnContact: any;
  segmentCircle: any;
  settleBoardPass: any;
  shellAlongLimit: any;
  shootoutLive: any;
  shotAtThisNet: any;
  shotFromOutsideOz: any;
  spillCheckedPuck: any;
  stepBoardGlide: any;
  stepGoalBank: any;
  stepRimRide: any;
  stickBlade: any;
  stopForGoal: any;
  stripByGoalie: any;
  teammatesOf: any;
  tickFrozenPuck: any;
  tickTopShelfFreeze: any;
  tryDefendPost: any;
  tryGoalieSweep: any;
  tryPickup: any;
  trySave: any;
  updateWrapFlag: any;
  userStickCommitHolds: any;
  writeRebound: any;
  postMemoKeySlot: { current: any };
  barMemoKeySlot: { current: any };
}): void {
  bankOtFirstSlot = bind.bankOtFirstSlot;
  bankOtPassSlot = bind.bankOtPassSlot;
  boardBankSlot = bind.boardBankSlot;
  boardHitStepSlot = bind.boardHitStepSlot;
  boardLeavePassSlot = bind.boardLeavePassSlot;
  boardPassIntentSlot = bind.boardPassIntentSlot;
  boardRideSlot = bind.boardRideSlot;
  chargedClearSlot = bind.chargedClearSlot;
  chargedPassPowerSlot = bind.chargedPassPowerSlot;
  chargedSauceSlot = bind.chargedSauceSlot;
  diveBlockSeatIdSlot = bind.diveBlockSeatIdSlot;
  goalieBankLiveSlot = bind.goalieBankLiveSlot;
  heightProfileSlot = bind.heightProfileSlot;
  ironResolvedSlot = bind.ironResolvedSlot;
  lineCrossXSlot = bind.lineCrossXSlot;
  lineCrossYSlot = bind.lineCrossYSlot;
  lineCrossZSlot = bind.lineCrossZSlot;
  lineSaveSideSlot = bind.lineSaveSideSlot;
  meshAbsorbShotSlot = bind.meshAbsorbShotSlot;
  meshContactUsedSlot = bind.meshContactUsedSlot;
  oneTimerRearmOpenSlot = bind.oneTimerRearmOpenSlot;
  passCaromHitSlot = bind.passCaromHitSlot;
  passMeetSlot = bind.passMeetSlot;
  passReleaseAtSlot = bind.passReleaseAtSlot;
  passReleaseChargeSlot = bind.passReleaseChargeSlot;
  passReleaseIceSlot = bind.passReleaseIceSlot;
  passSpeedCutForSlot = bind.passSpeedCutForSlot;
  releaseSlot = bind.releaseSlot;
  releasePinSlot = bind.releasePinSlot;
  rimRideSlot = bind.rimRideSlot;
  sauceFlatNextSlot = bind.sauceFlatNextSlot;
  sauceLandChargeSlot = bind.sauceLandChargeSlot;
  sauceMayLeaveSlot = bind.sauceMayLeaveSlot;
  shotIronSlot = bind.shotIronSlot;
  BASE_IRON_Y = bind.BASE_IRON_Y;
  CROSSBAR_R = bind.CROSSBAR_R;
  PASS_ARRIVE = bind.PASS_ARRIVE;
  PASS_CHECK_BEFORE = bind.PASS_CHECK_BEFORE;
  PASS_CHECK_CUT = bind.PASS_CHECK_CUT;
  PASS_CONE = bind.PASS_CONE;
  PASS_FULL_HOLD = bind.PASS_FULL_HOLD;
  PASS_FULL_MPH = bind.PASS_FULL_MPH;
  PASS_TAP_MPH = bind.PASS_TAP_MPH;
  PLATEAU_FULL_S = bind.PLATEAU_FULL_S;
  PLATEAU_PASS_AT = bind.PLATEAU_PASS_AT;
  PUCK_R = bind.PUCK_R;
  SAUCE_BOARD_CLAMP_BELOW = bind.SAUCE_BOARD_CLAMP_BELOW;
  SAUCE_FULL_HOLD = bind.SAUCE_FULL_HOLD;
  SAUCE_LOW_Y = bind.SAUCE_LOW_Y;
  SAUCE_MODERATE_AT = bind.SAUCE_MODERATE_AT;
  aimIsBoard = bind.aimIsBoard;
  allowWrapTuck = bind.allowWrapTuck;
  alongWallSide = bind.alongWallSide;
  alreadyInCageOrBehind = bind.alreadyInCageOrBehind;
  applyGoalieSave = bind.applyGoalieSave;
  attackDir = bind.attackDir;
  beginGoalBank = bind.beginGoalBank;
  beginPassSpeedTrack = bind.beginPassSpeedTrack;
  blockDiveBodies = bind.blockDiveBodies;
  blockLaneTouch = bind.blockLaneTouch;
  blockStanceShot = bind.blockStanceShot;
  blockUprightShot = bind.blockUprightShot;
  boardPress = bind.boardPress;
  bounceWallName = bind.bounceWallName;
  cageZone = bind.cageZone;
  cancelOneTimerIfBoardMissed = bind.cancelOneTimerIfBoardMissed;
  carrierIntoOwnMouth = bind.carrierIntoOwnMouth;
  checkOffside = bind.checkOffside;
  clearBoardNear = bind.clearBoardNear;
  clearShotShape = bind.clearShotShape;
  clearShotTrack = bind.clearShotTrack;
  clearedMouthOnEntry = bind.clearedMouthOnEntry;
  cornerSnipeLive = bind.cornerSnipeLive;
  crossedGoalMouth = bind.crossedGoalMouth;
  defendingGoalie = bind.defendingGoalie;
  dropInsideNet = bind.dropInsideNet;
  ejectFromCage = bind.ejectFromCage;
  fitCpuSaucer = bind.fitCpuSaucer;
  goalieCoversMouth = bind.goalieCoversMouth;
  goaliePuckHold = bind.goaliePuckHold;
  goalieShotSide = bind.goalieShotSide;
  holdMeshRest = bind.holdMeshRest;
  inCageVolume = bind.inCageVolume;
  interceptGoalieFlight = bind.interceptGoalieFlight;
  keepCarriedPuckSolid = bind.keepCarriedPuckSolid;
  keepOwnCageSolid = bind.keepOwnCageSolid;
  kickGoalieMiss = bind.kickGoalieMiss;
  laneBlocked = bind.laneBlocked;
  launchGlassRide = bind.launchGlassRide;
  lineSaveRebound = bind.lineSaveRebound;
  lineSaveWhiff = bind.lineSaveWhiff;
  lineTouchAt = bind.lineTouchAt;
  maybeCreaseDeflect = bind.maybeCreaseDeflect;
  maybeCrowdStoppage = bind.maybeCrowdStoppage;
  maybeRedirect = bind.maybeRedirect;
  mouthAt = bind.mouthAt;
  mouthTopY = bind.mouthTopY;
  nearestBoards = bind.nearestBoards;
  nearestFoe = bind.nearestFoe;
  noteExportBounce = bind.noteExportBounce;
  noteLooseBoardHit = bind.noteLooseBoardHit;
  noteLooseRelease = bind.noteLooseRelease;
  notePuckCollision = bind.notePuckCollision;
  noteRimTouch = bind.noteRimTouch;
  noteShootoutContacts = bind.noteShootoutContacts;
  noteShotOnGoal = bind.noteShotOnGoal;
  onGloveSave = bind.onGloveSave;
  onIce = bind.onIce;
  overWall = bind.overWall;
  passerCheckedAt = bind.passerCheckedAt;
  periodEndLive = bind.periodEndLive;
  placeOnWall = bind.placeOnWall;
  puckClearsFlatDive = bind.puckClearsFlatDive;
  puckFullyInNet = bind.puckFullyInNet;
  puckVolumeMaxY = bind.puckVolumeMaxY;
  rayBoard = bind.rayBoard;
  rearBasePipeStrike = bind.rearBasePipeStrike;
  reboundCageBase = bind.reboundCageBase;
  reflectCylinder = bind.reflectCylinder;
  releasePracticeGoalPuck = bind.releasePracticeGoalPuck;
  rememberOnIce = bind.rememberOnIce;
  sealCageShell = bind.sealCageShell;
  sealTopShelf = bind.sealTopShelf;
  seatDiveBlockContact = bind.seatDiveBlockContact;
  seatGlassRide = bind.seatGlassRide;
  seatPuckOnContact = bind.seatPuckOnContact;
  segmentCircle = bind.segmentCircle;
  settleBoardPass = bind.settleBoardPass;
  shellAlongLimit = bind.shellAlongLimit;
  shootoutLive = bind.shootoutLive;
  shotAtThisNet = bind.shotAtThisNet;
  shotFromOutsideOz = bind.shotFromOutsideOz;
  spillCheckedPuck = bind.spillCheckedPuck;
  stepBoardGlide = bind.stepBoardGlide;
  stepGoalBank = bind.stepGoalBank;
  stepRimRide = bind.stepRimRide;
  stickBlade = bind.stickBlade;
  stopForGoal = bind.stopForGoal;
  stripByGoalie = bind.stripByGoalie;
  teammatesOf = bind.teammatesOf;
  tickFrozenPuck = bind.tickFrozenPuck;
  tickTopShelfFreeze = bind.tickTopShelfFreeze;
  tryDefendPost = bind.tryDefendPost;
  tryGoalieSweep = bind.tryGoalieSweep;
  tryPickup = bind.tryPickup;
  trySave = bind.trySave;
  updateWrapFlag = bind.updateWrapFlag;
  userStickCommitHolds = bind.userStickCommitHolds;
  writeRebound = bind.writeRebound;
  postMemoKeySlot = bind.postMemoKeySlot;
  barMemoKeySlot = bind.barMemoKeySlot;
}

export function puckDrag(): number {
  return useGame.getState().friction;
}
/** Skater shot band. The wrist and slap curve stays inside it. Backhands stay 58–68. */
export const SKATER_SHOT_LO_MPH = 73;
export const SKATER_SHOT_HI_MPH = 105;
/** Goalie shot band, from a tap to a full 1.5s hold. */
export const GOALIE_SHOT_LO_MPH = 55;
export const GOALIE_SHOT_HI_MPH = 87;
/** Pass band. Skaters and goalies use the same 1.5s hold, different ends. */
export const SKATER_PASS_LO_MPH = 55;
export const SKATER_PASS_HI_MPH = 95;
export const GOALIE_PASS_LO_MPH = 45;
export const GOALIE_PASS_HI_MPH = 85;
export const BACKHAND_LO_MPH = 58;
export const BACKHAND_HI_MPH = 68;
/** Added to a skater shot for skate speed. Same term on the hold curve and a wrist. */
export const SHOT_SPEED_ADD_PER_MPS = 0.08;
export const SHOT_SPEED_ADD_CAP_MPH = 1.6;
/** Shot-plant speed kept. Classic and Wings drop half. Skill Stick keeps a fifth. */
export const PLANT_KEEP_SKATE = 0.5;
export const PLANT_KEEP_STICK = 0.2;
export const PUCK_Y = 0.042;

function rejectPuckYank(puck: Puck, prevX: number, prevZ: number): void {
  const d = Math.hypot(puck.x - prevX, puck.z - prevZ);
  const afterSave = world.time - world.goalieSaveT < 0.9;
  const cap = afterSave ? 1.25 : 6.5;
  if (d > cap) {
    puck.x = prevX;
    puck.z = prevZ;
  }
}

export function passChargeMps(holdS: number, goalie = false): number {
  const t = Math.min(1, Math.max(0, holdS / PASS_FULL_HOLD));
  const tap = goalie ? GOALIE_PASS_LO_MPH : PASS_TAP_MPH;
  const full = goalie ? GOALIE_PASS_HI_MPH : PASS_FULL_MPH;
  return (tap + (full - tap) * t) / 2.23694;
}

export function sauceCharge01(holdS: number): number {
  return Math.min(1, Math.max(0, holdS / SAUCE_FULL_HOLD));
}

export function withChargedPass(
  holdS: number,
  saucer: boolean,
  sauceHoldS: number,
  fire: () => void,
  goalie = false,
  clear = false,
): void {
  chargedPassPowerSlot.current = passChargeMps(holdS, goalie);
  chargedSauceSlot.current = saucer ? sauceCharge01(sauceHoldS) : null;
  chargedClearSlot.current = clear;
  try {
    fire();
  } finally {
    chargedPassPowerSlot.current = null;
    chargedSauceSlot.current = null;
    chargedClearSlot.current = false;
  }
}

export function chargedHoriz(vx: number, vz: number): { vx: number; vz: number } {
  // Sauce charge never rescales this. Height reads chargedSauceSlot.current. Speed is the pass hold.
  if (chargedPassPowerSlot.current === null) return { vx, vz };
  const power = chargedPassPowerSlot.current;
  const sp = Math.hypot(vx, vz) || 1;
  const m = power / sp;
  return { vx: vx * m, vz: vz * m };
}

export function tapePower(travel: number, saucer: boolean, cpuGoalie: boolean): number {
  const floor = cpuGoalie ? 12.5 : 15.5;
  const want = cpuGoalie ? 0.72 : 0.5;
  // Pace cap is the old launch. Passes it already delivered firmly stay on it.
  const paceCap = cpuGoalie ? 22 : saucer ? 28 : 24;
  // Reach cap is only for a coast the pace cap would die on, such as goal line to goal line.
  const reachCap = cpuGoalie ? 22 : saucer ? 32 : 30;
  const pace = Math.min(paceCap, Math.max(floor, travel / want));
  const firm = PASS_ARRIVE + puckDrag() * travel;
  if (firm <= pace) return pace;
  return Math.min(reachCap, Math.max(pace, firm));
}

function flightSeconds(travel: number, power: number): number {
  const drag = puckDrag();
  // Zero drag has no coast, so the log form is 0/0. Distance over speed stays finite.
  if (!(drag > 1e-8)) return Math.max(0.16, travel / Math.max(0.5, power));
  const asymptote = Math.max(0.5, power) / drag;
  const reach = Math.min(Math.max(0.2, travel), asymptote * 0.8);
  const cover = (drag * reach) / Math.max(0.5, power);
  if (cover >= 0.97) return Math.max(0.16, reach / Math.max(0.5, power));
  return Math.max(0.16, -Math.log(1 - cover) / drag);
}

function reachPoint(
  ox: number,
  oz: number,
  tx: number,
  tz: number,
  power: number,
): { x: number; z: number; eta: number } {
  const dx = tx - ox;
  const dz = tz - oz;
  const travel = Math.hypot(dx, dz) || 1;
  const asymptote = Math.max(0.5, power) / puckDrag();
  const reach = Math.min(travel, asymptote * 0.8);
  const eta = flightSeconds(reach, power);
  return { x: ox + (dx / travel) * reach, z: oz + (dz / travel) * reach, eta };
}

export function bestPassTarget(from: Skater, ax: number, az: number, requireAim = false): Skater | null {
  const mates = teammatesOf(from);
  if (!mates.length) return null;
  const cpuGoalie = from.kind === "goalie" && from.side !== "home";
  let best: Skater | null = null;
  let bestScore = -Infinity;
  for (const s of mates) {
    const dx0 = s.x - from.x;
    const dz0 = s.z - from.z;
    const dist0 = Math.hypot(dx0, dz0);
    if (dist0 < 0.7) continue;
    const preview = flightSeconds(dist0, tapePower(dist0, false, cpuGoalie));
    const lx = s.x + s.vx * preview - from.x;
    const lz = s.z + s.vz * preview - from.z;
    const distL = Math.hypot(lx, lz) || 1;
    const alignBody = (dx0 * ax + dz0 * az) / dist0;
    const alignLead = (lx * ax + lz * az) / distL;
    const align = Math.max(alignBody, alignLead);
    if (requireAim && align < PASS_CONE) continue;
    const useLead = alignLead >= alignBody;
    const dx = useLead ? lx : dx0;
    const dz = useLead ? lz : dz0;
    const dist = useLead ? distL : dist0;
    const perp = Math.abs(dx * -az + dz * ax);
    const along = dx * ax + dz * az;
    const cover = nearestFoe(s);
    const open = Math.min(6, cover.d);
    const distTerm = dist < 22 ? (dist < 3.2 ? dist * 0.18 : 1.25 - dist * 0.022) : -1.4;
    const cone = align > 0.06 ? align * 18 : align * 0.4;
    const onLine = along > 0.5 && perp < 2.8 ? 10 - perp * 2.2 : 0;
    let score = cone + onLine + distTerm * 2.4 + open * 0.32 + (s.kind === "winger" ? 0.4 : 0);
    if (from.id !== world.userId && from.kind !== "goalie") score += cpuTargetRank(from, s) * 0.85;
    if (score > bestScore) {
      bestScore = score;
      best = s;
    }
  }
  if (requireAim) return best;
  if (best && bestScore > -2) return best;
  let nearest = mates[0]!;
  let nd = Infinity;
  for (const s of mates) {
    const d = Math.hypot(s.x - from.x, s.z - from.z);
    if (d < nd) {
      nd = d;
      nearest = s;
    }
  }
  return nearest;
}

function nearestLaneMate(from: Skater, ax: number, az: number): Skater | null {
  const pool: { s: Skater; perp: number; d: number }[] = [];
  for (const s of teammatesOf(from)) {
    const dx = s.x - from.x;
    const dz = s.z - from.z;
    const along = dx * ax + dz * az;
    if (along < 2 || along > 44) continue;
    const perp = Math.hypot(dx - ax * along, dz - az * along);
    if (perp > 12) continue;
    pool.push({ s, perp, d: Math.hypot(dx, dz) });
  }
  if (!pool.length) return null;
  let minPerp = Infinity;
  for (const row of pool) if (row.perp < minPerp) minPerp = row.perp;
  // Within 0.25 m of the aim line, the closer body keeps the old distance tie-break.
  let best: Skater | null = null;
  let bestD = Infinity;
  for (const row of pool) {
    if (row.perp > minPerp + 0.25) continue;
    if (row.d < bestD) {
      bestD = row.d;
      best = row.s;
    }
  }
  return best;
}

function skaterReach(t: number): number {
  const lag = 0.32;
  if (t <= lag) return 2.2 * t;
  return 2.2 * lag + 8.4 * (t - lag);
}

function laneLanding(
  ox: number,
  oz: number,
  ax: number,
  az: number,
  power: number,
  mate: Skater,
): { x: number; z: number } {
  let bestX = ox + ax * 3;
  let bestZ = oz + az * 3;
  let bestLate = Infinity;
  for (let i = 1; i <= 28; i++) {
    const t = (i / 28) * 1.7;
    const reach = (Math.max(0.5, power) / puckDrag()) * (1 - Math.exp(-puckDrag() * t));
    const x = ox + ax * reach;
    const z = oz + az * reach;
    const late = Math.hypot(x - mate.x, z - mate.z) - skaterReach(t);
    if (late <= 0.2) return { x, z };
    if (late < bestLate) {
      bestLate = late;
      bestX = x;
      bestZ = z;
    }
  }
  return { x: bestX, z: bestZ };
}

export function passOrigin(s: Skater): { x: number; z: number } {
  if (s.kind === "goalie") {
    const attack = attackDir(s.side);
    return { x: s.x + attack * 1.35, z: s.z };
  }
  return stickBlade(s);
}

export function tapePass(s: Skater, mate: Skater, saucer: boolean, receiveY?: number): boolean {
  const blade = passOrigin(s);
  const cpuGoalie = s.kind === "goalie" && s.side !== "home";
  const forced = chargedPassPowerSlot.current;
  const seed = Math.hypot(mate.x - blade.x, mate.z - blade.z) || 1;
  let power = forced ?? tapePower(seed, saucer, cpuGoalie);
  let eta = flightSeconds(seed, power);
  let tx = mate.x;
  let tz = mate.z;
  for (let i = 0; i < 4; i++) {
    tx = mate.x + mate.vx * eta;
    tz = mate.z + mate.vz * eta;
    const travel = Math.hypot(tx - blade.x, tz - blade.z) || 1;
    power = forced ?? tapePower(travel, saucer, cpuGoalie);
    const shot = reachPoint(blade.x, blade.z, tx, tz, power);
    eta = shot.eta;
    tx = shot.x;
    tz = shot.z;
  }
  const dx = tx - blade.x;
  const dz = tz - blade.z;
  const travel = Math.hypot(dx, dz) || 1;
  if (saucer && receiveY !== undefined) {
    const tuned = fitCpuSaucer(travel, receiveY);
    if (!tuned) return false;
    chargedPassPowerSlot.current = passChargeMps(tuned.hold, cpuGoalie);
    chargedSauceSlot.current = sauceCharge01(tuned.sauce);
    power = chargedPassPowerSlot.current;
  }
  launchPass(
    s,
    (dx / travel) * power,
    (dz / travel) * power,
    saucer ? 2.2 : cpuGoalie ? 0.42 : 0.03,
    saucer,
    saucer ? { dist: travel, over: false, bank: false, receiveY } : undefined,
  );
  passMeetSlot.current = { x: tx, z: tz };
  world.lastPassTo = mate.id;
  world.oneTimerUntil = world.time + 2.2;
  world.oneTimerArmed = false;
  world.oneTimerSlap = false;
  world.oneTimerPass = false;
  world.oneTimerSaucer = false;
  return true;
}

export function freeAimToLane(s: Skater, ax: number, az: number, saucer: boolean, keepLane = true): void {
  const from = passOrigin(s);
  // Pass lock off still names the lane mate. Only the puck's direction stays on the aim.
  const lane = nearestLaneMate(s, ax, az);
  const power = chargedPassPowerSlot.current ?? (saucer ? 17.6 : 16.4);
  const spot = lane ? laneLanding(from.x, from.z, ax, az, power, lane) : null;
  if (keepLane && lane && spot) {
    const laneDist = Math.hypot(spot.x - from.x, spot.z - from.z);
    launchPass(
      s,
      ax * power,
      az * power,
      saucer ? 3.4 : 0.06,
      saucer,
      saucer ? { dist: laneDist, over: false, bank: false } : undefined,
    );
  } else {
    launchPass(s, ax * power, az * power, saucer ? 3.4 : 0.06, saucer);
  }
  world.oneTimerArmed = false;
  world.oneTimerSlap = false;
  world.oneTimerPass = false;
  world.oneTimerSaucer = false;
  if (lane && spot) {
    passMeetSlot.current = spot;
    world.lastPassTo = lane.id;
    world.oneTimerUntil = world.time + 2.2;
  } else {
    world.lastPassTo = null;
  }
}

export function launchPuck(s: Skater, vx: number, vz: number, vy = 0): void {
  if (releasePinSlot.current) releasePinSlot.current = false;
  else noteLooseRelease(s);
  rimRideSlot.current = null;
  boardRideSlot.current = null;
  boardBankSlot.current = null;
  boardPassIntentSlot.current = null;
  oneTimerRearmOpenSlot.current = false;
  bankOtFirstSlot.current = -1;
  bankOtPassSlot.current = Number.NaN;
  passCaromHitSlot.current = null;
  clearBoardNear();
  boardLeavePassSlot.current = false;
  overWall.delete(world.puck);
  boardPress.delete(world.puck);
  shotIronSlot.current = null;
  ironResolvedSlot.current = null;
  clearShotShape();
  setDrillPipeHit(false);
  sauceLandChargeSlot.current = -1;
  sauceFlatNextSlot.current = false;
  sauceMayLeaveSlot.current = false;
  heightProfileSlot.current = null;
  const blade = passOrigin(s);
  world.puck.owner = null;
  world.puck.x = blade.x;
  world.puck.z = blade.z;
  world.puck.y = PUCK_Y + Math.max(0, vy * 0.02);
  world.puck.vx = vx;
  world.puck.vz = vz;
  world.puck.vy = vy;
  world.coverT = 0;
  world.reboundSoft = false;
  world.goalieShot = null;
  if (s.kind === "goalie") {
    s.coverPose = 0;
    s.gloveFlash = 0;
  }
}

function checkedPassScale(s: Skater): number {
  const at = passerCheckedAt.get(s.id);
  if (at === undefined) return 1;
  const age = world.time - at;
  if (age < 0 || age > PASS_CHECK_BEFORE) return 1;
  return PASS_CHECK_CUT;
}

type SauceAim = { dist: number; over: boolean; bank: boolean; wall?: number; receiveY?: number };

export function sauceNetY(sauce: number): number {
  // Open ice, including a full charge, stays on this ramp.
  const high = mouthTopY() + 0.78;
  return SAUCE_LOW_Y + sauce * (high - SAUCE_LOW_Y);
}

/** Board plus the pane at this spot. An open bench door does not drop it to the boards. */
export function continuousGlassTop(x: number, z: number): number {
  return BOARD_H + glassHeightAt(x, z);
}

export function pass01FromMps(mps: number, goalie: boolean): number {
  const mph = mps * 2.23694;
  const tap = goalie ? GOALIE_PASS_LO_MPH : PASS_TAP_MPH;
  const full = goalie ? GOALIE_PASS_HI_MPH : PASS_FULL_MPH;
  if (!(full > tap)) return 0;
  return Math.min(1, Math.max(0, (mph - tap) / (full - tap)));
}

/** Flat carry after the rise. 0 s at 50% pass charge, 0.5 s at full. A flick never rides. */
export function plateauSeconds(pass01: number, sauce01: number): number {
  if (sauce01 + 1e-4 < SAUCE_MODERATE_AT) return 0;
  if (pass01 + 1e-4 < PLATEAU_PASS_AT) return 0;
  const u = Math.min(1, Math.max(0, (pass01 - PLATEAU_PASS_AT) / (1 - PLATEAU_PASS_AT)));
  return u * PLATEAU_FULL_S;
}

/**
 * Concave-down rise that reaches peakY with vy = 0, then an optional flat
 * carry, then a concave-down drop. The rise needs no blend into the carry.
 */
export function sampleHeightProfile(profile: HeightProfile, t: number): { y: number; vy: number } {
  const { y0, peakY, grav, riseT, plateauT } = profile;
  const age = Math.max(0, t);
  if (age <= riseT || riseT <= 1e-4) {
    const u = riseT <= 1e-4 ? 0 : age;
    const vy0 = grav * riseT;
    return { y: y0 + vy0 * u - 0.5 * grav * u * u, vy: vy0 - grav * u };
  }
  if (age <= riseT + plateauT) return { y: peakY, vy: 0 };
  const td = age - riseT - plateauT;
  return { y: peakY - 0.5 * grav * td * td, vy: -grav * td };
}

export function buildHeightProfile(
  kind: "sauce" | "glassRide",
  peakY: number,
  grav: number,
  plateauT: number,
): { profile: HeightProfile; vy: number } {
  const g = Math.max(1, grav);
  let y0 = PUCK_Y;
  let riseT = Math.sqrt((2 * Math.max(0.001, peakY - y0)) / g);
  let vy = g * riseT;
  y0 = PUCK_Y + Math.max(0, vy * 0.02);
  riseT = Math.sqrt((2 * Math.max(0.001, peakY - y0)) / g);
  vy = g * riseT;
  y0 = PUCK_Y + Math.max(0, vy * 0.02);
  riseT = Math.sqrt((2 * Math.max(0.001, peakY - y0)) / g);
  vy = g * riseT;
  return {
    profile: { kind, age: 0, y0, peakY: Math.max(y0 + 0.001, peakY), grav: g, riseT, plateauT },
    vy,
  };
}

function inferSauceAim(s: Skater, ax: number, az: number): SauceAim {
  const from = passOrigin(s);
  const hit = rayBoard(from.x, from.z, ax, az, 70);
  // The far end of a length-of-ice aim is not a glass dump. From the defensive
  // zone that used to mark the saucer over, so a short charge still lofted at it.
  const farFlatEnd = !!hit && Math.abs(hit.nx) > 0.92 && hit.dist > 12;
  const board =
    !!hit && !farFlatEnd && (aimIsBoard(from, ax, az, hit) || alongWallSide(from, ax, az) !== null);
  if (board && hit) {
    return {
      dist: Math.max(0.6, hit.dist),
      over: true,
      bank: false,
      wall: continuousGlassTop(hit.x, hit.z),
    };
  }
  const netX = attackDir(s.side) * GOAL_LINE_X;
  if (Math.abs(ax) > 0.15 && (netX - from.x) * ax > 0.4) {
    const dist = (netX - from.x) / ax;
    if (dist > 0.6 && dist < 70) return { dist, over: false, bank: false };
  }
  return { dist: hit ? Math.max(0.6, Math.min(16, hit.dist)) : 10, over: false, bank: false };
}

/** Saucers and clears stay in the rink. Nothing in this releaseSlot.current keeps a crowd arc. */
function cpuKeepsCrowdArc(_s: Skater): boolean {
  return false;
}

/**
 * Height where this flight first meets the boards. Null when it lands on
 * the ice first. Same 60 Hz step as the live puck, so a clear that is still
 * climbing at the glass is not treated as an ice chip.
 */
function boardMeetY(
  x: number,
  z: number,
  vx: number,
  vz: number,
  vy: number,
  grav: number,
): number | null {
  const dt = 1 / 60;
  const damp = Math.exp(-puckDrag() * dt);
  let px = x;
  let pz = z;
  let py = PUCK_Y + Math.max(0, vy) * 0.02;
  let pvx = vx;
  let pvz = vz;
  let pvy = vy;
  for (let i = 0; i < 480; i++) {
    const nx = px + pvx * dt;
    const nz = pz + pvz * dt;
    const ny = py + pvy * dt;
    const nvy = pvy - grav * dt;
    if (resolveRink(nx, nz, 0.09).hit) {
      let lo = 0;
      let hi = 1;
      for (let k = 0; k < 8; k++) {
        const mid = (lo + hi) * 0.5;
        if (resolveRink(px + (nx - px) * mid, pz + (nz - pz) * mid, 0.09).hit) hi = mid;
        else lo = mid;
      }
      const iceT = ny < py ? (PUCK_Y - py) / (ny - py) : 2;
      if (ny <= PUCK_Y && iceT <= hi) return null;
      const xHit = px + (nx - px) * hi;
      const zHit = pz + (nz - pz) * hi;
      const yHit = py + (ny - py) * hi;
      const vyHit = pvy + (nvy - pvy) * hi;
      const w = nearestBoards(xHit, zHit);
      const top = wallTop(w.nx, w.nz, w.x, w.z);
      // The boards keep vy, so a contact under the cap still sails into the seats
      // when the puck is climbing. Count that rise as part of the meet.
      const rise = yHit > BOARD_H && vyHit > 0 ? (vyHit * vyHit) / (2 * Math.max(1, grav)) : 0;
      return yHit + rise > top - 0.25 ? yHit + rise : -1;
    }
    px = nx;
    pz = nz;
    py = ny;
    pvy = nvy;
    if (py <= PUCK_Y) return null;
    pvx *= damp;
    pvz *= damp;
    if (Math.hypot(pvx, pvz) < 0.35) return null;
  }
  return null;
}

/** Highest loft at or below `vy` that meets the glass or the ice, not the seats. */
export function keepShotUnderGlass(
  x: number,
  z: number,
  vx: number,
  vz: number,
  vy: number,
  grav: number,
): number {
  if (vy <= 0) return vy;
  const meet = boardMeetY(x, z, vx, vz, vy, grav);
  if (meet === null || meet < 0) return vy;
  let lo = 0;
  let hi = vy;
  for (let i = 0; i < 14; i++) {
    const mid = (lo + hi) * 0.5;
    const at = boardMeetY(x, z, vx, vz, mid, grav);
    if (at !== null && at > 0) hi = mid;
    else lo = mid;
  }
  return lo;
}

function holdCpuReleaseInRink(s: Skater, vx: number, vz: number, vy: number, grav: number): number {
  if (cpuKeepsCrowdArc(s)) return vy;
  const from = passOrigin(s);
  return keepShotUnderGlass(from.x, from.z, vx, vz, vy, grav);
}

/** Pass launch. A check in the moment before releaseSlot.current cuts this puck only. */
export function launchPass(
  s: Skater,
  vx: number,
  vz: number,
  vy = 0,
  saucer = false,
  sauceAim?: SauceAim,
): void {
  world.oneTimerPass = false;
  world.oneTimerSaucer = false;
  const scaled = chargedHoriz(vx, vz);
  const m = checkedPassScale(s);
  let useVy = vy;
  let sauceCharge = -1;
  let sauceShape: { profile: HeightProfile; vy: number } | null = null;
  // No Select charge still sauces. Goalies were leaving on the flat 2.2 hop.
  // Speed stays whatever the pass already chose. Only the arc is filled in.
  const sauceNow = chargedSauceSlot.current !== null ? chargedSauceSlot.current : saucer && s.kind === "goalie" ? 1 : null;
  if (saucer && sauceNow !== null) {
    sauceCharge = sauceNow;
    const sp = Math.hypot(scaled.vx, scaled.vz) || 1;
    const dirx = scaled.vx / sp;
    const dirz = scaled.vz / sp;
    const grav = 12;
    const from = passOrigin(s);
    const hit = rayBoard(from.x, from.z, dirx, dirz, 80);
    const aim = sauceAim ?? inferSauceAim(s, dirx, dirz);
    const glass = !!aim.over;
    let peakY = sauceNetY(sauceNow);
    if (hit && useGame.getState().sauceBoardClamp) {
      const top = continuousGlassTop(hit.x, hit.z);
      peakY = Math.min(peakY, Math.max(SAUCE_LOW_Y + 0.05, top - SAUCE_BOARD_CLAMP_BELOW));
    }
    // The crest is the same on ice and on a ride. launchGlassRide may add a plateau.
    sauceShape = buildHeightProfile(glass ? "glassRide" : "sauce", peakY, grav, 0);
    useVy = sauceShape.vy;
  }
  if (m < 1) passSpeedCutForSlot.current = world.time;
  const flightGrav = 12;
  const lvy = sauceShape
    ? useVy * m
    : holdCpuReleaseInRink(s, scaled.vx * m, scaled.vz * m, useVy * m, flightGrav);
  launchPuck(s, scaled.vx * m, scaled.vz * m, lvy);
  sauceLandChargeSlot.current = sauceCharge;
  sauceMayLeaveSlot.current = false;
  if (sauceShape) heightProfileSlot.current = sauceShape.profile;
  beginPassSpeedTrack(saucer);
  passReleaseChargeSlot.current =
    chargedPassPowerSlot.current === null ? 0 : pass01FromMps(chargedPassPowerSlot.current, s.kind === "goalie");
  passReleaseAtSlot.current = world.time;
  passReleaseIceSlot.current = !saucer;
}

/**
 * Home goalie has the puck and the user is a skater. Start is not required.
 * Select charges this goalie on the same SAUCE_FULL_HOLD clock as a carrier.
 */

export const POST_HIT_R = 0.11;
/** Past the pipe or the bar by this much, the path is a clear miss and draws no seal. */
export const IRON_DING_MARGIN = 0.28;

type PostContact = { zPost: number; y: number };

export const postMemo = new Map<number, PostContact | null>();

/**
 * Shot path that meets a post, including a high corner.
 * A clear miss outside the pipe returns null.
 * A crossbar that is not on a post is barContact, not this sweep.
 * Same horizontal step as stepPuck so the call and the collision agree.
 */
export function postContact(side: 1 | -1): PostContact | null {
  const puck = world.puck;
  const key = [
    world.time,
    puck.owner ?? -1,
    puck.x,
    puck.y,
    puck.z,
    puck.vx,
    puck.vy,
    puck.vz,
    world.lastShoot,
    world.lastShooter ?? -1,
    world.lastPass,
    world.reboundSoft ? 1 : 0,
  ].join("|");
  if (key !== postMemoKeySlot.current) {
    postMemoKeySlot.current = key;
    postMemo.clear();
  }
  if (postMemo.has(side)) return postMemo.get(side) ?? null;
  const hit = findPostContact(side);
  postMemo.set(side, hit);
  return hit;
}

function findPostContact(side: 1 | -1): PostContact | null {
  const puck = world.puck;
  if (puck.owner !== null || world.whistle || world.stoppage || world.goalBank) return null;
  if (!shotAtThisNet(side) || puck.vx * side < 4.5) return null;
  const mouth = side * GOAL_LINE_X;
  const along0 = (mouth - puck.x) * side;
  if (along0 < -0.25 || along0 > 48) return null;
  let x = puck.x;
  let y = puck.y;
  let z = puck.z;
  let vx = puck.vx;
  let vy = puck.vy;
  let vz = puck.vz;
  const hw = GOAL_W / 2;
  const dt = 1 / 60;
  const steps = Math.min(150, Math.ceil(along0 / Math.max(3, puck.vx * side) / dt) + 8);
  const soft = world.reboundSoft;
  for (let i = 0; i < steps; i++) {
    const px = x;
    const py = y;
    const pz = z;
    x += vx * dt;
    z += vz * dt;
    y += vy * dt;
    vy -= 12 * dt;
    if (y <= PUCK_Y) {
      y = PUCK_Y;
      if (soft) {
        if (vy < 0) vy *= -0.06;
        if (Math.abs(vy) < 0.55) vy = 0;
        vx *= 0.62;
        vz *= 0.62;
      } else {
        if (vy < 0) vy *= -0.28;
        if (Math.abs(vy) < 0.4) vy = 0;
      }
    }
    const damp = Math.exp((soft ? -1.85 : -puckDrag()) * dt);
    vx *= damp;
    vz *= damp;
    for (const zPost of [hw, -hw]) {
      const swept = segmentCircle(px, pz, x, z, mouth, zPost, POST_HIT_R);
      if (!swept) continue;
      const yHit = py + (y - py) * swept.t;
      if (yHit > GOAL_H + 0.08 || yHit < -0.02) continue;
      return { zPost, y: yHit };
    }
    if ((px - mouth) * side < 0.2 && (x - mouth) * side > 0.28) break;
    if (Math.hypot(vx, vz) < 2.2) break;
  }
  return null;
}

type BarContact = { z: number; y: number };

export const barMemo = new Map<number, BarContact | null>();

/**
 * Shot path that meets the crossbar.
 * A path already clear of the bar returns null. A near miss still seals.
 * Same step as findPostContact and stepPuck. A post is not this sweep.
 */
export function barContact(side: 1 | -1): BarContact | null {
  const puck = world.puck;
  const key = [
    world.time,
    puck.owner ?? -1,
    puck.x,
    puck.y,
    puck.z,
    puck.vx,
    puck.vy,
    puck.vz,
    world.lastShoot,
    world.lastShooter ?? -1,
    world.lastPass,
    world.reboundSoft ? 1 : 0,
  ].join("|");
  if (key !== barMemoKeySlot.current) {
    barMemoKeySlot.current = key;
    barMemo.clear();
  }
  if (barMemo.has(side)) return barMemo.get(side) ?? null;
  const hit = findBarContact(side);
  barMemo.set(side, hit);
  return hit;
}

function findBarContact(side: 1 | -1): BarContact | null {
  const puck = world.puck;
  if (puck.owner !== null || world.whistle || world.stoppage || world.goalBank) return null;
  if (!shotAtThisNet(side) || puck.vx * side < 4.5) return null;
  const mouth = side * GOAL_LINE_X;
  const along0 = (mouth - puck.x) * side;
  if (along0 < -0.25 || along0 > 48) return null;
  let x = puck.x;
  let y = puck.y;
  let z = puck.z;
  let vx = puck.vx;
  let vy = puck.vy;
  let vz = puck.vz;
  const hw = GOAL_W / 2;
  const dt = 1 / 60;
  const steps = Math.min(150, Math.ceil(along0 / Math.max(3, puck.vx * side) / dt) + 8);
  const soft = world.reboundSoft;
  const barRad = CROSSBAR_R + PUCK_R;
  for (let i = 0; i < steps; i++) {
    const px = x;
    const py = y;
    const pz = z;
    x += vx * dt;
    z += vz * dt;
    y += vy * dt;
    vy -= 12 * dt;
    if (y <= PUCK_Y) {
      y = PUCK_Y;
      if (soft) {
        if (vy < 0) vy *= -0.06;
        if (Math.abs(vy) < 0.55) vy = 0;
        vx *= 0.62;
        vz *= 0.62;
      } else {
        if (vy < 0) vy *= -0.28;
        if (Math.abs(vy) < 0.4) vy = 0;
      }
    }
    const damp = Math.exp((soft ? -1.85 : -puckDrag()) * dt);
    vx *= damp;
    vz *= damp;
    const swept = segmentCircle(px, py, x, y, mouth, GOAL_H, barRad);
    if (swept) {
      const zHit = pz + (z - pz) * swept.t;
      if (Math.abs(zHit) <= hw + 0.02) return { z: zHit, y: GOAL_H };
    }
    if ((px - mouth) * side < 0.2 && (x - mouth) * side > 0.28) break;
    if (Math.hypot(vx, vz) < 2.2) break;
  }
  return null;
}

const BOARD_SLIDE_VN = 0.75;
/** Fraction of along-boards speed kept on a live board bounce. Normal restitution stays in reflectBoard. */
const BOARD_TANGENT_KEEP = 0.65;

function sameBoardPress(puck: Puck, nx: number, nz: number): boolean {
  const prev = boardPress.get(puck);
  if (!prev) return false;
  return prev.nx * nx + prev.nz * nz > 0.35;
}

function releaseBoardPress(puck: Puck): void {
  const prev = boardPress.get(puck);
  if (!prev) return;
  const w = nearestBoards(puck.x, puck.z);
  const vn = puck.vx * prev.nx + puck.vz * prev.nz;
  // The collision skin sits about 0.09 inside the glass. A slide stays there.
  // A center that has come off the wall, or is heading back onto the ice, is the next hit.
  if (w.dist > 0.45 || (w.dist > 0.2 && vn < -0.5)) boardPress.delete(puck);
}

export function containPuckBoards(puck: Puck): boolean {
  const hit = resolveRink(puck.x, puck.z, 0.09);
  if (!hit.hit) {
    overWall.delete(puck);
    releaseBoardPress(puck);
    return false;
  }
  if (puck.y > wallTop(hit.nx, hit.nz, hit.x, hit.z) || overWall.has(puck)) {
    overWall.add(puck);
    boardPress.delete(puck);
    return false;
  }
  // A glass ride joins the rail instead of bouncing. Height stays on the profile.
  if (puck === world.puck && boardRideSlot.current?.glass && heightProfileSlot.current) {
    const seating = boardRideSlot.current.phase === "seek";
    if (seating) {
      boardRideSlot.current.phase = "glide";
      noteRimTouch();
    }
    const stayed = seatGlassRide(boardRideSlot.current.dir, boardRideSlot.current.speed);
    if (stayed) {
      if (seating) noteExportBounce(bounceWallName(hit.nx, hit.nz), puck.x, puck.z);
      return false;
    }
  }
  if (
    !steppingGhost &&
    getDrillFromPass() &&
    world.drillShot &&
    Math.abs(hit.nz) >= Math.abs(hit.nx)
  ) {
    setDrillPassSide(true);
  }
  puck.x = hit.x;
  puck.z = hit.z;
  const vx0 = puck.vx;
  const vz0 = puck.vz;
  const vn = vx0 * hit.nx + vz0 * hit.nz;
  const pressed = sameBoardPress(puck, hit.nx, hit.nz);
  const along = Math.hypot(vx0 - vn * hit.nx, vz0 - vn * hit.nz);
  // A corner skim still has a small outward part. It is not a bank, and stopping
  // the swept step there cuts a fast ride down to a single slice.
  const skim = along > 8 && vn < along * 0.4;
  let haltStep = false;
  if (vn > BOARD_SLIDE_VN && !pressed && !skim) {
    const b = reflectBoard(vx0, vz0, hit.nx, hit.nz);
    const vnOut = b.vx * hit.nx + b.vz * hit.nz;
    const tx = b.vx - vnOut * hit.nx;
    const tz = b.vz - vnOut * hit.nz;
    puck.vx = BOARD_TANGENT_KEEP * tx + vnOut * hit.nx;
    puck.vz = BOARD_TANGENT_KEEP * tz + vnOut * hit.nz;
    haltStep = true;
    // A carried overlap, a windup, or a shot is not a pass carom.
    // A loose pass records the hit. Only a real turn becomes a bank.
    if (puck === world.puck && puck.owner === null) {
      noteLooseBoardHit(vx0, vz0, puck.vx, puck.vz, hit.nx, hit.nz, vn);
      boardHitStepSlot.current = true;
      noteExportBounce(bounceWallName(hit.nx, hit.nz), puck.x, puck.z);
    }
  } else if (vn > 0) {
    puck.vx -= vn * hit.nx;
    puck.vz -= vn * hit.nz;
    if (puck === world.puck && puck.owner === null && !pressed) {
      noteLooseBoardHit(vx0, vz0, puck.vx, puck.vz, hit.nx, hit.nz, vn);
      boardHitStepSlot.current = true;
      noteExportBounce(bounceWallName(hit.nx, hit.nz), puck.x, puck.z);
    }
  }
  boardPress.set(puck, { nx: hit.nx, nz: hit.nz });
  // A saucer that stays under the wall pops up the glass instead of sliding along it.
  if (useGame.getState().shotKind === "saucer" && puck.y > BOARD_H + 0.25) {
    const room = wallTop(hit.nx, hit.nz, hit.x, hit.z) - 0.18 - puck.y;
    if (room > 0.08) {
      const pop = Math.min(2.6, room * 1.35);
      if (puck.vy < pop) puck.vy = pop;
    }
  }
  // A saucer has to come down inside the rink.
  if (!sauceMayLeaveSlot.current && useGame.getState().shotKind === "saucer" && puck.vy > 0) {
    const top = wallTop(hit.nx, hit.nz, hit.x, hit.z);
    const g = 12;
    const room = top - 0.35 - puck.y;
    puck.vy = room <= 0 ? 0 : Math.min(puck.vy, Math.sqrt(2 * g * room));
  }
  const again = resolveRink(puck.x, puck.z, 0.09);
  if (again.hit && puck.y <= wallTop(again.nx, again.nz, again.x, again.z)) {
    puck.x = again.x;
    puck.z = again.z;
  }
  return haltStep;
}

export function bouncePuckCage(puck: Puck, prevX: number, prevZ: number, prevY: number): void {
  meshContactUsedSlot.current = false;
  const hw = GOAL_W / 2;
  const pr = 0.11;
  const soft = drillScoreSoft(puck);
  for (const side of [1, -1] as const) {
    if (world.whistle === "goal") {
      const scoring: 1 | -1 =
        world.goalSide === "home" ? world.homeAttack : (-world.homeAttack as 1 | -1);
      if (side !== scoring) continue;
    }
    const mouth = side * GOAL_LINE_X;
    if (Math.abs(puck.x - mouth) > 4.2 && Math.abs(prevX - mouth) > 4.2) continue;
    const iceDepth = Math.max(0.08, cageDepthAt(puck.z, 0));
    const along = (puck.x - mouth) * side;
    const prevAlong = (prevX - mouth) * side;
    const inFoot = along > -0.1 && along < iceDepth + 0.14 && Math.abs(puck.z) < hw + 0.12;
    let shellSealed = false;
    // Past the goal line and outside the mouth. The open mouth is the only way in.
    const prevDepth = cageDepthAt(prevZ, Math.min(Math.max(prevY, 0), GOAL_H));
    const startedOutside =
      prevAlong > 0.04 &&
      (Math.abs(prevZ) >= hw || prevAlong > Math.max(0.05, prevDepth) - 0.02);
    if (startedOutside && sealCageShell(puck, side, prevX, prevY, prevZ, soft)) shellSealed = true;

    for (const zPost of [hw, -hw]) {
      if (shellSealed) break;
      const prevDist = Math.hypot(prevX - mouth, prevZ - zPost);
      const shotHere = !world.whistle && shotAtThisNet(side);
      const swept = shotHere ? segmentCircle(prevX, prevZ, puck.x, puck.z, mouth, zPost, pr) : null;
      const dx = puck.x - mouth;
      const dz = puck.z - zPost;
      const dist = Math.hypot(dx, dz);
      const yHit = swept ? prevY + (puck.y - prevY) * swept.t : puck.y;
      const endpoint = dist < pr && dist > 1e-6 && puck.y < GOAL_H + 0.08;
      const sweptHit = !!swept && yHit <= GOAL_H + 0.08 && yHit >= -0.02;
      if (!endpoint && !sweptHit) continue;
      // A pass can finish inside this fat cylinder after crossing the goal line
      // outside the post. Skinning that exit and returning skips the shell.
      if (!sweptHit && prevAlong <= 0 && along > 0 && puck.x !== prevX) {
        const tMouth = (mouth - prevX) / (puck.x - prevX);
        const hz = prevZ + (puck.z - prevZ) * tMouth;
        if (tMouth >= 0 && tMouth <= 1 && Math.abs(hz) > hw) continue;
      }
      noteExportBounce(zPost >= 0 ? "post+" : "post-", mouth, zPost);
      if (goalieBankLiveSlot.current) {
        const into = world.goalieShot === "score";
        const inward = -Math.sign(zPost || 1);
        const sp = Math.hypot(puck.vx, puck.vz) || 8;
        if (into) {
          puck.x = mouth - side * 0.06;
          puck.z = zPost + inward * (POST_HIT_R + 0.18);
          puck.y = Math.max(PUCK_Y, Math.min(puck.y, GOAL_H - 0.08));
          puck.vx = side * Math.abs(sp);
          puck.vz = inward * Math.min(2.2, sp * 0.12);
          return;
        }
        puck.x = mouth - side * 0.16;
        puck.z = zPost - inward * (POST_HIT_R + 0.4);
        puck.y = Math.max(PUCK_Y, Math.min(puck.y, 0.45));
        puck.vx = side * Math.abs(sp) * 0.25;
        puck.vz = -inward * Math.abs(sp) * 0.55;
        world.goalieShot = null;
        goalieBankLiveSlot.current = false;
        return;
      }
      const yContact = sweptHit && swept ? yHit : puck.y;
      const goingIn = (puck.x - prevX) * side > 0 && puck.vx * side > 0.2;
      const farPostEarly =
        world.lastShotCornerSide !== 0 && Math.sign(zPost) !== Math.sign(world.lastShotCornerSide);
      if (
        yContact < GOAL_H &&
        !steppingGhost &&
        sweptHit &&
        prevDist > pr &&
        goingIn &&
        !(cornerSnipeLive() && farPostEarly) &&
        shotHere
      ) {
        if (tryDefendPost(puck, side, zPost, Math.max(PUCK_Y, Math.min(yContact, GOAL_H - 0.08))))
          return;
      }
      let cx: number;
      let cz: number;
      let nx: number;
      let nz: number;
      if (sweptHit && swept) {
        cx = swept.x;
        cz = swept.y;
        nx = swept.nx;
        nz = swept.ny;
      } else {
        nx = dx / dist;
        nz = dz / dist;
        cx = mouth + nx * pr;
        cz = zPost + nz * pr;
      }
      reflectCylinder(puck, side, cx, yContact, cz, nx, 0, nz, soft ? 0.08 : 0.32, shotHere);
      sealTopShelf(puck, prevX, prevY, prevZ, soft);
      return;
    }

    const onIce = puck.y <= BASE_IRON_Y || prevY <= BASE_IRON_Y;
    const a0 = (prevX - mouth) * side;
    const a1 = (puck.x - mouth) * side;
    let baseStrike = onIce ? cageBaseStrike(a0, prevZ, a1, puck.z) : null;
    if (!baseStrike && onIce) baseStrike = rearBasePipeStrike(a0, prevY, prevZ, a1, puck.y, puck.z);
    if (baseStrike) {
      reboundCageBase(puck, side, baseStrike);
      shellSealed = true;
    } else if (!startedOutside && sealCageShell(puck, side, prevX, prevY, prevZ, soft)) shellSealed = true;

    for (const zWall of [hw, -hw] as const) {
      if (shellSealed) break;
      // Behind the base the boundary is the curved frame, not a flat wall on the post line.
      const depthHere = Math.max(iceDepth, cageDepthAt(prevZ, 0));
      if (along > depthHere - 0.04 && prevAlong > cageDepthAt(prevZ, 0) - 0.02) continue;
      const yNow = Math.max(0, Math.min(puck.y, GOAL_H));
      const yWas = Math.max(0, Math.min(prevY, GOAL_H));
      const surfNow = yNow <= GOAL_WHITE_R * 2 + PUCK_R ? 0 : yNow;
      const surfWas = yWas <= GOAL_WHITE_R * 2 + PUCK_R ? 0 : yWas;
      const shellNow = cageDepthAt(puck.z, surfNow);
      const shellWas = cageDepthAt(prevZ, surfWas);
      if (shellNow > 0.05 && along > shellNow) continue;
      if (shellWas > 0.05 && prevAlong > shellWas) continue;
      const xIn = inFoot || (prevAlong > -0.1 && prevAlong < iceDepth + 0.14);
      if (!xIn) continue;
      if (puck.y > GOAL_H + 0.08 && prevY > GOAL_H + 0.08) continue;
      if ((prevZ - zWall) * (puck.z - zWall) > 0 || prevZ === puck.z) continue;
      const fromOut = Math.abs(prevZ) > hw;
      const nz = Math.sign(zWall) || 1;
      const nowInMouth = along > 0 && along < iceDepth && Math.abs(puck.z) <= hw && puck.y < GOAL_H;
      const goingIn = Math.sign(puck.vx) === side;
      const farSide = world.lastShotCornerSide !== 0 && puck.z * world.lastShotCornerSide <= 0.12;
      if (
        fromOut &&
        world.goalieShot === "out" &&
        goalieShotSide(side) &&
        (nowInMouth || (cornerSnipeLive() && goingIn && puck.y < GOAL_H && farSide))
      ) {
        kickGoalieMiss(puck, side, zWall, false);
        return;
      } else if (
        fromOut &&
        (nowInMouth || (cornerSnipeLive() && goingIn && puck.y < GOAL_H && farSide))
      ) {
        puck.z = zWall - nz * 0.1;
        if (!soft && puck.vx * side < 0) {
          const cap = Math.hypot(puck.vx, puck.vy, puck.vz);
          puck.vx = side * Math.min(cap * 0.35, Math.abs(puck.vx));
        }
      } else if (fromOut) {
        puck.z = zWall + nz * 0.12;
        const cap = Math.hypot(puck.vx, puck.vy, puck.vz);
        const into = puck.vz * -nz;
        const vz = into > 0 ? puck.vz - 1.22 * into * -nz : puck.vz;
        if (meshAbsorbShotSlot.current) writeRebound(puck, puck.vx * 0.35, puck.vy * 0.2, vz, cap * 0.25);
        else {
          const b = bounce(puck.vx, vz, 0, -nz, soft ? 0.08 : 0.3);
          puck.vx = b.vx;
          puck.vz = b.vz;
        }
      } else {
        puck.z = zWall - nz * 0.1;
        const b = bounce(puck.vx, puck.vz, 0, nz, soft ? 0.08 : 0.26);
        puck.vx = b.vx;
        puck.vz = b.vz;
      }
    }

    if (world.whistle !== "goal" && !world.goalBank) {
      const barRad = CROSSBAR_R + PUCK_R;
      const barHit =
        Math.abs(puck.z) <= hw + barRad || Math.abs(prevZ) <= hw + barRad
          ? segmentCircle(prevX, prevY, puck.x, puck.y, mouth, GOAL_H, barRad)
          : null;
      const barZ = barHit ? prevZ + (puck.z - prevZ) * barHit.t : 0;
      if (barHit && Math.abs(barZ) <= hw + 0.02) {
        reflectCylinder(
          puck,
          side,
          barHit.x,
          barHit.y,
          barZ,
          barHit.nx,
          barHit.ny,
          0,
          soft ? 0.08 : 0.32,
          !world.whistle && shotAtThisNet(side),
        );
        sealTopShelf(puck, prevX, prevY, prevZ, soft);
        return;
      } else if (
        !soft &&
        along > 0.02 &&
        along < Math.max(0.08, cageDepthAt(puck.z, GOAL_H)) + 0.05 &&
        Math.abs(puck.z) < hw &&
        puck.y > GOAL_H + 0.02 &&
        Math.hypot(puck.vx, puck.vz, puck.vy) < 1.35
      ) {
        if (puck.vy > 0) puck.vy *= -0.15;
        puck.vx *= 0.55;
        puck.vz *= 0.55;
      }
    }

    if (!steppingGhost && shotIronSlot.current && !world.whistle && shotAtThisNet(side) && prevX !== puck.x) {
      const crossedIn = (prevX - mouth) * side < 0 && (puck.x - mouth) * side >= 0;
      if (crossedIn) {
        const span = puck.x - prevX || 1;
        const t = (mouth - prevX) / span;
        const zAt = prevZ + (puck.z - prevZ) * t;
        const yAt = prevY + (puck.y - prevY) * t;
        // At or above the bar the cylinder reflection already ran. Do not seat the puck in.
        if (yAt < GOAL_H && shotIronSlot.current.kind === "post") {
          const zPost = Math.sign(shotIronSlot.current.z || 1) * hw;
          if (Math.abs(zAt - zPost) <= 0.55) {
            const yHit = Math.max(PUCK_Y, Math.min(yAt, GOAL_H - 0.1));
            if (tryDefendPost(puck, side, zPost, yHit)) return;
          }
        }
        shotIronSlot.current = null;
      }
    }

    if (world.whistle === "goal" && puck.y < GOAL_H + 0.02) {
      const cameIn = cageZone(side, prevX, prevY, prevZ) === "in";
      const now = cageZone(side, puck.x, puck.y, puck.z);
      if (cameIn && (now === "behind" || now === "wide")) {
        const zKeep = Math.max(-(hw - 0.08), Math.min(hw - 0.08, puck.z));
        const lim = shellAlongLimit(zKeep, Math.min(puck.y, GOAL_H));
        puck.z = zKeep;
        puck.x = mouth + side * Math.max(0.08, lim - 0.08);
        const cap = Math.hypot(puck.vx, puck.vy, puck.vz);
        if (puck.vx * side > 0) {
          if (puckFullyInNet(puck.x, puck.y, puck.z)) {
            puck.vx = -side * Math.min(cap, Math.abs(puck.vx)) * 0.22;
            puck.vz *= 0.35;
          } else {
            writeRebound(puck, -side * cap * 0.22, puck.vy * 0.2, puck.vz * 0.35, cap * 0.25);
          }
        }
      }
    }
  }
  sealTopShelf(puck, prevX, prevY, prevZ, soft);
  if (soft) clampDrillScoreSpeed(puck);
  // Scored puck, every frame. The cameIn gate above only pulls z on the step
  // that leaves "in", and it parks 2cm inside this skin without touching a
  // lateral vz. A later wide step would otherwise keep 10–23 m/s.
  if (world.whistle === "goal") {
    const scoring: 1 | -1 =
      world.goalSide === "home" ? world.homeAttack : (-world.homeAttack as 1 | -1);
    const mouth = scoring * GOAL_LINE_X;
    if (Math.abs(puck.x - mouth) < 2.5 && puck.y < GOAL_H + 0.1) {
      const half = GOAL_W / 2 - 0.06;
      const sideZ = Math.sign(puck.z || prevZ || 1);
      const outside = Math.abs(puck.z) > half;
      if (outside) puck.z = sideZ * half;
      // cameIn uses hw-0.08. That seat is inside `half`, so also damp while
      // still against the skin or when this step began already wide.
      const outward = puck.vz * Math.sign(puck.z || sideZ) > 0;
      if (outward && (outside || Math.abs(prevZ) > half || Math.abs(puck.z) > half - 0.04)) {
        puck.vz *= 0.25;
      }
      const along = (puck.x - mouth) * scoring;
      const lim = shellAlongLimit(puck.z, Math.min(puck.y, GOAL_H));
      if (along > lim - 0.05) {
        puck.x = mouth + scoring * Math.max(0.08, lim - 0.08);
        if (puck.vx * scoring > 0) puck.vx = -scoring * Math.abs(puck.vx) * 0.25;
      }
    }
  }
}

export type CrowdFaceZone = "defendEnd" | "attackEnd" | "defendNz" | "attackNz" | "center";

export function stepPuck(dt: number): void {
  if (tickTopShelfFreeze(dt)) return;
  if (tickFrozenPuck(dt)) return;
  rememberOnIce();
  if (releasePracticeGoalPuck(dt)) return;
  if (useGame.getState().clockMode === "drill") {
    stepDrillGhosts(dt);
    stepDrillCards(dt);
    if (getDrillPuckFrozen()) {
      holdDrillPin();
      return;
    }
    if (
      world.drillWon &&
      getDrillWinPuck() === world.puck &&
      !getDrillWinKicked() &&
      !getDrillEncoreLive()
    ) {
      world.puck.owner = null;
    }
  }
  const puck = world.puck;
  if (puck.owner !== null) {
    clearShotTrack();
    sauceLandChargeSlot.current = -1;
    sauceFlatNextSlot.current = false;
    heightProfileSlot.current = null;
    world.goalieShot = null;
    boardRideSlot.current = null;
    boardBankSlot.current = null;
    passCaromHitSlot.current = null;
    clearBoardNear();
    const s = world.skaters[puck.owner];
    if (!s) {
      puck.owner = null;
    } else {
      if (
        s.kind !== "goalie" &&
        (s.struck > 0.2 || s.stun > 0.12 || s.dive > 0) &&
        !userStickCommitHolds(s.id)
      ) {
        spillCheckedPuck(s);
      } else {
        updateWrapFlag(s);
        const prevX = puck.x;
        const prevZ = puck.z;
        const prevY = puck.y;
        let nextX: number;
        let nextZ: number;
        let nextY: number;
        if (s.kind === "goalie") {
          const hold = goaliePuckHold(s);
          nextX = hold.x;
          nextZ = hold.z;
          nextY = PUCK_Y;
        } else {
          const blade = stickBlade(s);
          nextX = blade.x;
          nextZ = blade.z;
          nextY = PUCK_Y;
        }
        if (s.kind === "goalie" && segmentHitsCage(prevX, prevZ, nextX, nextZ)) {
          puck.owner = null;
          puck.x = prevX;
          puck.z = prevZ;
          puck.y = prevY;
          puck.vx = 0;
          puck.vz = 0;
          puck.vy = 0;
          return;
        }
        puck.x = nextX;
        puck.z = nextZ;
        puck.y = nextY;
        if (Math.hypot(puck.x - prevX, puck.z - prevZ) > 6.5) {
          puck.x = prevX;
          puck.z = prevZ;
          puck.owner = null;
        }
        puck.vx = s.vx;
        puck.vz = s.vz;
        puck.vy = 0;
        keepOwnCageSolid(s);
        keepCarriedPuckSolid(s, prevX, prevZ);
        const crossed = crossedGoalMouth(prevX, prevZ, prevY, puck);
        const bodyIn =
          crossed !== 0 || alreadyInCageOrBehind(prevX, prevZ, prevY) ? 0 : carrierIntoOwnMouth(s);
        const scored = crossed !== 0 ? crossed : bodyIn;
        if (tickScrimmage(prevX, prevY, prevZ, puck.x, puck.y, puck.z)) return;
        const carriedMode = useGame.getState().clockMode;
        if (
          scored !== 0 &&
          carriedMode !== "drill" &&
          carriedMode !== "scrimmage" &&
          !periodEndLive()
        ) {
          const defending: "home" | "away" = scored === world.homeAttack ? "away" : "home";
          const g = world.skaters.find((p) => p.kind === "goalie" && p.side === defending);
          const own = s.side === defending;
          if (own) {
            const yAt = bodyIn !== 0 ? PUCK_Y : puck.y;
            const zAt = bodyIn !== 0 ? s.z : puck.z;
            if (g && goalieCoversMouth(g, yAt, zAt)) {
              stripByGoalie(g, s);
              return;
            }
            if (bodyIn !== 0) {
              const mouth = scored * GOAL_LINE_X;
              const hw = GOAL_W / 2 - 0.12;
              puck.x = mouth + scored * 0.28;
              puck.z = Math.max(-hw, Math.min(hw, s.z));
              puck.y = PUCK_Y;
              puck.vx = scored * Math.max(2.6, Math.abs(s.vx));
              puck.vz = s.vz * 0.12;
              puck.vy = 0.12;
            }
          } else if (s.kind !== "goalie" && g && !allowWrapTuck(s, g)) {
            stripByGoalie(g, s);
            return;
          }
          stopForGoal(scored);
          return;
        }
        clampCarriedOffset(s);
        containPuckBoards(puck);
        ejectFromCage(puck, prevX);
        checkOffside();
        return;
      }
    }
  }

  if (world.goalBank) {
    stepGoalBank(dt);
    return;
  }

  boardHitStepSlot.current = false;
  stepRimRide();
  const prevX = puck.x;
  const prevZ = puck.z;
  const prevY = puck.y;
  let stanceBlocked = false;
  let diveBlocked = false;
  let uprightBlocked = false;
  let tipBlocked = false;
  if (boardRideSlot.current?.phase === "glide") {
    stepBoardGlide(dt);
  } else {
    puck.x += puck.vx * dt;
    puck.z += puck.vz * dt;
    if (heightProfileSlot.current && sauceLandChargeSlot.current >= 0) {
      heightProfileSlot.current.age += dt;
      const sample = sampleHeightProfile(heightProfileSlot.current, heightProfileSlot.current.age);
      puck.y = sample.y;
      puck.vy = sample.vy;
    } else {
      puck.y += puck.vy * dt;
      const sauceGrav = 12;
      puck.vy -= sauceGrav * dt;
    }
    if (puck.y <= PUCK_Y) {
      const hitIce = prevY > PUCK_Y;
      puck.y = PUCK_Y;
      if (hitIce && sauceLandChargeSlot.current >= 0) {
        const charge = sauceLandChargeSlot.current;
        let rest = 0.32;
        const impact = Math.abs(puck.vy);
        if (impact < 0.9) rest *= 0.65;
        if (puck.vy < 0) puck.vy *= -rest;
        if (Math.abs(puck.vy) < 0) puck.vy = 0;
        sauceLandChargeSlot.current = -1;
        heightProfileSlot.current = null;
        sauceFlatNextSlot.current = false;
      } else if (world.reboundSoft) {
        if (puck.vy < 0) puck.vy *= -0.06;
        if (Math.abs(puck.vy) < 0.55) puck.vy = 0;
        puck.vx *= 0.62;
        puck.vz *= 0.62;
      } else {
        if (puck.vy < 0) puck.vy *= -0.32;
        if (Math.abs(puck.vy) < 0) puck.vy = 0;
      }
    }
    const damp = Math.exp((world.reboundSoft ? -1.85 : -puckDrag()) * dt);
    puck.vx *= damp;
    puck.vz *= damp;
    stanceBlocked = blockStanceShot(puck, prevX, prevY, prevZ);
    if (!stanceBlocked) {
      const destX = puck.x;
      const destZ = puck.z;
      const destY = puck.y;
      const step = Math.hypot(destX - prevX, destZ - prevZ);
      if (step > 0.26) {
        const n = Math.min(5, Math.ceil(step / 0.2));
        puck.x = prevX;
        puck.z = prevZ;
        for (let i = 1; i <= n; i++) {
          const segX = prevX + (destX - prevX) * ((i - 1) / n);
          const segZ = prevZ + (destZ - prevZ) * ((i - 1) / n);
          const y0 = prevY + (destY - prevY) * ((i - 1) / n);
          const y1 = prevY + (destY - prevY) * (i / n);
          puck.x = prevX + (destX - prevX) * (i / n);
          puck.z = prevZ + (destZ - prevZ) * (i / n);
          if (blockDiveBodies(puck, segX, y0, segZ, y1)) {
            diveBlocked = true;
            containPuckBoards(puck);
            break;
          }
          if (blockUprightShot(puck, segX, y0, segZ, y1)) {
            uprightBlocked = true;
            containPuckBoards(puck);
            break;
          }
          const touch = blockLaneTouch(puck, segX, y0, segZ, y1);
          if (touch === "hard") {
            tipBlocked = true;
            containPuckBoards(puck);
            break;
          }
          if (touch === "soft") {
            containPuckBoards(puck);
            break;
          }
          if (containPuckBoards(puck)) break;
        }
      } else {
        if (blockDiveBodies(puck, prevX, prevY, prevZ, puck.y)) diveBlocked = true;
        else if (blockUprightShot(puck, prevX, prevY, prevZ, puck.y)) uprightBlocked = true;
        else {
          const touch = blockLaneTouch(puck, prevX, prevY, prevZ, puck.y);
          if (touch === "hard") tipBlocked = true;
        }
        containPuckBoards(puck);
      }
    } else {
      containPuckBoards(puck);
    }
  }
  if (diveBlockSeatIdSlot.current >= 0) {
    const s = world.skaters[diveBlockSeatIdSlot.current];
    diveBlockSeatIdSlot.current = -1;
    if (
      s &&
      s.dive > 0.04 &&
      !stanceBlocked &&
      !diveBlocked &&
      !uprightBlocked &&
      !tipBlocked &&
      !puckClearsFlatDive(s, puck.y)
    ) {
      notePuckCollision(s, puck.y, false, puckVolumeMaxY(s), "xz_distance");
      seatDiveBlockContact(puck, s);
    }
  }
  if (!stanceBlocked && tryGoalieCreasePoke(puck, prevX, prevZ, prevY)) {
    checkOffside();
    return;
  }
  if (!stanceBlocked && interceptGoalieFlight(puck, prevX, prevY, prevZ)) return;
  const shotX = puck.x;
  const shotY = puck.y;
  const shotZ = puck.z;
  const mouthBeforeCage = crossedGoalMouth(prevX, prevZ, prevY, puck);
  const mouthPlane = clearedMouthOnEntry(prevX, prevZ, prevY, puck);
  noteShootoutContacts();
  bouncePuckCage(puck, prevX, prevZ, prevY);
  containPuckBoards(puck);
  holdMeshRest();
  dropInsideNet(puck, dt, prevX);
  maybeCreaseDeflect(puck);
  settleBoardPass();
  if (boardRideSlot.current?.phase === "glide" && !boardRideSlot.current.glass) placeOnWall(boardRideSlot.current.dir, boardRideSlot.current.speed);
  cancelOneTimerIfBoardMissed();
  rejectPuckYank(puck, prevX, prevZ);
  maybeRedirect(puck);

  if (useGame.getState().clockMode === "drill") {
    setDrillNetTouch(false);
    tickDrill(dt, prevX, prevY, prevZ, shotX, shotY, shotZ);
    drillReboundNet(puck);
    for (const g of world.drillGhosts) {
      if (getDrillWinLodged() && g === getDrillWinPuck()) continue;
      drillReboundNet(g);
    }
    const released = getDrillFromPass() ? world.lastPass : world.lastShoot;
    if (
      getDrillNetTouch() &&
      getDrillPuckLive() &&
      puck.owner === null &&
      world.drillShot &&
      !world.drillWon &&
      world.time - released >= 0.06
    ) {
      recycleDrillPuck(true);
    }
    stepDrillWinPuck();
    settleDrillEncore();
    if (getDrillPuckFrozen()) {
      holdDrillPin();
      return;
    }
    releaseDrillNetPuck(puck);
    if (puck.owner === null && !(world.drillWon && !getDrillWinKicked()) && !getDrillEncoreLive())
      tryPickup(puck, prevX, prevZ);
    return;
  }

  // Score from where the cage left the puck. Do not put it back on the
  // pre-collision point, or a shot that met the twine continues through it.
  const shotBlocked = diveBlocked || uprightBlocked || tipBlocked;
  const laneBlocked = uprightBlocked || tipBlocked;
  if (!shotBlocked && shootoutLive()) {
    let entered = crossedGoalMouth(prevX, prevZ, prevY, puck);
    if (entered === 0) {
      const witnessed = mouthBeforeCage !== 0 ? mouthBeforeCage : mouthPlane;
      if (witnessed !== 0 && inCageVolume(puck.x, puck.z, puck.y, witnessed)) {
        entered = witnessed;
      }
    }
    if (entered !== 0) {
      noteShotOnGoal();
      stopForGoal(entered);
      return;
    }
  }
  lineCrossXSlot.current = shotX;
  lineCrossYSlot.current = shotY;
  lineCrossZSlot.current = shotZ;
  lineSaveSideSlot.current = 0;
  if (!shotBlocked && tryGoalieSweep(puck, prevX, prevZ, prevY, dt)) return;
  if (!shotBlocked && trySave(puck, prevX, prevZ, prevY)) return;
  if (tickScrimmage(prevX, prevY, prevZ, puck.x, puck.y, puck.z)) return;

  const planeCross = crossedGoalMouth(prevX, prevZ, prevY, puck);
  let scored = planeCross;
  const witnessed = mouthBeforeCage !== 0 ? mouthBeforeCage : mouthPlane;
  if (scored === 0 && witnessed !== 0 && inCageVolume(puck.x, puck.z, puck.y, witnessed)) {
    scored = witnessed;
  }
  if (!laneBlocked && scored !== 0 && shootoutLive()) {
    noteShotOnGoal();
    stopForGoal(scored);
    return;
  }
  if (!laneBlocked && scored !== 0 && useGame.getState().clockMode !== "scrimmage") {
    noteShotOnGoal();
    if (world.goalieShot === "out") {
      kickGoalieMiss(puck, scored, puck.z, puck.y > GOAL_H - 0.2);
      return;
    }
    const g = defendingGoalie(scored);
    const aimed = shotAtThisNet(scored);
    if (lineSaveSideSlot.current !== scored && world.goalieShot === null && g && aimed && shotFromOutsideOz()) {
      const mouth = scored * GOAL_LINE_X;
      const at = mouthAt(prevX, prevY, prevZ, lineCrossXSlot.current, lineCrossYSlot.current, lineCrossZSlot.current, mouth);
      const touch = lineTouchAt(g, at.xAt, at.yAt, at.zAt);
      if (touch && !lineSaveWhiff(g, at.yAt, at.zAt)) {
        noteShotOnGoal();
        seatPuckOnContact(puck, at.xAt, at.yAt, at.zAt);
        applyGoalieSave(
          g,
          puck,
          lineSaveRebound(g),
          mouth - scored * (0.55 + simRand() * 0.4),
          touch.gloveHit,
          touch.onStick,
          touch.onBlocker,
        );
        return;
      }
    }
    if (
      planeCross === 0 &&
      world.goalieShot !== "score" &&
      g &&
      !aimed &&
      goalieCoversMouth(g, puck.y, puck.z)
    ) {
      const mouth = scored * GOAL_LINE_X;
      seatPuckOnContact(puck, mouth, puck.y, puck.z);
      applyGoalieSave(
        g,
        puck,
        g.side === "home" ? 0.22 : 0.9,
        g.x + (scored > 0 ? -1 : 1) * 0.7,
        onGloveSave(g, puck.y, puck.z),
      );
      return;
    }
    if (beginGoalBank(scored)) return;
    stopForGoal(scored);
    return;
  }
  ejectFromCage(puck, prevX);
  if (maybeCrowdStoppage(prevX, prevY, prevZ, dt)) return;
  tryPickup(puck, prevX, prevZ);
  checkOffside();
}

export type HeightProfile = {
  kind: "sauce" | "glassRide";
  age: number;
  y0: number;
  peakY: number;
  grav: number;
  riseT: number;
  plateauT: number;
};
