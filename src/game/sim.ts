import {
  bounce,
  BOARD_BOUNCE_DAMP,
  reflectBoard,
  wallTop,
  CORNER_R,
  CREASE_R,
  FACEOFF_R,
  FACEOFF_EZ_X,
  FACEOFF_NZ_X,
  FACEOFF_SPOT_Z,
  HASH_MARK_INSIDE,
  FT,
  GOAL_D,
  GOAL_H,
  GOAL_LINE_X,
  GOAL_W,
  BLUE_X,
  BLUE_LINE_W,
  BOARD_H,
  END_GLASS_H,
  SIDE_GLASS_H,
  glassHeightAt,
  cageDepthAt,
  cageBaseStrike,
  cageTopStrike,
  GOAL_RED_R,
  GOAL_WHITE_R,
  iceWidthAtX,
  resolveCage,
  segmentHitsCage,
  resolveRink,
  RINK_L,
  RINK_W,
  benchSeatOuterX,
} from "./rink";
import {
  BUTTERFLY_STANCE_DROP,
  GOALIE_CORNER_Y0,
  GOALIE_STICK_LEN,
  GOALIE_Z,
  goalieRaisedHandCovers,
} from "./goalieStance";
import { readActions, setInjectedKeys, windowHasInputFocus, type Actions } from "./input";
import {
  beginSimSession,
  clearSimSeed,
  setSimRandom,
  setSimSeed,
  simRand,
  simSeedNow,
} from "./rng";

export { clearSimSeed, setSimRandom, setSimSeed, simSeedNow };
import { clampIceMark, cycleMarkLock } from "./iceMark";
import {
  burstCarryLocal,
  dekePuckLocal,
  neutralCarryBlend,
  possessCarryLocal,
  skaterKnobLocal,
  skaterPlateLocal,
  skillCarryLocal,
  SKATER_STICK_LEN,
} from "./stickSide";
import {
  CHAOS_CAP,
  GAME_CLOCK_DISPLAY_MINUTES,
  GAME_PERIODS,
  REG_OT_SECONDS,
  LINEUP_CAP,
  ROLLER_CLOCK_DISPLAY_MINUTES,
  ROLLER_PERIODS,
  gameClockScale,
  gameSpeedRate,
  rollerClockScale,
  lineupTotal,
  clampGameMinutes,
  clampRollerMinutes,
  armCpuKitCycle,
  applyArmedCpuKitCycle,
  disarmCpuKitCycle,
  onScrimmageTargetsSet,
  releaseFromBox,
  isShotAttemptKind,
  seriesShootoutRounds,
  useGame,
  type CamMode,
  type DrillTargets,
  type Lineup,
  type OtFormat,
  type PlayMode,
  type ShootoutAttempt,
  type ShootoutRounds,
  type ShotKind,
} from "./store";
import { clearIceWear, noteSkateWear, type WearClock, type WearSkater } from "./iceWear";
import { CROWD_PUCK_R, outsideStandFootprint, sweepCrowd } from "./crowd";
import { kitById } from "./uniforms";
import {
  captureCrossfade,
  prepareCrossfadeRestore,
  restoreCrossfade,
  syncPoseCrossfade,
  type PoseCrossfade,
} from "./poseOverrides";
import {
  goaliePartShapeBounds,
  goaliePartShapeHits,
  goaliePartShapeSweep,
  type GoaliePartShape,
} from "./goalieParts";

import {
  applyDrillPromote,
  beginDrillDrop,
  bindDrillSim,
  clampDrillScoreSpeed,
  cpuDrillActive,
  cpuDrillCellLock,
  cpuDrillShooter,
  cpuScrimmageWatchOn,
  deleteDrillSettled,
  drill16CornerSpot,
  drillAttackSide,
  drillDropLive,
  drillFaceYaw,
  drillReboundNet,
  drillScoreSoft,
  drillStartX,
  drillTopShelfPin,
  drillUserEncore,
  getCpuDrillProbe,
  getCpuDrillWatch,
  getCpuScrimmageWatch,
  getDrillEncoreLive,
  getDrillFlightStashed,
  getDrillFromPass,
  getDrillNetTouch,
  getDrillPuckFrozen,
  getDrillPuckLive,
  getDrillWinKicked,
  getDrillWinLodged,
  getDrillWinPuck,
  giveUserPuck,
  holdCpuDrillSpot,
  holdDrillPin,
  noteDrillPipe,
  parkCpuDrillBystanders,
  recycleDrillPuck,
  releaseDrillNetPuck,
  resetDrill,
  resetScrimmageBoards,
  scrimmageGone,
  setCpuDrillNoted,
  setDrillEncoreAt,
  setDrillEncoreLive,
  setDrillEncoreShots,
  setDrillFlightStashed,
  setDrillFromPass,
  setDrillNetTouch,
  setDrillPassSide,
  setDrillPin,
  setDrillPipeHit,
  setDrillPromote,
  setDrillPuckFrozen,
  setDrillPuckLive,
  setDrillRecastAt,
  setDrillWinAt,
  setDrillWinKicked,
  setDrillWinLodged,
  setDrillWinPin,
  setDrillWinPuck,
  settleDrillEncore,
  spawnDrillGhost,
  stepDrillCards,
  stepDrillDrop,
  stepDrillGhosts,
  stepDrillRefs,
  stepDrillWinPuck,
  steppingGhost,
  targetBoard,
  teamOnMouth,
  tickDrill,
  tickScrimmage,
} from "./drill";
export {
  cpuDrillAccuracy,
  cpuDrillWatchLook,
  cpuScrimmageWatchOn,
  drillCellIndex,
  drillGrid,
  drillMaxScore,
  drillTargetList,
  previewPausedScrimmage,
  previewPausedTargets,
  resetCpuDrillAccuracy,
  setCpuDrillProbe,
  setCpuDrillSpot,
  startCpuDrillWatchFromUrl,
  startCpuScrimmageWatchFromUrl,
  targetBoard,
} from "./drill";
import {
  bindFaceoffSim,
  dropperLane,
  FACEOFF_DOT_X,
  faceoffWingX,
  holdCheckedRef,
  parkFaceoffWingers,
  parkRefAway,
  placeFaceoff,
  placeRefsForFaceoff,
  poseEveryRef,
  REF_BOARD_Z,
  REF_QUAD_X,
  REF_STAND,
  refBackInPlay,
  refForLane,
  refQuadrant,
  refsOnIce,
} from "./faceoff";
export {
  FACEOFF_DOT_X,
  placeFaceoff,
  placeRefsForFaceoff,
  REF_BOARD_Z,
  REF_QUAD_X,
  REF_STAND,
} from "./faceoff";
import {
  bindCpuSim,
  clearCpuOtId,
  cpuAttacking,
  cpuBetterLookMate,
  cpuBetweenCarrier,
  cpuCanChase,
  cpuCarrierDallying,
  cpuCarrierShotOpen,
  cpuCleanerMate,
  cpuDefenders,
  cpuDekeAt,
  cpuFarPlay,
  cpuNzDefenderId,
  cpuOffensiveBackBand,
  cpuOtLook,
  cpuOtRoll,
  cpuPokeTune,
  cpuStallDue,
  cpuStallWish,
  cpuTargetRank,
  ensureCpuCarryClock,
  noteChainReception,
  pausePassChainHold,
  releasePassChainHoldId,
  resetCpuCarryClock,
  resetPassChain,
  retargetCpuOtId,
  retargetPassChainHoldId,
  setCpuOtRoll,
  stopPassChainHold,
  syncPassChainHold,
  tickPassChainHold,
  type CarrierWish,
  type FarPlay,
} from "./cpu";
import {
  bindGoalieSim,
  chaseDumpIn,
  claimDefendingGoaliePuck,
  cpuGoalieGlassFromBehind,
  cpuGoalieShotLook,
  creaseCrash,
  faceGoalieThreat,
  goalieAgainstCage,
  goalieBehindRoute,
  goalieBehindSince,
  goalieClaimBlocked,
  goalieCreaseBlade,
  goalieCreasePoint,
  goalieCreasePokeThreat,
  goalieDefendZone,
  goalieDivePoseFor,
  goalieDiveSave,
  goalieGlovePuck,
  goalieKeepsIcePass,
  goalieLooseGeometry,
  goalieLooseLineX,
  goalieMayChaseBoard,
  goalieNetEscape,
  goalieOutOfCrease,
  goalieOwnEnd,
  goaliePlayLoose,
  goalieRailZone,
  goalieReaches,
  goalieRetrievePoint,
  goalieTeamClaimT,
  goalieYawSide,
  grantGoalieIcePass,
  hardOwnZoneIcePass,
  homeGoalieBehindNetSpot,
  keepGoalieOffNet,
  orientGoalieOut,
  ownGoalieTakeUserPuck,
  playCpuGoaliePuck,
  playLooseMem,
  postSaveAnchor,
  puckBehindOwnNet,
  pullGoalieLooseLine,
  redirectGoalieCagePush,
  sealIronThreat,
  setGoalieClaimLock,
  skateGoalieBehind,
  skateGoalieTo,
  slideGoalieToPost,
  stopGoalieDeeperIntoCage,
  tryGoalieCreasePoke,
  updateCoverPose,
} from "./goalie";
export { goalieDiveSavePose } from "./goalie";
import {
  AWAY_NUMS,
  bindWorldSim,
  HOME_NUMS,
  laneZ,
  makeSkater,
  OPENING_HOME_ATTACK,
  spawnSide,
  world,
  type BrawlPair,
  type DrillCard,
  type Puck,
  type Referee,
  type RefPose,
  type Skater,
  type SkaterKind,
} from "./types";
import {
  bindPhysicsSim,
  boardBodyRadius,
  clampCarriedOffset,
  collideRefIce,
  collideSkater,
  GOALIE_SEPARATE_PAD,
  heading,
  ICE_DRAG,
  integrateSkater,
  keepInBowl,
  lockBackskateYaw,
  NET_SUPPORT_DEPTH,
  NET_SUPPORT_LAT,
  separateSkaters,
  settleSkaterBoards,
  skateStats,
  stepStride,
  strideFromTravel,
  stridePair,
  turnToward,
  WINGER_BURST,
  WINGER_SPEED,
} from "./physics";
import {
  BACKHAND_HI_MPH,
  BACKHAND_LO_MPH,
  CrowdFaceZone,
  GOALIE_PASS_HI_MPH,
  GOALIE_PASS_LO_MPH,
  GOALIE_SHOT_HI_MPH,
  GOALIE_SHOT_LO_MPH,
  HeightProfile,
  IRON_DING_MARGIN,
  PLANT_KEEP_SKATE,
  PLANT_KEEP_STICK,
  POST_HIT_R,
  PUCK_Y,
  SHOT_SPEED_ADD_CAP_MPH,
  SHOT_SPEED_ADD_PER_MPS,
  SKATER_PASS_HI_MPH,
  SKATER_PASS_LO_MPH,
  SKATER_SHOT_HI_MPH,
  SKATER_SHOT_LO_MPH,
  barContact,
  barMemo,
  bestPassTarget,
  bindPuckSim,
  bouncePuckCage,
  buildHeightProfile,
  chargedHoriz,
  containPuckBoards,
  continuousGlassTop,
  freeAimToLane,
  keepShotUnderGlass,
  launchPass,
  launchPuck,
  pass01FromMps,
  passChargeMps,
  passOrigin,
  plateauSeconds,
  postContact,
  postMemo,
  puckDrag,
  sampleHeightProfile,
  sauceCharge01,
  sauceNetY,
  stepPuck,
  tapePass,
  tapePower,
  withChargedPass,
} from "./puck";
export {
  bestPassTarget,
  passOrigin,
} from "./puck";
export {
  boardBodyRadius,
  strideFromTravel,
  stridePair,
  turnToward,
} from "./physics";

export {
  benchGoalieNumber,
  laneZ,
  penaltyNumbers,
  world,
  type BenchDump,
  type BrawlPair,
  type DrillCard,
  type DrillGhost,
  type DrillTarget,
  type FaceoffPhase,
  type FreeCam,
  type LineBrawl,
  type Puck,
  type Referee,
  type RefPose,
  type ReplayCam,
  type ShootoutLive,
  type ShootoutPhase,
  type Skater,
  type SkaterKind,
  type World,
} from "./types";

export type { GoaliePartShape } from "./goalieParts";

import {
  type PassIntercept,
  type RailPt,
  type WallPlan,
  armedOneTimerPoint,
  attackingEdge,
  bestLooseChaser,
  bindPositioningSim,
  blendCarrierAvoidance,
  boardCutLive,
  boardPassLoose,
  boardPassRemainsInAttackingZone,
  boardRailMeet,
  boardRailSamples,
  boardVelocity,
  canReachBoardRail,
  caromBoardReceive,
  carrierBelowGoal,
  carrierInOffensiveZone,
  carrierPush,
  centerForward,
  centerReceiveSpot,
  clampDefenseHalf,
  clampDefensePost,
  clampFaceoffPost,
  clampLane,
  clampLowCycle,
  clampPassMeet,
  clearBoardNear,
  clearOzBoardPass,
  clearPassIntercepts,
  clearUserOzPlan,
  coversLooseSide,
  dLedRushSpot,
  deepBreakoutCarrier,
  deepBreakoutSpot,
  defendStackSpot,
  defenseLaneSign,
  defensePossessionSpot,
  defenseRole,
  depthDefenderId,
  depthMatchSpot,
  dropOzHoldOnEntry,
  earliestRailMeetT,
  endChaseJob,
  faceoffBreakoutLive,
  faceoffHalfSign,
  faceoffPassMissed,
  finishRailSpot,
  forwardRole,
  forwardRoleOf,
  homeBreakoutSpot,
  homeDBluePatrol,
  homeLdGlassMeet,
  homeLwBoardMeet,
  houseDefenderId,
  inPressPeel,
  laneBlocked,
  leftWingSign,
  livePassForOther,
  livePassTo,
  looseOrRebound,
  looseSlidesBy,
  namedReceiverOwnsPass,
  nearestHomePassChaser,
  netCrashSpot,
  noteBoardLeavePass,
  noteFaceoffDefense,
  noteLooseBoardHit,
  noteRimTouch,
  noteWingAim,
  oddManComing,
  oddManOneTimerMate,
  oddManTriangleRush,
  oneTimerMeetId,
  ontoPassPuck,
  oppIncoming,
  opposingGoalie,
  ownDotBreakoutSpot,
  ozFarRimSide,
  ozFormationAnchor,
  passAttacksNet,
  passClearlyMissed,
  passFlightLine,
  passInterceptAim,
  passMeantForUser,
  passOnFaceoffHalf,
  passTraffic,
  pointBoardReceive,
  puckComingToEnd,
  puckInNeutralZone,
  pushOffCarrierZ,
  railCatchPoint,
  railCoverTime,
  railInterceptSpot,
  railPuckGonePast,
  railSamplePlayable,
  readNzSafetyFrame,
  readNzSafetyId,
  receiveShotPlausible,
  repulsion,
  ridingWall,
  rushJoinOn,
  rushJoinSpot,
  selectedRailChaser,
  simulateBoardRail,
  slotAmong,
  spreadHomeWing,
  supportLegal,
  supportSpot,
  teamPassLive,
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
  writeNzSafetyFrame,
  writeNzSafetyId,
} from "./positioning";
export {
  carrierInOffensiveZone,
  centerForward,
  forwardRoleOf,
  laneBlocked,
  leftWingSign,
  oddManTriangleRush,
  passTraffic,
  readNzSafetyFrame,
  readNzSafetyId,
  userPressIds,
  writeNzSafetyFrame,
  writeNzSafetyId,
} from "./positioning";

import {
  type LoosePlan,
  bindAiSim,
  cpuDefend,
  interceptReachable,
  looseTimeSinceRelease,
  shootoutCpuShooter,
  shotBlockLane,
  thinkAi,
  thinkWithoutPuck,
} from "./ai";
export {
  boardOneTimerChaseId,
} from "./ai";

export function drillFade(age: number): number {
  if (age < 1) return 1;
  if (age >= 1.5) return 0;
  return 1 - (age - 1) / 0.5;
}

/** Live puck ice drag. Pass coast, shot flight, and a loose puck share this. */
function cpuMul(kind: "off" | "def" | "g"): number {
  const ui = useGame.getState();
  const raw = kind === "off" ? ui.cpuOffense : kind === "def" ? ui.cpuDefense : ui.cpuGoalie;
  // Offense slider 1.0 plays at the old 0.5. The thumb still sits on 1.0.
  const t = kind === "off" ? raw * 0.5 : raw;
  const cap = kind === "g" ? 1.6 : 2;
  return 0.55 + Math.max(0, Math.min(cap, t)) * 0.9;
}

function userMul(kind: "off" | "def" | "g"): number {
  const ui = useGame.getState();
  const t = kind === "off" ? ui.userOffense : kind === "def" ? ui.userDefense : ui.userGoalie;
  const cap = kind === "def" ? 2 : kind === "off" ? 1.2 : 1;
  return 0.55 + Math.max(0, Math.min(cap, t)) * 0.9;
}

function userIdle(): boolean {
  return world.time - world.lastUserActT > 1.6;
}

function shotFromOutsideOz(): boolean {
  return world.lastShotDist > GOAL_LINE_X - BLUE_X + 0.4;
}

const HOLD_T = 0.32;
const LOWER_T = 0.28;
const FAKE_T = 0.32;
const DROP_FLY_T = 0.18;
const COVER_HOLD = 2.0;
/** Time from a cover whistle until the faceoff. Game and roller only. */
const COVER_STOPPAGE_S = 2.5;
/** Roof must stay still this long before the frozen-puck whistle. */
const FROZEN_SETTLE_S = 1.5;
/** Faceoff wait after that whistle. X skips what is left. */
const FROZEN_DELAY_S = 1.25;
/** Horizontal speed still treated as sitting on the shelf. */
const FROZEN_VH = 0.5;
/** Loose puck slower than this can draw a frozen-puck whistle. */
const PUCK_FROZEN_VH = 0.15;
/** How long that slow stretch must last, with no owner, before the whistle. */
const PUCK_FROZEN_S = 2.0;
/** Pass, shot, or saucer held during the first COVER_HOLD seconds adds this long to release. */
const GOALIE_RELEASE_EXTRA = 2.0;
const GOALIE_HOLD = 0.5;
/** Home goalie whose current pass, shot, or saucer hold began before COVER_HOLD. */
let goalieReleaseId = -1;
/** Goalie is out for a loose puck that stops at the end-zone circle tops. */
const goalieCircleChase = new Set<number>();
/**
 * Sim is skating this goalie to a loose puck.
 * The play pose reads the set. It does not roll the chase itself.
 */
const goalieLooseSkate = new Set<number>();
const PRESS_JOIN = 9.2;
const pressPeelAt = new Map<number, number>();
const pressPeelEnd = new Map<number, number>();
let stickLooseUntil = -1;
let stickLooseBy = -1;
let stickLooseFrom = -1;
/** X went down while an opponent had the puck. That press may poke, not shoot. */
let xPokePress = false;
/** That X press may take the puck. A stick poke does not. */
let xPokeArmed = false;

function opponentOwnsPuck(user: Skater): boolean {
  const id = world.puck.owner;
  if (id === null || id === user.id) return false;
  const holder = world.skaters[id];
  return !!holder && holder.side !== user.side;
}

/** True on the poke press and its release. The release must not become a shot. */
function blockShotFromPokePress(act: Actions): boolean {
  if (!xPokePress) return false;
  const block = act.xDown || act.xEdge || act.xTap || act.xHoldRel || act.xHeld;
  if (!act.xDown) xPokePress = false;
  return block;
}
let pressCacheT = Number.NaN;
let pressPrimary = -1;
let pressSecond = -1;
const ozHold = new Map<
  number,
  { tx: number; tz: number; until: number; picked: number; calm: boolean; settled: number }
>();
/** Last attacking zone the puck occupied. Entry clears that side's held spots. */
let ozEntrySide: 0 | 1 | -1 = 0;
let ozEntryFrame = Number.NaN;

let refLaneLocked = false;

function resetSkaters(): void {
  if (world.whistle === "cover") {
    let g: Skater | undefined;
    let bestPose = -1;
    for (const s of world.skaters) {
      if (s.kind !== "goalie") continue;
      if (s.coverPose > bestPose) {
        bestPose = s.coverPose;
        g = s;
      }
    }
    chooseCoverFaceoff(bestPose > 0.2 ? g : undefined);
  }
  const ui = useGame.getState();
  const side = world.ppRelease;
  // Armed at the whistle. Re-read the toggle so a deselect before the faceoff cancels it.
  const chaosRelease = world.ppChaos && ui.chaos;
  const release = side !== null && (ui.powerPlay || chaosRelease);
  const cap = chaosRelease ? CHAOS_CAP : LINEUP_CAP;
  world.ppRelease = null;
  world.ppChaos = false;
  let homeLu = ui.liveHome;
  let awayLu = ui.liveAway;
  if (release && side === "home") {
    homeLu = releaseFromBox(homeLu, cap);
    ui.setLiveHome(homeLu);
  } else if (release && side === "away") {
    awayLu = releaseFromBox(awayLu, cap);
    ui.setLiveAway(awayLu);
  }
  if (regOtIce()) {
    homeLu = otLineupFrom(ui.liveHome);
    awayLu = otLineupFrom(ui.liveAway);
    ui.setLiveHome(homeLu);
    ui.setLiveAway(awayLu);
  }
  const home = spawnSide("home", homeLu, 0);
  const away = spawnSide("away", awayLu, home.length);
  const skaters = [...home, ...away];
  const { userId, homeDot, awayDot } = placeFaceoff(skaters);
  const prevKey = world.skaters.map((s) => `${s.side}:${s.kind}:${s.number}`).join("|");
  const nextKey = skaters.map((s) => `${s.side}:${s.kind}:${s.number}`).join("|");
  world.skaters = skaters;
  if (prevKey !== nextKey) ui.bumpLineup();
  world.userId = userId;
  world.homeDot = homeDot;
  world.awayDot = awayDot;
  world.puck = { x: world.faceX, z: world.faceZ, y: 1.38, vx: 0, vz: 0, vy: 0, owner: null };
  crowdTouch = null;
  crowdFirstHit = true;
  lastOnIce = { x: world.faceX, z: world.faceZ };
  world.time = 0;
  wallFrame = Number.NaN;
  wallPlan = null;
  halfRangeDir.clear();
  clearPracticeGoalPuck();
  faceoffClearUntil = -1;
  world.lastShoot = -10;
  world.lastPass = -10;
  world.lastPassTo = null;
  world.lastPasser = null;
  passReleaseCharge = 0;
  passReleaseAt = -1;
  passReleaseIce = false;
  world.userPossessedAt = -10;
  passMeet = null;
  faceoffWonAt = -10;
  faceoffBreakoutUntil = -1;
  faceoffDSpot.clear();
  world.oneTimerUntil = -10;
  world.faceoff = skaters.length > 0;
  world.faceoffT = 0;
  world.faceoffA = false;
  world.faceoffPhase = "hold";
  world.faceoffFakes = 0;
  world.faceoffAimX = 0;
  world.faceoffAimY = 0;
  if (!refLaneLocked) {
    world.refLane = simRand() < 0.5 ? 1 : -1;
    refLaneLocked = true;
  }
  placeRefsForFaceoff();
  armFaceoffBackSkate();
  world.stoppage = false;
  world.stoppageT = 0;
  world.coverT = 0;
  goalieReleaseId = -1;
  goaliePlayChargeId = -1;
  userGoaliePokePoseUntil = -1;
  goaliePlayReleaseUntil.clear();
  mountedPoseById = null;
  goalieDiveSave.clear();
  setGoalieClaimLock(false);
  world.whistle = null;
  world.lastShotSlap = false;
  world.lastShotBackhand = false;
  world.lastShotKind = null;
  world.lastShotOneTimer = false;
  world.lastShotRedirect = false;
  world.lastShooter = null;
  world.lastShotDist = 0;
  world.lastShotCorner = false;
  world.lastShotCornerSide = 0;
  shotIron = null;
  clearShotShape();
  ironResolved = null;
  ironStanceEnd = 0;
  ironStanceT = -20;
  ironPoseLatch.clear();
  goalieYawSide.clear();
  goalieReleaseCover.clear();
  rimRide = null;
  boardRide = null;
  boardBank = null;
  passCaromHit = null;
  clearBoardNear();
  boardLeavePass = false;
  overWall.delete(world.puck);
  world.shotWindupT = 0;
  world.oneTimerArmed = false;
  world.oneTimerSlap = false;
  world.oneTimerPass = false;
  world.oneTimerSaucer = false;
  oneTimerArmedAt = -1;
  oneTimerShotLatched = false;
  oneTimerRearmOpen = false;
  boardPassIntent = null;
  bankOtFirst = -1;
  bankOtPass = Number.NaN;
  boardHitStep = false;
  passBoardHits = 0;
  passBoardHitsFor = Number.NaN;
  boardHitsAtArm = 0;
  boardHitsAtArmPass = Number.NaN;
  rideLiveAtArm = false;
  world.oneTimerMx = 0;
  world.oneTimerMy = 0;
  world.puckOz = 0;
  world.delayedOffside = 0;
  world.shotSpeedLive = false;
  world.shotSpeedMax = 0;
  world.windupCancel = false;
  passChargeCancel = false;
  resetSauceWindow();
  clearWindupCommit();
  windupCommitHot = false;
  world.wrapBehind = false;
  world.wrapSide = 0;
  world.goalieSaveT = -10;
  world.coverSideZ = 0;
  world.idlePokeT = 0;
  world.ltReturnId = null;
  world.wingL = null;
  world.wingR = null;
  world.offsideCarrier = null;
  world.drillWon = false;
  world.drillElapsed = 0;
  world.goalieRecallT = 0;
  playLooseMem.clear();
  goalieTeamClaimT.clear();
  goalieCircleChase.clear();
  clearOzBoardPass();
  goalieLooseSkate.clear();
  goalieBehindSince.clear();
  goalieNetEscape.clear();
  pressPeelAt.clear();
  pressPeelEnd.clear();
  dekeCommit.clear();
  cpuDekeAt.clear();
  cpuOtLook.clear();
  resetCpuCarryClock();
  stickLooseUntil = -1;
  stickLooseBy = -1;
  stickLooseFrom = -1;
  xPokePress = false;
  xPokeArmed = false;
  userStickCommit = false;
  userAProtectId = -1;
  userAProtectUntil = -1;
  userXProtectId = -1;
  userXProtectUntil = -1;
  ozHold.clear();
  clearUserOzPlan();
  ozEntrySide = 0;
  ozEntryFrame = Number.NaN;
  wingAim.clear();
  wingAimFrame = Number.NaN;
  passChaseFrame = Number.NaN;
  passChaseId = -1;
  clearPassIntercepts();
  clearReplayAiLog();
  otMeetFrame = Number.NaN;
  otMeetId = -1;
  otMeetPass = Number.NaN;
  otMeetLatched = -1;
  pathChaseFrame = Number.NaN;
  pathChaseId = -1;
  pathChaseAway = -1;
  dLedRushId = -1;
  dLedLaneZ.clear();
  nzSafetyFrame = Number.NaN;
  nzSafetyId = -1;
  pressCacheT = Number.NaN;
  pressPrimary = -1;
  pressSecond = -1;
  world.goalieShot = null;
  world.whiffUntil = -10;
  world.whiffPending = false;
  world.creasePokeN = 0;
  world.creasePokeGoalie = null;
  world.pauseDirty = false;
  world.replay = false;
  world.replayT = 0;
  world.replayNet = 1;
  world.replayKind = null;
  world.replayHardCut = false;
  world.replayPlaying = true;
  dropInstantReplay();
  clearReplayCamControl();
  gameplayReplayAngle = null;
  world.goalPuckT = 0;
  world.goalBank = null;
  world.lastPassX = 0;
  world.lastPassZ = 0;
  resetPassChain();
  world.lastOneTimerDanger = 0;
  clearDiveOtRoll();
  world.reboundN = 0;
  world.reboundSoft = false;
  stickBackUntil = -1;
  stickBackSide = 0;
  world.lastHitter = null;
  world.lastHitTime = -10;
  world.lastUserActT = world.time;
}

let rimRide: { sideZ: 1 | -1; attack: 1 | -1; until: number } | null = null;
let boardRide: {
  dir: 1 | -1;
  speed: number;
  until: number;
  phase: "seek" | "glide";
  glass?: boolean;
  glideAt?: number;
  crossedCenter?: boolean;
  behindNet?: boolean;
  onCorner?: boolean;
  /** Perpendicular gap from the release to the wall this ride was aimed at. */
  releasePerp: number;
} | null = null;
const overWall = new WeakSet<Puck>();
// Wall normal from the bounce that started this press. A later overlap on
// the same press resolves position only and does not damp again.
const boardPress = new WeakMap<Puck, { nx: number; nz: number }>();
let boardBank: {
  hx: number;
  hz: number;
  vx: number;
  vz: number;
  until: number;
  loft: boolean;
} | null = null;
/** Side-board reflection of the live pass. Shot bounces do not set this. */
let passCaromHit: { t: number; nx: number; nz: number } | null = null;
/** Post-release board contact. A rim needs along-wall travel. A bank needs a turn. */
let rimFor = Number.NaN;
let rimAt = -1;
let rimAlong = 0;
let rimBank = false;
let rimTouched = false;
let rimOffWall = false;
let rimX = 0;
let rimZ = 0;
/**
 * World time the shoot button armed this one-timer. -1 when nothing is armed.
 * The 3s cap is measured from the later of this and lastPass.
 */
let oneTimerArmedAt = -1;
/**
 * A boards miss or the 3s cap ate the attempt. A held X must come up
 * before another press can arm. A new edge still counts.
 */
let oneTimerShotLatched = false;
/**
 * A missed one-timer left the puck loose. A new X press may arm again
 * until someone claims it, including after the 2.2s tape clock.
 */
let oneTimerRearmOpen = false;
/** Rim, bank, or carom launch. A tape pass that only finds the glass is not this. */
let boardPassIntent: "rim" | "bank" | "carom" | null = null;
/** This puck step met the boards on a new contact, not a continued press. */
let boardHitStep = false;
/** Discrete board contacts for world.lastPass. A new pass starts again at 0. */
let passBoardHits = 0;
let passBoardHitsFor = Number.NaN;
/** passBoardHits at the press. NaN pass means the latch was not armed here. */
let boardHitsAtArm = 0;
let boardHitsAtArmPass = Number.NaN;
/** A rim or bank was already on the glass when X went down. */
let rideLiveAtArm = false;
let passMeet: { x: number; z: number } | null = null;
let userWinding = false;
let skillStickLoading = false;
/** 1 while skating. Shot windup sets the profile's plant keep. */
let shotPlantKeep = 1;

/** Shot windup slows the user skater. Skill Stick also drops stick push so the left stick aims. */
function markShotPlant(): void {
  if (useGame.getState().controlProfile === "stick") {
    userWinding = true;
    shotPlantKeep = PLANT_KEEP_STICK;
  } else {
    shotPlantKeep = PLANT_KEEP_SKATE;
  }
}
/** This frame is a left/right aimed deke, so the 2s X shield must not arm. */
let skillStickSideHold = false;
let userStickCommit = false;

/** Larger than shotAim's 0.16 so a resting right stick does not shoot or plant. */
const SKILL_STICK_DZ = 0.36;

type SkillSide = "neutral" | "fore" | "back" | "down";

type SkillGesture = {
  fired: boolean;
  cancel: boolean;
  side: SkillSide;
  roll: number;
  slap: boolean;
  down: number;
};

const skillG: SkillGesture = {
  fired: false,
  cancel: false,
  side: "neutral",
  roll: 0,
  slap: false,
  down: 0,
};

function freshSkillGesture(): void {
  skillG.fired = false;
  skillG.cancel = false;
  skillG.side = "neutral";
  skillG.roll = 0;
  skillG.slap = false;
  skillG.down = 0;
}

/** Right stick was inside the shot-gesture deadzone on the previous sample. */
let skillRsNeutral = true;
/** This sample crossed from inside that deadzone to outside it. One check per crossing. */
let skillRsRising = false;
/** Defensive push. The shot classifier ignores the stick until it returns inside the deadzone. */
let skillHitPush = false;
/** Facing for that check. The Y hit reads heading(yaw), so this aims it along the stick. */
let skillHitYaw: number | null = null;
/** RB held on that push. Consumed like the hit so it cannot snap, and it must not check. */
let skillPokePush = false;
/** Facing for that poke. The X poke reads heading(yaw) and the blade. */
let skillPokeYaw: number | null = null;
/**
 * Sideways push with no RB. The poke still runs, but a loose puck in the stick
 * lane is knocked free instead of collected. Cleared when that poke ends.
 */
let skillSweepPoke = false;
/** This sweep already touched the puck, so the rest of the poke does not collect it. */
let skillSweepBat = false;

function clearSkillStickHit(): void {
  skillRsNeutral = true;
  skillRsRising = false;
  skillHitPush = false;
  skillHitYaw = null;
  skillPokePush = false;
  skillPokeYaw = null;
  skillSweepPoke = false;
  skillSweepBat = false;
}

function trackSkillStick(act: Actions): void {
  const hot = Math.hypot(act.aimX, act.aimY) >= SKILL_STICK_DZ;
  skillRsRising = hot && skillRsNeutral;
  skillRsNeutral = !hot;
  if (!hot) {
    skillHitPush = false;
    skillPokePush = false;
  }
}

/**
 * Poke shield while A, X, or Select (saucer) is held with the puck.
 * One window per possession, from the first frame any of those is down.
 * The window is a hard cap: it does not auto-pass or auto-shoot, and a later press does not refresh it.
 * Select uses the same window as A. It does not start a second timer or extend the first.
 * A Skill Stick left/right hold does not use this. That protect is skillProtectSide.
 */
const USER_A_PROTECT_S = 2;
/**
 * Aimed-deke protect. While the right stick is held left or right the blade stays
 * on that side, and a poke from the other side does not take the puck.
 * Releasing the stick returns the blade to the center plate. The denial keeps
 * the side it had for this long, well under a second, then ends.
 * −1 is the forehand (body local −X). +1 is the backhand (body local +X).
 */
const SKILL_PROTECT_TAIL = 0.4;
let skillProtectSide = 0;
let skillProtectUntil = -1;

function clearSkillProtect(): void {
  skillProtectSide = 0;
  skillProtectUntil = -1;
}

/** Side hold of the aimed deke. Each frame pushes the short release tail out. */
function holdSkillProtect(side: -1 | 1): void {
  skillProtectSide = side;
  skillProtectUntil = world.time + SKILL_PROTECT_TAIL;
  skillStickSideHold = true;
}

function skillProtectLive(): boolean {
  return skillProtectSide !== 0 && world.time < skillProtectUntil;
}

/**
 * Checker body in the carrier's yaw+π frame.
 * Blade local X has the same sign as skillProtectSide, so the other sign is the exposed side.
 * A checker nearly on the center line is not on either side.
 */
function skillProtectBlocks(holder: Skater, poker: Skater): boolean {
  if (!skillProtectLive()) return false;
  if (holder.id !== world.userId) return false;
  if (useGame.getState().controlProfile !== "stick") return false;
  const rel = skaterLocal(holder, poker.x, poker.z);
  if (Math.abs(rel.lx) < 0.25) return false;
  return Math.sign(rel.lx) !== skillProtectSide;
}
let userAProtectId = -1;
let userAProtectUntil = -1;
let userXProtectId = -1;
let userXProtectUntil = -1;
let slapMx = 0;
let slapMy = 0;

let otLinesPass = -1;
let otLinesShooter = -1;
let otLines = 0;
/** One-timer band at release. Own half matches a normal shot. */
let otZone: "own" | "nz" | "oz" = "oz";
let shotIron: { kind: "post" | "bar"; z: number; y: number } | null = null;
let shotSharp = 0;
let shotReleaseZ = 0;
let shotAttack: 1 | -1 = 1;
let shotBelowLine = false;
let shotFromLine = 99;
let meshAbsorbShot = false;
let belowLineDeflectId = -1;
let meshRestUntil = -1;
let meshRestY = 0;
let meshRestShelf = false;
/** How long the loose puck has been sitting on a cage roof. */
let shelfSettleT = 0;
/** How long a loose puck has stayed under PUCK_FROZEN_VH. */
let puckStillT = 0;
/** Net that last rang, and when. Compact butterfly holds in that end for a short window. */
let ironStanceEnd: 1 | -1 | 0 = 0;
let ironStanceT = -20;
/** Pose chosen for this iron shot, so the hands do not flicker as the puck moves. */
const ironPoseLatch = new Map<number, { shoot: number; pose: string }>();
let ironResolved: "in" | "back" | "out" | null = null;

export function clearIronResolved(): void {
  ironResolved = null;
}

export function takeIronResolved(): "in" | "back" | "out" | null {
  const resolved = ironResolved;
  ironResolved = null;
  return resolved;
}

export function ironResolvedNow(): "in" | "back" | "out" | null {
  return ironResolved;
}

const PERIOD_SECONDS = GAME_CLOCK_DISPLAY_MINUTES * 60;
const ROLLER_PERIOD_SECONDS = ROLLER_CLOCK_DISPLAY_MINUTES * 60;
const PERIOD_END_HOLD = 2;
/** Real seconds of celebration after the final buzzer, then a new game. */
const MATCH_END_HOLD = 12;
let matchEndHold = 0;
/** A counted goal in Game overtime. The post-goal flow ends the match instead of facing off. */
let overtimeWinner = false;

function scrimmageWinner(
  homeGone: readonly boolean[] = world.scrimmageHomeGone,
  awayGone: readonly boolean[] = world.scrimmageAwayGone,
): "home" | "away" | null {
  const ui = useGame.getState();
  if (ui.clockMode !== "scrimmage") return null;
  const homeScored = awayGone.filter(Boolean).length;
  const awayScored = homeGone.filter(Boolean).length;
  if (ui.scrimmageAwayTargets > 0 && homeScored >= ui.scrimmageAwayTargets) return "home";
  if (ui.scrimmageHomeTargets > 0 && awayScored >= ui.scrimmageHomeTargets) return "away";
  return null;
}

/** Winner of the round that just ended. Applied on the next fresh reset, not during the banner. */
let scrimmageBump: { winner: "home" | "away"; home: DrillTargets; away: DrillTargets } | null =
  null;

function nextScrimmageCount(n: DrillTargets): DrillTargets {
  if (n === 4) return 8;
  if (n === 8) return 12;
  if (n === 12) return 16;
  return 16;
}

function noteScrimmageProgress(winner: "home" | "away"): void {
  const ui = useGame.getState();
  scrimmageBump = { winner, home: ui.scrimmageHomeTargets, away: ui.scrimmageAwayTargets };
}

onScrimmageTargetsSet(() => {
  scrimmageBump = null;
});

/** The loser defends more targets next round. The winner's net stays. A manual count cancels it. */
function applyScrimmageProgress(): void {
  const bump = scrimmageBump;
  scrimmageBump = null;
  if (!bump) return;
  const ui = useGame.getState();
  if (ui.clockMode !== "scrimmage") return;
  if (ui.scrimmageHomeTargets !== bump.home || ui.scrimmageAwayTargets !== bump.away) return;
  if (bump.winner === "home") {
    const next = nextScrimmageCount(bump.away);
    if (next !== bump.away) ui.setScrimmageAwayTargets(next);
  } else {
    const next = nextScrimmageCount(bump.home);
    if (next !== bump.home) ui.setScrimmageHomeTargets(next);
  }
}

function endScrimmageMatch(): boolean {
  let winner = scrimmageWinner();
  // Instant replay rewinds the live boards. Chase, and a skip, can stop on
  // the frame before the knockdown. The hold is the post-goal set from when
  // the replay started, so the last target still counts.
  if (!winner && goalBoardHold) {
    const heldHome = goalBoardHold.scrimmageHomeGone;
    const heldAway = goalBoardHold.scrimmageAwayGone;
    winner = scrimmageWinner(heldHome, heldAway);
    if (winner) {
      world.scrimmageHomeGone = heldHome.slice();
      world.scrimmageAwayGone = heldAway.slice();
      const homeScored = heldAway.filter(Boolean).length;
      const awayScored = heldHome.filter(Boolean).length;
      useGame.getState().setScrimmageDown(homeScored, awayScored);
    }
  }
  if (!winner) return false;
  const fresh = !world.periodOver;
  world.periodOver = true;
  world.goalSide = winner;
  world.whistle = null;
  const ui = useGame.getState();
  ui.setGoalSide(winner);
  ui.setPeriodOver(true);
  ui.setWhistle(null);
  if (fresh) {
    if (winner === "home") armCpuKitCycle();
    noteScrimmageProgress(winner);
  }
  return true;
}

export function resetWorld(opts?: { keepScore?: boolean; keepReplay?: boolean }): void {
  // A faceoff keeps the session stream. A new game draws a new seed.
  if (!opts?.keepScore) beginSimSession();
  periodEndUserPlay = false;
  shelfSettleT = 0;
  clearMeshPockets();
  puckStillT = 0;
  if (!opts?.keepScore) disarmCpuKitCycle();
  world.poseHold = false;
  world.namedPose = null;
  world.namedPoseIndex = null;
  const uiAtStart = useGame.getState();
  const pauseEdited = world.pauseDirty;
  const liveFree = uiAtStart.freeCamLive;
  const holdLive = !opts?.keepScore && (pauseEdited || liveFree);
  const holdOrbit =
    !opts?.keepScore &&
    !holdLive &&
    uiAtStart.paused &&
    uiAtStart.camMode === "freestyle" &&
    world.freeCam.captured;
  const heldTheta = world.freeCam.theta;
  const heldPhi = world.freeCam.phi;
  const heldRadius = world.freeCam.radius;
  checkAbsorbed.clear();
  checkCycleIds.clear();
  divePokeRoll.clear();
  burstPoseW.clear();
  checkCloseLeft.clear();
  shoulderCheckArmed.clear();
  passerCheckedAt.clear();
  passSpeedCutFor = -1;
  refStayPut.delete(world.ref);
  refStayPut.delete(world.ref2);
  refStayPut.delete(world.ref3);
  refStayPut.delete(world.ref4);
  clearGoalReactions();
  matchEndHold = 0;
  overtimeWinner = false;
  clearShootout();
  world.benchDump = null;
  world.lineBrawl = null;
  world.drillGhosts = [];
  world.drillCards = [];
  world.drillCheer = 0;
  setDrillPipeHit(false);
  setDrillFromPass(false);
  setDrillPassSide(false);
  setDrillPuckLive(false);
  setDrillRecastAt(Infinity);
  setDrillFlightStashed(false);
  setDrillNetTouch(false);
  deleteDrillSettled(world.puck);
  setDrillWinPuck(null);
  setDrillWinAt(-10);
  setDrillWinKicked(false);
  setDrillWinLodged(false);
  setDrillEncoreLive(false);
  setDrillEncoreAt(-10);
  setDrillEncoreShots(0);
  setDrillPuckFrozen(false);
  setDrillPin(null);
  setDrillWinPin(null);
  const ui = useGame.getState();
  world.periodEndT = 0;
  if (ui.periodBreak !== 0) ui.setPeriodBreak(0);
  if (ui.clockMode === "drill") {
    assignHomeAttack(OPENING_HOME_ATTACK);
    world.faceX = 0;
    world.faceZ = 0;
  }
  if (!opts?.keepScore) {
    if (ui.clockMode !== "drill") {
      world.faceX = 0;
      world.faceZ = 0;
    }
    refLaneLocked = false;
    ui.setHomeScore(0);
    ui.setAwayScore(0);
    ui.resetTeamShots();
    ui.setGoalSide(null);
    world.goalTicker = 0;
    world.goalSide = null;
    world.period = 1;
    world.periodOver = false;
    const openingClock =
      ui.clockMode === "roller"
        ? ROLLER_PERIOD_SECONDS
        : ui.clockMode === "scrimmage" || ui.clockMode === "shootout"
          ? 0
          : PERIOD_SECONDS;
    world.periodClock = openingClock;
    ui.setPeriod(1);
    ui.setPeriodOver(false);
    ui.setPeriodClock(openingClock);
    clearIceWear();
    if (!opts?.keepReplay) clearReplayBuf();
    else clearReplaySession();
    world.ppRelease = null;
    world.ppChaos = false;
    ui.setLiveHome(ui.homeLineup);
    ui.setLiveAway(ui.awayLineup);
    if (ui.clockMode !== "drill") assignHomeAttack(OPENING_HOME_ATTACK);
    world.aimCompassLock = null;
    applyScrimmageProgress();
    resetScrimmageBoards();
  }
  resetSkaters();
  if (!opts?.keepScore) ui.bumpLineup();
  if (ui.clockMode === "drill") {
    applyDrillPromote();
    resetDrill();
    beginDrillDrop();
    world.periodClock = 0;
    ui.setPeriodClock(0);
    ui.setPeriodOver(false);
  }
  ui.setHasPuck(false);
  if (ui.clockMode === "drill") {
    const u =
      world.skaters.find((s) => s.id === world.userId) ??
      world.skaters.find((s) => s.side === "home");
    if (u) {
      world.userId = u.id;
      u.x = drillStartX();
      u.z = 0;
      u.vx = 0;
      u.vz = 0;
      u.yaw = drillFaceYaw();
    }
    world.drillView += 1;
  }
  ui.setCharge(0, null);
  ui.setWhistle(null);
  clearDelayedOffside();
  ui.setSpeed(0);
  ui.setShotKind(null);
  clearShotTrack();
  ui.resetPracticeShots();
  freshSkillGesture();
  clearSkillStickHit();
  clearSkillProtect();
  ui.setReplay(false);
  beginUserCheck();
  if (holdLive || holdOrbit) {
    world.freeCam.theta = heldTheta;
    world.freeCam.phi = heldPhi;
    world.freeCam.radius = heldRadius;
    world.freeCam.tx = world.puck.x;
    world.freeCam.ty = Math.max(0.45, world.puck.y);
    world.freeCam.tz = world.puck.z;
    world.freeCam.captured = true;
    if (holdLive) {
      ui.setCamMode("freestyle");
      ui.setFreeCamLive(true);
      world.freeCamReapply = false;
    } else {
      world.freeCamReapply = true;
    }
  } else {
    world.freeCamReapply = false;
  }
  if (!opts?.keepScore && ui.clockMode === "shootout") beginShootout();
}

const FACEOFF_BACK_P = 0.12;
let faceoffBackId = -1;
let faceoffBackSwingAt = Infinity;

/** One defender, on about 12% of faceoffs, back skates and then throws a check. */
function armFaceoffBackSkate(): void {
  faceoffBackId = -1;
  faceoffBackSwingAt = Infinity;
  if (simRand() > FACEOFF_BACK_P) return;
  const cpu = world.skaters.filter(
    (s) =>
      s.id !== world.userId &&
      s.kind !== "goalie" &&
      s.id !== world.homeDot &&
      s.id !== world.awayDot,
  );
  const defs = cpu.filter((s) => s.kind === "defense");
  const pool = defs.length > 0 ? defs : cpu;
  if (pool.length === 0) return;
  const pick = pool[Math.floor(simRand() * pool.length)]!;
  faceoffBackId = pick.id;
  faceoffBackSwingAt = world.time + 0.5;
}

/** Sets or clears backskate for one CPU skater or CPU goalie. */
function refreshCpuBackskate(s: Skater): void {
  if (s.id === world.userId) return;
  if (s.dive > 0.04 || s.tumble !== 0 || s.stun > 0.04 || s.struck > 0.18 || world.stoppage) {
    if (s.id !== faceoffBackId) s.backskate = false;
    return;
  }
  if (s.id === faceoffBackId) {
    s.backskate = true;
    if (world.time >= faceoffBackSwingAt && s.hit <= 0) {
      s.hit = 0.42;
      armCheckSwing(s);
      faceoffBackId = -1;
    }
    return;
  }
  if (cpuOffensiveBackBand(s)) {
    s.backskate = true;
    return;
  }
  const holder = world.puck.owner !== null ? world.skaters[world.puck.owner] : null;
  s.backskate =
    !!holder && holder.side !== s.side && holder.kind !== "goalie" && cpuBetweenCarrier(s, holder);
}

/** Auto deke timer starts here and the named pose holds until it falls through the end. */
const AUTO_DEKE_START = 1.05;
const AUTO_DEKE_END = 0.02;
/** Opening beat of a check, then shoulder check 2 for the rest of the swing. */
const SHOULDER_CHECK_LEAD = 0.12;

/**
 * auto deke 1, then auto deke 2, then auto deke 1.
 * The three phases split the deke pose window into equal thirds.
 */
export function autoDekePoseName(deke: number): "autoDeke1" | "autoDeke2" {
  const third = (AUTO_DEKE_START - AUTO_DEKE_END) / 3;
  const mid = AUTO_DEKE_START - third;
  const late = AUTO_DEKE_START - 2 * third;
  if (deke > mid) return "autoDeke1";
  if (deke > late) return "autoDeke2";
  return "autoDeke1";
}

/**
 * Draw roots sit 0.79 m apart so the crouch can reach the dot.
 * A standing body does not fit there. After the puck is live, keep the
 * centers this far apart and step them onto opposite shoulders.
 */
const FACEOFF_BODY_GAP = 1.55;
const FACEOFF_SHOULDER = 0.42;
let faceoffClearUntil = -1;

function faceoffCenters(): [Skater, Skater] | null {
  if (world.homeDot < 0 || world.awayDot < 0 || world.homeDot === world.awayDot) return null;
  const home = world.skaters[world.homeDot];
  const away = world.skaters.find((s) => s.id === world.awayDot);
  if (!home || !away || home.kind === "goalie" || away.kind === "goalie") return null;
  return [home, away];
}

function shiftSkater(s: Skater, dx: number, dz: number): void {
  s.x += dx;
  s.z += dz;
  if (world.puck.owner === s.id) {
    world.puck.x += dx;
    world.puck.z += dz;
  }
}

/** Once, as the draw ends. Back off the dot line, then apart on the shoulders. */
function releaseFaceoffCenters(): void {
  if (useGame.getState().clockMode === "drill") return;
  faceoffClearUntil = world.time + 1.6;
  const pair = faceoffCenters();
  if (!pair) return;
  const [home, away] = pair;
  let dx = away.x - home.x;
  let dz = away.z - home.z;
  let dist = Math.hypot(dx, dz);
  if (dist < 1e-4) {
    dx = defendDir("away") || 1;
    dz = 0;
    dist = 1;
  }
  const nx = dx / dist;
  const nz = dz / dist;
  const back = Math.max(0, FACEOFF_BODY_GAP - dist) * 0.5;
  let px = -nz;
  let pz = nx;
  const winner = world.puck.owner === home.id ? home : world.puck.owner === away.id ? away : null;
  if (winner) {
    const blade = stickBlade(winner);
    if ((blade.x - winner.x) * px + (blade.z - winner.z) * pz < 0) {
      px = -px;
      pz = -pz;
    }
  }
  const homeSx = winner === home ? px : -px;
  const homeSz = winner === home ? pz : -pz;
  shiftSkater(home, -nx * back + homeSx * FACEOFF_SHOULDER, -nz * back + homeSz * FACEOFF_SHOULDER);
  shiftSkater(away, nx * back - homeSx * FACEOFF_SHOULDER, nz * back - homeSz * FACEOFF_SHOULDER);
  const rv = (away.vx - home.vx) * nx + (away.vz - home.vz) * nz;
  if (rv < 0) {
    home.vx += nx * rv * 0.5;
    home.vz += nz * rv * 0.5;
    away.vx -= nx * rv * 0.5;
    away.vz -= nz * rv * 0.5;
  }
}

/** Hard gap while the two centers leave the dot. Closing speed is removed, not bounced.
 *  forReplay applies that same gap during the ceremony so the snap is not the dot lock.
 */
function holdFaceoffGap(forReplay = false): void {
  if (!forReplay && (world.faceoff || world.time > faceoffClearUntil)) return;
  const pair = faceoffCenters();
  if (!pair) return;
  const [home, away] = pair;
  let dx = away.x - home.x;
  let dz = away.z - home.z;
  let dist = Math.hypot(dx, dz);
  if (dist < 1e-4) {
    dx = defendDir("away") || 1;
    dz = 0;
    dist = 1;
  }
  const nx = dx / dist;
  const nz = dz / dist;
  if (dist < FACEOFF_BODY_GAP) {
    const pen = FACEOFF_BODY_GAP - dist;
    shiftSkater(home, -nx * pen * 0.5, -nz * pen * 0.5);
    shiftSkater(away, nx * pen * 0.5, nz * pen * 0.5);
  } else if (dist > FACEOFF_BODY_GAP + 0.45) {
    return;
  }
  const rv = (away.vx - home.vx) * nx + (away.vz - home.vz) * nz;
  if (rv < 0) {
    home.vx += nx * rv * 0.5;
    home.vz += nz * rv * 0.5;
    away.vx -= nx * rv * 0.5;
    away.vz -= nz * rv * 0.5;
  }
}

function assignHomeAttack(next: 1 | -1): void {
  if (world.homeAttack === next) return;
  world.homeAttack = next;
  world.periodView += 1;
}

export function attackDir(side: "home" | "away"): number {
  return side === "home" ? world.homeAttack : -world.homeAttack;
}

export function defendDir(side: "home" | "away"): number {
  return -attackDir(side);
}

export function faceYaw(side: "home" | "away"): number {
  return attackDir(side) > 0 ? -Math.PI / 2 : Math.PI / 2;
}

function cornerSnipeLive(): boolean {
  return world.lastShotCorner && world.reboundN === 0 && world.time - world.lastShoot < 0.75;
}

export function nearestFoe(s: Skater): { d: number; foe: Skater | null } {
  let best = Infinity;
  let foe: Skater | null = null;
  for (const o of world.skaters) {
    if (o.side === s.side || o.kind === "goalie") continue;
    const d = Math.hypot(o.x - s.x, o.z - s.z);
    if (d < best) {
      best = d;
      foe = o;
    }
  }
  return { d: best, foe };
}

/** How far a chase aim may sit from the end boards. About a body plus a margin. */
const END_CHASE_PAD = 0.9;
const wingAim = new Map<number, { tx: number; tz: number }>();
let wingAimFrame = Number.NaN;
let passChaseFrame = Number.NaN;
let passChaseId = -1;
let pathChaseFrame = Number.NaN;
let pathChaseId = -1;
let pathChaseAway = -1;
/** Defenseman who carried the puck out of the neutral zone. -1 when the rush is not his. */
let dLedRushId = -1;
/** Opposite wing's neutral-zone lane. Locked until he reaches the attacking blue. */
const dLedLaneZ = new Map<number, number>();
let nzSafetyFrame = Number.NaN;
let nzSafetyId = -1;
let endChaseHome = -1;
let endChaseAway = -1;

const passIntercepts = new Map<number, PassIntercept>();
let passInterceptFrame = Number.NaN;
let passInterceptPrimary = -1;

let otMeetFrame = Number.NaN;
let otMeetId = -1;
let otMeetPass = Number.NaN;
let otMeetLatched = -1;

/** About 35°. Inside this, the body is already on the net and yaw is left alone. */
const NET_FACE_CONE = 0.82;

/** Dot of heading with the attacking net. 1 faces that net. Same heading as faceYaw. */
function netFaceAlign(s: Skater): number {
  const attack = shotFaceAttack(s);
  const dx = attack * GOAL_LINE_X - s.x;
  const dz = -s.z;
  const d = Math.hypot(dx, dz) || 1;
  const h = heading(s.yaw);
  return (h.fx * dx + h.fz * dz) / d;
}

/** A turn here would fight a dive, a tumble, or a rim from behind the goal line. */
function shotFaceUnsafe(s: Skater): boolean {
  if (s.kind === "goalie") return true;
  if (s.tumble !== 0 || s.dive > 0.04) return true;
  if (behindOwnGoalLine(s)) return true;
  return false;
}

/**
 * Drill always shoots at +X. Other modes follow the shooter's attack end.
 * homeAttack is -1 in drill, so attackDir would turn a shot away from the net.
 */
function shotFaceAttack(s: Skater): 1 | -1 {
  if (useGame.getState().clockMode === "drill") return drillAttackSide();
  return attackDir(s.side) as 1 | -1;
}

/**
 * Smooth turn onto the attacking net. No snap, and no change once he is in the cone.
 * Net vector is attack * GOAL_LINE_X, then turnToward, the same yaw as faceYaw.
 */
function turnTowardNet(s: Skater, dt: number, rate: number): void {
  if (shotFaceUnsafe(s) || netFaceAlign(s) >= NET_FACE_CONE) return;
  const attack = shotFaceAttack(s);
  s.yaw = turnToward(s.yaw, attack * GOAL_LINE_X - s.x, -s.z, rate, dt);
}

/** One step of the release turn. The follow-through keeps going on later frames. */
function faceShotRelease(s: Skater): void {
  turnTowardNet(s, 1 / 60, 22);
}

/** Wide enough for a point one-timer. Does not decide who skates to the intercept. */
function canFaceForShot(s: Skater): boolean {
  if (behindOwnGoalLine(s)) return false;
  const attack = shotFaceAttack(s);
  const depth = (attack * GOAL_LINE_X - s.x) * attack;
  return depth > 1.2 && depth < 26 && Math.abs(s.z) < 12.6;
}

function passArrivalEta(s: Skater): number {
  const flight = passFlightLine(s.x, s.z);
  if (flight.spd < 1.2 || flight.along <= 0.05) return 99;
  return flight.along / flight.spd;
}

/**
 * A shot is about to come off this stick: an armed one-timer (including a lateral
 * pass to the point), an away shot off an attacking pass, or a windup he already owns.
 * An ordinary catch with no shot stays on his current facing.
 */
function shotFaceBeforeRelease(s: Skater): boolean {
  if (s.kind === "goalie" || s.id === world.userId || shotFaceUnsafe(s)) return false;
  if (world.puck.owner === s.id && s.windup > 0.12 && canFaceForShot(s)) return true;
  if (!teamPassLive(s.side) || !canFaceForShot(s)) return false;
  const named = world.lastPassTo === s.id && !passClearlyMissed(s);
  if (namedReceiverOwnsPass()) {
    if (!named) return false;
    if (s.side === "home" && !world.oneTimerArmed && s.windup <= 0.04) return false;
    if (s.side === "away" && !passAttacksNet(s.side) && !world.oneTimerArmed) return false;
    return true;
  }
  if (world.oneTimerArmed) {
    const recv = oneTimerReceiver();
    if (recv && recv.id === s.id) return true;
    if (s.id === oneTimerMeetId()) return true;
  }
  return s.side === "away" && s.id === oneTimerMeetId() && passAttacksNet(s.side);
}

/**
 * integrateSkater turns yaw toward travel. A shot squares to the net in the last
 * 0.15–0.35 s, then the follow-through holds that facing. One-timers and wrist shots share it.
 */
function squareShotFace(s: Skater, dt: number): void {
  if (s.kind === "goalie") return;
  if (s.follow > 0.02 && world.lastShooter === s.id) {
    turnTowardNet(s, dt, 14);
    return;
  }
  if (s.id === world.userId) {
    if (
      world.puck.owner === s.id &&
      s.windup > 0.08 &&
      world.shotWindupT > 0.18 &&
      canFaceForShot(s)
    ) {
      turnTowardNet(s, dt, 10);
    }
    return;
  }
  if (!shotFaceBeforeRelease(s)) return;
  const eta = passArrivalEta(s);
  const gap = Math.hypot(s.x - world.puck.x, s.z - world.puck.z);
  const owned = world.puck.owner === s.id;
  if (owned || (eta > 0 && eta <= 0.35) || (gap < 1.6 && eta < 0.5)) {
    turnTowardNet(s, dt, 22);
    return;
  }
  if (eta < 1.6) {
    const puck = world.puck;
    s.yaw = turnToward(s.yaw, puck.x - s.x, puck.z - s.z, 7, dt);
  }
}

const RUSH_JOIN_BEHIND = 6;
/** 1 once a corner player has arrived. Stops the settle from twitching. */
const cornerCalm = new Map<number, number>();

let faceoffWonAt = -10;
/** Breakout hold ends at this sim time. -1 when no faceoff was just won. */
let faceoffBreakoutUntil = -1;
const faceoffDSpot = new Map<number, { x: number; z: number }>();

let depthFrame = Number.NaN;
let depthId = -1;
let boardCutId = -1;
let boardCutX = 0;
let boardCutZ = 0;

let wallFrame = Number.NaN;
let wallPlan: WallPlan | null = null;
/** +1 skates toward the adjusted end, -1 toward the original. */
const halfRangeDir = new Map<number, 1 | -1>();
/** This loose pass left the glass or was sent as a rim, bank, or carom. Cleared on the next launch. */
let boardLeavePass = false;

let railFrame = Number.NaN;
let railCache: RailPt[] | null = null;
let railExportDirty = false;

/** Goal line out to the tops of the end-zone faceoff circles (20 ft + radius). */
function goalieCircleTop(): number {
  return GOAL_LINE_X - FACEOFF_EZ_X + FACEOFF_R;
}

/** Positive toward center ice, from this goalie's goal line. */
function goalieFromLine(side: "home" | "away", x: number): number {
  const mouth = defendDir(side) * GOAL_LINE_X;
  return (x - mouth) * attackDir(side);
}

/**
 * Behind a goal line toward the end glass, or in that end's corner.
 * The corner includes the last metre in front of the paint, wide of the posts,
 * where the lane clamp (mouth ± 2.6) never lets a skater arrive.
 */
function chaseEndAt(x: number, z: number): 1 | -1 | 0 {
  if (x >= GOAL_LINE_X - 0.06) return 1;
  if (x <= -(GOAL_LINE_X - 0.06)) return -1;
  const end = (x >= 0 ? 1 : -1) as 1 | -1;
  const past = (x - end * GOAL_LINE_X) * end;
  if (past > -1.35 && Math.abs(z) > GOAL_W / 2 + 2.4) return end;
  return 0;
}

function looseEnd(puck: Puck): 1 | -1 | 0 {
  if (puck.owner !== null || puck.y > 1.25) return 0;
  return chaseEndAt(puck.x, puck.z);
}

function cageClearZ(radius: number): number {
  return GOAL_W / 2 + radius + GOAL_RED_R + 0.28;
}

function chaseRoom(): number {
  return RINK_L / 2 - END_CHASE_PAD - GOAL_LINE_X;
}

function chasePathBlocked(x0: number, z0: number, x1: number, z1: number, radius: number): boolean {
  if (segmentHitsCage(x0, z0, x1, z1)) return true;
  const steps = 6;
  for (let i = 1; i <= steps; i++) {
    const t = i / steps;
    if (resolveCage(x0 + (x1 - x0) * t, z0 + (z1 - z0) * t, radius, true).hit) return true;
  }
  return false;
}

function onIce(x: number, z: number, radius: number): { tx: number; tz: number } {
  const ice = resolveRink(x, z, radius);
  return { tx: ice.x, tz: ice.z };
}

/** Lead the puck, then shove an aim that sits in the cage out beside or behind it. */
function aimPastGoal(
  px: number,
  pz: number,
  vx: number,
  vz: number,
  end: 1 | -1,
  radius: number,
): { tx: number; tz: number } {
  const mouth = end * GOAL_LINE_X;
  const clear = cageClearZ(radius);
  const side = (Math.sign(pz) || 1) as 1 | -1;
  const room = chaseRoom();
  let tx = px + vx * 0.16;
  let tz = pz + vz * 0.16;
  const endX = end * (RINK_L / 2 - END_CHASE_PAD);
  if (end > 0) tx = Math.min(tx, endX);
  else tx = Math.max(tx, endX);
  const along = (tx - mouth) * end;
  const inCage =
    (along > -0.02 && along < GOAL_D + radius + 0.08 && Math.abs(tz) < clear - 0.05) ||
    resolveCage(tx, tz, radius, true).hit;
  if (inCage) {
    const deep = along > GOAL_D * 0.45;
    if (deep) {
      const back = Math.min(Math.max(along, GOAL_D + radius + 0.5), room);
      tx = mouth + end * back;
      if (Math.abs(tz) < clear) tz = side * clear;
    } else {
      tx = mouth - end * 0.4;
      tz = side * clear;
    }
  }
  return onIce(tx, tz, radius);
}

/**
 * Skate to a loose puck or a carrier behind the goal line.
 * Waypoints stay outside the posts. The last aim is the puck, led slightly,
 * and may sit past the goal line out to the end boards.
 */
function pursueAroundNet(
  s: Skater,
  px: number,
  pz: number,
  vx: number,
  vz: number,
  end: 1 | -1,
): { tx: number; tz: number } {
  const mouth = end * GOAL_LINE_X;
  const clear = cageClearZ(s.radius);
  const side = (Math.sign(pz) || Math.sign(s.z) || 1) as 1 | -1;
  const room = chaseRoom();
  const aim = aimPastGoal(px, pz, vx, vz, end, s.radius);
  const skater = s.kind !== "goalie";
  const frontGap = skater ? NET_SUPPORT_DEPTH : 0.4;
  const frontLat = skater ? Math.max(clear, NET_SUPPORT_LAT) : clear;
  const flank = onIce(mouth - end * frontGap, side * frontLat, s.radius);
  const aimDepth = (mouth - aim.tx) * end;
  const onPuck = Math.hypot(s.x - px, s.z - pz) < 1.6;
  const shallow =
    skater && !onPuck && aimDepth < NET_SUPPORT_DEPTH && Math.abs(aim.tz) > GOAL_W / 2;
  const use = shallow ? flank : aim;
  if (
    !chasePathBlocked(s.x, s.z, use.tx, use.tz, s.radius) &&
    !resolveCage(use.tx, use.tz, s.radius, true).hit
  ) {
    return use;
  }

  const past = (s.x - mouth) * end;
  const wide = Math.abs(s.z) >= clear - 0.3;
  const behindNet = past > GOAL_D + 0.12;
  const backPast = Math.min(GOAL_D + s.radius + 0.62, room);
  const beside = onIce(mouth + end * backPast, side * clear, s.radius);

  if (behindNet) {
    const mySide = (Math.sign(s.z) || side) as 1 | -1;
    const depth = Math.min(room, Math.max(past, backPast, (px - mouth) * end));
    const deepX = mouth + end * depth;
    const atPuck = onIce(deepX, aim.tz, s.radius);
    if (
      !resolveCage(atPuck.tx, atPuck.tz, s.radius, true).hit &&
      !chasePathBlocked(s.x, s.z, atPuck.tx, atPuck.tz, s.radius)
    ) {
      return atPuck;
    }
    const hold = onIce(deepX, mySide * Math.max(clear, Math.abs(s.z)), s.radius);
    if (!chasePathBlocked(s.x, s.z, hold.tx, hold.tz, s.radius)) return hold;
    const cross = onIce(deepX, side * clear, s.radius);
    if (!chasePathBlocked(s.x, s.z, cross.tx, cross.tz, s.radius)) return cross;
    return hold;
  }

  if (!wide && past < GOAL_D * 0.35) {
    const nearFlank = Math.hypot(s.x - flank.tx, s.z - flank.tz) < 1.25;
    if (nearFlank && !chasePathBlocked(s.x, s.z, beside.tx, beside.tz, s.radius)) return beside;
    return flank;
  }
  if (!chasePathBlocked(s.x, s.z, beside.tx, beside.tz, s.radius)) return beside;
  return flank;
}

function retrieveAroundNet(s: Skater, puck: Puck, end: 1 | -1): { tx: number; tz: number } {
  return pursueAroundNet(s, puck.x, puck.z, puck.vx, puck.vz, end);
}

function clampRetrieve(tx: number, tz: number, end: 1 | -1): { tx: number; tz: number } {
  return clampLane(tx, tz, end, end);
}

/** Positive when the goalie is past his goal line, toward the end boards. */
function goalieLineDepth(s: Skater): number {
  const end = goalieOwnEnd(s);
  return (s.x - end * GOAL_LINE_X) * end;
}

function goaliePostClear(s: Skater): number {
  return GOAL_W / 2 + s.radius + GOAL_RED_R + 0.32;
}

function goalieRouteBlocked(
  x0: number,
  z0: number,
  x1: number,
  z1: number,
  radius: number,
): boolean {
  if (segmentHitsCage(x0, z0, x1, z1)) return true;
  const steps = 8;
  for (let i = 1; i <= steps; i++) {
    const t = i / steps;
    if (resolveCage(x0 + (x1 - x0) * t, z0 + (z1 - z0) * t, radius, true).hit) return true;
  }
  return false;
}

function puckAtGoalieCircleTop(side: "home" | "away"): boolean {
  const puck = world.puck;
  if (puck.owner !== null || puck.y > 1.25) return false;
  const fromLine = goalieFromLine(side, puck.x);
  const top = goalieCircleTop();
  return fromLine >= -0.05 && fromLine <= top + 0.05 && Math.abs(puck.z) <= FACEOFF_SPOT_Z + 0.05;
}

/**
 * A circle-top chase must not coast past those tops on arrival.
 * Stick steering and a real knockdown are left alone.
 */
function sealGoalieCircleChases(userSteering: boolean): void {
  if (shootoutWinnerDecided()) {
    goalieCircleChase.clear();
    return;
  }
  const top = goalieCircleTop();
  const sideLim = FACEOFF_SPOT_Z;
  for (const s of world.skaters) {
    if (s.kind !== "goalie" || !goalieCircleChase.has(s.id)) continue;
    if ((userSteering && s.id === world.userId) || s.tumble !== 0 || s.struck > 0.18) {
      goalieCircleChase.delete(s.id);
      continue;
    }
    const attack = attackDir(s.side);
    const mouth = defendDir(s.side) * GOAL_LINE_X;
    const here = (s.x - mouth) * attack;
    if (here > top) {
      s.x = mouth + attack * top;
      const out = s.vx * attack;
      if (out > 0) s.vx -= attack * out;
    }
    if (Math.abs(s.z) > sideLim) {
      const sign = Math.sign(s.z) || 1;
      s.z = sign * sideLim;
      if (s.vz * sign > 0) s.vz = 0;
    }
    const puck = world.puck;
    const chasing = puck.owner === s.id || (puck.owner === null && puckAtGoalieCircleTop(s.side));
    if (!chasing || (here < 2 && Math.abs(s.z) < 2)) goalieCircleChase.delete(s.id);
  }
}

function goalieFar(s: Skater): boolean {
  if (s.tumble !== 0 || s.struck > 0.18 || s.stun > 0.08) return true;
  return goalieOutOfCrease(s);
}

/** Loose 0.75, carrying 0.5. Applied once on every goalie skate cap. */
function goaliePace(s: Skater): number {
  return world.puck.owner === s.id ? 0.5 : 0.75;
}

function goalieSkateCap(s: Skater): number {
  const mul = s.side === "home" ? userMul("off") : cpuMul("off");
  return WINGER_BURST * (s.id === world.userId ? 1.14 : 0.9) * mul * goaliePace(s);
}

function decayGoalieDown(s: Skater, dt: number): void {
  s.stun = Math.max(0, s.stun - dt);
  if (s.struck > 0) s.struck = Math.max(0, s.struck - dt);
  if (s.tumble !== 0) {
    const u = Math.max(0, (s.struck - 0.14) / 1.54);
    const sign = Math.sign(s.tumble) || 1;
    s.tumble = sign * Math.min(Math.abs(s.tumble), 1.3 * u);
    if (u <= 0) {
      s.tumble = 0;
      s.tumbleSpin = 0;
    }
  }
  syncCheckCycle(s);
}

function skateGoalieBack(s: Skater, dt: number): void {
  const spot = goalieCreasePoint(s);
  skateGoalieTo(s, spot.x, spot.z, dt);
}

/**
 * Cage post sweep in bouncePuckCage. About a pipe width: a center inside this
 * of the post is iron. A wider miss is not a contact. A near miss still seals.
 */
/** How far past this goal line a projected intercept is still worth skating to. */
const GOALIE_INTERCEPT_LOOK = 3.8;
/** Drive only while the puck will meet the goal line inside this window. */
const GOALIE_INTERCEPT_DRIVE_T = 3.0;
const GOALIE_INTERCEPT_DRIVE_MIN = 0.1;
/** Body center just inside the crease, in front of the goal-line plane. */
const GOALIE_INTERCEPT_INSIDE = 0.45;

/**
 * Where this loose puck crosses the goalie's goal-line plane.
 * end +1, line = +GOAL_LINE_X. A puck at line − 6 m with vx = +8 meets it in 0.75 s.
 * end −1, line = −GOAL_LINE_X. A puck at line + 6 m with vx = −8 meets it in 0.75 s.
 * z is held inside the crease radius. Null when x-speed is too small or the crossing is outside 0..3.8 s.
 */
function goalieLineIntercept(s: Skater): { x: number; z: number; t: number } | null {
  if (s.kind !== "goalie") return null;
  const puck = world.puck;
  if (Math.abs(puck.vx) < 0.1) return null;
  const end = goalieOwnEnd(s);
  const line = end * GOAL_LINE_X;
  // Still in front of this goal line. end +1: puck.x < line. end −1: puck.x > line.
  if ((puck.x - line) * end > 0) return null;
  const t = (line - puck.x) / puck.vx;
  if (t < 0 || t > GOALIE_INTERCEPT_LOOK) return null;
  const zRaw = puck.z + puck.vz * t;
  const half = CREASE_R;
  const z = Math.max(-half, Math.min(half, zRaw));
  return { x: line, z, t };
}

/**
 * Goal-line crossing z for this goalie's net, not clamped into the crease.
 * Null when the puck is not coming at the line inside the intercept window.
 * end +1 meets +GOAL_LINE_X. end −1 meets −GOAL_LINE_X.
 */
function shotMouthCrossZ(s: Skater): number | null {
  const puck = world.puck;
  if (Math.abs(puck.vx) < 0.1) return null;
  const end = goalieOwnEnd(s);
  const line = end * GOAL_LINE_X;
  if ((puck.x - line) * end > 0) return null;
  const t = (line - puck.x) / puck.vx;
  if (t < 0 || t > GOALIE_INTERCEPT_LOOK) return null;
  return puck.z + puck.vz * t;
}

/**
 * Post seal for either goalie only when the shot is missing wide.
 * The crossing has to sit clearly outside the posts, and the iron slide must
 * not be about to play it. A shot that can meet the net or the iron returns
 * null so that slide, or the shot track, can take it.
 */
function shotWidePost(s: Skater): number | null {
  if (s.kind !== "goalie") return null;
  if (!goalieShotSave(s)) return null;
  if (ironThreat(goalieOwnEnd(s))) return null;
  const cross = shotMouthCrossZ(s);
  const clear = GOAL_W / 2 + 0.35;
  if (cross === null || Math.abs(cross) <= clear) return null;
  return Math.sign(cross) * (GOAL_W / 2);
}

/**
 * Skate target for a loose puck that meets the crease soon.
 * x is a small step inside the crease so the body is not planted on the goal line.
 * The goal-line clamp in integrateSkater still stops a step that would cross behind it.
 * A shot in flight does not use this. Iron plays the iron slide. A shot that can
 * meet the net uses the shot track. A clear miss, with no iron slide, seals the post.
 */
function goalieInterceptDrive(s: Skater): { x: number; z: number } | null {
  if (world.puck.owner !== null) return null;
  if (goalieShotSave(s) || shotWidePost(s) !== null) return null;
  const hit = goalieLineIntercept(s);
  if (!hit || hit.t < GOALIE_INTERCEPT_DRIVE_MIN || hit.t > GOALIE_INTERCEPT_DRIVE_T) return null;
  if (Math.abs(hit.z) > CREASE_R) return null;
  const end = goalieOwnEnd(s);
  return { x: hit.x - end * GOALIE_INTERCEPT_INSIDE, z: hit.z };
}

/** Butterfly in the low slot, otherwise mid. Both keep the stick on the ice. */
export function goalieInterceptCreasePose(s: Skater): "goalieButterfly" | "goalieMid" | null {
  if (!goalieInterceptDrive(s)) return null;
  return puckInHighDanger(s.side) ? "goalieButterfly" : "goalieMid";
}

const goalieDekeLat = new Set<number>();

/**
 * Stay-and-reach record for one launched flight at this net.
 * Away end −1, line −GOAL_LINE_X. A puck at (−15.9, 3.97) with v (−11.7, −23.3)
 * crosses the goalie's x near z −17, outside the stick, so −CREASE_R is not an intercept.
 */
type ReleaseCover = {
  px: number;
  pz: number;
  vx: number;
  vz: number;
  gx: number;
  gz: number;
  /** Sign of the release z. 0 when the puck is inside the center deadzone. */
  side: -1 | 0 | 1;
  at: number;
};

const goalieReleaseCover = new Map<number, ReleaseCover>();
/** 45 mph. Slower loose pucks keep the crease intercept. */
const RELEASE_COVER_SPEED = 20;
/** Cosine under this is a deflection or a rebound. Drag along the same line stays. */
const RELEASE_COVER_TURN = 0.7;
/** Shot-track step cap. A crossing this slide cannot meet is not an intercept. */
const RELEASE_COVER_SLIDE = 6.2;
const RELEASE_OPEN_SLOP = 0.03;
/** |pz| inside this does not pick a side. */
const RELEASE_SIDE_DEAD = 0.35;
/** Named save pose waits this long after the latch. Five frames at 60 Hz. */
const RELEASE_POSE_READ = 5 / 60;

function clearReleaseFlight(s: Skater): boolean {
  const puck = world.puck;
  if (puck.owner !== null) return false;
  const end = goalieOwnEnd(s);
  const line = end * GOAL_LINE_X;
  // In front of this goal line. end +1: puck.x < line. end −1: puck.x > line.
  if ((puck.x - line) * end > -0.05) return false;
  if (Math.hypot(puck.vx, puck.vz) < RELEASE_COVER_SPEED) return false;
  return puck.vx * end > 5;
}

function releaseFlightEnded(s: Skater, cover: ReleaseCover): boolean {
  const puck = world.puck;
  if (puck.owner !== null) return true;
  const end = goalieOwnEnd(s);
  const line = end * GOAL_LINE_X;
  if ((puck.x - line) * end > 0.05) return true;
  const sp0 = Math.hypot(cover.vx, cover.vz);
  const sp = Math.hypot(puck.vx, puck.vz);
  if (sp0 < 1 || sp < 1) return true;
  return (cover.vx * puck.vx + cover.vz * puck.vz) / (sp0 * sp) < RELEASE_COVER_TURN;
}

/** Latch on the first clear frame. A new flight stores the goalie where he is now. */
function syncReleaseCover(s: Skater): ReleaseCover | null {
  const held = goalieReleaseCover.get(s.id);
  if (held && releaseFlightEnded(s, held)) goalieReleaseCover.delete(s.id);
  if (!goalieReleaseCover.has(s.id)) {
    if (!clearReleaseFlight(s)) return null;
    const puck = world.puck;
    const side: -1 | 0 | 1 = Math.abs(puck.z) < RELEASE_SIDE_DEAD ? 0 : puck.z > 0 ? 1 : -1;
    goalieReleaseCover.set(s.id, {
      px: puck.x,
      pz: puck.z,
      vx: puck.vx,
      vz: puck.vz,
      gx: s.x,
      gz: s.z,
      side,
      at: world.time,
    });
  }
  return goalieReleaseCover.get(s.id) ?? null;
}

/** Pose read. Hold is the five frames after the latch. Side is the release z. */
export function goalieReleaseRead(s: Skater): { hold: boolean; side: -1 | 0 | 1 } | null {
  const cover = goalieReleaseCover.get(s.id);
  if (!cover) return null;
  return { hold: world.time - cover.at < RELEASE_POSE_READ, side: cover.side };
}

/**
 * Where the stored ray crosses the goalie's release x.
 * end +1, vx > 0, t = (gx − px) / vx. end −1, vx < 0, the same quotient is positive.
 * Null when that point is outside the stick plus the shot-slide budget.
 */
function releaseInterceptZ(cover: ReleaseCover, end: 1 | -1): number | null {
  if (cover.vx * end <= 0.1) return null;
  const line = end * GOAL_LINE_X;
  if ((cover.gx - line) * end > 0.05) return null;
  const t = (cover.gx - cover.px) / cover.vx;
  if (!(t > 0 && t <= GOALIE_INTERCEPT_LOOK)) return null;
  const zAt = cover.pz + cover.vz * t;
  const reach = GOALIE_STICK_LEN + 0.2;
  if (Math.abs(zAt - cover.gz) > reach + RELEASE_COVER_SLIDE * t) return null;
  return zAt;
}

function releaseRayCovered(
  px: number,
  pz: number,
  mx: number,
  mz: number,
  gx: number,
  gz: number,
  reach: number,
): boolean {
  const dx = mx - px;
  const dz = mz - pz;
  const len2 = dx * dx + dz * dz;
  if (len2 < 1e-8) return Math.hypot(gx - px, gz - pz) <= reach;
  let t = ((gx - px) * dx + (gz - pz) * dz) / len2;
  if (t < 0) t = 0;
  else if (t > 1) t = 1;
  return Math.hypot(gx - (px + dx * t), gz - (pz + dz * t)) <= reach;
}

/** Uncovered length of this goal mouth as seen from the stored puck. */
function releaseOpening(cover: ReleaseCover, line: number, gz: number): number {
  const half = GOAL_W / 2;
  const reach = GOALIE_STICK_LEN + 0.2;
  const n = 96;
  const step = GOAL_W / n;
  let open = 0;
  for (let i = 0; i < n; i++) {
    const mz = -half + step * (i + 0.5);
    if (!releaseRayCovered(cover.px, cover.pz, line, mz, cover.gx, gz, reach)) open += step;
  }
  return open;
}

function closerToIntercept(z: number, base: number, hit: number): boolean {
  return Math.abs(z - hit) < Math.abs(base - hit) - 1e-3;
}

function pastIntercept(z: number, base: number, hit: number): boolean {
  if (Math.abs(hit - base) < 1e-4) return Math.abs(z - hit) > 1e-3;
  return (z - hit) * (base - hit) < 0;
}

/**
 * Keep a proposed crease z only when it moves toward a reachable point on the
 * stored ray and the mouth it leaves open is no larger than staying put.
 * A rejected proposal stays at the latched z. The caller still integrates.
 */
function limitReleasedCreaseZ(s: Skater, proposedZ: number): number {
  const cover = syncReleaseCover(s);
  if (!cover) return proposedZ;
  const end = goalieOwnEnd(s);
  const line = end * GOAL_LINE_X;
  const hit = releaseInterceptZ(cover, end);
  const stayOpen = releaseOpening(cover, line, cover.gz);
  const keeps =
    hit !== null &&
    closerToIntercept(proposedZ, cover.gz, hit) &&
    !pastIntercept(proposedZ, cover.gz, hit) &&
    releaseOpening(cover, line, proposedZ) <= stayOpen + RELEASE_OPEN_SLOP;
  if (keeps) return proposedZ;
  return cover.gz;
}

/** One lateral offset for this deflected flight, in about ±0.28 m. */
function deflectTrackBias(): number {
  const n = Math.sin(world.lastShoot * 12.9898 + 78.233) * 43758.5453;
  const u = n - Math.floor(n);
  return (u * 2 - 1) * 0.28;
}

/** Home-goalie trace on replay frames 1666-1672. Silent outside that window. */
function logGoalie(s: Skater, message: string): void {
  if (s.kind !== "goalie" || s.side !== "home") return;
  const frame = Math.round(world.time * 60);
  if (frame < 1666 || frame > 1672) return;
  console.log(`[G${frame}] ${message}`);
}

function logGoalieMove(s: Skater, tag: string, before: { x: number; z: number }): void {
  const dx = s.x - before.x;
  const dz = s.z - before.z;
  const dist = Math.hypot(dx, dz);
  if (dist < 0.05) return;
  logGoalie(
    s,
    `${tag}  (${before.x.toFixed(3)},${before.z.toFixed(3)}) → (${s.x.toFixed(3)},${s.z.toFixed(3)})  Δ=${dist.toFixed(3)}m`,
  );
}

function thinkGoalie(s: Skater, dt: number): void {
  // The series is over. Coast. Do not lerp back onto the crease dot.
  if (shootoutWinnerDecided()) {
    integrateSkater(s, 0, 0, 0, false, dt);
    keepInBowl(s);
    return;
  }
  // A shot that can meet the net or the iron is not a coast. The post seal
  // and the loose-puck intercept still take over below when they own the play.
  if (
    s.dive > 0 &&
    !goalieShotSave(s) &&
    !goalieInterceptDrive(s) &&
    shotWidePost(s) === null &&
    !ironThreat(goalieOwnEnd(s))
  ) {
    const sp = Math.hypot(s.vx, s.vz);
    const dx = sp > 0.2 ? s.vx / sp : 0;
    const dz = sp > 0.2 ? s.vz / sp : 0;
    integrateSkater(s, dx, dz, sp > 0.2 ? 1 : 0, false, dt);
    return;
  }
  logGoalie(s, `entry  (${s.x.toFixed(3)},${s.z.toFixed(3)})`);
  if (s.id !== world.userId) goalieLooseSkate.delete(s.id);
  const netX = defendDir(s.side) * (GOAL_LINE_X - 0.85);
  const puck = world.puck;
  const holder = puck.owner !== null ? world.skaters[puck.owner] : null;
  const attackOnMe = holder && holder.side !== s.side;
  const home = s.side === "home";
  const far = s.id !== world.userId && goalieFar(s);
  if (home && s.id !== world.userId && world.goalieRecallT > 0) {
    const shotAt = !holder && Math.hypot(puck.vx, puck.vz) > 5.5 && puck.vx * defendDir(s.side) > 5;
    if ((shotAt || attackOnMe) && !far) world.goalieRecallT = 0;
    else if (!far && Math.hypot(s.x - netX, s.z) < 2.45) {
      world.goalieRecallT = Math.max(0, world.goalieRecallT - dt);
    }
  }

  if (world.faceoff && world.faceoffPhase !== "live") {
    const spot = goalieCreasePoint(s);
    s.x += (spot.x - s.x) * Math.min(1, 8 * dt);
    s.z += (spot.z - s.z) * Math.min(1, 7 * dt);
    s.trackZ = 0;
    s.trackVz = 0;
    s.yaw = faceYaw(s.side);
    s.vx = 0;
    s.vz = 0;
    s.lean = 0.1;
    s.bank = 0;
    collideSkater(s);
    return;
  }

  s.poke = Math.max(0, s.poke - dt);

  if (s.stun > 0.04 || s.struck > 0.18 || s.tumble !== 0) {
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

  // Latch before iron, the intercept, and the crease slide so a path that
  // returns early still records the release side for the pose read.
  syncReleaseCover(s);

  if (sealIronThreat(s, dt)) return;

  const nearPost = shotWidePost(s);
  if (nearPost !== null) {
    s.dive = 0;
    goalieDiveSave.delete(s.id);
    const b = { x: s.x, z: s.z };
    slideGoalieToPost(s, nearPost, dt);
    logGoalieMove(s, "slideGoalieToPost", b);
    return;
  }

  const intercept = goalieInterceptDrive(s);
  if (intercept) {
    s.dive = 0;
    goalieDiveSave.delete(s.id);
    const b = { x: s.x, z: s.z };
    skateGoalieTo(s, intercept.x, limitReleasedCreaseZ(s, intercept.z), dt);
    logGoalieMove(s, "interceptDrive", b);
    return;
  }

  // Clear misses already returned on the post seal. Any other shot drops the
  // dive so the iron slide or the shot track can move him.
  if (goalieShotSave(s)) {
    s.dive = 0;
    goalieDiveSave.delete(s.id);
  }

  if (puck.owner !== s.id && goalieCreasePokeThreat(s)) s.poke = Math.max(s.poke, 0.52);

  if (keepGoalieOffNet(s, true)) {
    const b = { x: s.x, z: s.z };
    skateGoalieBack(s, dt);
    logGoalieMove(s, "keepGoalieOffNet", b);
    return;
  }

  if (s.id !== world.userId && home && puck.owner !== s.id && chaseDumpIn(s, dt)) {
    goalieLooseSkate.add(s.id);
    return;
  }

  if (puck.owner === s.id) {
    if (s.gloveFlash > 0.12) {
      collideSkater(s);
      keepInBowl(s);
      return;
    }
    // Away CPU only. Home keeps the puck until A, Select, or X.
    // Behind his own goal line with nobody to pass to, glass it up the near side.
    // A good outlet still uses the usual play. Hold here until the cover clock
    // allows the release, so he does not skate the puck back out first.
    if (s.side === "away" && s.id !== world.userId && puckBehindOwnNet(s, s.x)) {
      const mate = clearPassTarget(s, attackDir(s.side), 0, false);
      const goodTarget = !!mate && nearestFoe(mate).d >= 3.2;
      if (!goodTarget) {
        const clockRuns = !world.shootout && !periodEndLive();
        const ready = world.coverT >= GOALIE_HOLD && world.time - world.lastPass > 0.16;
        if (ready || !clockRuns) {
          s.coverPose += (0 - s.coverPose) * Math.min(1, 10 * dt);
          cpuGoalieGlassFromBehind(s);
          s.coverPose *= 0.2;
        } else {
          s.vx = 0;
          s.vz = 0;
          s.yaw = faceYaw(s.side);
        }
        collideSkater(s);
        keepInBowl(s);
        return;
      }
    }
    const crash = creaseCrash(s);
    const open = !Number.isFinite(crash) || crash > 2.15;
    if (
      s.side === "away" &&
      s.id !== world.userId &&
      open &&
      world.coverT >= GOALIE_HOLD &&
      world.time - world.lastPass > 0.16
    ) {
      s.coverPose += (0 - s.coverPose) * Math.min(1, 10 * dt);
      playCpuGoaliePuck(s, crash);
      s.coverPose *= 0.2;
      collideSkater(s);
      return;
    }
    if (goalieOutOfCrease(s)) {
      const spot = goalieCreasePoint(s);
      skateGoalieTo(s, spot.x, spot.z, dt);
      return;
    }
    s.x += (netX - s.x) * Math.min(1, 4 * dt);
    s.trackZ = s.z;
    s.trackVz = 0;
    s.vx = 0;
    s.vz = 0;
    s.lean = 0.12 + s.coverPose * 0.42;
    s.bank = 0;
    s.yaw = faceYaw(s.side);
    collideSkater(s);
    return;
  }

  if (s.id !== world.userId && puck.owner !== s.id) {
    const rail = boardRailMeet(s);
    if (rail) {
      const end = (Math.sign(rail.tx) || goalieOwnEnd(s)) as 1 | -1;
      if (s.side === "home" && puckBehindOwnNet(s, rail.tx)) {
        skateGoalieBehind(s, rail.tx, rail.tz, dt);
        return;
      }
      const via = pursueAroundNet(s, rail.tx, rail.tz, 0, 0, end);
      const dx = via.tx - s.x;
      const dz = via.tz - s.z;
      const d = Math.hypot(dx, dz) || 1;
      integrateSkater(s, dx / d, dz / d, d < 0.45 ? 0.35 : 1, d > 1.2, dt);
      orientGoalieOut(s, dt);
      keepInBowl(s);
      return;
    }
  }

  if (goaliePlayLoose(s)) {
    goalieLooseSkate.add(s.id);
    if (puckAtGoalieCircleTop(s.side)) goalieCircleChase.add(s.id);
    const spot = goalieRetrievePoint(s);
    const b = { x: s.x, z: s.z };
    skateGoalieTo(s, spot.x, spot.z, dt);
    logGoalieMove(s, "goaliePlayLoose", b);
    return;
  }

  if (far) {
    skateGoalieBack(s, dt);
    return;
  }

  const gMul = home ? 1 : cpuMul("g");
  const lead = home ? 0.18 : 0.04 + 0.08 * Math.min(1, gMul);
  const reverse = home ? 14 : 5 + 6 * Math.min(1, gMul);
  const zMax = home ? GOAL_W / 2 - 0.18 : GOAL_W / 2 - 0.32;
  const mouth = defendDir(s.side) * GOAL_LINE_X;
  const depth = Math.max(0.5, Math.abs(s.x - mouth));
  const angleZ = (tx: number, tz0: number) => {
    const along = Math.max(depth, Math.abs(tx - mouth));
    return Math.max(-zMax, Math.min(zMax, tz0 * (depth / along)));
  };

  const dekeOnMe =
    !!attackOnMe && !!holder && (holder.deke > 0.02 || Math.abs(holder.stickPull) > 0.02);
  const wasDeke = goalieDekeLat.has(s.id);
  if (dekeOnMe) goalieDekeLat.add(s.id);
  else goalieDekeLat.delete(s.id);

  let tz: number;
  const shotAtMe = !holder && Math.hypot(puck.vx, puck.vz) > 5.5 && puck.vx * defendDir(s.side) > 5;
  if (shotAtMe && !far) {
    const ttm = Math.max(0.02, (mouth - puck.x) / (puck.vx || 1));
    // Full time to the mouth, from this frame's puck. A deflection or a
    // velocity change moves the crossing on the next step. The follow rate
    // below is what limits the slide.
    tz = puck.z + puck.vz * ttm;
    if (s.id !== world.userId && shotWasDeflected()) tz += deflectTrackBias();
  } else if (dekeOnMe) {
    tz = puck.z + puck.vz * (home ? 0.08 : 0.06);
  } else if (attackOnMe && holder) {
    tz = angleZ(holder.x, holder.z + holder.vz * lead);
  } else {
    tz = angleZ(puck.x, puck.z + puck.vz * (home ? 0.08 : 0.06));
  }
  tz = Math.max(-zMax, Math.min(zMax, tz));
  tz = limitReleasedCreaseZ(s, tz);

  const b = { x: s.x, z: s.z };
  if (shotAtMe && !far) {
    // Pre-shot z follow is 10/s home and 14/s away, on a damped trackZ.
    // A released shot uses that follow scaled up. trackVz stays 0 so the
    // slide does not ring, and z still steps. The 6.2 m/s floor keeps a
    // short correction from dying in the exponential tail.
    s.trackZ = tz;
    s.trackVz = 0;
    const err = s.trackZ - s.z;
    const follow = (home ? 10 : 14) * 1.2;
    const lerpStep = err * Math.min(1, follow * dt);
    const capStep = Math.max(-6.2 * dt, Math.min(6.2 * dt, err));
    s.z += Math.abs(capStep) > Math.abs(lerpStep) ? capStep : lerpStep;
    if (s.id !== world.userId) s.z = Math.max(-zMax, Math.min(zMax, s.z));
  }

  if (!shotAtMe) {
    if (dekeOnMe || (wasDeke && !dekeOnMe)) {
      s.trackZ = tz;
      s.trackVz = 0;
    } else {
      const toward = tz - s.trackZ;
      const reversing = Math.sign(toward) !== Math.sign(s.trackVz) && Math.abs(s.trackVz) > 0.55;
      if (reversing && home) {
        s.trackVz *= Math.exp(-1.05 * dt);
        s.trackZ += s.trackVz * dt;
      } else {
        const k = reverse * dt;
        s.trackVz += (toward * 9 - s.trackVz * 3.4) * dt;
        s.trackZ += s.trackVz * Math.min(1, k);
      }
      s.trackZ = Math.max(-zMax, Math.min(zMax, s.trackZ));
    }
    const recalling = home && world.goalieRecallT > 0;
    s.x += (netX - s.x) * Math.min(1, (recalling ? 1.4 : 6) * dt);
    s.z += (s.trackZ - s.z) * Math.min(1, (recalling ? 1.6 : home ? 10 : 14) * dt);
  } else if (!far) {
    s.x += (netX - s.x) * Math.min(1, 8 * dt);
  }
  logGoalieMove(s, "shotTrack", b);
  const b2 = { x: s.x, z: s.z };
  collideSkater(s);
  logGoalieMove(s, "collideSkater", b2);
  const def = defendDir(s.side);
  const endLine = def * GOAL_LINE_X;
  const behind = puck.x * def > GOAL_LINE_X - 0.12;
  if (s.id !== world.userId && behind) {
    // A teammate behind his own line is the deep breakout, not a wrap.
    // The post target follows the sign of puck.z, which flips beside the net
    // and yanks the goalie from post to post.
    if (s.side === "home" && deepBreakoutCarrier()) {
      s.trackZ = 0;
      s.trackVz = 0;
      s.x += (netX - s.x) * Math.min(1, 6 * dt);
      s.z += (0 - s.z) * Math.min(1, 6 * dt);
      s.yaw = faceYaw(s.side);
    } else {
      const post = (GOAL_W / 2 - 0.14) * (puck.z >= 0 ? 1 : -1);
      const wrapMax = GOAL_W / 2 + 0.08;
      const lip = s.radius + GOAL_RED_R + 0.04;
      s.trackZ = Math.max(-wrapMax, Math.min(wrapMax, post));
      s.trackVz = 0;
      s.x += (endLine - def * lip - s.x) * Math.min(1, 7 * dt);
      s.z += (s.trackZ - s.z) * Math.min(1, 9 * dt);
      collideSkater(s);
      const wrapYaw =
        attackDir(s.side) > 0 ? (puck.z >= 0 ? -Math.PI : 0) : puck.z >= 0 ? Math.PI : 0;
      s.yaw = turnToward(s.yaw, -Math.sin(wrapYaw), -Math.cos(wrapYaw), 7, dt);
    }
  } else {
    orientGoalieOut(s, dt);
    if (s.id !== world.userId) {
      s.z = Math.max(-zMax, Math.min(zMax, s.z));
      s.trackZ = Math.max(-zMax, Math.min(zMax, s.trackZ));
    }
  }
  s.vx = 0;
  s.vz = shotAtMe ? 0 : s.trackVz * 0.35;
  s.lean = 0.08;
  s.bank = 0;

  if (attackOnMe && holder) {
    goalieDefendCarry(s, holder);
  }
}

function stripByGoalie(g: Skater, holder: Skater): void {
  if (periodEndLive()) return;
  g.poke = 0.42;
  const dx = holder.x - g.x;
  const dz = holder.z - g.z;
  const d = Math.hypot(dx, dz) || 1;
  const out = defendDir(g.side);
  noteRelease("poke", g);
  launchPuck(
    holder,
    out * -(10 + simRand() * 4) + (dx / d) * 2.2,
    (dz / d) * 6 + (simRand() - 0.5) * 5,
    1.1 + simRand() * 0.7,
  );
  holder.stun = 0.28;
  holder.struck = 0.16;
  world.lastPass = world.time;
  world.lastShoot = world.time;
  world.goalieSaveT = world.time;
  stickLooseUntil = world.time + 0.3;
  stickLooseBy = g.id;
  stickLooseFrom = holder.id;
}

function updateWrapFlag(holder: Skater): void {
  const attack = attackDir(holder.side);
  const mouth = attack * GOAL_LINE_X;
  const past = (holder.x - mouth) * attack;
  const beside = Math.abs(holder.z) > GOAL_W / 2 + 0.12;
  if (past > 0.08 && beside) {
    world.wrapBehind = true;
    world.wrapSide = Math.sign(holder.z) || world.wrapSide;
  } else if ((mouth - holder.x) * attack > 5.5) {
    world.wrapBehind = false;
    world.wrapSide = 0;
  }
}

function goalieDefendCarry(g: Skater, holder: Skater): void {
  if (holder.kind === "goalie" || holder.side === g.side) return;
  if (userStickCommitHolds(holder.id)) return;
  const attack = attackDir(holder.side);
  const mouth = attack * GOAL_LINE_X;
  const distMouth = (mouth - holder.x) * attack;
  const d = Math.hypot(holder.x - g.x, holder.z - g.z);
  const puckD = Math.hypot(world.puck.x - g.x, world.puck.z - g.z);
  if (d > 2.25 || puckD > GOALIE_STICK_LEN + 0.2) return;
  const inSlot = distMouth >= 0 && distMouth < 2.7 && Math.abs(holder.z) < 1.95;
  // Crease dot is 0.85 m off the line. Radii 0.58 + 0.42 plus GOALIE_SEPARATE_PAD
  // hold a squared-up carrier at 2.00 m, so his goal-line depth sits near 2.85 m.
  const pressed = d <= g.radius + holder.radius + GOALIE_SEPARATE_PAD + 0.08;
  const camped = pressed && distMouth >= 0;
  if ((inSlot || camped) && !world.wrapBehind) {
    stripByGoalie(g, holder);
  }
}

function allowWrapTuck(holder: Skater, g: Skater | undefined): boolean {
  if (!world.wrapBehind || !g) return false;
  const vacated = Math.sign(holder.z) !== 0 && Math.sign(holder.z) !== Math.sign(g.z);
  const over = Math.abs(g.z) > 0.38;
  return vacated && over && simRand() < 0.58;
}

/** yaw+π frame shared by skaterXZ and its inverse. ry = π/2: local +Z is world +X. */
function yawBasis(yaw: number): { c: number; sn: number } {
  const ry = yaw + Math.PI;
  return { c: Math.cos(ry), sn: Math.sin(ry) };
}

function skaterXZ(s: Skater, lx: number, lz: number): { x: number; z: number } {
  const { c, sn } = yawBasis(s.yaw);
  return { x: s.x + lx * c + lz * sn, z: s.z - lx * sn + lz * c };
}

function skaterLocal(s: Skater, x: number, z: number): { lx: number; lz: number } {
  const { c, sn } = yawBasis(s.yaw);
  const dx = x - s.x;
  const dz = z - s.z;
  return { lx: dx * c - dz * sn, lz: dx * sn + dz * c };
}

export type GoalieZKind = "upright" | "perimeter" | "mid" | "butterfly";

/**
 * A shot still traveling at this goalie's net. That pose is the blocker save, not mid,
 * unless the compact butterfly owns this spot.
 * No clock cutoff: a shot from the neutral zone is still a shot after it crosses the blue line.
 * Speed and direction drop it once the puck is no longer in flight at this net.
 */
export function goalieShotSave(s: Skater): boolean {
  if (s.kind !== "goalie") return false;
  const puck = world.puck;
  if (puck.owner !== null) return false;
  if (world.lastShooter === null || world.lastShooter === s.id) return false;
  if (world.lastPass > world.lastShoot) return false;
  if (Math.hypot(puck.vx, puck.vz) < 7) return false;
  return puck.vx * defendDir(s.side) > 5;
}

/**
 * Where this shot crosses `plane`, with the same step as the post sweep.
 * `plane` is an x on this goalie's line of attack.
 */
function shotCrossSample(s: Skater, plane: number): { y: number; z: number } | null {
  if (!goalieShotSave(s)) return null;
  const puck = world.puck;
  const end = (defendDir(s.side) > 0 ? 1 : -1) as 1 | -1;
  const along0 = (plane - puck.x) * end;
  if (along0 < -0.35 || along0 > 40) return null;
  let x = puck.x;
  let y = puck.y;
  let z = puck.z;
  let vx = puck.vx;
  let vy = puck.vy;
  let vz = puck.vz;
  const dt = 1 / 60;
  const steps = Math.min(140, Math.ceil(along0 / Math.max(3, puck.vx * end) / dt) + 6);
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
    if ((px - plane) * end <= 0 && (x - plane) * end >= 0) {
      const span = x - px || 1;
      const u = (plane - px) / span;
      return { y: py + (y - py) * u, z: pz + (z - pz) * u };
    }
    if (Math.hypot(vx, vz) < 2.2) break;
  }
  return null;
}

/**
 * Where this shot crosses the goal line, with the same step as the post sweep.
 * A top corner there is the raised blocker or glove, not the compact butterfly.
 */
function shotGoalLineSample(s: Skater): { y: number; z: number } | null {
  const end = (defendDir(s.side) > 0 ? 1 : -1) as 1 | -1;
  return shotCrossSample(s, end * GOAL_LINE_X);
}

/** Standing perimeter chest and blocker forearm. Above the pad tops, under the raised-hand window. */
const UPRIGHT_MEET_Y0 = 0.62;
const UPRIGHT_MEET_Y1 = GOALIE_CORNER_Y0; // GOAL_H - 0.2 = 1.019
/** Outer face of the goaliePerimeter blocker forearm, plus the puck. */
const UPRIGHT_MEET_LAT = 0.46;

/** Same flight step as shotGoalLineSample. The plane is this goalie's x, not the mouth. */
function shotAtGoaliePlane(s: Skater): { y: number; z: number } | null {
  return shotCrossSample(s, s.x);
}

/** Centered crossbar. Same half-width pickIronPose uses for goalieUpright. */
const CENTER_BAR_LAT = 0.28;
/** Mid glove point (0.48) plus the away glove radius. */
const MID_MEET_LAT = 0.6;
/** On the bar, or still above it. */
const BAR_ON_Y = GOAL_H - 0.04;
/** Mouth band once the shot sweep has ended. Negative is past the goal line. */
const MOUTH_BEHIND = 0.35;
const MOUTH_AHEAD = 0.4;

export type StandingVolume = "upright" | "perimeter" | "mid";

/**
 * First match wins. Upright chest, then the centered bar column, then perimeter, then mid.
 * Below the pad tops no standing volume matches.
 */
export function standingVolume(y: number, lat: number): StandingVolume | null {
  const a = Math.abs(lat);
  if (!(y >= UPRIGHT_MEET_Y0)) return null;
  if (y < UPRIGHT_MEET_Y1 && a <= UPRIGHT_MEET_LAT) return "upright";
  if (y >= UPRIGHT_MEET_Y1 && a <= CENTER_BAR_LAT) return "upright";
  if (y <= GOAL_H && a <= UPRIGHT_MEET_LAT) return "perimeter";
  if (y <= GOAL_H && a <= MID_MEET_LAT) return "mid";
  return null;
}

function pointOnPost(y: number, z: number): boolean {
  if (Math.abs(Math.abs(z) - GOAL_W / 2) > POST_HIT_R) return false;
  return y >= -0.02 && y <= GOAL_H + 0.08;
}

function pointOnOrAboveBar(y: number, z: number): boolean {
  return y >= BAR_ON_Y && Math.abs(z) <= GOAL_W / 2 + 0.02;
}

function meetRank(at: { y: number; z: number }, dz: number): number {
  if (pointOnPost(at.y, at.z) || pointOnOrAboveBar(at.y, at.z)) return 0;
  const vol = standingVolume(at.y, dz);
  if (vol === "upright") return 1;
  if (vol === "perimeter") return 2;
  if (vol === "mid") return 3;
  return 4;
}

/**
 * Where this shot meets the goalie or the goal line.
 * A sample on iron or inside a standing volume wins over the other plane.
 * After the sweep ends, a loose puck in the mouth band is the sample.
 */
export function shotMeetSample(s: Skater): { y: number; dz: number } | null {
  if (s.kind !== "goalie") return null;
  if (goalieShotSave(s)) {
    const plane = shotAtGoaliePlane(s);
    const line = shotGoalLineSample(s);
    const opts = [plane, line].filter((p): p is { y: number; z: number } => p !== null);
    if (opts.length) {
      let best = opts[0]!;
      let bestRank = meetRank(best, best.z - s.z);
      for (let i = 1; i < opts.length; i++) {
        const at = opts[i]!;
        const rank = meetRank(at, at.z - s.z);
        if (rank < bestRank) {
          best = at;
          bestRank = rank;
        }
      }
      if (bestRank < 4) return { y: best.y, dz: best.z - s.z };
      const at = line ?? plane;
      if (at) return { y: at.y, dz: at.z - s.z };
    }
  }
  const puck = world.puck;
  if (puck.owner !== null) return null;
  const end = (defendDir(s.side) > 0 ? 1 : -1) as 1 | -1;
  const mouth = end * GOAL_LINE_X;
  const along = (mouth - puck.x) * end;
  if (along < -MOUTH_BEHIND || along > MOUTH_AHEAD) return null;
  if (Math.abs(puck.z) > GOAL_W / 2) return null;
  return { y: puck.y, dz: puck.z - s.z };
}

function meetStanding(s: Skater): StandingVolume | null {
  const sample = shotMeetSample(s);
  if (!sample) return null;
  return standingVolume(sample.y, sample.dz);
}

function meetOnBar(s: Skater): boolean {
  const sample = shotMeetSample(s);
  if (!sample) return false;
  return pointOnOrAboveBar(sample.y, s.z + sample.dz);
}

/** Top corner on the blocker or the glove. Positive towardBlocker is the stick side. */
export function shotTopCornerHand(s: Skater): "blocker" | "glove" | null {
  const at = shotGoalLineSample(s);
  if (!at) return null;
  const blockerDir = attackDir(s.side) > 0 ? 1 : -1;
  const toward = (at.z - s.z) * blockerDir;
  if (!goalieRaisedHandCovers(at.y, toward)) return null;
  return toward > 0 ? "blocker" : "glove";
}

function shotAimsTopCorner(s: Skater): boolean {
  return shotTopCornerHand(s) !== null;
}

/** Low slot in front of this net. The rest of the defending zone stays mid. */
const HIGH_DANGER_DEPTH = 4.9;
const HIGH_DANGER_HALF = 3.15;

function puckInHighDanger(side: "home" | "away"): boolean {
  const from = goalieFromLine(side, world.puck.x);
  if (from < -0.12 || from > HIGH_DANGER_DEPTH) return false;
  return Math.abs(world.puck.z) <= HIGH_DANGER_HALF;
}

/**
 * Compact butterfly. This end only: not the neutral zone, not the far end.
 * High danger is the low slot. A rebound or iron keeps it for the scramble
 * even when the puck slides out of that slot, until it leaves the end.
 */
function goalieCompactButterfly(s: Skater): boolean {
  if (s.kind !== "goalie") return false;
  if (s.dive > 0.04 || s.tumble !== 0 || s.celebrate > 0.05) return false;
  if (world.stoppage || world.faceoff || world.goalieShot !== null) return false;
  if (world.puck.owner === s.id) return false;
  const end = defendDir(s.side) > 0 ? 1 : -1;
  if (zoneAtX(world.puck.x) !== end) return false;
  if (puckInHighDanger(s.side)) return true;
  const sinceSave = world.time - world.goalieSaveT;
  if (world.reboundN >= 1 && sinceSave >= 0 && sinceSave < 2.6) return true;
  const sinceIron = world.time - ironStanceT;
  if (ironStanceEnd === end && sinceIron >= 0 && sinceIron < 2.6) return true;
  return false;
}

/**
 * A crossbar on this net. Same flight gates as barContact, not the 7 m/s shot-save cutoff,
 * so a slowing long shot still holds the raised save. A miss over the bar is not a threat.
 */
export function shotThreatensBar(s: Skater): boolean {
  if (s.kind !== "goalie") return false;
  return barContact(goalieOwnEnd(s)) !== null;
}

type IronThreat = { kind: "bar" | "post"; z: number; y: number };

/**
 * Iron the shot was aimed at, before the thin bar sweep agrees.
 * A long shot tagged for the crossbar or a post is played from the release.
 */
function launchedIron(side: 1 | -1): IronThreat | null {
  const aimed = shotIron;
  if (!aimed) return null;
  const puck = world.puck;
  if (puck.owner !== null || world.whistle || world.stoppage || world.goalBank) return null;
  if (!shotAtThisNet(side) || puck.vx * side < 4.5) return null;
  const mouth = side * GOAL_LINE_X;
  const along = (mouth - puck.x) * side;
  if (along < -0.25 || along > 48) return null;
  if (aimed.kind === "post") {
    return { kind: "post", z: (Math.sign(aimed.z) || 1) * (GOAL_W / 2), y: aimed.y };
  }
  return { kind: "bar", z: aimed.z, y: GOAL_H };
}

/**
 * Goal-line sample for a path that misses the tight pipe sweep but can still ding.
 * A crossing already outside the posts or the bar by IRON_DING_MARGIN stays null.
 */
function nearIronThreat(side: 1 | -1): IronThreat | null {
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
  const dt = 1 / 60;
  const steps = Math.min(150, Math.ceil(along0 / Math.max(3, puck.vx * side) / dt) + 8);
  const soft = world.reboundSoft;
  let crossY = 0;
  let crossZ = 0;
  let crossed = false;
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
    if ((px - mouth) * side <= 0 && (x - mouth) * side >= 0) {
      const span = x - px || 1;
      const u = (mouth - px) / span;
      crossY = py + (y - py) * u;
      crossZ = pz + (z - pz) * u;
      crossed = true;
      break;
    }
    if ((px - mouth) * side < 0.2 && (x - mouth) * side > 0.28) break;
    if (Math.hypot(vx, vz) < 2.2) break;
  }
  if (!crossed) return null;
  const hw = GOAL_W / 2;
  const postReach = POST_HIT_R + IRON_DING_MARGIN;
  const barReach = CROSSBAR_R + PUCK_R + 0.16;
  const fromPost = Math.abs(Math.abs(crossZ) - hw);
  if (fromPost <= postReach && crossY >= -0.02 && crossY <= GOAL_H + barReach) {
    return {
      kind: "post",
      z: (Math.sign(crossZ) || 1) * hw,
      y: Math.max(0, Math.min(GOAL_H, crossY)),
    };
  }
  if (Math.abs(crossZ) <= hw + 0.08 && Math.abs(crossY - GOAL_H) <= barReach) {
    return { kind: "bar", z: Math.max(-hw, Math.min(hw, crossZ)), y: GOAL_H };
  }
  return null;
}

/** Post or bar this shot can meet. A path already clear of the iron stays null. */
function ironThreat(side: 1 | -1): IronThreat | null {
  const post = postContact(side);
  if (post) return { kind: "post", z: post.zPost, y: post.y };
  const bar = barContact(side);
  if (bar) return { kind: "bar", z: bar.z, y: GOAL_H };
  const aimed = launchedIron(side);
  if (aimed) return aimed;
  return nearIronThreat(side);
}

function pickIronPose(s: Skater, threat: IronThreat): string {
  const blockerDir = attackDir(s.side) > 0 ? 1 : -1;
  const toward = (threat.z - s.z) * blockerDir;
  if (threat.kind === "bar" && Math.abs(toward) < CENTER_BAR_LAT) return "goalieUpright";
  const glove = toward < 0;
  const high = threat.kind === "bar" || threat.y >= GOAL_H * 0.62;
  if (high) return glove ? "goalieUprightGlove" : "goalieUprightBlocker";
  if (threat.kind === "post" && threat.y < UPRIGHT_MEET_Y0) return "goalieButterfly";
  return glove ? "goalieGloveSave" : "goalieBlockerSave";
}

/** Iron from the live sweep, or from a puck still on a post or on the bar after that sweep ends. */
function sampleIronThreat(s: Skater): IronThreat | null {
  const sample = shotMeetSample(s);
  if (!sample) return null;
  const z = s.z + sample.dz;
  if (pointOnPost(sample.y, z)) return { kind: "post", z, y: sample.y };
  if (pointOnOrAboveBar(sample.y, z)) return { kind: "bar", z, y: GOAL_H };
  return null;
}

export function ironDefensePose(s: Skater): string | null {
  if (s.kind !== "goalie") return null;
  const threat = ironThreat(goalieOwnEnd(s)) ?? sampleIronThreat(s);
  if (!threat) {
    ironPoseLatch.delete(s.id);
    return null;
  }
  const prev = ironPoseLatch.get(s.id);
  if (prev && prev.shoot === world.lastShoot) return prev.pose;
  const pose = pickIronPose(s, threat);
  ironPoseLatch.set(s.id, { shoot: world.lastShoot, pose });
  return pose;
}

/**
 * Raised blocker save, or a full butterfly with the hands at the posts.
 * A top-corner shot uses this instead of the compact butterfly.
 * Iron uses the upright family, or the glove and blocker saves.
 * A standing volume, or a puck on the bar, stays up. Compact does not override that.
 * A shot below the pad tops uses this pose. A length clear sets goalieShot and leaves it.
 */
export function goalieButterflyPose(s: Skater): boolean {
  if (s.kind !== "goalie") return false;
  const pinned = replayPinnedGoalie(s);
  if (pinned) return pinned.butterfly;
  if (s.dive > 0.04 || s.tumble !== 0 || s.celebrate > 0.05) return false;
  if (world.goalieShot !== null) return false;
  const iron = ironDefensePose(s);
  if (iron === "goalieGloveSave" || iron === "goalieBlockerSave") return true;
  if (iron) return false;
  if (goalieShotSave(s)) {
    if (shotAimsTopCorner(s)) return true;
    if (meetStanding(s) || meetOnBar(s)) return false;
    const sample = shotMeetSample(s);
    if (sample !== null && sample.y < UPRIGHT_MEET_Y0) return true;
    return false;
  }
  if (goalieCompactButterfly(s)) return false;
  if (meetStanding(s) || meetOnBar(s)) return false;
  return s.coverPose >= 0.35;
}

/**
 * Upright, perimeter, mid, or the compact butterfly.
 * A dive, a tumble, a celebration, and a raised save stay on their own poses.
 * Perimeter is the neutral zone. Upright is the other end, and an iron shot that is not a pad save.
 * Mid is the rest of this defending zone. Butterfly is the low slot, a rebound, or iron.
 */
export function goalieZKind(s: Skater): GoalieZKind | null {
  if (s.kind !== "goalie") return null;
  const pinned = replayPinnedGoalie(s);
  if (pinned) return pinned.z;
  if (s.dive > 0.04 || s.tumble !== 0 || s.celebrate > 0.05) return null;
  const iron = ironDefensePose(s);
  if (iron === "goalieGloveSave" || iron === "goalieBlockerSave") return null;
  if (iron) return "upright";
  if (shotAimsTopCorner(s)) return null;
  const standing = meetStanding(s);
  if (standing) return standing;
  if (meetOnBar(s)) return "upright";
  if (s.coverPose > 0.08 && !goalieCompactButterfly(s)) {
    const sample = shotMeetSample(s);
    if (!sample || sample.y < UPRIGHT_MEET_Y0) return null;
  }
  const zone = zoneAtX(world.puck.x);
  const end = defendDir(s.side) > 0 ? 1 : -1;
  if (zone === 0) return "perimeter";
  if (zone !== end) return "upright";
  if (goalieCompactButterfly(s) && !meetStanding(s) && !meetOnBar(s)) return "butterfly";
  return "mid";
}

/**
 * Blocker hand in world space. Same body-space points as goalieZBlockerPoint,
 * pitched with that Z and dropped in the butterfly.
 */
export function goalieBlockerHand(s: Skater): { x: number; y: number; z: number } {
  const kind = goalieZKind(s) ?? "butterfly";
  let lx = -0.31;
  let ly = 0.92;
  let lz = 0.13;
  if (kind === "butterfly") {
    lx = -0.32;
    ly = 1.22;
    lz = 0.16;
  } else if (kind === "mid") {
    lx = -0.46;
    ly = 1.12;
    lz = 0.28;
  } else if (kind === "perimeter") {
    lx = -0.33;
    ly = 0.92;
    lz = 0.16;
  }
  const pitch = GOALIE_Z[kind].torso;
  const c = Math.cos(pitch);
  const sn = Math.sin(pitch);
  const drop = kind === "butterfly" ? BUTTERFLY_STANCE_DROP : 0;
  const y = drop + ly * c - lz * sn;
  const bz = ly * sn + lz * c;
  const at = skaterXZ(s, lx, bz);
  return { x: at.x, y, z: at.z };
}

/** How long an X press keeps the goalie poke-check pose up. Same clock as the poke. */
const USER_GOALIE_POKE_POSE = 0.34;
let userGoaliePokePoseUntil = -1;

/** User X. The named poke-check pose still has to pass goaliePokeCheckPose. */
function armUserGoaliePokePose(s: Skater): void {
  if (!userControlsGoalie(s) || world.puck.owner === s.id) return;
  userGoaliePokePoseUntil = world.time + USER_GOALIE_POKE_POSE;
}

export function goalieUserPokePose(s: Skater): boolean {
  if (!userControlsGoalie(s) || world.puck.owner === s.id) return false;
  if (s.poke <= 0.04) return false;
  return world.time <= userGoaliePokePoseUntil;
}

/** Loose puck this close, on the ice, may play the poke-check pose. */
const GOALIE_POKE_CHECK_REACH = 2.5;
/** Goalie may be this far past his own goal line and still poke-check. */
const GOALIE_POKE_CHECK_PAST = 0.15;
/** Diving stick save only while the goalie is at most this far past his own goal line. */
const GOALIE_DIVE_STICK_PAST = 0.3;
/** A shot already behind the goalie and inside this ice distance may still be a diving stick save. */
const GOALIE_DIVE_STICK_CLOSE = 1.2;

/**
 * Loose puck, close, and the goalie is not behind the goal line.
 * A carried puck and a shot stay on the crease stance.
 * end +1: goalie.x <= GOAL_LINE_X + 0.15. end -1: goalie.x >= -GOAL_LINE_X - 0.15.
 */
export function goaliePokeCheckPose(s: Skater): boolean {
  if (s.kind !== "goalie") return false;
  const pinned = replayPinnedGoalie(s);
  if (pinned) return pinned.poke;
  const puck = world.puck;
  if (puck.owner !== null) return false;
  if (goalieShotSave(s)) return false;
  if (goalieLineDepth(s) > GOALIE_POKE_CHECK_PAST) return false;
  return Math.hypot(puck.x - s.x, puck.z - s.z) <= GOALIE_POKE_CHECK_REACH;
}

/**
 * A real shot that the goalie can no longer reach in front, or that is already
 * behind him and inside 1.2 m. Glove dives do not use this.
 * end +1: goalie.x <= GOAL_LINE_X + 0.30. end -1: goalie.x >= -GOAL_LINE_X - 0.30.
 */
export function goalieDivingStickSaveAllowed(s: Skater): boolean {
  if (s.kind !== "goalie") return false;
  if (!goalieShotSave(s)) return false;
  if (goalieLineDepth(s) > GOALIE_DIVE_STICK_PAST) return false;
  const puck = world.puck;
  const dist = Math.hypot(puck.x - s.x, puck.z - s.z);
  const end = goalieOwnEnd(s);
  const behind = (puck.x - s.x) * end > 0;
  const pastReach = !goalieReaches(s, puck.x, puck.z);
  return pastReach || (dist < GOALIE_DIVE_STICK_CLOSE && behind);
}

/** How long the release pose stays up after the puck leaves. */
const GOALIE_PLAY_RELEASE = 0.2;
let goaliePlayChargeId = -1;
const goaliePlayReleaseUntil = new Map<number, number>();

function noteGoaliePlayRelease(s: Skater): void {
  if (s.kind !== "goalie") return;
  goaliePlayReleaseUntil.set(s.id, world.time + GOALIE_PLAY_RELEASE);
  if (goaliePlayChargeId === s.id) goaliePlayChargeId = -1;
}

function goaliePlayReleaseLive(s: Skater): boolean {
  const until = goaliePlayReleaseUntil.get(s.id);
  if (until === undefined) return false;
  if (world.time >= until || world.puck.owner === s.id) {
    goaliePlayReleaseUntil.delete(s.id);
    return false;
  }
  return true;
}

/** Pass, sauce, or shot button, or a shot wind-up already stored on the goalie. */
function goaliePlayCharging(s: Skater): boolean {
  return goaliePlayChargeId === s.id || s.windup > 0.04;
}

/**
 * This goalie still has the puck and is winding up a pass, sauce, or shot.
 * A quiet hold, a loose puck, and a teammate's puck stay on the zone stance.
 */
function goaliePlayWindup(s: Skater): boolean {
  if (s.dive > 0.04 || s.tumble !== 0 || s.celebrate > 0.05) return false;
  if (s.gloveFlash > 0.12 || s.coverPose > 0.08) return false;
  if (world.stoppage || world.faceoff || world.goalieShot !== null) return false;
  if (world.puck.owner !== s.id) return false;
  if (goalieShotSave(s) || ironDefensePose(s)) return false;
  return goaliePlayCharging(s);
}

/**
 * Play-puck sequence. The wind-up is the first pose. The release is the second.
 * A goalie who is not winding up or releasing a pass, sauce, or shot stays off both.
 */
export function goaliePlayPuckPose(s: Skater): "goaliePlayPuck1" | "goaliePlayPuck2" | null {
  if (s.kind !== "goalie") return null;
  const pinned = replayPinnedGoalie(s);
  if (pinned) return pinned.play;
  if (goaliePlayReleaseLive(s)) return "goaliePlayPuck2";
  if (!goaliePlayWindup(s)) return null;
  return "goaliePlayPuck1";
}

/** Puck is in this goalie's defending zone, the goalie is up, and no shot is in flight. */
export function goalieInMid(s: Skater): boolean {
  return goalieZKind(s) === "mid";
}

/**
 * Wind-up or release of a pass, sauce, or shot.
 * The goalie has the puck during the wind-up. The release window is the short
 * beat after it leaves. A loose puck, a teammate's puck, and a quiet hold do not.
 */
export function goaliePlaysPuck(s: Skater): boolean {
  if (s.kind !== "goalie") return false;
  const pinned = replayPinnedGoalie(s);
  if (pinned) return pinned.plays;
  if (goaliePlayReleaseLive(s)) return true;
  return goaliePlayWindup(s);
}

/** Mid ice-blade center in the yaw+π frame, sampled from the posed mesh. */
const goalieMidBlade = new Map<number, { lx: number; lz: number }>();

export function noteGoalieMidBlade(s: Skater, x: number, z: number): void {
  goalieMidBlade.set(s.id, skaterLocal(s, x, z));
}

/**
 * Skill Stick user who is carrying. −1 forehand, 0 center, +1 backhand.
 * null keeps the classic forehand plate, including a slap load.
 */
function skillStickCarryPull(s: Skater): number | null {
  if (s.kind === "goalie" || s.id !== world.userId) return null;
  if (world.puck.owner !== s.id || s.deke > 0.02) return null;
  if (useGame.getState().controlProfile !== "stick") return null;
  if (s.stickPull > 0.02 || s.stickPull < -0.02) return Math.max(-1, Math.min(1, s.stickPull));
  if (s.windup > 0.5) return null;
  return 0;
}

/** Blend from the neutral plate to the top-speed plate. Release eases. A press snaps on. */
const BURST_POSE_S = 0.18;
const burstPoseW = new Map<number, number>();

export function burstPoseWeight(id: number): number {
  return burstPoseW.get(id) ?? 0;
}

/** Gallery still. A held burst snaps this weight to 1 in easeBurstPoses. */
export function holdBurstPose(id: number): void {
  burstPoseW.set(id, 1);
}

/** Forwards and defense who own the puck and are holding burst. Shots, dekes, and pulls win. */
function burstCarryPose(s: Skater): boolean {
  if (s.kind === "goalie" || world.puck.owner !== s.id || s.burst <= 0) return false;
  if (s.deke > 0.02 || Math.abs(s.stickPull) > 0.02) return false;
  if (s.poke > 0.04 || s.hit > 0 || s.dive > 0.04) return false;
  if (s.tumble !== 0 && s.struck > 0.1) return false;
  if (s.celebrate > 0.05 || s.struck > 0.2) return false;
  if (s.windup > 0.04 || s.follow > 0.02) return false;
  if (world.faceoff && world.faceoffPhase !== "live") return false;
  if (rageDraw(s.id)) return false;
  const brawl = world.lineBrawl;
  if (brawl) {
    for (const p of brawl.pairs) {
      if (p.home === s.id || p.away === s.id) return false;
    }
  }
  return true;
}

function easeBurstPoses(dt: number): void {
  const step = dt / BURST_POSE_S;
  const live = new Set<number>();
  for (const s of world.skaters) {
    live.add(s.id);
    const cur = burstPoseW.get(s.id) ?? 0;
    let next = 0;
    if (burstCarryPose(s)) next = 1;
    else if (s.deke > 0.02 || Math.abs(s.stickPull) > 0.02) next = 0;
    else if (cur > 0 && neutralCarryOn(s)) next = Math.max(0, cur - step);
    if (next <= 0) burstPoseW.delete(s.id);
    else burstPoseW.set(s.id, next);
  }
  for (const id of burstPoseW.keys()) {
    if (!live.has(id)) burstPoseW.delete(id);
  }
}

/** Forwards and defense who own the puck, coasting. Shots and the faceoff set win.
 *  Burst uses the top-speed plate, except an active deke, which stays on this blend.
 */
function neutralCarryOn(s: Skater): boolean {
  if (s.kind === "goalie" || world.puck.owner !== s.id) return false;
  if ((s.burst > 0 && s.deke <= 0.02) || s.poke > 0.04 || s.hit > 0 || s.dive > 0.04) return false;
  if (s.tumble !== 0 && s.struck > 0.1) return false;
  if (s.celebrate > 0.05 || s.struck > 0.2) return false;
  if (s.windup > 0.5 || s.follow > 0.02) return false;
  if (world.faceoff && world.faceoffPhase !== "live") return false;
  if (rageDraw(s.id)) return false;
  const brawl = world.lineBrawl;
  if (brawl) {
    for (const p of brawl.pairs) {
      if (p.home === s.id || p.away === s.id) return false;
    }
  }
  return true;
}

export function stickBlade(s: Skater): { x: number; z: number } {
  // Skater plate is the shooter's right in this yaw+π frame (same point as the mesh).
  // Facing +X (yaw −π/2) that lands at world +Z, classic-camera screen-right.
  // Goalie sample is on the ice blade: blocker side, in front of the pads.
  // It stays inside that blade from butterfly pitch 0.2 through a hit pitch of 0.5.
  // Upright, perimeter, mid, and the compact butterfly replace that sample with the posed blade center.
  // The raised butterfly, the dive, and a shot save keep the fixed sample.
  // A deke carries the skater plate across to local +X. The mesh blade crosses it.
  // Skill Stick possession with the stick centered uses the center line, in front of the skates.
  // A side hold pulls that plate to the forehand or the backhand. A slap load keeps this plate.
  const plate = s.kind === "goalie" ? null : skaterPlateLocal();
  let lx = plate ? plate.x : -0.73;
  let lz = plate ? plate.z : 1.35;
  if (plate && s.deke > 0.02 && world.puck.owner === s.id) {
    const across = dekePuckLocal(s.deke);
    lx = across.x;
    lz = across.z;
  } else if (plate) {
    const skillPull = skillStickCarryPull(s);
    if (skillPull !== null) {
      const at = skillCarryLocal(skillPull);
      lx = at.x;
      lz = at.z;
    } else if (s.stickPull > 0.02 && world.puck.owner === s.id) {
      const across = dekePuckLocal(0.525 * Math.min(1, s.stickPull));
      lx = across.x;
      lz = across.z;
    }
  }
  if (plate && neutralCarryOn(s)) {
    const n = neutralCarryBlend(s.deke, s.stickPull);
    if (n > 0) {
      const at = possessCarryLocal();
      lx += (at.x - lx) * n;
      lz += (at.z - lz) * n;
    }
  }
  const bw = burstPoseW.get(s.id) ?? 0;
  if (
    bw > 0 &&
    plate &&
    s.deke <= 0.02 &&
    Math.abs(s.stickPull) <= 0.02 &&
    (burstCarryPose(s) || neutralCarryOn(s))
  ) {
    const at = burstCarryLocal();
    const from = possessCarryLocal();
    lx = from.x + (at.x - from.x) * bw;
    lz = from.z + (at.z - from.z) * bw;
  }
  if (s.kind === "goalie" && goalieZKind(s)) {
    const noted = goalieMidBlade.get(s.id);
    if (noted) {
      lx = noted.lx;
      lz = noted.lz;
    }
  }
  return skaterXZ(s, lx, lz);
}

/**
 * Ice point in front of a goalie who owns the puck.
 * Cover-1 pads reach 0.76 m along the chest. This clears that.
 * yaw −π/2 faces +X: heading is (1, 0), so the puck is at x + GOALIE_HOLD_AHEAD.
 */
const GOALIE_HOLD_AHEAD = 1.05;

function goaliePuckHold(s: Skater): { x: number; z: number } {
  const { fx, fz } = heading(s.yaw);
  return { x: s.x + fx * GOALIE_HOLD_AHEAD, z: s.z + fz * GOALIE_HOLD_AHEAD };
}

const PUCK_R = 0.04;
const CROSSBAR_R = GOAL_RED_R;
const SKATE_LX = 0.2;
const SKATE_LZ = skateSoleZ();

function skateSoleZ(): number {
  const hip = (18 * Math.PI) / 180;
  const knee = (25 * Math.PI) / 180;
  const thigh = ((15 - 10 * (18.5 / 30)) * Math.PI) / 180;
  const boot = -(hip + thigh + knee);
  const rot = (y: number, z: number, th: number) => ({
    y: y * Math.cos(th) - z * Math.sin(th),
    z: y * Math.sin(th) + z * Math.cos(th),
  });
  let y = -0.12;
  let z = 0.02;
  let p = rot(y, z, boot);
  y = p.y - 0.3;
  z = p.z + 0.04;
  p = rot(y, z, knee);
  y = p.y - 0.32;
  z = p.z;
  p = rot(y, z, thigh);
  y = p.y + 0.86;
  z = p.z;
  p = rot(y, z, hip);
  return p.z;
}

type OffHow = "loose" | "shot" | "pass" | "poke" | "check" | "rebound" | "official";
type OffSpot = "carry" | "shot" | "intentional";
type OffRelease = { how: OffHow; id: number; x: number; z: number; t: number };
type OffCause = {
  how: OffHow;
  id: number;
  x: number;
  z: number;
  side: "home" | "away" | null;
  nz: boolean;
};
type OffFlight = {
  dir: 1 | -1;
  live: boolean;
  x: number;
  z: number;
  offenderContact: boolean;
  defenderPlayed: boolean;
};

let releasePin = false;
let release: OffRelease | null = null;
let deflectKind: "rebound" | "official" | null = null;
let deflectId = -1;
let deflectNz = false;
let precedeId: number | null = null;
let frameAct: "play" | "receive" | null = null;
let frameActId = -1;
let receiveFrom: { x: number; z: number } | null = null;
let delayOnside: number[] = [];
let offsideFlight: OffFlight | null = null;

function ozEdge(dir: 1 | -1): number {
  return dir * (BLUE_X + BLUE_LINE_W * 0.5);
}

function pastEdge(x: number, dir: 1 | -1): boolean {
  return dir > 0 ? x > ozEdge(1) : x < ozEdge(-1);
}

function puckOzSide(puck: Puck): 0 | 1 | -1 {
  const half = BLUE_LINE_W * 0.5;
  if (puck.x - PUCK_R > BLUE_X + half) return 1;
  if (puck.x + PUCK_R < -BLUE_X - half) return -1;
  return 0;
}

function zoneAtX(x: number): 0 | 1 | -1 {
  const edge = BLUE_X + BLUE_LINE_W * 0.5;
  if (x > edge) return 1;
  if (x < -edge) return -1;
  return 0;
}

function offsidesLive(): boolean {
  const ui = useGame.getState();
  return ui.offsides && ui.clockMode === "game";
}

function attackSign(side: "home" | "away"): 1 | -1 {
  return attackDir(side) >= 0 ? 1 : -1;
}

/**
 * This side has the puck fully in its attacking zone.
 * A clear, a turnover, a delay, or an offside whistle ends it.
 * Roller never qualifies: offsides are not live, so there is no blue-line shelf.
 */
function sideOzPossession(side: "home" | "away"): boolean {
  if (periodEndLive()) return false;
  if (!offsidesLive() || world.stoppage || world.faceoff) return false;
  if (world.whistle === "offside") return false;
  if (world.delayedOffside !== 0) return false;
  const puck = world.puck;
  if (puck.owner === null) return false;
  const holder = world.skaters[puck.owner];
  if (!holder || holder.side !== side || holder.kind === "goalie") return false;
  return puckOzSide(puck) === attackSign(side);
}

function defenseShelfIndex(s: Skater): number {
  let i = 0;
  for (const p of world.skaters) {
    if (p.side !== s.side || p.kind !== "defense") continue;
    if (p.id === s.id) return i;
    i++;
  }
  return 0;
}

/** 0.6 m and 1.2 m on the offensive side of the blue-line stripe. */
function ozShelfX(s: Skater): number {
  const inset = Math.min(1.2, 0.6 + defenseShelfIndex(s) * 0.6);
  return attackDir(s.side) * (BLUE_X + inset);
}

/**
 * Stop a short step back through the blue line. A defender still in the
 * neutral zone is not dragged; his steer target is inside, so he skates in.
 */
function keepHomeDefenseInOz(s: Skater): void {
  if (periodEndLive()) return;
  if (s.kind !== "defense") return;
  if (s.id === world.userId || s.id === world.puck.owner) return;
  if (world.puck.owner === null && world.puck.x * attackDir(s.side) <= attackingEdge()) return;
  if (passClearlyMissed(s)) return;
  if (!sideOzPossession(s.side)) return;
  const attack = attackDir(s.side);
  const shallow = (ozShelfX(s) - s.x) * attack;
  if (shallow <= 0.02 || shallow > 1.6) return;
  s.x += attack * Math.min(shallow, 0.28);
  if (s.vx * attack < 0) s.vx = 0;
}

function mustHoldOnside(s: Skater): boolean {
  if (periodEndLive()) return false;
  if (s.kind === "goalie") return false;
  if (world.puck.owner === s.id) return false;
  if (world.stoppage || world.faceoff) return false;
  if (!offsidesLive()) return false;
  const dir = attackSign(s.side);
  // Delay keeps the clamp on. A player the rules already allow inside (exempt,
  // and not on the tag-up list) is released once the puck is in.
  if (world.delayedOffside === dir && !(precedeId === s.id && !delayOnside.includes(s.id)))
    return true;
  // Possession already in the zone. Do not walk a defender back across the line.
  if (s.kind === "defense" && s.id !== world.userId && sideOzPossession(s.side)) return false;
  return puckOzSide(world.puck) !== attackDir(s.side);
}

function keepOnside(s: Skater): void {
  if (!mustHoldOnside(s)) return;
  const attack = attackDir(s.side);
  const capAlong = BLUE_X - 0.35;
  const over = s.x * attack - capAlong;
  if (over <= 0 || over > 2.2) return;
  s.x -= attack * Math.min(over, 0.28);
  if (s.vx * attack > 0) s.vx = 0;
}

/**
 * Carrier easing back out of his own attacking zone.
 * Sheds outward speed while the puck is still in that zone and a skate or
 * the puck is at the blue line. A committed leave keeps a light brush.
 * Outward speed is never reversed, and nothing pulls him back once the puck
 * has left the zone.
 */
function resistAttackingBlue(
  s: Skater,
  dt: number,
  cap: number,
  burst: boolean,
  wx: number,
  mag: number,
): void {
  if (periodEndLive()) return;
  if (s.kind === "goalie" || world.puck.owner !== s.id) return;
  if (world.stoppage || world.faceoff || !offsidesLive()) return;
  const attack = attackDir(s.side);
  const alongV = s.vx * attack;
  if (alongV >= -0.35) return;
  const leaving = -alongV;
  const edge = BLUE_X + BLUE_LINE_W * 0.5;
  const puckInside = world.puck.x * attack - edge;
  // The puck has left the zone. Do not pull a carrier back across the line.
  if (puckInside <= PUCK_R) return;
  const [a, b] = skatePair(s);
  const skateInside = Math.min(a.x * attack, b.x * attack) - edge;
  let inside = puckInside;
  if (skateInside > -0.02) inside = Math.min(inside, skateInside);
  const BAND = 0.92;
  if (inside > BAND) return;
  const dirOut = mag > 0.12 ? Math.max(0, Math.min(1, -((wx / mag) * attack))) : 0;
  const steer = dirOut * Math.min(1, mag);
  const clear = Math.max(8.2, cap * 0.58);
  const committed = Math.max(burst ? 1 : 0, steer, Math.min(1, leaving / clear));
  const near = 0.5 + 0.5 * (1 - inside / BAND);
  const rate = (16 * (1 - committed) + 1.85 * committed) * near;
  const next = alongV * Math.exp(-rate * dt);
  s.vx += attack * (next - alongV);
}

function skatePair(s: Skater): [{ x: number; z: number }, { x: number; z: number }] {
  return [skaterXZ(s, -SKATE_LX, SKATE_LZ), skaterXZ(s, SKATE_LX, SKATE_LZ)];
}

function bothSkatesPast(s: Skater, dir: 1 | -1): boolean {
  if (s.kind === "goalie") return false;
  const [a, b] = skatePair(s);
  return pastEdge(a.x, dir) && pastEdge(b.x, dir);
}

function inNeutral(s: Skater): boolean {
  if (s.kind === "goalie") return zoneAtX(s.x) === 0;
  return !bothSkatesPast(s, 1) && !bothSkatesPast(s, -1);
}

function setDelayedSide(side: 0 | 1 | -1): void {
  world.delayedOffside = side;
  const on = side !== 0;
  const ui = useGame.getState();
  if (ui.delayedOffside !== on) ui.setDelayedOffside(on);
}

let offsideReleasePending = false;

function clearDelayedOffside(): void {
  if (world.delayedOffside !== 0) world.delayedOffside = 0;
  offsideReleasePending = false;
  delayOnside = [];
  offsideFlight = null;
  precedeId = null;
  release = null;
  releasePin = false;
  deflectKind = null;
  deflectId = -1;
  deflectNz = false;
  frameAct = null;
  frameActId = -1;
  receiveFrom = null;
  const ui = useGame.getState();
  if (ui.delayedOffside) ui.setDelayedOffside(false);
}

function markAct(via: "play" | "receive", id: number): void {
  frameAct = via;
  frameActId = id;
}

function latchPrecede(): void {
  frameAct = null;
  frameActId = -1;
  receiveFrom = null;
  releasePin = false;
  const id = world.puck.owner;
  if (id === null) {
    precedeId = null;
    return;
  }
  const s = world.skaters[id];
  if (!s || s.kind === "goalie") {
    precedeId = null;
    return;
  }
  if (!bothSkatesPast(s, attackSign(s.side))) precedeId = s.id;
  else if (precedeId !== s.id) precedeId = null;
}

function touchFlight(how: OffHow, s: Skater): void {
  const flight = offsideFlight;
  if (s.kind === "goalie") {
    if (flight?.live && attackSign(s.side) !== flight.dir && (how === "shot" || how === "pass")) {
      flight.defenderPlayed = true;
      flight.live = false;
    }
    return;
  }
  if (flight?.live && attackSign(s.side) === flight.dir && precedeId !== s.id) {
    if (
      how === "poke" ||
      how === "check" ||
      how === "shot" ||
      how === "pass" ||
      how === "rebound"
    ) {
      flight.offenderContact = true;
    }
  } else if (
    flight?.live &&
    attackSign(s.side) !== flight.dir &&
    (how === "shot" || how === "pass")
  ) {
    flight.defenderPlayed = true;
    flight.live = false;
  }
  const delay = world.delayedOffside;
  if (
    delay !== 0 &&
    attackSign(s.side) === delay &&
    precedeId !== s.id &&
    (how === "poke" || how === "check" || how === "shot" || how === "pass")
  ) {
    markAct("play", s.id);
  }
}

function noteRelease(how: OffHow, s: Skater, pin = true): void {
  release = { how, id: s.id, x: s.x, z: s.z, t: world.time };
  markCrowdTouch(s.x, s.z);
  releasePin = pin;
  deflectKind = null;
  deflectId = -1;
  deflectNz = false;
  touchFlight(how, s);
}

function noteLooseRelease(s: Skater): void {
  release = { how: "loose", id: s.id, x: s.x, z: s.z, t: world.time };
  markCrowdTouch(s.x, s.z);
  deflectKind = null;
  deflectId = -1;
  deflectNz = false;
}

function noteControl(s: Skater, via: "play" | "receive"): void {
  if (!offsidesLive() || world.stoppage || world.faceoff) return;
  if (via === "receive") receiveFrom = { x: world.lastPassX, z: world.lastPassZ };
  if (s.kind === "goalie") {
    precedeId = null;
    if (offsideFlight?.live && attackSign(s.side) !== offsideFlight.dir) {
      offsideFlight.defenderPlayed = true;
      offsideFlight.live = false;
    }
    return;
  }
  const wasExempt = precedeId === s.id;
  const past = bothSkatesPast(s, attackSign(s.side));
  if (!past) {
    if (wasExempt || world.delayedOffside === 0) precedeId = s.id;
  } else if (!wasExempt) precedeId = null;
  const exempt = precedeId === s.id;
  if (offsideFlight?.live && attackSign(s.side) === offsideFlight.dir && !exempt) {
    offsideFlight.offenderContact = true;
    if (world.delayedOffside !== offsideFlight.dir) offsideFlight.live = false;
  } else if (offsideFlight?.live && attackSign(s.side) !== offsideFlight.dir) {
    offsideFlight.defenderPlayed = true;
    offsideFlight.live = false;
  }
  const delay = world.delayedOffside;
  if (via === "receive") markAct(via, s.id);
  else if (delay !== 0 && attackSign(s.side) === delay && !exempt) markAct(via, s.id);
}

function noteDeflect(kind: "rebound" | "official", s: Skater): void {
  deflectKind = kind;
  deflectId = s.id;
  deflectNz = inNeutral(s);
  markCrowdTouch(s.x, s.z);
  if (offsideFlight?.live && s.kind !== "goalie" && attackSign(s.side) === offsideFlight.dir) {
    offsideFlight.offenderContact = true;
  }
}

function inferredHow(rel: OffRelease): OffHow {
  if (rel.how !== "loose") return rel.how;
  const shot =
    world.lastShoot + 1e-9 >= rel.t &&
    world.lastShooter === rel.id &&
    world.lastShoot > world.lastPass;
  const pass =
    world.lastPass + 1e-9 >= rel.t &&
    world.lastPasser === rel.id &&
    world.lastPass >= world.lastShoot;
  if (shot) return "shot";
  if (pass) return "pass";
  return "loose";
}

function entryCause(): OffCause {
  if (deflectKind && release) {
    const s = deflectId >= 0 ? world.skaters[deflectId] : undefined;
    return {
      how: deflectKind,
      id: deflectId,
      x: release.x,
      z: release.z,
      side: s?.side ?? null,
      nz: deflectNz,
    };
  }
  if (!release) {
    return {
      how: "loose",
      id: -1,
      x: world.puck.x,
      z: world.puck.z,
      side: null,
      nz: zoneAtX(world.puck.x) === 0,
    };
  }
  const s = world.skaters[release.id];
  return {
    how: inferredHow(release),
    id: release.id,
    x: release.x,
    z: release.z,
    side: s?.side ?? null,
    nz: s ? inNeutral(s) : zoneAtX(release.x) === 0,
  };
}

function attackersInside(dir: 1 | -1, skipId = -1): boolean {
  for (const s of world.skaters) {
    if (s.id === skipId || s.kind === "goalie" || attackSign(s.side) !== dir) continue;
    if (bothSkatesPast(s, dir)) return true;
  }
  return false;
}

function faceZOf(z: number): number {
  return z >= 0 ? FACEOFF_SPOT_Z : -FACEOFF_SPOT_Z;
}

function placeOffsideFaceoff(dir: 1 | -1, _spot: OffSpot, origin?: { x: number; z: number }): void {
  world.faceX = dir * FACEOFF_NZ_X;
  const z = origin?.z ?? offsideFlight?.z ?? world.puck.z;
  world.faceZ = faceZOf(z);
}

function blowOffside(dir: 1 | -1, spot: OffSpot, origin?: { x: number; z: number }): void {
  placeOffsideFaceoff(dir, spot, origin);
  startStoppage("offside");
}

function attackerIsTouching(dir: 1 | -1, id: number): boolean {
  const s = world.skaters[id];
  return !!s && s.kind !== "goalie" && attackSign(s.side) === dir && precedeId !== s.id;
}

/** Possession or a stick play, and only while the puck is fully in the zone. */
function attackerActed(dir: 1 | -1): boolean {
  if (puckOzSide(world.puck) !== dir) return false;
  if (frameAct !== null && frameActId >= 0 && attackerIsTouching(dir, frameActId)) return true;
  if (!release || Math.abs(release.t - world.time) > 1e-6) return false;
  const how = inferredHow(release);
  if (how !== "poke" && how !== "check" && how !== "shot" && how !== "pass") return false;
  return attackerIsTouching(dir, release.id);
}

function endDelay(defenderPlay: boolean): void {
  const dir = offsideFlight?.dir ?? 0;
  const attackerPlay = dir !== 0 && attackerActed(dir);
  setDelayedSide(0);
  delayOnside = [];
  if (offsideFlight && (defenderPlay || attackerPlay)) offsideFlight.live = false;
}

function attackersTagged(dir: 1 | -1): boolean {
  for (const s of world.skaters) {
    if (s.kind === "goalie" || attackSign(s.side) !== dir) continue;
    if (bothSkatesPast(s, dir)) return false;
  }
  return true;
}

function defenderCleared(dir: 1 | -1): boolean {
  if (puckOzSide(world.puck) === dir) return false;
  const owner = world.puck.owner !== null ? world.skaters[world.puck.owner] : null;
  if (owner && attackSign(owner.side) !== dir) return true;
  if (owner || !release) return false;
  if (inferredHow(release) !== "pass") return false;
  const passer = world.skaters[release.id];
  if (!passer || attackSign(passer.side) === dir) return false;
  if (world.time - world.lastPass > 2.2 || world.lastPass < world.lastShoot) return false;
  return world.lastPasser === passer.id;
}

function maintainDelay(dir: 1 | -1): boolean {
  if (defenderCleared(dir)) {
    endDelay(true);
    return false;
  }
  if (attackersTagged(dir)) {
    endDelay(false);
    return false;
  }
  if (attackerActed(dir)) {
    blowOffside(dir, "intentional");
    return true;
  }
  return false;
}

function teamBroughtBack(dir: 1 | -1, cause: OffCause): boolean {
  const owner = world.puck.owner !== null ? world.skaters[world.puck.owner] : null;
  if (owner) return attackSign(owner.side) !== dir;
  if (!cause.side || attackSign(cause.side) === dir) return false;
  if (
    cause.how === "shot" ||
    cause.how === "pass" ||
    cause.how === "poke" ||
    cause.how === "check" ||
    cause.how === "loose"
  ) {
    return true;
  }
  return cause.how === "rebound" && cause.nz;
}

function freshDefendingPlay(dir: 1 | -1, cause: OffCause): boolean {
  const owner = world.puck.owner !== null ? world.skaters[world.puck.owner] : null;
  if (owner) return attackSign(owner.side) !== dir;
  return (
    !!cause.side && attackSign(cause.side) !== dir && (cause.how === "shot" || cause.how === "pass")
  );
}

function beginDelay(dir: 1 | -1, cause: OffCause): void {
  setDelayedSide(dir);
  delayOnside = [];
  for (const s of world.skaters) {
    if (s.kind === "goalie" || attackSign(s.side) !== dir) continue;
    if (!bothSkatesPast(s, dir)) delayOnside.push(s.id);
  }
  offsideFlight = {
    dir,
    live: true,
    x: cause.x,
    z: cause.z,
    offenderContact: false,
    defenderPlayed: false,
  };
}

function onEntry(dir: 1 | -1, was: 0 | 1 | -1): void {
  const cause = entryCause();
  if (!release) {
    cause.x = was === 0 ? 0 : was * (BLUE_X + BLUE_LINE_W * 0.5 + 1);
    cause.z = world.puck.z;
    cause.nz = was === 0;
  }
  if (teamBroughtBack(dir, cause)) {
    if (freshDefendingPlay(dir, cause) && offsideFlight?.dir === dir) offsideFlight.live = false;
    return;
  }
  if (frameAct === "receive") {
    const recv = world.skaters[frameActId];
    if (recv && recv.kind !== "goalie" && attackSign(recv.side) === dir) {
      if (bothSkatesPast(recv, dir) || attackersInside(dir, recv.id)) {
        blowOffside(dir, "shot", receiveFrom ?? cause);
        return;
      }
    }
  }
  const owner = world.puck.owner !== null ? world.skaters[world.puck.owner] : null;
  if (owner && owner.kind !== "goalie" && attackSign(owner.side) === dir) {
    const mateInside = attackersInside(dir, owner.id);
    const selfInside = bothSkatesPast(owner, dir);
    if (!mateInside && !selfInside) return;
    const received =
      (frameAct === "receive" && frameActId === owner.id) ||
      (cause.how === "pass" &&
        cause.id !== owner.id &&
        !!release &&
        Math.abs(release.t - world.time) < 1e-6);
    if (!mateInside && selfInside && precedeId === owner.id && !received) return;
    blowOffside(dir, received ? "shot" : "carry", received ? (receiveFrom ?? cause) : cause);
    return;
  }
  if (!attackersInside(dir)) return;
  beginDelay(dir, cause);
}

/** Banner only. A teammate is already in the zone while this team still has the puck outside it. */
function preEntryOffside(): boolean {
  if (periodEndLive() || world.stoppage || world.faceoff || !offsidesLive()) return false;
  if (world.delayedOffside !== 0) return false;
  const puck = world.puck;
  if (puck.owner === null) return false;
  const holder = world.skaters[puck.owner];
  if (!holder || holder.kind === "goalie") return false;
  const dir = attackSign(holder.side);
  if (puckOzSide(puck) === dir) return false;
  return attackersInside(dir, holder.id);
}

function syncPreEntryOffside(): void {
  if (world.delayedOffside !== 0) return;
  const on = preEntryOffside();
  const ui = useGame.getState();
  if (ui.delayedOffside !== on) ui.setDelayedOffside(on);
}

function checkOffside(): void {
  if (periodEndLive() || world.stoppage || world.faceoff) {
    syncPreEntryOffside();
    return;
  }
  if (!offsidesLive()) {
    world.puckOz = puckOzSide(world.puck);
    clearDelayedOffside();
    return;
  }
  const now = puckOzSide(world.puck);
  const was = world.puckOz;
  world.puckOz = now;
  const delay = world.delayedOffside;
  if (delay !== 0 && maintainDelay(delay)) return;
  if (world.delayedOffside !== 0) return;
  if (now !== 0 && now !== was) onEntry(now, was);
  syncPreEntryOffside();
}

function offsideGoalCounts(side: 1 | -1): boolean {
  const pending = world.delayedOffside !== 0 || !!offsideFlight?.live;
  if (!pending) return true;
  const zone = (world.delayedOffside !== 0 ? world.delayedOffside : (offsideFlight?.dir ?? 0)) as
    1 | -1 | 0;
  if (zone === 0 || side !== zone) return true;
  // The shot that crosses the line is the goal. Only a touch already recorded disallows it.
  if (offsideFlight?.offenderContact) return false;
  return true;
}

function stopForGoal(side: 1 | -1): void {
  if (periodEndLive()) return;
  if (shootoutAttemptDecided()) return;
  if (world.stoppage) return;
  // A shootout shot that crosses the line is a goal. A pending offside does not swallow it
  // unless that team already played the puck in the zone.
  if (offsidesLive() && !shootoutLive() && !offsideGoalCounts(side)) {
    const dir = (world.delayedOffside || offsideFlight?.dir || side) as 1 | -1;
    blowOffside(dir, "shot");
    return;
  }
  clearDelayedOffside();
  noteShotGoal();
  if (useGame.getState().clockMode === "practice") {
    awardPracticeGoal(side);
    return;
  }
  startStoppage("goal", side);
}

const PRACTICE_GOAL_PUCK_DELAY = 0.5;
let practicePuckWait = -1;
let practiceScorerId = -1;

/**
 * Team shot totals, shared with the practice shot-type profile.
 * An attempt is a released shot, including a goalie shot. A pass, saucer, or goalie clear is not.
 * On goal: the path would have entered the net without a goalie, including a save of that path
 * and iron that kicks straight in. Iron that stays out is an attempt only.
 * A goalie stop of a path that would have missed, and a block, stay attempts only.
 */
type ShotTrack = {
  side: "home" | "away";
  at: number;
  kind: ShotKind | null;
  onGoal: boolean;
  goal: boolean;
  /** Goalie or another player changed the puck after the release. */
  deflected: boolean;
};
let shotTrack: ShotTrack | null = null;
/** lastShoot stamped by markShotDeflected. The goalie reads this; the stat flag is separate. */
let shotDeflectAt = -1;

function clearShotTrack(): void {
  shotTrack = null;
  shotDeflectAt = -1;
  deflectWhiffStamp = Number.NaN;
  goalieDeflectInAt = Number.NaN;
}

function shotOpen(): ShotTrack | null {
  const open = shotTrack;
  if (!open || world.lastShoot !== open.at || world.lastPass > world.lastShoot) return null;
  const shooter = world.lastShooter !== null ? world.skaters[world.lastShooter] : null;
  if (!shooter || shooter.side !== open.side) return null;
  return open;
}

function noteShotRelease(): void {
  shotDeflectAt = -1;
  goalieDeflectInAt = Number.NaN;
  const shooter = world.lastShooter !== null ? world.skaters[world.lastShooter] : null;
  // Goalie passes and clears go through beginPassSpeedTrack and never get here.
  // A goalie shot uses beginShotSpeedTrack with no wrist/snap/slap kind. It still counts.
  if (!shooter) {
    clearShotTrack();
    return;
  }
  const kind = isShotAttemptKind(world.lastShotKind) ? world.lastShotKind : null;
  shotTrack = {
    side: shooter.side,
    at: world.lastShoot,
    kind,
    onGoal: false,
    goal: false,
    deflected: false,
  };
  const ui = useGame.getState();
  ui.noteTeamShot(shooter.side, "attempts");
  if (kind && ui.clockMode === "practice") ui.notePracticeShot(kind, "attempts");
}

function noteShotOnGoal(): void {
  const open = shotOpen();
  if (!open || open.onGoal) return;
  open.onGoal = true;
  const ui = useGame.getState();
  ui.noteTeamShot(open.side, "onGoal");
  if (open.kind && ui.clockMode === "practice") ui.notePracticeShot(open.kind, "onGoal");
}

function noteShotGoal(): void {
  const open = shotOpen();
  if (!open || open.goal) return;
  // Clean entry, including iron that kicks straight in. A player redirect does not turn a miss into a shot on goal.
  if (!open.deflected) noteShotOnGoal();
  open.goal = true;
  if (open.kind && useGame.getState().clockMode === "practice") {
    useGame.getState().notePracticeShot(open.kind, "goals");
  }
}

function markShotDeflected(): void {
  const open = shotOpen();
  if (open) open.deflected = true;
  shotDeflectAt = world.lastShoot;
}

/** This shot was tipped or blocked and is still that flight. Offside noteDeflect does not set this. */
function shotWasDeflected(): boolean {
  if (world.lastShooter === null) return false;
  if (world.lastPass > world.lastShoot) return false;
  if (world.time - world.lastShoot > 3.2) return false;
  return shotDeflectAt === world.lastShoot;
}

/** One whiff for the whole deflected flight. 0.28, so most tips are still saved. */
let deflectWhiffStamp = Number.NaN;
let deflectWhiffYes = false;
/** One deflect-in roll for this shot. A miss and a later save share it. */
let goalieDeflectInAt = Number.NaN;
let goalieDeflectInYes = false;

function deflectSaveWhiff(): boolean {
  if (!shotWasDeflected()) return false;
  if (deflectWhiffStamp !== world.lastShoot) {
    deflectWhiffStamp = world.lastShoot;
    deflectWhiffYes = simRand() < 0.28;
  }
  return deflectWhiffYes;
}

/** The puck's path meets the mouth: under the bar and between the posts. Ice holds a low puck up. */
function pathMeetsMouth(
  x: number,
  y: number,
  z: number,
  vx: number,
  vy: number,
  vz: number,
): boolean {
  for (const side of [1, -1] as const) {
    if (vx * side < 0.35) continue;
    const mouth = side * GOAL_LINE_X;
    const before = side > 0 ? x < mouth : x > mouth;
    if (!before) continue;
    const dt = (mouth - x) / vx;
    if (!(dt >= 0 && dt <= 2.2)) continue;
    const zAt = z + vz * dt;
    let yAt = y + vy * dt - 6 * dt * dt;
    if (yAt < PUCK_Y) yAt = PUCK_Y;
    if (yAt > GOAL_H - 0.02) continue;
    if (Math.abs(zAt) > GOAL_W / 2 - 0.02) continue;
    return true;
  }
  return false;
}

function clearPracticeGoalPuck(): void {
  practicePuckWait = -1;
  practiceScorerId = -1;
}

function practiceGoalScorer(side: 1 | -1): Skater | undefined {
  const want: "home" | "away" = side === world.homeAttack ? "home" : "away";
  const id = world.puck.owner ?? world.lastShooter;
  const named = id !== null ? world.skaters[id] : undefined;
  if (named && named.side === want) return named;
  const user = world.skaters[world.userId];
  if (user && user.side === want) return user;
  let best: Skater | undefined;
  let bestD = Infinity;
  for (const s of world.skaters) {
    if (s.side !== want) continue;
    const d = Math.hypot(s.x - world.puck.x, s.z - world.puck.z);
    const rank = s.kind === "goalie" ? d + 40 : d;
    if (rank < bestD) {
      bestD = rank;
      best = s;
    }
  }
  return best;
}

function placePracticePuck(s: Skater): void {
  const spot = s.kind === "goalie" ? goaliePuckHold(s) : stickBlade(s);
  noteUserPossession(s.id);
  world.puck.owner = s.id;
  world.puck.x = spot.x;
  world.puck.z = spot.z;
  world.puck.y = PUCK_Y;
  world.puck.vx = 0;
  world.puck.vz = 0;
  world.puck.vy = 0;
  useGame.getState().setHasPuck(s.id === world.userId);
}

function deliverPracticeGoalPuck(): void {
  const s = practiceScorerId >= 0 ? world.skaters[practiceScorerId] : undefined;
  practiceScorerId = -1;
  if (s) {
    placePracticePuck(s);
    return;
  }
  giveUserPuck();
  if (world.puck.owner !== null) return;
  world.puck.x = 0;
  world.puck.z = 0;
  world.puck.y = PUCK_Y;
  world.puck.vx = 0;
  world.puck.vz = 0;
  world.puck.vy = 0;
  useGame.getState().setHasPuck(false);
}

function releasePracticeGoalPuck(dt: number): boolean {
  if (practicePuckWait < 0) return false;
  if (useGame.getState().clockMode !== "practice") {
    clearPracticeGoalPuck();
    return false;
  }
  practicePuckWait -= dt;
  if (practicePuckWait > 1e-4) {
    world.puck.owner = null;
    world.puck.vx = 0;
    world.puck.vz = 0;
    world.puck.vy = 0;
    return true;
  }
  practicePuckWait = -1;
  deliverPracticeGoalPuck();
  return false;
}

function awardPracticeGoal(side: 1 | -1): void {
  const ui = useGame.getState();
  const homeScored = side === world.homeAttack;
  if (homeScored) ui.setHomeScore(ui.homeScore + 1);
  else ui.setAwayScore(ui.awayScore + 1);
  world.goalSide = homeScored ? "home" : "away";
  world.goalTicker = 0.48;
  ui.setGoalSide(world.goalSide);
  world.whistle = null;
  world.stoppage = false;
  ui.setWhistle(null);
  const scorer = practiceGoalScorer(side);
  practiceScorerId = scorer ? scorer.id : -1;
  practicePuckWait = PRACTICE_GOAL_PUCK_DELAY;
  world.puck.owner = null;
  world.puck.vx = 0;
  world.puck.vz = 0;
  world.puck.vy = 0;
  world.goalieShot = null;
  ui.setHasPuck(false);
}

export function refHandPos(): { x: number; y: number; z: number } {
  const r = refForLane(dropperLane());
  const yaw = r.yaw + Math.PI;
  const lx = 0.3;
  const ly = r.handY;
  const lz = 0.2;
  const c = Math.cos(yaw);
  const si = Math.sin(yaw);
  return {
    x: r.x + lx * c + lz * si,
    y: ly,
    z: r.z - lx * si + lz * c,
  };
}

function aimDir(s: Skater, mx: number, my: number): { ax: number; az: number } {
  const mag = Math.hypot(mx, my);
  if (mag > 0.18) {
    const wx = world.camRx * mx + world.camFx * my;
    const wz = world.camRz * mx + world.camFz * my;
    const m = Math.hypot(wx, wz) || 1;
    return { ax: wx / m, az: wz / m };
  }
  const { fx, fz } = heading(s.yaw);
  return { ax: fx, az: fz };
}

export function teammatesOf(from: Skater): Skater[] {
  return world.skaters.filter(
    (s) => s.id !== from.id && s.side === from.side && s.kind !== "goalie",
  );
}

const PASS_CONE = 0.58;
// Still a pass at the target. Slower than this, the coast has died.
const PASS_ARRIVE = 8;
// A body check this close to the release slows that pass. A clean release stays at full tapePower.
const PASS_CHECK_BEFORE = 0.32;
const PASS_CHECK_START = 0.2;
const PASS_CHECK_CUT = 0.5;
// Pass speed stays this curve. It is not the sauce-height clock below.
// Skaters: tap 55 mph, 1.5s 95 mph. Goalies: tap 45 mph, 1.5s 85 mph. Then clamped.
const PASS_TAP_MPH = SKATER_PASS_LO_MPH;
const PASS_FULL_MPH = SKATER_PASS_HI_MPH;
const PASS_FULL_HOLD = 1.5;
// Sauce height is Select's hold, not A's. Empty when Select goes down, full at 1s, then clamped.
// It used to copy aHoldFor, so it could not start before A and jumped to full if the pass was already full.
// Every saucer crests on sauceNetY. A glass ride uses that same crest, then
// may hold it. Pass charge does not change the crest. A full hold is not a clear.
const SAUCE_FULL_HOLD = 1;
const CLEAR_CHARGE_AT = 0.9;
const SAUCE_LOW_Y = 0.38;
const SAUCE_CROWD_AT = 0.8;
const SAUCE_CROWD_P = 0.2;
// Select sets loft only. Releasing it while A is still held drains this meter
// across the same one second it took to fill, instead of clearing on that frame.
const SAUCE_FALL_S = SAUCE_FULL_HOLD;
// A flick stays on the plain parabola. This is the lowest sauce that can ride.
const SAUCE_MODERATE_AT = 0.35;
// Pass charge for a flat carry. 0 s at half, 0.5 s at full. Under half never rides.
// Open ice never uses it. A glass ride uses it only when the puck stays on the
// boards or glass until it is back on the ice.
const PLATEAU_PASS_AT = 0.5;
const PLATEAU_FULL_S = 0.5;
// Full sauces drop faster than a shot so a high lob still comes down inside the zone.
const SAUCE_GRAV = 46;
/** Sauce-board clamp holds the crest this far under the local wall top. */
const SAUCE_BOARD_CLAMP_BELOW = 0.28;
/** First ice hit keeps 1 - charge * this. A full charge keeps about 0.38. */
const SAUCE_LAND_KEEP_LOSS = 0.62;
const passerCheckedAt = new Map<number, number>();
let passSpeedCutFor = -1;
let chargedPassPower: number | null = null;
// Charge of the pass stamped in launchPass. 0 when that pass had no hold.
// passReleaseAt matches world.lastPass only for that release.
let passReleaseCharge = 0;
let passReleaseAt = -1;
let passReleaseIce = false;
let chargedSauce: number | null = null;
let chargedClear = false;
// B during an A hold. The release must not launch. Cleared once A is up.
let passChargeCancel = false;
// Select sauce clock while this possession can charge. Offset drops time Select was
// already held before the puck arrived (a goalie stays on Select). A during the window
// keeps a short saucer on the A release. A full sauce meter still releases on Select up.
let sauceHold = 0;
let sauceReleaseClean = false;
let sauceReleaseFull = false;
// This Select release never had A down. Speed is a tap, not the Select clock.
let sauceOnlyRelease = false;
// Select came up while A is still down, and the pass has not left yet.
let sauceReleaseWhileA = false;
// 0–1 sauce left after that release. The meter and the loft both read it.
let sauceFall = 0;
let sauceTracking = false;
let sauceOffset = 0;
let sauceClean = true;
// Sauce charge until the first ice hit. Negative means this puck is not a saucer.
let sauceLandCharge = -1;
// A full saucer has used its one ice bounce. The next ice hit sticks.
let sauceFlatNext = false;
// Saucers stay in the rink. A full hold does not leave over the glass.
let sauceMayLeave = false;
// Sauce and glass-ride height. Age advances in stepPuck. Null on ice, shots, and pickups.
let heightProfile: HeightProfile | null = null;

function resetSauceWindow(): void {
  sauceHold = 0;
  sauceReleaseClean = false;
  sauceReleaseFull = false;
  sauceOnlyRelease = false;
  sauceReleaseWhileA = false;
  sauceFall = 0;
  sauceTracking = false;
  sauceOffset = 0;
  sauceClean = true;
  sauceLandCharge = -1;
  sauceFlatNext = false;
  heightProfile = null;
}

function clearArmed(_pass01: number, _sauce01: number): boolean {
  return false;
}

function sauceMeterWind(pass01: number, sauce01: number): string {
  return clearArmed(pass01, sauce01) ? "Clear" : "Saucer";
}

function directedHomeGoalie(): Skater | null {
  const user = world.skaters[world.userId];
  if (!user || user.kind === "goalie") return null;
  const g = world.skaters.find((s) => s.side === "home" && s.kind === "goalie");
  if (!g || world.puck.owner !== g.id) return null;
  return g;
}

function sauceWindowAllowed(): boolean {
  const user = world.skaters[world.userId];
  if (!user || (world.puck.owner !== user.id && !directedHomeGoalie())) return false;
  if (world.faceoff || world.faceoffA || world.lineBrawl) return false;
  if (periodEndLive() && !periodEndUserPlay) return false;
  if (world.whistle && world.whistle !== "offside") return false;
  return true;
}

/** Select hold that counts toward sauce, starting when this possession can charge. */
function syncSauceWindow(act: Actions): void {
  const allow = sauceWindowAllowed();
  const down = act.viewDown;
  sauceReleaseClean = false;
  sauceReleaseFull = false;
  sauceOnlyRelease = false;
  sauceReleaseWhileA = false;
  if (down && allow) {
    if (!sauceTracking) {
      sauceOffset = act.viewPress ? 0 : act.selectHoldFor;
      sauceClean = !act.aDown;
      sauceTracking = true;
    } else if (act.aDown) sauceClean = false;
    sauceHold = Math.max(0, act.selectHoldFor - sauceOffset);
    return;
  }
  if (sauceTracking && !down && allow) {
    sauceHold = Math.max(0, act.selectHoldFor - sauceOffset);
    sauceReleaseClean = sauceClean && !act.aDown && sauceHold >= 0.05;
    sauceReleaseFull = sauceHold >= SAUCE_FULL_HOLD - 1e-3;
    sauceOnlyRelease = sauceClean;
    sauceReleaseWhileA = act.aDown;
    sauceTracking = false;
    sauceClean = true;
    sauceOffset = 0;
    return;
  }
  sauceHold = 0;
  sauceTracking = false;
  sauceClean = true;
  sauceOffset = 0;
}

/** Up-ice saucer. Same crest as any other full sauce. Does not hunt a teammate. */
function launchHighClear(s: Skater, mx: number, my: number): void {
  if (s.kind === "goalie" && goalieMustHoldCover(s)) return;
  const { ax, az } = aimDir(s, mx, my);
  const from = passOrigin(s);
  const hit = rayBoard(from.x, from.z, ax, az, 70);
  const dist = Math.max(28, Math.min(52, hit ? hit.dist * 0.9 : 40));
  const speed = passChargeMps(PASS_FULL_HOLD, s.kind === "goalie");
  launchPass(s, ax * speed, az * speed, 0, true, { dist, over: false, bank: false });
  world.lastPass = world.time;
  world.lastPasser = s.id;
  world.lastPassX = s.x;
  world.lastPassZ = s.z;
  world.lastPassTo = null;
  if (s.kind !== "goalie") noteDrillUserPass(s);
  else noteGoaliePlayRelease(s);
}

/**
 * Select up. A full meter fires immediately. No extra second and no separate clear hold.
 * A clean shorter release sends a saucer at that height. A is not required.
 * Horizontal speed is the A hold. A never down is a tap, whatever the Select clock.
 * A full meter is a sauce, whether or not A is also full. A goalie uses the outlet.
 * A skater uses doPass. B cancel still blocks the release.
 */
function releaseSelectSauce(act: Actions): boolean {
  if (!sauceReleaseClean && !sauceReleaseFull) return false;
  if (passChargeCancel) return false;
  const user = world.skaters[world.userId];
  if (!user) return false;
  const directed = world.puck.owner === user.id ? null : directedHomeGoalie();
  const passer = world.puck.owner === user.id ? user : directed;
  if (!passer) return false;
  if (world.time - world.lastPass <= 0.2) return false;
  const hold = sauceHold;
  const full = sauceReleaseFull;
  const goalie = passer.kind === "goalie";
  const partialClean = sauceReleaseClean && hold >= 0.05 && !act.aDown;
  if (!full && !goalie && !partialClean) return false;
  if (goalie && goalieMustHoldCover(passer)) return false;
  const aim = shotAim(act);
  const speedHold = sauceOnlyRelease ? 0 : act.aHoldFor;
  const sauceHoldS = full ? SAUCE_FULL_HOLD : hold;
  fireUserChargedPass(
    act,
    passer,
    aim.mx,
    aim.my,
    goalie,
    directed !== null,
    speedHold,
    sauceHoldS,
    true,
  );
  return true;
}

/** Select released under a live A hold, and that release did not already pass. */
function settleSauceFall(launched: boolean): void {
  if (!sauceReleaseWhileA) return;
  sauceReleaseWhileA = false;
  sauceFall = launched || passChargeCancel ? 0 : sauceCharge01(sauceHold);
}

/** Drain the leftover sauce while A is still down. A release reads the same value. */
function tickSauceFall(act: Actions, dt: number): void {
  if (passChargeCancel || act.viewDown || !sauceWindowAllowed()) {
    sauceFall = 0;
    return;
  }
  if (sauceFall <= 0) return;
  if (act.aDown || act.aHoldRel || act.aTap) {
    sauceFall = Math.max(0, sauceFall - dt / SAUCE_FALL_S);
    return;
  }
  sauceFall = 0;
}

/** Loft for an A release. Select still down uses its clock. A falling meter uses what's left. */
function livePassSauce(act: Actions): { saucer: boolean; hold: number } {
  if (act.viewDown) return { saucer: true, hold: sauceHold };
  if (sauceFall > 0) return { saucer: true, hold: sauceFall * SAUCE_FULL_HOLD };
  return { saucer: false, hold: 0 };
}

function userPassIsClear(passHoldS: number, sauceHoldS: number, saucer: boolean): boolean {
  if (!saucer) return false;
  const pass01 = Math.min(1, Math.max(0, passHoldS / PASS_FULL_HOLD));
  return clearArmed(pass01, sauceCharge01(sauceHoldS));
}

/**
 * User pass or saucer. passHoldS and sauceHoldS override the live sticks when Select
 * itself is the release. Both meters full stays a saucer.
 */
function fireUserChargedPass(
  act: Actions,
  s: Skater,
  mx: number,
  my: number,
  goalie: boolean,
  outletFromUser = false,
  passHoldS?: number,
  sauceHoldS?: number,
  forceSaucer = false,
): void {
  if (shootoutBlocksPuckPlay()) return;
  if (periodEndLive() && !periodEndUserPlayOk(s)) return;
  const live = livePassSauce(act);
  const saucer = forceSaucer || live.saucer;
  const passHold = passHoldS ?? act.aHoldFor;
  const sauceSecs = sauceHoldS ?? live.hold;
  const clear = userPassIsClear(passHold, sauceSecs, saucer);
  withChargedPass(
    passHold,
    saucer,
    sauceSecs,
    () => {
      if (clear) launchHighClear(s, mx, my);
      else if (goalie) doGoalieOutlet(s, mx, my, saucer, outletFromUser);
      else doPass(s, mx, my, saucer);
    },
    goalie,
    clear,
  );
}

function passJustStarting(s: Skater): boolean {
  if (world.puck.owner !== null) return false;
  if (world.lastPasser !== s.id) return false;
  if (!(world.lastShoot < world.lastPass)) return false;
  const age = world.time - world.lastPass;
  return age >= 0 && age <= PASS_CHECK_START;
}

function cutStartingPass(): void {
  if (passSpeedCutFor === world.lastPass) return;
  world.puck.vx *= PASS_CHECK_CUT;
  world.puck.vz *= PASS_CHECK_CUT;
  world.puck.vy *= PASS_CHECK_CUT;
  if (boardBank) {
    boardBank.vx *= PASS_CHECK_CUT;
    boardBank.vz *= PASS_CHECK_CUT;
  }
  if (boardRide) boardRide.speed *= PASS_CHECK_CUT;
  passSpeedCutFor = world.lastPass;
}

/** Stamp a body check on the carrier, and slow a pass that is just leaving their stick. */
function notePasserChecked(s: Skater): void {
  if (world.puck.owner === s.id || passJustStarting(s)) passerCheckedAt.set(s.id, world.time);
  if (passJustStarting(s)) cutStartingPass();
}

function dampCheckedPassRide(): void {
  if (passSpeedCutFor !== world.time) return;
  if (boardBank) {
    boardBank.vx *= PASS_CHECK_CUT;
    boardBank.vz *= PASS_CHECK_CUT;
  }
  if (boardRide) boardRide.speed *= PASS_CHECK_CUT;
}

function clearPassTarget(from: Skater, ax: number, az: number, aimed: boolean): Skater | null {
  const attack = attackDir(from.side);
  let best: Skater | null = null;
  let bestScore = -Infinity;
  for (const s of teammatesOf(from)) {
    const dx = s.x - from.x;
    const dz = s.z - from.z;
    const dist = Math.hypot(dx, dz) || 1;
    const up = dx * attack;
    if (up < 1.15 || dist < 2.3 || dist > 24) continue;
    const align = (dx * ax + dz * az) / dist;
    if (aimed && align < 0.62) continue;
    const open = nearestFoe(s).d;
    if (open < 2.7) continue;
    const score =
      up * 0.42 +
      open * 0.8 +
      (aimed ? align * 12 : 1.6) +
      (s.kind === "winger" ? 0.45 : 0) -
      dist * 0.02;
    if (score > bestScore) {
      bestScore = score;
      best = s;
    }
  }
  return best;
}

type FarLuck = "in" | "post" | "bar" | "wide" | "over";

function farPlayFromStick(mx: number, my: number, hold: boolean): FarPlay {
  const aim = stickToNetAim(mx, my, "home");
  const side = aim.lat * aimZSign("home");
  let bank: -1 | 0 | 1 = 0;
  if (side > 0.32) bank = 1;
  else if (side < -0.32) bank = -1;
  // User aim up = high flip. User aim down = full-rink shot. No ice-level clear.
  const up = aim.hgt > 0.22;
  return { flip: bank === 0 && up, bank, high: hold };
}

function farLuck(): FarLuck {
  // Length clear at the far net: 60% in, 30% wide, 10% post, 0% crossbar.
  const r = simRand();
  if (r < 0.6) return "in";
  if (r < 0.9) return "wide";
  return "post";
}

/** Board bank only. More of them find the net. Never the post. */
function farBankLuck(): FarLuck {
  return simRand() < 0.75 ? "in" : "wide";
}

function farAim(luck: FarLuck, bank: -1 | 0 | 1): { z: number; y: number | null } {
  const hw = GOAL_W / 2;
  const post = bank !== 0 ? bank : simRand() < 0.5 ? 1 : -1;
  if (luck === "in") return { z: (simRand() * 2 - 1) * (hw - 0.28), y: null };
  if (luck === "post") return { z: post * hw, y: null };
  // Wide, and a stale bar/over roll: beside the post, on the ice. Never the crossbar.
  return { z: post * (hw + 0.3 + simRand() * 0.16), y: null };
}

/** Longest fireFlip hang. The slow arrival speed used to ask for 3–4 s. */
const LOB_HANG_MAX = 2.35;

/** Time for `speed` to cover `dist` under ice drag. Inverse of speedForTime. */
function timeAtSpeed(dist: number, speed: number): number {
  const drag = puckDrag();
  const d = Math.max(0.2, dist);
  const v = Math.max(0.8, speed);
  if (!(drag > 1e-8)) return d / v;
  const cover = (drag * d) / v;
  if (cover >= 0.97) return LOB_HANG_MAX;
  const t = -Math.log(1 - cover) / drag;
  if (drag * t < 0.05) return d / v;
  return t;
}

function speedForTime(dist: number, t: number): number {
  const drag = puckDrag();
  const knee = drag * t;
  if (knee < 0.05) return dist / Math.max(0.12, t);
  return (dist * drag) / (1 - Math.exp(-knee));
}

function timeForArrival(dist: number, vend: number): number {
  const drag = puckDrag();
  return Math.log(1 + (Math.max(0.2, dist) * drag) / Math.max(0.8, vend)) / drag;
}

function loftTo(wantY: number, t: number): number {
  return Math.max(0, (wantY - PUCK_Y + 6 * t * t) / Math.max(0.12, t));
}

function capPuckSpeed(vx: number, vz: number, maxMph: number): { vx: number; vz: number } {
  const cap = maxMph / 2.23694;
  const sp = Math.hypot(vx, vz);
  if (sp <= cap) return { vx, vz };
  const m = cap / sp;
  return { vx: vx * m, vz: vz * m };
}

function etaToNet(x: number, z: number, vx: number, vz: number, netX: number): number {
  const attack = Math.sign(netX - x) || 1;
  let px = x;
  let pz = z;
  let pvx = vx;
  let pvz = vz;
  const halfW = RINK_W / 2 - 0.09;
  const straight = RINK_L / 2 - CORNER_R;
  for (let i = 0; i < 360; i++) {
    px += pvx / 60;
    pz += pvz / 60;
    const damp = Math.exp(-puckDrag() / 60);
    pvx *= damp;
    pvz *= damp;
    if (Math.abs(pz) > halfW && Math.abs(px) < straight) {
      const nz = pz >= 0 ? 1 : -1;
      pz = nz * halfW;
      const b = reflectBoard(pvx, pvz, 0, nz);
      pvx = b.vx;
      pvz = b.vz;
    }
    if ((netX - px) * attack <= 0) return (i + 1) / 60;
    if (Math.hypot(pvx, pvz) < 0.8) break;
  }
  return 6;
}

/**
 * Where this lob meets the far goal line. Same symplectic step as the puck
 * (y += vy*dt, vy -= 12*dt, ice drag), so a crossbar shot is still above
 * the bar there. A closed form that uses 6*t*t calls that shot an ice shot.
 * attack > 0 means the far net is +X.
 */
function lobAtGoalLine(
  x: number,
  z: number,
  vx: number,
  vz: number,
  vy: number,
  netX: number,
  attack: number,
): { z: number; y: number } | null {
  const dt = 1 / 60;
  const damp = Math.exp(-puckDrag() * dt);
  let px = x;
  let pz = z;
  let py = PUCK_Y + Math.max(0, vy) * 0.02;
  let pvx = vx;
  let pvz = vz;
  let pvy = vy;
  for (let i = 0; i < 480; i++) {
    const prevX = px;
    const prevZ = pz;
    const prevY = py;
    px += pvx * dt;
    pz += pvz * dt;
    py += pvy * dt;
    pvy -= 12 * dt;
    if (py <= PUCK_Y) {
      py = PUCK_Y;
      pvy = 0;
    }
    pvx *= damp;
    pvz *= damp;
    const before = attack > 0 ? prevX < netX : prevX > netX;
    const now = attack > 0 ? px >= netX : px <= netX;
    if (!(before && now)) {
      if (Math.hypot(pvx, pvz) < 0.3 && py <= PUCK_Y) return null;
      continue;
    }
    const span = px - prevX;
    const t = Math.abs(span) < 1e-6 ? 1 : (netX - prevX) / span;
    return { z: prevZ + (pz - prevZ) * t, y: prevY + (py - prevY) * t };
  }
  return null;
}

/**
 * A lob that will not pass through the mouth keeps its whole coast in front of
 * the far goal line. Mouth shots still slide in. A wide miss dies short of the
 * line instead of dropping behind the cage.
 * attack > 0 means the far net is +X. ux > 0 travels toward that net.
 */
function holdLobInFront(
  x: number,
  z: number,
  vx: number,
  vz: number,
  vy: number,
  netX: number,
  attack: number,
): { vx: number; vz: number } {
  const speed = Math.hypot(vx, vz);
  if (speed < 0.4) return { vx, vz };
  const ux = vx / speed;
  if (ux * attack <= 0.05) return { vx, vz };
  const path = (netX - x) / ux;
  if (!(path > 0.4)) return { vx, vz };
  const at = lobAtGoalLine(x, z, vx, vz, vy, netX, attack);
  if (at && Math.abs(at.z) <= GOAL_W / 2 - 0.04 && at.y <= GOAL_H - 0.02) return { vx, vz };
  const drag = puckDrag();
  const stop = Math.max(0.4, path - 1.1);
  const cap = drag * stop;
  if (speed <= cap) return { vx, vz };
  const scale = cap / speed;
  return { vx: vx * scale, vz: vz * scale };
}

/** Highest puck center that is still under the far crossbar. */
function lengthClearCeiling(): number {
  return Math.min(GOAL_H - 0.02, mouthTopY());
}

/**
 * Length-clear vy cannot carry the puck above the crossbar at the far goal
 * line. Same symplectic step as the puck. A shot that dies short is left as-is.
 */
function capLengthClearVy(
  x: number,
  z: number,
  vx: number,
  vz: number,
  vy: number,
  netX: number,
  attack: number,
): number {
  const limit = lengthClearCeiling();
  const clears = (up: number): boolean => {
    const at = lobAtGoalLine(x, z, vx, vz, up, netX, attack);
    return !!at && at.y > limit;
  };
  const launch = Math.max(0, vy);
  if (!clears(launch)) return launch;
  let lo = 0;
  let hi = launch;
  for (let i = 0; i < 14; i++) {
    const mid = (lo + hi) * 0.5;
    if (clears(mid)) hi = mid;
    else lo = mid;
  }
  return lo;
}

/**
 * User high flip. Lands past center, in the other neutral zone or the other end.
 * Flight time stays short enough to stay in the rink. That speed still crosses
 * the far goal line after the landing, including when the first bounce is in
 * the neutral zone, so the 75% carry holds for every flip.
 */
function userHighFlipLaunch(
  from: { x: number; z: number },
  attack: number,
): { vx: number; vz: number; vy: number } {
  const edge = BLUE_X + BLUE_LINE_W * 0.5;
  const nzHi = Math.max(1.35, edge - 0.4);
  const dzLo = edge + 0.55;
  const dzHi = Math.max(dzLo + 1, GOAL_LINE_X - 3.2);
  let depth = simRand() < 0.5 ? 0.95 + simRand() * (nzHi - 0.95) : dzLo + simRand() * (dzHi - dzLo);
  depth = Math.max(depth, 0.9, from.x * attack + 2.2);
  const zoneCap = GOAL_LINE_X - 2.4;
  if (depth > zoneCap) depth = zoneCap;
  if (depth < 0.9) depth = 0.9;
  const landX = attack * depth;
  const post = GOAL_W / 2;
  const wide = (simRand() < 0.5 ? 1 : -1) as 1 | -1;
  const landZ = wide * (post + 0.7 + simRand() * 4.8);
  const dx = landX - from.x;
  const dz = landZ - from.z;
  const dist = Math.hypot(dx, dz) || 1;
  const ux = dx / dist;
  const uz = dz / dist;
  const netX = attack * GOAL_LINE_X;
  const toLine = ux * attack > 0.08 ? Math.max(0.5, (netX - landX) / ux) : Math.abs(netX - landX);
  let t = 1.12 + simRand() * 0.36;
  const need = puckDrag() * (toLine + 1.25);
  const ratio = need / (dist * puckDrag());
  if (ratio > 0) {
    const tMax = -Math.log(ratio / (1 + ratio)) / puckDrag();
    if (t > tMax) t = Math.max(0.82, tMax * 0.9);
  }
  const speed = speedForTime(dist, t);
  const vy = (6 * t * t) / Math.max(0.12, t + 0.02);
  return { vx: ux * speed, vz: uz * speed, vy };
}

/** Goal-line z of a bank, using the same board snap as the puck. */
function predictBankCrossZ(
  x: number,
  z: number,
  vx: number,
  vz: number,
  netX: number,
  attack: number,
): number | null {
  const dt = 1 / 60;
  const damp = Math.exp(-puckDrag() * dt);
  let px = x;
  let pz = z;
  let pvx = vx;
  let pvz = vz;
  for (let i = 0; i < 420; i++) {
    const prevX = px;
    const prevZ = pz;
    px += pvx * dt;
    pz += pvz * dt;
    pvx *= damp;
    pvz *= damp;
    const hit = resolveRink(px, pz, 0.09);
    if (hit.hit) {
      px = hit.x;
      pz = hit.z;
      const b = reflectBoard(pvx, pvz, hit.nx, hit.nz);
      pvx = b.vx;
      pvz = b.vz;
    }
    const before = attack > 0 ? prevX < netX : prevX > netX;
    const now = attack > 0 ? px >= netX : px <= netX;
    if (before && now) {
      const span = px - prevX;
      const t = Math.abs(span) < 1e-6 ? 1 : (netX - prevX) / span;
      return prevZ + (pz - prevZ) * t;
    }
    if (Math.hypot(pvx, pvz) < 0.4) break;
  }
  return null;
}

function bankClipsPost(z: number | null): boolean {
  if (z === null) return false;
  return Math.abs(Math.abs(z) - GOAL_W / 2) <= POST_HIT_R + 0.05;
}

/** A goalie bank marked to score. The crease must not field it before the goal line. */
let goalieBankLive = false;

/** Pull a bank target off the pipe. Into the net stays inside; a miss stays outside. */
function separateBankZ(z: number, intoNet: boolean, bank: -1 | 1): number {
  const hw = GOAL_W / 2;
  const gap = POST_HIT_R + 0.26;
  if (intoNet) {
    // Just inside the pipe on the bank side. The middle of the net is the goalie's body.
    const inside = hw - gap;
    return bank * (inside - simRand() * 0.08);
  }
  const minOut = hw + gap;
  if (bank > 0) return z >= minOut ? z : minOut + simRand() * 0.22;
  return z <= -minOut ? z : -(minOut + simRand() * 0.22);
}

function goalieLengthPlay(s: Skater, play: FarPlay, registerShot = true): void {
  const attack = attackDir(s.side);
  const from = passOrigin(s);
  const netX = attack * GOAL_LINE_X;
  const drag = puckDrag();
  const damp = BOARD_BOUNCE_DAMP;
  const homeStick = s.side === "home";
  // Away CPU length shot only. cpuFarPlay never sets flip and high together.
  const cpuLengthShot =
    s.side === "away" && s.id !== world.userId && play.flip && play.high && play.bank === 0;
  // Straight user clear: aim up is the high flip, anything else is the full-rink shot.
  let keepRink =
    (homeStick && play.bank === 0 && !play.flip) || (cpuLengthShot && cpuGoalieShotLook(s));
  let luck = play.bank !== 0 ? farBankLuck() : farLuck();
  if (keepRink) luck = "in";
  const aim = farAim(luck, play.bank);
  let sealed: { vx: number; vz: number; vy: number } | null = null;
  let vx = 0;
  let vz = 0;
  let vy = 0.2;
  let path = Math.abs(netX - from.x);
  let banked = false;
  let lob = false;
  let lobDist = 0;

  const fireDirect = (toX: number, toZ: number, speed: number, up: number): void => {
    const dx = toX - from.x;
    const dz = toZ - from.z;
    const dist = Math.hypot(dx, dz) || 1;
    vx = (dx / dist) * speed;
    vz = (dz / dist) * speed;
    vy = up;
    path = dist;
  };
  const iceArrive = (): number => 5.8 + simRand() * 1.5;
  const fireFlip = (front: number): void => {
    lob = true;
    const span = Math.abs(netX - from.x);
    const drop = Math.max(2.6, Math.min(front, span - 2.2));
    const landX = netX - attack * drop;
    const dist = Math.hypot(landX - from.x, aim.z - from.z) || 1;
    const vend = 6.2 + drag * drop;
    const t = Math.max(0.95, Math.min(LOB_HANG_MAX, timeForArrival(dist, vend)));
    fireDirect(landX, aim.z, speedForTime(dist, t), 6 * t);
    lobDist = dist;
    path = dist + drop;
  };
  const fireIce = (): void => {
    const dist = Math.hypot(netX - from.x, aim.z - from.z) || 1;
    fireDirect(netX, aim.z, drag * dist + iceArrive(), 0.05 + simRand() * 0.16);
  };

  if (play.bank === 0) {
    if (homeStick && play.flip) {
      sealed = userHighFlipLaunch(from, attack);
      vx = sealed.vx;
      vz = sealed.vz;
      vy = sealed.vy;
      path = Math.hypot(netX - from.x, from.z);
    } else if (homeStick || cpuLengthShot) {
      // Full-rink shot. Same lob as before: lands in front of the far goalie.
      fireFlip(9 + simRand() * 6);
    } else fireIce();
  } else {
    const bankSide: -1 | 1 = play.bank < 0 ? -1 : 1;
    const launchBank = (targetZ: number): boolean => {
      const B = bankSide * (RINK_W / 2 - 0.09);
      const along0 = from.x * attack;
      const alongG = GOAL_LINE_X;
      const Bz = B - from.z;
      const Bg = B - targetZ;
      const denom = Bz + Bg;
      const alongB = (Bz * alongG + Bg * along0) / denom;
      let xB = alongB * attack;
      if (homeStick && play.high && play.bank < 0 && Math.abs(xB) < 10.6) {
        const along = from.x * attack;
        xB = along < -11.2 ? -attack * 11.2 : attack * 11.2;
      }
      const dx1 = xB - from.x;
      const dz1 = B - from.z;
      const L1 = Math.hypot(dx1, dz1) || 1;
      const dx2 = netX - xB;
      const dz2 = targetZ - B;
      const L2 = Math.hypot(dx2, dz2) || 1;
      const straight =
        Math.abs(denom) > 1 && dz1 * bankSide > 0.4 && Math.abs(xB) < RINK_L / 2 - CORNER_R - 1.2;
      let clear = straight;
      if (clear) {
        for (let i = 0; i <= 8; i++) {
          const u = i / 8;
          if (u < 0.9) {
            const xIn = from.x + (xB - from.x) * u;
            const zIn = from.z + (B - from.z) * u;
            if (Math.abs(zIn) > iceWidthAtX(xIn) / 2 - 0.2) clear = false;
          }
          if (u > 0.12) {
            const xOut = xB + (netX - xB) * u;
            const zOut = B + (targetZ - B) * u;
            if (Math.abs(zOut) > iceWidthAtX(xOut) / 2 - 0.16) clear = false;
          }
        }
      }
      if (!clear) return false;
      const ux = dx1 / L1;
      const uz = dz1 / L1;
      const speed = (iceArrive() + drag * L2) / damp + drag * L1;
      vx = ux * speed;
      vz = uz * speed;
      path = L1 + L2;
      vy = homeStick && play.high ? 3.2 : 0.1;
      banked = true;
      lob = false;
      return true;
    };
    const intoNet = luck === "in";
    aim.z = separateBankZ(aim.z, intoNet, bankSide);
    const bankCross = (): number | null => predictBankCrossZ(from.x, from.z, vx, vz, netX, attack);
    let played = launchBank(aim.z);
    if (played && bankClipsPost(bankCross())) {
      aim.z = intoNet
        ? bankSide * (0.16 + simRand() * 0.32)
        : bankSide * (GOAL_W / 2 + POST_HIT_R + 0.55 + simRand() * 0.2);
      played = launchBank(aim.z);
      if (played && bankClipsPost(bankCross())) {
        played = false;
        banked = false;
      }
    }
    if (!played) {
      banked = false;
      if (homeStick) {
        // A board angle that cannot be played is still not an ice clear.
        keepRink = true;
        luck = "in";
        aim.z = farAim("in", 0).z;
        fireFlip(9 + simRand() * 6);
      } else fireIce();
    }
  }

  let guard = 0;
  while (guard < 5) {
    const eta = etaToNet(from.x, from.z, vx, vz, netX);
    if (eta < 4.6) break;
    if (Math.hypot(vx, vz) >= 74 / 2.23694) break;
    vx *= 1.14;
    vz *= 1.14;
    guard++;
  }
  const capped = capPuckSpeed(vx, vz, 96);
  vx = capped.vx;
  vz = capped.vz;
  if (banked) {
    vy = homeStick
      ? vyForBank(from.x, from.z, vx, vz, play.high)
      : bankContactVy(from.x, from.z, vx, vz, vy);
  }
  if (useGame.getState().capLengthClearVy) {
    vy = capLengthClearVy(from.x, from.z, vx, vz, vy, netX, attack);
  }
  if (lob && !banked && !keepRink) {
    const at = lobAtGoalLine(from.x, from.z, vx, vz, vy, netX, attack);
    const onPost =
      luck === "post" &&
      !!at &&
      Math.abs(Math.abs(at.z) - GOAL_W / 2) <= 0.22 &&
      at.y <= lengthClearCeiling();
    if (!onPost && useGame.getState().holdLobInFront) {
      const held = holdLobInFront(from.x, from.z, vx, vz, vy, netX, attack);
      vx = held.vx;
      vz = held.vz;
    }
  }
  if (useGame.getState().capLengthClearVy) {
    vy = capLengthClearVy(from.x, from.z, vx, vz, vy, netX, attack);
  }
  if (chargedPassPower !== null && !sealed) {
    const scaled = chargedHoriz(vx, vz);
    vx = scaled.vx;
    vz = scaled.vz;
    if (lob && !banked && !keepRink && useGame.getState().holdLobInFront) {
      const held = holdLobInFront(from.x, from.z, vx, vz, vy, netX, attack);
      vx = held.vx;
      vz = held.vz;
    }
    if (useGame.getState().capLengthClearVy) {
      vy = capLengthClearVy(from.x, from.z, vx, vz, vy, netX, attack);
    }
  }
  if (lob && !sealed && lobDist > 0) {
    let hang = timeAtSpeed(lobDist, Math.hypot(vx, vz));
    if (hang > LOB_HANG_MAX) hang = LOB_HANG_MAX;
    vy = 6 * hang;
    if (useGame.getState().capLengthClearVy) {
      vy = capLengthClearVy(from.x, from.z, vx, vz, vy, netX, attack);
    }
  }
  if (sealed) {
    vx = sealed.vx;
    vz = sealed.vz;
    vy = sealed.vy;
  }
  if (s.id !== world.userId) vy = keepShotUnderGlass(from.x, from.z, vx, vz, vy, 12);
  launchPuck(s, vx, vz, vy);
  goalieBankLive = banked;
  if (world.time - world.goalieSaveT > 1.35 || path > 12) {
    world.reboundN = 0;
    world.reboundSoft = false;
  }
  world.goalieShot = sealed ? "out" : luck === "in" ? "score" : "out";
  world.lastPassTo = null;
  world.oneTimerArmed = false;
  world.oneTimerSlap = false;
  world.oneTimerPass = false;
  world.oneTimerSaucer = false;
  world.lastShotCorner = false;
  world.lastShotCornerSide = 0;
  if (!registerShot) {
    beginPassSpeedTrack(false);
    noteGoaliePlayRelease(s);
    return;
  }
  world.lastShoot = world.time;
  world.lastShotSlap = false;
  world.lastShotBackhand = false;
  world.lastShotKind = null;
  world.lastShotOneTimer = false;
  world.lastShotRedirect = false;
  world.lastShooter = s.id;
  world.lastShotDist = path;
  beginShotSpeedTrack();
  noteGoaliePlayRelease(s);
}

/** In their end, a goalie waits out the cover hold before a pass or clear. */
function goalieMustHoldCover(s: Skater): boolean {
  // A live shootout never runs the cover clock, so the hold would block every release.
  // The save celebration is phase result. The goalie can still pass, saucer, or shoot.
  const soHold = world.shootout;
  if (s.side === "home" && soHold && (soHold.phase === "live" || soHold.phase === "result"))
    return false;
  return goalieDefendZone(s.side, world.puck.x) && world.coverT < GOALIE_HOLD;
}

function passFindLocked(directed: boolean): { skipFind: boolean; lock: boolean } {
  if (!directed) return { skipFind: false, lock: true };
  const ui = useGame.getState();
  // Pause Pass Lock ON is ignoreAutoFind off, so a teammate can be found.
  const skipFind = ui.ignoreAutoFind;
  return { skipFind, lock: ui.passLock && !skipFind };
}

function doGoalieOutlet(
  s: Skater,
  mx: number,
  my: number,
  saucer: boolean,
  fromUser = false,
): void {
  if (shootoutBlocksPuckPlay()) return;
  if (periodEndLive() && !periodEndUserPlayOk(s)) return;
  const directed = fromUser || s.id === world.userId;
  // One A release is the ice pass. A second A has no extra goalie action.
  const userIce = directed && s.kind === "goalie" && !saucer;
  if (!userIce && goalieMustHoldCover(s)) return;
  s.coverPose = 0;
  world.coverT = 0;
  const { ax, az } = aimDir(s, mx, my);
  const aimed = Math.hypot(mx, my) > (s.side === "home" ? 0.22 : 0.16);
  const { skipFind, lock } = passFindLocked(directed);
  let mate: Skater | null = null;
  // Same rim aim a skater uses. A saucer on that aim is a glass ride.
  if (saucer && directed && aimed && !skipFind && userBoardPass(s, ax, az, true, lock)) {
    mate = null;
  } else if (skipFind || (directed && !lock && aimed)) {
    freeAimToLane(s, ax, az, saucer, !skipFind);
    mate = world.lastPassTo === null ? null : (world.skaters[world.lastPassTo] ?? null);
  } else {
    mate = clearPassTarget(s, ax, az, aimed);
    if (mate) {
      tapePass(s, mate, saucer);
    } else if (saucer) {
      freeAimToLane(s, ax, az, true, !skipFind);
    } else if (userIce) {
      freeAimToLane(s, ax, az, false, !skipFind);
    } else if (s.side === "home") {
      goalieLengthPlay(s, farPlayFromStick(mx, my, saucer), false);
    } else {
      goalieLengthPlay(s, cpuFarPlay(), false);
    }
  }
  world.lastPass = world.time;
  world.lastPasser = s.id;
  world.lastPassX = s.x;
  world.lastPassZ = s.z;
  world.coverT = 0;
  s.coverPose = 0;
  if (mate) pausePassChainHold(s.id);
  else stopPassChainHold(s.id);
  noteGoaliePlayRelease(s);
}

type BoardHit = { x: number; z: number; nx: number; nz: number; dist: number };

function nearestBoards(x: number, z: number): BoardHit {
  const halfL = RINK_L / 2;
  const halfW = RINK_W / 2;
  const innerL = halfL - CORNER_R;
  const innerW = halfW - CORNER_R;
  if (Math.abs(x) <= innerL) {
    const nz = z >= 0 ? 1 : -1;
    return { x, z: nz * halfW, nx: 0, nz, dist: halfW - Math.abs(z) };
  }
  if (Math.abs(z) <= innerW) {
    const nx = x >= 0 ? 1 : -1;
    return { x: nx * halfL, z, nx, nz: 0, dist: halfL - Math.abs(x) };
  }
  const sx = x >= 0 ? 1 : -1;
  const sz = z >= 0 ? 1 : -1;
  const cx = sx * innerL;
  const cz = sz * innerW;
  const dx = x - cx;
  const dz = z - cz;
  const distC = Math.hypot(dx, dz) || 1e-6;
  const nx = dx / distC;
  const nz = dz / distC;
  return { x: cx + nx * CORNER_R, z: cz + nz * CORNER_R, nx, nz, dist: CORNER_R - distC };
}

function rayBoard(x: number, z: number, ax: number, az: number, maxDist: number): BoardHit | null {
  if (resolveRink(x, z, 0.02).hit) {
    const w = nearestBoards(x, z);
    return { x: w.x, z: w.z, nx: w.nx, nz: w.nz, dist: 0 };
  }
  const len = Math.hypot(ax, az) || 1;
  const ux = ax / len;
  const uz = az / len;
  const step = 0.28;
  for (let t = step; t <= maxDist; t += step) {
    if (!resolveRink(x + ux * t, z + uz * t, 0.02).hit) continue;
    let lo = t - step;
    let hi = t;
    for (let i = 0; i < 8; i++) {
      const mid = (lo + hi) * 0.5;
      if (resolveRink(x + ux * mid, z + uz * mid, 0.02).hit) hi = mid;
      else lo = mid;
    }
    const w = nearestBoards(x + ux * hi, z + uz * hi);
    return { x: w.x, z: w.z, nx: w.nx, nz: w.nz, dist: hi };
  }
  return null;
}

function rideDir(nx: number, nz: number, ax: number, az: number, attack: number): 1 | -1 {
  const t1x = -nz;
  const t1z = nx;
  const d1 = ax * t1x + az * t1z;
  if (Math.abs(d1) > 0.1) return d1 >= 0 ? 1 : -1;
  const up1 = t1x * attack;
  if (Math.abs(up1) > 0.2) return up1 > 0 ? 1 : -1;
  if (Math.abs(t1z) > 0.5) return (az >= 0 ? t1z : -t1z) >= 0 ? 1 : -1;
  return 1;
}

function alongWallSide(from: { x: number; z: number }, ax: number, az: number): 1 | -1 | null {
  if (Math.abs(from.z) < RINK_W / 2 - 2.8) return null;
  if (Math.abs(ax) < 0.55) return null;
  const sideZ = (from.z >= 0 ? 1 : -1) as 1 | -1;
  if (az * sideZ < -0.28) return null;
  return sideZ;
}

function intoBoard(ax: number, az: number, nx: number, nz: number): boolean {
  return ax * nx + az * nz >= 0.34;
}

function aimIsBoard(
  from: { x: number; z: number },
  ax: number,
  az: number,
  hit: BoardHit,
): boolean {
  const approach = ax * hit.nx + az * hit.nz;
  if (approach < 0.05) return false;
  const sideWall = Math.abs(hit.nz) > 0.82 && Math.abs(hit.nx) < 0.35;
  if (sideWall) {
    if (approach > 0.18) return true;
    const wallZ = Math.sign(hit.nz) * (RINK_W / 2);
    return Math.abs(from.z - wallZ) < 3.2 && approach > 0.06;
  }
  const nearEnd = RINK_L / 2 - Math.abs(from.x) < 12 || hit.dist < 10;
  const flatEnd = Math.abs(hit.nx) > 0.92;
  if (flatEnd && approach > 0.72 && Math.abs(from.z) < 3.4 && !nearEnd) return false;
  if (nearEnd && approach > 0.1) return true;
  return !flatEnd && approach > 0.22;
}

/** Same corridor bankTarget uses for a teammate. The passer can stand in it too. */
function boardReturnSkater(hit: BoardHit, ax: number, az: number, s: Skater): boolean {
  const refl = reflectBoard(ax, az, hit.nx, hit.nz);
  const rl = Math.hypot(refl.vx, refl.vz) || 1;
  const rx = refl.vx / rl;
  const rz = refl.vz / rl;
  if (rx * hit.nx + rz * hit.nz > -0.05) return false;
  const tx = s.x + s.vx * 0.24;
  const tz = s.z + s.vz * 0.24;
  const dx = tx - hit.x;
  const dz = tz - hit.z;
  const along = dx * rx + dz * rz;
  if (along < 2.2 || along > 34) return false;
  return Math.hypot(dx - rx * along, dz - rz * along) < 2.05;
}

/** User whose board pass reflects back through him. Teammates are not this. */
function selfPassTargetId(s: Skater, ax: number, az: number, hit: BoardHit): number | null {
  if (s.id !== world.userId || s.kind === "goalie") return null;
  return boardReturnSkater(hit, ax, az, s) ? s.id : null;
}

function bankTarget(hit: BoardHit, ax: number, az: number, from: Skater): Skater | null {
  const refl = reflectBoard(ax, az, hit.nx, hit.nz);
  const rl = Math.hypot(refl.vx, refl.vz) || 1;
  const rx = refl.vx / rl;
  const rz = refl.vz / rl;
  if (rx * hit.nx + rz * hit.nz > -0.05) return null;
  let best: Skater | null = null;
  let bestPerp = 2.05;
  for (const mate of teammatesOf(from)) {
    const tx = mate.x + mate.vx * 0.24;
    const tz = mate.z + mate.vz * 0.24;
    const dx = tx - hit.x;
    const dz = tz - hit.z;
    const along = dx * rx + dz * rz;
    if (along < 2.2 || along > 34) continue;
    const perp = Math.hypot(dx - rx * along, dz - rz * along);
    if (perp < bestPerp) {
      bestPerp = perp;
      best = mate;
    }
  }
  if (best) return best;
  if (from.id === world.userId && from.kind !== "goalie" && boardReturnSkater(hit, ax, az, from))
    return from;
  return null;
}

function passCrossesCage(x: number, z: number, vx: number, vz: number): boolean {
  const sp = Math.hypot(vx, vz) || 1;
  for (let i = 1; i <= 16; i++) {
    const u = (i / 16) * 8;
    const px = x + (vx / sp) * u;
    const pz = z + (vz / sp) * u;
    if (inCageVolume(px, pz, PUCK_Y, 1) || inCageVolume(px, pz, PUCK_Y, -1)) return true;
  }
  return false;
}

const BOARD_RIDE_INSET = 0.16;

/** Along-wall speed at the seat. The stored ride speed is kept. */
function writeRideVelocity(tx: number, tz: number, speed: number): void {
  const puck = world.puck;
  const m = Math.hypot(tx, tz) || 1;
  puck.vx = (tx / m) * speed;
  puck.vz = (tz / m) * speed;
}

/** Along-board unit tangent from the live outward normal. Sign follows the puck's heading. */
function rideTangent(
  nx: number,
  nz: number,
  vx: number,
  vz: number,
  dir: 1 | -1,
): { tx: number; tz: number } {
  const t1x = -nz;
  const t1z = nx;
  const along = vx * t1x + vz * t1z;
  const sp = Math.hypot(vx, vz);
  const s = sp > 1 && Math.abs(along) > sp * 0.25 ? (along >= 0 ? 1 : -1) : dir > 0 ? 1 : -1;
  return { tx: t1x * s, tz: t1z * s };
}

/**
 * Seat a ride on the glass. On a straight wall the nearest point is the seat.
 * On the corner arc the correction is radial only, so it cannot pull the puck backward.
 */
function seatOnRide(
  x: number,
  z: number,
  vx: number,
  vz: number,
  dir: 1 | -1,
): { x: number; z: number; tx: number; tz: number } {
  const w = nearestBoards(x, z);
  const tang = rideTangent(w.nx, w.nz, vx, vz, dir);
  const turning = Math.abs(w.nx) > 0.22 && Math.abs(w.nz) > 0.22;
  if (!turning) {
    return {
      x: w.x - w.nx * BOARD_RIDE_INSET,
      z: w.z - w.nz * BOARD_RIDE_INSET,
      tx: tang.tx,
      tz: tang.tz,
    };
  }
  const push = w.dist - BOARD_RIDE_INSET;
  return { x: x + w.nx * push, z: z + w.nz * push, tx: tang.tx, tz: tang.tz };
}

function placeOnWall(dir: 1 | -1, speed: number): boolean {
  const puck = world.puck;
  const seat = seatOnRide(puck.x, puck.z, puck.vx, puck.vz, dir);
  puck.x = seat.x;
  puck.z = seat.z;
  puck.y = PUCK_Y;
  puck.vy = 0;
  writeRideVelocity(seat.tx, seat.tz, speed);
  return true;
}

function launchBank(
  s: Skater,
  ax: number,
  az: number,
  hit: BoardHit,
  mate: Skater,
  saucer = false,
): void {
  const refl = reflectBoard(ax, az, hit.nx, hit.nz);
  const rl = Math.hypot(refl.vx, refl.vz) || 1;
  const rx = refl.vx / rl;
  const rz = refl.vz / rl;
  const lead = 0.22 + Math.min(0.35, Math.hypot(mate.x - hit.x, mate.z - hit.z) * 0.02);
  const dx = mate.x + mate.vx * lead - hit.x;
  const dz = mate.z + mate.vz * lead - hit.z;
  const toL = Math.hypot(dx, dz) || 1;
  let ox = rx * 0.5 + (dx / toL) * 0.5;
  let oz = rz * 0.5 + (dz / toL) * 0.5;
  const ol = Math.hypot(ox, oz) || 1;
  ox /= ol;
  oz /= ol;
  const L2 = Math.max(1.5, dx * ox + dz * oz);
  const outSpeed = Math.max(14, 11 + 0.35 * L2);
  let ovx = ox * outSpeed;
  let ovz = oz * outSpeed;
  const into = ovx * hit.nx + ovz * hit.nz;
  if (into > -0.35) {
    ovx -= hit.nx * (into + 1.1);
    ovz -= hit.nz * (into + 1.1);
  }
  const inSpeed = Math.min(27, Math.max(17.5, 15 + hit.dist * 0.35));
  const from = passOrigin(s);
  let vy = saucer ? 2.2 : 0.03;
  if (saucer) vy = bankContactVy(from.x, from.z, ax * inSpeed, az * inSpeed, vy);
  launchPass(
    s,
    ax * inSpeed,
    az * inSpeed,
    vy,
    saucer,
    saucer ? { dist: hit.dist, over: false, bank: true } : undefined,
  );
  boardBank = { hx: hit.x, hz: hit.z, vx: ovx, vz: ovz, until: world.time + 1.8, loft: saucer };
  boardPassIntent = "bank";
  dampCheckedPassRide();
  world.lastPassTo = mate.id;
  world.oneTimerUntil = world.time + 2.2;
  world.oneTimerArmed = false;
  world.oneTimerSlap = false;
  world.oneTimerPass = false;
  world.oneTimerSaucer = false;
}

/** Along-board velocity. A path through the cage is steered out to the near side. */
function rimLaunchVelocity(
  s: Skater,
  ax: number,
  az: number,
  nx: number,
  nz: number,
): { vx: number; vz: number; speed: number } {
  const from = passOrigin(s);
  // Same band as a normal pass. Tap is 55 mph, a 1.5s hold is 95 mph.
  const speed = chargedPassPower ?? passChargeMps(0, s.kind === "goalie");
  let vx = ax + nx * 0.28;
  let vz = az + nz * 0.28;
  let n = Math.hypot(vx, vz) || 1;
  vx = (vx / n) * speed;
  vz = (vz / n) * speed;
  if (passCrossesCage(from.x, from.z, vx, vz)) {
    const sideZ = Math.abs(nz) > 0.4 ? Math.sign(nz) : Math.sign(from.z || az || 1);
    vx = ax * speed;
    vz = sideZ * speed * 0.85;
    n = Math.hypot(vx, vz) || 1;
    vx = (vx / n) * speed;
    vz = (vz / n) * speed;
  }
  return { vx, vz, speed };
}

/**
 * Perpendicular gap from the release to the wall named by nx, nz.
 * A flat side or end uses that plane. A corner uses the radial gap to the glass.
 */
function boardReleasePerp(
  from: { x: number; z: number },
  nx: number,
  nz: number,
  hit: BoardHit | null,
): number {
  const n = Math.hypot(nx, nz) || 1;
  const nnx = nx / n;
  const nnz = nz / n;
  if (Math.abs(nnz) >= 0.82 && Math.abs(nnx) < 0.35) {
    const sign = nnz >= 0 ? 1 : -1;
    return Math.max(0, sign * (RINK_W / 2) - sign * from.z);
  }
  if (Math.abs(nnx) >= 0.92 && Math.abs(nnz) < 0.35) {
    const sign = nnx >= 0 ? 1 : -1;
    return Math.max(0, sign * (RINK_L / 2) - sign * from.x);
  }
  if (hit) return Math.max(0, (hit.x - from.x) * hit.nx + (hit.z - from.z) * hit.nz);
  return nearestBoards(from.x, from.z).dist;
}

function armBoardRide(
  dir: 1 | -1,
  speed: number,
  glass: boolean,
  _selfTo: number | null = null,
  releasePerp = Number.POSITIVE_INFINITY,
): void {
  // 5.2s was the rail for a fixed 19.5 m/s rim. A harder pass keeps it longer.
  const life = Math.min(7.5, 5.2 * (speed / 19.5));
  boardRide = { dir, speed, until: world.time + life, phase: "seek", glass, releasePerp };
  boardPassIntent = "rim";
  dampCheckedPassRide();
  // A rim names nobody. A clear target still counts as the passer's own shot.
  world.lastPassTo = null;
  world.oneTimerUntil = world.time + 2.2;
  world.oneTimerArmed = false;
  world.oneTimerSlap = false;
  world.oneTimerPass = false;
  world.oneTimerSaucer = false;
}

function launchBoardRim(
  s: Skater,
  ax: number,
  az: number,
  nx: number,
  nz: number,
  dir: 1 | -1,
): void {
  const flight = rimLaunchVelocity(s, ax, az, nx, nz);
  launchPass(s, flight.vx, flight.vz, 0.02);
  const from = passOrigin(s);
  const hit = rayBoard(from.x, from.z, ax, az, 80);
  armBoardRide(
    dir,
    flight.speed,
    false,
    hit ? selfPassTargetId(s, ax, az, hit) : null,
    boardReleasePerp(from, nx, nz, hit),
  );
}

/**
 * The flat carry is allowed only when every airborne sample stays against the
 * boards or glass. A ride that starts in open ice, clears the wall, or leaves
 * the rail before the ice does not qualify.
 */
function glassRideStaysOnWall(plateauT: number): boolean {
  const ride = boardRide;
  const profile = heightProfile;
  if (!ride?.glass || !profile || plateauT <= 0) return false;
  const savedT = profile.plateauT;
  const savedAge = profile.age;
  profile.plateauT = plateauT;
  const dt = 1 / 60;
  let x = world.puck.x;
  let z = world.puck.z;
  let vx = world.puck.vx;
  let vz = world.puck.vz;
  let phase: "seek" | "glide" = ride.phase;
  const life = ride.until - world.time;
  const speed = ride.speed;
  const dir = ride.dir;
  let held = false;
  const against = (px: number, pz: number, y: number): boolean => {
    const w = nearestBoards(px, pz);
    const touching = w.dist < 0.28 || resolveRink(px, pz, 0.09).hit;
    return touching && y <= wallTop(w.nx, w.nz, w.x, w.z) + 1e-3;
  };
  const yAt = (t: number): number => sampleHeightProfile(profile, t).y;
  if (against(x, z, yAt(0))) {
    let time = 0;
    for (let i = 0; i < 960 && !held; i++) {
      if (phase === "glide" && (time > life || speed < 2)) break;
      time += dt;
      const y = yAt(time);
      if (phase === "glide") {
        const w0 = nearestBoards(x, z);
        const tang = rideTangent(w0.nx, w0.nz, vx, vz, dir);
        const m = Math.hypot(tang.tx, tang.tz) || 1;
        x += (tang.tx / m) * speed * dt;
        z += (tang.tz / m) * speed * dt;
        const seat = seatOnRide(x, z, vx, vz, dir);
        x = seat.x;
        z = seat.z;
        const sm = Math.hypot(seat.tx, seat.tz) || 1;
        vx = (seat.tx / sm) * speed;
        vz = (seat.tz / sm) * speed;
      } else {
        const damp = Math.exp(-puckDrag() * dt);
        x += vx * dt;
        z += vz * dt;
        vx *= damp;
        vz *= damp;
        const w = nearestBoards(x, z);
        const under = y <= wallTop(w.nx, w.nz, w.x, w.z) + 1e-3;
        if (under && resolveRink(x, z, 0.09).hit) {
          phase = "glide";
          const seat = seatOnRide(x, z, vx, vz, dir);
          x = seat.x;
          z = seat.z;
          const sm = Math.hypot(seat.tx, seat.tz) || 1;
          vx = (seat.tx / sm) * speed;
          vz = (seat.tz / sm) * speed;
        } else if (under && w.dist < 0.28) {
          phase = "glide";
        } else if (time > life) {
          break;
        }
      }
      if (y <= PUCK_Y) {
        held = against(x, z, PUCK_Y);
        break;
      }
      if (!against(x, z, y)) break;
    }
  }
  profile.plateauT = savedT;
  profile.age = savedAge;
  return held;
}

/** Same rail as a board rim. Height is the sauce profile, tagged glassRide. */
function launchGlassRide(
  s: Skater,
  ax: number,
  az: number,
  nx: number,
  nz: number,
  dir: 1 | -1,
): void {
  const from = passOrigin(s);
  const flight = rimLaunchVelocity(s, ax, az, nx, nz);
  const hit = rayBoard(from.x, from.z, ax, az, 80);
  const wall = hit ? continuousGlassTop(hit.x, hit.z) : continuousGlassTop(from.x, from.z);
  launchPass(s, flight.vx, flight.vz, 0.02, true, {
    dist: hit ? Math.max(0.6, hit.dist) : 40,
    over: true,
    bank: false,
    wall,
  });
  if (heightProfile) heightProfile.kind = "glassRide";
  armBoardRide(
    dir,
    flight.speed,
    true,
    hit ? selfPassTargetId(s, ax, az, hit) : null,
    boardReleasePerp(from, nx, nz, hit),
  );
  if (heightProfile && boardRide?.glass) {
    const pass01 =
      chargedPassPower === null ? 0 : pass01FromMps(chargedPassPower, s.kind === "goalie");
    const plateau = plateauSeconds(pass01, chargedSauce ?? 0);
    if (glassRideStaysOnWall(plateau)) heightProfile.plateauT = plateau;
  }
}

function launchBoardCarom(s: Skater, ax: number, az: number, hit: BoardHit): void {
  const from = passOrigin(s);
  const inSpeed = Math.min(27, Math.max(17.5, 15 + hit.dist * 0.35));
  const vx = ax * inSpeed;
  const vz = az * inSpeed;
  launchPass(s, vx, vz, bankContactVy(from.x, from.z, vx, vz, 0.03));
  boardPassIntent = "carom";
  dampCheckedPassRide();
  world.lastPassTo = selfPassTargetId(s, ax, az, hit);
  world.oneTimerUntil = world.time + 2.2;
  world.oneTimerArmed = false;
  world.oneTimerSlap = false;
  world.oneTimerPass = false;
  world.oneTimerSaucer = false;
}

function launchSaucerBoard(s: Skater, ax: number, az: number, hit: BoardHit): void {
  const from = passOrigin(s);
  const travel = Math.max(1, hit.dist);
  const eta = Math.max(0.44, Math.min(0.66, travel / 24));
  const power = Math.min(28, Math.max(15.5, travel / eta));
  const vx = ax * power;
  const vz = az * power;
  launchPass(s, vx, vz, bankContactVy(from.x, from.z, vx, vz, 2.2), true, {
    dist: travel,
    over: true,
    bank: false,
    wall: continuousGlassTop(hit.x, hit.z),
  });
  boardPassIntent = "carom";
  dampCheckedPassRide();
  world.lastPassTo = selfPassTargetId(s, ax, az, hit);
  world.oneTimerUntil = world.time + 2.2;
  world.oneTimerArmed = false;
  world.oneTimerSlap = false;
  world.oneTimerPass = false;
  world.oneTimerSaucer = false;
}

/** Pure board reflection, continued to a goal mouth. Angle only: damp does not change it. */
function boardReflectsIntoNet(
  hx: number,
  hz: number,
  ax: number,
  az: number,
  nx: number,
  nz: number,
): boolean {
  const refl = reflectBoard(ax, az, nx, nz, 1);
  const sp = Math.hypot(refl.vx, refl.vz);
  if (sp < 1e-4) return false;
  const rx = refl.vx / sp;
  const rz = refl.vz / sp;
  for (const side of [1, -1] as const) {
    if (rx * side <= 0.08) continue;
    const mouth = side * GOAL_LINE_X;
    const dx = mouth - hx;
    if (dx * side <= 0.3) continue;
    const t = dx / rx;
    if (t < 0.35 || t > 46) continue;
    if (Math.abs(hz + rz * t) <= GOAL_W / 2 - 0.06) return true;
  }
  return false;
}

/** Already-reflected flight. Does not bounce again. */
function flightEntersMouth(x: number, z: number, vx: number, vz: number): boolean {
  const sp = Math.hypot(vx, vz);
  if (sp < 1.2) return false;
  for (const side of [1, -1] as const) {
    if (vx * side <= 0.2) continue;
    const mouth = side * GOAL_LINE_X;
    const dx = mouth - x;
    if (dx * side <= 0.15) continue;
    const t = dx / vx;
    if (t < 0 || t > 3.5) continue;
    if (Math.abs(z + vz * t) <= GOAL_W / 2 - 0.05) return true;
  }
  return false;
}

function userBoardPass(s: Skater, ax: number, az: number, saucer = false, lock = true): boolean {
  const steerMate = (hit: BoardHit): Skater | null => (lock ? bankTarget(hit, ax, az, s) : null);
  const from = passOrigin(s);
  const hit = rayBoard(from.x, from.z, ax, az, 46);
  if (hit && boardReflectsIntoNet(hit.x, hit.z, ax, az, hit.nx, hit.nz)) {
    if (saucer) launchSaucerBoard(s, ax, az, hit);
    else launchBoardCarom(s, ax, az, hit);
    return true;
  }
  const mate = bestPassTarget(s, ax, az, true);
  if (mate) {
    const d = Math.hypot(mate.x - from.x, mate.z - from.z);
    if (!(hit && hit.dist < d - 0.45)) return false;
  }
  const along = alongWallSide(from, ax, az);
  const atWall = !!hit && aimIsBoard(from, ax, az, hit);
  const attack = attackDir(s.side);
  const intoNear = !!hit && hit.dist < 9 && ax * hit.nx + az * hit.nz > 0.42;
  // An ice pass here is a board rim. A saucer on that same aim rides the glass.
  const rimAlong = !!along && !intoNear && !intoBoard(ax, az, 0, along);
  if (rimAlong && along) {
    if (atWall && hit && hit.dist < 14) {
      const bankMate = steerMate(hit);
      if (bankMate) {
        launchBank(s, ax, az, hit, bankMate, saucer);
        return true;
      }
    }
    const dir = rideDir(0, along, ax, az, attack);
    if (saucer) launchGlassRide(s, ax, az, 0, along, dir);
    else launchBoardRim(s, ax, az, 0, along, dir);
    return true;
  }
  if (saucer) {
    if (!hit || (!atWall && !along)) return false;
    // Straight down the rink at the far end. A saucer there is an ice pass,
    // not a glass dump, including a short Select release from the own zone.
    if (Math.abs(hit.nx) > 0.92 && hit.dist > 12) return false;
    const bankMate = steerMate(hit);
    if (bankMate && (atWall || hit.dist < 14)) {
      launchBank(s, ax, az, hit, bankMate, true);
      return true;
    }
    if (atWall && !intoBoard(ax, az, hit.nx, hit.nz)) {
      launchGlassRide(s, ax, az, hit.nx, hit.nz, rideDir(hit.nx, hit.nz, ax, az, attack));
      return true;
    }
    launchSaucerBoard(s, ax, az, hit);
    return true;
  }
  if (!atWall || !hit) return false;
  const bankMate = steerMate(hit);
  if (bankMate) {
    launchBank(s, ax, az, hit, bankMate);
    return true;
  }
  if (!intoBoard(ax, az, hit.nx, hit.nz)) {
    launchBoardRim(s, ax, az, hit.nx, hit.nz, rideDir(hit.nx, hit.nz, ax, az, attack));
    return true;
  }
  launchBoardCarom(s, ax, az, hit);
  return true;
}

/** Seat xz on the glass and keep the ride speed. Leaves y alone. */
function seatGlassRide(dir: 1 | -1, speed: number): boolean {
  const puck = world.puck;
  const seat = seatOnRide(puck.x, puck.z, puck.vx, puck.vz, dir);
  puck.x = seat.x;
  puck.z = seat.z;
  writeRideVelocity(seat.tx, seat.tz, speed);
  return true;
}

const ICE_GLIDE_EXIT_S = 5;
// A full-length run crosses center. That next corner leaves half the time.
const ICE_EXIT_AFTER_CENTER = 0.5;
// Behind the net is the short end. Half as likely as the center-line corner.
const ICE_EXIT_AFTER_NET = ICE_EXIT_AFTER_CENTER * 0.5;

function rideOnCorner(nx: number, nz: number): boolean {
  return Math.abs(nx) > 0.22 && Math.abs(nz) > 0.22;
}

function noteIceStraight(
  ride: NonNullable<typeof boardRide>,
  x0: number,
  x1: number,
  nx: number,
  nz: number,
  x: number,
): void {
  if ((x0 < 0 && x1 > 0) || (x0 > 0 && x1 < 0)) ride.crossedCenter = true;
  if (Math.abs(x) > GOAL_LINE_X && Math.abs(nx) >= Math.abs(nz)) ride.behindNet = true;
}

/** One roll when a corner is first reached. The straight that led here is then spent. */
function iceCornerExit(ride: NonNullable<typeof boardRide>): boolean {
  const glideFor = world.time - (ride.glideAt ?? world.time);
  const crossed = !!ride.crossedCenter;
  const behind = !!ride.behindNet;
  ride.crossedCenter = false;
  ride.behindNet = false;
  if (glideFor < ICE_GLIDE_EXIT_S) return false;
  if (!crossed && !behind) return false;
  const p = crossed ? ICE_EXIT_AFTER_CENTER : ICE_EXIT_AFTER_NET;
  return simRand() < p;
}

function stepBoardGlide(dt: number): void {
  const ride = boardRide;
  if (!ride) return;
  if (world.stoppage || world.puck.owner !== null) {
    boardRide = null;
    return;
  }
  const puck = world.puck;
  if (ride.glass) {
    if (world.time > ride.until || ride.speed < 2) {
      boardRide = null;
      return;
    }
    if (!heightProfile) {
      boardRide = null;
      return;
    }
    const w0 = nearestBoards(puck.x, puck.z);
    const tang = rideTangent(w0.nx, w0.nz, puck.vx, puck.vz, ride.dir);
    const m = Math.hypot(tang.tx, tang.tz) || 1;
    puck.x += (tang.tx / m) * ride.speed * dt;
    puck.z += (tang.tz / m) * ride.speed * dt;
    heightProfile.age += dt;
    const sample = sampleHeightProfile(heightProfile, heightProfile.age);
    if (sample.y <= PUCK_Y) {
      puck.y = PUCK_Y;
      puck.vy = sample.vy;
      if (sauceLandCharge >= 0) {
        const charge = sauceLandCharge;
        let rest = 0.32;
        const impact = Math.abs(puck.vy);
        if (impact < 0.9) rest *= 0.65;
        if (puck.vy < 0) puck.vy *= -rest;
        if (Math.abs(puck.vy) < 0) puck.vy = 0;
      } else {
        puck.vy = 0;
      }
      seatGlassRide(ride.dir, ride.speed);
      heightProfile = null;
      sauceLandCharge = -1;
      sauceFlatNext = false;
      boardRide = null;
      return;
    }
    puck.y = sample.y;
    puck.vy = sample.vy;
    seatGlassRide(ride.dir, ride.speed);
    return;
  }
  // Ice glide. Straights never release it. A slow puck stays on the rail.
  if (ride.glideAt == null) ride.glideAt = world.time;
  const x0 = puck.x;
  const before = nearestBoards(puck.x, puck.z);
  const tang = rideTangent(before.nx, before.nz, puck.vx, puck.vz, ride.dir);
  const m = Math.hypot(tang.tx, tang.tz) || 1;
  puck.x += (tang.tx / m) * ride.speed * dt;
  puck.z += (tang.tz / m) * ride.speed * dt;
  const after = nearestBoards(puck.x, puck.z);
  if (!rideOnCorner(before.nx, before.nz)) {
    noteIceStraight(ride, x0, puck.x, before.nx, before.nz, x0);
  }
  if (!rideOnCorner(after.nx, after.nz)) {
    ride.onCorner = false;
    placeOnWall(ride.dir, ride.speed);
    return;
  }
  if (!ride.onCorner) {
    ride.onCorner = true;
    if (iceCornerExit(ride)) {
      const leave = rideTangent(after.nx, after.nz, puck.vx, puck.vz, ride.dir);
      const lm = Math.hypot(leave.tx, leave.tz) || 1;
      const tx = leave.tx / lm;
      const tz = leave.tz / lm;
      // The straight tangent still kisses the glass. Aim inside so the exit stays off the rail.
      puck.vx = (tx * 0.72 - after.nx * 0.7) * ride.speed;
      puck.vz = (tz * 0.72 - after.nz * 0.7) * ride.speed;
      puck.vy = 0;
      puck.y = PUCK_Y;
      puck.x -= after.nx * 1.35;
      puck.z -= after.nz * 1.35;
      boardRide = null;
      return;
    }
  }
  placeOnWall(ride.dir, ride.speed);
}

function settleBoardPass(): void {
  const puck = world.puck;
  if (boardBank && world.time > boardBank.until) boardBank = null;
  // An ice glide ignores that timer. It leaves only at a corner, after 5s.
  if (
    boardRide &&
    world.time > boardRide.until &&
    (boardRide.glass || boardRide.phase !== "glide")
  ) {
    boardRide = null;
  }
  const w = nearestBoards(puck.x, puck.z);
  const pressed = w.dist < 0.28;
  if (pressed && puck.y > wallTop(w.nx, w.nz, w.x, w.z)) {
    boardBank = null;
    if (boardRide?.phase === "seek") boardRide = null;
    return;
  }
  if (flightEntersMouth(puck.x, puck.z, puck.vx, puck.vz)) {
    boardBank = null;
    if (boardRide?.phase === "seek") boardRide = null;
    return;
  }
  if (boardBank && pressed && Math.hypot(puck.x - boardBank.hx, puck.z - boardBank.hz) < 3.4) {
    const vx0 = puck.vx;
    const vz0 = puck.vz;
    puck.x = w.x - w.nx * 0.2;
    puck.z = w.z - w.nz * 0.2;
    if (!(boardBank.loft && puck.y > PUCK_Y + 0.03)) {
      puck.y = PUCK_Y;
      puck.vy = 0;
    }
    let vx = boardBank.vx;
    let vz = boardBank.vz;
    const into = vx * w.nx + vz * w.nz;
    if (into > -0.35) {
      vx -= w.nx * (into + 1.1);
      vz -= w.nz * (into + 1.1);
    }
    puck.vx = vx;
    puck.vz = vz;
    noteLooseBoardHit(vx0, vz0, vx, vz, w.nx, w.nz, vx0 * w.nx + vz0 * w.nz);
    noteExportBounce(bounceWallName(w.nx, w.nz), puck.x, puck.z);
    boardBank = null;
    boardRide = null;
    boardHitStep = true;
    return;
  }
  if (boardRide?.phase === "seek" && pressed) {
    boardRide.phase = "glide";
    noteRimTouch();
    let seated = true;
    if (!boardRide.glass) seated = placeOnWall(boardRide.dir, boardRide.speed);
    if (seated && !boardHitStep) {
      const wSeat = nearestBoards(puck.x, puck.z);
      noteExportBounce(bounceWallName(wSeat.nx, wSeat.nz), puck.x, puck.z);
    }
  }
}

function doPass(s: Skater, mx: number, my: number, saucer: boolean): void {
  if (shootoutBlocksPuckPlay()) return;
  if (periodEndLive() && !periodEndUserPlayOk(s)) return;
  if (s.kind === "goalie") {
    passMeet = null;
    doGoalieOutlet(s, mx, my, saucer, s.id === world.userId);
    return;
  }
  pausePassChainHold(s.id);
  passMeet = null;
  const { ax, az } = aimDir(s, mx, my);
  const aimed = Math.hypot(mx, my) > 0.22;
  const directed = s.id === world.userId;
  const { skipFind, lock } = passFindLocked(directed);
  if (directed && aimed && !skipFind && userBoardPass(s, ax, az, saucer, lock)) {
    world.lastPass = world.time;
    world.lastPasser = s.id;
    world.lastPassX = s.x;
    world.lastPassZ = s.z;
    noteDrillUserPass(s);
    return;
  }
  if (skipFind || (directed && !lock && aimed)) {
    freeAimToLane(s, ax, az, saucer, !skipFind);
  } else {
    const mate = bestPassTarget(s, ax, az, true);
    if (mate) {
      tapePass(s, mate, saucer);
    } else if (aimed) {
      freeAimToLane(s, ax, az, saucer);
    } else {
      const power = chargedPassPower ?? (saucer ? 17.6 : 16.4);
      launchPass(s, ax * power, az * power, saucer ? 3.4 : 0.06, saucer);
      world.lastPassTo = null;
    }
  }
  world.lastPass = world.time;
  world.lastPasser = s.id;
  world.lastPassX = s.x;
  world.lastPassZ = s.z;
  noteDrillUserPass(s);
}

function armDrillShot(): void {
  if (useGame.getState().clockMode !== "drill") return;
  setCpuDrillNoted(false);
  setDrillFromPass(false);
  setDrillPassSide(false);
  world.drillShot = true;
  setDrillPuckLive(true);
  if (!getDrillFlightStashed()) setDrillRecastAt(world.time + 1);
  setDrillFlightStashed(false);
}

function passGoesBack(s: Skater): boolean {
  const { fx, fz } = heading(s.yaw);
  const sp = Math.hypot(world.puck.vx, world.puck.vz);
  if (sp < 0.5) return false;
  return (world.puck.vx * fx + world.puck.vz * fz) / sp <= 1e-4;
}

function noteDrillUserPass(s: Skater): void {
  if (useGame.getState().clockMode !== "drill") return;
  if (s.id !== world.userId) return;
  if (world.puck.owner !== null) return;
  setDrillPassSide(false);
  setDrillFromPass(true);
  world.drillShot = true;
  setDrillPuckLive(true);
  const netX = drillAttackSide() * GOAL_LINE_X;
  const dist = Math.hypot(netX - world.puck.x, world.puck.z) || 1;
  const power = Math.hypot(world.puck.vx, world.puck.vz) || 1;
  setDrillRecastAt(world.time + Math.min(1, dist / power));
  setDrillFlightStashed(false);
  if (!passGoesBack(s)) return;
  spawnDrillGhost(world.puck, true);
  giveUserPuck();
}

function shotAim(act: Actions): { mx: number; my: number } {
  if (useGame.getState().controlProfile === "stick") return { mx: act.moveX, my: act.moveY };
  const rm = Math.hypot(act.aimX, act.aimY);
  if (rm > 0.16) return { mx: act.aimX, my: act.aimY };
  return { mx: act.moveX, my: act.moveY };
}

export function attackCompass(): "up" | "down" | "left" | "right" {
  return world.aimCompassLock === "down" ? "down" : "up";
}

export function cycleAimCompass(): void {
  world.aimCompassLock = attackCompass() === "down" ? "up" : "down";
}

function aimZSign(side: "home" | "away"): 1 | -1 {
  // Drill looks toward the +X target net, so screen-right follows the camera, not homeAttack.
  if (useGame.getState().clockMode === "drill") return world.camRz >= 0 ? 1 : -1;
  return attackDir(side) >= 0 ? 1 : -1;
}

function stickToNetAim(
  mx: number,
  my: number,
  _side: "home" | "away",
): { lat: number; hgt: number } {
  mx = Math.max(-1, Math.min(1, mx));
  my = Math.max(-1, Math.min(1, my));
  const c = attackCompass();
  let lat: number;
  let hgt: number;
  if (c === "up") {
    lat = mx;
    hgt = my;
  } else if (c === "down") {
    // Down swaps the shooter's left and right only. Stick up still aims up.
    lat = -mx;
    hgt = my;
  } else if (c === "left") {
    lat = my;
    hgt = -mx;
  } else {
    lat = -my;
    hgt = mx;
  }
  return {
    lat: Math.max(-1, Math.min(1, lat)),
    hgt: Math.max(-1, Math.min(1, hgt)),
  };
}

function mouthTopY(): number {
  return GOAL_H - CROSSBAR_R - PUCK_R - 0.02;
}

function shotHeight(hgt: number): { wantY: number; loft: number } {
  const yT = (Math.max(-1, Math.min(1, hgt)) + 1) * 0.5;
  const low = PUCK_Y + 0.02;
  const wantY = low + yT * (mouthTopY() - low);
  return { wantY, loft: yT < 0.08 ? 0 : 1 };
}

function arriveVy(wantY: number, flight: number, loft: number): number {
  if (loft < 0.04 || wantY <= PUCK_Y + 0.06) return 0;
  const dragK = puckDrag();
  let travel = Math.max(0.08, flight);
  const kneel = dragK * flight;
  if (kneel > 0.02 && kneel < 0.9) travel = -Math.log(1 - kneel) / dragK;
  const vy = (wantY - PUCK_Y + 6 * travel * travel) / Math.max(0.08, travel + 0.02);
  return Math.max(0, Math.min(8.2, vy));
}

function cornerArriveVy(wantY: number, dist: number, power: number): number {
  const dragK = puckDrag();
  const speed = Math.max(8, power);
  const flight = dist / speed;
  const kneel = dragK * flight;
  let travel = Math.max(0.05, flight);
  if (kneel > 0.02 && kneel < 0.92) travel = -Math.log(1 - Math.min(0.92, kneel)) / dragK;
  let vy = (wantY - PUCK_Y + 6 * travel * travel) / Math.max(0.05, travel);
  const start = PUCK_Y + Math.max(0, vy) * 0.02;
  vy = (wantY - start + 6 * travel * travel) / Math.max(0.05, travel);
  return Math.max(0, Math.min(14, vy));
}

const MPH = 2.23694;

function clampHorizMph(maxMph: number): void {
  const cap = maxMph / MPH;
  const sp = Math.hypot(world.puck.vx, world.puck.vz);
  if (sp <= cap) return;
  const m = cap / sp;
  world.puck.vx *= m;
  world.puck.vz *= m;
}

function behindOwnGoalLine(s: Skater): boolean {
  return s.x * defendDir(s.side) > GOAL_LINE_X;
}

function rimBoardSide(s: Skater, mx: number, my: number): 1 | -1 {
  const aim = stickToNetAim(mx, my, s.side);
  const lat = aim.lat * aimZSign(s.side);
  if (lat > 0.08) return 1;
  if (lat < -0.08) return -1;
  return s.z >= 0 ? 1 : -1;
}

function rayHitsCage(x: number, z: number, vx: number, vz: number, side: 1 | -1): boolean {
  const sp = Math.hypot(vx, vz) || 1;
  for (let i = 1; i <= 12; i++) {
    const u = (i / 12) * 2.8;
    const px = x + (vx / sp) * u;
    const pz = z + (vz / sp) * u;
    if (inCageVolume(px, pz, PUCK_Y, side)) return true;
  }
  return false;
}

function safeRimRelease(
  x: number,
  z: number,
  side: 1 | -1,
  sideZ: 1 | -1,
): { x: number; z: number } {
  const mouth = side * GOAL_LINE_X;
  const along = (x - mouth) * side;
  const hw = GOAL_W / 2;
  const depth = Math.max(0.25, cageDepthAt(Math.min(Math.abs(z), hw - 0.001), 0));
  if (Math.abs(z) >= hw + 0.2) return { x, z };
  if (along >= depth + 0.28) return { x, z };
  return { x: mouth + side * Math.max(depth + 0.18, 0.4), z: sideZ * (hw + 0.48) };
}

function launchRim(s: Skater, mx: number, my: number, power: number): void {
  const attack = (attackDir(s.side) >= 0 ? 1 : -1) as 1 | -1;
  const def = (defendDir(s.side) >= 0 ? 1 : -1) as 1 | -1;
  const sideZ = rimBoardSide(s, mx, my);
  const from = stickBlade(s);
  const rel = safeRimRelease(from.x, from.z, def, sideZ);
  const speed = Math.min(Math.max(8, power), 101 / MPH);
  let vx = attack * speed * 0.22 + def * speed * 0.06;
  let vz = sideZ * speed * 0.96;
  if (rayHitsCage(rel.x, rel.z, vx, vz, def)) {
    vx = def * speed * 0.22;
    vz = sideZ * speed * 0.98;
  }
  const n = Math.hypot(vx, vz) || 1;
  launchPuck(s, (vx / n) * speed, (vz / n) * speed, 0.02);
  world.puck.x = rel.x;
  world.puck.z = rel.z;
  world.puck.y = PUCK_Y;
  clampHorizMph(101);
  world.lastShotCorner = false;
  world.lastShotCornerSide = 0;
  rimRide = { sideZ, attack, until: world.time + 1.6 };
}

function stepRimRide(): void {
  const r = rimRide;
  if (!r) return;
  if (world.time > r.until || world.puck.owner !== null || world.stoppage || world.whistle) {
    rimRide = null;
    return;
  }
  const puck = world.puck;
  if (puck.z * r.sideZ < GOAL_W / 2 + 0.55) return;
  const def = (r.attack > 0 ? -1 : 1) as 1 | -1;
  if (rayHitsCage(puck.x, puck.z, r.attack, 0, def)) return;
  const sp = Math.hypot(puck.vx, puck.vz);
  if (sp < 1) {
    rimRide = null;
    return;
  }
  const up = r.attack * 0.96;
  const into = r.sideZ * 0.28;
  const n = Math.hypot(up, into);
  puck.vx = (up / n) * sp;
  puck.vz = (into / n) * sp;
  rimRide = null;
}

function shotAtThisNet(side: 1 | -1): boolean {
  if (world.lastPass > world.lastShoot) return false;
  if (world.time - world.lastShoot > 3.2) return false;
  const shooter = world.lastShooter !== null ? world.skaters[world.lastShooter] : null;
  if (!shooter) return false;
  return attackDir(shooter.side) === side;
}

function goalieCoversMouth(g: Skater, y: number, z: number): boolean {
  if (goalieFar(g)) return false;
  if (y >= GOAL_H - 0.03) return false;
  if (Math.abs(z) > GOAL_W / 2 - 0.02) return false;
  if (equipmentCovers(g, y, z) || equipmentHits(g, g.x, y, z)) return true;
  return Math.abs(z - g.z) <= 0.8 && y < 1.05;
}

function carrierIntoOwnMouth(s: Skater): 1 | -1 | 0 {
  if (s.kind === "goalie") return 0;
  const side = (defendDir(s.side) >= 0 ? 1 : -1) as 1 | -1;
  const mouth = side * GOAL_LINE_X;
  if (s.vx * side < 0.45) return 0;
  const along = (s.x - mouth) * side;
  if (along < -0.28 || along > 0.35) return 0;
  if (Math.abs(s.z) > GOAL_W / 2 - 0.06) return 0;
  return side;
}

/** Solid-cage test for an owned puck: posts, goal-line chord, white frame, and the twine interior. */
function carriedPuckBlocked(x: number, z: number): boolean {
  return resolveCage(x, z, PUCK_R, true).hit;
}

/**
 * The blade seat is not a shot. Hold the puck on the side it came from.
 * Do not clear ownership, score, or knock a scrimmage target.
 */
function keepCarriedPuckSolid(s: Skater, prevX: number, prevZ: number): void {
  if (s.kind === "goalie") return;
  const puck = world.puck;
  if (puck.owner !== s.id) return;
  const blocked = carriedPuckBlocked(puck.x, puck.z);
  const cut = segmentHitsCage(prevX, prevZ, puck.x, puck.z);
  if (!blocked && !cut) return;

  const near = (Math.abs(prevX - GOAL_LINE_X) <= Math.abs(prevX + GOAL_LINE_X) ? 1 : -1) as 1 | -1;
  const mouth = near * GOAL_LINE_X;
  const prevAlong = (prevX - mouth) * near;
  const fromIce = prevAlong <= 0.02;
  const hw = GOAL_W / 2;
  const skin = PUCK_R + GOAL_WHITE_R + 0.02;
  const depth = Math.max(0.12, cageDepthAt(Math.min(Math.abs(puck.z), hw - 0.001), 0));
  const skaterAlong = (s.x - mouth) * near;
  const skaterOutside = Math.abs(s.z) > hw + s.radius;

  if (skaterAlong > 0.15 && skaterOutside) {
    // Already around the frame. Keep the puck with the body instead of pinning it on the far mouth.
    puck.x = s.x;
    puck.z = s.z;
  } else if (fromIce) {
    // Ice side of the goal-line plane, sliding laterally with the blade. The crossbar stands on this plane.
    puck.x = mouth - near * skin;
    puck.z = Math.max(-(hw + skin), Math.min(hw + skin, puck.z));
  } else if (Math.abs(puck.z) <= hw) {
    puck.x = mouth + near * (depth + skin);
  }

  const cage = resolveCage(puck.x, puck.z, PUCK_R, true);
  if (cage.hit) {
    puck.x = cage.x;
    puck.z = cage.z;
  }
}

function keepOwnCageSolid(s: Skater): void {
  const side = (defendDir(s.side) >= 0 ? 1 : -1) as 1 | -1;
  if (s.x * side <= GOAL_LINE_X + 0.02) return;
  const puck = world.puck;
  const mouth = side * GOAL_LINE_X;
  const along = (puck.x - mouth) * side;
  const hw = GOAL_W / 2;
  if (Math.abs(puck.z) > hw + 0.25) return;
  const depth = Math.max(0.2, cageDepthAt(Math.min(Math.abs(puck.z), hw - 0.001), 0));
  if (along >= depth + 0.02) return;
  const sideZ = (Math.sign(s.z) || Math.sign(puck.z) || 1) as 1 | -1;
  puck.x = mouth + side * (depth + 0.2);
  puck.z = sideZ * Math.max(hw + 0.36, Math.abs(puck.z));
}

function drillIronTarget(
  _tZ: number,
  _wantY: number,
): { tZ: number; wantY: number; kind: "post" | "bar" } | null {
  return null;
}

function clearShotShape(): void {
  shotSharp = 0;
  shotReleaseZ = 0;
  shotBelowLine = false;
  shotFromLine = 99;
  meshAbsorbShot = false;
  belowLineDeflectId = -1;
  meshRestUntil = -1;
  meshRestShelf = false;
}

/** Outside the dot and below it, toward the net. 1 is the corner just above the goal line. */
function sharpGeometry(
  x: number,
  z: number,
  attack: number,
): { sharp: number; below: boolean; near: 1 | -1 } {
  const fromLine = (attack * GOAL_LINE_X - x) * attack;
  const dotDepth = GOAL_LINE_X - FACEOFF_EZ_X;
  const outside = Math.abs(z) - FACEOFF_SPOT_Z;
  const near = (Math.sign(z) || 1) as 1 | -1;
  const below = fromLine < -0.04;
  if (outside <= 0.02 || fromLine >= dotDepth) return { sharp: 0, below, near };
  const wideSpan = Math.max(0.35, RINK_W / 2 - 0.45 - FACEOFF_SPOT_Z);
  const wide = Math.min(1, outside / wideSpan);
  const depth = fromLine <= 0 ? 1 : (dotDepth - fromLine) / dotDepth;
  return { sharp: Math.min(1, depth * 0.58 + wide * 0.58), below, near };
}

function creaseCrowd(attack: number): { goalie: Skater | null; skaters: Skater[] } {
  const mouth = attack * GOAL_LINE_X;
  const cx = mouth - attack * 0.85;
  const defend: "home" | "away" = attack === world.homeAttack ? "away" : "home";
  let goalie: Skater | null = null;
  const skaters: Skater[] = [];
  for (const s of world.skaters) {
    if (Math.hypot(s.x - cx, s.z) > CREASE_R + 1.15) continue;
    if (s.kind === "goalie") {
      if (s.side === defend) goalie = s;
      continue;
    }
    skaters.push(s);
  }
  skaters.sort((a, b) => Math.hypot(a.x - cx, a.z) - Math.hypot(b.x - cx, b.z));
  return { goalie, skaters };
}

function launchBelowLineShot(s: Skater, attack: number, power: number): number {
  const from = stickBlade(s);
  const near = (Math.sign(from.z) || 1) as 1 | -1;
  const mouth = attack * GOAL_LINE_X;
  const hw = GOAL_W / 2;
  const roll = simRand();
  let tx = mouth;
  let tz = near * hw;
  let absorb = false;
  let deflect = -1;
  if (roll < 0.2) {
    absorb = true;
    const depth = Math.max(0.22, cageDepthAt(hw * 0.72, 0.15));
    if (simRand() < 0.65) {
      tx = mouth + attack * depth * 0.42;
      tz = near * (hw - 0.04);
    } else {
      tx = mouth + attack * depth * 0.82;
      tz = near * hw * 0.35;
    }
  } else if (roll < 0.7) {
    tx = mouth;
    tz = near * hw;
  } else {
    tx = mouth - attack * 1.15;
    tz = -near * (hw + 0.65);
    const span = tx - from.x;
    if (Math.abs(span) > 1e-4) {
      const t = (mouth - from.x) / span;
      const zCross = from.z + (tz - from.z) * t;
      if (Math.abs(zCross) < hw + 0.2) tz = -near * (hw + 1.15);
    }
    const chance = creaseCrowd(attack);
    const n = Math.min(3, chance.skaters.length);
    const p = n <= 0 ? (chance.goalie ? 0.05 : 0) : n === 1 ? 0.2 : n === 2 ? 0.3 : 0.4;
    const id = n > 0 ? chance.skaters[0]!.id : chance.goalie ? chance.goalie.id : -1;
    if (id >= 0 && simRand() < p) {
      const body = world.skaters[id];
      if (body) {
        deflect = id;
        tx = body.x;
        tz = body.z;
      }
    }
  }
  const dx = tx - from.x;
  const dz = tz - from.z;
  const dist = Math.hypot(dx, dz) || 1;
  const sp = Math.max(8, power);
  launchPuck(s, (dx / dist) * sp, (dz / dist) * sp, 0.05);
  shotBelowLine = true;
  shotSharp = 1;
  shotReleaseZ = from.z;
  shotFromLine = (attack * GOAL_LINE_X - from.x) * attack;
  shotAttack = attack >= 0 ? 1 : -1;
  meshAbsorbShot = absorb;
  belowLineDeflectId = deflect;
  if (roll >= 0.2 && roll < 0.7) shotIron = { kind: "post", z: near * hw, y: PUCK_Y + 0.1 };
  clampHorizMph(SKATER_SHOT_HI_MPH);
  return dist;
}

function maybeCreaseDeflect(puck: Puck): void {
  if (periodEndLive()) return;
  if (belowLineDeflectId < 0) return;
  const s = world.skaters[belowLineDeflectId];
  if (!s) {
    belowLineDeflectId = -1;
    return;
  }
  if (Math.hypot(puck.x - s.x, puck.z - s.z) > s.radius + 0.38) return;
  const mouth = shotAttack * GOAL_LINE_X;
  const cap = Math.hypot(puck.vx, puck.vy, puck.vz);
  const dx = mouth - puck.x;
  const dz = -puck.z * 0.35;
  const len = Math.hypot(dx, dz) || 1;
  const keep = cap * 0.45;
  writeRebound(puck, (dx / len) * keep, Math.min(0.1, puck.vy), (dz / len) * keep, cap);
  belowLineDeflectId = -1;
}

function holdMeshRest(): void {
  if (!meshRestShelf || world.time > meshRestUntil) return;
  const puck = world.puck;
  const hw = GOAL_W / 2;
  if (Math.abs(puck.z) > hw - 0.02) return;
  let held = false;
  for (const side of [1, -1] as const) {
    const along = (puck.x - side * GOAL_LINE_X) * side;
    if (along > 0.02 && along < 0.7) held = true;
  }
  if (!held || puck.y > meshRestY + 0.02) return;
  puck.y = meshRestY;
  if (puck.vy < 0) puck.vy = 0;
}

/**
 * Share of the old CPU aim error that remains. Tightened again from 0.28 to 0.14.
 * Independent of the six skill sliders — do not fold this into cpuMul or userMul.
 * cpuReleaseSharp scales this down on poor angles and pulls the aim inside the mouth.
 * Distance falloff stays. A miss that remains sits near the post or the bar.
 */
const CPU_SHOT_ERR = 0.14;

function cpuShotRelease(s: Skater): boolean {
  return s.side === "away" && s.id !== world.userId && s.kind !== "goalie";
}

/** 0 straight on, 1 in the corner or just below the goal line. Continuous in |z| and depth. */
function cpuReleaseSharp(x: number, z: number, attack: number): number {
  const fromLine = (attack * GOAL_LINE_X - x) * attack;
  const depth = Math.max(0.45, fromLine);
  const ang = Math.atan(Math.abs(z) / depth) / (Math.PI / 2);
  const behind = fromLine < 0.6 ? Math.min(1, (0.6 - fromLine) / 2.2) : 0;
  const look = Math.max(0, ang * 1.2 - 0.22);
  return Math.max(0, Math.min(1, Math.max(look, sharpGeometry(x, z, attack).sharp, behind)));
}

function cpuAimErr(sharp: number): number {
  const u = Math.max(0, Math.min(1, sharp));
  return CPU_SHOT_ERR * (1 - 0.7 * u);
}

/**
 * Pull a CPU goal-line target inside the mouth.
 * A sharp look that was aimed at the near post fades toward center.
 */
function cpuInsideTarget(tZ: number, sharp: number, shooterZ: number, openSign: number): number {
  const half = GOAL_W / 2;
  const u = Math.max(0, Math.min(1, sharp));
  const near = Math.sign(shooterZ) || 1;
  const prefer = openSign === 0 ? Math.sign(tZ) || -near : openSign;
  const intoNear = prefer === near && Math.abs(shooterZ) > half * 0.9;
  const side = intoNear ? prefer * (1 - u) : prefer;
  const pocket = side * half * (0.4 - 0.26 * u);
  const pull = 0.22 + 0.74 * u;
  let z = tZ + (pocket - tZ) * pull;
  const limit = half * (0.78 - 0.46 * u);
  if (z > limit) z = limit;
  else if (z < -limit) z = -limit;
  return z;
}

/**
 * Mouth spot a normal shot uses for this stick.
 * A centered stick is the middle of the net. Body yaw is not an aim.
 */
function stickNetTarget(s: Skater, mx: number, my: number): { tZ: number; wantY: number } {
  let stickX = Math.max(-1, Math.min(1, mx));
  let stickY = Math.max(-1, Math.min(1, my));
  const stickMag = Math.hypot(stickX, stickY);
  if (stickMag < 1e-6) {
    stickX = 0;
    stickY = 0;
  } else {
    const stickScale = 1 / Math.max(Math.abs(stickX / stickMag), Math.abs(stickY / stickMag));
    stickX *= stickScale;
    stickY *= stickScale;
  }
  const aim = stickToNetAim(stickX, stickY, s.side);
  const half = GOAL_W / 2;
  return {
    tZ: Math.max(-1, Math.min(1, aim.lat)) * (half - 0.16) * aimZSign(s.side),
    wantY: shotHeight(aim.hgt).wantY,
  };
}

function launchShotAtNet(
  s: Skater,
  mx: number,
  my: number,
  power: number,
  sprayAmt: number,
  bodyAim = false,
  lock?: { tZ: number; wantY: number },
): number {
  const drillAim = useGame.getState().clockMode === "drill";
  const cpuDrillErr = drillAim && getCpuDrillProbe() && cpuShotRelease(s);
  const attack = drillAim ? drillAttackSide() : attackDir(s.side);
  const netX = attack * GOAL_LINE_X;
  const zSign = aimZSign(s.side);
  let stickX = Math.max(-1, Math.min(1, mx));
  let stickY = Math.max(-1, Math.min(1, my));
  const stickMag = Math.hypot(stickX, stickY);
  if (stickMag < 1e-6) {
    stickX = 0;
    stickY = 0;
  } else {
    const stickScale = 1 / Math.max(Math.abs(stickX / stickMag), Math.abs(stickY / stickMag));
    stickX *= stickScale;
    stickY *= stickScale;
  }
  const half = GOAL_W / 2;
  let drillCorner = false;
  const g = world.skaters.find((p) => p.kind === "goalie" && p.side !== s.side);
  let tZ: number;
  let wantY: number;
  if (lock) {
    tZ = lock.tZ;
    wantY = lock.wantY;
    sprayAmt = Math.min(sprayAmt, 0.012);
  } else if (bodyAim && g) {
    tZ = Math.max(-half + 0.2, Math.min(half - 0.2, g.z));
    wantY = 0.34 + Math.min(0.16, g.coverPose * 0.12);
    sprayAmt = Math.min(sprayAmt, 0.008);
  } else {
    const aim = stickToNetAim(stickX, stickY, s.side);
    tZ = Math.max(-1, Math.min(1, aim.lat)) * (half - 0.16) * zSign;
    wantY = shotHeight(aim.hgt).wantY;
  }
  const from = stickBlade(s);
  const fromLine = GOAL_LINE_X - from.x * attack;
  const lowCorner = fromLine < 3.6 && fromLine > -0.28 && Math.abs(from.z) > 4.6;
  const geo = sharpGeometry(from.x, from.z, attack);
  world.lastShotCorner = lowCorner || geo.sharp > 0.45;
  world.lastShotCornerSide = world.lastShotCorner ? Math.sign(from.z || 1) : 0;
  shotIron = null;
  if (geo.below && !drillAim && !lock && !bodyAim && !cpuShotRelease(s)) {
    return launchBelowLineShot(s, attack, power);
  }
  const cpuClear = !!lock && cpuShotRelease(s) && lock.wantY > mouthTopY();
  const cpuWide = !!lock && cpuShotRelease(s) && Math.abs(lock.tZ) > half - 0.02;
  tZ = cpuWide ? lock.tZ : Math.max(-half + 0.12, Math.min(half - 0.12, tZ));
  wantY = Math.max(PUCK_Y, Math.min(cpuClear ? mouthTopY() + 0.55 : mouthTopY(), wantY));
  if (geo.sharp > 0.08 && !lock && !bodyAim && !drillAim) {
    const farZ = -geo.near * half;
    const nearZ = geo.near * half;
    const farR = 0.09 * (1 + 2 * geo.sharp);
    const nearR = 0.09 * (1 + 1.5 * geo.sharp);
    const barBand = 0.07 * (1 + geo.sharp);
    if (Math.abs(tZ - farZ) < farR && wantY < GOAL_H - 0.04) {
      tZ = farZ;
      shotIron = { kind: "post", z: farZ, y: wantY };
    } else if (Math.abs(tZ - nearZ) < nearR && wantY < GOAL_H - 0.04) {
      tZ = nearZ;
      shotIron = { kind: "post", z: nearZ, y: wantY };
    } else if (GOAL_H - wantY < barBand && Math.abs(tZ) < half - 0.08) {
      wantY = mouthTopY();
      shotIron = { kind: "bar", z: tZ, y: GOAL_H };
    }
    sprayAmt *= 1 - 0.92 * geo.sharp;
  }
  if (!bodyAim && !lowCorner && !lock) {
    const aim = stickToNetAim(stickX, stickY, s.side);
    const spot = drill16CornerSpot(aim.lat, aim.hgt, zSign);
    if (spot) {
      tZ = spot.tZ;
      wantY = spot.wantY;
      drillCorner = true;
    }
  }
  let ironKind: "post" | "bar" | null = null;
  if (!bodyAim && !lock && !lowCorner && !drillCorner) {
    const iron = drillIronTarget(tZ, wantY);
    if (iron) {
      tZ = iron.tZ;
      wantY = iron.wantY;
      ironKind = iron.kind;
    }
  }
  if (cpuShotRelease(s) && !drillAim) {
    const sharp = cpuReleaseSharp(from.x, from.z, attack);
    if (!lock) {
      const side = g ? -Math.sign(g.z || 1) : -geo.near;
      tZ = cpuInsideTarget(tZ, sharp, from.z, side);
    } else if (Math.abs(tZ) > half - 0.02) {
      const signZ = Math.sign(tZ) || 1;
      const past = Math.abs(tZ) - (half - 0.02);
      tZ = signZ * (half + 0.03 + Math.min(0.2, past));
    }
    if (wantY <= mouthTopY() + 0.02) {
      const midY = PUCK_Y + (mouthTopY() - PUCK_Y) * 0.5;
      // A chosen top-shelf pocket stays under the bar. Sharp angles ease it in, they do not drop it to the middle.
      const shelfKeep =
        cpuShotRelease(s) &&
        !drillAim &&
        wantY > midY + (mouthTopY() - midY) * 0.55 &&
        cpuStandingCells(s)?.top.length;
      const pull = shelfKeep ? 0.16 * sharp : 0.7 * sharp;
      wantY += (midY - wantY) * pull;
      wantY = Math.max(PUCK_Y + 0.04, Math.min(mouthTopY(), wantY));
    } else {
      wantY = Math.min(wantY, mouthTopY() + 0.12 + 0.4 * (1 - sharp));
    }
    if (Math.abs(tZ) < half - 0.16 && wantY < GOAL_H - 0.05) shotIron = null;
  }
  const dx = netX - from.x;
  const dz = tZ - from.z;
  const dist = Math.hypot(dx, dz) || 1;
  const ax = dx / dist;
  const az = dz / dist;
  if (drillAim && !cpuDrillErr) sprayAmt = 0;
  else if (geo.sharp > 0.2) sprayAmt *= 0.2;
  else sprayAmt = Math.min(1.5, sprayAmt + 0.045 * dist);
  // Same CPU factor as shootAtNet / cpuOneTimerShot. Sharp angles spray even less. User spray is left alone.
  if (cpuShotRelease(s)) {
    const sharp = cpuReleaseSharp(from.x, from.z, attack);
    sprayAmt *= cpuAimErr(sharp) * (1 - 0.55 * sharp);
  }
  const spray =
    ironKind || (drillAim && !cpuDrillErr) || shotIron ? 0 : (simRand() - 0.5) * sprayAmt;
  const flight = Math.max(0.14, dist / Math.max(8, power));
  if (drillAim) {
    setDrillRecastAt(world.time + drillArriveTime(dist, power));
    setDrillFlightStashed(true);
  }
  const loft =
    wantY > mouthTopY()
      ? 1
      : lock
        ? wantY > PUCK_Y + 0.08
          ? 1
          : 0
        : shotHeight(stickToNetAim(stickX, stickY, s.side).hgt).loft;
  let vy =
    drillCorner || ironKind === "bar"
      ? cornerArriveVy(wantY, dist, power)
      : arriveVy(wantY, flight, loft);
  // Top-shelf scrimmage looks were landing a row low. Use the corner arrival so they reach under the bar.
  if (
    cpuShotRelease(s) &&
    !drillAim &&
    !drillCorner &&
    ironKind === null &&
    wantY > PUCK_Y + (mouthTopY() - PUCK_Y) * 0.72 &&
    cpuStandingCells(s)?.top.length
  ) {
    vy = Math.max(vy, cornerArriveVy(Math.min(wantY, mouthTopY() - 0.02), dist, power));
  }
  if (!drillCorner && ironKind === null && wantY > mouthTopY()) {
    const dragK = puckDrag();
    let travel = Math.max(0.14, dist / Math.max(8, power));
    const kneel = dragK * travel;
    if (kneel > 0.02 && kneel < 0.9) travel = -Math.log(1 - kneel) / dragK;
    const need = (wantY - PUCK_Y + 6 * travel * travel) / Math.max(0.08, travel + 0.02);
    vy = Math.max(vy, Math.min(16, need));
  }
  const aimedIron = shotIron;
  launchPuck(s, ax * power - az * spray, az * power + ax * spray, vy);
  shotSharp = geo.sharp;
  shotReleaseZ = from.z;
  shotFromLine = (attack * GOAL_LINE_X - from.x) * attack;
  shotAttack = attack >= 0 ? 1 : -1;
  shotIron = aimedIron;
  if (ironKind) shotIron = { kind: ironKind, z: tZ, y: wantY };
  clampHorizMph(SKATER_SHOT_HI_MPH);
  if (world.time - world.goalieSaveT > 1.35 || dist > 12) {
    world.reboundN = 0;
    world.reboundSoft = false;
  }
  return dist;
}

function beginShotSpeedTrack(): void {
  const puck = world.puck;
  const mph = Math.hypot(puck.vx, puck.vz) * 2.23694;
  world.shotSpeedLive = true;
  world.shotSpeedMax = mph;
  const ui = useGame.getState();
  ui.setSpeed(mph);
  ui.setShotKind(world.lastShotKind);
  noteShotRelease();
}

function beginPassSpeedTrack(saucer: boolean): void {
  clearShotTrack();
  const puck = world.puck;
  const mph = Math.hypot(puck.vx, puck.vz) * 2.23694;
  world.shotSpeedLive = true;
  world.shotSpeedMax = mph;
  const ui = useGame.getState();
  ui.setSpeed(mph);
  ui.setShotKind(saucer ? "saucer" : "pass");
}

function tickShotSpeed(): void {
  if (!world.shotSpeedLive) return;
  const puck = world.puck;
  if (puck.owner !== null || world.stoppage) {
    world.shotSpeedLive = false;
    return;
  }
  const mph = Math.hypot(puck.vx, puck.vz) * 2.23694;
  if (mph > world.shotSpeedMax) {
    world.shotSpeedMax = mph;
    useGame.getState().setSpeed(mph);
  }
  if (mph < 1.8) world.shotSpeedLive = false;
}

function oneTimerReceiver(): Skater | null {
  if (world.time - world.lastPass > 2.2) return null;
  const passer = world.lastPasser !== null ? world.skaters[world.lastPasser] : null;
  if (!passer || passer.side !== "home") return null;
  // The user already has his own board pass on his stick. That is the shot.
  if (selfBoardShooter(passer) && world.puck.owner === passer.id) return passer;
  if (world.lastPassTo !== null) {
    const t = world.skaters[world.lastPassTo];
    if (
      t &&
      t.side === "home" &&
      t.kind !== "goalie" &&
      (t.id !== passer.id || selfBoardShooter(t))
    )
      return t;
  }
  if (world.oneTimerArmed && world.lastPassTo === null) {
    const id = oneTimerMeetId();
    const meet = id >= 0 ? world.skaters[id] : undefined;
    if (meet && meet.side === "home" && meet.kind !== "goalie" && meet.id !== passer.id)
      return meet;
  }
  let best: Skater | null = null;
  let bestD = 99;
  for (const s of world.skaters) {
    if (s.side !== "home" || s.kind === "goalie" || s.id === passer.id) continue;
    const d = Math.hypot(s.x - world.puck.x, s.z - world.puck.z);
    if (d < bestD) {
      bestD = d;
      best = s;
    }
  }
  return best;
}

/**
 * A tape one-timer ends at 2.2s. A board pass can still be live after that,
 * until the board cap or a boards hit that is not itself the pass.
 * A self rim uses 3.6s. Bank and carom, including a self bank or carom, stay at 3s.
 */
function boardOneTimerHeld(): boolean {
  return boardPassLoose();
}

/** Failed board one-timers drop the shoot latch after this long, even on the glass. */
const BOARD_ONE_TIMER_CAP = 3;
/** Self rim only. The user passed it and is the shooter. */
const BOARD_SELF_RIM_ONE_TIMER_CAP = 3.6;

/**
 * The user passed this bank, carom, or rim and is the shooter.
 * A bank aimed at a teammate is not this. A rim or carom names nobody, so the
 * passer is the self target. Tape passes never set boardPassIntent.
 */
function selfBoardShooter(s: Skater): boolean {
  if (s.id !== world.userId || s.side !== "home" || s.kind === "goalie") return false;
  if (boardPassIntent !== "rim" && boardPassIntent !== "bank" && boardPassIntent !== "carom")
    return false;
  const passer = world.lastPasser !== null ? world.skaters[world.lastPasser] : undefined;
  if (!passer || passer.id !== s.id) return false;
  if (boardPassIntent === "bank") return world.lastPassTo === s.id;
  return world.lastPassTo === null || world.lastPassTo === s.id;
}

function selfRimOneTimer(): boolean {
  const passer = world.lastPasser !== null ? world.skaters[world.lastPasser] : undefined;
  return !!passer && boardPassIntent === "rim" && selfBoardShooter(passer);
}

/**
 * The board pass has reached the glass. Until then the outgoing pass stays a
 * teammate one-timer. A rim still seeking the wall, a bank that has not
 * redirected, or a carom still in open ice is not ready.
 */
function selfBoardShotReady(s: Skater): boolean {
  if (!selfBoardShooter(s)) return false;
  if (boardPassIntent === "rim" && boardRide?.phase === "seek") return false;
  if (boardPassIntent === "bank" && boardBank) return false;
  if (
    boardPassIntent === "carom" &&
    passBoardHits <= 0 &&
    nearestBoards(world.puck.x, world.puck.z).dist > 1.6
  )
    return false;
  return true;
}

function boardOneTimerAge(): number {
  const start = oneTimerArmedAt >= 0 ? Math.max(world.lastPass, oneTimerArmedAt) : world.lastPass;
  return world.time - start;
}

function boardOneTimerExpired(): boolean {
  if (!world.oneTimerArmed) return false;
  const cap = selfRimOneTimer() ? BOARD_SELF_RIM_ONE_TIMER_CAP : BOARD_ONE_TIMER_CAP;
  return boardOneTimerAge() > cap;
}

/** Drop the armed one-timer. clearUntil also kills the pass window so a later shot is not one. */
function cancelArmedOneTimer(clearUntil: boolean): void {
  world.oneTimerArmed = false;
  world.oneTimerSlap = false;
  world.oneTimerPass = false;
  world.oneTimerSaucer = false;
  oneTimerArmedAt = -1;
  oneTimerShotLatched = true;
  oneTimerRearmOpen = true;
  bankOtFirst = -1;
  if (clearUntil) world.oneTimerUntil = -10;
}

/** The puck from this pass is still loose, so a new X press may arm again. */
function oneTimerRearmLive(): boolean {
  if (!oneTimerRearmOpen || world.oneTimerArmed) return false;
  if (world.puck.owner !== null) return false;
  if (world.lastShoot >= world.lastPass) return false;
  if (world.goalieSaveT >= world.lastPass || world.lastHitTime >= world.lastPass) return false;
  const passer = world.lastPasser !== null ? world.skaters[world.lastPasser] : null;
  return !!passer && passer.side === "home";
}

function expireArmedOneTimer(): void {
  if (!boardOneTimerExpired()) return;
  cancelArmedOneTimer(true);
}

/**
 * A new press arms the one-timer. Holding X does not refresh the 3s clock,
 * and it does not re-arm after a boards miss until the button comes up.
 * A rising edge still arms on that same frame.
 */
function armUserOneTimer(): void {
  if (oneTimerShotLatched) return;
  const rearm = oneTimerRearmOpen && !world.oneTimerArmed;
  const first = !world.oneTimerArmed || oneTimerArmedAt < 0;
  world.oneTimerArmed = true;
  world.oneTimerPass = false;
  world.oneTimerSaucer = false;
  if (first) {
    oneTimerArmedAt = world.time;
    if (passBoardHitsFor !== world.lastPass) {
      passBoardHitsFor = world.lastPass;
      passBoardHits = 0;
    }
    boardHitsAtArm = passBoardHits;
    boardHitsAtArmPass = world.lastPass;
    rideLiveAtArm = !!(boardRide || boardBank) || ridingWall(boardVelocity(world.puck));
  }
  if (rearm) {
    world.oneTimerUntil = world.time + 2.2;
    oneTimerRearmOpen = false;
  }
}

/**
 * After the boards step. A rim that is still riding, a bank or carom that
 * is still that pass, or a fast puck that stays on the wall keeps the latch.
 * A bounce that ends the ride, or a tape pass that only hit the glass, does not.
 */
function boardOneTimerStillLive(): boolean {
  if (boardRide || boardBank) return true;
  if (!boardPassLoose()) return false;
  if (ridingWall(boardVelocity(world.puck))) return true;
  return boardPassIntent === "bank" || boardPassIntent === "carom";
}

function boardRideHeldFromArm(): boolean {
  if (boardRide || boardBank) return true;
  if (!boardPassLoose()) return false;
  return ridingWall(boardVelocity(world.puck));
}

function cancelOneTimerIfBoardMissed(): void {
  if (boardHitStep) {
    if (passBoardHitsFor !== world.lastPass) {
      passBoardHitsFor = world.lastPass;
      passBoardHits = 0;
    }
    passBoardHits++;
  }
  if (!boardHitStep || !world.oneTimerArmed) return;
  const tracked = boardHitsAtArmPass === world.lastPass;
  if (tracked) {
    const sinceArm = passBoardHits - boardHitsAtArm;
    if (rideLiveAtArm && boardRideHeldFromArm()) return;
    if (boardHitsAtArm === 0 && sinceArm === 1 && boardOneTimerStillLive()) return;
    cancelArmedOneTimer(true);
    return;
  }
  if (boardOneTimerStillLive()) return;
  cancelArmedOneTimer(true);
}

function userPassInFlight(): boolean {
  if (world.lastShoot > world.lastPass) return false;
  if (world.time - world.lastPass > 2.2 && !boardOneTimerHeld()) return false;
  const passer = world.lastPasser !== null ? world.skaters[world.lastPasser] : null;
  if (!passer || passer.side !== "home") return false;
  if (world.puck.owner === null) return true;
  const holder = world.skaters[world.puck.owner];
  if (!holder || holder.side !== "home" || holder.kind === "goalie") return false;
  return world.lastPassTo === holder.id || world.oneTimerArmed;
}

function tryFireArmedOneTimer(): void {
  if (periodEndLive()) return;
  if (shootoutWinnerDecided()) return;
  expireArmedOneTimer();
  if (!world.oneTimerArmed) return;
  if (world.time - world.lastShoot < 0.08) return;
  const t = oneTimerReceiver();
  if (!t) {
    const sinceArm =
      oneTimerArmedAt >= 0 ? world.time - oneTimerArmedAt : world.time - world.lastPass;
    // A press after the tape clock is a new attempt. Do not drop it on the same frame.
    if (world.time - world.lastPass > 2.2 && sinceArm > 2.2 && !boardOneTimerHeld()) {
      world.oneTimerArmed = false;
      world.oneTimerSlap = false;
      world.oneTimerPass = false;
      world.oneTimerSaucer = false;
    }
    return;
  }
  if (world.puck.owner !== null && world.puck.owner !== t.id) {
    const holder = world.skaters[world.puck.owner];
    // A body catch while the arm is up is still this one-timer. Away and goalie
    // touches drop the latch.
    if (holder && homeArrivalEligible(holder)) {
      fireOneTimer(holder);
      return;
    }
    world.oneTimerArmed = false;
    world.oneTimerSlap = false;
    world.oneTimerPass = false;
    world.oneTimerSaucer = false;
    return;
  }
  if (world.puck.owner === t.id) {
    if (world.oneTimerPass) {
      world.oneTimerArmed = false;
      world.oneTimerSlap = false;
      world.oneTimerPass = false;
      world.oneTimerSaucer = false;
      return;
    }
    fireOneTimer(t);
  }
}

/** Own half of center, attacking neutral zone, or offensive zone. */
function oneTimerZone(s: Skater): "own" | "nz" | "oz" {
  const along = s.x * attackDir(s.side);
  if (along <= 0) return "own";
  if (along < BLUE_X) return "nz";
  return "oz";
}

function noteOneTimerZone(s: Skater): "own" | "nz" | "oz" {
  otZone = oneTimerZone(s);
  return otZone;
}

function passLinesCrossed(fromX: number, toX: number): number {
  const lo = Math.min(fromX, toX);
  const hi = Math.max(fromX, toX);
  let n = 0;
  for (const x of [-GOAL_LINE_X, -BLUE_X, 0, BLUE_X, GOAL_LINE_X]) {
    if (x > lo && x < hi) n++;
  }
  return n;
}

function rememberOneTimerLines(id: number, lines: number): void {
  otLinesPass = world.lastPass;
  otLinesShooter = id;
  otLines = lines;
}

function oneTimerLinesAtSave(): number {
  if (world.lastShooter === otLinesShooter && otLinesPass === world.lastPass) return otLines;
  const shooter = world.lastShooter !== null ? world.skaters[world.lastShooter] : undefined;
  return passLinesCrossed(world.lastPassX, shooter ? shooter.x : world.lastPassX);
}

function kickOneTimerZ(dz: number): void {
  const puck = world.puck;
  const along = Math.sign(puck.vx || 1) * GOAL_LINE_X - puck.x;
  if (Math.abs(along) < 0.35 || Math.abs(puck.vx) < 0.3) return;
  let dvz = (dz * puck.vx) / along;
  const cap = Math.hypot(puck.vx, puck.vz) * 0.62;
  if (dvz > cap) dvz = cap;
  else if (dvz < -cap) dvz = -cap;
  puck.vz += dvz;
}

function pushOneTimerMiss(lines: number, err = 1): void {
  if (lines < 1 || useGame.getState().clockMode === "drill") return;
  const puck = world.puck;
  const along = Math.sign(puck.vx || 1) * GOAL_LINE_X - puck.x;
  if (Math.abs(puck.vx) < 0.3 || Math.abs(along) < 0.35) return;
  const zAt = puck.z + (puck.vz / puck.vx) * along;
  if (lines >= 2) {
    const side = Math.abs(zAt) > 0.15 ? Math.sign(zAt) : simRand() < 0.5 ? -1 : 1;
    const want =
      simRand() < 0.9 ? side * (1.55 + simRand() * 1.7) : zAt + side * (0.4 + simRand() * 0.35);
    kickOneTimerZ((want - zAt) * err);
    if (simRand() < 0.6 * err) puck.vy += (3.6 + simRand() * 4.2) * err;
    return;
  }
  if (Math.abs(zAt) < 0.42)
    kickOneTimerZ((simRand() < 0.5 ? -1 : 1) * (0.04 + simRand() * 0.1) * err);
  else kickOneTimerZ(Math.sign(zAt) * (0.08 + simRand() * 0.62) * err);
}

function fireOneTimer(t: Skater): void {
  if (periodEndLive()) return;
  if (shootoutWinnerDecided()) {
    world.oneTimerArmed = false;
    world.oneTimerSlap = false;
    world.oneTimerPass = false;
    world.oneTimerSaucer = false;
    return;
  }
  if (t.kind === "goalie") return;
  if (world.time - world.lastShoot < 0.05) return;
  const spd = Math.hypot(t.vx, t.vz);
  const attack = attackDir(t.side);
  const netX = attack * GOAL_LINE_X;
  const px = world.lastPassX;
  const pz = world.lastPassZ;
  const lines = passLinesCrossed(px, t.x);
  const angS = Math.atan2(-t.z, netX - t.x);
  const angP = Math.atan2(-pz, netX - px);
  let dAng = angS - angP;
  while (dAng > Math.PI) dAng -= Math.PI * 2;
  while (dAng < -Math.PI) dAng += Math.PI * 2;
  const danger = Math.min(1, Math.abs(dAng) / 0.85);
  const slap = world.oneTimerSlap;
  const holdT = slap ? Math.max(1, world.shotWindupT) : 0.2;
  const { power } = shotFromHold(holdT, spd);
  if (behindOwnGoalLine(t)) {
    launchRim(t, world.oneTimerMx, world.oneTimerMy, power);
    world.oneTimerArmed = false;
    world.oneTimerSlap = false;
    world.oneTimerPass = false;
    world.oneTimerSaucer = false;
    world.lastShoot = world.time;
    world.lastShotSlap = slap;
    world.lastShotBackhand = false;
    world.lastShotKind = slap ? "slap" : "wrist";
    world.lastShotOneTimer = true;
    noteOneTimerZone(t);
    world.lastShotRedirect = false;
    world.lastShooter = t.id;
    world.lastShotDist = 6;
    rememberOneTimerLines(t.id, lines);
    world.lastOneTimerDanger = lines >= 1 ? 0 : danger;
    t.follow = shotFollowTime(slap ? "slap" : "wrist");
    t.windup = 0;
    if (t.side === "home") world.userId = t.id;
    beginShotSpeedTrack();
    return;
  }
  world.lastOneTimerDanger = lines >= 1 ? 0 : danger;
  // Same mouth spot as a wrist or slap. Centered stick is the middle of the net.
  // launchShotAtNet sends stickBlade at that spot. Yaw is not the shot direction.
  const zone = noteOneTimerZone(t);
  const spray = zone === "own" || zone === "nz" ? (slap ? 0.016 : 0.01) : slap ? 0.018 : 0.016;
  const dist = launchShotAtNet(
    t,
    world.oneTimerMx,
    world.oneTimerMy,
    power,
    spray,
    false,
    stickNetTarget(t, world.oneTimerMx, world.oneTimerMy),
  );
  // Stick lock is the mouth spot. The lines>=2 kick retargets z outside the
  // posts and adds 3.6–7.8 m/s on top of the crossbar loft, which clears the
  // end glass. CPU misses stay in cpuFinishOnNet.
  rememberOneTimerLines(t.id, lines);
  world.oneTimerArmed = false;
  world.oneTimerSlap = false;
  world.oneTimerPass = false;
  world.oneTimerSaucer = false;
  world.lastShoot = world.time;
  world.lastShotSlap = slap;
  world.lastShotBackhand = false;
  world.lastShotKind = slap ? "slap" : "wrist";
  world.lastShotOneTimer = true;
  world.lastShotRedirect = false;
  world.lastShooter = t.id;
  world.lastShotDist = dist;
  t.follow = shotFollowTime(slap ? "slap" : "wrist");
  t.windup = 0;
  faceShotRelease(t);
  if (t.side === "home") world.userId = t.id;
  beginShotSpeedTrack();
}

/**
 * Real seconds of an X hold to a full slap.
 * shotFromHold still treats 1 as full power; real time is divided by this.
 * A backhand does not become a slap. It releases when the hold reaches this.
 */
const SHOT_FULL_HOLD = 1.5;
/** A skater hold shorter than this is a snap. The slap still starts at half of SHOT_FULL_HOLD. */
const SNAP_HOLD_S = 0.1;
const SKATER_CHARGE_NOTCHES = [SNAP_HOLD_S / SHOT_FULL_HOLD, 0.5] as const;
const ONE_TIMER_NOTCH = [0.28 / SHOT_FULL_HOLD] as const;

function chargeHold(holdT: number | undefined, slap: boolean): number {
  if (holdT !== undefined) return holdT / SHOT_FULL_HOLD;
  return slap ? 1.05 : 0.1;
}

function shotFromHold(holdT: number, spd: number): { power: number; slap: boolean } {
  const t = Math.max(0, holdT);
  let mph: number;
  let slap = false;
  if (t < 0.28) mph = SKATER_SHOT_LO_MPH + t * 14;
  else if (t < 0.5) mph = 80 + ((t - 0.28) / 0.22) * 6;
  else if (t < 1) {
    slap = true;
    mph = 90 + ((t - 0.5) / 0.5) * 14;
  } else {
    slap = true;
    mph = SKATER_SHOT_HI_MPH;
  }
  if (!slap) mph = Math.max(SKATER_SHOT_LO_MPH, mph);
  mph = Math.min(
    SKATER_SHOT_HI_MPH,
    mph + Math.min(SHOT_SPEED_ADD_CAP_MPH, spd * SHOT_SPEED_ADD_PER_MPS),
  );
  if (!slap) mph = Math.max(SKATER_SHOT_LO_MPH, mph);
  return { power: mph / MPH, slap };
}

function puckOnBackhand(s: Skater): boolean {
  const ry = s.yaw + Math.PI;
  const dx = world.puck.x - s.x;
  const dz = world.puck.z - s.z;
  return dx * Math.cos(ry) - dz * Math.sin(ry) > 0;
}

/** Max angle between the release aim and the aim sampled at windup start. */
const WINDUP_AIM_CONE = (80 * Math.PI) / 180;

let windupLockedBackhand: boolean | null = null;
let windupCommitAim: { ax: number; az: number } | null = null;
let windupCommitHot = false;

function clearWindupCommit(): void {
  windupLockedBackhand = null;
  windupCommitAim = null;
}

/**
 * Sample kind and aim once, on the frame windup crosses 0.04 while this skater
 * has the puck. Later frames of that windup keep the sample.
 */
function trackWindupCommit(s: Skater, mx: number, my: number): void {
  if (s.id !== world.userId || s.kind === "goalie") return;
  if (world.windupCancel || world.puck.owner !== s.id) {
    clearWindupCommit();
    windupCommitHot = s.windup > 0.04;
    return;
  }
  const hot = s.windup > 0.04;
  if (hot && !windupCommitHot) {
    windupLockedBackhand = puckOnBackhand(s);
    windupCommitAim = aimDir(s, mx, my);
  }
  windupCommitHot = hot;
}

/** Locked side while that windup is active. Otherwise the live puck side. */
function windupBackhand(s: Skater): boolean {
  if (
    s.id === world.userId &&
    windupLockedBackhand !== null &&
    s.windup > 0.04 &&
    !world.windupCancel
  ) {
    return windupLockedBackhand;
  }
  return puckOnBackhand(s);
}

function clampAimToCone(
  commit: { ax: number; az: number },
  live: { ax: number; az: number },
  maxAng: number,
): { ax: number; az: number } {
  const dot = Math.max(-1, Math.min(1, commit.ax * live.ax + commit.az * live.az));
  const ang = Math.acos(dot);
  if (ang <= maxAng + 1e-4) return live;
  let px = -commit.az;
  let pz = commit.ax;
  if (live.ax * px + live.az * pz < 0) {
    px = -px;
    pz = -pz;
  }
  const ax = commit.ax * Math.cos(maxAng) + px * Math.sin(maxAng);
  const az = commit.az * Math.cos(maxAng) + pz * Math.sin(maxAng);
  const m = Math.hypot(ax, az) || 1;
  return { ax: ax / m, az: az / m };
}

function stickFromWorld(ax: number, az: number): { mx: number; my: number } {
  return {
    mx: ax * world.camRx + az * world.camRz,
    my: ax * world.camFx + az * world.camFz,
  };
}

/** Live stick aim, pulled back onto the windup cone when it has left it. */
function releaseAim(s: Skater, mx: number, my: number): { mx: number; my: number } {
  if (s.id !== world.userId || !windupCommitAim || s.windup <= 0.04 || world.windupCancel) {
    return { mx, my };
  }
  const live = aimDir(s, mx, my);
  const clamped = clampAimToCone(windupCommitAim, live, WINDUP_AIM_CONE);
  if (clamped.ax * live.ax + clamped.az * live.az > 0.9995) return { mx, my };
  const stick = stickFromWorld(clamped.ax, clamped.az);
  const mag = Math.hypot(stick.mx, stick.my);
  if (mag > 1) return { mx: stick.mx / mag, my: stick.my / mag };
  return stick;
}

function finishUserShot(s: Skater): void {
  if (s.id !== world.userId) return;
  clearWindupCommit();
  windupCommitHot = false;
}

function noteBackhandWindup(s: Skater): void {
  if (s.id !== world.userId || s.kind === "goalie") return;
  if (s.follow > 0.02) return;
  if (world.windupCancel) {
    if (world.puck.owner === s.id) world.lastShotBackhand = false;
    return;
  }
  if (s.windup <= 0.04 || s.windup > 0.5) return;
  if (world.puck.owner !== s.id) return;
  world.lastShotBackhand = windupBackhand(s);
}

type ShotRelease = { kind: ShotKind; mph: number };

function shotReach(s: Skater): number {
  const from = stickBlade(s);
  const netX = attackDir(s.side) * GOAL_LINE_X;
  return Math.hypot(netX - from.x, from.z);
}

function wristMph(roll: number, spd: number): number {
  const t = Math.max(0, Math.min(1, roll));
  const mph =
    SKATER_SHOT_LO_MPH + t * 13 + Math.min(SHOT_SPEED_ADD_CAP_MPH, spd * SHOT_SPEED_ADD_PER_MPS);
  return Math.max(SKATER_SHOT_LO_MPH, Math.min(86, mph));
}

function snapMph(spd: number): number {
  return Math.max(84, Math.min(89, 87 + Math.min(1.2, spd * 0.05)));
}

function slapMph(down: number, spd: number): number {
  const t = 0.5 + Math.max(0, Math.min(1, down)) * 0.55;
  return shotFromHold(t >= 1 ? 1.05 : t, spd).power * MPH;
}

function backhandMph(spd: number): number {
  return Math.max(BACKHAND_LO_MPH, Math.min(BACKHAND_HI_MPH, 63 + Math.min(4, spd * 0.2)));
}

function backhandSpray(s: Skater): number {
  const dist = shotReach(s);
  if (dist <= 9) return 0.003;
  return 0.012 + 0.05 * (dist - 9);
}

function resolveShot(
  s: Skater,
  slap: boolean,
  holdT: number | undefined,
  release: ShotRelease | undefined,
): { kind: ShotKind; power: number; backhandBand: boolean } {
  const spd = Math.hypot(s.vx, s.vz);
  if (release) {
    return {
      kind: release.kind,
      power: release.mph / MPH,
      backhandBand: release.kind === "backhand",
    };
  }
  const held = chargeHold(holdT, slap);
  const built = shotFromHold(held, spd);
  const onBack = windupBackhand(s) && s.kind !== "goalie";
  if (onBack) {
    return { kind: "backhand", power: backhandMph(spd) / MPH, backhandBand: true };
  }
  if (built.slap) return { kind: "slap", power: built.power, backhandBand: false };
  if (holdT !== undefined && holdT < SNAP_HOLD_S) {
    return { kind: "snap", power: built.power, backhandBand: false };
  }
  return { kind: "wrist", power: built.power, backhandBand: false };
}

function shotSpray(kind: ShotKind, s: Skater, oneTimer: boolean, backhandBand: boolean): number {
  if (kind === "slap") return 0.016;
  if (kind === "snap") return 0.014;
  if (kind === "backhand" && backhandBand) return backhandSpray(s);
  // 0.012 is the offensive-zone one-timer. Own half and neutral zone match a normal wrist.
  if (oneTimer && oneTimerZone(s) === "oz") return 0.012;
  return 0.01;
}

/** Goalie clear, linear from a tap to a full hold. Skater shots stay on shotFromHold. */
function goalieShotChargeMps(holdS: number): number {
  const t = Math.min(1, Math.max(0, holdS / SHOT_FULL_HOLD));
  return (GOALIE_SHOT_LO_MPH + (GOALIE_SHOT_HI_MPH - GOALIE_SHOT_LO_MPH) * t) / MPH;
}

/** Seconds the shot follow-through pose stays up. Slap longest, snap shortest. */
export function shotFollowTime(kind: ShotKind | null, slap = false): number {
  if (slap || kind === "slap") return 0.75;
  if (kind === "snap") return 0.25;
  if (kind === "backhand") return 0.46;
  return 0.5;
}

function doShot(
  s: Skater,
  mx: number,
  my: number,
  slap: boolean,
  holdT?: number,
  release?: ShotRelease,
): void {
  if (shootoutBlocksPuckPlay()) return;
  if (periodEndLive() && !periodEndUserPlayOk(s)) return;
  setDrillFlightStashed(false);
  if (useGame.getState().clockMode === "drill" && world.drillWon) {
    if (!drillUserEncore(s)) return;
    const held = chargeHold(holdT, slap);
    const { power } = shotFromHold(held, Math.hypot(s.vx, s.vz));
    const backhand = windupBackhand(s);
    const shelf = drillTopShelfPin();
    launchShotAtNet(s, 0, 1, Math.max(power, 28), 0, false, { tZ: 0, wantY: shelf.y });
    world.lastShoot = world.time;
    world.lastShotSlap = false;
    world.lastShotBackhand = backhand;
    world.lastShotKind = backhand ? "backhand" : "wrist";
    world.lastShotOneTimer = false;
    world.lastShotRedirect = false;
    world.lastShooter = s.id;
    world.oneTimerArmed = false;
    world.oneTimerSlap = false;
    world.oneTimerPass = false;
    world.oneTimerSaucer = false;
    world.shotWindupT = 0;
    setDrillEncoreLive(true);
    setDrillEncoreAt(world.time);
    setDrillEncoreShots(1);
    s.windup = 0;
    s.follow = shotFollowTime(backhand ? "backhand" : "wrist");
    faceShotRelease(s);
    beginShotSpeedTrack();
    finishUserShot(s);
    return;
  }
  if (s.kind === "goalie") {
    if (goalieMustHoldCover(s)) return;
    const prevCharge = chargedPassPower;
    chargedPassPower = goalieShotChargeMps(holdT ?? 0);
    try {
      goalieLengthPlay(s, farPlayFromStick(mx, my, slap));
    } finally {
      chargedPassPower = prevCharge;
    }
    world.shotWindupT = 0;
    if (useGame.getState().clockMode === "drill") armDrillShot();
    s.windup = 0;
    s.follow = 0.2;
    return;
  }
  const resolved = resolveShot(s, slap, holdT, release);
  const kind = resolved.kind;
  const power = resolved.power;
  const isSlap = kind === "slap";
  const backhand = kind === "backhand";
  const shot = releaseAim(s, mx, my);
  if (behindOwnGoalLine(s)) {
    launchRim(s, shot.mx, shot.my, power);
    world.lastShoot = world.time;
    world.lastShotSlap = isSlap;
    world.lastShotBackhand = backhand;
    world.lastShotKind = kind;
    world.lastShotOneTimer = false;
    world.lastShotRedirect = false;
    world.lastShooter = s.id;
    world.lastShotDist = 6;
    world.oneTimerArmed = false;
    world.oneTimerSlap = false;
    world.oneTimerPass = false;
    world.oneTimerSaucer = false;
    world.shotWindupT = 0;
    if (useGame.getState().clockMode === "drill") armDrillShot();
    s.windup = 0;
    s.follow = shotFollowTime(kind);
    beginShotSpeedTrack();
    finishUserShot(s);
    return;
  }
  const oneTimer = world.lastPassTo === s.id && world.time <= world.oneTimerUntil;
  if (oneTimer) noteOneTimerZone(s);
  let sprayAmt = shotSpray(kind, s, oneTimer, resolved.backhandBand);
  if (useGame.getState().clockMode === "drill") sprayAmt = 0;
  // A possessed one-timer uses the stick spot, not aimDir's facing fallback.
  const dist = oneTimer
    ? launchShotAtNet(s, mx, my, power, sprayAmt, false, stickNetTarget(s, mx, my))
    : launchShotAtNet(s, shot.mx, shot.my, power, sprayAmt);
  world.lastShoot = world.time;
  world.lastShotSlap = isSlap;
  world.lastShotBackhand = backhand;
  world.lastShotKind = kind;
  world.lastShotOneTimer = oneTimer;
  world.lastShotRedirect = false;
  world.lastShooter = s.id;
  world.lastShotDist = dist;
  world.oneTimerArmed = false;
  world.oneTimerSlap = false;
  world.oneTimerPass = false;
  world.oneTimerSaucer = false;
  world.shotWindupT = 0;
  if (useGame.getState().clockMode === "drill") armDrillShot();
  s.windup = 0;
  s.follow = shotFollowTime(kind);
  faceShotRelease(s);
  beginShotSpeedTrack();
  finishUserShot(s);
}

/** Standing cells on the net this shooter is attacking. Top row is listed separately. */
function cpuStandingCells(s: Skater): {
  top: { z: number; y: number }[];
  rest: { z: number; y: number }[];
  colW: number;
  rowH: number;
} | null {
  const ui = useGame.getState();
  if (ui.clockMode !== "scrimmage") return null;
  const mouth: 1 | -1 = attackDir(s.side) > 0 ? 1 : -1;
  const team = teamOnMouth(mouth);
  const count = team === "home" ? ui.scrimmageHomeTargets : ui.scrimmageAwayTargets;
  if (count <= 0) return null;
  const board = targetBoard(count);
  const gone = scrimmageGone(team);
  const topRow = board.rows - 1;
  const hw = GOAL_W / 2;
  const colW = GOAL_W / board.cols;
  const rowH = GOAL_H / board.rows;
  const top: { z: number; y: number }[] = [];
  const rest: { z: number; y: number }[] = [];
  for (let i = 0; i < board.list.length; i++) {
    if (gone[i]) continue;
    const t = board.list[i]!;
    const cell = {
      z: -hw + (t.col + 0.5) * colW,
      y: Math.min(mouthTopY() - 0.04, Math.max(PUCK_Y + 0.12, (t.row + 0.55) * rowH)),
    };
    if (t.row === topRow) top.push(cell);
    else rest.push(cell);
  }
  if (!top.length && !rest.length) return null;
  return { top, rest, colW, rowH };
}

/**
 * Pocket toward targets that are still up. The top shelf wins while any of it remains,
 * on the side that still has more of those cells. Jitter keeps it off a perfect cell lock.
 * `p` is how often to take this look instead of the usual lower middle.
 */
function cpuShelfPocket(s: Skater): { tZ: number; wantY: number; p: number } | null {
  const board = cpuStandingCells(s);
  if (!board) return null;
  const shelf = board.top.length > 0;
  const cells = shelf ? board.top : board.rest;
  const hw = GOAL_W / 2;
  let pos = 0;
  let neg = 0;
  for (const c of cells) {
    if (c.z >= 0) pos += 1;
    else neg += 1;
  }
  const side: 1 | -1 = pos === neg ? ((-Math.sign(s.z) || 1) as 1 | -1) : pos > neg ? 1 : -1;
  const onSide = cells.filter((c) => (Math.sign(c.z) || side) === side);
  const pool = onSide.length ? onSide : cells;
  const pick = pool[Math.floor(simRand() * pool.length)]!;
  const tZ = Math.max(
    -hw + 0.12,
    Math.min(hw - 0.12, pick.z + (simRand() - 0.5) * board.colW * 0.45),
  );
  const wantY = Math.max(
    PUCK_Y + 0.2,
    Math.min(mouthTopY() - 0.03, pick.y + (simRand() - 0.35) * board.rowH * 0.22),
  );
  const p = shelf ? (board.rest.length === 0 ? 0.9 : 0.72) : 0.84;
  return { tZ, wantY, p };
}

/**
 * Intended spot in the net, chosen before CPU_SHOT_ERR.
 * A skilled stick uses the goalie's body and stick, plus anyone screening a side,
 * and tucks the puck just inside the post or just under the bar when that pocket is the shot.
 * Residual spray stays on CPU_SHOT_ERR in the release.
 */
function cpuSkilledTarget(
  s: Skater,
  from: { x: number; z: number },
  g: Skater | undefined,
  sharp: number,
  juice: boolean,
): { tZ: number; wantY: number } {
  const half = GOAL_W / 2;
  const postZ = half - 0.18;
  const attack = attackDir(s.side);
  const mouth = attack * GOAL_LINE_X;
  if (!g) {
    const far = (-Math.sign(from.z) || 1) as 1 | -1;
    const tZ = sharp > 0.35 ? far * postZ * 0.42 : 0;
    return { tZ, wantY: shotHeight(0.32).wantY };
  }
  const gZ = Math.max(-half + 0.15, Math.min(half - 0.15, g.z));
  const blocker: 1 | -1 = attackDir(g.side) > 0 ? 1 : -1;
  const body = (0.46 + Math.min(0.14, g.coverPose * 0.18)) * (juice ? 0.82 : 1);
  const stick = 0.2;
  const gapOf = (side: 1 | -1) => {
    const cover = gZ + side * body + (side === blocker ? side * stick : 0);
    return side * (side * postZ - cover);
  };
  let clogPos = 0;
  let clogNeg = 0;
  const fromAlong = (mouth - from.x) * attack;
  for (const o of world.skaters) {
    if (o.side === s.side || o.kind === "goalie") continue;
    const along = (mouth - o.x) * attack;
    if (along < 0.35 || along > fromAlong - 0.25) continue;
    if (o.z > 0.2) clogPos += 1;
    else if (o.z < -0.2) clogNeg += 1;
    else {
      clogPos += 0.35;
      clogNeg += 0.35;
    }
  }
  const score = (side: 1 | -1) => {
    const gap = gapOf(side);
    const clog = side > 0 ? clogPos : clogNeg;
    return Math.max(-0.15, gap) * 1.85 - clog * 0.42 + (side === -blocker ? 0.07 : 0);
  };
  let side: 1 | -1 = score(1) >= score(-1) ? 1 : -1;
  if (Math.abs(gZ) > 0.22) {
    const open: 1 | -1 = gZ > 0 ? -1 : 1;
    if (gapOf(open) > gapOf((open === 1 ? -1 : 1) as 1 | -1) + 0.1) side = open;
  }
  const gap = gapOf(side);
  const coverEdge =
    side > 0 ? gZ + body + (blocker > 0 ? stick : 0) : gZ - body - (blocker < 0 ? stick : 0);
  const post = side * postZ;
  let tZ = gap > 0.38 ? post : gap > 0.14 ? (coverEdge + post) * 0.5 : coverEdge + side * 0.06;
  tZ = Math.max(-postZ, Math.min(postZ, tZ));
  const onStick = side === blocker;
  let hgt = gap > 0.32 ? (onStick ? 0.8 : 0.92) : onStick ? 0.74 : 0.84;
  if (clogPos > 0.6 && clogNeg > 0.6) hgt = Math.min(0.96, hgt + 0.08);
  hgt = Math.max(0.2, hgt - sharp * 0.22);
  return { tZ, wantY: shotHeight(Math.min(0.96, hgt)).wantY };
}

function cpuShotChoice(
  s: Skater,
  sharp: number,
  oneTimer: boolean,
): { kind: ShotKind; power: number; slap: boolean } {
  const spd = Math.hypot(s.vx, s.vz);
  const distMouth = (attackDir(s.side) * GOAL_LINE_X - passOrigin(s).x) * attackDir(s.side);
  const pressure = nearestFoe(s).d;
  // Own-half one-timers use the same choice as a normal shot from that distance.
  const otShot = oneTimer && oneTimerZone(s) !== "own";
  if (!otShot && pressure > 3.4 && distMouth > 8.5 && sharp < 0.42) {
    const held = Math.max(0.55, Math.min(1, 0.5 + (pressure - 3.4) * 0.12));
    const built = shotFromHold(held, spd);
    return { kind: built.slap ? "slap" : "wrist", power: built.power, slap: built.slap };
  }
  if (otShot || distMouth < 5.5 || pressure < 2.2) {
    return { kind: "snap", power: snapMph(spd) / MPH, slap: false };
  }
  return {
    kind: "wrist",
    power: wristMph(Math.min(1, distMouth / 14), spd) / MPH,
    slap: false,
  };
}

/**
 * CPU net release. The pocket is chosen first, the way a skilled stick would
 * place it. CPU_SHOT_ERR still supplies the residual spray afterward.
 * Height, kind, and follow-through stay on the user shot path.
 */
function cpuFinishOnNet(s: Skater, oneTimer: boolean): void {
  if (periodEndLive() || world.drillWon || s.kind === "goalie") return;
  const attack = attackDir(s.side);
  const g = world.skaters.find((p) => p.kind === "goalie" && p.side !== s.side);
  const from = passOrigin(s);
  const sharp = cpuReleaseSharp(from.x, from.z, attack);
  const err = cpuAimErr(sharp);
  const juice = !oneTimer && s.side === "away" && whiffHot();
  const half = GOAL_W / 2;
  const probeAim = cpuDrillActive() ? cpuDrillCellLock() : null;
  if (cpuDrillActive() && !probeAim) return;
  const aim = probeAim ?? cpuSkilledTarget(s, from, g, sharp, juice);
  let tZ = aim.tZ;
  let wantY = aim.wantY;
  // High targets still up: lift toward the shelf and the open side, not the low slot or the body.
  let shelfShot = false;
  if (!probeAim) {
    const shelf = cpuShelfPocket(s);
    if (shelf && simRand() < shelf.p) {
      tZ = shelf.tZ;
      wantY = shelf.wantY;
      shelfShot = true;
    }
  }
  const lines = oneTimer ? passLinesCrossed(world.lastPassX, s.x) : 0;
  const roll = simRand();
  // Own half misses like a normal shot. Neutral zone keeps half of the extra miss.
  const otAim = oneTimer && oneTimerZone(s) !== "own";
  const missScale = oneTimer && oneTimerZone(s) === "nz" ? 0.5 : 1;
  const wideAt = otAim
    ? (lines >= 2 ? 0.58 : lines >= 1 ? 0.36 : 0.2) * err * missScale
    : 0.045 + sharp * 0.04;
  const distMouth = (attack * GOAL_LINE_X - from.x) * attack;
  const overAt = otAim
    ? (lines >= 2 ? 0.88 : lines >= 1 ? 0.52 : 0.34) * err * missScale
    : wideAt + 0.03 + (distMouth > 12 ? 0.035 : 0);
  const side = Math.sign(tZ) || (g ? -Math.sign(g.z || 1) : 1);
  if (roll < wideAt) {
    tZ = (side || 1) * (half + 0.05 + simRand() * (lines >= 2 ? 0.55 : 0.22) * err);
  } else if (roll < overAt) {
    wantY = mouthTopY() + 0.06 + simRand() * (lines >= 2 ? 0.28 : 0.12);
    if (sharp > 0.18 && !shelfShot) tZ = cpuInsideTarget(tZ, sharp, from.z, side);
  } else if (sharp > 0.18 && !shelfShot) {
    tZ = cpuInsideTarget(tZ, sharp, from.z, side);
  }
  const choice = cpuShotChoice(s, sharp, oneTimer);
  const spray = shotSpray(choice.kind, s, oneTimer, false);
  const dist = launchShotAtNet(s, 0, 0, choice.power, spray, false, {
    tZ,
    wantY,
  });
  if (probeAim) armDrillShot();
  if (oneTimer) {
    const zone = noteOneTimerZone(s);
    if (zone !== "own") pushOneTimerMiss(lines, zone === "nz" ? err * 0.5 : err);
    rememberOneTimerLines(s.id, lines);
    if (lines >= 1) world.lastOneTimerDanger = 0;
  }
  if (world.time - world.goalieSaveT > 1.35 || dist > 12) {
    world.reboundN = 0;
    world.reboundSoft = false;
  }
  world.lastShoot = world.time;
  world.lastShotSlap = choice.slap;
  world.lastShotBackhand = false;
  world.lastShotKind = choice.kind;
  world.lastShotOneTimer = oneTimer;
  world.lastShotRedirect = false;
  world.lastShotCorner = false;
  world.lastShotCornerSide = 0;
  world.lastShooter = s.id;
  world.lastShotDist = dist;
  world.shotWindupT = 0;
  s.windup = 0;
  s.follow = shotFollowTime(choice.kind, choice.slap);
  faceShotRelease(s);
  beginShotSpeedTrack();
}

export function shootAtNet(s: Skater): void {
  if (periodEndLive() || shootoutBlocksPuckPlay()) return;
  if (world.drillWon) return;
  if (cpuShotRelease(s)) {
    cpuFinishOnNet(s, false);
    return;
  }
  const attack = attackDir(s.side);
  const netX = attack * GOAL_LINE_X;
  const g = world.skaters.find((p) => p.kind === "goalie" && p.side !== s.side);
  const juice = s.side === "away" && whiffHot();
  const openZ = g ? -Math.sign(g.z || 1) * (juice ? 0.78 : 0.55) : (simRand() - 0.5) * 1.35;
  const dx = netX - s.x;
  const dz = openZ - s.z;
  const dist = Math.hypot(dx, dz) || 1;
  const spd = Math.hypot(s.vx, s.vz);
  const power = 17 + spd * 0.7 + Math.min(9, dist * 0.35) + (juice ? 5.2 : 0);
  launchPuck(s, (dx / dist) * power, (dz / dist) * power, 0.18);
  if (world.time - world.goalieSaveT > 1.35 || dist > 12) {
    world.reboundN = 0;
    world.reboundSoft = false;
  }
  world.lastShoot = world.time;
  world.lastShotSlap = false;
  world.lastShotBackhand = false;
  world.lastShotKind = null;
  world.lastShotOneTimer = false;
  world.lastShotRedirect = false;
  world.lastShooter = s.id;
  world.lastShotDist = dist;
  faceShotRelease(s);
  beginShotSpeedTrack();
}

/** Skating shoulder. PlayerMesh puts that joint at 1.45 minus the 0.048 jersey drop. */
const SKATER_SHOULDER_Y = 1.402;

function receiverShoulderY(mate: Skater): number {
  let y = SKATER_SHOULDER_Y;
  if (mate.dive > 0.04 || mate.tumble !== 0) y -= 0.62;
  else if (mate.struck > 0.25) y -= 0.18;
  return y;
}

/** Puck height of this sauce charge after `dist`. The crest is sauceNetY, the same one launchPass uses. */
function saucerArrivalY(dist: number, speed: number, sauce: number): number {
  const grav = 12;
  const travel = Math.max(0.55, dist);
  const sp = Math.max(8, speed);
  // Same crest launchPass will use. Do not cap it at the shoulder here.
  const want = sauceNetY(sauce);
  const built = buildHeightProfile("sauce", Math.max(want, PUCK_Y + 0.08), grav, 0);
  const dt = 1 / 60;
  const damp = Math.exp(-puckDrag() * dt);
  let x = 0;
  let vx = sp;
  let y = built.profile.y0;
  for (let i = 0; i < 300; i++) {
    const prevX = x;
    const prevY = y;
    built.profile.age += dt;
    const sample = sampleHeightProfile(built.profile, built.profile.age);
    x += vx * dt;
    y = Math.max(PUCK_Y, sample.y);
    if (prevX < travel && x >= travel) {
      const u = (travel - prevX) / Math.max(1e-6, x - prevX);
      return prevY + (y - prevY) * u;
    }
    vx *= damp;
    if (vx < 0.35 || y <= PUCK_Y + 1e-4) break;
  }
  return y;
}

/**
 * Lowest sauce, then lowest hold, that still arrives at or under the shoulder.
 * The live crest is sauceNetY. A lob well above the receiver is not a fit.
 * Null means even a tap at zero sauce is still too high, so the pass is not thrown.
 */
function fitCpuSaucer(dist: number, receiveY: number): { hold: number; sauce: number } | null {
  const under = (hold: number, sauce: number) => {
    const crest = sauceNetY(sauceCharge01(sauce));
    if (crest > receiveY + 0.15) return false;
    return (
      saucerArrivalY(dist, passChargeMps(hold, false), sauceCharge01(sauce)) <= receiveY + 0.012
    );
  };
  const sauces = [0, 0.04, 0.12, 0.22, 0.34, 0.48, 0.62];
  const holds = [0, 0.08, 0.22, 0.42, 0.72];
  for (const sauce of sauces) {
    for (const hold of holds) {
      if (under(hold, sauce)) return { hold, sauce };
    }
  }
  return null;
}

/**
 * Open slot feeds, including a pass to the crease, stay on the ice.
 * Longer passes, a stick in the lane, and a close checker go up.
 */
function cpuWantsSaucer(s: Skater, mate: Skater): boolean {
  if (s.id === world.userId || s.kind === "goalie") return false;
  const dist = Math.hypot(mate.x - s.x, mate.z - s.z);
  const blocked =
    laneBlocked(s.x, s.z, mate.x, mate.z, s.side) ||
    passTraffic(s.x, s.z, mate.x, mate.z, s.side) > 0;
  const pressure = nearestFoe(s).d;
  const attack = attackDir(s.side);
  const depth = (attack * GOAL_LINE_X - mate.x) * attack;
  const slotFeed =
    depth > -0.55 &&
    depth < 16 &&
    Math.abs(mate.z) < 9.5 &&
    dist < 14 &&
    !blocked &&
    pressure > 3.2;
  if (slotFeed) return false;
  let p = 0.07;
  if (dist > 12) p += 0.34;
  else if (dist > 8) p += 0.18;
  if (blocked) p += 0.36;
  if (pressure < 3.1) p += 0.16;
  if (Math.abs(mate.z - s.z) > 6.5 && dist > 7) p += 0.16;
  if (nearestFoe(mate).d < 2.6) p += 0.12;
  return simRand() < Math.min(0.8, p);
}

export function aiPass(s: Skater, mate: Skater): boolean {
  if (periodEndLive() || shootoutCpuShooter(s)) return false;
  const better = cpuCleanerMate(s, mate);
  if (better) mate = better;
  if (cpuWantsSaucer(s, mate)) {
    const dist = Math.hypot(mate.x - s.x, mate.z - s.z);
    const receiveY = receiverShoulderY(mate);
    const fit = fitCpuSaucer(dist, receiveY);
    if (!fit) return false;
    let fired = false;
    withChargedPass(fit.hold, true, fit.sauce, () => {
      fired = tapePass(s, mate, true, receiveY);
    });
    if (!fired) return false;
  } else {
    tapePass(s, mate, false);
  }
  world.lastPass = world.time;
  world.lastPasser = s.id;
  world.lastPassX = s.x;
  world.lastPassZ = s.z;
  return true;
}

function winFaceoff(winner: Skater, passAim?: { mx: number; my: number }): void {
  world.faceoff = false;
  world.faceoffPhase = "live";
  markPuckDrop();
  noteFaceoffDefense();
  const blade = stickBlade(winner);
  if (winner.side === "home") world.userId = winner.id;
  noteUserPossession(winner.id);
  world.puck.owner = winner.id;
  world.puck.x = blade.x;
  world.puck.z = blade.z;
  world.puck.y = PUCK_Y;
  world.puck.vx = 0;
  world.puck.vz = 0;
  world.puck.vy = 0;
  poseEveryRef("idle");
  world.lastPass = world.time;
  world.lastShoot = world.time;
  releaseFaceoffCenters();
  if (passAim && Math.hypot(passAim.mx, passAim.my) > 0.22) {
    doPass(winner, passAim.mx, passAim.my, false);
  }
  world.puckOz = puckOzSide(world.puck);
}

function recallHomeGoalie(): void {
  const g = world.skaters.find((s) => s.side === "home" && s.kind === "goalie");
  if (!g) return;
  g.trackZ = g.z;
  g.trackVz = g.vz * 0.45;
  g.vx *= 0.72;
  g.vz *= 0.72;
  world.goalieRecallT = 1.85;
}

function nearestHomeSkater(exceptId: number): Skater | null {
  const puck = world.puck;
  const sideD = clearSideDefender("home", puck);
  if (sideD && sideD.id !== exceptId) return sideD;
  let best: Skater | null = null;
  let bestD = Infinity;
  for (const s of world.skaters) {
    if (s.side !== "home" || s.kind === "goalie" || s.id === exceptId) continue;
    const d = Math.hypot(s.x - puck.x, s.z - puck.z);
    if (d < bestD) {
      bestD = d;
      best = s;
    }
  }
  return best;
}

const SWITCH_PASS_WINDOW = 1.6;
/** Named receiver keeps the shortcut only when they lead the next option by this much. */
const SWITCH_NAMED_CLEAR = 3.2;

function passAxes(puck: Puck): { ax: number; az: number; spd: number } {
  const spd = Math.hypot(puck.vx, puck.vz);
  if (spd < 0.35) return { ax: 0, az: 0, spd };
  return { ax: puck.vx / spd, az: puck.vz / spd, spd };
}

/**
 * Loose puck coming toward our net from the far side of the rink.
 * An opposing goalie clear is this. A puck already deep in our zone is not.
 */
function puckComingHome(side: "home" | "away", puck: Puck): boolean {
  if (puck.owner !== null) return false;
  const defend = defendDir(side);
  const spd = Math.hypot(puck.vx, puck.vz);
  if (spd < 2.4 || puck.vx * defend < 1.8) return false;
  if (puck.x * defend > BLUE_X + 10) return false;
  if (
    world.lastShooter !== null &&
    world.lastShoot >= world.lastPass &&
    world.time - world.lastShoot < 0.9
  ) {
    const sh = world.skaters[world.lastShooter];
    if (sh && sh.side === side) return false;
  }
  return true;
}

/** Boards side the incoming puck is on, or 0 when the flight stays in the middle. */
function incomingSideSign(puck: Puck): number {
  const spd = Math.hypot(puck.vx, puck.vz);
  const az = spd >= 0.8 ? puck.vz / spd : 0;
  const look = spd >= 0.8 ? Math.min(14, Math.max(5, spd * 0.3)) : 0;
  const zAt = puck.z + az * look;
  const z = Math.abs(zAt) >= Math.abs(puck.z) ? zAt : puck.z;
  if (Math.abs(z) < 2.2) return 0;
  return Math.sign(z);
}

/** Still able to meet the clear: on the flight, not already left behind it. */
function defenderOnClear(s: Skater, puck: Puck): boolean {
  const dx = s.x - puck.x;
  const dz = s.z - puck.z;
  const d = Math.hypot(dx, dz);
  const { ax, az, spd } = passAxes(puck);
  if (spd < 0.8) return d < 14;
  const along = dx * ax + dz * az;
  const perp = Math.hypot(dx - ax * along, dz - az * along);
  if (perp > 8) return false;
  if (along < -8 && d > 9) return false;
  return along < 32 && d < 36;
}

/**
 * Defenseman whose lane matches the side this puck is coming in on.
 * Null when that defender is not the player who can take the clear.
 */
function clearSideDefender(side: "home" | "away", puck: Puck): Skater | null {
  if (!puckComingHome(side, puck)) return null;
  const sign = incomingSideSign(puck);
  if (sign === 0) return null;
  let best: Skater | null = null;
  let bestD = Infinity;
  for (const s of world.skaters) {
    if (s.side !== side || s.kind !== "defense" || defenseLaneSign(s) !== sign) continue;
    if (s.struck > 0.35 || s.tumble !== 0) continue;
    if (!defenderOnClear(s, puck)) continue;
    const d = Math.hypot(s.x - puck.x, s.z - puck.z);
    if (d < bestD) {
      bestD = d;
      best = s;
    }
  }
  return best;
}

/**
 * Chance to play the puck where it is now, or on its current velocity.
 * The spot the pass was aimed at when it was released is not part of this.
 * A clear coming back toward our end adds the defenseman on that side of the puck.
 */
function loosePlayScore(s: Skater, puck: Puck): number {
  const { ax, az, spd } = passAxes(puck);
  const dx = s.x - puck.x;
  const dz = s.z - puck.z;
  const d = Math.hypot(dx, dz);
  let score = 16 - d * 1.2;
  if (spd >= 0.8) {
    const along = dx * ax + dz * az;
    const perp = Math.hypot(dx - ax * along, dz - az * along);
    if (along > -0.4) {
      score += Math.min(Math.max(along, 0), 14) * 0.65;
      score -= perp * 1.45;
    } else {
      score -= Math.min(-along, 10) * 0.85;
      score -= perp * 0.35;
    }
  }
  if (s.struck > 0.35 || s.tumble !== 0) score -= 16;
  const sideD = clearSideDefender(s.side, puck);
  if (sideD) {
    if (s.id === sideD.id) score += 15;
    else if (s.kind === "defense") score -= 9;
  }
  return score;
}

/** Close to the puck, or ahead on the line it is traveling now. */
function canPlayLoose(s: Skater, puck: Puck): boolean {
  const { ax, az, spd } = passAxes(puck);
  const dx = s.x - puck.x;
  const dz = s.z - puck.z;
  const d = Math.hypot(dx, dz);
  if (d < 6.5) return true;
  if (spd < 0.8) return false;
  const along = dx * ax + dz * az;
  const perp = Math.hypot(dx - ax * along, dz - az * along);
  if (along > 0.3 && along < 18 && perp < 3.4) return true;
  return clearSideDefender(s.side, puck)?.id === s.id;
}

function rankLoosePlay(mates: Skater[], puck: Puck): { s: Skater; score: number }[] {
  const ranked = mates.map((s) => ({ s, score: loosePlayScore(s, puck) }));
  ranked.sort((a, b) => b.score - a.score || a.s.id - b.s.id);
  return ranked;
}

/** Named receiver who is still clearly the best play, not the name from the release. */
function passReceiverUseful(s: Skater, puck: Puck, mates: Skater[]): boolean {
  const ranked = rankLoosePlay(mates, puck);
  const top = ranked[0];
  if (!top || top.s.id !== s.id || !canPlayLoose(s, puck)) return false;
  const next = ranked[1];
  if (!next) return true;
  return top.score - next.score >= SWITCH_NAMED_CLEAR;
}

/** Teammate who can play the loose puck from its current position and path. */
function bestAlongPass(mates: Skater[], puck: Puck): Skater | null {
  const top = rankLoosePlay(mates, puck)[0];
  if (!top || !canPlayLoose(top.s, puck)) return null;
  return top.s;
}

/**
 * Opponent carrying on our half, or anyone coming back toward our net.
 * A puck sitting in their zone is a forecheck, not this.
 */
function defensiveRush(user: Skater): { x: number; z: number; vx: number; vz: number } | null {
  const defend = defendDir(user.side);
  const puck = world.puck;
  const holder = puck.owner !== null ? world.skaters[puck.owner] : undefined;
  if (holder && holder.side !== user.side && holder.kind !== "goalie") {
    const toward = holder.vx * defend;
    const onOurHalf = holder.x * defend > -6;
    if (toward > 0.65 || onOurHalf)
      return { x: holder.x, z: holder.z, vx: holder.vx, vz: holder.vz };
    return null;
  }
  if (puck.owner !== null) return null;
  const spd = Math.hypot(puck.vx, puck.vz);
  if (spd < 3.5 || puck.vx * defend < 2.6) return null;
  if (
    world.lastShooter !== null &&
    world.lastShoot >= world.lastPass &&
    world.time - world.lastShoot < 0.9
  ) {
    const sh = world.skaters[world.lastShooter];
    if (sh && sh.side === user.side) return null;
  }
  return { x: puck.x, z: puck.z, vx: puck.vx, vz: puck.vz };
}

/** Skater who can step into the lane, not the one parked deepest at our net. */
function pickDefender(
  user: Skater,
  mates: Skater[],
  rush: { x: number; z: number; vx: number; vz: number },
): Skater {
  const defend = defendDir(user.side);
  const netX = defend * GOAL_LINE_X;
  const gx = netX - rush.x;
  const gz = -rush.z * 0.85;
  const glen = Math.hypot(gx, gz) || 1;
  const nx = gx / glen;
  const nz = gz / glen;
  const spd = Math.hypot(rush.vx, rush.vz);
  const lead = Math.min(7.5, 2.1 + Math.min(spd, 12) * 0.22);
  let ix = rush.x + nx * lead + rush.vx * 0.2;
  let iz = rush.z + nz * lead * 0.45 + rush.vz * 0.2;
  if ((netX - ix) * defend < 0.8) ix = netX - defend * 0.8;
  const sideD = clearSideDefender(user.side, world.puck);
  let best = mates[0]!;
  let bestScore = -Infinity;
  for (const s of mates) {
    const dx = s.x - rush.x;
    const dz = s.z - rush.z;
    const dPuck = Math.hypot(dx, dz) || 1;
    const goalSide = dx * nx + dz * nz;
    const lat = Math.abs(-dx * nz + dz * nx);
    const dCut = Math.hypot(s.x - ix, s.z - iz);
    let score = -dCut * 2.5 + Math.min(Math.max(goalSide, 0), 8) * 1.1;
    if (goalSide > 0.2 && goalSide < 11 && lat < 4.2) score += 6.5;
    if (goalSide < -1) score -= 11;
    if (lat < 2.8 && goalSide > 0) score += 2;
    if (s.kind === "defense" && rush.x * defend > -BLUE_X) score += 1.5;
    if (sideD) {
      if (s.id === sideD.id) score += 18;
      else if (s.kind === "defense") score -= 12;
    }
    score -= Math.max(0, dPuck - 11) * 0.5;
    const closing = ((rush.x - s.x) * s.vx + (rush.z - s.z) * s.vz) / dPuck;
    if (closing > 0.4) score += Math.min(2.2, closing * 0.35);
    if (s.struck > 0.35 || s.tumble !== 0) score -= 18;
    if (score > bestScore) {
      bestScore = score;
      best = s;
    }
  }
  return best;
}

function changePlayer(): void {
  const user = world.skaters[world.userId];
  if (!user) return;
  const mates = world.skaters.filter(
    (s) => s.side === user.side && s.id !== user.id && s.kind !== "goalie",
  );
  if (!mates.length) return;
  if (user.kind === "goalie") {
    const next = nearestHomeSkater(user.id);
    if (next) world.userId = next.id;
    world.ltReturnId = null;
    recallHomeGoalie();
    return;
  }
  const puck = world.puck;
  if (puck.owner !== null) {
    const holder = world.skaters[puck.owner];
    if (holder && holder.side === user.side && holder.id !== user.id && holder.kind !== "goalie") {
      world.userId = holder.id;
      return;
    }
  }
  const sincePass = world.time - world.lastPass;
  const passLive =
    puck.owner === null &&
    sincePass >= 0 &&
    sincePass < SWITCH_PASS_WINDOW &&
    world.lastShoot <= world.lastPass;
  // A live loose puck goes to whoever can play it now. The skater named at the
  // release wins that only when they are still clearly ahead.
  if (passLive) {
    const namedId = world.lastPassTo;
    if (namedId !== null) {
      const t = world.skaters[namedId];
      if (
        t &&
        t.side === user.side &&
        t.kind !== "goalie" &&
        t.id !== user.id &&
        passReceiverUseful(t, puck, mates)
      ) {
        world.userId = t.id;
        return;
      }
    }
    const next = bestAlongPass(mates, puck);
    if (next) {
      world.userId = next.id;
      return;
    }
  }
  const rush = defensiveRush(user);
  if (rush) {
    world.userId = pickDefender(user, mates, rush).id;
    return;
  }
  const sideD = clearSideDefender(user.side, puck);
  if (sideD && sideD.id !== user.id) {
    world.userId = sideD.id;
    return;
  }
  let best = mates[0]!;
  let bestD = Infinity;
  for (const s of mates) {
    const d = Math.hypot(s.x - puck.x, s.z - puck.z);
    if (d < bestD) {
      bestD = d;
      best = s;
    }
  }
  world.userId = best.id;
}

function dropWingClaims(): void {
  world.wingL = null;
  world.wingR = null;
}

function wingLateral(user: Skater, s: Skater): number {
  const { fx, fz } = heading(user.yaw);
  return -(s.x - user.x) * fz + (s.z - user.z) * fx;
}

function wingClaimOk(id: number | null, user: Skater): boolean {
  if (id === null || id === user.id || id === world.userId) return false;
  const s = world.skaters[id];
  if (!s || s.side !== "home" || s.kind === "goalie") return false;
  if (world.puck.owner === s.id) return false;
  return true;
}

function nearestWing(
  user: Skater,
  side: -1 | 1,
  skipA: number | null,
  skipB: number | null,
): { id: number; d: number } | null {
  let best: { id: number; d: number } | null = null;
  for (const s of world.skaters) {
    if (s.side !== "home" || s.kind === "goalie" || s.id === user.id || s.id === world.userId)
      continue;
    if (s.id === skipA || s.id === skipB) continue;
    if (world.puck.owner === s.id) continue;
    const lat = wingLateral(user, s);
    if (side < 0 ? lat > -0.45 : lat < 0.45) continue;
    const d = Math.hypot(s.x - user.x, s.z - user.z);
    if (!best || d < best.d) best = { id: s.id, d };
  }
  return best;
}

function pickWing(
  user: Skater,
  side: -1 | 1,
  skip: number | null,
  held: number | null,
): number | null {
  if (held !== null && wingClaimOk(held, user) && held !== skip) {
    const cur = world.skaters[held]!;
    const lat = wingLateral(user, cur);
    const wrong = side < 0 ? lat > 1.2 : lat < -1.2;
    if (!wrong) {
      const dCur = Math.hypot(cur.x - user.x, cur.z - user.z);
      const alt = nearestWing(user, side, held, skip);
      if (!alt || alt.d > dCur - 2.4) return held;
      return alt.id;
    }
  }
  return nearestWing(user, side, skip, null)?.id ?? null;
}

function applyWingClaims(user: Skater, act: Actions, wings: boolean): void {
  if (!wings || user.side !== "home" || user.kind === "goalie") {
    dropWingClaims();
    return;
  }
  world.wingL = act.ltDown ? pickWing(user, -1, null, world.wingL) : null;
  world.wingR = act.rtDown ? pickWing(user, 1, world.wingL, world.wingR) : null;
}

function holdGoalie(down: boolean): void {
  const user = world.skaters[world.userId];
  if (!user || user.side !== "home") return;
  const g = world.skaters.find((s) => s.side === "home" && s.kind === "goalie");
  if (!g) return;
  if (down) {
    if (user.kind !== "goalie") {
      world.ltReturnId = user.id;
      world.userId = g.id;
    }
    world.goalieRecallT = 0;
    return;
  }
  if (user.kind === "goalie") {
    const back = world.ltReturnId !== null ? world.skaters[world.ltReturnId] : null;
    let handed = false;
    if (back && back.side === "home" && back.kind !== "goalie") {
      world.userId = back.id;
      handed = true;
    } else {
      const next = nearestHomeSkater(g.id);
      if (next) {
        world.userId = next.id;
        handed = true;
      }
    }
    // No skater to take back: the user stays the goalie. Do not recall-damp them.
    if (handed) recallHomeGoalie();
  }
  world.ltReturnId = null;
}

function autoSwitchToHolder(): void {
  if (periodEndLive()) return;
  if (shootoutWinnerDecided()) return;
  if (world.ltReturnId !== null) return;
  const puck = world.puck;
  if (puck.owner === null) return;
  const holder = world.skaters[puck.owner];
  if (!holder || holder.side !== "home") return;
  if (holder.kind === "goalie") return;
  const user = world.skaters[world.userId];
  if (user?.kind === "goalie") return;
  if (world.userId !== holder.id) world.userId = holder.id;
}

function cpuIdlePoke(foe: Skater, holder: Skater): void {
  if (periodEndLive()) return;
  if (dekeCommitBlocks(foe.id)) return;
  const dx = holder.x - foe.x;
  const dz = holder.z - foe.z;
  const d = Math.hypot(dx, dz) || 1;
  foe.yaw = Math.atan2(-dx, -dz);
  foe.poke = 0.48;
  const lx = -dz / d;
  const lz = dx / d;
  const side = Math.sign(holder.z - foe.z) || (foe.id % 2 === 0 ? 1 : -1);
  noteRelease("poke", foe);
  launchPuck(holder, lx * side * 10.2 + (dx / d) * 1.2, lz * side * 10.2 + (dz / d) * 1.2, 0.38);
  holder.stun = 0.4;
  holder.struck = 0.28;
  world.lastPass = world.time;
  world.lastPassTo = null;
  world.lastPasser = null;
  world.oneTimerArmed = false;
  world.oneTimerSlap = false;
  world.oneTimerPass = false;
  world.oneTimerSaucer = false;
  stickLooseUntil = world.time + 0.3;
  stickLooseBy = foe.id;
  stickLooseFrom = holder.id;
  world.idlePokeT = 0;
}

function reboundShotReady(user: Skater): boolean {
  if (user.kind === "goalie" || user.dive > 0 || user.stun > 0.04 || user.struck > 0.12)
    return false;
  if (world.reboundN < 1) return false;
  if (world.time - world.goalieSaveT > 1.65) return false;
  const shooter = world.lastShooter !== null ? world.skaters[world.lastShooter] : undefined;
  if (!shooter || shooter.side !== "home") return false;
  const puck = world.puck;
  if (puck.owner !== null && puck.owner !== user.id) return false;
  const blade = stickBlade(user);
  const d = Math.min(
    Math.hypot(blade.x - puck.x, blade.z - puck.z),
    Math.hypot(user.x - puck.x, user.z - puck.z),
  );
  return d < 2.85 && puck.y < 1.65;
}

function tryReboundSnap(user: Skater, act: Actions): boolean {
  if (periodEndLive()) return false;
  if (shootoutBlocksPuckPlay()) return false;
  if (world.drillWon && !drillUserEncore(user)) return false;
  if (!(act.xTap || act.xEdge)) return false;
  if (world.oneTimerArmed || userPassInFlight()) return false;
  if (world.time - world.lastShoot < 0.08) return false;
  if (!reboundShotReady(user)) return false;
  const puck = world.puck;
  noteUserPossession(user.id);
  puck.owner = user.id;
  const blade = stickBlade(user);
  puck.x = blade.x;
  puck.z = blade.z;
  puck.y = PUCK_Y;
  puck.vx = user.vx;
  puck.vz = user.vz;
  puck.vy = 0;
  user.poke = 0;
  noteControl(user, "play");
  const aim = shotAim(act);
  doShot(user, aim.mx, aim.my, false);
  return true;
}

function refreshUserStickCommit(act: Actions): void {
  const user = world.skaters[world.userId];
  const owns = !!user && world.puck.owner === user.id;
  if (!owns || !user) {
    userAProtectId = -1;
    userAProtectUntil = -1;
    userXProtectId = -1;
    userXProtectUntil = -1;
    userStickCommit = false;
    return;
  }
  const holdingA = !world.faceoffA && act.aDown;
  const holdingSauce = act.viewDown;
  const holdingProtect = holdingA || holdingSauce;
  if (holdingProtect && userAProtectId !== user.id) {
    userAProtectId = user.id;
    userAProtectUntil = world.time + USER_A_PROTECT_S;
  }
  const aLive = holdingProtect && userAProtectId === user.id && world.time < userAProtectUntil;
  const skaterShot =
    user.kind !== "goalie" &&
    !world.windupCancel &&
    (act.xDown || (skillStickLoading && !skillStickSideHold));
  if (skaterShot && userXProtectId !== user.id) {
    userXProtectId = user.id;
    userXProtectUntil = world.time + USER_A_PROTECT_S;
  }
  const xLive =
    user.kind === "goalie"
      ? act.xDown && !world.windupCancel
      : skaterShot && userXProtectId === user.id && world.time < userXProtectUntil;
  userStickCommit = aLive || xLive;
}

/** Owned shot windup. Hard-caps at 2s and does not fire a slap. A backhand releases at SHOT_FULL_HOLD. */
function accumulateOwnedShotWindup(user: Skater, dt: number): void {
  if (user.kind !== "goalie") {
    if (world.shotWindupT < USER_A_PROTECT_S) {
      world.shotWindupT = Math.min(USER_A_PROTECT_S, world.shotWindupT + dt);
    }
  } else {
    world.shotWindupT += dt;
  }
  user.windup = Math.min(1, world.shotWindupT / SHOT_FULL_HOLD);
}

function capBackhandWindup(user: Skater): void {
  if (user.kind === "goalie" || world.puck.owner !== user.id) return;
  if (!windupBackhand(user)) return;
  user.windup = Math.min(0.48, user.windup);
}

/** Fires the backhand once the hold crosses SHOT_FULL_HOLD. Returns true when it shot. */
function releaseHeldBackhand(user: Skater, act: Actions): boolean {
  if (user.kind === "goalie" || world.puck.owner !== user.id) return false;
  if (world.shotWindupT < SHOT_FULL_HOLD) return false;
  if (!windupBackhand(user)) return false;
  const wait = useGame.getState().clockMode === "drill" ? 0.02 : 0.25;
  if (world.time - world.lastShoot <= wait) return false;
  const aim = shotAim(act);
  doShot(user, aim.mx, aim.my, false, world.shotWindupT);
  return true;
}

function userStickCommitHolds(id: number): boolean {
  return userStickCommit && id === world.userId;
}

function userJustReleasedPuck(): boolean {
  if (world.lastShooter === world.userId && world.lastShoot === world.time) return true;
  return (
    world.lastPasser === world.userId &&
    world.lastPass === world.time &&
    world.lastShoot < world.lastPass
  );
}

function userControlsGoalie(s: Skater): boolean {
  return s.id === world.userId && s.kind === "goalie" && s.side === "home";
}

function shootoutUserGoalie(s: Skater): boolean {
  if (!shootoutLive() || !userControlsGoalie(s)) return false;
  const attempt = world.shootout?.attempts[world.shootout.attempts.length - 1];
  return !!attempt && !attempt.result && attempt.side === "away";
}

function failShootoutGoaliePoke(poker: Skater): void {
  if (!shootoutUserGoalie(poker)) return;
  const so = world.shootout;
  const attempt = so?.attempts[so.attempts.length - 1];
  if (!so || !attempt) return;
  attempt.result = "save";
  so.phase = "result";
  so.t = 0;
  cheerShootoutSave(attempt.side);
  publishShootout();
}

/** A glass ride is in the air on the rail. Pokes and body checks do not bat it. */
function glassRideLive(): boolean {
  return !!boardRide?.glass && !!heightProfile && world.puck.owner === null;
}

/** One recorded frame. A dive poke that already reversed a live shot sits on a sample. */
let diveBlockSeatId = -1;
/** One roll per diver for the current one-timer, so sliced steps share the miss. */
let diveOtRollShot = Number.NaN;
const diveOtRolls = new Map<number, number>();

function clearDiveOtRoll(): void {
  diveOtRollShot = Number.NaN;
  diveOtRolls.clear();
}

function diveOtRoll(id: number): number {
  if (diveOtRollShot !== world.lastShoot) {
    diveOtRollShot = world.lastShoot;
    diveOtRolls.clear();
  }
  let roll = diveOtRolls.get(id);
  if (roll === undefined) {
    roll = simRand();
    diveOtRolls.set(id, roll);
  }
  return roll;
}

/** Same launch as a carrier strip. The loose puck stays where it was hit. */
function knockLooseLikeStrip(user: Skater, diveKnock: boolean): void {
  if (glassRideLive()) return;
  if (stickLooseBy === user.id && world.time < stickLooseUntil) return;
  const seatShot = diveKnock && user.dive > 0.04 && liveShotFlight();
  const puck = world.puck;
  const { fx, fz } = heading(user.yaw);
  const lx = -fz;
  const lz = fx;
  const side = Math.sign((puck.x - user.x) * lx + (puck.z - user.z) * lz) || 1;
  const pop = diveKnock ? 12.5 : 8.5;
  const fwd = diveKnock ? 4.2 : 2.8;
  const x = puck.x;
  const z = puck.z;
  noteRelease("poke", user);
  launchPuck(user, fx * fwd + lx * side * pop, fz * fwd + lz * side * pop, diveKnock ? 0.7 : 0.4);
  puck.x = x;
  puck.z = z;
  world.lastPass = world.time;
  if (seatShot) diveBlockSeatId = user.id;
  stickLooseUntil = world.time + (diveKnock ? 0.26 : 0.3);
  stickLooseBy = user.id;
  stickLooseFrom = user.id;
}

/** Peak absorb twist. Perpendicular velocities reach it. Parallel or head-on stay at 0. */
const POKE_ABSORB_SPIN = 0.6;
const DIVE_ABSORB_SPIN = 0.9;
const CPU_DIVE_ABSORB_SPIN = 0.5;
const CHECK_ABSORB_SPIN = 1;
/** Old reactionSpin ceiling (0.85..1.3). Goalie and referee absorb still peak here. */
const REACT_ABSORB_SPIN = 1.3;
/** Dive poke. Modestly past a check (1.5–1.7). Carrier, loose knock, and crowd share these. */
const DIVE_POKE_BLADE = 2;
const DIVE_POKE_BODY = 2.2;

type DivePokeOutcome = { stun: number; struck: number; fallP: number; maxSpin: number };

const USER_DIVE_POKE: DivePokeOutcome = {
  stun: 0.55,
  struck: 0.4,
  fallP: 0.2,
  maxSpin: DIVE_ABSORB_SPIN,
};
const CPU_DIVE_POKE: DivePokeOutcome = {
  stun: 0.4,
  struck: 0.3,
  fallP: 0.1,
  maxSpin: CPU_DIVE_ABSORB_SPIN,
};

/** One tumble roll per victim for this diver's poke. A higher poke is a new press. */
const divePokeRoll = new Map<number, { poke: number; ids: Set<number> }>();

function divePokeRepeat(hitter: Skater, victimId: number): boolean {
  const poke = hitter.poke;
  let rec = divePokeRoll.get(hitter.id);
  if (!rec || poke > rec.poke) {
    rec = { poke, ids: new Set() };
    divePokeRoll.set(hitter.id, rec);
  } else if (poke < rec.poke) {
    rec.poke = poke;
  }
  if (rec.ids.has(victimId)) return true;
  rec.ids.add(victimId);
  return false;
}

/**
 * |sin θ| between two planar velocities. θ is 0° parallel, 90° perpendicular,
 * 180° head-on. A body slower than 0.05 m/s has no direction, so the spin is 0.
 */
function impactSpeedSin(hvx: number, hvz: number, vvx: number, vvz: number): number {
  const hm = Math.hypot(hvx, hvz);
  const vm = Math.hypot(vvx, vvz);
  if (hm < 0.05 || vm < 0.05) return 0;
  const cross = hvx * vvz - hvz * vvx;
  return Math.min(1, Math.abs(cross) / (hm * vm));
}

/**
 * +1 when the hitter is on the body's right, −1 on the left.
 * Same +x as skaterLocal, which is the body's left.
 * yaw 0 faces −Z, so a hitter at world +X is on the right and this returns +1.
 * A dead-center contact (lx === 0) is +1. No coin flip.
 */
function impactSideSign(
  body: { x: number; z: number; yaw: number },
  hx: number,
  hz: number,
): number {
  const { c, sn } = yawBasis(body.yaw);
  const lx = (hx - body.x) * c - (hz - body.z) * sn;
  // sin(π) is not exact 0, so a contact on the facing axis can be a few ulps off center.
  if (Math.abs(lx) < 1e-4) return 1;
  return lx > 0 ? -1 : 1;
}

function impactTumbleSpin(
  victim: { x: number; z: number; yaw: number; vx: number; vz: number },
  hitter: { x: number; z: number; vx: number; vz: number },
  maxSpin: number,
): number {
  const mag = maxSpin * impactSpeedSin(hitter.vx, hitter.vz, victim.vx, victim.vz);
  if (mag === 0) return 0;
  return impactSideSign(victim, hitter.x, hitter.z) * mag;
}

/** Dive-poke outcome. Fall stays a coin flip. Absorb twist comes from the impact. */
function applyDivePokeVictim(s: Skater, hitter: Skater, hit: DivePokeOutcome): void {
  const repeat = divePokeRepeat(hitter, s.id);
  s.stun = hit.stun;
  s.struck = hit.struck;
  if (repeat) return;
  if (simRand() < hit.fallP) {
    s.tumble = simRand() < 0.5 ? 1 : -1;
    s.tumbleSpin = 0;
  } else {
    s.tumble = 0;
    s.tumbleSpin = impactTumbleSpin(s, hitter, hit.maxSpin);
  }
}

/** Opposing skaters in the dive blade or body reach, ahead of the diver. */
function markDivePokeCrowd(
  diver: Skater,
  blade: { x: number; z: number },
  fx: number,
  fz: number,
  skipId: number | null,
  hit: DivePokeOutcome,
): void {
  for (const s of world.skaters) {
    if (s.id === diver.id || s.side === diver.side || s.kind === "goalie") continue;
    if (skipId !== null && s.id === skipId) continue;
    const dx = s.x - diver.x;
    const dz = s.z - diver.z;
    const ahead = dx * fx + dz * fz;
    if (ahead <= -0.85) continue;
    const dBody = Math.hypot(dx, dz);
    const dBlade = Math.hypot(blade.x - s.x, blade.z - s.z);
    if (dBlade < DIVE_POKE_BLADE || dBody < DIVE_POKE_BODY) applyDivePokeVictim(s, diver, hit);
  }
}

function pokeCheck(user: Skater): void {
  if (user.id === world.userId && user.poke <= 0) xPokeArmed = false;
  if (shootoutBlocksPuckPlay()) return;
  if (dekeCommitBlocks(user.id)) return;
  if (userPassInFlight() && (world.puck.owner === null || user.id === world.userId)) return;
  const puck = world.puck;
  if (puck.owner === user.id) return;
  const blade = stickBlade(user);
  const { fx, fz } = heading(user.yaw);
  const stance = user.backskate && user.id === world.userId;
  const dive = user.dive > 0.04;
  // Dive reach stays at 1. A standing poke may still widen while backskating.
  const reachMul = dive ? 1 : stance && user.poke > 0 ? 1.35 : 1;
  // Player hits do not wait for the puck. Goalies do not use this crowd pass.
  const sweepDive = (skipId: number | null) => {
    if (user.kind === "goalie" || !dive || user.poke <= 0) return;
    const hit = user.id === world.userId ? USER_DIVE_POKE : CPU_DIVE_POKE;
    markDivePokeCrowd(user, blade, fx, fz, skipId, hit);
  };
  if (puck.owner !== null) {
    if (user.poke <= 0) return;
    const holder = world.skaters[puck.owner];
    if (!holder || holder.side === user.side) {
      sweepDive(null);
      return;
    }
    if (userStickCommitHolds(holder.id)) {
      sweepDive(holder.id);
      return;
    }
    const goaliePoke = userControlsGoalie(user);
    if (holder.deke > 0.06 && !goaliePoke) {
      sweepDive(holder.id);
      return;
    }
    if (skillProtectBlocks(holder, user) && !goaliePoke) {
      sweepDive(holder.id);
      return;
    }
    let dBlade = Math.hypot(blade.x - puck.x, blade.z - puck.z);
    if (goaliePoke) {
      const hand = goalieBlockerHand(user);
      dBlade = Math.min(dBlade, Math.hypot(hand.x - puck.x, hand.z - puck.z));
    }
    const dBody = Math.hypot(user.x - holder.x, user.z - holder.z);
    const ahead = (holder.x - user.x) * fx + (holder.z - user.z) * fz;
    if (holder.kind === "goalie") {
      const reach = holder.coverPose > 0.25 ? 2.55 : 2.2;
      if (
        (dBlade < reach || dBody < reach + 0.2) &&
        ahead > -0.85 &&
        !puckClearsFlatDive(user, puck.y)
      ) {
        notePuckCollision(user, puck.y, flatDiveSkater(user), puckVolumeMaxY(user), "xz_distance");
        const towardCenter = attackDir(holder.side);
        const lx = -fz;
        const lz = fx;
        const side = Math.sign((holder.x - user.x) * lx + (holder.z - user.z) * lz) || 1;
        noteRelease("poke", user);
        launchPuck(
          holder,
          towardCenter * (9.5 + simRand() * 4) + fx * 1.6 + lx * side * 3.2,
          fz * 2.4 + lz * side * 6.5 + (simRand() - 0.5) * 4,
          0.32 + simRand() * 0.28,
        );
        holder.stun = 0.26;
        holder.struck = 0.2;
        holder.coverPose = Math.max(0, holder.coverPose - 0.7);
        world.coverT = 0;
        world.lastPass = world.time;
        world.lastPasser = user.id;
        world.lastPassTo = null;
        if (user.kind === "goalie") {
          stickLooseUntil = world.time + 0.3;
          stickLooseBy = user.id;
          stickLooseFrom = holder.id;
        }
      }
      sweepDive(null);
      return;
    }
    const cpu = user.id !== world.userId;
    const poke = cpuPokeTune();
    const reach =
      (dive ? DIVE_POKE_BLADE : cpu ? poke.reach : goaliePoke ? GOALIE_STICK_LEN + 0.2 : 1.95) *
      (cpu ? 1 : reachMul);
    const bodyR = (dive ? DIVE_POKE_BODY : cpu ? 0 : 2.25) * (cpu ? 1 : reachMul);
    const aheadMin = cpu && !dive ? 0.22 : -0.85;
    let carrierHandled = false;
    if (
      (dBlade < reach || (bodyR > 0 && dBody < bodyR)) &&
      ahead > aheadMin &&
      !puckClearsFlatDive(user, puck.y)
    ) {
      carrierHandled = true;
      notePuckCollision(user, puck.y, flatDiveSkater(user), puckVolumeMaxY(user), "xz_distance");
      failShootoutGoaliePoke(user);
      const lx = -fz;
      const lz = fx;
      const side = Math.sign((holder.x - user.x) * lx + (holder.z - user.z) * lz) || 1;
      // X on an opponent carrier gives the user the puck. Goalie and CPU pokes only knock it free.
      const userSteal =
        xPokeArmed &&
        user.id === world.userId &&
        !cpu &&
        !dive &&
        !goaliePoke &&
        !skillSweepPoke &&
        !shootoutBlocksPuckPlay();
      if (userSteal) {
        noteRelease("poke", user);
        noteUserPossession(user.id);
        puck.owner = user.id;
        puck.x = blade.x;
        puck.z = blade.z;
        puck.y = PUCK_Y;
        puck.vx = user.vx;
        puck.vz = user.vz;
        puck.vy = 0;
      } else {
        const pop = dive ? 12.5 : cpu ? 4.8 : 8.5;
        const fwd = dive ? 4.2 : cpu ? -2.2 : 2.8;
        noteRelease("poke", user);
        launchPuck(
          holder,
          fx * fwd + lx * side * pop,
          fz * fwd + lz * side * pop,
          dive ? 0.7 : cpu ? 0.22 : 0.4,
        );
      }
      // Non-goalie victim. Fall is tumble; twist is tumbleSpin. A fall does not
      // change these stun/struck numbers. A diving CPU uses the dive outcome
      // with weaker numbers. A standing CPU poke never falls and never spins.
      if (dive && user.kind !== "goalie") {
        applyDivePokeVictim(holder, user, cpu ? CPU_DIVE_POKE : USER_DIVE_POKE);
      } else if (cpu) {
        holder.stun = 0.24;
        holder.struck = 0.16;
        holder.tumble = 0;
        holder.tumbleSpin = 0;
      } else if (dive) {
        applyDivePokeVictim(holder, user, USER_DIVE_POKE);
      } else {
        holder.stun = 0.4;
        holder.struck = 0.4;
        if (simRand() < 0.15) {
          holder.tumble = simRand() < 0.5 ? 1 : -1;
          holder.tumbleSpin = 0;
        } else {
          holder.tumble = 0;
          holder.tumbleSpin = impactTumbleSpin(holder, user, POKE_ABSORB_SPIN);
        }
      }
      if (skillSweepPoke && user.id === world.userId) skillSweepBat = true;
      world.lastPass = world.time;
      if (userSteal) {
        world.lastPassTo = null;
        world.oneTimerArmed = false;
        world.oneTimerSlap = false;
        world.oneTimerPass = false;
        world.oneTimerSaucer = false;
      }
      if (cpu || goaliePoke) {
        world.lastPassTo = null;
        world.lastPasser = null;
        world.oneTimerArmed = false;
        world.oneTimerSlap = false;
        world.oneTimerPass = false;
        world.oneTimerSaucer = false;
        stickLooseUntil = world.time + (dive ? 0.26 : 0.3);
        stickLooseBy = user.id;
        stickLooseFrom = holder.id;
      }
    }
    sweepDive(carrierHandled ? holder.id : null);
    return;
  }
  if (user.dive > 0) {
    // Dive can knock a loose puck. It never takes possession.
    // Players in the dive volume are hit even when the puck is not.
    if (user.kind !== "goalie" && dive && user.poke > 0) {
      const dLoose = Math.hypot(blade.x - puck.x, blade.z - puck.z);
      const bodyLoose = Math.hypot(user.x - puck.x, user.z - puck.z);
      const aheadLoose = (puck.x - user.x) * fx + (puck.z - user.z) * fz;
      if (
        (dLoose < DIVE_POKE_BLADE || bodyLoose < DIVE_POKE_BODY) &&
        aheadLoose > -0.85 &&
        (flatDiveSkater(user) ? !puckClearsFlatDive(user, puck.y) : puck.y < LOOSE_BODY_MAX_Y) &&
        !glassRideLive()
      ) {
        notePuckCollision(
          user,
          puck.y,
          true,
          flatDiveSkater(user) ? puckVolumeMaxY(user) : LOOSE_BODY_MAX_Y,
          "xz_distance",
        );
        knockLooseLikeStrip(user, true);
      }
    }
    sweepDive(null);
    return;
  }
  if (user.id !== world.userId && userJustReleasedPuck()) return;
  // A post slide flares the stick for the mesh. That pose must not cover the
  // puck here; tryDefendPost is the save, and a miss still hits iron.
  if (user.kind === "goalie") {
    const end = goalieOwnEnd(user);
    if (shotAtThisNet(end) && puck.vx * end > 4.5) return;
  }
  let d = Math.hypot(blade.x - puck.x, blade.z - puck.z);
  if (userControlsGoalie(user)) {
    const hand = goalieBlockerHand(user);
    d = Math.min(d, Math.hypot(hand.x - puck.x, hand.z - puck.z));
  }
  const dBody = Math.hypot(user.x - puck.x, user.z - puck.z);
  const pokeReach = userControlsGoalie(user) ? GOALIE_STICK_LEN + 0.2 : 0.95 * (stance ? 1.35 : 1);
  const bladeHit = user.poke > 0 && d < pokeReach && puck.y < BLADE_POKE_MAX_Y;
  const throughBody =
    user.id === world.userId &&
    user.kind !== "goalie" &&
    !liveShotFlight() &&
    dBody < user.radius * 1.35 &&
    puck.y < LOOSE_BODY_MAX_Y;
  if (skillSweepPoke && user.id === world.userId && user.poke > 0 && sweepLooseContact(user)) {
    if (glassRideLive()) return;
    if (!skillSweepBat) {
      skillSweepBat = true;
      notePuckCollision(user, puck.y, true, BLADE_POKE_MAX_Y, "xz_distance");
      const { fx, fz } = heading(user.yaw);
      noteRelease("poke", user);
      puck.vx = fx * 8.2;
      puck.vz = fz * 8.2;
      puck.vy = 0.18;
      world.lastPass = world.time;
      world.lastPasser = user.id;
      world.lastPassTo = null;
    }
    return;
  }
  // X pokes at a loose puck. It knocks the puck and does not take it.
  if (user.id === world.userId && user.poke > 0) {
    if (bladeHit) {
      failShootoutGoaliePoke(user);
      notePuckCollision(user, puck.y, true, BLADE_POKE_MAX_Y, "xz_distance");
      knockLooseLikeStrip(user, false);
    }
    return;
  }
  if ((bladeHit || throughBody) && !glassRideLive()) {
    if (shootoutBlocksPuckPlay()) return;
    failShootoutGoaliePoke(user);
    if (world.time < stickLooseUntil && (user.id !== world.userId || user.id === stickLooseFrom))
      return;
    const bladeSnap = stickBlade(user);
    if (segmentHitsCage(puck.x, puck.z, bladeSnap.x, bladeSnap.z)) return;
    notePuckCollision(
      user,
      puck.y,
      true,
      bladeHit ? BLADE_POKE_MAX_Y : LOOSE_BODY_MAX_Y,
      "xz_distance",
    );
    noteUserPossession(user.id);
    puck.owner = user.id;
    const livePass =
      world.lastPassTo === user.id &&
      world.time - world.lastPass < 2.2 &&
      world.lastShoot < world.lastPass;
    noteControl(user, livePass ? "receive" : "play");
    if (livePass) noteChainReception(user);
    if (!livePass) maybeLoadedSlap(user);
  }
}

function rushCounts(side: "home" | "away"): { attackers: number; defenders: number } {
  const attack = attackDir(side);
  const netX = attack * GOAL_LINE_X;
  const px = world.puck.x;
  let attackers = 0;
  let defenders = 0;
  for (const s of world.skaters) {
    if (s.kind === "goalie") continue;
    const toNet = (netX - s.x) * attack;
    if (s.side === side) {
      if (toNet > -1.5 && toNet < 22 && (s.x - px) * attack > -9) attackers++;
    } else if (toNet > 0.4 && (s.x - px) * attack > -1.2 && toNet < 20) {
      defenders++;
    }
  }
  return { attackers, defenders };
}

/**
 * Screen strength on the shooter-to-mouth lane (0–1).
 * Qualifying skater = within 1 m lateral, t ∈ (0.08, 0.92).
 * Strength is 1 when the closest such skater is near the defending goalie
 * (or the mouth), tapering to 0 when the traffic is far up ice.
 */
function shotLaneScreenStrength(): number {
  if (world.lastShooter === null) return 0;
  if (world.lastPass > world.lastShoot) return 0;
  if (world.time - world.lastShoot > 3.2) return 0;
  const shooter = world.skaters[world.lastShooter];
  if (!shooter) return 0;
  const netX = attackDir(shooter.side) * GOAL_LINE_X;
  const dx = netX - shooter.x;
  const dz = -shooter.z;
  const span2 = dx * dx + dz * dz;
  if (span2 < 1) return 0;

  let goalie: Skater | undefined;
  for (const s of world.skaters) {
    if (s.kind === "goalie" && s.side !== shooter.side) {
      goalie = s;
      break;
    }
  }
  const refX = goalie ? goalie.x : netX;
  const refZ = goalie ? goalie.z : 0;

  let minDist = Infinity;
  let found = false;
  for (const s of world.skaters) {
    if (s.id === shooter.id || s.kind === "goalie") continue;
    const t = ((s.x - shooter.x) * dx + (s.z - shooter.z) * dz) / span2;
    if (t < 0.08 || t > 0.92) continue;
    const lx = shooter.x + dx * t;
    const lz = shooter.z + dz * t;
    if (Math.hypot(s.x - lx, s.z - lz) > 1) continue;
    found = true;
    const d = Math.hypot(s.x - refX, s.z - refZ);
    if (d < minDist) minDist = d;
  }
  if (!found) return 0;

  // Full effect ≤ 4.5 m from the goalie, zero ≥ 14 m
  const FULL = 4.5;
  const ZERO = 14;
  if (minDist <= FULL) return 1;
  if (minDist >= ZERO) return 0;
  return (ZERO - minDist) / (ZERO - FULL);
}

export function defendersInLane(shooter: Skater): number {
  const attack = attackDir(shooter.side);
  const netX = attack * GOAL_LINE_X;
  const dx = netX - shooter.x;
  const dz = -shooter.z;
  const span2 = dx * dx + dz * dz;
  if (span2 < 1) return 0;
  let n = 0;
  for (const s of world.skaters) {
    if (s.side === shooter.side || s.kind === "goalie") continue;
    const t = ((s.x - shooter.x) * dx + (s.z - shooter.z) * dz) / span2;
    if (t < 0.08 || t > 0.92) continue;
    const lx = shooter.x + dx * t;
    const lz = shooter.z + dz * t;
    if (Math.hypot(s.x - lx, s.z - lz) < 1.45) n++;
  }
  return n;
}

const DEKE_COMMIT_S = 0.45;
const DEKE_COMMIT_REACH = 2.4;
const DEKE_MISS_PAST = 1.05;
const DEKE_MISS_WIDE = 1.15;

type DekeCommit = {
  until: number;
  deker: number;
  ox: number;
  oz: number;
  fx: number;
  fz: number;
  freeze: boolean;
};

const dekeCommit = new Map<number, DekeCommit>();

function dekeCommitOf(id: number): DekeCommit | null {
  const c = dekeCommit.get(id);
  if (!c) return null;
  if (world.time >= c.until) {
    dekeCommit.delete(id);
    return null;
  }
  return c;
}

function dekeCommitBlocks(id: number | null): boolean {
  if (id === null) return false;
  return dekeCommitOf(id) !== null;
}

function distToSegment(
  px: number,
  pz: number,
  ax: number,
  az: number,
  bx: number,
  bz: number,
): number {
  const abx = bx - ax;
  const abz = bz - az;
  const ab2 = abx * abx + abz * abz;
  let t = 0;
  if (ab2 > 1e-8) t = ((px - ax) * abx + (pz - az) * abz) / ab2;
  if (t < 0) t = 0;
  else if (t > 1) t = 1;
  return Math.hypot(px - (ax + abx * t), pz - (az + abz * t));
}

function disarmDekeBite(s: Skater): void {
  s.poke = 0;
  s.dive = 0;
  if (s.hit > 0) {
    s.hit = 0;
    endCheckSwing(s.id);
  }
}

function dekeMissPoint(deker: Skater, c: DekeCommit, s: Skater): { x: number; z: number } {
  const relX = s.x - deker.x;
  const relZ = s.z - deker.z;
  const along = relX * c.fx + relZ * c.fz;
  const lat = relX * c.ox + relZ * c.oz;
  const wantAlong = Math.max(DEKE_MISS_PAST, along + 0.4);
  const wantLat = Math.max(DEKE_MISS_WIDE, lat);
  return {
    x: deker.x + c.fx * wantAlong + c.ox * wantLat,
    z: deker.z + c.fz * wantAlong + c.oz * wantLat,
  };
}

function commitDekeDefenders(
  user: Skater,
  fx: number,
  fz: number,
  lx: number,
  lz: number,
  side: number,
): void {
  const ox = -lx * side;
  const oz = -lz * side;
  const near: { s: Skater; d: number }[] = [];
  for (const s of world.skaters) {
    if (s.id === user.id || s.side === user.side || s.kind === "goalie") continue;
    const dx = s.x - user.x;
    const dz = s.z - user.z;
    const d = Math.hypot(dx, dz);
    if (d > DEKE_COMMIT_REACH) continue;
    if (dx * fx + dz * fz <= 0.05) continue;
    near.push({ s, d });
  }
  near.sort((a, b) => a.d - b.d);
  dekeCommit.clear();
  const until = world.time + DEKE_COMMIT_S;
  for (const { s, d } of near.slice(0, 2)) {
    const c: DekeCommit = { until, deker: user.id, ox, oz, fx, fz, freeze: false };
    const miss = dekeMissPoint(user, c, s);
    const body = user.radius + s.radius;
    const through = distToSegment(user.x, user.z, s.x, s.z, miss.x, miss.z) < body;
    const closing = s.vx * (user.x - s.x) + s.vz * (user.z - s.z);
    const soon = d < body + 0.45 && closing > 0;
    c.freeze = through || soon || d < body;
    dekeCommit.set(s.id, c);
    disarmDekeBite(s);
    if (c.freeze) {
      s.stun = Math.max(s.stun, DEKE_COMMIT_S);
      s.vx = 0;
      s.vz = 0;
    }
  }
}

function applyDeke(user: Skater): void {
  if (periodEndLive()) return;
  const { fx, fz } = heading(user.yaw);
  const lx = -fz;
  const lz = fx;
  const side = user.z >= 0 ? 1 : -1;
  commitDekeDefenders(user, fx, fz, lx, lz, side);
}

function tickDeke(user: Skater, _dt: number): void {
  if (world.puck.owner !== user.id) return;
  const spot = stickBlade(user);
  world.puck.x = spot.x;
  world.puck.z = spot.z;
  world.puck.y = PUCK_Y;
  world.puck.vx = user.vx;
  world.puck.vz = user.vz;
  world.puck.vy = 0;
}

function spillCheckedPuck(s: Skater, hitter?: Skater): void {
  const { fx, fz } = heading(s.yaw);
  let vx = fx * 3.2 + s.vx * 0.35 + (simRand() - 0.5) * 6.5;
  let vz = fz * 3.2 + s.vz * 0.35 + (simRand() - 0.5) * 6.5;
  let vy = 0.85 + simRand() * 0.7;
  if (hitter) {
    const { fx: hx, fz: hz } = heading(hitter.yaw);
    const lx = -hz;
    const lz = hx;
    const side = Math.sign((s.x - hitter.x) * lx + (s.z - hitter.z) * lz) || (s.z >= 0 ? 1 : -1);
    vx = hx * 4.6 + lx * side * (8.6 + simRand() * 3.4) + s.vx * 0.12;
    vz = hz * 4.6 + lz * side * (8.6 + simRand() * 3.4) + s.vz * 0.12;
    vy = 1.18 + simRand() * 0.72;
    noteRelease("check", hitter);
  }
  launchPuck(s, vx, vz, vy);
  world.lastPass = world.time;
  world.lastPassTo = null;
  if (world.lastPasser === s.id) world.lastPasser = null;
}

export function whiffHot(): boolean {
  return world.time < world.whiffUntil;
}

function goalieInStickRange(user: Skater): Skater | undefined {
  const { fx, fz } = heading(user.yaw);
  let best: Skater | undefined;
  let bestD = 2.55;
  for (const s of world.skaters) {
    if (s.kind !== "goalie" || s.side === user.side) continue;
    const dx = s.x - user.x;
    const dz = s.z - user.z;
    const d = Math.hypot(dx, dz);
    const ahead = dx * fx + dz * fz;
    if (d < bestD && ahead > -0.85) {
      bestD = d;
      best = s;
    }
  }
  return best;
}

function bumpCreasePoke(g: Skater): void {
  if (!world.stoppage) return;
  world.creasePokeN += 1;
  world.creasePokeGoalie = g.id;
}

let userCheckOpen = true;
let userCheckDowns = 0;
const userCheckSkaters = new Set<number>();
const userCheckRefs = new Set<Referee>();
const userCheckSpared = new Set<Skater | Referee>();

function beginUserCheck(): void {
  userCheckOpen = true;
  userCheckDowns = 0;
  userCheckSkaters.clear();
  userCheckRefs.clear();
  userCheckSpared.clear();
  const u = world.skaters[world.userId];
  if (u) armCheckSwing(u);
}

/** Screen-up along the rink. Same sign World uses so the attack net stays at the top. */
function screenUpSign(): 1 | -1 {
  if (useGame.getState().clockMode === "drill") return 1;
  const so = world.shootout;
  if (so && so.attempts.length > 0) {
    const attempt = so.attempts[so.attempts.length - 1];
    if (attempt) {
      const atk = attempt.side === "home" ? world.homeAttack : -world.homeAttack;
      return atk >= 0 ? 1 : -1;
    }
  }
  const homeUp: 1 | -1 = world.homeAttack > 0 ? 1 : -1;
  if (cpuScrimmageWatchOn()) return homeUp === 1 ? -1 : 1;
  return homeUp;
}

/** Home goalie's net is the end at the top of the screen. */
function userGoalieNetAtTop(): boolean {
  const net: 1 | -1 = defendDir("home") >= 0 ? 1 : -1;
  return net === screenUpSign();
}

/** Left triggers are the hand on the left of the screen. Top-net swaps glove and blocker. */
function goalieButtonHand(leftSide: boolean): "glove" | "blocker" {
  const gloveOnLeft = !userGoalieNetAtTop();
  if (leftSide) return gloveOnLeft ? "glove" : "blocker";
  return gloveOnLeft ? "blocker" : "glove";
}

function goalieHandZ(s: Skater, hand: "glove" | "blocker"): 1 | -1 {
  const blocker: 1 | -1 = attackDir(s.side) > 0 ? 1 : -1;
  return hand === "blocker" ? blocker : blocker === 1 ? -1 : 1;
}

const goalieHandSave = new Map<
  number,
  { pose: "goalieGloveSave" | "goalieBlockerSave"; until: number }
>();

export function goalieHandSavePose(s: Skater): "goalieGloveSave" | "goalieBlockerSave" | null {
  const rec = goalieHandSave.get(s.id);
  if (!rec) return null;
  if (world.time > rec.until) {
    goalieHandSave.delete(s.id);
    return null;
  }
  return rec.pose;
}

function goalieHandContactsPuck(g: Skater, hand: "glove" | "blocker"): boolean {
  const puck = world.puck;
  if (puck.owner === g.id) return false;
  if (puck.owner !== null) {
    const holder = world.skaters[puck.owner];
    if (!holder || holder.side === g.side) return false;
  }
  const side = goalieHandZ(g, hand);
  if ((puck.z - g.z) * side < -0.15) return false;
  if (Math.hypot(puck.x - g.x, puck.z - g.z) > 1.45) return false;
  if (hand === "glove") return puck.y > 0.35 && puck.y < GOAL_H - 0.02;
  return puck.y < GOALIE_CORNER_Y0;
}

function userGoalieHandSave(user: Skater, hand: "glove" | "blocker", dive: boolean): void {
  if (dive) {
    if (user.dive <= 0) {
      user.dive = 1.5;
      const z = goalieHandZ(user, hand);
      user.vx = 0;
      user.vz = z * 7.5;
      goalieDiveSave.set(
        user.id,
        hand === "glove" ? "goalieDivingGloveSave" : "goalieDivingStickSave",
      );
    }
  } else {
    goalieHandSave.set(user.id, {
      pose: hand === "glove" ? "goalieGloveSave" : "goalieBlockerSave",
      until: world.time + 0.4,
    });
  }
  if (!goalieHandContactsPuck(user, hand)) return;
  const end: 1 | -1 = defendDir(user.side) >= 0 ? 1 : -1;
  applyGoalieSave(
    user,
    world.puck,
    0.7,
    end * GOAL_LINE_X - end * 0.8,
    hand === "glove",
    false,
    hand === "blocker",
  );
  user.poke = 0;
  if (shootoutUserGoalie(user)) failShootoutGoaliePoke(user);
}

/** Dive toward the stick or the glove. Velocity first, otherwise the puck. */
function startGoalieDiveSave(user: Skater): void {
  if (user.dive > 0) return;
  user.dive = 1.5;
  let dx = user.vx;
  let dz = user.vz;
  if (Math.hypot(dx, dz) < 0.35) {
    dx = world.puck.x - user.x;
    dz = world.puck.z - user.z;
  }
  const pose = goalieDivePoseFor(user, dx, dz);
  const hand = pose === "goalieDivingGloveSave" ? "glove" : "blocker";
  const z = goalieHandZ(user, hand);
  user.vx = 0;
  user.vz = z * 7.5;
  goalieDiveSave.set(user.id, pose);
  if (!goalieHandContactsPuck(user, hand)) return;
  const end: 1 | -1 = defendDir(user.side) >= 0 ? 1 : -1;
  applyGoalieSave(
    user,
    world.puck,
    0.7,
    end * GOAL_LINE_X - end * 0.8,
    hand === "glove",
    false,
    hand === "blocker",
  );
  user.poke = 0;
  if (shootoutUserGoalie(user)) failShootoutGoaliePoke(user);
}

/** LT/RT stay the standing saves. LB is back skate. RB is the diving save. */
function stepUserGoaliePads(user: Skater, act: Actions): void {
  if (user.kind !== "goalie" || world.puck.owner === user.id) {
    if (user.dive > 1 && !act.rbDown) user.dive = 0.95;
    return;
  }
  if (act.rbEdge) {
    startGoalieDiveSave(user);
  } else if (act.ltEdge || act.rtEdge) {
    userGoalieHandSave(user, goalieButtonHand(act.ltEdge && !act.rtEdge), false);
  } else if (act.ltDown || act.rtDown) {
    const hand = goalieButtonHand(act.ltDown && !act.rtDown);
    goalieHandSave.set(user.id, {
      pose: hand === "glove" ? "goalieGloveSave" : "goalieBlockerSave",
      until: world.time + 0.4,
    });
  }
  if (user.dive > 1 && !act.rbDown) user.dive = 0.95;
}

/** Y, and a Skill Stick stick-up or pull-back with no puck. A sideways push pokes instead. Stoppage is the frozen-puck check. */
/** Y check and dive stay on during the period-end skate, even if the user still has the puck. */
function skatePeriodEndContact(
  user: Skater,
  act: Actions,
  wings: boolean,
  mag: number,
  wx: number,
  wz: number,
): void {
  if (user.kind !== "goalie") {
    const yHit = act.yEdge;
    if (!yHit) armSkillStickHit(user, act, false);
    finishSkillStickHit(user, yHit);
  }
  if (world.puck.owner !== user.id && (act.xEdge || act.xTap) && world.lastShoot !== world.time) {
    user.poke = Math.max(user.poke, 0.34);
    if (user.kind === "goalie") armUserGoaliePokePose(user);
  }
  if (user.kind === "goalie") {
    if (act.yEdge) pressUserCheck(user);
    stepUserGoaliePads(user, act);
    return;
  }
  const diveDown = wings ? act.rbDown : act.rtDown;
  const diveEdge = wings ? act.rbEdge : act.rtEdge;
  if (diveEdge && user.dive <= 0) {
    user.poke = 0.52;
    user.dive = 1.5;
  } else if (user.dive > 1 && !diveDown) {
    user.dive = 0.95;
  }
}

function pressUserCheck(user: Skater): void {
  if (world.stoppage) {
    user.hit = 0.55;
    beginUserCheck();
    const g = goalieInStickRange(user);
    if (g) bumpCreasePoke(g);
    return;
  }
  user.hit = 0.42;
  beginUserCheck();
  if (cpuAttacking()) world.whiffPending = true;
}

function keepSkillHitFacing(user: Skater): void {
  if (skillHitYaw === null) return;
  if (user.hit <= 0) {
    skillHitYaw = null;
    return;
  }
  user.yaw = skillHitYaw;
}

/**
 * Right stick in the camera basis skating already uses.
 * Stick up with camFx 1 and camFz 0 is world +X.
 * atan2(-x, -z) matches heading(): that stick-up case is yaw -PI/2, heading +X.
 * Stick right (aimX 1) with camRx 0 and camRz 1 is world +Z.
 */
function stickPushYaw(act: Actions): number | null {
  const x = world.camRx * act.aimX + world.camFx * act.aimY;
  const z = world.camRz * act.aimX + world.camFz * act.aimY;
  if (Math.hypot(x, z) < 1e-4) return null;
  return Math.atan2(-x, -z);
}

/**
 * Mark one defensive right-stick push that is a body check. Does not swing yet.
 * Live play sends a sideways push to skillStickSweep instead.
 * Stoppage still arms any direction, including sideways.
 * The aim uses the camera basis skating already uses.
 */
function armSkillStickHit(user: Skater, act: Actions, hasPuck: boolean): void {
  if (!skillRsRising) return;
  if (useGame.getState().controlProfile !== "stick") return;
  if (hasPuck || user.kind === "goalie") return;
  const yaw = stickPushYaw(act);
  if (yaw === null) return;
  skillHitPush = true;
  skillHitYaw = yaw;
}

/** Y wins the frame. Otherwise the armed stick push throws that same check. */
function finishSkillStickHit(user: Skater, yAlready: boolean): void {
  if (yAlready) {
    skillHitYaw = null;
    pressUserCheck(user);
    return;
  }
  if (!skillRsRising || !skillHitPush || skillHitYaw === null) return;
  user.yaw = skillHitYaw;
  pressUserCheck(user);
}

/**
 * Skill Stick, no puck, not the goalie: hold RB and one right-stick push.
 * Same 0.36 crossing as the hit. Any direction, including stick-up.
 * A sideways push with no RB is skillStickSweep, not this.
 */
function skillStickPokePush(user: Skater, act: Actions): boolean {
  if (!act.rbDown || !skillRsRising) return false;
  if (useGame.getState().controlProfile !== "stick") return false;
  if (user.kind === "goalie" || world.puck.owner === user.id) return false;
  return stickPushYaw(act) !== null;
}

/**
 * Skill Stick, no puck, not the goalie: one sideways push, no RB.
 * Forehand and backhand only. Stick-up stays the body check.
 * Faces along that stick direction and uses the X poke, so the blade can
 * knock a carried puck free. It does not arm the check.
 */
function skillStickSweep(user: Skater, act: Actions): boolean {
  if (!skillRsRising) return false;
  if (useGame.getState().controlProfile !== "stick") return false;
  if (user.kind === "goalie" || world.puck.owner === user.id) return false;
  const sec = skillSector(act.aimX, act.aimY);
  if (sec !== "fore" && sec !== "back") return false;
  return stickPushYaw(act) !== null;
}

/**
 * Loose puck on the blade, or in a narrow lane along the stick.
 * The lane is shorter and tighter than a body check.
 */
function sweepLooseContact(user: Skater): boolean {
  const puck = world.puck;
  if (puck.y >= BLADE_POKE_MAX_Y) return false;
  const blade = stickBlade(user);
  if (Math.hypot(blade.x - puck.x, blade.z - puck.z) < 0.95) return true;
  const { fx, fz } = heading(user.yaw);
  const dx = puck.x - user.x;
  const dz = puck.z - user.z;
  const ahead = dx * fx + dz * fz;
  const lat = Math.abs(dx * fz - dz * fx);
  return ahead > 0.3 && ahead < 1.75 && lat < 0.45;
}

function faceSkillStickPoke(user: Skater, act: Actions): void {
  const yaw = stickPushYaw(act);
  if (yaw === null) return;
  skillPokeYaw = yaw;
  user.yaw = skillPokeYaw;
}

function keepSkillPokeFacing(user: Skater): void {
  if (user.poke <= 0) {
    skillPokeYaw = null;
    skillSweepPoke = false;
    skillSweepBat = false;
    return;
  }
  if (skillPokeYaw === null) return;
  if (user.hit > 0) return;
  user.yaw = skillPokeYaw;
}

const CHECK_PAD = 0.22;
const CHECK_LAT = 0.5;
const CHECK_CLOSE_S = 0.12;
const CHECK_CLOSE_V = 3.2;
const CHECK_KEEP_FWD = 0.7;
const CHECK_KEEP_LAT = 0.85;
const CHECK_RECOIL = 0.6;
const CHECK_POSE = 0.22;
// User body checks. CPU stays on checkSpot (bodies + CHECK_PAD, about 1.06 m).
// Struck used to fall at 1/s for everyone. A tumble set stun 1.45 (goalie 1.55),
// struck 1.68, tumble ±(0.85..1.3), tumbleSpin 0. An absorb set stun 1.2
// (goalie 1.55), struck 1.25 (goalie 1.7), tumble 0, tumbleSpin ±(0.85..1.3).
// decayGoalieDown clears a goalie tumble at struck
// <= 0.14. A referee absorbed first (struck 1.25), restarted at 1.68 with a
// tumble when that crossed 0.2, and cleared both at struck <= 0.1, on that same
// 1/s clock (about 2.63 s, longer than a skater tumble, which is up around 1.58 s).
// checkedCyclePose is absorb (tumble 0, struck > 0.2), knockout until struck
// falls through TUMBLE_STRIKE * (1 - TUMBLE_UP) (about 0.466), then recover until
// struck <= 0.1. User, CPU, chain, and close-step checks skipped struck > 0.45,
// so knockout and the first instant of recover could not be hit again.
// User reach is 1.5 with or without backskate, lateral 0.9, ahead -0.2
// (-0.25 while backskating), cap 1.7.
// The 0.12 s close adds up to 0.384 and never passes that cap. CPU reach is the
// two radii plus CHECK_PAD, lateral half the radii. A celebration did not change it.
// The skip is now only CHECK_REHIT_S after the strike opens, so the rest of the
// get-up stays hittable for skaters, goalies, and referees. A hit that lands
// during absorb restarts that absorb strike. A hit during knockout or recover
// restarts at the knockout strike (the first goalieGetUp frame when tumbling).
// A referee hit during any of those poses goes back to absorb, then knockout,
// then recover. Referee struck falls at REF_CHECK_RATE. For CELEB_CHECK_WINDOW
// after a goal, a celebrating opponent uses the wider user reach below.
const USER_CHECK_REACH = 1.75;
const USER_CHECK_LAT = 0.5;
const USER_CHECK_AHEAD = -0.2;
const USER_CHECK_CAP = 1.95;
const CHECK_REHIT_S = 0.3;
const REF_CHECK_RATE = 2.2;
const CELEB_CHECK_WINDOW = 2;
const CELEB_CHECK_REACH = 3.6;
const CELEB_CHECK_LAT = 1.8;
const CELEB_CHECK_AHEAD = -1.2;
const CELEB_CHECK_CAP = 3.6;
const checkCloseLeft = new Map<number, number>();
/** Hit value at the start of this check. Elapsed time is that value minus s.hit. */
const shoulderCheckArmed = new Map<number, number>();

function noteShoulderCheck(s: Skater): void {
  const prev = shoulderCheckArmed.get(s.id);
  if (prev === undefined || s.hit > prev) shoulderCheckArmed.set(s.id, s.hit);
}

/** Shoulder check 1 for the first 0.12s, then shoulder check 2. */
export function shoulderCheckPose(s: Skater): "shoulderCheck1" | "shoulderCheck2" {
  const armed = shoulderCheckArmed.get(s.id) ?? s.hit;
  return armed - s.hit < SHOULDER_CHECK_LEAD ? "shoulderCheck1" : "shoulderCheck2";
}
const checkAbsorbed = new Set<number>();
// Skaters put here by layDownSkater. Knockout and recover rewind without it.
// Absorb rewinds only for this set, so a poke or faceoff flinch stays a fresh check.
const checkCycleIds = new Set<number>();
// Checked refs stay where they get up through a goal or a finished drill.
export const refStayPut = new WeakSet<Referee>();
/** Absorb is on. The next decay through 0.2 starts the skater tumble clock. */
export const refOnAbsorb = new WeakSet<Referee>();

function armCheckSwing(s: Skater): void {
  checkAbsorbed.delete(s.id);
  checkCloseLeft.set(s.id, CHECK_CLOSE_S);
}

function endCheckSwing(id: number): void {
  checkAbsorbed.delete(id);
  checkCloseLeft.delete(id);
}

function checkSpot(hitterR: number, targetR: number): { reach: number; lateral: number } {
  const bodies = hitterR + targetR;
  return { reach: bodies + CHECK_PAD, lateral: bodies * CHECK_LAT };
}

/** User connect range. The 0.12 s close adds CHECK_CLOSE_V * time left, never past 1.7 m. */
function userCheckMetrics(user: Skater): { reach: number; lateral: number; aheadMin: number } {
  const stance = user.backskate;
  const left = Math.max(0, checkCloseLeft.get(user.id) ?? 0);
  const base = USER_CHECK_REACH;
  return {
    reach: Math.min(USER_CHECK_CAP, base + CHECK_CLOSE_V * left),
    lateral: USER_CHECK_LAT,
    aheadMin: stance ? -0.25 : USER_CHECK_AHEAD,
  };
}

/**
 * Wider user-check reach.
 * A goal whistle uses it on a celebrating opponent for CELEB_CHECK_WINDOW, and on
 * anyone who has raged for the rest of that whistle. Rage used to clear celebrate,
 * which dropped them out of the reach, and the stoppage skip then froze struck.
 * An offside whistle uses the same reach on every opposing skater.
 */
function wideCheckTarget(s: Skater): boolean {
  if (s.id === world.userId) return false;
  const user = world.skaters[world.userId];
  if (!user || s.side === user.side) return false;
  if (world.whistle === "offside") return true;
  if (world.whistle !== "goal") return false;
  if (s.smashKind > 0 || goalRageBusy(s.id)) return true;
  return world.stoppageT < CELEB_CHECK_WINDOW && s.celebrate > 0.05;
}

function checkLane(
  dx: number,
  dz: number,
  fx: number,
  fz: number,
  reach: number,
  lateralGate: number,
  aheadMin = 0,
): { ok: boolean; ahead: number; lateral: number } {
  const ahead = dx * fx + dz * fz;
  const lateral = Math.abs(dx * fz - dz * fx);
  return {
    ok: Math.hypot(dx, dz) < reach && ahead > aheadMin && lateral < lateralGate,
    ahead,
    lateral,
  };
}

function foeNearCheck(s: Skater, left: number): boolean {
  const { fx, fz } = heading(s.yaw);
  const ui = useGame.getState();
  const extra = CHECK_CLOSE_V * left;
  for (const o of world.skaters) {
    if (o.id === s.id || o.side === s.side) continue;
    if (o.kind === "goalie" && !ui.checkGoalies) continue;
    if (checkRecoverImmune(o.struck, o.tumble, o.kind === "goalie", false)) continue;
    const spot = checkSpot(s.radius, o.radius);
    const dx = o.x - s.x;
    const dz = o.z - s.z;
    const near = checkLane(dx, dz, fx, fz, spot.reach + extra, spot.lateral);
    const touching = checkLane(dx, dz, fx, fz, spot.reach, spot.lateral);
    if (near.ok && !touching.ok) return true;
  }
  if (!ui.checkRefs) return false;
  for (const r of refsOnIce()) {
    if (checkRecoverImmune(r.struck, r.tumble, false, true)) continue;
    const spot = checkSpot(s.radius, 0.45);
    const dx = r.x - s.x;
    const dz = r.z - s.z;
    const near = checkLane(dx, dz, fx, fz, spot.reach + extra, spot.lateral);
    const touching = checkLane(dx, dz, fx, fz, spot.reach, spot.lateral);
    if (near.ok && !touching.ok) return true;
  }
  return false;
}

/** Shoulder lean before contact only. Stops on connect; never the old 7.2 through-check. */
function stepCheckClose(s: Skater, dt: number): void {
  if (s.hit <= 0 || checkAbsorbed.has(s.id)) return;
  const left = checkCloseLeft.get(s.id) ?? 0;
  if (left <= 0) return;
  if (!foeNearCheck(s, left)) {
    // User reach spends the 0.12 s window from the swing, even on a whiff.
    if (s.id === world.userId) checkCloseLeft.set(s.id, Math.max(0, left - dt));
    return;
  }
  const step = Math.min(left, dt);
  const { fx, fz } = heading(s.yaw);
  s.x += fx * CHECK_CLOSE_V * step;
  s.z += fz * CHECK_CLOSE_V * step;
  checkCloseLeft.set(s.id, left - step);
}

function solidRunInto(
  ox: number,
  oz: number,
  vx: number,
  vz: number,
  tx: number,
  tz: number,
  gate: number,
): boolean {
  const sp2 = vx * vx + vz * vz;
  if (sp2 < 20.25) return false;
  const sp = Math.sqrt(sp2);
  const dx = tx - ox;
  const dz = tz - oz;
  if ((dx * vx + dz * vz) / sp < -0.08) return false;
  return Math.abs(dx * vz - dz * vx) / sp < gate;
}

function takeChainDown(key: Skater | Referee): boolean {
  if (userCheckSpared.has(key)) return false;
  if (userCheckDowns >= 2 && simRand() >= 0.1) {
    userCheckSpared.add(key);
    return false;
  }
  userCheckDowns += 1;
  return true;
}

/** First connect only: keep most of the forward speed, light lateral damp, small kick back. */
function absorbHitterMomentum(hitter: Skater): void {
  checkCloseLeft.set(hitter.id, 0);
  if (checkAbsorbed.has(hitter.id)) return;
  checkAbsorbed.add(hitter.id);
  const { fx, fz } = heading(hitter.yaw);
  const fwd = hitter.vx * fx + hitter.vz * fz;
  const lat = -hitter.vx * fz + hitter.vz * fx;
  const outFwd = fwd * CHECK_KEEP_FWD - CHECK_RECOIL;
  const outLat = lat * CHECK_KEEP_LAT;
  hitter.vx = fx * outFwd - fz * outLat;
  hitter.vz = fz * outFwd + fx * outLat;
  if (hitter.hit > CHECK_POSE) hitter.hit = CHECK_POSE;
}

function layDownSkater(
  s: Skater,
  fx: number,
  fz: number,
  ivx: number,
  ivz: number,
  tumbleP = 0.45,
  hitter: { x: number; z: number; vx: number; vz: number } | null = null,
): void {
  const rewound = rewindCheckedCycle(s);
  // Spin reads the velocities from the moment of impact, before the shove.
  const absorbSpin = hitter
    ? impactTumbleSpin(s, hitter, s.kind === "goalie" ? REACT_ABSORB_SPIN : CHECK_ABSORB_SPIN)
    : 0;
  if (s.kind === "goalie") {
    const out = attackDir(s.side);
    if (!rewound) s.stun = 1.55;
    s.vx = fx * 11 + ivx * 0.55 + out * 5.2;
    s.vz = fz * 11 + ivz * 0.55;
    s.x += fx * 0.55 + out * 0.42;
    s.z += fz * 0.55;
    s.coverPose = 0;
    s.gloveFlash = 0;
    if (!rewound) {
      if (simRand() < tumbleP) {
        s.struck = TUMBLE_STRIKE;
        s.tumble = (simRand() < 0.5 ? 1 : -1) * (0.85 + simRand() * 0.45);
        s.tumbleSpin = 0;
      } else {
        s.struck = GOALIE_ABSORB_STRIKE;
        s.tumble = 0;
        s.tumbleSpin = absorbSpin;
      }
    }
  } else if (rewound) {
    s.vx = fx * 12 + ivx * 0.45;
    s.vz = fz * 12 + ivz * 0.45;
  } else if (simRand() < tumbleP) {
    s.stun = 1.4;
    s.struck = 1.65;
    s.tumble = simRand() < 0.5 ? 1 : -1;
    s.tumbleSpin = 0;
    s.vx = fx * 12 + ivx * 0.45;
    s.vz = fz * 12 + ivz * 0.45;
  } else {
    s.stun = 1.1;
    s.struck = 1.2;
    s.tumble = 0;
    s.tumbleSpin = absorbSpin;
    s.vx = fx * 12 + ivx * 0.45;
    s.vz = fz * 12 + ivz * 0.45;
  }
  checkCycleIds.add(s.id);
}

/** Same strike clock as tumbleRoot. Pitch caps once u reaches TUMBLE_UP. */
export const TUMBLE_STRIKE = 1.68;
export const TUMBLE_PITCH_MAX = 1.12;
export const TUMBLE_PITCH_RATE = 1.55;
export const TUMBLE_UP = TUMBLE_PITCH_MAX / TUMBLE_PITCH_RATE;
/** Non-tumble receive on a checked skater. Absorb holds while this decays to 0.2. */
const ABSORB_STRIKE = 1.25;
/** Goalie absorb in layDownSkater and the CPU hit. No tumble. */
const GOALIE_ABSORB_STRIKE = 1.7;

/**
 * True only for the opening CHECK_REHIT_S of this strike.
 * Absorb, knockout, and the get-up after that stay hittable.
 * Referee struck falls at REF_CHECK_RATE, so the same real-time lock is a larger drop.
 */
function checkRecoverImmune(
  struck: number,
  tumble: number,
  goalie: boolean,
  ref: boolean,
): boolean {
  if (struck <= 0) return false;
  const open = tumble !== 0 ? TUMBLE_STRIKE : goalie ? GOALIE_ABSORB_STRIKE : ABSORB_STRIKE;
  const rate = ref ? REF_CHECK_RATE : 1;
  return struck > open - CHECK_REHIT_S * rate;
}

/**
 * Live names for a checked body. Same windows as a skater:
 * absorb (tumble 0, struck above 0.2), knockout, then recover.
 */
export function checkedCyclePose(
  struck: number,
  tumble: number,
): "absorb" | "knockout" | "recover" | null {
  if (tumble !== 0 && struck > 0.1) {
    const u = Math.min(1, Math.max(0, 1 - struck / TUMBLE_STRIKE));
    return u >= TUMBLE_UP ? "recover" : "knockout";
  }
  if (tumble === 0 && struck > 0.2) return "absorb";
  return null;
}

function syncCheckCycle(s: Skater): void {
  if (!checkedCyclePose(s.struck, s.tumble)) checkCycleIds.delete(s.id);
}

/** Keep a full fall flag so a rewind plays the same knockdown from the first frame. */
function heldTumble(tumble: number): number {
  const sign = tumble < 0 ? -1 : 1;
  return sign * Math.min(1.3, Math.max(0.85, Math.abs(tumble)));
}

/**
 * True when this body is in the check cycle.
 * knockout and recover are that tumble. absorb counts only after layDownSkater,
 * so a poke or faceoff flinch is still a new check.
 */
function checkCycleLive(s: Skater): boolean {
  if (heldBody(s.id)) return false;
  const brawl = world.lineBrawl;
  if (brawl) {
    for (const p of brawl.pairs) {
      if (p.home === s.id || p.away === s.id) return false;
    }
  }
  const pose = checkedCyclePose(s.struck, s.tumble);
  if (pose === "knockout" || pose === "recover") return true;
  return pose === "absorb" && checkCycleIds.has(s.id);
}

/**
 * Restart the cycle already playing.
 * absorb returns to the absorb strike. knockout and recover return to the
 * knockout strike, which is the first frame of goalieGetUp.
 */
function rewindCheckedCycle(s: Skater): boolean {
  if (!checkCycleLive(s)) return false;
  const pose = checkedCyclePose(s.struck, s.tumble);
  const goalie = s.kind === "goalie";
  if (pose === "absorb") {
    s.stun = goalie ? 1.55 : 1.1;
    s.struck = goalie ? GOALIE_ABSORB_STRIKE : 1.2;
    s.tumble = 0;
  } else {
    s.stun = goalie ? 1.55 : 1.4;
    s.struck = goalie ? TUMBLE_STRIKE : 1.65;
    s.tumble = heldTumble(s.tumble);
    s.tumbleSpin = 0;
  }
  return true;
}

function layDownRef(
  r: Referee,
  fx: number,
  fz: number,
  ivx: number,
  ivz: number,
  hitter: { x: number; z: number; vx: number; vz: number },
): void {
  refStayPut.add(r);
  r.tumbleSpin = impactTumbleSpin(r, hitter, REACT_ABSORB_SPIN);
  r.vx = fx * 11 + ivx * 0.45;
  r.vz = fz * 11 + ivz * 0.45;
  r.pose = "idle";
  r.struck = ABSORB_STRIKE;
  r.tumble = 0;
  refOnAbsorb.add(r);
}

/** Absorb, then the same tumble a knocked-down skater starts, then recover until struck falls through 0.1. */
function advanceCheckedRef(r: Referee, dt: number): void {
  const absorbing = refOnAbsorb.has(r);
  if (r.struck > 0) r.struck = Math.max(0, r.struck - dt * REF_CHECK_RATE);
  if (absorbing && r.tumble === 0 && r.struck <= 0.2) {
    refOnAbsorb.delete(r);
    r.struck = TUMBLE_STRIKE;
    r.tumble = (simRand() < 0.5 ? 1 : -1) * (0.85 + simRand() * 0.45);
    r.tumbleSpin = 0;
    return;
  }
  if (r.tumble !== 0 && r.struck <= 0.1) {
    r.tumble = 0;
    r.tumbleSpin = 0;
    r.struck = 0;
  }
}

function lineBrawlAllowed(): boolean {
  const ui = useGame.getState();
  if (!ui.lineBrawl) return false;
  return ui.clockMode === "roller" || ui.clockMode === "game";
}

function heldBody(id: number): boolean {
  if (world.benchDump?.id === id) return true;
  const b = world.lineBrawl;
  if (!b) return false;
  for (const p of b.pairs) {
    if (p.home === id || p.away === id) return true;
  }
  return false;
}

function tryBenchDump(user: Skater, s: Skater, fx: number, fz: number): boolean {
  if (!lineBrawlAllowed() || world.benchDump || world.lineBrawl) return false;
  if (s.kind === "goalie" || s.side !== "away") return false;
  if (world.puck.owner === s.id) return false;
  if (world.stoppage || world.faceoff) return false;
  const boardZ = -RINK_W / 2;
  const along = s.z - boardZ;
  if (along > 1.22 || along < 0.05) return false;
  if (Math.abs(s.x) > 9.65) return false;
  if (fz > -0.58) return false;
  if (Math.hypot(user.vx, user.vz) < 2.4) return false;
  let landX = s.x + fx * 1.1;
  const gap = Math.abs(landX) < 0.62;
  let landZ = boardZ - 1.2;
  if (gap) landX = Math.max(-0.22, Math.min(0.22, landX));
  else if (landX >= 0) landX = Math.max(0.85, Math.min(9.15, landX));
  else landX = Math.min(-0.85, Math.max(-9.15, landX));
  s.stun = 2.4;
  s.struck = 0.55;
  s.tumble = 1;
  s.vx = 0;
  s.vz = 0;
  s.hit = 0;
  s.yaw = 0;
  s.celebrate = 0;
  world.benchDump = {
    id: s.id,
    t: 0,
    dur: 0.7,
    x0: s.x,
    z0: s.z,
    x1: landX,
    z1: landZ,
    y: 0,
    phase: "fly",
    kind: landX >= 0 ? "help" : "shove",
    gap,
  };
  return true;
}

function beginLineBrawl(): boolean {
  const homeG = world.skaters.filter((s) => s.side === "home" && s.kind === "goalie");
  const awayG = world.skaters.filter((s) => s.side === "away" && s.kind === "goalie");
  const homeS = world.skaters
    .filter((s) => s.side === "home" && s.kind !== "goalie")
    .sort((a, b) => a.x - b.x);
  const awayS = world.skaters.filter((s) => s.side === "away" && s.kind !== "goalie");
  const pairs: BrawlPair[] = [];
  const push = (h: Skater, a: Skater) => {
    pairs.push({
      home: h.id,
      away: a.id,
      ko: false,
      celeb: 0,
      hx: 0,
      hz: 0,
      ax: 0,
      az: 0,
      homeSwing: 0,
      awaySwing: 0,
      homeKind: 0,
      awayKind: 0,
    });
  };
  const remaining = [...awayS];
  for (const h of homeS) {
    let bestI = -1;
    let bestD = Infinity;
    for (let i = 0; i < remaining.length; i++) {
      const a = remaining[i]!;
      const d = Math.hypot(a.x - h.x, a.z - h.z);
      if (d < bestD) {
        bestD = d;
        bestI = i;
      }
    }
    if (bestI >= 0) {
      const a = remaining.splice(bestI, 1)[0];
      if (a) push(h, a);
    }
  }
  if (homeG[0] && awayG[0]) push(homeG[0], awayG[0]);
  if (pairs.length === 0) return false;
  const n = pairs.length;
  const zH = -RINK_W / 2 + 2.35;
  const zA = -RINK_W / 2 + 1.15;
  const span = n <= 1 ? 0 : Math.min(14, (n - 1) * 2.3);
  for (let i = 0; i < n; i++) {
    const x = n === 1 ? 0 : -span / 2 + (span * i) / (n - 1);
    const p = pairs[i]!;
    p.hx = x;
    p.hz = zH;
    p.ax = x;
    p.az = zA;
  }
  const user = world.skaters[world.userId];
  let focus = pairs[0]!.home;
  if (user) {
    let bestD = Infinity;
    for (const p of pairs) {
      if (p.home === user.id) {
        focus = user.id;
        break;
      }
      const h = world.skaters[p.home];
      if (!h) continue;
      const d = Math.hypot(h.x - user.x, h.z - user.z);
      if (d < bestD) {
        bestD = d;
        focus = p.home;
      }
    }
  }
  for (const s of world.skaters) {
    s.vx = 0;
    s.vz = 0;
    s.stun = 0;
    s.struck = 0;
    s.tumble = 0;
    s.hit = 0;
    s.deke = 0;
    s.poke = 0;
    s.dive = 0;
    s.windup = 0;
    s.follow = 0;
    s.celebrate = 0;
    s.coverPose = 0;
  }
  world.lineBrawl = { t: 0, focus, last: 0, lastAt: -10, pairs };
  world.benchDump = null;
  world.stoppage = true;
  world.stoppageT = 0;
  world.faceoff = false;
  world.whistle = "brawl";
  world.goalBank = null;
  world.puck.owner = null;
  world.puck.vx = 0;
  world.puck.vz = 0;
  world.puck.vy = 0;
  world.puck.y = PUCK_Y;
  world.puck.x = 0;
  world.puck.z = -RINK_W / 2 + 4.2;
  clearDelayedOffside();
  poseEveryRef("cover");
  world.userId = focus;
  const ui = useGame.getState();
  ui.setWhistle("brawl");
  ui.setHasPuck(false);
  return true;
}

function focusNextBrawl(fromId: number): void {
  const b = world.lineBrawl;
  if (!b) return;
  const from = world.skaters[fromId];
  let best: BrawlPair | null = null;
  let bestD = Infinity;
  for (const p of b.pairs) {
    if (p.ko || p.home === fromId) continue;
    const h = world.skaters[p.home];
    if (!h || !from) continue;
    const d = Math.hypot(h.x - from.x, h.z - from.z);
    if (d < bestD) {
      bestD = d;
      best = p;
    }
  }
  if (!best) return;
  b.focus = best.home;
  world.userId = best.home;
  b.last = 0;
}

function koBrawlPair(p: BrawlPair): void {
  p.ko = true;
  p.celeb = 0;
  p.awaySwing = 0;
  const home = world.skaters[p.home];
  if (home) {
    home.celebrate = 8;
    home.struck = 0;
    home.tumble = 0;
    home.stun = 0;
  }
  const away = world.skaters[p.away];
  if (away) {
    away.struck = away.kind === "goalie" ? 1.68 : 0.55;
    away.tumble = 1;
    away.celebrate = 0;
    away.stun = 8;
    away.coverPose = 0;
    away.vx = 0;
    away.vz = 0;
  }
  focusNextBrawl(p.home);
}

function stepBenchDump(dt: number): void {
  const d = world.benchDump;
  if (!d) return;
  if (!lineBrawlAllowed()) {
    const s = world.skaters[d.id];
    world.benchDump = null;
    if (s) {
      s.z = Math.max(s.z, -RINK_W / 2 + 0.85);
      s.struck = 1.15;
      s.tumble = 1;
      s.stun = 1.05;
      s.vx = 0;
      s.vz = 0;
    }
    return;
  }
  const s = world.skaters[d.id];
  if (!s) {
    world.benchDump = null;
    return;
  }
  d.t += dt;
  s.vx = 0;
  s.vz = 0;
  s.hit = 0;
  if (d.phase === "fly") {
    const u = Math.min(1, d.t / d.dur);
    const e = u * u * (3 - 2 * u);
    s.x = d.x0 + (d.x1 - d.x0) * e;
    s.z = d.z0 + (d.z1 - d.z0) * e;
    d.y = Math.sin(Math.PI * u) * (BOARD_H + 0.55);
    s.struck = 0.55;
    s.tumble = 0.45 + u * 1.35;
    s.yaw = 0;
    if (u >= 1) {
      if (d.gap && !world.stoppage && !world.faceoff && beginLineBrawl()) return;
      d.phase = "bench";
      d.t = 0;
      d.y = 0.22;
      d.gap = false;
    }
    return;
  }
  if (d.phase === "bench") {
    const wait = d.kind === "help" ? 1.15 : 2.7;
    if (d.kind === "help") {
      const k = Math.min(1, d.t / wait);
      s.x = d.x1;
      s.z = d.z1 + k * 0.45;
      d.y = 0.22 + k * 0.18;
      s.struck = 0.55;
      s.tumble = 1;
    } else {
      s.x = d.x1 + Math.sin(d.t * 8) * 0.28;
      s.z = d.z1 - Math.abs(Math.sin(d.t * 7)) * 0.16;
      d.y = 0.16;
      s.struck = 0.5;
      s.tumble = 1;
    }
    if (d.t >= wait) {
      d.phase = "back";
      d.t = 0;
      d.x0 = s.x;
      d.z0 = s.z;
      d.x1 = Math.max(-9.2, Math.min(9.2, s.x));
      d.z1 = -RINK_W / 2 + 1.15;
    }
    return;
  }
  const backDur = d.kind === "help" ? 0.75 : 1.35;
  const u = Math.min(1, d.t / backDur);
  const e = u * u * (3 - 2 * u);
  s.x = d.x0 + (d.x1 - d.x0) * e;
  s.z = d.z0 + (d.z1 - d.z0) * e;
  d.y = Math.sin(Math.PI * u) * (d.kind === "help" ? BOARD_H * 0.85 : BOARD_H * 0.95);
  s.tumble = 1;
  s.struck = d.kind === "help" ? 0.55 + u * 0.95 : 0.62;
  s.yaw = 0;
  if (u >= 1) {
    s.stun = d.kind === "help" ? 0.35 : 0.95;
    s.struck = d.kind === "help" ? 0.35 : 1.15;
    s.tumble = d.kind === "help" ? 0 : 1;
    s.vx = 0;
    s.vz = 1.1;
    s.z = Math.max(s.z, -RINK_W / 2 + 0.9);
    world.benchDump = null;
  }
}

function stepLineBrawl(dt: number, act: Actions): void {
  const b = world.lineBrawl;
  if (!b) return;
  if (!lineBrawlAllowed()) {
    world.lineBrawl = null;
    world.whistle = null;
    world.stoppage = false;
    useGame.getState().setWhistle(null);
    return;
  }
  b.t += dt;
  if (b.t >= 7) {
    const mid = b.pairs[Math.floor((b.pairs.length - 1) / 2)];
    const mx = mid?.hx ?? 0;
    world.faceX = (mx >= 0 ? 1 : -1) * FACEOFF_NZ_X;
    world.faceZ = -FACEOFF_SPOT_Z;
    world.lineBrawl = null;
    world.benchDump = null;
    resetWorld({ keepScore: true });
    return;
  }
  const focusPair = b.pairs.find((p) => p.home === b.focus && !p.ko);
  if (focusPair && (act.xEdge || act.bEdge)) {
    const use: 1 | 2 = act.xEdge && act.bEdge ? (b.last === 1 ? 2 : 1) : act.xEdge ? 1 : 2;
    focusPair.homeKind = use === 1 ? 0 : 1;
    focusPair.homeSwing = 1;
    if (b.last !== 0 && b.last !== use && world.time - b.lastAt < 0.5) {
      b.last = 0;
      koBrawlPair(focusPair);
    } else {
      b.last = use;
      b.lastAt = world.time;
    }
  }
  const k = Math.min(1, 9 * dt);
  for (const p of b.pairs) {
    p.homeSwing = Math.max(0, p.homeSwing - dt * 2.6);
    p.awaySwing = Math.max(0, p.awaySwing - dt * 2.6);
    const home = world.skaters[p.home];
    const away = world.skaters[p.away];
    if (p.ko) {
      if (home && p.homeSwing > 0.08) {
        home.x += (p.hx - home.x) * k;
        home.z += (p.hz - home.z) * k;
        home.yaw = 0;
        home.vx = 0;
        home.vz = 0;
        home.struck = 0;
        home.tumble = 0;
        home.celebrate = 0;
        home.hit = 0;
      } else if (home) {
        p.celeb += dt;
        const ang = p.celeb * 2.15;
        home.x = p.hx + Math.cos(ang) * 1.05;
        home.z = p.hz + Math.sin(ang) * 1.05;
        home.yaw = Math.atan2(Math.sin(ang), -Math.cos(ang));
        home.stride += dt * 10;
        home.celebrate = 8;
        home.vx = 0;
        home.vz = 0;
        home.struck = 0;
        home.tumble = 0;
        home.hit = 0;
        home.stun = 0;
      }
      if (away) {
        away.x = p.ax;
        away.z = p.az;
        away.vx = 0;
        away.vz = 0;
        away.struck = away.kind === "goalie" ? 1.68 : 0.55;
        away.tumble = away.tumble || 1;
        away.coverPose = 0;
        away.celebrate = 0;
        away.yaw = Math.PI;
      }
      continue;
    }
    if (home) {
      home.x += (p.hx - home.x) * k;
      home.z += (p.hz - home.z) * k;
      home.yaw = 0;
      home.vx = 0;
      home.vz = 0;
      home.struck = 0;
      home.tumble = 0;
      home.stun = 0;
      home.celebrate = 0;
      home.hit = 0;
      if (p.home !== b.focus && p.homeSwing <= 0.02 && simRand() < dt * 1.7) {
        p.homeKind = simRand() < 0.55 ? 0 : 1;
        p.homeSwing = 1;
      }
    }
    if (away) {
      away.x += (p.ax - away.x) * k;
      away.z += (p.az - away.z) * k;
      away.yaw = Math.PI;
      away.vx = 0;
      away.vz = 0;
      away.struck = 0;
      away.tumble = 0;
      away.stun = 0;
      away.celebrate = 0;
      if (p.awaySwing <= 0.02 && simRand() < dt * 1.7) {
        p.awayKind = simRand() < 0.55 ? 0 : 1;
        p.awaySwing = 1;
      }
    }
  }
  const paired = new Set<number>();
  for (const p of b.pairs) {
    paired.add(p.home);
    paired.add(p.away);
  }
  let extra = 0;
  for (const s of world.skaters) {
    if (paired.has(s.id)) continue;
    const tz = 2.2 + (extra % 5) * 1.35;
    extra++;
    s.x += (Math.max(-8, Math.min(8, s.x)) - s.x) * k;
    s.z += (tz - s.z) * k;
    s.vx = 0;
    s.vz = 0;
    s.yaw = s.side === "home" ? 0 : Math.PI;
    s.hit = 0;
    s.celebrate = 0;
  }
  world.puck.owner = null;
  world.puck.vx = 0;
  world.puck.vz = 0;
  world.puck.vy = 0;
  const watchZ = RINK_W / 2 - 2.2;
  const refs =
    useGame.getState().clockMode === "game"
      ? [
          { r: world.ref, x: -7.2 },
          { r: world.ref2, x: -2.4 },
          { r: world.ref3, x: 2.4 },
          { r: world.ref4, x: 7.2 },
        ]
      : [
          { r: world.ref, x: -6.2 },
          { r: world.ref2, x: 6.2 },
        ];
  for (const spot of refs) {
    const r = spot.r;
    r.pose = "cover";
    r.poseT += dt;
    r.vx = 0;
    r.vz = 0;
    r.struck = 0;
    r.tumble = 0;
    refOnAbsorb.delete(r);
    r.x += (spot.x - r.x) * Math.min(1, 4 * dt);
    r.z += (watchZ - r.z) * Math.min(1, 4 * dt);
    r.yaw = turnToward(r.yaw, -r.x, -RINK_W / 2 + 1.7 - r.z, 6, dt);
  }
}

function applyUserHit(user: Skater): boolean {
  if (!userCheckOpen) return userCheckDowns > 0;
  const { fx, fz } = heading(user.yaw);
  const ui = useGame.getState();
  const stance = user.backskate;
  const band = userCheckMetrics(user);
  const tumbleP = 0.25;
  const best: { s: Skater | null; r: Referee | null; ahead: number; lat: number } = {
    s: null,
    r: null,
    ahead: Infinity,
    lat: Infinity,
  };
  const take = (ahead: number, lateral: number, s: Skater | null, r: Referee | null) => {
    const closer = ahead < best.ahead - 0.12;
    const tighter = Math.abs(ahead - best.ahead) <= 0.12 && lateral < best.lat;
    if ((best.s === null && best.r === null) || closer || tighter) {
      best.ahead = ahead;
      best.lat = lateral;
      best.s = s;
      best.r = r;
    }
  };
  for (const s of world.skaters) {
    if (s.id === user.id || s.side === user.side) continue;
    if (s.kind === "goalie" && !ui.checkGoalies) continue;
    if (checkRecoverImmune(s.struck, s.tumble, s.kind === "goalie", false)) continue;
    const dx = s.x - user.x;
    const dz = s.z - user.z;
    const celeb = wideCheckTarget(s);
    const reach = celeb ? CELEB_CHECK_REACH : Math.min(band.reach, USER_CHECK_CAP);
    const lateral = celeb ? CELEB_CHECK_LAT : band.lateral;
    const aheadMin = celeb ? CELEB_CHECK_AHEAD : band.aheadMin;
    const cap = celeb ? CELEB_CHECK_CAP : USER_CHECK_CAP;
    if (Math.hypot(dx, dz) > cap) continue;
    const lane = checkLane(dx, dz, fx, fz, reach, lateral, aheadMin);
    if (lane.ok) take(lane.ahead, lane.lateral, s, null);
  }
  if (ui.checkRefs) {
    for (const r of refsOnIce()) {
      if (checkRecoverImmune(r.struck, r.tumble, false, true)) continue;
      const dx = r.x - user.x;
      const dz = r.z - user.z;
      if (Math.hypot(dx, dz) > USER_CHECK_CAP) continue;
      const lane = checkLane(
        dx,
        dz,
        fx,
        fz,
        Math.min(band.reach, USER_CHECK_CAP),
        band.lateral,
        band.aheadMin,
      );
      if (lane.ok) take(lane.ahead, lane.lateral, null, r);
    }
  }
  if (!best.s && !best.r) return false;
  userCheckOpen = false;
  userCheckDowns = 1;
  if (best.s) {
    if (tryBenchDump(user, best.s, fx, fz)) {
      notePasserChecked(best.s);
      absorbHitterMomentum(user);
      world.lastHitter = user.id;
      world.lastHitTime = world.time;
      return true;
    }
    layDownSkater(best.s, fx, fz, user.vx, user.vz, tumbleP, user);
    absorbHitterMomentum(user);
    userCheckSkaters.add(best.s.id);
    if (world.puck.owner === best.s.id) spillCheckedPuck(best.s, user);
    else if (
      world.puck.owner === null &&
      world.time - world.lastHitTime > 0.2 &&
      !passJustStarting(best.s) &&
      !glassRideLive()
    ) {
      const dP = Math.hypot(world.puck.x - best.s.x, world.puck.z - best.s.z);
      if (dP < 1.45) {
        const lx = -fz;
        const lz = fx;
        const side = Math.sign((world.puck.x - user.x) * lx + (world.puck.z - user.z) * lz) || 1;
        noteRelease("check", user, false);
        world.puck.vx = fx * 5.2 + lx * side * 8.5;
        world.puck.vz = fz * 5.2 + lz * side * 8.5;
        world.puck.vy = 1.2;
        world.puck.y = Math.max(world.puck.y, PUCK_Y + 0.12);
      }
    }
    notePasserChecked(best.s);
  } else if (best.r) {
    layDownRef(best.r, fx, fz, user.vx, user.vz, user);
    absorbHitterMomentum(user);
    userCheckRefs.add(best.r);
  }
  world.lastHitter = user.id;
  world.lastHitTime = world.time;
  return true;
}

function bowlUserChecks(): void {
  if (userCheckDowns <= 0) return;
  const ui = useGame.getState();
  const userSide = world.skaters[world.userId]?.side;
  if (!userSide) return;
  const flyers: { x: number; z: number; vx: number; vz: number; rad: number; goalie: boolean }[] =
    [];
  for (const s of world.skaters) {
    if (userCheckSkaters.has(s.id) && s.struck > 0.35 && s.vx * s.vx + s.vz * s.vz > 20.25) {
      flyers.push({
        x: s.x,
        z: s.z,
        vx: s.vx,
        vz: s.vz,
        rad: s.radius,
        goalie: s.kind === "goalie",
      });
    }
  }
  if (ui.checkRefs) {
    for (const r of refsOnIce()) {
      if (userCheckRefs.has(r) && r.struck > 0.35 && r.vx * r.vx + r.vz * r.vz > 20.25) {
        flyers.push({ x: r.x, z: r.z, vx: r.vx, vz: r.vz, rad: 0.45, goalie: false });
      }
    }
  }
  for (const f of flyers) {
    let bestS: Skater | null = null;
    let bestR: Referee | null = null;
    let bestAlong = Infinity;
    const sp = Math.hypot(f.vx, f.vz) || 1;
    for (const s of world.skaters) {
      if (s.side === userSide || s.id === world.userId) continue;
      if (s.kind === "goalie" && !ui.checkGoalies) continue;
      if (
        userCheckSkaters.has(s.id) ||
        checkRecoverImmune(s.struck, s.tumble, s.kind === "goalie", false)
      )
        continue;
      const dx = s.x - f.x;
      const dz = s.z - f.z;
      const dist = Math.hypot(dx, dz);
      const min = f.rad + s.radius + (f.goalie || s.kind === "goalie" ? 0.28 : 0.2);
      if (dist >= min || dist < 1e-4) continue;
      if (!solidRunInto(f.x, f.z, f.vx, f.vz, s.x, s.z, (f.rad + s.radius) * 0.58)) continue;
      const along = (dx * f.vx + dz * f.vz) / sp;
      if (along < bestAlong) {
        bestAlong = along;
        bestS = s;
        bestR = null;
      }
    }
    if (ui.checkRefs) {
      for (const r of refsOnIce()) {
        if (userCheckRefs.has(r) || checkRecoverImmune(r.struck, r.tumble, false, true)) continue;
        const dx = r.x - f.x;
        const dz = r.z - f.z;
        const dist = Math.hypot(dx, dz);
        const min = f.rad + 0.45;
        if (dist >= min || dist < 1e-4) continue;
        if (!solidRunInto(f.x, f.z, f.vx, f.vz, r.x, r.z, (f.rad + 0.45) * 0.58)) continue;
        const along = (dx * f.vx + dz * f.vz) / sp;
        if (along < bestAlong) {
          bestAlong = along;
          bestS = null;
          bestR = r;
        }
      }
    }
    const dirX = f.vx / sp;
    const dirZ = f.vz / sp;
    if (bestS && takeChainDown(bestS)) {
      layDownSkater(bestS, dirX, dirZ, 0, 0, 0.45, { x: f.x, z: f.z, vx: f.vx, vz: f.vz });
      userCheckSkaters.add(bestS.id);
      if (world.puck.owner === bestS.id) spillCheckedPuck(bestS);
      notePasserChecked(bestS);
    } else if (bestR && takeChainDown(bestR)) {
      layDownRef(bestR, dirX, dirZ, 0, 0, { x: f.x, z: f.z, vx: f.vx, vz: f.vz });
      userCheckRefs.add(bestR);
    }
  }
}

function applyHit(user: Skater): boolean {
  if (user.id === world.userId) return applyUserHit(user);
  const { fx, fz } = heading(user.yaw);
  const checkGoalies = useGame.getState().checkGoalies;
  let connected = false;
  let landed = false;
  for (const s of world.skaters) {
    if (s.id === user.id || s.side === user.side) continue;
    if (s.kind === "goalie" && !checkGoalies) continue;
    if (checkRecoverImmune(s.struck, s.tumble, s.kind === "goalie", false)) continue;
    const dx = s.x - user.x;
    const dz = s.z - user.z;
    const spot = checkSpot(user.radius, s.radius);
    const lane = checkLane(dx, dz, fx, fz, spot.reach, spot.lateral);
    if (lane.ok) {
      connected = true;
      landed = true;
      layDownSkater(s, fx, fz, user.vx, user.vz, 0.25, user);
      if (world.puck.owner === s.id && !userStickCommitHolds(s.id)) spillCheckedPuck(s, user);
      else if (
        world.puck.owner === null &&
        world.time - world.lastHitTime > 0.2 &&
        !passJustStarting(s) &&
        !glassRideLive()
      ) {
        const dP = Math.hypot(world.puck.x - s.x, world.puck.z - s.z);
        if (dP < 1.45) {
          const lx = -fz;
          const lz = fx;
          const side = Math.sign((world.puck.x - user.x) * lx + (world.puck.z - user.z) * lz) || 1;
          noteRelease("check", user, false);
          world.puck.vx = fx * 5.2 + lx * side * 8.5;
          world.puck.vz = fz * 5.2 + lz * side * 8.5;
          world.puck.vy = 1.2;
          world.puck.y = Math.max(world.puck.y, PUCK_Y + 0.12);
        }
      }
      notePasserChecked(s);
      world.lastHitter = user.id;
      world.lastHitTime = world.time;
    }
  }
  if (useGame.getState().checkRefs) {
    for (const r of refsOnIce()) {
      if (checkRecoverImmune(r.struck, r.tumble, false, true)) continue;
      const dx = r.x - user.x;
      const dz = r.z - user.z;
      const spot = checkSpot(user.radius, 0.45);
      const lane = checkLane(dx, dz, fx, fz, spot.reach, spot.lateral);
      if (lane.ok) {
        landed = true;
        layDownRef(r, fx, fz, user.vx, user.vz, user);
      }
    }
  }
  if (landed) absorbHitterMomentum(user);
  return connected;
}

function defendingGoalie(side: 1 | -1): Skater | undefined {
  const who: "home" | "away" = side === world.homeAttack ? "away" : "home";
  return world.skaters.find((s) => s.kind === "goalie" && s.side === who);
}

function goalBankTarget(side: 1 | -1, hit: number): { x: number; y: number; z: number } {
  const mouth = side * GOAL_LINE_X;
  const hw = GOAL_W / 2;
  const puck = world.puck;
  if (hit === 1) {
    return { x: mouth, y: GOAL_H, z: Math.max(-hw + 0.18, Math.min(hw - 0.18, puck.z)) };
  }
  if (hit === 2) {
    const g = defendingGoalie(side);
    if (g) return { x: g.x, y: Math.max(0.16, Math.min(0.92, puck.y)), z: g.z };
    return { x: mouth - side * 0.2, y: puck.y, z: puck.z };
  }
  const zPost =
    world.lastShotCorner && world.lastShotCornerSide
      ? -Math.sign(world.lastShotCornerSide) * hw
      : puck.z >= 0
        ? hw
        : -hw;
  return { x: mouth, y: Math.max(0.12, Math.min(GOAL_H - 0.1, puck.y)), z: zPost };
}

function pingGoalBank(puck: Puck, side: 1 | -1, hit: number, next: number | undefined): void {
  const mouth = side * GOAL_LINE_X;
  const hw = GOAL_W / 2;
  const cap = Math.hypot(puck.vx, puck.vy, puck.vz);
  if (hit === 2) {
    const g = defendingGoalie(side);
    const open = g ? Math.sign(puck.z - g.z) || (puck.z >= 0 ? 1 : -1) : puck.z >= 0 ? 1 : -1;
    if (g && Math.hypot(puck.x - g.x, puck.z - g.z) < 2.4) {
      // Only slide along the puck's path. Placing it on the goalie pulls a
      // crossed puck back through the mouth.
      const nextX = g.x + side * 0.12;
      const along = (puck.x - mouth) * side;
      const nextAlong = (nextX - mouth) * side;
      if (along <= 0 && nextAlong >= along) {
        puck.x = nextX;
        puck.z = g.z + open * 0.32;
      }
      g.poke = Math.max(g.poke, 0.38);
      g.stun = Math.max(g.stun, 0.18);
      g.coverPose = Math.max(g.coverPose, 0.42);
    }
    writeRebound(
      puck,
      side * (4.2 + simRand() * 2.4),
      0.55 + simRand() * 1.4,
      open * (next === 0 ? 6.4 : 3.6 + simRand() * 2.8),
      cap,
    );
    puck.y = Math.max(0.16, puck.y);
    return;
  }
  if (hit === 1) {
    puck.x = mouth + side * 0.05;
    puck.y = GOAL_H - 0.05;
    puck.z = Math.max(-hw + 0.16, Math.min(hw - 0.16, puck.z));
    writeRebound(
      puck,
      side * (Math.abs(puck.vx) * 0.42 + cap * 0.2),
      -(Math.abs(puck.vy) * 0.35 + cap * 0.12),
      puck.vz * 0.28,
      cap,
    );
    return;
  }
  const zPost = puck.z >= 0 ? hw : -hw;
  puck.x = mouth + side * 0.04;
  puck.z = zPost - Math.sign(zPost) * 0.09;
  puck.y = Math.max(PUCK_Y, Math.min(GOAL_H - 0.08, puck.y));
  writeRebound(
    puck,
    side * (Math.abs(puck.vx) * 0.45 + cap * 0.16),
    next === 1 ? Math.min(cap * 0.35, 3.6) : Math.abs(puck.vy) * 0.35 + cap * 0.08,
    -Math.sign(zPost) * (next === 1 ? Math.min(cap * 0.2, 1.4) : Math.min(cap * 0.4, 4.2)),
    cap,
  );
}

function steerGoalBank(puck: Puck, side: 1 | -1, hit: number): void {
  const tgt = goalBankTarget(side, hit);
  const dx = tgt.x - puck.x;
  const dy = tgt.y - puck.y;
  const dz = tgt.z - puck.z;
  const d = Math.hypot(dx, dy, dz) || 1;
  const cap = Math.hypot(puck.vx, puck.vy, puck.vz);
  const spd = Math.min(hit === 2 ? 9.5 : 8.2, cap);
  puck.vx = (dx / d) * spd;
  puck.vy = (dy / d) * spd;
  puck.vz = (dz / d) * spd;
}

function goalieShotSide(side: 1 | -1): boolean {
  if (world.goalieShot === null) return false;
  const shooter = world.lastShooter !== null ? world.skaters[world.lastShooter] : null;
  return !!shooter && shooter.kind === "goalie" && attackDir(shooter.side) === side;
}

function kickGoalieMiss(puck: Puck, side: 1 | -1, z: number, bar: boolean): void {
  const mouth = side * GOAL_LINE_X;
  const hw = GOAL_W / 2;
  world.goalieShot = null;
  const cap = Math.hypot(puck.vx, puck.vy, puck.vz);
  const keep = cap * 0.36;
  if (bar) {
    puck.x = mouth - side * 0.28;
    puck.y = GOAL_H + 0.2;
    puck.z = Math.max(-hw + 0.12, Math.min(hw - 0.12, z));
    writeRebound(puck, -side * keep * 0.45, keep * 0.55, puck.vz * 0.35, cap);
    return;
  }
  const outward = Math.sign(z) || 1;
  puck.x = mouth - side * 0.22;
  puck.z = outward * (hw + 0.22);
  puck.y = Math.max(PUCK_Y, Math.min(puck.y, 0.55));
  writeRebound(
    puck,
    -side * keep * 0.5,
    Math.min(cap * 0.1, Math.max(0, puck.vy) * 0.15),
    outward * keep * 0.8,
    cap,
  );
}

function beginGoalBank(side: 1 | -1): boolean {
  if (world.goalBank || world.whistle === "goal" || world.goalieShot === "out") return false;
  const puck = world.puck;
  // Already through the goal line. Do not steer it back out and then whistle.
  if ((puck.x - side * GOAL_LINE_X) * side > 0) return false;
  if (Math.abs(puck.x - side * GOAL_LINE_X) > 2.4) return false;
  if (puck.vx * side < 0.35) return false;
  const spd = Math.hypot(puck.vx, puck.vz);
  if (spd < 2.4) return false;
  const hw = GOAL_W / 2;
  const nearPost = Math.abs(Math.abs(puck.z) - hw) < 0.22;
  const nearBar = puck.y > GOAL_H - 0.16;
  const g = defendingGoalie(side);
  const nearG = !!g && Math.hypot(puck.x - g.x, puck.z - g.z) < 1.65 && puck.y < 1.15;
  const r = simRand();
  let hits: number[];
  const highPost = puck.y > GOAL_H * 0.55;
  if (cornerSnipeLive()) {
    if (!highPost) hits = [0];
    else if (r < 0.28) hits = [0];
    else if (r < 0.5) hits = [1];
    else if (r < 0.76) hits = [0, 1];
    else hits = [1, 0];
  } else if (nearPost || nearBar) {
    return false;
  } else if (nearG) {
    if (r < 0.16) hits = [0];
    else if (r < 0.28) hits = highPost ? [1] : [0];
    else if (r < 0.5) hits = [2, 0];
    else if (r < 0.92) hits = [2];
    else return false;
  } else if (r < 0.12) {
    return false;
  } else if (!highPost) {
    hits = [0];
  } else if (r < 0.45) {
    hits = [1];
  } else if (r < 0.72) {
    hits = [0, 1];
  } else {
    hits = [1, 0];
  }
  if (!hits.length) return false;
  world.goalBank = { side, hits, i: 0, t: 0 };
  const first = hits[0]!;
  if (nearG && first === 2) {
    pingGoalBank(puck, side, 2, hits[1]);
    world.goalBank.i = 1;
    if (world.goalBank.i >= hits.length) {
      world.goalBank = null;
      stopForGoal(side);
    } else {
      steerGoalBank(puck, side, hits[1]!);
    }
  } else {
    steerGoalBank(puck, side, first);
  }
  return true;
}

function stepGoalBank(dt: number): void {
  checkOffside();
  if (world.stoppage || !world.goalBank) return;
  const b = world.goalBank;
  if (!b) return;
  const puck = world.puck;
  const along = (puck.x - b.side * GOAL_LINE_X) * b.side;
  if (along < -0.4 || Math.abs(puck.x - b.side * GOAL_LINE_X) > 3.2) {
    world.goalBank = null;
    return;
  }
  const prevX = puck.x;
  const prevZ = puck.z;
  const prevY = puck.y;
  puck.x += puck.vx * dt;
  puck.z += puck.vz * dt;
  puck.y += puck.vy * dt;
  puck.vy -= 12 * dt;
  if (puck.y <= PUCK_Y) {
    puck.y = PUCK_Y;
    if (puck.vy < 0) puck.vy *= -0.22;
  }
  puck.vx *= Math.exp(-0.45 * dt);
  puck.vz *= Math.exp(-0.45 * dt);
  bouncePuckCage(puck, prevX, prevZ, prevY);
  containPuckBoards(puck);
  b.t += dt;
  if (b.i >= b.hits.length) {
    world.goalBank = null;
    if ((puck.x - b.side * GOAL_LINE_X) * b.side > 0) stopForGoal(b.side);
    return;
  }
  const hit = b.hits[b.i]!;
  const tgt = goalBankTarget(b.side, hit);
  const d = Math.hypot(puck.x - tgt.x, puck.z - tgt.z, (puck.y - tgt.y) * 0.85);
  if (d < 0.2 || b.t > 0.26) {
    pingGoalBank(puck, b.side, hit, b.hits[b.i + 1]);
    b.i += 1;
    b.t = 0;
    if (b.i >= b.hits.length) {
      world.goalBank = null;
      if ((puck.x - b.side * GOAL_LINE_X) * b.side > 0) stopForGoal(b.side);
      return;
    }
    steerGoalBank(puck, b.side, b.hits[b.i]!);
  }
}

/** Past the goal line and outside the twine: the corner or the ice behind the cage. */
function behindTheCage(x: number, z: number, y: number, side: 1 | -1): boolean {
  const along = (x - side * GOAL_LINE_X) * side;
  if (along <= 0.02) return false;
  if (inCageVolume(x, z, y, side)) return false;
  return true;
}

function alreadyInCageOrBehind(x: number, z: number, y: number): boolean {
  for (const side of [1, -1] as const) {
    if (inCageVolume(x, z, y, side) || behindTheCage(x, z, y, side)) return true;
  }
  return false;
}

function crossedGoalMouth(prevX: number, prevZ: number, prevY: number, puck: Puck): 1 | -1 | 0 {
  for (const side of [1, -1] as const) {
    // Beside or behind the cage is not a mouth crossing. A center already
    // barely over the line is not skipped: the whole puck still has to finish crossing.
    if (behindTheCage(prevX, prevZ, prevY, side)) continue;
    const mouth = side * GOAL_LINE_X;
    // Trailing edge past the goal line. The center is one puck radius inside, so the full diameter has cleared the plane.
    const line = mouth + side * PUCK_R;
    const before = side > 0 ? prevX < line : prevX > line;
    const nowPast = side > 0 ? puck.x > line : puck.x < line;
    if (!(before && nowPast)) continue;
    const span = puck.x - prevX;
    const t = Math.abs(span) < 1e-6 ? 1 : (line - prevX) / span;
    const zAt = prevZ + (puck.z - prevZ) * t;
    const yAt = prevY + (puck.y - prevY) * t;
    // Inside the posts by more than the puck radius, and below the crossbar.
    if (!(yAt < GOAL_H && Math.abs(zAt) < GOAL_W / 2 - PUCK_R)) continue;
    return side;
  }
  return 0;
}

/**
 * Goal-line witness for a step whose trailing-edge sample has slid outside the
 * posts. Between-the-posts is judged at the mouth. The center still has to
 * reach the trailing edge on this same step, and the caller scores only when
 * the puck is still in the cage after resolution.
 */
function clearedMouthOnEntry(
  prevX: number,
  prevZ: number,
  prevY: number,
  puck: Puck,
): 1 | -1 | 0 {
  for (const side of [1, -1] as const) {
    if (behindTheCage(prevX, prevZ, prevY, side)) continue;
    const mouth = side * GOAL_LINE_X;
    const line = mouth + side * PUCK_R;
    const before = side > 0 ? prevX < line : prevX > line;
    const nowPast = side > 0 ? puck.x > line : puck.x < line;
    if (!(before && nowPast)) continue;
    const span = puck.x - prevX;
    if (Math.abs(span) < 1e-6) continue;
    const tMouth = (mouth - prevX) / span;
    const tLine = (line - prevX) / span;
    if (tMouth < 0 || tMouth > 1) continue;
    const zMouth = prevZ + (puck.z - prevZ) * tMouth;
    const yMouth = prevY + (puck.y - prevY) * tMouth;
    const yLine = prevY + (puck.y - prevY) * tLine;
    if (!(yMouth < GOAL_H && yLine < GOAL_H)) continue;
    if (!(Math.abs(zMouth) < GOAL_W / 2 - PUCK_R)) continue;
    return side;
  }
  return 0;
}

function inCageVolume(x: number, z: number, y: number, side: 1 | -1): boolean {
  const mouth = side * GOAL_LINE_X;
  const depth = cageDepthAt(z, Math.min(y, GOAL_H));
  if (depth <= 0.02) return false;
  const along = (x - mouth) * side;
  return along > 0 && along < depth && Math.abs(z) < GOAL_W / 2 && y < GOAL_H;
}

/** Whole puck past the goal line, between the posts, and not through the back of the net. Over the bar is not in. */
function puckFullyInNet(x: number, y: number, z: number): boolean {
  if (y > GOAL_H + CROSSBAR_R + PUCK_R) return false;
  if (Math.abs(z) >= GOAL_W / 2 - PUCK_R) return false;
  for (const side of [1, -1] as const) {
    const along = (x - side * GOAL_LINE_X) * side;
    if (along <= PUCK_R) continue;
    const depth = cageDepthAt(z, 0);
    if (depth > 0.08 && along < depth + PUCK_R) return true;
  }
  return false;
}

/** Still up in the crossbar, where containment must not pin the fall. */
function atCrossbarOrAbove(y: number): boolean {
  return y >= GOAL_H - CROSSBAR_R - PUCK_R;
}

/**
 * Already in the net. Gravity stays on the step that called this.
 * Horizontal speed bleeds off lightly. The ice (the cage floor) stops it.
 */
function dropInsideNet(puck: Puck, dt: number, prevX = puck.x): void {
  if (puck.owner !== null) return;
  if (!puckFullyInNet(puck.x, puck.y, puck.z)) return;
  if (puck.y <= PUCK_Y) {
    puck.y = PUCK_Y;
    puck.vy = 0;
    let throughMouth = world.whistle === "goal";
    if (!throughMouth) {
      for (const side of [1, -1] as const) {
        if (!inCageVolume(puck.x, puck.z, puck.y, side)) continue;
        const mouth = side * GOAL_LINE_X;
        if (side > 0 ? prevX < mouth : prevX > mouth) throughMouth = true;
      }
    }
    if (!throughMouth) return;
    puck.vx = 0;
    puck.vz = 0;
    return;
  }
  const damp = Math.exp(-1.2 * dt);
  puck.vx *= damp;
  puck.vz *= damp;
}

// Outward speed at or under this is drift along the glass, not a new bounce.
function boardArrival(
  x: number,
  z: number,
  vx: number,
  vz: number,
  vy: number,
): { y: number; limit: number } | null {
  let px = x;
  let pz = z;
  let pvx = vx;
  let pvz = vz;
  let py = PUCK_Y + Math.max(0, vy) * 0.02;
  let pvy = vy;
  for (let i = 0; i < 300; i++) {
    const damp = Math.exp(-puckDrag() / 60);
    pvx *= damp;
    pvz *= damp;
    px += pvx / 60;
    pz += pvz / 60;
    py += pvy / 60;
    pvy -= 12 / 60;
    if (py <= PUCK_Y) {
      py = PUCK_Y;
      if (pvy < 0) pvy *= -0.28;
      if (Math.abs(pvy) < 0.4) pvy = 0;
    }
    const hit = resolveRink(px, pz, 0.09);
    if (hit.hit) return { y: py, limit: wallTop(hit.nx, hit.nz, hit.x, hit.z) };
    if (Math.hypot(pvx, pvz) < 0.6) break;
  }
  return null;
}

function vyForBank(x: number, z: number, vx: number, vz: number, high: boolean): number {
  if (!high) return 0.08;
  const glass = BOARD_H + SIDE_GLASS_H * 0.42;
  let lo = 0.3;
  let hi = 14;
  let best = 0.3;
  for (let i = 0; i < 16; i++) {
    const mid = (lo + hi) * 0.5;
    const hit = boardArrival(x, z, vx, vz, mid);
    if (!hit) {
      hi = mid;
      continue;
    }
    const ceil = hit.limit - 0.28;
    if (hit.y > ceil) hi = mid;
    else {
      best = mid;
      if (hit.y < glass) lo = mid;
      else hi = mid;
    }
  }
  return best;
}

function bankContactVy(x: number, z: number, vx: number, vz: number, vy: number): number {
  let px = x;
  let pz = z;
  let pvx = vx;
  let pvz = vz;
  for (let i = 0; i < 240; i++) {
    const damp = Math.exp(-puckDrag() / 60);
    pvx *= damp;
    pvz *= damp;
    const nx = px + pvx / 60;
    const nz = pz + pvz / 60;
    const hit = resolveRink(nx, nz, 0.09);
    if (hit.hit) {
      const t = (i + 1) / 60;
      const y = PUCK_Y + vy * t - 6 * t * t;
      const limit = wallTop(hit.nx, hit.nz, hit.x, hit.z) - 0.08;
      if (y <= limit) return vy;
      return Math.max(0.05, (limit - 0.12 - PUCK_Y + 6 * t * t) / Math.max(0.08, t));
    }
    px = nx;
    pz = nz;
    if (Math.hypot(pvx, pvz) < 0.8) break;
  }
  return vy;
}

function ejectFromCage(puck: Puck, prevX: number): void {
  if (world.whistle === "goal") return;
  for (const side of [1, -1] as const) {
    if (!inCageVolume(puck.x, puck.z, puck.y, side)) continue;
    const mouth = side * GOAL_LINE_X;
    const fromIce = side > 0 ? prevX < mouth : prevX > mouth;
    // Came through the mouth. Leave it for the goal check; do not push it out the back.
    if (fromIce) continue;
    if (
      (world.delayedOffside === side || offsideFlight?.dir === side) &&
      (side > 0 ? prevX <= mouth + 0.2 : prevX >= mouth - 0.2)
    ) {
      continue;
    }
    const depth = Math.max(0.12, cageDepthAt(puck.z, puck.y));
    const back = mouth + side * depth;
    puck.x = back + side * 0.14;
    puck.vx = side * Math.abs(puck.vx) * 0.45;
  }
}

function segmentCircle(
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  cx: number,
  cy: number,
  rad: number,
): { t: number; x: number; y: number; nx: number; ny: number } | null {
  const dx = x1 - x0;
  const dy = y1 - y0;
  const fx = x0 - cx;
  const fy = y0 - cy;
  const a = dx * dx + dy * dy;
  if (a < 1e-8) {
    const dist = Math.hypot(fx, fy);
    if (dist > rad || dist < 1e-6) return null;
    return { t: 0, x: x0, y: y0, nx: fx / dist, ny: fy / dist };
  }
  const b = 2 * (fx * dx + fy * dy);
  const c = fx * fx + fy * fy - rad * rad;
  const disc = b * b - 4 * a * c;
  if (disc < 0) return null;
  const root = Math.sqrt(disc);
  const t1 = (-b - root) / (2 * a);
  const t2 = (-b + root) / (2 * a);
  const t = t1 >= 0 && t1 <= 1 ? t1 : t2 >= 0 && t2 <= 1 ? t2 : null;
  if (t === null) return null;
  const x = x0 + dx * t;
  const y = y0 + dy * t;
  return { t, x, y, nx: (x - cx) / rad, ny: (y - cy) / rad };
}

/** Time for a drill shot to reach the target net, including ice drag. Capped at 1s. */
function drillArriveTime(dist: number, speed: number): number {
  const drag = puckDrag();
  const v = Math.max(8, speed);
  const span = (Math.max(0.2, dist) * drag) / v;
  if (span >= 0.92) return 1;
  // One step past the continuous arrival, so the mouth crossing is simulated before recycle.
  return Math.min(1, -Math.log(1 - span) / drag + 1 / 60);
}

function reboundWithin(
  vx: number,
  vy: number,
  vz: number,
  cap: number,
): { vx: number; vy: number; vz: number } {
  const sp = Math.hypot(vx, vy, vz);
  const limit = Math.max(0, cap);
  if (sp <= limit + 1e-4 || sp < 1e-8) return { vx, vy, vz };
  const m = limit / sp;
  return { vx: vx * m, vy: vy * m, vz: vz * m };
}

function writeRebound(puck: Puck, vx: number, vy: number, vz: number, cap: number): void {
  const v = reboundWithin(vx, vy, vz, cap);
  puck.vx = v.vx;
  puck.vy = v.vy;
  puck.vz = v.vz;
}

/**
 * Puck centers at or below this still meet the bottom iron. The pipe itself
 * is shorter; the band is what stops a low release from slipping under it.
 */
const BASE_IRON_Y = GOAL_WHITE_R * 2 + PUCK_R + 0.18;

/**
 * Depth of the solid shell at this height. On the ice the boundary is the
 * bottom pipe, which sits on the y=0 ellipse, so a puck cannot slide under it.
 */
function shellAlongLimit(z: number, y: number): number {
  const hw = GOAL_W / 2;
  if (Math.abs(z) >= hw) return 0;
  const yClamped = Math.max(0, Math.min(y, GOAL_H));
  const ySurf = yClamped <= GOAL_WHITE_R * 2 + PUCK_R ? 0 : yClamped;
  return cageDepthAt(z, ySurf);
}

type CageZone = "in" | "front" | "behind" | "wide" | "over";

function cageZone(side: 1 | -1, x: number, y: number, z: number): CageZone {
  const along = (x - side * GOAL_LINE_X) * side;
  const hw = GOAL_W / 2;
  if (y > GOAL_H + 0.04) return along < -0.08 ? "front" : "over";
  // In front of the posts is still the open ice, even when the puck is wide of the net.
  if (Math.abs(z) >= hw || shellAlongLimit(z, y) <= 0.03) return along < 0.04 ? "front" : "wide";
  const limit = shellAlongLimit(z, y);
  if (along <= 0.035) return "front";
  return along < limit ? "in" : "behind";
}

/** True when the segment would pass through the twine or the bottom pipe. The mouth stays open. */
function shellCrossing(prev: CageZone, next: CageZone): boolean {
  if (prev === next) return false;
  const back = (z: CageZone) => z === "behind" || z === "wide";
  if (prev === "in" && back(next)) return true;
  if (next === "in" && back(prev)) return true;
  if ((prev === "behind" && next === "front") || (prev === "front" && next === "behind"))
    return true;
  if ((prev === "over" && next === "in") || (prev === "in" && next === "over")) return true;
  return false;
}

/** How long a net pocket eases back to the rest mesh. */
export const MESH_POCKET_S = 0.48;
/** Peak vertex travel at the contact, before strength and ease. */
export const MESH_POCKET_DEPTH = 0.16;
/** Smooth falloff radius of that pocket. */
export const MESH_POCKET_RADIUS = 0.68;

export type MeshPocket = {
  side: 1 | -1;
  x: number;
  y: number;
  z: number;
  nx: number;
  ny: number;
  nz: number;
  strength: number;
  born: number;
  dur: number;
};

/** Contact written onto a replay frame. Older files omit it. */
export type MeshContactSnap = {
  side: 1 | -1;
  x: number;
  y: number;
  z: number;
  nx: number;
  ny: number;
  nz: number;
  strength: number;
  born: number;
};

const meshPockets = new Map<number, MeshPocket>();
/** One velocity response per cage step. The position guard can still run. */
let meshContactUsed = false;
/** Latest world-puck contact, copied onto snaps until it eases out. */
let recordedMesh: MeshContactSnap | null = null;

export function meshPocketEase(age: number, dur = MESH_POCKET_S): number {
  if (!(age > 0)) return 1;
  if (age >= dur) return 0;
  const left = 1 - age / dur;
  return left * left;
}

export function meshPocketWeight(dist: number, radius = MESH_POCKET_RADIUS): number {
  if (!(dist < radius)) return 0;
  const u = 1 - dist / radius;
  return u * u * (3 - 2 * u);
}

export function meshPocketFor(side: 1 | -1): MeshPocket | null {
  const pocket = meshPockets.get(side);
  if (!pocket) return null;
  if (world.time - pocket.born >= pocket.dur) return null;
  return pocket;
}

function clearMeshPockets(): void {
  meshPockets.clear();
  meshContactUsed = false;
  recordedMesh = null;
}

function cloneMeshContact(contact: MeshContactSnap): MeshContactSnap {
  return {
    side: contact.side,
    x: contact.x,
    y: contact.y,
    z: contact.z,
    nx: contact.nx,
    ny: contact.ny,
    nz: contact.nz,
    strength: contact.strength,
    born: contact.born,
  };
}

/** Contact the next replay snap should carry. Absent once the pocket has eased out. */
export function replayMeshContact(): MeshContactSnap | null {
  if (!recordedMesh) return null;
  if (world.time - recordedMesh.born >= MESH_POCKET_S) {
    recordedMesh = null;
    return null;
  }
  return cloneMeshContact(recordedMesh);
}

/**
 * Playback puts a saved contact back into the pocket displaceNet reads.
 * `at` is the frame's sim time, so the ease matches the recording.
 * A missing contact clears the pocket and the mesh stays at rest.
 */
export function restoreReplayMesh(contact: MeshContactSnap | null, at?: number): void {
  recordedMesh = null;
  meshPockets.clear();
  if (!contact) return;
  const now = at !== undefined && Number.isFinite(at) ? at : contact.born;
  const age = now - contact.born;
  meshPockets.set(contact.side, {
    side: contact.side,
    x: contact.x,
    y: contact.y,
    z: contact.z,
    nx: contact.nx,
    ny: contact.ny,
    nz: contact.nz,
    strength: contact.strength,
    dur: MESH_POCKET_S,
    born: world.time - age,
  });
}

/** Same vertex shift the white net applies. Local cage coordinates. */
export function netPocketShift(
  localX: number,
  localY: number,
  localZ: number,
  side: 1 | -1,
): { x: number; y: number; z: number } {
  const pocket = meshPocketFor(side);
  if (!pocket) return { x: localX, y: localY, z: localZ };
  const ease = meshPocketEase(world.time - pocket.born, pocket.dur);
  const depth = MESH_POCKET_DEPTH * pocket.strength * ease;
  const mouth = side * GOAL_LINE_X;
  const dx = localX - (pocket.x - mouth);
  const dy = localY - pocket.y;
  const dz = localZ - pocket.z;
  const push = depth * meshPocketWeight(Math.hypot(dx, dy, dz));
  return {
    x: localX + pocket.nx * push,
    y: localY + pocket.ny * push,
    z: localZ + pocket.nz * push,
  };
}

/**
 * Confirmed inside-to-mesh contact. The caller has already kept the puck
 * on the legal side of the twine. This absorbs the into-mesh speed and
 * arms the pocket the white mesh draws.
 */
function noteMeshContact(
  puck: Puck,
  side: 1 | -1,
  x: number,
  y: number,
  z: number,
  nx: number,
  ny: number,
  nz: number,
  soft: boolean,
): void {
  if (meshContactUsed) return;
  meshContactUsed = true;
  const nlen = Math.hypot(nx, ny, nz) || 1;
  nx /= nlen;
  ny /= nlen;
  nz /= nlen;
  const vn = puck.vx * nx + puck.vy * ny + puck.vz * nz;
  const into = Math.max(0, vn);
  const speed = Math.hypot(puck.vx, puck.vy, puck.vz);
  const strength = Math.min(1, Math.max(0.4, (into > 0.15 ? into : speed * 0.45) / 9));
  meshPockets.set(side, {
    side,
    x,
    y,
    z,
    nx,
    ny,
    nz,
    strength,
    born: world.time,
    dur: MESH_POCKET_S,
  });
  if (puck === world.puck) {
    recordedMesh = { side, x, y, z, nx, ny, nz, strength, born: world.time };
  }
  const e = soft ? 0.08 : 0.32;
  // Shelf normal is +Y, so this is vy = min(0, -e*vy). Sides reflect the outward component.
  if (ny > 0.85) puck.vy = Math.min(0, -e * puck.vy);
  else if (vn > 1e-6) {
    const pull = (1 + e) * vn;
    puck.vx -= pull * nx;
    puck.vy -= pull * ny;
    puck.vz -= pull * nz;
  }
  puck.vx *= 0.9;
  puck.vz *= 0.9;
}

function shellOutward(along: number, z: number, y: number): { na: number; nz: number } {
  const hw = GOAL_W / 2;
  const yS = Math.max(0, Math.min(y, GOAL_H));
  const ySurf = yS <= GOAL_WHITE_R * 2 + PUCK_R ? 0 : yS;
  const depth = Math.max(0.25, cageDepthAt(0, ySurf));
  const zz = Math.max(-hw + 0.001, Math.min(hw - 0.001, z));
  const ga = along / (depth * depth);
  const gz = zz / (hw * hw);
  const gl = Math.hypot(ga, gz) || 1;
  return { na: ga / gl, nz: gz / gl };
}

/** Outside or back of the base pipe. Reflect off the outline normal and leave clear of the iron. */
function reboundCageBase(
  puck: Puck,
  side: 1 | -1,
  hit: { a: number; z: number; na: number; nz: number },
): void {
  const clear = PUCK_R + GOAL_WHITE_R + 0.03;
  const mouth = side * GOAL_LINE_X;
  puck.x = mouth + side * (hit.a + hit.na * clear);
  puck.z = hit.z + hit.nz * clear;
  const nx = side * hit.na;
  const nz = hit.nz;
  const vn = puck.vx * nx + puck.vz * nz;
  if (vn < 0) {
    const rest = 1 + BOARD_BOUNCE_DAMP;
    puck.vx -= rest * vn * nx;
    puck.vz -= rest * vn * nz;
  }
}

function holdOffShell(
  puck: Puck,
  side: 1 | -1,
  fromInside: boolean,
  x: number,
  y: number,
  z: number,
  soft: boolean,
  roof: boolean,
): void {
  const mouth = side * GOAL_LINE_X;
  const hw = GOAL_W / 2;
  const along0 = (x - mouth) * side;
  if (roof) {
    // Inside and still at the bar: do not pin y. The contact kills the rise.
    if (fromInside && puckFullyInNet(x, y, z) && atCrossbarOrAbove(y)) {
      noteMeshContact(puck, side, x, Math.min(y, GOAL_H), z, 0, 1, 0, soft);
      return;
    }
    puck.y = fromInside ? GOAL_H - 0.05 : Math.max(puck.y, GOAL_H + 0.06);
    if (fromInside) {
      noteMeshContact(puck, side, x, GOAL_H, z, 0, 1, 0, soft);
      return;
    }
    const cap = Math.hypot(puck.vx, puck.vy, puck.vz);
    const vy = Math.max(0, puck.vy);
    writeRebound(puck, puck.vx * 0.45, vy, puck.vz * 0.45, soft ? cap * 0.08 : cap * 0.35);
    return;
  }
  const n = shellOutward(along0, z, y);
  const push = fromInside ? -0.07 : 0.1;
  let along = along0 + n.na * push;
  let zz = z + n.nz * push;
  zz = Math.max(-hw - 0.04, Math.min(hw + 0.04, zz));
  const limit = shellAlongLimit(Math.max(-hw + 0.01, Math.min(hw - 0.01, zz)), y);
  if (fromInside) {
    along = Math.max(0.05, along);
    if (limit > 0.05 && along > limit - 0.03) along = Math.max(0.05, limit - 0.07);
    zz = Math.max(-(hw - 0.03), Math.min(hw - 0.03, zz));
  } else {
    const yClamped = Math.max(0, Math.min(y, GOAL_H));
    // Low releases stand off the ice-level base. The inset twine at this
    // height sits in front of that pipe, so a stand-off there is already inside.
    const ySurf = yClamped <= BASE_IRON_Y ? 0 : yClamped;
    const back = cageDepthAt(zz, ySurf);
    if (back > 0.05 && along < back + 0.08) along = back + 0.1;
  }
  puck.x = mouth + side * along;
  puck.z = zz;
  const inside = puckFullyInNet(x, y, z);
  if (!inside && y > PUCK_Y && y < GOAL_H) puck.y = y;
  const nx = side * n.na;
  const nz = n.nz;
  if (fromInside) {
    noteMeshContact(puck, side, x, y, z, nx, 0, nz, soft);
    // The sample push can still leave the center past the twine, especially
    // once z is brought back inside the posts. Seat it on the shell.
    const skin = 0.03;
    let zz = puck.z;
    if (Math.abs(zz) > hw - skin) zz = Math.sign(zz || 1) * (hw - skin);
    const yContact = Math.max(0, Math.min(y, GOAL_H));
    const limit = shellAlongLimit(zz, yContact);
    const alongNow = (puck.x - mouth) * side;
    if (limit > skin && alongNow > limit) {
      puck.x = mouth + side * (limit - skin);
      puck.z = zz;
    }
    return;
  }
  const cap = Math.hypot(puck.vx, puck.vy, puck.vz);
  const vn = puck.vx * nx + puck.vz * nz;
  let vx = puck.vx;
  let vz = puck.vz;
  if (vn < 0) {
    vx -= 1.22 * vn * nx;
    vz -= 1.22 * vn * nz;
    if (n.na > 0.45 && vx * side < 0) vx -= vx * side * side;
    if (inside) {
      puck.vx = vx;
      puck.vz = vz;
      return;
    }
    writeRebound(puck, vx, puck.vy * 0.25, vz, soft ? cap * 0.08 : cap * 0.4);
  } else {
    if (n.na > 0.45 && vx * side < 0) vx -= vx * side * side;
    if (inside) {
      puck.vx = vx;
      puck.vz = vz;
      return;
    }
    writeRebound(puck, vx, puck.vy * 0.25, vz, soft ? cap * 0.08 : cap * 0.4);
  }
}

function alongPastLimit(side: 1 | -1, x: number, y: number, z: number): boolean {
  const along = (x - side * GOAL_LINE_X) * side;
  const lim = shellAlongLimit(z, y);
  return lim > 0.03 && along > lim;
}

/**
 * Straight rear base pipe: depth GOAL_D, on the ice, between the corner joins.
 * Only a segment that starts behind the pipe. A mouth shot reaches this line
 * from inside and must stay free to score.
 */
function rearBasePipeStrike(
  a0: number,
  y0: number,
  z0: number,
  a1: number,
  y1: number,
  z1: number,
): { a: number; z: number; na: number; nz: number } | null {
  if (y0 > BASE_IRON_Y && y1 > BASE_IRON_Y) return null;
  if (a0 <= GOAL_D || a1 >= a0) return null;
  const da = a1 - a0;
  if (!(da < -1e-8)) return null;
  const zHalf = (GOAL_W / 2) * (26 / 36);
  const rad = GOAL_WHITE_R + PUCK_R;
  const dz = z1 - z0;
  const dy = y1 - y0;
  const tPlane = (GOAL_D - a0) / da;
  if (tPlane >= 0 && tPlane <= 1) {
    const z = z0 + dz * tPlane;
    const y = y0 + dy * tPlane;
    if (Math.abs(z) <= zHalf + rad && y <= BASE_IRON_Y) {
      return { a: GOAL_D, z: Math.max(-zHalf, Math.min(zHalf, z)), na: 1, nz: 0 };
    }
  }
  let best = Infinity;
  let bestT = 0;
  let bestZ = 0;
  for (let i = 0; i <= 8; i++) {
    const t = i / 8;
    const a = a0 + da * t;
    const z = z0 + dz * t;
    const zz = Math.max(-zHalf, Math.min(zHalf, z));
    const dist = Math.hypot(a - GOAL_D, z - zz);
    if (dist < best) {
      best = dist;
      bestT = t;
      bestZ = zz;
    }
  }
  if (best > rad) return null;
  if (y0 + dy * bestT > BASE_IRON_Y) return null;
  return { a: GOAL_D, z: bestZ, na: 1, nz: 0 };
}

/** Behind the cage at low height: rebound off the base pipe, not the inset twine. */
function sealLowBehind(
  puck: Puck,
  side: 1 | -1,
  prevX: number,
  prevZ: number,
  x: number,
  y: number,
  z: number,
  soft: boolean,
): void {
  const mouth = side * GOAL_LINE_X;
  const a0 = (prevX - mouth) * side;
  const a1 = (x - mouth) * side;
  const strike = cageBaseStrike(a0, prevZ, a1, z);
  if (strike) {
    // A fast lateral cut is the side mesh, not the straight rear pipe.
    if (Math.abs(z - prevZ) > Math.abs(a1 - a0)) {
      holdOffShell(puck, side, false, x, y, z, soft, false);
      return;
    }
    reboundCageBase(puck, side, strike);
    return;
  }
  const pipe = rearBasePipeStrike(a0, y, prevZ, a1, y, z);
  if (pipe) {
    reboundCageBase(puck, side, pipe);
    return;
  }
  const prevDepth = cageDepthAt(prevZ, 0);
  if (prevDepth > 0.05 && a0 > prevDepth - 0.02) {
    const depth = cageDepthAt(z, 0);
    reboundCageBase(puck, side, {
      a: depth > 0.05 ? depth : prevDepth,
      z: depth > 0.05 ? z : prevZ,
      na: 1,
      nz: 0,
    });
    return;
  }
  holdOffShell(puck, side, false, x, y, z, soft, false);
}

/** Stop a segment that changes sides of the twine. Sampling catches lateral slips the old depth test missed. */
function sealCageShell(
  puck: Puck,
  side: 1 | -1,
  prevX: number,
  prevY: number,
  prevZ: number,
  soft: boolean,
): boolean {
  const dist = Math.hypot(puck.x - prevX, puck.y - prevY, puck.z - prevZ);
  const steps = Math.max(1, Math.min(36, Math.ceil(dist / 0.035)));
  const mouth = side * GOAL_LINE_X;
  let prev = cageZone(side, prevX, prevY, prevZ);
  let originBehind =
    prev === "behind" ||
    prev === "wide" ||
    (prevY <= GOAL_H + 0.04 && alongPastLimit(side, prevX, prevY, prevZ));
  let px = prevX;
  let py = prevY;
  let pz = prevZ;
  for (let i = 1; i <= steps; i++) {
    const t = i / steps;
    const x = prevX + (puck.x - prevX) * t;
    const y = prevY + (puck.y - prevY) * t;
    const z = prevZ + (puck.z - prevZ) * t;
    const next = cageZone(side, x, y, z);
    // A low behind→in seals even when a coarse sample skipped the shell edge.
    // Once the segment has been in front, a later "in" is the open mouth.
    const prevPast = prev === "behind" || (py <= GOAL_H + 0.04 && alongPastLimit(side, px, py, pz));
    const lowIron = y <= BASE_IRON_Y || py <= BASE_IRON_Y;
    // Roof and mouth entries stay on the old crossing. This only closes the back iron.
    if (
      lowIron &&
      next === "in" &&
      prev !== "front" &&
      prev !== "over" &&
      (originBehind || prevPast)
    ) {
      sealLowBehind(puck, side, prevX, prevZ, x, y, z, soft);
      return true;
    }
    if (shellCrossing(prev, next)) {
      const fromInside = prev === "in" || prev === "front";
      holdOffShell(puck, side, fromInside, x, y, z, soft, prev === "over" || next === "over");
      return true;
    }
    // A corner cut jumps wide ↔ behind without an "in" sample. A puck already past the center back is rimming behind the net.
    const wideBehind =
      (prev === "wide" && next === "behind") || (prev === "behind" && next === "wide");
    if (wideBehind) {
      const wideX = prev === "wide" ? px : x;
      const wideY = prev === "wide" ? py : y;
      const wideAlong = (wideX - mouth) * side;
      const yClamped = Math.max(0, Math.min(wideY, GOAL_H));
      const ySurf = yClamped <= GOAL_WHITE_R * 2 + PUCK_R ? 0 : yClamped;
      const maxBack = cageDepthAt(0, ySurf);
      const startAlong = (prevX - mouth) * side;
      const startClamped = Math.max(0, Math.min(prevY, GOAL_H));
      const startSurf = startClamped <= GOAL_WHITE_R * 2 + PUCK_R ? 0 : startClamped;
      const startMax = cageDepthAt(0, startSurf);
      // The flip's wide endpoint can already be past center depth. The step start is the rim test.
      const inDepth =
        (wideAlong > 0.04 && wideAlong < maxBack) || (startAlong > 0.04 && startAlong < startMax);
      if (inDepth) {
        let bx = prev === "behind" ? px : x;
        const by = prev === "behind" ? py : y;
        const bz = prev === "behind" ? pz : z;
        const bAlong = (bx - mouth) * side;
        const byClamped = Math.max(0, Math.min(by, GOAL_H));
        const bSurf = byClamped <= GOAL_WHITE_R * 2 + PUCK_R ? 0 : byClamped;
        const face = cageDepthAt(bz, bSurf);
        if (face > 0.05 && bAlong > face + 0.08) bx = mouth + side * (face + 0.1);
        holdOffShell(puck, side, false, bx, by, bz, soft, false);
        return true;
      }
    }
    // High |vz| can step wide/behind → front without an "in" sample.
    // A chord that crosses a post while still inside the shell is the side mesh.
    // along <= 0.035 is the open mouth and stays free.
    if ((prev === "wide" || prev === "behind") && next === "front" && py <= GOAL_H + 0.04 && pz !== z) {
      const postHw = GOAL_W / 2;
      const postZ = Math.sign(Math.abs(pz) >= postHw ? pz : z || 1) * postHw;
      if ((pz - postZ) * (z - postZ) <= 0) {
        const tz = (postZ - pz) / (z - pz);
        const xAt = px + (x - px) * tz;
        const yAt = py + (y - py) * tz;
        const alongAt = (xAt - mouth) * side;
        const limit = shellAlongLimit(Math.sign(postZ) * (postHw - 0.001), yAt);
        if (alongAt > 0.035 && limit > 0.03 && alongAt < limit) {
          if (yAt <= BASE_IRON_Y || py <= BASE_IRON_Y)
            sealLowBehind(puck, side, prevX, prevZ, xAt, yAt, postZ, soft);
          else holdOffShell(puck, side, false, xAt, yAt, postZ, soft, false);
          return true;
        }
      }
    }
    if (next === "front" || next === "over") originBehind = false;
    else if (next === "behind" || (y <= GOAL_H + 0.04 && alongPastLimit(side, x, y, z)))
      originBehind = true;
    prev = next;
    px = x;
    py = y;
    pz = z;
  }
  return false;
}

/**
 * Hard ceiling on the top-shelf mesh. The segment is the puck center before
 * this step to the center after iron and the shell seal. An upward crossing
 * inside the top outline stops on the plane. A roof landing does not.
 */
function sealTopShelf(
  puck: Puck,
  prevX: number,
  prevY: number,
  prevZ: number,
  soft: boolean,
): void {
  let bestT = 2;
  let bestSide: 1 | -1 = 1;
  let bestA = 0;
  let bestZ = 0;
  for (const side of [1, -1] as const) {
    const mouth = side * GOAL_LINE_X;
    const hit = cageTopStrike(
      (prevX - mouth) * side,
      prevY,
      prevZ,
      (puck.x - mouth) * side,
      puck.y,
      puck.z,
    );
    if (!hit || hit.t >= bestT) continue;
    bestT = hit.t;
    bestSide = side;
    bestA = hit.a;
    bestZ = hit.z;
  }
  if (bestT > 1) return;
  const mouth = bestSide * GOAL_LINE_X;
  puck.x = mouth + bestSide * bestA;
  puck.y = GOAL_H - 0.01;
  puck.z = bestZ;
  noteMeshContact(puck, bestSide, puck.x, GOAL_H, puck.z, 0, 1, 0, soft);
}

/**
 * Iron cylinder. n points from the axis out to the contact.
 * Approaching velocity reflects as v - (1+e) (v·n) n. e is the ice bounce
 * (0.32, or 0.08 while a drill score is still soft). Drag stays on the step.
 * The puck is left on the surface. A later crossing of the goal line scores.
 */
function reflectCylinder(
  puck: Puck,
  side: 1 | -1,
  x: number,
  y: number,
  z: number,
  nx: number,
  ny: number,
  nz: number,
  rest: number,
  shot: boolean,
): void {
  const vn = puck.vx * nx + puck.vy * ny + puck.vz * nz;
  if (vn < 0) {
    const pull = (1 + rest) * vn;
    puck.vx -= pull * nx;
    puck.vy -= pull * ny;
    puck.vz -= pull * nz;
  }
  const skin = 0.002;
  puck.x = x + nx * skin;
  puck.y = y + ny * skin;
  puck.z = z + nz * skin;
  // Already inside: the top of the mouth is solid. An outward run that
  // would still be at the bar when it reaches the goal line stays in and drops.
  const mouth = side * GOAL_LINE_X;
  const along = (puck.x - mouth) * side;
  const depth = cageDepthAt(puck.z, 0);
  const vOut = -puck.vx * side;
  if (
    along > PUCK_R &&
    Math.abs(puck.z) < GOAL_W / 2 - PUCK_R &&
    depth > 0.08 &&
    along < depth + PUCK_R &&
    vOut > 1e-4
  ) {
    const t = along / vOut;
    const yExit = puck.y + puck.vy * t - 6 * t * t;
    if (yExit >= GOAL_H - 0.04) puck.vx = Math.max(0, puck.vx * side) * side;
  }
  shotIron = null;
  if (shot) {
    ironStanceEnd = side;
    ironStanceT = world.time;
  }
  noteDrillPipe();
}

/** Last player touch, then the last spot the puck was on the ice. Not the crowd exit. */
let crowdTouch: { x: number; z: number } | null = null;
let lastOnIce: { x: number; z: number } | null = null;
/** True after the first solid contact of the current crowd stoppage. */
let crowdFirstHit = true;
let postMemoKey = "";
let barMemoKey = "";

function markCrowdTouch(x: number, z: number): void {
  crowdTouch = { x, z };
}

function rememberOnIce(): void {
  const puck = world.puck;
  if (resolveRink(puck.x, puck.z, 0.02).hit || puck.y > 1.2) return;
  lastOnIce = { x: puck.x, z: puck.z };
  if (puck.owner === null) return;
  const holder = world.skaters[puck.owner];
  if (holder) crowdTouch = { x: holder.x, z: holder.z };
}

function crowdFaceZone(x: number): CrowdFaceZone {
  const attack = attackDir("home") >= 0 ? 1 : -1;
  const end = zoneAtX(x);
  if (end !== 0) return end === attack ? "attackEnd" : "defendEnd";
  const along = x * attack;
  const mid = FACEOFF_NZ_X * 0.5;
  if (along > mid) return "attackNz";
  if (along < -mid) return "defendNz";
  return "center";
}

function crowdZoneDots(zone: CrowdFaceZone): [number, number][] {
  const attack = attackDir("home") >= 0 ? 1 : -1;
  const defend = -attack;
  if (zone === "center") return [[0, 0]];
  const x =
    zone === "attackEnd"
      ? attack * FACEOFF_EZ_X
      : zone === "defendEnd"
        ? defend * FACEOFF_EZ_X
        : zone === "attackNz"
          ? attack * FACEOFF_NZ_X
          : defend * FACEOFF_NZ_X;
  return [
    [x, FACEOFF_SPOT_Z],
    [x, -FACEOFF_SPOT_Z],
  ];
}

function chooseCrowdFaceoff(): void {
  const at = crowdTouch ?? lastOnIce ?? { x: 0, z: 0 };
  const dots = crowdZoneDots(crowdFaceZone(at.x));
  let bestX = dots[0][0];
  let bestZ = dots[0][1];
  let bestD = Infinity;
  for (const [x, z] of dots) {
    const d = (x - at.x) * (x - at.x) + (z - at.z) * (z - at.z);
    if (d < bestD) {
      bestD = d;
      bestX = x;
      bestZ = z;
    }
  }
  world.faceX = bestX;
  world.faceZ = bestZ;
}

function crowdWhistleBlocked(): boolean {
  const mode = useGame.getState().clockMode;
  if (mode === "drill" || mode === "practice") return true;
  if (world.stoppage || world.lineBrawl || world.periodOver) return true;
  if (world.faceoffPhase !== "live") return true;
  const w = world.whistle;
  return w === "goal" || w === "cover" || w === "offside" || w === "brawl" || w === "frozen";
}

/** Inelastic bounce. First contact kills most speed; later contacts keep a little more. */
const CROWD_RESTITUTION = 0.16;
const CROWD_FIRST_KEEP = 0.12; // retain ~12% of speed on the initial hit
const CROWD_LATER_KEEP = 0.4;

function reflectCrowd(
  vx: number,
  vy: number,
  vz: number,
  nx: number,
  ny: number,
  nz: number,
  firstHit: boolean,
): { vx: number; vy: number; vz: number } {
  const vn = vx * nx + vy * ny + vz * nz;
  if (vn >= 0) return { vx, vy, vz };
  const k = (1 + CROWD_RESTITUTION) * vn;
  let nvx = vx - k * nx;
  let nvy = vy - k * ny;
  let nvz = vz - k * nz;
  const keep = firstHit ? CROWD_FIRST_KEEP : CROWD_LATER_KEEP;
  nvx *= keep;
  nvy *= keep;
  nvz *= keep;
  return { vx: nvx, vy: nvy, vz: nvz };
}

const CROWD_SKIN = 0.008;

/**
 * The segment from (ax,ay,az) to the puck is already integrated.
 * Bounce off crowd solids and keep traveling for the leftover time.
 * Does not write the puck onto the contact and stop.
 */
function deflectCrowdTravel(dt: number, ax: number, ay: number, az: number): void {
  const puck = world.puck;
  let remain = dt;
  let sx = ax;
  let sy = ay;
  let sz = az;
  let ex = puck.x;
  let ey = puck.y;
  let ez = puck.z;
  for (let n = 0; n < 4; n++) {
    if (remain <= 1e-5) {
      puck.x = sx;
      puck.y = sy;
      puck.z = sz;
      return;
    }
    const hit = sweepCrowd(sx, sy, sz, ex, ey, ez, CROWD_PUCK_R);
    if (!hit) {
      puck.x = ex;
      puck.y = ey;
      puck.z = ez;
      return;
    }
    const first = crowdFirstHit;
    const bounced = reflectCrowd(puck.vx, puck.vy, puck.vz, hit.nx, hit.ny, hit.nz, first);
    puck.vx = bounced.vx;
    puck.vy = bounced.vy;
    puck.vz = bounced.vz;
    if (first) crowdFirstHit = false;
    const push = hit.push + CROWD_SKIN;
    sx = hit.x + hit.nx * push;
    sy = hit.y + hit.ny * push;
    sz = hit.z + hit.nz * push;
    const frac = hit.t <= 1e-4 ? 1 : Math.max(0, 1 - hit.t);
    remain *= frac;
    ex = sx + puck.vx * remain;
    ey = sy + puck.vy * remain;
    ez = sz + puck.vz * remain;
  }
  puck.x = ex;
  puck.y = ey;
  puck.z = ez;
}

/** Gravity, ice bounce, and crowd-solid bounces. No stoppage speed cut. */
function stepCrowdPuck(dt: number): void {
  const puck = world.puck;
  const prevX = puck.x;
  const prevY = puck.y;
  const prevZ = puck.z;

  // Strong continuous drag after the first contact (or immediately if we never hit a solid)
  const drag = Math.exp(-7.5 * dt);
  puck.vx *= drag;
  puck.vy *= drag;
  puck.vz *= drag;

  puck.x += puck.vx * dt;
  puck.y += puck.vy * dt;
  puck.z += puck.vz * dt;
  deflectCrowdTravel(dt, prevX, prevY, prevZ);

  puck.vy -= 12 * dt;
  if (puck.y <= PUCK_Y) {
    puck.y = PUCK_Y;
    if (puck.vy < 0) puck.vy *= -0.22;
    if (Math.abs(puck.vy) < 0.35) puck.vy = 0;
  }

  // Once speed is low, pin the puck so it stays near the landing spot
  const spd = Math.hypot(puck.vx, puck.vy, puck.vz);
  if (spd < 1.1 && (puck.y <= PUCK_Y + 0.15 || !crowdFirstHit)) {
    puck.vx = 0;
    puck.vy = 0;
    puck.vz = 0;
  }
}

/** On the ground, and done bouncing. The ice bounce zeros vy once it is under 0.4. */
function crowdPuckLanded(y: number, vy: number): boolean {
  return y <= PUCK_Y && Math.abs(vy) < 0.4;
}

function maybeCrowdStoppage(prevX: number, prevY: number, prevZ: number, dt: number): boolean {
  const puck = world.puck;
  if (puck.owner !== null) return false;
  // Practice blocks the crowd whistle, so a puck over the glass used to stay in the stands.
  // The same entry now puts a new puck on the user's stick this frame. No faceoff, no wait.
  // A puck still on the ice is not checked. Clearing the wall or leaving the rink is.
  if (useGame.getState().clockMode === "practice") {
    const outsideIce = resolveRink(puck.x, puck.z, 0.02).hit;
    const inSeats = outsideStandFootprint(puck.x, puck.z);
    if (!outsideIce && !inSeats && !overWall.has(puck)) return false;
    const touched = sweepCrowd(prevX, prevY, prevZ, puck.x, puck.y, puck.z, CROWD_PUCK_R);
    const over = overWall.has(puck) && outsideIce;
    if (!touched && !over && !inSeats) return false;
    giveUserPuck();
    overWall.delete(puck);
    return true;
  }
  if (crowdWhistleBlocked()) return false;
  const hit = sweepCrowd(prevX, prevY, prevZ, puck.x, puck.y, puck.z, CROWD_PUCK_R);
  if (hit) {
    chooseCrowdFaceoff();
    startStoppage("crowd");
    deflectCrowdTravel(dt, prevX, prevY, prevZ);
    return true;
  }
  // Left the rink. The last-seat outline is ~54 m farther out, so a puck on the floor under the bowl never reaches it.
  const leftRink = resolveRink(puck.x, puck.z, 0.02).hit;
  if (!leftRink) return false;
  if (!crowdPuckLanded(puck.y, puck.vy)) {
    if (puck.y > PUCK_Y || !heightProfile) return false;
    puck.vy = 0;
    heightProfile = null;
    sauceLandCharge = -1;
    sauceFlatNext = false;
  }
  // Immediate speed cut for the no-solid-hit case
  puck.vx *= CROWD_FIRST_KEEP;
  puck.vy *= CROWD_FIRST_KEEP;
  puck.vz *= CROWD_FIRST_KEEP;
  crowdFirstHit = false;
  chooseCrowdFaceoff();
  startStoppage("crowd");
  return true;
}

/** Cage whose top shelf contains this point. 0 when it is inside the net or off the roof. */
function frozenCageSide(x: number, y: number, z: number): 1 | -1 | 0 {
  if (y < GOAL_H - 0.02 || y > GOAL_H + 0.2) return 0;
  const hw = GOAL_W / 2;
  for (const side of [1, -1] as const) {
    if (Math.abs(z) > hw + 0.02) continue;
    const depth = cageDepthAt(z, GOAL_H);
    if (depth <= 0.04) continue;
    const along = (x - side * GOAL_LINE_X) * side;
    if (along < -0.06 || along > depth + 0.08) continue;
    if (inCageVolume(x, z, y, side)) continue;
    return side;
  }
  return 0;
}

function chooseFrozenFaceoff(): void {
  const puck = world.puck;
  const side = frozenCageSide(puck.x, puck.y, puck.z) || (puck.x >= 0 ? 1 : -1);
  world.faceX = side * FACEOFF_EZ_X;
  const pos = Math.abs(puck.z - FACEOFF_SPOT_Z);
  const neg = Math.abs(puck.z + FACEOFF_SPOT_Z);
  world.faceZ = pos <= neg ? FACEOFF_SPOT_Z : -FACEOFF_SPOT_Z;
}

/** 1.5 s on the roof, then the frozen whistle. Movement or leaving the shelf clears the wait. */
function tickTopShelfFreeze(dt: number): boolean {
  if (
    world.stoppage ||
    world.faceoff ||
    world.whistle ||
    world.periodOver ||
    world.shootout ||
    periodEndLive()
  ) {
    shelfSettleT = 0;
    return false;
  }
  const puck = world.puck;
  const side =
    puck.owner === null && Math.hypot(puck.vx, puck.vz) <= FROZEN_VH
      ? frozenCageSide(puck.x, puck.y, puck.z)
      : 0;
  if (side === 0) {
    shelfSettleT = 0;
    return false;
  }
  shelfSettleT += dt;
  // 90 steps of 1/60 sum to just under 1.5. That frame is the 1.5 s mark.
  if (shelfSettleT < FROZEN_SETTLE_S - 1e-4) return false;
  shelfSettleT = 0;
  startStoppage("frozen");
  return world.whistle === "frozen";
}

/** True when this point is inside a goalie's sampled part shapes. Same test equipmentHits uses. */
function puckTouchesGoalieShape(x: number, y: number, z: number): boolean {
  for (const s of world.skaters) {
    if (s.kind !== "goalie") continue;
    const shapes = s.goaliePartShapes;
    if (shapes && shapes.length > 0 && goaliePartShapeHits(shapes, x, y, z)) return true;
  }
  return false;
}

/** 2.0 s loose, nearly stopped, and touching a goalie, then the same frozen whistle as the roof. */
function tickFrozenPuck(dt: number): boolean {
  if (
    world.stoppage ||
    world.faceoff ||
    world.whistle ||
    world.periodOver ||
    world.shootout ||
    periodEndLive()
  ) {
    puckStillT = 0;
    return false;
  }
  const puck = world.puck;
  const still =
    puck.owner === null &&
    Math.hypot(puck.vx, puck.vz) < PUCK_FROZEN_VH &&
    puckTouchesGoalieShape(puck.x, puck.y, puck.z);
  if (!still) {
    puckStillT = 0;
    return false;
  }
  puckStillT += dt;
  // 120 steps of 1/60 sum to just under 2.0. That frame is the 2.0 s mark.
  if (puckStillT < PUCK_FROZEN_S - 1e-4) return false;
  puckStillT = 0;
  startStoppage("frozen");
  return world.whistle === "frozen";
}

function chooseCoverFaceoff(coverer: Skater | undefined): void {
  const puck = world.puck;
  let g = coverer && coverer.kind === "goalie" ? coverer : undefined;
  if (!g) {
    let best: Skater | undefined;
    let bestD = Infinity;
    for (const s of world.skaters) {
      if (s.kind !== "goalie") continue;
      const d = Math.hypot(s.x - puck.x, s.z - puck.z);
      if (d < bestD) {
        bestD = d;
        best = s;
      }
    }
    g = best;
  }
  const byPuck =
    puck.x * defendDir("home") > 6 ? "home" : puck.x * defendDir("away") > 6 ? "away" : null;
  const defending: "home" | "away" =
    byPuck ?? g?.side ?? (puck.x * defendDir("home") > 0 ? "home" : "away");
  world.faceX = defendDir(defending) * FACEOFF_EZ_X;
  const z = Number.isFinite(world.coverSideZ) ? world.coverSideZ : puck.z;
  const CLEAR = 0.35;
  if (z > CLEAR) world.faceZ = FACEOFF_SPOT_Z;
  else if (z < -CLEAR) world.faceZ = -FACEOFF_SPOT_Z;
  else world.faceZ = z >= 0 ? FACEOFF_SPOT_Z : -FACEOFF_SPOT_Z;
}

function startStoppage(
  kind: "goal" | "cover" | "offside" | "crowd" | "frozen",
  net?: 1 | -1,
): void {
  // The period-end skate keeps moving. A whistle here would reset the period.
  if (periodEndLive()) return;
  // A shootout never whistles a cover. After the win, no new stoppage either.
  if (world.shootout) {
    if (world.shootout.phase === "done" || kind !== "goal") return;
  }
  clearDelayedOffside();
  if (world.stoppage) return;
  rimRide = null;
  boardRide = null;
  boardBank = null;
  const holderId = world.puck.owner;
  const scorerId = world.puck.owner ?? world.lastShooter;
  if (kind === "goal") {
    setGoalieClaimLock(true);
    recordReplay(true);
  }
  world.stoppage = true;
  world.stoppageT = 0;
  world.whistle = kind;
  world.goalBank = null;
  const coverer = holderId !== null ? world.skaters[holderId] : undefined;
  const holder = holderId !== null ? world.skaters[holderId] : undefined;
  const keepCarrier =
    kind === "offside" &&
    holderId === world.userId &&
    !!holder &&
    holder.kind !== "goalie" &&
    holder.side === "home";
  world.offsideCarrier = keepCarrier && holderId !== null ? holderId : null;
  if (kind === "offside") offsideLook = { x: world.puck.x, z: world.puck.z };
  else offsideLook = null;
  noteUserPossession(keepCarrier ? holderId : null);
  world.puck.owner = keepCarrier ? holderId : null;
  if (keepCarrier) world.coverT = 0;
  if (kind === "offside") {
    // Keep the puck on its current path for the replay tail. The release runs when that window ends.
    noteUserPossession(holderId);
    world.puck.owner = holderId;
    offsideReleasePending = true;
  } else if (kind === "goal") {
    resetPassChain();
    world.goalPuckT = 0.62;
  } else if (!keepCarrier && kind !== "crowd") {
    world.puck.vx *= 0.15;
    world.puck.vz *= 0.15;
  }
  poseEveryRef(kind === "goal" ? "goal" : "cover");
  world.reboundN = 0;
  world.reboundSoft = false;
  const ui = useGame.getState();
  ui.setWhistle(world.whistle);
  ui.setHasPuck(world.puck.owner === world.userId);
  if (kind === "goal") {
    const homeScored = (net ?? (world.puck.x > 0 ? 1 : -1)) === world.homeAttack;
    const targetGoal = ui.clockMode === "scrimmage";
    const liveSo = shootoutLive();
    if (!targetGoal && !liveSo) {
      if (homeScored) ui.setHomeScore(ui.homeScore + 1);
      else ui.setAwayScore(ui.awayScore + 1);
      stampReplayGoalScore();
    }
    world.goalSide = homeScored ? "home" : "away";
    world.goalTicker = liveSo ? SHOOTOUT_TRY_CHEER_S : 6.5;
    ui.setGoalSide(world.goalSide);
    if (!targetGoal && !liveSo && (ui.powerPlay || ui.chaos)) {
      const scoredOn = homeScored ? "away" : "home";
      const ice = scoredOn === "home" ? ui.liveHome : ui.liveAway;
      const cap = ui.chaos ? CHAOS_CAP : LINEUP_CAP;
      if (lineupTotal(ice) < cap) {
        world.ppRelease = scoredOn;
        world.ppChaos = ui.chaos;
      }
    }
    world.faceX = 0;
    world.faceZ = 0;
    const netX = (homeScored ? world.homeAttack : -world.homeAttack) * GOAL_LINE_X;
    for (const r of refsOnIce()) {
      r.yaw = Math.atan2(-(netX - r.x), -(0 - r.z));
    }
    const want: "home" | "away" = homeScored ? "home" : "away";
    let scorer = scorerId !== null ? world.skaters[scorerId] : undefined;
    if (!scorer || scorer.side !== want) {
      scorer = world.skaters
        .filter((s) => s.side === want && s.kind !== "goalie")
        .sort(
          (a, b) =>
            Math.hypot(a.x - world.puck.x, a.z - world.puck.z) -
            Math.hypot(b.x - world.puck.x, b.z - world.puck.z),
        )[0];
    }
    if (scorer) {
      world.lastShooter = scorer.id;
      let i = 0;
      for (const s of world.skaters) {
        if (s.side !== scorer.side || s.kind === "goalie") continue;
        s.celebrate = [1.05, 1.55, 2.1, 2.65, 3.4][(s.id + i * 2) % 5]!;
        i++;
      }
      if (scorer.kind === "goalie") {
        scorer.celebrate = 3.4;
        scorer.coverPose = 0;
        scorer.poke = 0;
        scorer.windup = 0;
        scorer.follow = 0;
        scorer.hit = 0;
        scorer.dive = 0;
      }
    }
    goalRageHold = homeScored ? "away" : "home";
    if (scorer) {
      const anchor = scorer.kind === "goalie" ? skaterCheerLead(scorer.side) : scorer;
      assignGoalCheer(scorer.side, anchor?.id ?? scorer.id);
    }
    beginJumboReplay();
    armInstantReplay(homeScored);
    holdGoalReplayHud();
    const otMode = ui.clockMode === "roller" || ui.clockMode === "game";
    const otFormat = ui.clockMode === "roller" ? ui.rollerOtFormat : ui.otFormat;
    const pastRegulation =
      (ui.clockMode === "game" && world.period > GAME_PERIODS) ||
      (ui.clockMode === "roller" && world.period > ROLLER_PERIODS);
    overtimeWinner =
      !targetGoal &&
      otMode &&
      pastRegulation &&
      !world.shootout &&
      (otFormat === "playoff" || otFormat === "reg");
  } else if (kind === "cover") {
    if (coverer?.kind === "goalie") coverer.coverPose = 1;
    chooseCoverFaceoff(coverer);
  } else if (kind === "frozen") {
    chooseFrozenFaceoff();
  }
}

/** Low puck on the goalie ice blade. Pads and the glove stay on the old rebound. */
const STICK_LOW_Y = 0.45;

function goalieStickLow(g: Skater, x: number, y: number, z: number): boolean {
  if (y > STICK_LOW_Y || y < -0.05) return false;
  const blade = stickBlade(g);
  if (Math.hypot(x - blade.x, z - blade.z) >= 0.24) return false;
  const end = goalieOwnEnd(g);
  const along = (x - end * GOAL_LINE_X) * end;
  const wideOfMouth = along < 0.04 && Math.abs(z) > GOAL_W / 2;
  if (!wideOfMouth) return true;
  const shapes = g.goaliePartShapes;
  if (!shapes || shapes.length === 0) return true;
  return goaliePartShapeHits(shapes, x, y, z);
}

/** A shot, not a pass, on that blade. */
function goalieStickShot(g: Skater, x: number, y: number, z: number): boolean {
  if (world.lastPass > world.lastShoot) return false;
  if (world.lastShooter === null || world.lastShooter === g.id) return false;
  if (world.time - world.lastShoot > 2.6) return false;
  return goalieStickLow(g, x, y, z);
}

/** A stick kick back into this net. Saves stand down until it crosses. */
let stickBackUntil = -1;
let stickBackSide: 1 | -1 | 0 = 0;

function stickBackLive(side: 1 | -1): boolean {
  return stickBackSide === side && world.time < stickBackUntil;
}

function clearsPosts(end: 1 | -1, x: number, z: number, vx: number, vz: number): boolean {
  const mouth = end * GOAL_LINE_X;
  let px = x;
  let pz = z;
  let pvx = vx;
  let pvz = vz;
  for (let i = 0; i < 180; i++) {
    const damp = Math.exp(-puckDrag() / 60);
    pvx *= damp;
    pvz *= damp;
    const nx = px + pvx / 60;
    const nz = pz + pvz / 60;
    if ((px - mouth) * end <= 0 && (nx - mouth) * end >= 0) {
      const span = (nx - px) * end || 1;
      const u = ((mouth - px) * end) / span;
      return Math.abs(pz + (nz - pz) * u) > GOAL_W / 2 + 0.12;
    }
    px = nx;
    pz = nz;
    if (Math.hypot(pvx, pvz) < 0.8) break;
  }
  return false;
}

/** Backward and already outside the posts at the goal line, so it misses the cage. */
function wideStickBack(end: 1 | -1, x: number, z: number): { vx: number; vz: number } | null {
  const mouth = end * GOAL_LINE_X;
  const sign = Math.sign(z) || 1;
  const along = Math.max(0.3, (mouth - x) * end);
  for (let extra = 0.4; extra <= 3.6; extra += 0.3) {
    const dz = sign * (GOAL_W / 2 + extra) - z;
    let vxMag = 10;
    let vz = (dz / along) * vxMag;
    if (Math.abs(vz) > 14) {
      vz = Math.sign(dz || 1) * 14;
      vxMag = (14 * along) / Math.max(0.25, Math.abs(dz));
    }
    const vx = end * vxMag;
    if (clearsPosts(end, x, z, vx, vz)) return { vx, vz };
  }
  return null;
}

/** Arrival height on the first board. Same drag and gravity as the live puck. */
function stickWallVy(
  x: number,
  z: number,
  vx: number,
  vz: number,
  band: "board" | "glass" | "over",
): number | null {
  let lo = 0.3;
  let hi = 16;
  let best: number | null = null;
  for (let i = 0; i < 18; i++) {
    const mid = (lo + hi) * 0.5;
    const hit = boardArrival(x, z, vx, vz, mid);
    if (!hit) {
      hi = mid;
      continue;
    }
    if (band === "board") {
      if (hit.y > BOARD_H - 0.05) hi = mid;
      else {
        best = mid;
        lo = mid;
      }
    } else if (band === "glass") {
      if (hit.y >= hit.limit - 0.15) hi = mid;
      else if (hit.y <= BOARD_H + 0.1) lo = mid;
      else {
        best = mid;
        break;
      }
    } else if (hit.y >= hit.limit + 0.25) {
      best = mid;
      hi = mid;
    } else lo = mid;
  }
  if (best === null) return null;
  const hit = boardArrival(x, z, vx, vz, best);
  if (!hit) return null;
  if (band === "board" && (hit.y < 0.22 || hit.y > BOARD_H - 0.02)) return null;
  if (band === "glass" && (hit.y < BOARD_H + 0.08 || hit.y > hit.limit - 0.08)) return null;
  if (band === "over" && hit.y < hit.limit + 0.15) return null;
  return best;
}

export type LowStickPlan = {
  vx: number;
  vy: number;
  vz: number;
  y: number;
  x: number;
  net: boolean;
};

/**
 * Low stick rebound. Half stay on the ice in front of the goal line.
 * Half go back high: end boards, end glass, over the glass, or in the net.
 */
export function planLowStickRebound(
  end: 1 | -1,
  x: number,
  y: number,
  z: number,
  modeRoll: number,
  kindRoll: number,
): LowStickPlan {
  const mouth = end * GOAL_LINE_X;
  const out = -end;
  const low = (): LowStickPlan => {
    const u = Math.max(0, Math.min(1, modeRoll / 0.5));
    const ahead = (mouth - x) * end;
    return {
      vx: out * (2.6 + u * 3.4),
      vy: 0.12 + u * 0.7,
      vz: (u - 0.5) * 2.6,
      y: PUCK_Y + 0.02,
      x: ahead < 0.35 ? mouth - end * 0.5 : x,
      net: false,
    };
  };
  if (modeRoll < 0.5) return low();
  if (kindRoll < 0.25) {
    const hw = GOAL_W / 2 - 0.26;
    const tz = Math.max(-hw, Math.min(hw, z * 0.2));
    const dx = mouth - x;
    const dz = tz - z;
    const dist = Math.hypot(dx, dz) || 1;
    const spd = 8;
    let vy = 1.8 + kindRoll * 2.2;
    const along = Math.max(0.2, dx * end);
    const t = along / spd;
    const at = Math.max(y, PUCK_Y + 0.06) + vy * t - 6 * t * t;
    if (at > GOAL_H - 0.22) vy = Math.max(0.6, (GOAL_H - 0.35 - PUCK_Y) / Math.max(0.08, t));
    return {
      vx: (dx / dist) * spd,
      vy,
      vz: (dz / dist) * spd,
      y: Math.max(y, PUCK_Y + 0.06),
      x,
      net: true,
    };
  }
  const wide = wideStickBack(end, x, z);
  const band = kindRoll < 0.5 ? "board" : kindRoll < 0.75 ? "glass" : "over";
  if (!wide) return low();
  const rawVy = stickWallVy(x, z, wide.vx, wide.vz, band);
  if (rawVy === null) return low();
  const vy = Math.min(rawVy, 2.4);
  return {
    vx: wide.vx,
    vy,
    vz: wide.vz,
    y: Math.max(PUCK_Y + 0.04, Math.min(y, 0.35)),
    x,
    net: false,
  };
}

/** Outside the goalie's defending blue line. Same depth as a shot from outside the zone. */
function blockerFromLong(g: Skater): boolean {
  const end = (defendDir(g.side) >= 0 ? 1 : -1) as 1 | -1;
  const depth = GOAL_LINE_X - BLUE_X + 0.4;
  if (shotFromLine < 90 && shotAttack === end) return shotFromLine > depth;
  return world.lastShotDist > depth;
}

function onBlockerSave(g: Skater, puckY: number, puckZ: number): boolean {
  const home = g.side === "home";
  const scale = home ? 1.22 : 0.88;
  const blockerDir = attackDir(g.side) > 0 ? 1 : -1;
  const dz = puckZ - g.z;
  const blockerZ = blockerDir * 0.42 * scale;
  const pad =
    Math.abs(dz - blockerZ) <= (home ? 0.15 : 0.1) && puckY > 0.2 && puckY < (home ? 0.7 : 0.58);
  if (pad) return true;
  const toward = dz * blockerDir;
  return toward > 0 && goalieRaisedHandCovers(puckY, toward);
}

function blockerShotSave(g: Skater, y: number, z: number): boolean {
  if (world.lastPass > world.lastShoot) return false;
  if (world.lastShooter === null || world.lastShooter === g.id) return false;
  if (world.time - world.lastShoot > 2.6) return false;
  return onBlockerSave(g, y, z);
}

function blockerMate(g: Skater): Skater | null {
  const out = attackDir(g.side);
  let best: Skater | null = null;
  let bestD = 18;
  for (const s of world.skaters) {
    if (s.side !== g.side || s.kind === "goalie") continue;
    const along = (s.x - g.x) * out;
    if (along < 0.6 || along > 16) continue;
    const d = Math.hypot(s.x - g.x, s.z - g.z);
    if (d < bestD) {
      bestD = d;
      best = s;
    }
  }
  return best;
}

function kickAway(
  end: 1 | -1,
  x: number,
  z: number,
  tx: number,
  tz: number,
  speed: number,
): { vx: number; vz: number } {
  let dx = x - tx;
  let dz = z - tz;
  const d = Math.hypot(dx, dz) || 1;
  dx /= d;
  dz /= d;
  if (dx * end > 0.2) dx = -end * Math.abs(dx);
  const n = Math.hypot(dx, dz) || 1;
  return { vx: (dx / n) * speed, vz: (dz / n) * speed };
}

function blockerGlass(
  end: 1 | -1,
  x: number,
  z: number,
  where: "end" | "side" | "corner",
  over: boolean,
): { vx: number; vy: number; vz: number } | null {
  const sign = Math.sign(z) || 1;
  let vx = 0;
  let vz = 0;
  if (where === "end") {
    const wide = wideStickBack(end, x, z);
    if (!wide) return null;
    vx = wide.vx;
    vz = wide.vz;
  } else if (where === "side") {
    const targetZ = sign * (RINK_W / 2 - 0.35);
    vz = Math.sign(targetZ - z || sign) * 10;
    vx = -end * 2.4;
  } else {
    const tx = end * (RINK_L / 2 - CORNER_R * 0.45);
    const tz = sign * (RINK_W / 2 - CORNER_R * 0.4);
    const dx = tx - x;
    const dz = tz - z;
    const dist = Math.hypot(dx, dz) || 1;
    vx = (dx / dist) * 9;
    vz = (dz / dist) * 9;
    if (vx * end > 0 && !clearsPosts(end, x, z, vx, vz)) {
      const wide = wideStickBack(end, x, z);
      if (!wide) return null;
      vx = wide.vx;
      vz = wide.vz + sign * 3.5;
    }
  }
  const vy = stickWallVy(x, z, vx, vz, over ? "over" : "glass");
  if (vy === null) return null;
  return { vx, vy, vz };
}

export type BlockerReboundPlan = {
  vx: number;
  vy: number;
  vz: number;
  y: number;
  controlled: boolean;
};

/**
 * Blocker rebound. Outside the defending blue line the goalie places it.
 * From the offensive zone it comes off wild.
 */
export function planBlockerRebound(
  g: Skater,
  x: number,
  y: number,
  z: number,
  roll: number,
): BlockerReboundPlan {
  const end = (defendDir(g.side) >= 0 ? 1 : -1) as 1 | -1;
  const mate = blockerMate(g);
  const foe = nearestFoe(g).foe;
  const y0 = Math.max(PUCK_Y + 0.04, Math.min(y, 0.55));
  if (blockerFromLong(g)) {
    if (roll < 0.62 && mate) {
      const dx = mate.x - x;
      const dz = mate.z - z;
      const dist = Math.hypot(dx, dz) || 1;
      const spd = Math.max(4.2, Math.min(10, dist * 1.05));
      return {
        vx: (dx / dist) * spd,
        vy: 0.22 + roll * 0.5,
        vz: (dz / dist) * spd,
        y: PUCK_Y + 0.03,
        controlled: true,
      };
    }
    const speed = 5.2 + (roll - 0.62) * 4;
    if (foe) {
      const kick = kickAway(end, x, z, foe.x, foe.z, Math.max(4.5, speed));
      return { vx: kick.vx, vy: 0.28, vz: kick.vz, y: PUCK_Y + 0.03, controlled: true };
    }
    const out = attackDir(g.side);
    return { vx: out * 6, vy: 0.3, vz: (roll - 0.5) * 2, y: PUCK_Y + 0.03, controlled: true };
  }
  const glass =
    roll < 0.18
      ? blockerGlass(end, x, z, "end", false)
      : roll < 0.36
        ? blockerGlass(end, x, z, "side", false)
        : roll < 0.52
          ? blockerGlass(end, x, z, "corner", false)
          : roll < 0.7
            ? blockerGlass(end, x, z, roll < 0.6 ? "end" : "side", true)
            : null;
  if (glass) {
    return { vx: glass.vx, vy: glass.vy, vz: glass.vz, y: y0, controlled: false };
  }
  if (roll < 0.85 && mate) {
    const kick = kickAway(end, x, z, mate.x, mate.z, 8);
    return { vx: kick.vx, vy: 1.6 + roll, vz: kick.vz, y: y0, controlled: false };
  }
  if (foe) {
    const dx = foe.x - x;
    const dz = foe.z - z;
    const dist = Math.hypot(dx, dz) || 1;
    const spd = 7.5;
    return {
      vx: (dx / dist) * spd,
      vy: 1.5 + (roll - 0.85) * 4,
      vz: (dz / dist) * spd,
      y: y0,
      controlled: false,
    };
  }
  const spill = blockerGlass(end, x, z, "side", true);
  if (spill) return { vx: spill.vx, vy: spill.vy, vz: spill.vz, y: y0, controlled: false };
  return { vx: attackDir(g.side) * -3, vy: 2.4, vz: 6, y: y0, controlled: false };
}

function onGloveSave(g: Skater, puckY: number, puckZ: number): boolean {
  const home = g.side === "home";
  const scale = home ? 1.22 : 0.88;
  const catcherDir = attackDir(g.side) > 0 ? -1 : 1;
  const gloveZ = catcherDir * 0.5 * scale;
  // Upright catcher shell is inboard of this center, about 0.12–0.41 m, top near 1.33.
  const uprightGlove = volumePose(g) === "goalieUprightGlove";
  const gloveR = uprightGlove ? (home ? 0.5 : 0.33) : home ? 0.2 : 0.12;
  const gloveTop = uprightGlove ? 1.35 : home ? 1.16 : 0.98;
  return Math.abs(puckZ - g.z - gloveZ) <= gloveR && puckY > 0.54 && puckY < gloveTop;
}

/** Park a save on the sample that met the pads, glove, stick, or iron. */
function seatPuckOnContact(puck: Puck, x: number, y: number, z: number): void {
  puck.x = x;
  puck.z = z;
  // Already in the net and still at the crossbar. Leave y so the step can drop it.
  if (puckFullyInNet(x, y, z) && atCrossbarOrAbove(y)) return;
  puck.y = y;
}

/**
 * Push puck just outside the goalie's sampled part shapes (or a safe outward
 * offset) so a residual into-net velocity cannot tunnel through the helmet.
 * High contacts (helmet / upper chest) get a stronger outward bias.
 */
function pushPuckOutsideGoalie(
  g: Skater,
  puck: Puck,
  hitX: number,
  hitY: number,
  hitZ: number,
): void {
  const shapes = g.goaliePartShapes;
  const end = goalieOwnEnd(g);          // +1 home, -1 away
  const out = -end;                     // direction away from this goalie's net
  const high = hitY > 0.72;             // helmet / upper-body band

  // Prefer the live shapes when they exist
  if (shapes && shapes.length > 0) {
    // Sample a short outward ray from the hit point and stop at the first free spot
    const step = 0.04;
    const maxSteps = high ? 12 : 6;     // helmet needs more clearance
    for (let i = 1; i <= maxSteps; i++) {
      const d = i * step;
      const x = hitX + out * d;
      const y = hitY;
      const z = hitZ;
      if (!goaliePartShapeHits(shapes, x, y, z)) {
        puck.x = x;
        puck.y = y;
        puck.z = z;
        return;
      }
    }
  }

  // Fallback: fixed outward offset (works even if shapes are missing during crossfade)
  const clearance = high ? 0.28 : 0.14;
  puck.x = hitX + out * clearance;
  puck.y = hitY;
  puck.z = hitZ;
}

/**
 * A goalie touch that is not fully stopped.
 * Clean stays rare. A screen adds some. A tip already on the shot adds more.
 * Read this before markShotDeflected, which would make every save look tipped.
 */
function goalieDeflectInChance(): number {
  let p = 0.04;
  p += 0.13 * shotLaneScreenStrength();
  if (shotWasDeflected()) p += 0.28;
  return p > 0.48 ? 0.48 : p;
}

function takeGoalieDeflectIn(g: Skater): boolean {
  if (g.id === world.userId) return false;
  if (world.shootout?.phase === "live") return false;
  if (goalieDeflectInAt !== world.lastShoot) {
    goalieDeflectInAt = world.lastShoot;
    goalieDeflectInYes = simRand() < goalieDeflectInChance();
  }
  return goalieDeflectInYes;
}

/** Same net aim as a low-stick rebound that beats the goalie. Height stays under the bar. */
function steerGoalieDeflectIn(g: Skater, puck: Puck): void {
  const end = goalieOwnEnd(g);
  const mouth = end * GOAL_LINE_X;
  if ((mouth - puck.x) * end < 0.22) puck.x = mouth - end * 0.4;
  let y = puck.y;
  if (y > GOAL_H - 0.24) y = GOAL_H - 0.32;
  if (y < PUCK_Y + 0.04) y = PUCK_Y + 0.04;
  const plan = planLowStickRebound(end, puck.x, y, puck.z, 0.75, 0.1);
  const along = Math.max(0.2, (mouth - puck.x) * end);
  const t = along / Math.max(4, Math.hypot(plan.vx, plan.vz));
  const vyCap = (GOAL_H - 0.22 - y + 6 * t * t) / Math.max(0.05, t);
  puck.y = y;
  puck.vx = plan.vx;
  puck.vz = plan.vz;
  puck.vy = Math.max(0, Math.min(plan.vy, vyCap, 0.55));
  stickBackSide = end;
  stickBackUntil = world.time + 0.75;
}

function applyGoalieSave(
  g: Skater,
  puck: Puck,
  reboundChance: number,
  _outX: number,
  glove = false,
  stickLow = false,
  blocker = false,
): void {
  const intoNet = takeGoalieDeflectIn(g);
  markShotDeflected();
  const prevX = puck.x;
  const prevZ = puck.z;
  world.goalieSaveT = world.time;
  world.goalieShot = null;
  g.follow = 0;
  g.windup = 0;
  g.poke = 0.34;
  if (g.side === "home") reboundChance = Math.max(reboundChance, userIdle() ? 0.86 : 0.64);
  if (intoNet) {
    noteDeflect("rebound", g);
    puck.owner = null;
    world.coverT = 0;
    world.reboundN += 1;
    world.reboundSoft = false;
    world.lastShotCorner = false;
    world.lastShotCornerSide = 0;
    steerGoalieDeflectIn(g, puck);
    g.coverPose = Math.max(g.coverPose, 0.32);
    g.stun = Math.max(g.stun, 0.16);
  } else if (simRand() < reboundChance) {
    noteDeflect("rebound", g);
    const out = attackDir(g.side);
    const slot = g.z === 0 ? (simRand() < 0.5 ? 1 : -1) : -Math.sign(g.z);
    const oneT = world.lastShotOneTimer && otZone === "oz";
    const juicy =
      oneT || world.reboundN >= 1 || (g.side === "away" ? simRand() < 0.72 : simRand() < 0.38);
    puck.owner = null;
    world.coverT = 0;
    world.reboundN += 1;
    world.lastShotCorner = false;
    world.lastShotCornerSide = 0;
    if (stickLow) {
      const end = (defendDir(g.side) >= 0 ? 1 : -1) as 1 | -1;
      const plan = planLowStickRebound(end, puck.x, puck.y, puck.z, simRand(), simRand());
      world.reboundSoft = false;
      g.coverPose = Math.max(g.coverPose, 0.32);
      g.stun = Math.max(g.stun, 0.18);
      puck.y = plan.y;
      puck.vx = plan.vx;
      puck.vy = plan.vy;
      puck.vz = plan.vz;
      if (plan.net) {
        stickBackSide = end;
        stickBackUntil = world.time + 0.75;
      }
    } else if (blocker) {
      const plan = planBlockerRebound(g, puck.x, puck.y, puck.z, simRand());
      world.reboundSoft = false;
      g.coverPose = Math.max(g.coverPose, plan.controlled ? 0.28 : 0.5);
      g.stun = Math.max(g.stun, plan.controlled ? 0.12 : 0.26);
      puck.y = plan.y;
      puck.vx = plan.vx;
      puck.vy = plan.vy;
      puck.vz = plan.vz;
    } else {
      const roll = simRand();
      let kind: "muffled" | "long" | "juicy" = "juicy";
      if (juicy && (oneT || world.reboundN >= 2))
        kind = roll < 0.2 ? "muffled" : roll < 0.52 ? "long" : "juicy";
      else if (juicy) kind = roll < 0.3 ? "muffled" : roll < 0.62 ? "long" : "juicy";
      else kind = roll < 0.58 ? "muffled" : "long";
      world.reboundSoft = kind === "muffled";
      g.coverPose = Math.max(
        g.coverPose,
        kind === "juicy" ? 0.72 : kind === "muffled" ? 0.58 : 0.4,
      );
      g.stun = Math.max(g.stun, kind === "juicy" ? 0.42 : kind === "muffled" ? 0.2 : 0.28);
      g.lPad = Math.max(g.lPad, kind === "muffled" ? 0.62 : 0.48);
      g.rPad = Math.max(g.rPad, kind === "muffled" ? 0.62 : 0.48);
      if (kind === "muffled") {
        puck.y = PUCK_Y + 0.02 + simRand() * 0.06;
        puck.vy = 0.08 + simRand() * 0.28;
        puck.vx = out * (0.28 + simRand() * 0.7);
        puck.vz = (simRand() - 0.5) * 0.7;
      } else if (kind === "long") {
        puck.y = Math.max(puck.y, 0.22 + simRand() * 0.28);
        puck.vy = 0.4 + simRand() * 0.6;
        puck.vx = out * (5.6 + simRand() * 4.6);
        puck.vz = slot * (1.1 + simRand() * 2.8);
      } else {
        const shooter = world.lastShooter !== null ? world.skaters[world.lastShooter] : undefined;
        const far = world.lastShotOneTimer && otZone === "oz" && world.lastShotDist > 12.2;
        const clutter =
          otZone === "oz" && shooter && world.lastShotOneTimer ? defendersInLane(shooter) : 0;
        const feed = far || clutter > 0;
        let mate: Skater | undefined;
        if (feed && shooter) {
          let best = 99;
          for (const s of world.skaters) {
            if (s.side !== shooter.side || s.kind === "goalie" || s.id === shooter.id) continue;
            if ((s.x - g.x) * out < 1.1) continue;
            const d = Math.hypot(s.x - g.x, s.z - g.z);
            if (d < best && d < 8) {
              best = d;
              mate = s;
            }
          }
        }
        if (mate) {
          const dx = mate.x - puck.x;
          const dz = mate.z - puck.z;
          const d = Math.hypot(dx, dz) || 1;
          puck.vy = 1.1 + simRand() * 0.8;
          puck.vx = (dx / d) * (4.4 + simRand() * 2.2) + out * 0.8;
          puck.vz = (dz / d) * (4.4 + simRand() * 2.2);
        } else if (feed) {
          puck.vy = 1.2 + simRand() * 0.9;
          puck.vx = out * (2.2 + simRand() * 3.4);
          puck.vz = slot * (0.8 + simRand() * 2.6);
        } else {
          puck.vy = 1.3 + simRand() * 1.0;
          puck.vx = out * (0.8 + simRand() * 2.4);
          puck.vz = slot * (0.6 + simRand() * 2.2) + (simRand() - 0.5) * 1.8;
        }
      }
    }
  } else {
    if (shootoutBlocksPuckPlay() || goalieClaimBlocked()) return;
    world.reboundN = 0;
    world.reboundSoft = false;
    noteControl(g, "play");
    noteUserPossession(g.id);
    puck.owner = g.id;
    puck.vx = 0;
    puck.vz = 0;
    puck.vy = 0;
    world.coverT = 0;
    world.coverSideZ = puck.z;
    if (glove) {
      g.gloveFlash = 1.18;
      g.coverPose = 0;
    } else {
      g.coverPose = Math.max(g.coverPose, 0.55);
    }
    // Held on the ice. The glove flash is only the pose. The raised glove
    // anchor used to park the puck at y 1.60 and then lower it as the flash
    // decayed, with ownership already set.
    const hold = goaliePuckHold(g);
    puck.x = hold.x;
    puck.z = hold.z;
    puck.y = PUCK_Y;
  }
  if (Math.hypot(puck.x - prevX, puck.z - prevZ) > 6.5) {
    puck.x = prevX;
    puck.z = prevZ;
    puck.owner = null;
  }
}

function equipmentCovers(g: Skater, puckY: number, puckZ: number): boolean {
  const home = g.side === "home";
  const scale = home ? 1.22 : 0.88;
  const blockerDir = attackDir(g.side) > 0 ? 1 : -1;
  const catcherDir = -blockerDir;
  const dz = puckZ - g.z;

  const padReach = 0.36 * scale;
  const padHalf = 0.15 * scale;
  const padTop = 0.5 * scale;
  const leftPad = Math.abs(dz - catcherDir * padReach) <= padHalf && puckY <= padTop;
  const rightPad = Math.abs(dz - blockerDir * padReach) <= padHalf && puckY <= padTop;

  const fiveHole = Math.abs(dz) <= (home ? 0.22 : 0.18) && puckY <= (home ? 0.34 : 0.28);

  const onGlove = onGloveSave(g, puckY, puckZ);

  const blockerZ = blockerDir * 0.42 * scale;
  const onBlocker =
    Math.abs(dz - blockerZ) <= (home ? 0.15 : 0.1) && puckY > 0.2 && puckY < (home ? 0.7 : 0.58);

  return (
    leftPad || rightPad || fiveHole || onGlove || onBlocker || butterflyHandSave(g, puckY, puckZ)
  );
}

/** Raised blocker or glove at the top corner. Not a length clear, and not a pad. */
function butterflyHandSave(g: Skater, puckY: number, puckZ: number): boolean {
  if (world.goalieShot !== null) return false;
  if (!goalieButterflyPose(g)) return false;
  const blockerDir = attackDir(g.side) > 0 ? 1 : -1;
  return goalieRaisedHandCovers(puckY, (puckZ - g.z) * blockerDir);
}

/** Inclusive y band shared by bodyTouch and every standing dive-block circle. */
const PUCK_BODY_MIN_Y = 0.02;
const PUCK_BODY_MAX_Y = 1.82;
/**
 * Flat dive / divePoke body on the ice.
 * A puck at y >= 0.5 is above this top and must not be blocked.
 */
const DIVE_VOLUME_MAX_Y = 0.32;
/** Torso box inside equipmentHits. The side tests are strict inequalities. */
const GOALIE_TORSO_MIN_Y = 0.05;
const GOALIE_TORSO_TOP_INSET = 0.02;
const GOALIE_TORSO_HALF_X = 0.36;
const GOALIE_TORSO_HALF_Z = 0.3;
/** Standing through-body claim, and a dive poke that is not flat dive or divePoke, reject a puck at or above this. */
const LOOSE_BODY_MAX_Y = 1.2;
/** Blade poke and the skill sweep reject a puck at or above this. */
const BLADE_POKE_MAX_Y = 0.4;

export type ReplayHitbox = {
  type: "cylinder" | "aabb";
  centerY: number;
  halfHeight: number;
  radius: number;
  maxY: number;
  minY: number;
  poseUsed: string;
};

export type ReplayCollision = {
  tested: true;
  used3D: boolean;
  puckYAtTest: number;
  playerMaxYAtTest: number;
  playerId: number;
  accepted: true;
  reason: string;
};

const frameCollisions: ReplayCollision[] = [];

function notePuckCollision(
  s: Skater,
  puckY: number,
  used3D: boolean,
  playerMaxY: number,
  reason: string,
): void {
  frameCollisions.push({
    tested: true,
    used3D,
    puckYAtTest: puckY,
    playerMaxYAtTest: playerMaxY,
    playerId: s.id,
    accepted: true,
    reason,
  });
}

function takeFrameCollisions(): ReplayCollision[] {
  if (frameCollisions.length === 0) return [];
  const out = frameCollisions.slice();
  frameCollisions.length = 0;
  return out;
}

function dropFrameCollisions(): void {
  frameCollisions.length = 0;
}

function bodyTouchExtra(id: number): number {
  return id === world.userId ? 0.2 : 0.1;
}

function verticalVolume(
  type: ReplayHitbox["type"],
  minY: number,
  maxY: number,
  radius: number,
  poseUsed: string,
): ReplayHitbox {
  return {
    type,
    centerY: (minY + maxY) * 0.5,
    halfHeight: (maxY - minY) * 0.5,
    radius,
    maxY,
    minY,
    poseUsed,
  };
}

/** Live pose name, or the dive / standing / goalie fallback when no sampler is installed. */
function volumePose(s: Skater): string {
  return poseUsedLabel(s, liveBoardPose(s));
}

/** Non-goalie dive or divePoke. The body is flat, so the cylinder top is DIVE_VOLUME_MAX_Y. */
function flatDiveSkater(s: Skater): boolean {
  if (s.kind === "goalie" || s.dive <= 0.04) return false;
  const pose = volumePose(s);
  return pose === "dive" || pose === "divePoke";
}

/** Puck is outside the flat dive cylinder. Standing and goalie volumes are not cleared here. */
function puckClearsFlatDive(s: Skater, y: number): boolean {
  return flatDiveSkater(s) && (y > DIVE_VOLUME_MAX_Y || y < PUCK_BODY_MIN_Y);
}

/** Far, slow pucks stay on the point test. A nearby puck or a shot over 10 m/s sweeps. */
function goaliePuckNeedsSweep(g: Skater, puck: Puck): boolean {
  if (Math.hypot(puck.vx, puck.vy, puck.vz) > 10) return true;
  return Math.hypot(puck.x - g.x, puck.z - g.z) <= 3;
}

/** Top of the body volume the puck tests select for this skater right now. */
function puckVolumeMaxY(s: Skater): number {
  if (flatDiveSkater(s)) return DIVE_VOLUME_MAX_Y;
  if (s.dive > 0.04 || s.kind !== "goalie") return PUCK_BODY_MAX_Y;
  return GOAL_H - GOALIE_TORSO_TOP_INSET;
}

function equipmentHits(g: Skater, x: number, y: number, z: number, sweepDt?: number): boolean {
  const end = goalieOwnEnd(g);
  const creaseDepth = Math.abs(g.x - end * GOAL_LINE_X);
  const xTol = Math.max(0.62, creaseDepth + 0.18);
  if (Math.abs(x - g.x) > xTol) return false;
  const shapes = g.goaliePartShapes;
  if (shapes && shapes.length > 0) {
    // The end of the step is the puck's current point. Sweep back one velocity
    // step so a fast puck cannot skip the pads between samples.
    if (sweepDt !== undefined && goaliePuckNeedsSweep(g, world.puck)) {
      const puck = world.puck;
      return goaliePartShapeSweep(
        shapes,
        x - puck.vx * sweepDt,
        y - puck.vy * sweepDt,
        z - puck.vz * sweepDt,
        x,
        y,
        z,
      );
    }
    return goaliePartShapeHits(shapes, x, y, z);
  }
  if (
    Math.abs(x - g.x) < GOALIE_TORSO_HALF_X &&
    Math.abs(z - g.z) < GOALIE_TORSO_HALF_Z &&
    y < GOAL_H - GOALIE_TORSO_TOP_INSET &&
    y > GOALIE_TORSO_MIN_Y
  )
    return true;
  const upperPose = volumePose(g);
  if (
    (upperPose === "goalieUpright" ||
      upperPose === "goalieUprightGlove" ||
      upperPose === "goalieUprightBlocker") &&
    Math.abs(x - g.x) < GOALIE_TORSO_HALF_X + 0.08 &&
    Math.abs(z - g.z) < GOALIE_TORSO_HALF_Z + 0.06 &&
    y < GOAL_H + 0.18 &&
    y > 0.9
  )
    return true;
  const blade = stickBlade(g);
  if (Math.hypot(x - blade.x, z - blade.z) < 0.22 && y < 0.55) return true;
  return equipmentCovers(g, y, z);
}

function cpuSaveMiss(g: Skater, y: number, z: number): boolean {
  if (deflectSaveWhiff()) return true;
  if (butterflyHandSave(g, y, z)) return false;
  const n = world.reboundN;
  if (g.side === "home") {
    const idle = userIdle();
    if (n < 1 && !idle) return false;
    let miss = n < 1 ? 0.14 : n === 1 ? 0.26 : Math.min(0.74, 0.26 + (n - 1) * 0.24);
    if (idle) miss += 0.12 + Math.min(0.28, (world.time - world.lastUserActT - 1.6) * 0.05);
    const shooter = world.lastShooter !== null ? world.skaters[world.lastShooter] : undefined;
    if (shooter?.side === "away" && rushCounts("away").defenders === 0) {
      miss += n >= 2 ? 0.42 : 0.28;
    }
    if (whiffHot() && shooter?.side === "away") miss += 0.36;
    if (Math.abs(z - g.z) > 0.45) miss += 0.08;
    if (y > 0.88) miss += 0.07;
    return simRand() < miss;
  }
  const body = Math.abs(z - g.z) < 0.4 && y < 0.75;
  if (body && n < 1) return false;
  let miss = 0.08;
  if (world.lastShotSlap) {
    if (world.lastShotDist > GOAL_LINE_X - BLUE_X + 0.4) miss -= 0.2;
    else miss += 0.08;
  }
  if (world.lastShotOneTimer) {
    const shooter = world.lastShooter !== null ? world.skaters[world.lastShooter] : undefined;
    const rush = shooter ? rushCounts(shooter.side) : { attackers: 0, defenders: 1 };
    const lines = oneTimerLinesAtSave();
    let bonus = 0.012;
    if (rush.defenders === 0 && rush.attackers >= 2) bonus = 0.82;
    else if (world.lastShotDist > 12.2 || (shooter && defendersInLane(shooter) > 0)) bonus = 0.02;
    else if (world.lastOneTimerDanger > 0.22) bonus = 0.03 + world.lastOneTimerDanger * 0.22;
    if (lines >= 2) bonus = 0;
    else if (lines >= 1) bonus *= 0.15;
    // Own half matches a normal shot. Neutral zone keeps a quarter of the bonus, capped.
    if (otZone === "own") bonus = 0;
    else if (otZone === "nz") bonus = Math.min(0.05, bonus * 0.25);
    miss += bonus;
  }
  if (world.lastShotRedirect) miss += 0.16;
  if (Math.abs(z) > 0.62) miss += 0.18;
  if (y > 0.88) miss += 0.12;
  if (world.wrapBehind) miss += 0.2;
  if (n >= 1) miss += n === 1 ? 0.22 : Math.min(0.64, 0.22 + (n - 1) * 0.2);
  if (body) miss *= 0.45;
  miss *= 1.55 - cpuMul("g");
  const chain = world.passChain;
  miss += chain >= 3 ? 0.38 : chain === 2 ? 0.24 : chain === 1 ? 0.12 : 0;
  // After the body and skill scales, so a screen is still a small extra miss.
  miss += 0.08 * shotLaneScreenStrength();
  if (miss > 0.7) miss = 0.7;
  return simRand() < miss;
}

/**
 * TEMP debug. Pose inference writes the crease-stance map. The inferrer installs
 * a guard so a dump read can put that map back and leave the sweep alone.
 */
let goalieCreaseStanceGuard: (() => () => void) | null = null;

export function setGoalieCreaseStanceGuard(fn: (() => () => void) | null): void {
  goalieCreaseStanceGuard = fn;
}

type GoalieShapeAabb = {
  minX: number;
  minY: number;
  minZ: number;
  maxX: number;
  maxY: number;
  maxZ: number;
};

/** Last world.lastShoot already sent to artifacts/goalie-shapes-dump.json. */
let goalieShapeDumpShot = Number.NaN;
const goalieShapeDumpFrames: unknown[] = [];

function debugMatrix16(m: readonly number[]): number[] {
  const out = new Array<number>(16);
  for (let i = 0; i < 16; i++) out[i] = m[i] ?? 0;
  return out;
}

/**
 * World AABB of one posed prism. Eight corners of the local box, then min/max.
 * A cylinder's local box is centered on XZ with half-extents max(r0, r1).
 */
function debugGoalieShapeAabb(shape: GoaliePartShape): GoalieShapeAabb {
  const cx = shape.kind === "box" ? shape.cx : 0;
  const cy = shape.cy;
  const cz = shape.kind === "box" ? shape.cz : 0;
  const hx = shape.kind === "box" ? shape.hx : Math.max(shape.r0, shape.r1);
  const hy = shape.hy;
  const hz = shape.kind === "box" ? shape.hz : Math.max(shape.r0, shape.r1);
  const m = shape.m;
  let minX = Infinity;
  let minY = Infinity;
  let minZ = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  let maxZ = -Infinity;
  for (const x of [cx - hx, cx + hx]) {
    for (const y of [cy - hy, cy + hy]) {
      for (const z of [cz - hz, cz + hz]) {
        const wx = (m[0] ?? 0) * x + (m[4] ?? 0) * y + (m[8] ?? 0) * z + (m[12] ?? 0);
        const wy = (m[1] ?? 0) * x + (m[5] ?? 0) * y + (m[9] ?? 0) * z + (m[13] ?? 0);
        const wz = (m[2] ?? 0) * x + (m[6] ?? 0) * y + (m[10] ?? 0) * z + (m[14] ?? 0);
        if (wx < minX) minX = wx;
        if (wy < minY) minY = wy;
        if (wz < minZ) minZ = wz;
        if (wx > maxX) maxX = wx;
        if (wy > maxY) maxY = wy;
        if (wz > maxZ) maxZ = wz;
      }
    }
  }
  return { minX, minY, minZ, maxX, maxY, maxZ };
}

function debugGoalieShapeRecord(shape: GoaliePartShape): {
  kind: "box" | "cylinder";
  cx?: number;
  cy: number;
  cz?: number;
  hx?: number;
  hy: number;
  hz?: number;
  r0?: number;
  r1?: number;
  m: number[];
  aabb: GoalieShapeAabb;
} {
  const m = debugMatrix16(shape.m);
  const aabb = debugGoalieShapeAabb(shape);
  if (shape.kind === "cylinder") {
    return { kind: "cylinder", cy: shape.cy, hy: shape.hy, r0: shape.r0, r1: shape.r1, m, aabb };
  }
  return {
    kind: "box",
    cx: shape.cx,
    cy: shape.cy,
    cz: shape.cz,
    hx: shape.hx,
    hy: shape.hy,
    hz: shape.hz,
    m,
    aabb,
  };
}

/** Pose name and zone stance. Caches written by that read are put back. */
function debugReadGoalieLabels(g: Skater): { goalieZKind: GoalieZKind | null; pose: string } {
  const iron = [...ironPoseLatch.entries()];
  const postKey = postMemoKey;
  const post = [...postMemo.entries()];
  const barKey = barMemoKey;
  const bar = [...barMemo.entries()];
  const dives = [...goalieDiveSave.entries()];
  const hands = [...goalieHandSave.entries()];
  const restoreCrease = goalieCreaseStanceGuard?.() ?? null;
  try {
    return { pose: volumePose(g), goalieZKind: goalieZKind(g) };
  } finally {
    ironPoseLatch.clear();
    for (const [id, rec] of iron) ironPoseLatch.set(id, rec);
    postMemoKey = postKey;
    postMemo.clear();
    for (const [side, hit] of post) postMemo.set(side, hit);
    barMemoKey = barKey;
    barMemo.clear();
    for (const [side, hit] of bar) barMemo.set(side, hit);
    goalieDiveSave.clear();
    for (const [id, pose] of dives) goalieDiveSave.set(id, pose);
    goalieHandSave.clear();
    for (const [id, rec] of hands) goalieHandSave.set(id, rec);
    restoreCrease?.();
  }
}

function debugGoalieIsUpright(pose: string, zKind: GoalieZKind | null): boolean {
  if (
    pose === "goalieUpright" ||
    pose === "goalieUprightGlove" ||
    pose === "goalieUprightBlocker"
  ) {
    return true;
  }
  return zKind === "upright";
}

/** One frame per shot, and only after the mesh has sampled part shapes. */
function debugDumpUprightGoalieShapes(puck: Puck): void {
  try {
    if (world.lastShoot === goalieShapeDumpShot) return;
    const goalies: {
      id: number;
      x: number;
      z: number;
      goalieZKind: GoalieZKind | null;
      pose: string;
      shapes: ReturnType<typeof debugGoalieShapeRecord>[];
    }[] = [];
    for (const g of world.skaters) {
      if (g.kind !== "goalie") continue;
      if (Math.hypot(puck.x - g.x, puck.z - g.z) > 1.5) continue;
      const labels = debugReadGoalieLabels(g);
      if (!debugGoalieIsUpright(labels.pose, labels.goalieZKind)) continue;
      const shapes = g.goaliePartShapes;
      if (!shapes || shapes.length === 0) continue;
      goalies.push({
        id: g.id,
        x: g.x,
        z: g.z,
        goalieZKind: labels.goalieZKind,
        pose: labels.pose,
        shapes: shapes.map(debugGoalieShapeRecord),
      });
    }
    if (goalies.length === 0) return;
    goalieShapeDumpShot = world.lastShoot;
    if (!import.meta.env.DEV) return;
    if (typeof window === "undefined" || typeof fetch !== "function") return;
    const origin = window.location?.origin;
    if (!origin) return;
    goalieShapeDumpFrames.push({
      time: world.time,
      lastShoot: world.lastShoot,
      puck: { x: puck.x, y: puck.y, z: puck.z, vx: puck.vx, vy: puck.vy, vz: puck.vz },
      goalies,
    });
    void fetch(`${origin}/api/goalie-shapes-dump`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ frames: goalieShapeDumpFrames }, null, 2),
    }).catch(() => {});
  } catch {
    // Debug only. A dump failure must not change the sweep.
  }
}

function tryGoalieSweep(
  puck: Puck,
  prevX: number,
  prevZ: number,
  prevY: number,
  dt: number,
): boolean {
  if (periodEndLive()) return false;
  if (goalieBankLive && world.goalieShot === "score") return false;
  if (puck.owner !== null || world.whistle === "goal") return false;
  const spd = Math.hypot(puck.vx, puck.vz);
  if (spd < 1.4) return false;
  // TEMP: upright goalie shapes, one frame per shot. Not part of the hit test.
  debugDumpUprightGoalieShapes(puck);
  for (const g of world.skaters) {
    if (g.kind !== "goalie") continue;
    if (world.lastPasser === g.id && world.time - world.lastPass < 1.05) continue;
    const n = Math.max(6, Math.min(16, Math.ceil(spd * 0.4)));
    for (let i = 0; i <= n; i++) {
      const u = i / n;
      const x = prevX + (puck.x - prevX) * u;
      const z = prevZ + (puck.z - prevZ) * u;
      const y = prevY + (puck.y - prevY) * u;
      const onStick = goalieStickShot(g, x, y, z);
      const inEquipment = Math.abs(x - g.x) <= 0.62;
      const gloveHit = inEquipment && onGloveSave(g, y, z) && !onStick;
      const onBlocker = inEquipment && !onStick && !gloveHit && blockerShotSave(g, y, z);
      if (!onStick && !onBlocker && !equipmentHits(g, x, y, z, i === n ? dt : undefined)) continue;
      if (deflectSaveWhiff()) continue;
      if (goalieKeepsIcePass(g, y)) {
        seatPuckOnContact(puck, x, y, z);
        grantGoalieIcePass(g);
        return true;
      }
      // Body/equipment hit is always a contact. Miss only changes rebound quality.
      const muffed = !onStick && !onBlocker && cpuSaveMiss(g, y, z) && !takeGoalieDeflectIn(g);
      const out = attackDir(g.side);
      let reboundChance = g.side === "home" ? 0.22 : 0.9;
      if (world.lastShotOneTimer) {
        const sh = world.lastShooter !== null ? world.skaters[world.lastShooter] : undefined;
        const far = world.lastShotDist > 12.2;
        const clutter = sh ? defendersInLane(sh) > 0 : false;
        reboundChance = oneTimerReboundChance(reboundChance, far || clutter, g.side);
      }
      if (muffed) reboundChance = Math.max(reboundChance, 0.85);
      seatPuckOnContact(puck, x, y, z);
      // Force the puck outside the helmet / body volume before any
      // residual into-net velocity is applied. Prevents phasing on thin prisms.
      if (!onStick && !onBlocker && !gloveHit) {
        pushPuckOutsideGoalie(g, puck, x, y, z);
      }
      if (pathMeetsMouth(puck.x, puck.y, puck.z, puck.vx, puck.vy, puck.vz)) noteShotOnGoal();
      applyGoalieSave(g, puck, reboundChance, g.x + out * 0.65, gloveHit, onStick, onBlocker);
      return true;
    }
  }
  return false;
}

/**
 * Save attempt at the pipe, before iron.
 * Arriving on the post is not a reason to pass. A miss here still hits iron.
 * Over the bar is not a save. A wide miss never reaches this call.
 */
function tryDefendPost(puck: Puck, side: 1 | -1, zPost: number, yHit: number): boolean {
  if (deflectSaveWhiff()) return false;
  const g = defendingGoalie(side);
  if (!g || g.tumble !== 0 || g.struck > 0.45) return false;
  if (yHit > GOAL_H - 0.04) return false;
  if (world.lastPasser === g.id && world.time - world.lastPass < 1.05) return false;
  const spot = postSaveAnchor(g, zPost);
  if (Math.hypot(g.x - spot.x, g.z - spot.z) > 0.42) return false;
  const shooter = world.lastShooter !== null ? world.skaters[world.lastShooter] : undefined;
  const rush = shooter ? rushCounts(shooter.side) : { attackers: 0, defenders: 1 };
  const oddMan = world.lastShotOneTimer && rush.defenders === 0 && rush.attackers >= 2;
  const farOt = world.lastShotOneTimer && world.lastShotDist > 12.2;
  const clutterOt = !!(world.lastShotOneTimer && shooter && defendersInLane(shooter) > 0);
  if (oddMan && otZone === "oz" && g.side === "away" && simRand() < 0.92) return false;
  if (oddMan && otZone === "nz" && g.side === "away" && simRand() < 0.2) return false;
  if (
    g.side === "home" &&
    shooter?.side === "away" &&
    world.reboundN >= 1 &&
    rush.defenders === 0
  ) {
    if (simRand() < (world.reboundN >= 2 ? 0.58 : 0.3)) return false;
  }
  if (
    world.lastShotOneTimer &&
    otZone === "oz" &&
    !farOt &&
    !clutterOt &&
    world.lastOneTimerDanger > 0.48 &&
    Math.abs(zPost - g.z) > 0.38 &&
    simRand() < world.lastOneTimerDanger * 0.32
  ) {
    return false;
  }
  if (shotLaneScreenStrength() > 0 && simRand() < 0.12 * shotLaneScreenStrength()) return false;
  if (shotWasDeflected() && simRand() < 0.18) return false;
  if (g.side === "home" && whiffHot() && shooter?.side === "away" && simRand() < 0.4) return false;
  if (cpuSaveMiss(g, yHit, zPost)) return false;
  const mouth = side * GOAL_LINE_X;
  seatPuckOnContact(puck, mouth, yHit, zPost);
  applyGoalieSave(
    g,
    puck,
    g.side === "home" ? 0.22 : 0.9,
    mouth - side * (0.55 + simRand() * 0.4),
    onGloveSave(g, yHit, zPost),
  );
  return true;
}

type LineTouch = { onStick: boolean; gloveHit: boolean; onBlocker: boolean };

/** Where the puck met the goal line this step, before the cage moved it. */
let lineCrossX = 0;
let lineCrossY = 0;
let lineCrossZ = 0;
/** Side whose crossing trySave already accepted or rejected. The scoring path must not roll it again. */
let lineSaveSide: 1 | -1 | 0 = 0;

function lineTouchAt(g: Skater, xAt: number, yAt: number, zAt: number): LineTouch | null {
  const onStick = goalieStickShot(g, xAt, yAt, zAt);
  const gloveHit = onGloveSave(g, yAt, zAt) && !onStick;
  const onBlocker = !onStick && !gloveHit && blockerShotSave(g, yAt, zAt);
  const end = goalieOwnEnd(g);
  const creaseDepth = Math.abs(g.x - end * GOAL_LINE_X);
  const xTol = Math.max(0.62, creaseDepth + 0.18);
  const atGoalie = Math.abs(xAt - g.x) <= xTol;
  if (!(equipmentHits(g, xAt, yAt, zAt) || onStick || (atGoalie && (gloveHit || onBlocker)))) {
    return null;
  }
  return { onStick, gloveHit, onBlocker };
}

function lineSaveWhiff(g: Skater, yAt: number, zAt: number): boolean {
  if (deflectSaveWhiff()) return true;
  const shooter = world.lastShooter !== null ? world.skaters[world.lastShooter] : undefined;
  const rush = shooter ? rushCounts(shooter.side) : { attackers: 0, defenders: 1 };
  const oddMan = world.lastShotOneTimer && rush.defenders === 0 && rush.attackers >= 2;
  const farOt = world.lastShotOneTimer && world.lastShotDist > 12.2;
  const clutterOt = !!(world.lastShotOneTimer && shooter && defendersInLane(shooter) > 0);
  if (oddMan && otZone === "oz" && g.side === "away" && simRand() < 0.92) return true;
  if (oddMan && otZone === "nz" && g.side === "away" && simRand() < 0.2) return true;
  if (
    g.side === "home" &&
    shooter?.side === "away" &&
    world.reboundN >= 1 &&
    rush.defenders === 0
  ) {
    if (simRand() < (world.reboundN >= 2 ? 0.58 : 0.3)) return true;
  }
  if (
    world.lastShotOneTimer &&
    otZone === "oz" &&
    !farOt &&
    !clutterOt &&
    world.lastOneTimerDanger > 0.48 &&
    Math.abs(zAt - g.z) > 0.38 &&
    simRand() < world.lastOneTimerDanger * 0.32
  ) {
    return true;
  }
  if (shotLaneScreenStrength() > 0 && simRand() < 0.12 * shotLaneScreenStrength()) return true;
  if (shotWasDeflected() && simRand() < 0.18) return true;
  if (g.side === "home" && whiffHot() && shooter?.side === "away" && simRand() < 0.4) return true;
  if (cpuSaveMiss(g, yAt, zAt)) return true;
  return false;
}

function lineSaveRebound(g: Skater): number {
  const shooter = world.lastShooter !== null ? world.skaters[world.lastShooter] : undefined;
  const farOt = world.lastShotOneTimer && world.lastShotDist > 12.2;
  const clutterOt = !!(world.lastShotOneTimer && shooter && defendersInLane(shooter) > 0);
  let reboundChance = g.side === "home" ? 0.22 : 0.9;
  if (world.lastShotOneTimer)
    reboundChance = oneTimerReboundChance(reboundChance, farOt || clutterOt, g.side);
  return reboundChance;
}

/** Own half keeps a normal rebound. Neutral zone adds a little. Offensive zone keeps the one-timer rebound. */
function oneTimerReboundChance(base: number, hot: boolean, side: "home" | "away"): number {
  if (otZone === "own") return base;
  if (otZone === "nz") return Math.min(0.94, base + 0.04);
  if (hot) return 0.98;
  return Math.max(base, side === "away" ? 0.96 : 0.78);
}

function mouthAt(
  prevX: number,
  prevY: number,
  prevZ: number,
  endX: number,
  endY: number,
  endZ: number,
  mouth: number,
): { xAt: number; yAt: number; zAt: number } {
  const span = endX - prevX;
  const t = Math.abs(span) < 1e-6 ? 1 : Math.max(0, Math.min(1, (mouth - prevX) / span));
  return {
    xAt: mouth,
    yAt: prevY + (endY - prevY) * t,
    zAt: prevZ + (endZ - prevZ) * t,
  };
}

function trySave(puck: Puck, prevX: number, prevZ: number, prevY: number): boolean {
  if (periodEndLive()) return false;
  if (goalieBankLive && world.goalieShot === "score") return false;
  for (const side of [1, -1] as const) {
    const mouth = side * GOAL_LINE_X;
    const crossed =
      (prevX - mouth) * (puck.x - mouth) <= 0 &&
      Math.abs(puck.vx) > 0.4 &&
      Math.sign(puck.vx) === side;
    if (!crossed) continue;
    if (puck.y > GOAL_H - 0.05 || Math.abs(puck.z) > GOAL_W / 2 - 0.04) continue;
    const g = defendingGoalie(side);
    if (!g) continue;
    if (world.lastPasser === g.id && world.time - world.lastPass < 1.05) return false;

    const at = mouthAt(prevX, prevY, prevZ, lineCrossX, lineCrossY, lineCrossZ, mouth);
    const touch = lineTouchAt(g, at.xAt, at.yAt, at.zAt);
    lineSaveSide = side;
    if (!touch) return false;
    if (lineSaveWhiff(g, at.yAt, at.zAt)) return false;
    noteShotOnGoal();
    seatPuckOnContact(puck, at.xAt, at.yAt, at.zAt);
    applyGoalieSave(
      g,
      puck,
      lineSaveRebound(g),
      mouth - side * (0.55 + simRand() * 0.4),
      touch.gloveHit,
      touch.onStick,
      touch.onBlocker,
    );
    return true;
  }
  return false;
}

function maybeRedirect(puck: Puck): void {
  if (periodEndLive()) return;
  if (!world.lastShotSlap || world.lastShotRedirect) return;
  if (world.time - world.lastShoot > 0.7) return;
  const shooter = world.lastShooter !== null ? world.skaters[world.lastShooter] : null;
  if (!shooter) return;
  const attack = attackDir(shooter.side);
  const netX = attack * GOAL_LINE_X;
  const distMouth = (netX - puck.x) * attack;
  if (distMouth < 0.6 || distMouth > 8) return;
  for (const s of world.skaters) {
    if (s.side !== shooter.side || s.kind === "goalie" || s.id === shooter.id) continue;
    const inSlot =
      (netX - s.x) * attack > 0.4 && (netX - s.x) * attack < 5.2 && Math.abs(s.z) < 2.6;
    if (!inSlot) continue;
    const blade = stickBlade(s);
    const dx = blade.x - puck.x;
    const dz = blade.z - puck.z;
    const along = dx * puck.vx + dz * puck.vz;
    if (along < 0) continue;
    const dist = Math.hypot(dx, dz);
    if (dist > 0.55) continue;
    if (pathMeetsMouth(puck.x, puck.y, puck.z, puck.vx, puck.vy, puck.vz)) noteShotOnGoal();
    markShotDeflected();
    const g = world.skaters.find((p) => p.kind === "goalie" && p.side !== shooter.side);
    const open = g ? -Math.sign(g.z || puck.z || 1) : Math.sign(simRand() - 0.5);
    const spd = Math.hypot(puck.vx, puck.vz);
    const nd = Math.hypot(netX - puck.x, open * 0.7 - puck.z) || 1;
    puck.vx = ((netX - puck.x) / nd) * spd * 0.92;
    puck.vz = ((open * 0.72 - puck.z) / nd) * spd * 0.92;
    puck.vy = 0.35;
    world.lastShotRedirect = true;
    touchFlight("poke", s);
    return;
  }
}

function stepOneRef(r: Referee, lane: 1 | -1, dt: number): void {
  r.poseT += dt;
  if (r.struck > 0 || r.tumble !== 0) {
    advanceCheckedRef(r, dt);
    r.vx *= Math.exp(-3.2 * dt);
    r.vz *= Math.exp(-3.2 * dt);
    r.x += r.vx * dt;
    r.z += r.vz * dt;
    collideRefIce(r);
    return;
  }
  refOnAbsorb.delete(r);
  if (refBackInPlay()) refStayPut.delete(r);
  if (world.drillWon && world.goalTicker > 0) {
    const netX = world.homeAttack * GOAL_LINE_X;
    if (refStayPut.has(r)) {
      holdCheckedRef(r, netX, dt);
      return;
    }
    const standX = netX - Math.sign(netX || 1) * 4.4;
    const boardZ = lane * REF_BOARD_Z;
    r.x += (standX - r.x) * Math.min(1, 3.6 * dt);
    r.z += (boardZ * 0.42 - r.z) * Math.min(1, 3.6 * dt);
    r.yaw = turnToward(r.yaw, netX - r.x, -r.z, 10, dt);
    r.pose = "goal";
    return;
  }
  const boardZ = lane * REF_BOARD_Z;
  const dropping = r === refForLane(dropperLane());
  const quadOnly = r === world.ref3 || r === world.ref4;
  if (world.faceoff && world.faceoffPhase !== "live") {
    refStayPut.delete(r);
    if (dropping) {
      r.x += (world.faceX - r.x) * Math.min(1, 8 * dt);
      r.z += (world.faceZ + lane * REF_STAND - r.z) * Math.min(1, 8 * dt);
      r.yaw = turnToward(r.yaw, world.faceX - r.x, world.faceZ - r.z, 6, dt);
      r.pose = "drop";
    } else if (quadOnly) {
      const q = refQuadrant(r);
      if (q) {
        const k = Math.min(1, 4 * dt);
        r.x += (q.sx * REF_QUAD_X - r.x) * k;
        r.z += (q.sz * REF_BOARD_Z - r.z) * k;
      }
      r.yaw = turnToward(r.yaw, world.faceX - r.x, world.faceZ - r.z, 5, dt);
      r.pose = "idle";
    } else {
      r.x += (world.faceX - r.x) * Math.min(1, 4 * dt);
      r.z += (boardZ - r.z) * Math.min(1, 4 * dt);
      r.yaw = turnToward(r.yaw, world.faceX - r.x, world.faceZ - r.z, 5, dt);
      r.pose = "idle";
    }
    return;
  }
  if (world.stoppage) {
    const puck = world.puck;
    if (world.whistle === "goal") {
      if (useGame.getState().clockMode === "game") {
        const q = refQuadrant(r);
        if (q) {
          const k = Math.min(1, 2.4 * dt);
          r.x += (q.sx * REF_QUAD_X - r.x) * k;
          r.z += (q.sz * REF_BOARD_Z - r.z) * k;
        }
        r.yaw = turnToward(r.yaw, puck.x - r.x, puck.z - r.z, 3, dt);
        r.pose = "goal";
        return;
      }
      const netX =
        world.goalSide === "home"
          ? world.homeAttack * GOAL_LINE_X
          : -world.homeAttack * GOAL_LINE_X;
      if (refStayPut.has(r)) {
        holdCheckedRef(r, netX, dt);
        return;
      }
      const standX = netX - Math.sign(netX || 1) * 4.4;
      r.x += (standX - r.x) * Math.min(1, 3.6 * dt);
      r.z += (boardZ * 0.42 - r.z) * Math.min(1, 3.6 * dt);
      r.yaw = turnToward(r.yaw, netX - r.x, -r.z, 10, dt);
      r.pose = "goal";
      return;
    }
    if (quadOnly) {
      const q = refQuadrant(r);
      if (q) {
        const k = Math.min(1, 3.2 * dt);
        r.x += (q.sx * REF_QUAD_X - r.x) * k;
        r.z += (q.sz * REF_BOARD_Z - r.z) * k;
      }
      r.yaw = turnToward(r.yaw, puck.x - r.x, puck.z - r.z, 5, dt);
      return;
    }
    r.x += (puck.x - r.x) * Math.min(1, 3.2 * dt);
    r.z += (boardZ - r.z) * Math.min(1, 3.2 * dt);
    r.yaw = turnToward(r.yaw, puck.x - r.x, puck.z - r.z, 5, dt);
    return;
  }
  const puck = world.puck;
  if (useGame.getState().clockMode === "game") {
    const q = refQuadrant(r);
    if (q) {
      const k = Math.min(1, 2.4 * dt);
      r.x += (q.sx * REF_QUAD_X - r.x) * k;
      r.z += (q.sz * REF_BOARD_Z - r.z) * k;
      r.yaw = turnToward(r.yaw, puck.x - r.x, puck.z - r.z, 3, dt);
      r.pose = "idle";
      return;
    }
  }
  r.x += (puck.x * 0.58 - r.x) * Math.min(1, 2.1 * dt);
  r.z += (boardZ - r.z) * Math.min(1, 2.6 * dt);
  r.yaw = turnToward(r.yaw, puck.x - r.x, puck.z - r.z, 3, dt);
  r.pose = "idle";
}

const GOAL_REF_SPOTS = [
  { z: -3.15, depth: 3.35 },
  { z: -1.05, depth: 2.7 },
  { z: 1.05, depth: 2.7 },
  { z: 3.15, depth: 3.35 },
];

function refNetSlot(r: Referee): number {
  if (r === world.ref2) return 1;
  if (r === world.ref3) return 2;
  if (r === world.ref4) return 3;
  return 0;
}

function skateRefToConcedingNet(r: Referee, dt: number): void {
  const netX =
    world.goalSide === "home" ? world.homeAttack * GOAL_LINE_X : -world.homeAttack * GOAL_LINE_X;
  if (refStayPut.has(r)) {
    holdCheckedRef(r, netX, dt);
    return;
  }
  const spot = GOAL_REF_SPOTS[refNetSlot(r)]!;
  const into = -Math.sign(netX || 1);
  const k = Math.min(1, 3.6 * dt);
  r.x += (netX + into * spot.depth - r.x) * k;
  r.z += (spot.z - r.z) * k;
  r.yaw = turnToward(r.yaw, netX - r.x, -r.z, 10, dt);
  r.pose = "goal";
}

function stepRef(dt: number): void {
  const mode = useGame.getState().clockMode;
  if (mode === "drill") {
    stepDrillRefs(dt);
    parkRefAway(world.ref3);
    parkRefAway(world.ref4);
    return;
  }
  stepOneRef(world.ref, 1, dt);
  if (mode !== "practice") stepOneRef(world.ref2, -1, dt);
  if (mode === "game") {
    stepOneRef(world.ref3, 1, dt);
    stepOneRef(world.ref4, -1, dt);
  } else {
    parkRefAway(world.ref3);
    parkRefAway(world.ref4);
  }
}

function checkCover(dt: number, act: Actions): void {
  if (periodEndLive()) return;
  if (world.shootout) return;
  const puck = world.puck;
  if (puck.owner !== null) {
    const holder = world.skaters[puck.owner];
    if (holder?.kind === "goalie") {
      if (!goalieDefendZone(holder.side, puck.x)) {
        world.coverT = Math.max(0, world.coverT - dt * 2);
        return;
      }
      if (world.coverT <= 0) world.coverSideZ = puck.z;
      world.coverT += dt;
      if (holder.gloveFlash > 0.12) return;
      if (holder.side === "away") {
        goalieReleaseId = -1;
        const crash = creaseCrash(holder);
        const open = !Number.isFinite(crash) || crash > 2.15;
        if (open) return;
      }
      // No pass, shot, or saucer: whistle after 2 seconds of possession.
      // A, X, or Select held during that window adds 2 seconds to release.
      const playingPuck =
        holder.side === "home" && ((!world.faceoffA && act.aDown) || act.xDown || act.viewDown);
      if (playingPuck && goalieReleaseId !== holder.id && world.coverT - dt < COVER_HOLD) {
        goalieReleaseId = holder.id;
      }
      if (playingPuck && goalieReleaseId === holder.id) {
        if (world.coverT >= COVER_HOLD + GOALIE_RELEASE_EXTRA) whistleCover();
        return;
      }
      if (!playingPuck) goalieReleaseId = -1;
      if (world.coverT >= COVER_HOLD) whistleCover();
      return;
    }
    goalieReleaseId = -1;
    world.coverT = Math.max(0, world.coverT - dt * 2);
    return;
  }
  goalieReleaseId = -1;
  const passer = world.lastPasser !== null ? world.skaters[world.lastPasser] : undefined;
  const sincePass = world.time - world.lastPass;
  if (passer?.kind === "goalie" && sincePass < 1.65) {
    world.coverT = Math.max(0, world.coverT - dt * 4);
    return;
  }
  if (puck.y > 0.25) {
    world.coverT = Math.max(0, world.coverT - dt * 2);
    return;
  }
  const spd = Math.hypot(puck.vx, puck.vz);
  let covering: Skater | null = null;
  for (const s of world.skaters) {
    if (s.kind !== "goalie") continue;
    const side = defendDir(s.side);
    const netX = side * GOAL_LINE_X;
    const towardCenter = -side * (puck.x - netX);
    const inCrease =
      towardCenter > -0.2 && towardCenter < CREASE_R + 0.15 && Math.abs(puck.z) < 2.05;
    const d = Math.hypot(s.x - puck.x, s.z - puck.z);
    const blade = stickBlade(s);
    if (inCrease && d < 0.95 && spd < 2.6 && !segmentHitsCage(puck.x, puck.z, blade.x, blade.z)) {
      covering = s;
    }
  }
  if (covering) {
    noteUserPossession(covering.id);
    puck.owner = covering.id;
    noteControl(covering, "play");
    noteChainReception(covering);
    puck.vx = 0;
    puck.vz = 0;
    puck.vy = 0;
    puck.y = PUCK_Y;
    world.coverT = 0;
    world.coverSideZ = puck.z;
    covering.follow = 0;
    covering.windup = 0;
    return;
  }
  world.coverT = Math.max(0, world.coverT - dt * 2);
  if (world.coverT >= COVER_HOLD) whistleCover();
}

/** Drill, practice, and scrimmage never whistle a goalie cover. Game and roller do. */
function whistleCover(): void {
  const mode = useGame.getState().clockMode;
  if (mode === "drill" || mode === "practice" || mode === "scrimmage") return;
  startStoppage("cover");
}

function cpuOneTimerAttempt(s: Skater): boolean {
  if (s.side === "home" || s.id === world.userId || s.kind === "goalie") return false;
  if (s.stun > 0.04 || s.struck > 0.18 || s.dive > 0) return false;
  const attack = attackDir(s.side);
  const distMouth = (attack * GOAL_LINE_X - s.x) * attack;
  if (distMouth < 1.05 || distMouth > 24 || Math.abs(s.z) > 12) return false;
  const rolled = cpuOtRoll(world.lastPass, s.id);
  if (rolled !== null) return rolled;
  const rush = rushCounts(s.side);
  if (
    opposingGoalie(s.side) &&
    rush.defenders === 0 &&
    rush.attackers >= 2 &&
    distMouth < 17 &&
    Math.abs(s.z) < 10
  ) {
    setCpuOtRoll(world.lastPass, s.id, true);
    return true;
  }
  const lines = passLinesCrossed(world.lastPassX, s.x);
  const hot = distMouth < 15 && Math.abs(s.z) < 7.4;
  let p = hot ? 0.74 : distMouth < 20 ? 0.48 : 0.3;
  if (lines >= 2) p = hot ? 0.05 : 0.02;
  else if (lines >= 1) p = hot ? 0.15 : distMouth < 20 ? 0.08 : 0.04;
  const yes = simRand() < p;
  setCpuOtRoll(world.lastPass, s.id, yes);
  return yes;
}

function cpuOneTimerShot(s: Skater): void {
  cpuFinishOnNet(s, true);
}

function maybeLoadedSlap(s: Skater): boolean {
  if (s.id !== world.userId || s.kind === "goalie") return false;
  if (world.oneTimerArmed || world.windupCancel) return false;
  if (!(world.shotWindupT > SHOT_FULL_HOLD * 0.5)) return false;
  doShot(s, slapMx, slapMy, true, world.shotWindupT);
  return true;
}

/** Closest point on the carry shaft, knob to plate, and the shaftTouch radius. */
function shaftClosest(
  s: Skater,
  x: number,
  y: number,
  z: number,
): { x: number; y: number; z: number; r: number } {
  const yaw = s.yaw + Math.PI;
  const c = Math.cos(yaw);
  const si = Math.sin(yaw);
  const hand = skaterKnobLocal();
  const plate = skaterPlateLocal();
  const hx = s.x + hand.x * c + hand.z * si;
  const hz = s.z - hand.x * si + hand.z * c;
  const bx = s.x + plate.x * c + plate.z * si;
  const bz = s.z - plate.x * si + plate.z * c;
  const abx = bx - hx;
  const aby = plate.y - hand.y;
  const abz = bz - hz;
  const apx = x - hx;
  const apy = y - hand.y;
  const apz = z - hz;
  const ab2 = abx * abx + aby * aby + abz * abz || 1e-6;
  let u = (apx * abx + apy * aby + apz * abz) / ab2;
  if (u < 0) u = 0;
  else if (u > 1) u = 1;
  return {
    x: hx + abx * u,
    y: hand.y + aby * u,
    z: hz + abz * u,
    r: shaftTouchRadius(s),
  };
}

function shaftTouchRadius(s: Skater): number {
  return s.id === world.userId ? 0.28 : 0.2;
}

/** Top of the carry-shaft capsule shaftTouch tests. */
function shaftCapsuleMaxY(s: Skater): number {
  const hand = skaterKnobLocal();
  const plate = skaterPlateLocal();
  return Math.max(hand.y, plate.y) + shaftTouchRadius(s);
}

function shaftTouch(s: Skater, x: number, y: number, z: number): boolean {
  const p = shaftClosest(s, x, y, z);
  const dx = x - p.x;
  const dy = y - p.y;
  const dz = z - p.z;
  return dx * dx + dy * dy + dz * dz < p.r * p.r;
}

function bodyTouch(s: Skater, x: number, y: number, z: number, radScale = 1): boolean {
  if (y < PUCK_BODY_MIN_Y || y > PUCK_BODY_MAX_Y) return false;
  const rad = (s.radius + bodyTouchExtra(s.id)) * radScale;
  const dx = x - s.x;
  const dz = z - s.z;
  return dx * dx + dz * dz < rad * rad;
}

function grantFlightCarry(s: Skater): void {
  if (shootoutBlocksPuckPlay()) return;
  const blade = stickBlade(s);
  const puck = world.puck;
  if (segmentHitsCage(puck.x, puck.z, blade.x, blade.z)) return;
  noteUserPossession(s.id);
  puck.owner = s.id;
  puck.x = blade.x;
  puck.z = blade.z;
  puck.y = PUCK_Y;
  puck.vx = s.vx;
  puck.vz = s.vz;
  puck.vy = 0;
  world.goalieShot = null;
  const carriedPass =
    world.lastPassTo === s.id &&
    world.time - world.lastPass < 2.2 &&
    world.lastShoot < world.lastPass;
  if (carriedPass) noteChainReception(s);
  world.lastPassTo = null;
  noteControl(s, carriedPass ? "receive" : "play");
}

function interceptGoalieFlight(puck: Puck, prevX: number, prevY: number, prevZ: number): boolean {
  if (periodEndLive()) return false;
  if (world.goalieShot === null) return false;
  if (world.time - world.lastShoot > 3.2) return false;
  const shooter = world.lastShooter !== null ? world.skaters[world.lastShooter] : null;
  if (!shooter || shooter.kind !== "goalie") return false;
  const moving = Math.hypot(puck.vx, puck.vz);
  if (moving < 2.2 && puck.y < 0.4) return false;
  const dx = puck.x - prevX;
  const dy = puck.y - prevY;
  const dz = puck.z - prevZ;
  const span = Math.hypot(dx, dy, dz);
  const steps = Math.max(1, Math.ceil(span / 0.08));
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const x = prevX + dx * t;
    const y = prevY + dy * t;
    const z = prevZ + dz * t;
    if (Math.hypot(x - shooter.x, z - shooter.z) < 2.2) continue;
    let hit: Skater | null = null;
    let hitShaft = false;
    let hitY = y;
    for (const s of world.skaters) {
      if (s.kind === "goalie" || s.id === shooter.id) continue;
      if (dekeCommitBlocks(s.id)) continue;
      if (s.dive > 0.04) continue;
      const touchedBody = bodyTouch(s, x, y, z);
      if (!touchedBody && !shaftTouch(s, x, y, z)) continue;
      if (s.id === world.userId) {
        hit = s;
        hitShaft = !touchedBody;
        hitY = y;
        break;
      }
      if (!hit) {
        hit = s;
        hitShaft = !touchedBody;
        hitY = y;
      }
    }
    if (hit) {
      notePuckCollision(
        hit,
        hitY,
        true,
        hitShaft ? shaftCapsuleMaxY(hit) : PUCK_BODY_MAX_Y,
        hitShaft ? "capsule_intersect" : "cylinder_band",
      );
      grantFlightCarry(hit);
      return true;
    }
  }
  return false;
}

const DEAD_PUCK = 2.5;
const SKATE_REACH = 0.22;
/** How far the tape sits, plus a short pad, and never past the shaft length. */
function stickClaimRadius(s: Skater): number {
  const blade = stickBlade(s);
  const toBlade = Math.hypot(blade.x - s.x, blade.z - s.z);
  return Math.min(SKATER_STICK_LEN, toBlade + SKATER_STICK_LEN * 0.16);
}
const MATE_LOOSE_REACH = 1.3;
const MATE_LOOSE_SLOW = 4;

function loosePuckDead(puck: Puck): boolean {
  return Math.hypot(puck.vx, puck.vz) < DEAD_PUCK && puck.y < 0.38 && Math.abs(puck.vy) < 0.45;
}

/**
 * Puck in the skate circle around the body.
 * A stopped puck counts, and so does one moving with the skater.
 */
function puckSettledInSkates(s: Skater, puck: Puck): boolean {
  if (puck.y >= 0.38 || Math.abs(puck.vy) >= 0.45) return false;
  if (Math.hypot(s.x - puck.x, s.z - puck.z) > s.radius + SKATE_REACH) return false;
  if (Math.hypot(puck.vx, puck.vz) < DEAD_PUCK) return true;
  return Math.hypot(puck.vx - s.vx, puck.vz - s.vz) < DEAD_PUCK;
}

function segmentPointDist(
  x0: number,
  z0: number,
  x1: number,
  z1: number,
  px: number,
  pz: number,
): number {
  const abx = x1 - x0;
  const abz = z1 - z0;
  const ab2 = abx * abx + abz * abz;
  if (ab2 < 1e-8) return Math.hypot(px - x1, pz - z1);
  let u = ((px - x0) * abx + (pz - z0) * abz) / ab2;
  if (u < 0) u = 0;
  else if (u > 1) u = 1;
  return Math.hypot(px - (x0 + abx * u), pz - (z0 + abz * u));
}

/** Stamp a new user possession. A same-touch A release must not pass. */
function noteUserPossession(nextOwner: number | null): void {
  if (nextOwner === null || nextOwner !== world.userId) return;
  if (world.puck.owner === world.userId) return;
  world.userPossessedAt = world.time;
}

/**
 * Home defenseman on the puck's side wall. Null on the end glass, in open ice,
 * or when this is not a loose board pass. Closest to the travel line wins.
 * Two within 0.05 m keep the lower id.
 */
function boardRailDefense(): Skater | null {
  if (!boardPassLoose()) return null;
  const puck = world.puck;
  const wall = nearestBoards(puck.x, puck.z);
  if (Math.abs(wall.nz) <= 0.8) return null;
  const side = Math.sign(puck.z);
  if (side === 0) return null;
  const passerId = world.lastPasser;
  const sp = Math.hypot(puck.vx, puck.vz);
  let ux = 1;
  let uz = 0;
  if (sp > 0.5) {
    ux = puck.vx / sp;
    uz = puck.vz / sp;
  }
  let best: Skater | null = null;
  let bestLat = Infinity;
  for (const s of world.skaters) {
    if (s.side !== "home" || s.kind !== "defense") continue;
    if (passerId !== null && s.id === passerId) continue;
    if (s.stun > 0.04 || s.struck > 0.18 || s.dive > 0) continue;
    if (defenseLaneSign(s) !== side) continue;
    const along = (s.x - puck.x) * ux + (s.z - puck.z) * uz;
    const lat = Math.hypot(s.x - puck.x - ux * along, s.z - puck.z - uz * along);
    const closer = !best || lat < bestLat - 0.05;
    const tied = !!best && Math.abs(lat - bestLat) <= 0.05 && s.id < best.id;
    if (closer || tied) {
      if (closer) bestLat = lat;
      best = s;
    }
  }
  return best;
}

/** Same stick / rail window tryArmedBoardOneTimer already uses. lat is the body gap. */
function boardOneTimerWindow(
  s: Skater,
  puck: Puck,
  prevX: number,
  prevZ: number,
  ux: number,
  uz: number,
): { ok: boolean; lat: number } {
  const blade = stickBlade(s);
  const distPath = Math.min(
    Math.hypot(blade.x - puck.x, blade.z - puck.z),
    segmentPointDist(prevX, prevZ, puck.x, puck.z, blade.x, blade.z),
  );
  const along = (s.x - puck.x) * ux + (s.z - puck.z) * uz;
  const lat = Math.hypot(s.x - puck.x - ux * along, s.z - puck.z - uz * along);
  const onRail = !!boardRide || nearestBoards(puck.x, puck.z).dist <= 1.6;
  const latMax = onRail ? 1.9 : SKATER_STICK_LEN;
  const alongBack = onRail ? s.radius + 0.55 : s.radius + 0.08;
  const alongFront = onRail ? 2.05 : SKATER_STICK_LEN;
  const inLane = lat <= latMax && along >= -alongBack && along <= alongFront;
  return { ok: distPath < 0.55 || inLane, lat };
}

/**
 * Armed one-timer on a pass already classed as a board pass.
 * Shoot has to be buffered. The shot leaves from the blade with no owner,
 * so the receiver goes into the wrist or slap follow instead of a carry.
 * The named skater keeps the shot when he is in the window. On the rail, if
 * he is not, the side-wall defenseman in that same window takes it.
 */
function tryArmedBoardOneTimer(puck: Puck, prevX: number, prevZ: number): boolean {
  if (boardOneTimerExpired()) {
    cancelArmedOneTimer(true);
    return false;
  }
  if (!world.oneTimerArmed || world.oneTimerPass) return false;
  if (periodEndLive() || world.time - world.lastShoot < 0.05) return false;
  const sincePass = world.time - world.lastPass;
  // A live board pass outlives the 2.2s tape clock. The board cap is separate.
  if (sincePass < 0.04) return false;
  if (!(
    world.lastShoot < world.lastPass &&
    world.goalieSaveT < world.lastPass &&
    world.lastHitTime < world.lastPass
  )) {
    return false;
  }
  // boardPassLoose is the rim, bank, carom, or a fast puck already on the wall.
  // A rim still crossing center ice is not this.
  if (!boardPassLoose() || nearestBoards(puck.x, puck.z).dist > 2.2 || puck.y >= 0.55) return false;
  const passer = world.lastPasser !== null ? world.skaters[world.lastPasser] : null;
  if (!passer || passer.side !== "home") return false;

  const stepX = puck.x - prevX;
  const stepZ = puck.z - prevZ;
  const step = Math.hypot(stepX, stepZ);
  let ux = 1;
  let uz = 0;
  if (step > 0.02) {
    ux = stepX / step;
    uz = stepZ / step;
  } else {
    const sp = Math.hypot(puck.vx, puck.vz);
    if (sp > 0.5) {
      ux = puck.vx / sp;
      uz = puck.vz / sp;
    }
  }

  const namedId = world.lastPassTo;
  const bankOnly = boardPassIntent === "bank" && bankOtFirst >= 0 ? bankOtFirst : null;
  const onRail = !!boardRide || nearestBoards(puck.x, puck.z).dist <= 1.6;
  const pastBoardCap = boardOneTimerAge() > BOARD_ONE_TIMER_CAP;
  const blocked = (s: Skater) =>
    s.side !== "home" ||
    s.kind === "goalie" ||
    (s.id === passer.id && !selfBoardShotReady(s)) ||
    (pastBoardCap && !(selfBoardShotReady(s) && boardPassIntent === "rim")) ||
    shootoutBlocksPuckPlay() ||
    dekeCommitBlocks(s.id) ||
    s.stun > 0.04 ||
    s.struck > 0.18 ||
    s.dive > 0;
  let best: Skater | null = null;
  let bestLat = Infinity;
  const take = (s: Skater) => {
    if (blocked(s)) return;
    const win = boardOneTimerWindow(s, puck, prevX, prevZ, ux, uz);
    if (!win.ok) return;
    const self = selfBoardShooter(s);
    // A teammate already in this window keeps the shot. The passer takes it
    // only when no teammate is in the window.
    if (best && self && !selfBoardShooter(best)) return;
    if (best && !self && selfBoardShooter(best)) {
      bestLat = win.lat;
      best = s;
      return;
    }
    if (win.lat < bestLat) {
      bestLat = win.lat;
      best = s;
    }
  };
  if (bankOnly !== null) {
    const locked = world.skaters[bankOnly];
    if (locked) take(locked);
  } else {
    const named = namedId !== null ? world.skaters[namedId] : undefined;
    if (named && !blocked(named) && boardOneTimerWindow(named, puck, prevX, prevZ, ux, uz).ok) {
      take(named);
    } else if (onRail) {
      const wall = boardRailDefense();
      if (wall && !blocked(wall) && boardOneTimerWindow(wall, puck, prevX, prevZ, ux, uz).ok) {
        take(wall);
      } else if (namedId !== null) {
        if (named) take(named);
      } else {
        for (const s of world.skaters) take(s);
      }
    } else if (namedId !== null) {
      if (named) take(named);
    } else {
      for (const s of world.skaters) take(s);
    }
  }
  if (!best) return false;
  noteControl(best, "receive");
  noteChainReception(best);
  fireOneTimer(best);
  return true;
}

/**
 * Armed one-timer for the named receiver, on or off the boards.
 * The forehand plate sits about 1.1 m off a center the puck passes under,
 * so the 0.55 m plate test never sees that arrival. Short window only.
 */
function tryArmedReceiverOneTimer(puck: Puck, prevX: number, prevZ: number): boolean {
  const bankFirst =
    boardPassIntent === "bank" && bankOtFirst >= 0 ? world.skaters[bankOtFirst] : undefined;
  const named = world.lastPassTo !== null ? world.skaters[world.lastPassTo] : undefined;
  const passer = world.lastPasser !== null ? world.skaters[world.lastPasser] : null;
  // Unnamed rim or carom, after the glass: the passer can take the tight window.
  const selfPasser = passer && selfBoardShotReady(passer) ? passer : undefined;
  const s = bankFirst ?? named ?? selfPasser;
  if (!world.oneTimerArmed || world.oneTimerPass || !s) return false;
  if (periodEndLive() || world.time - world.lastShoot < 0.05) return false;
  const sincePass = world.time - world.lastPass;
  const sinceArm = oneTimerArmedAt >= 0 ? world.time - oneTimerArmedAt : sincePass;
  // A new press after a miss keeps this window open. An old pass with an old arm does not.
  if (sincePass < 0.04 || puck.y >= 0.55) return false;
  if (sincePass > 2.2 && sinceArm > 2.2) return false;
  if (!(
    world.lastShoot < world.lastPass &&
    world.goalieSaveT < world.lastPass &&
    world.lastHitTime < world.lastPass
  )) {
    return false;
  }
  if (!passer || passer.side !== "home") return false;
  if (shootoutBlocksPuckPlay()) return false;
  if (s.side !== "home" || s.kind === "goalie" || (s.id === passer.id && !selfBoardShotReady(s)))
    return false;
  if (dekeCommitBlocks(s.id) || s.stun > 0.04 || s.struck > 0.18 || s.dive > 0) return false;
  const stepX = puck.x - prevX;
  const stepZ = puck.z - prevZ;
  const step = Math.hypot(stepX, stepZ);
  let ux = 1;
  let uz = 0;
  if (step > 0.02) {
    ux = stepX / step;
    uz = stepZ / step;
  } else {
    const sp = Math.hypot(puck.vx, puck.vz);
    if (sp > 0.5) {
      ux = puck.vx / sp;
      uz = puck.vz / sp;
    }
  }
  const along = (s.x - puck.x) * ux + (s.z - puck.z) * uz;
  const lat = Math.hypot(s.x - puck.x - ux * along, s.z - puck.z - uz * along);
  // Beside the body, or within a stick length of arriving. Not a long prediction.
  if (lat > 0.85 || along < -(s.radius + 0.08) || along > SKATER_STICK_LEN) return false;
  if (lat > 0.45) {
    const { fx, fz } = heading(s.yaw);
    const ahead = (puck.x - s.x) * fx + (puck.z - s.z) * fz;
    if (ahead < -0.08) return false;
  }
  noteControl(s, "receive");
  noteChainReception(s);
  fireOneTimer(s);
  return true;
}

/**
 * Armed one-timer for the winger skating onto a shootable intercept.
 * The named receiver already had his turn. This does not require lastPassTo
 * or possession. The puck has to be at his body, and that body has to be a shot.
 */
function tryArmedMeetOneTimer(puck: Puck, prevX: number, prevZ: number): boolean {
  if (!world.oneTimerArmed || world.oneTimerPass || namedReceiverOwnsPass()) return false;
  if (periodEndLive() || world.time - world.lastShoot < 0.05) return false;
  const sincePass = world.time - world.lastPass;
  const sinceArm = oneTimerArmedAt >= 0 ? world.time - oneTimerArmedAt : sincePass;
  if (sincePass < 0.04 || puck.y >= 0.55) return false;
  if (sincePass > 2.2 && sinceArm > 2.2) return false;
  if (!(
    world.lastShoot < world.lastPass &&
    world.goalieSaveT < world.lastPass &&
    world.lastHitTime < world.lastPass
  )) {
    return false;
  }
  if (shootoutBlocksPuckPlay()) return false;
  const id = oneTimerMeetId();
  const s = id >= 0 ? world.skaters[id] : undefined;
  if (!s || s.side !== "home" || s.kind === "goalie") return false;
  if (dekeCommitBlocks(s.id) || s.stun > 0.04 || s.struck > 0.18 || s.dive > 0) return false;
  if (!receiveShotPlausible(s, s.x, s.z)) return false;
  const stepX = puck.x - prevX;
  const stepZ = puck.z - prevZ;
  const step = Math.hypot(stepX, stepZ);
  let ux = 1;
  let uz = 0;
  if (step > 0.02) {
    ux = stepX / step;
    uz = stepZ / step;
  } else {
    const sp = Math.hypot(puck.vx, puck.vz);
    if (sp > 0.5) {
      ux = puck.vx / sp;
      uz = puck.vz / sp;
    }
  }
  const along = (s.x - puck.x) * ux + (s.z - puck.z) * uz;
  const lat = Math.hypot(s.x - puck.x - ux * along, s.z - puck.z - uz * along);
  const latMax = s.radius + SKATER_STICK_LEN;
  if (lat > latMax || along < -(s.radius + 0.08) || along > SKATER_STICK_LEN) return false;
  if (lat > 0.45) {
    const { fx, fz } = heading(s.yaw);
    const ahead = (puck.x - s.x) * fx + (puck.z - s.z) * fz;
    if (ahead < -0.08) return false;
  }
  noteControl(s, "receive");
  noteChainReception(s);
  fireOneTimer(s);
  return true;
}

/**
 * Named open-ice one-timer. The meet window is the same one tryArmedReceiverOneTimer
 * uses. Approaching, or still inside that window, is not a miss. Past the body,
 * or past the 2.2s tape clock, the attempt is over. A live board pass is not this.
 */
let bankOtFirst = -1;
let bankOtPass = Number.NaN;

/** Live banks set this from launchBank. Tests use the same mark. */
export function setBoardPassIntent(kind: "rim" | "bank" | "carom" | null): void {
  boardPassIntent = kind;
}

function puckTravelDir(
  puck: Puck,
  prevX: number,
  prevZ: number,
): { ux: number; uz: number } | null {
  const stepX = puck.x - prevX;
  const stepZ = puck.z - prevZ;
  const step = Math.hypot(stepX, stepZ);
  if (step > 0.02) return { ux: stepX / step, uz: stepZ / step };
  const sp = Math.hypot(puck.vx, puck.vz);
  if (sp > 0.5) return { ux: puck.vx / sp, uz: puck.vz / sp };
  return null;
}

/**
 * First home teammate a bank has actually reached. Locked for this pass so a
 * later skater cannot inherit the one-timer.
 */
function noteBankOneTimerFirst(puck: Puck, prevX: number, prevZ: number): number {
  if (boardPassIntent !== "bank" || !world.oneTimerArmed) return -1;
  if (bankOtPass !== world.lastPass) {
    bankOtPass = world.lastPass;
    bankOtFirst = -1;
  }
  if (bankOtFirst >= 0) return bankOtFirst;
  const dir = puckTravelDir(puck, prevX, prevZ);
  if (!dir) return -1;
  const passer = world.lastPasser !== null ? world.skaters[world.lastPasser] : null;
  if (!passer || passer.side !== "home") return -1;
  let best: Skater | null = null;
  let bestAlong = Infinity;
  for (const s of world.skaters) {
    if (s.side !== "home" || s.kind === "goalie") continue;
    // A self bank belongs to the passer. A teammate bank still skips him.
    if (s.id !== passer.id && selfBoardShooter(passer)) continue;
    if (s.id === passer.id && !selfBoardShooter(s)) continue;
    if (dekeCommitBlocks(s.id) || s.stun > 0.04 || s.struck > 0.18 || s.dive > 0) continue;
    const along = (s.x - puck.x) * dir.ux + (s.z - puck.z) * dir.uz;
    const lat = Math.hypot(s.x - puck.x - dir.ux * along, s.z - puck.z - dir.uz * along);
    const bodyPath = Math.min(
      Math.hypot(s.x - puck.x, s.z - puck.z),
      segmentPointDist(prevX, prevZ, puck.x, puck.z, s.x, s.z),
    );
    const inWindow = lat <= 0.85 && along <= SKATER_STICK_LEN && along >= -(s.radius + 0.08);
    if (!(bodyPath <= 1.25 || inWindow) || along < -(s.radius + 0.55)) continue;
    const sooner = !best || along < bestAlong - 0.05;
    const tiedNamed = !!best && Math.abs(along - bestAlong) <= 0.05 && s.id === world.lastPassTo;
    if (sooner || tiedNamed) {
      best = s;
      bestAlong = along;
    }
  }
  if (best) bankOtFirst = best.id;
  return bankOtFirst;
}

function grantOneTimerFallback(s: Skater): void {
  if (shootoutBlocksPuckPlay()) {
    cancelArmedOneTimer(true);
    return;
  }
  const blade = stickBlade(s);
  const puck = world.puck;
  noteUserPossession(s.id);
  puck.owner = s.id;
  puck.x = blade.x;
  puck.z = blade.z;
  puck.y = PUCK_Y;
  puck.vx = s.vx;
  puck.vz = s.vz;
  puck.vy = 0;
  noteControl(s, "receive");
  noteChainReception(s);
  cancelArmedOneTimer(true);
}

/**
 * Bank only. The first teammate the puck reaches one-times on the existing
 * window. If that miss is real, they take the puck and the arm ends.
 */
function settleBankOneTimerReceiver(puck: Puck, prevX: number, prevZ: number): boolean {
  if (boardPassIntent !== "bank" || !world.oneTimerArmed || world.oneTimerPass) return false;
  if (world.lastShotOneTimer && world.lastShoot === world.time) return false;
  const id = noteBankOneTimerFirst(puck, prevX, prevZ);
  if (id < 0) return false;
  const s = world.skaters[id];
  if (!s || dekeCommitBlocks(s.id) || s.stun > 0.04 || s.struck > 0.18 || s.dive > 0) return false;
  const dir = puckTravelDir(puck, prevX, prevZ);
  if (!dir) return false;
  const along = (s.x - puck.x) * dir.ux + (s.z - puck.z) * dir.uz;
  const lat = Math.hypot(s.x - puck.x - dir.ux * along, s.z - puck.z - dir.uz * along);
  const blade = stickBlade(s);
  const distPath = Math.min(
    Math.hypot(blade.x - puck.x, blade.z - puck.z),
    segmentPointDist(prevX, prevZ, puck.x, puck.z, blade.x, blade.z),
  );
  const bodyPath = Math.min(
    Math.hypot(s.x - puck.x, s.z - puck.z),
    segmentPointDist(prevX, prevZ, puck.x, puck.z, s.x, s.z),
  );
  const yOk = puck.y < 0.55;
  let meet = yOk && distPath < 0.55;
  if (!meet && yOk && lat <= 0.85 && along >= -(s.radius + 0.08) && along <= SKATER_STICK_LEN) {
    meet = lat <= 0.45;
    if (!meet) {
      const { fx, fz } = heading(s.yaw);
      const ahead = (puck.x - s.x) * fx + (puck.z - s.z) * fz;
      meet = ahead >= -0.08;
    }
  }
  const nearWall = nearestBoards(puck.x, puck.z).dist <= 2.2;
  if (!meet && yOk && nearWall && lat <= 1.9 && along >= -(s.radius + 0.55) && along <= 2.05) {
    meet = true;
  }
  if (meet) {
    fireOneTimer(s);
    if (world.lastShotOneTimer && world.lastShoot === world.time) return true;
  }
  if (yOk && bodyPath <= 1.25 && along <= SKATER_STICK_LEN) {
    grantOneTimerFallback(s);
    return true;
  }
  if (along < -(s.radius + 0.55)) cancelArmedOneTimer(true);
  return false;
}

function cancelOneTimerIfOpenIceMissed(puck: Puck, prevX: number, prevZ: number): void {
  if (!world.oneTimerArmed || world.oneTimerPass || world.lastPassTo === null) return;
  if (boardPassLoose()) return;
  if (periodEndLive()) return;
  const sincePass = world.time - world.lastPass;
  if (sincePass < 0.04) return;
  if (!(
    world.lastShoot < world.lastPass &&
    world.goalieSaveT < world.lastPass &&
    world.lastHitTime < world.lastPass
  )) {
    return;
  }
  const passer = world.lastPasser !== null ? world.skaters[world.lastPasser] : null;
  const s = world.skaters[world.lastPassTo];
  if (!passer || passer.side !== "home" || !s) return;
  if (s.side !== "home" || s.kind === "goalie" || (s.id === passer.id && !selfBoardShooter(s)))
    return;
  const sinceArm = oneTimerArmedAt >= 0 ? world.time - oneTimerArmedAt : sincePass;
  if (sincePass > 2.2 && sinceArm > 2.2) {
    cancelArmedOneTimer(true);
    return;
  }
  const stepX = puck.x - prevX;
  const stepZ = puck.z - prevZ;
  const step = Math.hypot(stepX, stepZ);
  let ux = 0;
  let uz = 0;
  if (step > 0.02) {
    ux = stepX / step;
    uz = stepZ / step;
  } else {
    const sp = Math.hypot(puck.vx, puck.vz);
    if (sp > 0.5) {
      ux = puck.vx / sp;
      uz = puck.vz / sp;
    }
  }
  // No travel yet. The clock above is the only fail.
  if (ux === 0 && uz === 0) return;
  const along = (s.x - puck.x) * ux + (s.z - puck.z) * uz;
  const lat = Math.hypot(s.x - puck.x - ux * along, s.z - puck.z - uz * along);
  // Still in front of the back edge of the meet window, including a wide
  // approach that has not gone past the body. Do not clear.
  if (along >= -(s.radius + 0.08)) return;
  // A wide miss of the named skater on a pass that left the glass does not
  // clear while a home defenseman can still meet the puck.
  if (lat > 0.85 && boardLeavePass && defenseCanCloseBoardLeave(puck, ux, uz, s.id, passer.id))
    return;
  for (const other of world.skaters) {
    if (other.id === s.id) continue;
    if (homeCanStillOneTime(other, ux, uz)) return;
  }
  cancelArmedOneTimer(true);
}

/**
 * Home teammate still able to play this armed open-ice pass.
 * Ahead of the puck, and close enough to skate onto the stick before it arrives.
 */
function homeCanStillOneTime(s: Skater, ux: number, uz: number): boolean {
  const passer = world.lastPasser !== null ? world.skaters[world.lastPasser] : undefined;
  if (
    !passer ||
    s.side !== "home" ||
    s.kind === "goalie" ||
    (s.id === passer.id && !selfBoardShooter(s))
  )
    return false;
  if (dekeCommitBlocks(s.id) || s.stun > 0.04 || s.struck > 0.18 || s.dive > 0) return false;
  const puck = world.puck;
  const along = (s.x - puck.x) * ux + (s.z - puck.z) * uz;
  if (along < -(s.radius + 0.08)) return false;
  const lat = Math.hypot(s.x - puck.x - ux * along, s.z - puck.z - uz * along);
  const speed = Math.hypot(puck.vx, puck.vz);
  const eta = speed > 1 ? Math.max(0, along) / speed : 0;
  const close = Math.min(6, WINGER_SPEED * eta);
  return lat <= SKATER_STICK_LEN + close;
}

/**
 * Home skater who took this armed pass into his body. Same live-pass gates as
 * the open-ice shot. Away touches and the goalie are not this shot.
 */
function homeArrivalEligible(s: Skater): boolean {
  // An unnamed pass still belongs to oneTimerMeetId. Only a named pass hands
  // the shot to the teammate who actually took the puck.
  if (world.lastPassTo === null || world.lastPassTo === s.id) return false;
  if (s.side !== "home" || s.kind === "goalie") return false;
  if (dekeCommitBlocks(s.id) || s.stun > 0.04 || s.struck > 0.18 || s.dive > 0) return false;
  const passer = world.lastPasser !== null ? world.skaters[world.lastPasser] : null;
  if (!passer || passer.side !== "home" || (s.id === passer.id && !selfBoardShotReady(s)))
    return false;
  if (world.time - world.lastPass > 2.2) return false;
  if (world.lastShoot >= world.lastPass) return false;
  if (world.goalieSaveT >= world.lastPass || world.lastHitTime >= world.lastPass) return false;
  return true;
}

/**
 * Armed open-ice one-timer for whoever the puck actually reaches.
 * The named receiver already had his tighter window. This is the next
 * teammate in the corridor, on that same 0.85 m lane or on the stick.
 * A puck through the body faster than 16 m/s does not count.
 * Banks and live board passes keep their own shots.
 */
function tryArmedOpenIceArrival(puck: Puck, prevX: number, prevZ: number): boolean {
  // No named target: oneTimerMeetId is still the only skater who leaves for the shot.
  if (world.lastPassTo === null) return false;
  if (!world.oneTimerArmed || world.oneTimerPass || boardPassLoose() || boardPassIntent === "bank")
    return false;
  if (periodEndLive() || world.time - world.lastShoot < 0.05) return false;
  const sincePass = world.time - world.lastPass;
  const sinceArm = oneTimerArmedAt >= 0 ? world.time - oneTimerArmedAt : sincePass;
  if (sincePass < 0.04 || puck.y >= 0.55) return false;
  if (sincePass > 2.2 && sinceArm > 2.2) return false;
  if (!(
    world.lastShoot < world.lastPass &&
    world.goalieSaveT < world.lastPass &&
    world.lastHitTime < world.lastPass
  )) {
    return false;
  }
  const passer = world.lastPasser !== null ? world.skaters[world.lastPasser] : null;
  if (!passer || passer.side !== "home") return false;
  if (shootoutBlocksPuckPlay()) return false;
  const stepX = puck.x - prevX;
  const stepZ = puck.z - prevZ;
  const step = Math.hypot(stepX, stepZ);
  let ux = 1;
  let uz = 0;
  if (step > 0.02) {
    ux = stepX / step;
    uz = stepZ / step;
  } else {
    const sp = Math.hypot(puck.vx, puck.vz);
    if (sp > 0.5) {
      ux = puck.vx / sp;
      uz = puck.vz / sp;
    }
  }
  let best: Skater | null = null;
  let bestAlong = Infinity;
  for (const s of world.skaters) {
    if (s.side !== "home" || s.kind === "goalie" || (s.id === passer.id && !selfBoardShotReady(s)))
      continue;
    if (dekeCommitBlocks(s.id) || s.stun > 0.04 || s.struck > 0.18 || s.dive > 0) continue;
    const along = (s.x - puck.x) * ux + (s.z - puck.z) * uz;
    const lat = Math.hypot(s.x - puck.x - ux * along, s.z - puck.z - uz * along);
    if (along < -(s.radius + 0.08)) continue;
    const bodyPath = Math.min(
      Math.hypot(s.x - puck.x, s.z - puck.z),
      segmentPointDist(prevX, prevZ, puck.x, puck.z, s.x, s.z),
    );
    const rel = Math.hypot(puck.vx - s.vx, puck.vz - s.vz);
    if (bodyPath <= 0.55 && rel > 16) continue;
    let lane = lat <= 0.85 && along <= SKATER_STICK_LEN;
    if (lane && lat > 0.45) {
      const { fx, fz } = heading(s.yaw);
      const ahead = (puck.x - s.x) * fx + (puck.z - s.z) * fz;
      if (ahead < -0.08) lane = false;
    }
    const stick = bodyPath <= stickClaimRadius(s);
    if (!lane && !stick) continue;
    const sooner = !best || along < bestAlong - 0.05;
    const tiedNamed = !!best && Math.abs(along - bestAlong) <= 0.05 && s.id === world.lastPassTo;
    if (sooner || tiedNamed) {
      best = s;
      bestAlong = along;
    }
  }
  if (!best) return false;
  noteControl(best, "receive");
  noteChainReception(best);
  fireOneTimer(best);
  return true;
}

/** Home defenseman still ahead of a board-leave pass, close enough to skate onto the 0.85 m window. */
function defenseCanCloseBoardLeave(
  puck: Puck,
  ux: number,
  uz: number,
  namedId: number,
  passerId: number,
): boolean {
  const speed = Math.hypot(puck.vx, puck.vz);
  for (const d of world.skaters) {
    if (d.side !== "home" || d.kind !== "defense") continue;
    if (d.id === namedId || d.id === passerId) continue;
    const along = (d.x - puck.x) * ux + (d.z - puck.z) * uz;
    if (along < -(d.radius + 0.08)) continue;
    const lat = Math.hypot(d.x - puck.x - ux * along, d.z - puck.z - uz * along);
    const close = speed > 1e-6 ? Math.min(6, (9 * Math.max(0, along)) / speed) : 0;
    if (lat <= 0.85 + close) return true;
  }
  return false;
}

/**
 * Armed one-timer for a home defenseman after the puck has left the glass.
 * Same under-body window as tryArmedReceiverOneTimer. Not the rail lane.
 * The owner stays empty; fireOneTimer releases from the blade.
 */
function tryArmedDefenseOneTimer(puck: Puck, prevX: number, prevZ: number): boolean {
  if (!world.oneTimerArmed || world.oneTimerPass || !boardLeavePass) return false;
  if (periodEndLive() || world.time - world.lastShoot < 0.05) return false;
  const sincePass = world.time - world.lastPass;
  const sinceArm = oneTimerArmedAt >= 0 ? world.time - oneTimerArmedAt : sincePass;
  if (sincePass < 0.04 || puck.y >= 0.55) return false;
  if (sincePass > 2.2 && sinceArm > 2.2) return false;
  if (!(
    world.lastShoot < world.lastPass &&
    world.goalieSaveT < world.lastPass &&
    world.lastHitTime < world.lastPass
  )) {
    return false;
  }
  const passer = world.lastPasser !== null ? world.skaters[world.lastPasser] : null;
  if (!passer || passer.side !== "home") return false;
  if (shootoutBlocksPuckPlay()) return false;
  const stepX = puck.x - prevX;
  const stepZ = puck.z - prevZ;
  const step = Math.hypot(stepX, stepZ);
  let ux = 1;
  let uz = 0;
  if (step > 0.02) {
    ux = stepX / step;
    uz = stepZ / step;
  } else {
    const sp = Math.hypot(puck.vx, puck.vz);
    if (sp > 0.5) {
      ux = puck.vx / sp;
      uz = puck.vz / sp;
    }
  }
  if (world.lastPassTo !== null) {
    const named = world.skaters[world.lastPassTo];
    if (named) {
      const namedAlong = (named.x - puck.x) * ux + (named.z - puck.z) * uz;
      if (namedAlong >= -(named.radius + 0.08)) return false;
    }
  }
  let best: Skater | null = null;
  let bestLat = Infinity;
  for (const s of world.skaters) {
    if (s.side !== "home" || s.kind !== "defense" || (s.id === passer.id && !selfBoardShotReady(s)))
      continue;
    if (s.id === world.lastPassTo) continue;
    if (bankOtFirst >= 0 && s.id === bankOtFirst) continue;
    if (dekeCommitBlocks(s.id) || s.stun > 0.04 || s.struck > 0.18 || s.dive > 0) continue;
    const along = (s.x - puck.x) * ux + (s.z - puck.z) * uz;
    const lat = Math.hypot(s.x - puck.x - ux * along, s.z - puck.z - uz * along);
    if (lat > 0.85 || along < -(s.radius + 0.08) || along > SKATER_STICK_LEN) continue;
    if (lat > 0.45) {
      const { fx, fz } = heading(s.yaw);
      const ahead = (puck.x - s.x) * fx + (puck.z - s.z) * fz;
      if (ahead < -0.08) continue;
    }
    if (lat < bestLat) {
      bestLat = lat;
      best = s;
    }
  }
  if (!best) return false;
  noteControl(best, "receive");
  noteChainReception(best);
  fireOneTimer(best);
  return true;
}

/** A buffered shoot holds the catch for the one-timer. A puck in the body still sticks. */
function armedShootBlocksCatch(
  s: Skater,
  puck: Puck,
  prevX: number,
  prevZ: number,
  sincePass: number,
): boolean {
  if (!world.oneTimerArmed || s.side !== "home") return false;
  const onWall = nearestBoards(puck.x, puck.z).dist <= 2.2;
  // A carom used to keep this block in open ice for 8s. Only the wall still holds.
  const held = sincePass < 2.2 || (boardOneTimerHeld() && onWall);
  if (!held) return false;
  if (puck.y >= 0.55) return true;
  const bodyD = Math.hypot(s.x - puck.x, s.z - puck.z);
  const bodyPath = Math.min(bodyD, segmentPointDist(prevX, prevZ, puck.x, puck.z, s.x, s.z));
  // The rail shot already had its turn. A named receiver, or the side-wall
  // defenseman, can still take the existing 1.25 m board-body catch.
  const wallD = boardRailDefense();
  if (
    (wallD?.id === s.id || world.lastPassTo === s.id) &&
    boardPassLoose() &&
    onWall &&
    bodyPath <= 1.25 &&
    puck.y < 0.5
  ) {
    return false;
  }
  // 0.55 m is the fast-pass stick cap. Faster than 16 m/s does not glue on.
  if (bodyPath > 0.55) return true;
  if (Math.hypot(puck.vx - s.vx, puck.vz - s.vz) > 16) return true;
  const { fx, fz } = heading(s.yaw);
  const ahead = (puck.x - s.x) * fx + (puck.z - s.z) * fz;
  if (ahead < -0.08 && bodyD > s.radius) return true;
  return false;
}

function tryPickup(puck: Puck, prevX = puck.x, prevZ = puck.z): void {
  if (periodEndLive() || shootoutBlocksPuckPlay()) return;
  expireArmedOneTimer();
  if (world.time < stickLooseUntil) return;
  noteBankOneTimerFirst(puck, prevX, prevZ);
  const intended = world.lastPassTo;
  const passer = world.lastPasser;
  const sincePass = world.time - world.lastPass;
  const sinceShot = world.time - world.lastShoot;
  const sinceSave = world.time - world.goalieSaveT;
  // A newer shot, save, or hit is not this pass. Same gate as livePassTo.
  // Leaving lastPassTo set used to vacuum the shot onto that stick from a few meters out.
  const passLive =
    intended !== null &&
    sincePass < 2.2 &&
    world.lastShoot < world.lastPass &&
    world.goalieSaveT < world.lastPass &&
    world.lastHitTime < world.lastPass;

  if (passLive) {
    const t = world.skaters[intended];
    if (
      t &&
      !shootoutBlocksPuckPlay() &&
      !dekeCommitBlocks(t.id) &&
      t.kind !== "goalie" &&
      t.stun <= 0.04 &&
      t.struck <= 0.18 &&
      t.dive <= 0
    ) {
      const justShot =
        sinceShot < 0.6 &&
        world.lastShoot >= world.lastPass &&
        (world.lastShooter === t.id || world.lastShotOneTimer);
      if (!justShot) {
        const blade = stickBlade(t);
        const dx = blade.x + t.vx * 0.06 - puck.x;
        const dz = blade.z + t.vz * 0.06 - puck.z;
        const distBlade = Math.hypot(dx, dz);
        const distPath = Math.min(
          distBlade,
          segmentPointDist(prevX, prevZ, puck.x, puck.z, blade.x, blade.z),
        );
        const bodyPath = Math.min(
          Math.hypot(t.x - puck.x, t.z - puck.z),
          segmentPointDist(prevX, prevZ, puck.x, puck.z, t.x, t.z),
        );
        const throughStick = bodyPath <= stickClaimRadius(t);
        const dist = throughStick ? Math.min(distPath, bodyPath) : distPath;
        const spd = Math.hypot(puck.vx, puck.vz);
        const passerSk = passer !== null ? world.skaters[passer] : undefined;
        const passerIsGoalie = !!passerSk && passerSk.kind === "goalie";
        const fromPasser = passerSk ? Math.hypot(puck.x - passerSk.x, puck.z - passerSk.z) : 99;
        const pastPasser = fromPasser > 0.85 || dist + 0.25 < fromPasser;
        const oneT = world.oneTimerArmed && t.side === "home";
        const stillPass =
          world.lastShoot < world.lastPass &&
          world.goalieSaveT < world.lastPass &&
          world.lastHitTime < world.lastPass;
        const along = puck.vx * dx + puck.vz * dz;
        const closing = along / (spd * dist || 1);
        if (
          stillPass &&
          closing > -0.22 &&
          dist > 0.2 &&
          spd > 0.9 &&
          puck.y < (passerIsGoalie ? 1.2 : 0.95)
        ) {
          const maxH = passerIsGoalie ? 3.2 : t.id === world.userId ? 3.1 : 2.15;
          // Skater and goalie sticks bend a pass only once it is on the blade.
          // A goalie outlet used to skip that test out to 3.2 m and steer a free puck in open ice.
          if (dist < maxH && distPath < 0.55) {
            let k = passerIsGoalie
              ? dist < 1.6
                ? 0.28
                : 0.12
              : t.id === world.userId
                ? dist < 1.5
                  ? 0.6
                  : 0.3
                : dist < 1.2
                  ? 0.4
                  : 0.2;
            if (!passerIsGoalie && closing <= 0) k *= 0.45;
            const bx = puck.vx / spd;
            const bz = puck.vz / spd;
            const nx = bx + (dx / dist - bx) * k;
            const nz = bz + (dz / dist - bz) * k;
            const nm = Math.hypot(nx, nz) || 1;
            puck.vx = (nx / nm) * spd;
            puck.vz = (nz / nm) * spd;
          }
        }
        const reach = passerIsGoalie ? 4.4 : t.id === world.userId ? 3.35 : 2.25;
        const tooEarly = sincePass < 0.04 || !pastPasser;
        if (oneT && world.oneTimerPass) {
          world.oneTimerArmed = false;
          world.oneTimerSlap = false;
          world.oneTimerPass = false;
          world.oneTimerSaucer = false;
        }
        // The stick has to meet the puck. A one-timer used to launch from up to
        // 3 m away and park the puck on the blade in one frame. The plain catch
        // used the same reach, so the next frame shot from that parked spot.
        const stickMeet = distPath < 0.55 && puck.y < 0.55;
        const bankOwns = boardPassIntent === "bank" && bankOtFirst >= 0 && bankOtFirst !== t.id;
        if (!bankOwns && !tooEarly && stickMeet && world.oneTimerArmed && t.side === "home") {
          noteControl(t, "receive");
          noteChainReception(t);
          fireOneTimer(t);
          return;
        }
        if (
          !tooEarly &&
          stickMeet &&
          t.side === "away" &&
          t.id !== world.userId &&
          cpuOneTimerAttempt(t)
        ) {
          noteControl(t, "receive");
          noteChainReception(t);
          cpuOneTimerShot(t);
          return;
        }
        if (!tooEarly && stickMeet && dist < reach && puck.y < (passerIsGoalie ? 1.15 : 0.9)) {
          noteUserPossession(t.id);
          puck.owner = t.id;
          puck.x = blade.x;
          puck.z = blade.z;
          puck.y = PUCK_Y;
          puck.vx = t.vx;
          puck.vz = t.vz;
          puck.vy = 0;
          noteControl(t, "receive");
          noteChainReception(t);
          return;
        }
      }
    }
  }

  // Named receiver first, then a rim with nobody named. Neither parks the puck.
  // A bank already locked the first teammate the puck reached, above.
  if (tryArmedReceiverOneTimer(puck, prevX, prevZ)) return;
  if (tryArmedMeetOneTimer(puck, prevX, prevZ)) return;
  // The named stick still wins when he is already in his window. Anyone else
  // the puck reaches in the corridor takes the same shot. The cancel below
  // waits until nobody there can still get to it.
  noteBoardLeavePass();
  if (tryArmedOpenIceArrival(puck, prevX, prevZ)) return;
  cancelOneTimerIfOpenIceMissed(puck, prevX, prevZ);
  // A rim leaves lastPassTo empty, and a buffered shoot then skips every home
  // catch, so a stick on the rail never fires. This lane is only that shot.
  // It does not widen ordinary possession.
  if (tryArmedBoardOneTimer(puck, prevX, prevZ)) return;
  if (tryArmedDefenseOneTimer(puck, prevX, prevZ)) return;
  if (settleBankOneTimerReceiver(puck, prevX, prevZ)) return;

  if (puck.y > 1.18) return;
  const moving = Math.hypot(puck.vx, puck.vz);
  // A full-charge board pass is faster than the 0.55 m named-pass cap.
  // The receiver is on the glass about a stick-length off that puck.
  const boardCatchLive = boardPassLoose();
  const shooter = world.lastShooter !== null ? world.skaters[world.lastShooter] : undefined;
  const reboundAway = sinceSave < 1.05 && puck.x * defendDir("away") > 1.2;
  const reboundHome = sinceSave < 1.05 && puck.x * defendDir("home") > 1.2;
  const awayEmpty = !world.skaters.some((p) => p.side === "away" && p.kind === "goalie");

  let best = -1;
  let bestD = 99;
  let userLooseWin = false;
  let feetWin = false;
  let stickWin = false;
  let mateLooseWin = false;
  const dead = loosePuckDead(puck);
  const justReleased = userJustReleasedPuck();
  for (const s of world.skaters) {
    if (dekeCommitBlocks(s.id)) continue;
    if (shootoutBlocksPuckPlay()) continue;
    if (justReleased && s.side === "away") continue;
    // A hard own-zone pass is a crease poke, not a stick catch on the way in.
    if (s.kind === "goalie" && hardOwnZoneIcePass(s)) continue;
    if (s.kind === "goalie" && s.id !== world.userId) {
      if (goalieBankLive && world.goalieShot === "score") continue;
      if (boardPassRemainsInAttackingZone()) continue;
      if (!goalieDefendZone(s.side, puck.x)) continue;
      if (s.stun > 0.2 || s.struck > 0.3 || s.tumble !== 0) continue;
      const behind = puck.x * defendDir(s.side) > GOAL_LINE_X - 0.2;
      const dG = Math.hypot(s.x - puck.x, s.z - puck.z);
      const reach = behind ? 1.28 : 1.02;
      if (puck.y > 0.72) continue;
      if (moving > 11 && !(behind && dG < 0.9) && !(boardCatchLive && dG < 1.15)) continue;
      if (shooter && sinceShot < 0.45 && moving > 8 && !behind) continue;
      if (dG < reach && dG < bestD) {
        const blade = stickBlade(s);
        if (segmentHitsCage(puck.x, puck.z, blade.x, blade.z)) continue;
        bestD = dG;
        best = s.id;
      }
      continue;
    }
    if (s.kind === "goalie" && s.tumble !== 0) continue;
    if (s.stun > 0.04 || s.struck > 0.18 || s.dive > 0) continue;
    if (passMeantForUser() && s.side === "home" && s.id !== world.userId) continue;
    const bodyD = Math.hypot(s.x - puck.x, s.z - puck.z);
    const mateSettle =
      s.side === "home" &&
      s.id !== world.userId &&
      bodyD <= MATE_LOOSE_REACH &&
      puck.y < 0.4 &&
      moving < MATE_LOOSE_SLOW &&
      Math.abs(puck.vy) < 1.2 &&
      !passMeantForUser() &&
      !livePassForOther(s);
    const atSkates = puckSettledInSkates(s, puck);
    const stickR = stickClaimRadius(s);
    const bodyPath = Math.min(bodyD, segmentPointDist(prevX, prevZ, puck.x, puck.z, s.x, s.z));
    const onStick = puck.y <= 0.55 && Math.abs(puck.vy) <= 1.1 && bodyPath <= stickR;
    if (passer === s.id && !dead && (sincePass < 0.62 || (bodyD < 2.8 && sincePass < 0.95)))
      continue;
    if (world.lastHitter === s.id && world.time - world.lastHitTime < 0.5) continue;
    if (world.lastShooter === s.id && sinceShot < (world.lastShotOneTimer ? 0.6 : 0.28)) continue;
    if (shooter && s.side === shooter.side && sinceShot < 0.55 && !mateSettle) continue;
    if (s.side === "away" && reboundAway && sinceSave < 0.55) continue;
    if (s.side === "home" && reboundHome && sinceSave < 0.52) continue;
    if (armedShootBlocksCatch(s, puck, prevX, prevZ, sincePass)) continue;
    const blade = stickBlade(s);
    const dBlade = Math.hypot(blade.x - puck.x, blade.z - puck.z);
    const { fx, fz } = heading(s.yaw);
    const ahead = (puck.x - s.x) * fx + (puck.z - s.z) * fz;
    const airbornePass =
      passLive && intended !== s.id && (puck.y > 0.12 || Math.abs(puck.vy) > 0.35);
    if (s.id === world.userId && airbornePass) continue;
    if (
      ahead < -0.08 &&
      bodyD > s.radius &&
      !atSkates &&
      !onStick &&
      !mateSettle &&
      !(intended === s.id && passLive) &&
      s.id !== world.userId
    )
      continue;
    let d = dBlade;
    const isIntended = intended === s.id && passLive;
    if (isIntended && sincePass < 0.04) continue;
    if (world.oneTimerArmed && isIntended) continue;
    const passerSide = passer !== null ? world.skaters[passer]?.side : null;
    const fromMate = passerSide === s.side && sincePass < 1.3;
    let reach = s.side === "away" ? (moving > 10 ? 0.55 : 0.82) : moving > 10 ? 0.7 : 0.95;
    if (s.id === world.userId) reach = moving > 10 ? 0.95 : 1.22;
    if (s.side === "away" && moving < 3.8 && puck.y < 0.38) {
      reach = Math.max(reach, dBlade < 0.85 ? 0.85 : reach);
    }
    if (passLive && passerSide && s.side !== passerSide) reach = s.side === "away" ? 0.18 : 0.4;
    if (fromMate && passLive) reach = moving > 7.2 ? Math.min(reach, 0.55) : 1.15;
    if (isIntended)
      reach = moving > 7.2 ? Math.min(reach, 0.55) : s.id === world.userId ? 3.05 : 2.15;
    const shotInFlight = !!shooter && shooter.side !== s.side && sinceShot < 0.9 && moving > 7.2;
    if (shotInFlight && s.side === "away") {
      if (awayEmpty) reach = s.kind === "defense" ? 1.05 : 1.22;
      else reach = s.kind === "defense" ? 0.12 : 0.14;
    } else if (shotInFlight && s.side === "home") {
      reach = s.id === world.userId ? (userIdle() ? 0.35 : 0.72) : userIdle() ? 0.12 : 0.28;
    } else if (awayEmpty && s.side === "away") {
      reach *= 1.32;
    }
    if (reboundAway) {
      if (s.side === "away") reach *= 0.48;
      else {
        reach *= 1.12;
        if (s.id === world.userId) reach *= 1.08;
      }
    } else if (reboundHome) {
      if (s.side === "home") reach *= 0.52;
      else reach *= 1.12;
    }
    const userLoose = s.id === world.userId && sinceSave >= 1.2 && !passLive && !shotInFlight;
    if (userLoose) {
      const looseReach = moving > 10 ? 1.35 : 1.72;
      reach = Math.max(reach, looseReach);
      if (bodyD < d && dBlade <= looseReach) d = bodyD;
    }
    let feetClaim = false;
    if (atSkates) {
      d = Math.min(d, bodyD);
      reach = Math.max(reach, s.radius + SKATE_REACH);
      feetClaim = true;
    }
    const hostile = shotInFlight || (!!passLive && !!passerSide && s.side !== passerSide);
    let stickClaim = false;
    if (!hostile && onStick) {
      d = Math.min(d, bodyPath);
      reach = Math.max(reach, stickR);
      stickClaim = true;
    }
    if (boardCatchLive && !hostile && !shotInFlight && bodyD <= 1.25 && puck.y < 0.5) {
      d = Math.min(d, bodyD);
      reach = Math.max(reach, 1.25);
    }
    let mateLoose = false;
    if (mateSettle) {
      d = Math.min(d, bodyD);
      reach = Math.max(reach, MATE_LOOSE_REACH);
      mateLoose = true;
    }
    if (d < reach && d < bestD) {
      bestD = d;
      best = s.id;
      userLooseWin = userLoose;
      feetWin = feetClaim;
      stickWin = stickClaim;
      mateLooseWin = mateLoose;
    }
  }
  if (best >= 0) {
    const s = world.skaters[best]!;
    if (s.kind === "goalie" && s.id !== world.userId) {
      if (goalieClaimBlocked()) return;
      if (boardPassRemainsInAttackingZone()) return;
      if (!goalieDefendZone(s.side, puck.x)) return;
      if (Math.hypot(s.x - puck.x, s.z - puck.z) > 1.45) return;
      const hold = goaliePuckHold(s);
      if (segmentHitsCage(puck.x, puck.z, hold.x, hold.z)) return;
      noteUserPossession(s.id);
      puck.owner = s.id;
      puck.x = hold.x;
      puck.z = hold.z;
      puck.y = PUCK_Y;
      puck.vx = s.vx;
      puck.vz = s.vz;
      puck.vy = 0;
      noteControl(s, "play");
      noteChainReception(s);
      world.coverT = 0;
      world.goalieShot = null;
      s.follow = 0;
      s.windup = 0;
      return;
    }
    const blade = stickBlade(s);
    const intendedPickup = intended === best && passLive;
    const fastPass = intendedPickup && moving > 7.2;
    let snapCap = sinceSave < 1.2 ? 0.55 : fastPass ? 0.55 : intendedPickup ? 2.6 : 1.28;
    const boardBody =
      boardCatchLive && Math.hypot(s.x - puck.x, s.z - puck.z) <= 1.25 && puck.y < 0.5;
    if (boardBody) snapCap = Math.max(snapCap, 1.25);
    if (feetWin || (stickWin && !fastPass))
      snapCap = Math.max(snapCap, Math.max(1.8, SKATER_STICK_LEN));
    else if (userLooseWin) snapCap = Math.max(snapCap, 1.72);
    if (mateLooseWin) snapCap = Math.max(snapCap, 1.45);
    const bladeD = Math.hypot(blade.x - puck.x, blade.z - puck.z);
    if (s.kind === "goalie") {
      if (goalieClaimBlocked()) return;
      if (goalieBankLive && world.goalieShot === "score") return;
      const bodyD = Math.hypot(s.x - puck.x, s.z - puck.z);
      const d = feetWin || stickWin || userLooseWin ? Math.min(bladeD, bodyD) : bladeD;
      if (d > snapCap) return;
      const hold = goaliePuckHold(s);
      if (segmentHitsCage(puck.x, puck.z, hold.x, hold.z)) return;
      noteUserPossession(s.id);
      puck.owner = s.id;
      puck.x = hold.x;
      puck.z = hold.z;
      puck.y = PUCK_Y;
      puck.vx = s.vx;
      puck.vz = s.vz;
      puck.vy = 0;
      noteControl(s, "play");
      noteChainReception(s);
      world.coverT = 0;
      world.goalieShot = null;
      s.follow = 0;
      s.windup = 0;
      return;
    }
    // Skate and stick claims measure the body. The blade sits off to one side.
    const nearBody = feetWin || stickWin || boardBody;
    const claimD = nearBody ? Math.min(bladeD, Math.hypot(s.x - puck.x, s.z - puck.z)) : bladeD;
    if (claimD > snapCap) return;
    if (segmentHitsCage(puck.x, puck.z, blade.x, blade.z)) return;
    noteUserPossession(best);
    puck.owner = best;
    puck.x = blade.x;
    puck.z = blade.z;
    puck.y = PUCK_Y;
    puck.vx = s.vx;
    puck.vz = s.vz;
    puck.vy = 0;
    const livePass = intended === s.id && sincePass < 2.2 && world.lastShoot < world.lastPass;
    noteControl(s, livePass ? "receive" : "play");
    if (livePass) noteChainReception(s);
    if (livePass && s.side === "away" && s.id !== world.userId && cpuOneTimerAttempt(s)) {
      cpuOneTimerShot(s);
      return;
    }
    if (!livePass) maybeLoadedSlap(s);
  }
}

/** Spots the next faceoff will use. Players only drift toward them during the whistle. */
function offsideFaceoffSpots(): Map<number, { x: number; z: number }> {
  const spots = new Map<number, { x: number; z: number }>();
  const ox = world.faceX;
  const oz = world.faceZ;
  for (const side of ["home", "away"] as const) {
    const sign = defendDir(side);
    const wings = world.skaters
      .filter((s) => s.side === side && s.kind === "winger")
      .sort((a, b) => a.id - b.id);
    const defs = world.skaters
      .filter((s) => s.side === side && s.kind === "defense")
      .sort((a, b) => a.id - b.id);
    const goalie = world.skaters.find((s) => s.side === side && s.kind === "goalie");
    if (goalie) spots.set(goalie.id, { x: sign * (GOAL_LINE_X - 0.9), z: 0 });
    const dot = wings[0];
    if (dot) spots.set(dot.id, { x: ox + sign * FACEOFF_DOT_X, z: oz });
    const extras = dot ? wings.slice(1) : wings;
    const hashFourth = extras.length === 3 && defs.length === 1;
    extras.forEach((s, i) => {
      if (hashFourth && i === 1) {
        const hashZ = (world.refLane >= 0 ? 1 : -1) * 3.4;
        spots.set(s.id, { x: ox + sign * (FACEOFF_R + 1.05), z: oz + hashZ });
        return;
      }
      const zSpread = extras.length <= 1 ? FACEOFF_R + 0.5 : FACEOFF_R + 0.55;
      const zOff =
        extras.length === 1
          ? zSpread * (side === "home" ? 1 : -1)
          : laneZ(extras.length, i, zSpread);
      spots.set(s.id, { x: ox + sign * faceoffWingX(zOff), z: oz + zOff });
    });
    defs.forEach((s, i) => {
      const zOff = laneZ(Math.max(1, defs.length), i, 3.4);
      spots.set(s.id, { x: ox + sign * (FACEOFF_R + 1.05), z: oz + zOff });
    });
  }
  return spots;
}

/** Keep simulating and recording this long after the offside whistle. */
const OFFSIDE_LIVE_TAIL = 0.5;

function offsideTailLive(): boolean {
  return world.whistle === "offside" && world.stoppageT <= OFFSIDE_LIVE_TAIL;
}

function coastOffsidePuck(dt: number): void {
  const puck = world.puck;
  if (puck.owner !== null) {
    const s = world.skaters[puck.owner];
    if (!s) {
      puck.owner = null;
    } else {
      const spot = s.kind === "goalie" ? goaliePuckHold(s) : stickBlade(s);
      puck.x = spot.x;
      puck.z = spot.z;
      puck.y = PUCK_Y;
      puck.vx = s.vx;
      puck.vz = s.vz;
      puck.vy = 0;
      containPuckBoards(puck);
      return;
    }
  }
  puck.x += puck.vx * dt;
  puck.z += puck.vz * dt;
  puck.y += puck.vy * dt;
  puck.vy -= 12 * dt;
  if (puck.y <= PUCK_Y) {
    puck.y = PUCK_Y;
    if (puck.vy < 0) puck.vy = 0;
  }
  containPuckBoards(puck);
}

function releaseOffsidePuck(): void {
  const puck = world.puck;
  const holder = puck.owner !== null ? world.skaters[puck.owner] : undefined;
  if (holder) {
    const sp = Math.hypot(holder.vx, holder.vz);
    const cap = 2.1;
    const k = sp > 0.05 ? Math.min(0.7, cap / sp) : 0;
    puck.vx = holder.vx * k;
    puck.vz = holder.vz * k;
    puck.vy = 0;
  } else {
    puck.vx *= 0.15;
    puck.vz *= 0.15;
  }
  puck.owner = null;
  world.offsideCarrier = null;
  offsideReleasePending = false;
}

/** Other skaters coast toward the faceoff during the offside whistle. The user keeps full control. */
function stepOffsideGlide(dt: number): void {
  const spots = offsideFaceoffSpots();
  for (const s of world.skaters) {
    if (s.id === world.userId) continue;
    const spot = spots.get(s.id);
    if (!spot) continue;
    const dx = spot.x - s.x;
    const dz = spot.z - s.z;
    const dist = Math.hypot(dx, dz);
    let tx = 0;
    let tz = 0;
    if (dist > 0.2) {
      const bend = Math.min(1, dist / 10) * 0.65 * ((s.id % 2) * 2 - 1);
      tx = dx / dist - (dz / dist) * bend;
      tz = dz / dist + (dx / dist) * bend;
      const tl = Math.hypot(tx, tz) || 1;
      tx /= tl;
      tz /= tl;
    }
    const accel = dist > 0.2 ? Math.min(2.8, 1.1 + dist * 0.08) : 0;
    const damp = Math.exp(-0.95 * dt);
    s.vx = s.vx * damp + tx * accel * dt;
    s.vz = s.vz * damp + tz * accel * dt;
    s.x += s.vx * dt;
    s.z += s.vz * dt;
    if (Math.hypot(s.vx, s.vz) > 0.25) s.yaw = turnToward(s.yaw, s.vx, s.vz, 2.4, dt);
    keepInBowl(s);
  }
  const puck = world.puck;
  if (offsideReleasePending && world.stoppageT < OFFSIDE_LIVE_TAIL) {
    coastOffsidePuck(dt);
    return;
  }
  if (offsideReleasePending) releaseOffsidePuck();
  if (puck.owner !== null) {
    const holder = world.skaters[puck.owner];
    if (holder) {
      const sp = Math.hypot(holder.vx, holder.vz);
      const cap = 2.1;
      const k = sp > 0.05 ? Math.min(0.7, cap / sp) : 0;
      puck.vx = holder.vx * k;
      puck.vz = holder.vz * k;
      puck.vy = 0;
      puck.y = PUCK_Y;
    }
    puck.owner = null;
  }
  puck.vx *= Math.exp(-0.65 * dt);
  puck.vz *= Math.exp(-0.65 * dt);
  puck.x += puck.vx * dt;
  puck.z += puck.vz * dt;
  puck.vy -= 12 * dt;
  puck.y += puck.vy * dt;
  if (puck.y <= PUCK_Y) {
    puck.y = PUCK_Y;
    puck.vy = 0;
  }
  containPuckBoards(puck);
}

function stepWhistlePuck(dt: number): void {
  const puck = world.puck;
  if (puck.owner !== null) {
    const s = world.skaters[puck.owner];
    if (!s) {
      puck.owner = null;
    } else {
      const spot = s.kind === "goalie" ? goaliePuckHold(s) : stickBlade(s);
      puck.x = spot.x;
      puck.z = spot.z;
      puck.y = PUCK_Y;
      puck.vx = s.vx;
      puck.vz = s.vz;
      puck.vy = 0;
      containPuckBoards(puck);
      return;
    }
  }
  const prevX = puck.x;
  const prevZ = puck.z;
  const prevY = puck.y;
  puck.x += puck.vx * dt;
  puck.z += puck.vz * dt;
  puck.y += puck.vy * dt;
  puck.vy -= 12 * dt;
  if (puck.y <= PUCK_Y) {
    puck.y = PUCK_Y;
    if (puck.vy < 0) puck.vy *= -0.28;
    if (Math.abs(puck.vy) < 0.4) puck.vy = 0;
  }
  const damp = Math.exp(-puckDrag() * dt);
  puck.vx *= damp;
  puck.vz *= damp;
  containPuckBoards(puck);
  bouncePuckCage(puck, prevX, prevZ, prevY);
  containPuckBoards(puck);
  ejectFromCage(puck, prevX);
  holdMeshRest();
  dropInsideNet(puck, dt, prevX);
  if (puck.y > 1.2) return;
  const since = world.time - world.lastShoot;
  if (puck.y < 0.38 && Math.abs(puck.vy) < 0.45 && world.time >= stickLooseUntil) {
    let claim: Skater | null = null;
    let claimD = 99;
    const shooter = world.lastShooter !== null ? world.skaters[world.lastShooter] : undefined;
    for (const s of world.skaters) {
      if (
        s.kind === "goalie" ||
        dekeCommitBlocks(s.id) ||
        s.stun > 0.04 ||
        s.struck > 0.18 ||
        s.dive > 0
      )
        continue;
      if (world.lastHitter === s.id && world.time - world.lastHitTime < 0.5) continue;
      if (world.lastShooter === s.id && since < (world.lastShotOneTimer ? 0.6 : 0.28)) continue;
      if (shooter && s.side === shooter.side && since < 0.55) continue;
      if (armedShootBlocksCatch(s, puck, prevX, prevZ, world.time - world.lastPass)) continue;
      const dist = Math.hypot(s.x - puck.x, s.z - puck.z);
      const settled =
        Math.hypot(puck.vx, puck.vz) < DEAD_PUCK ||
        Math.hypot(puck.vx - s.vx, puck.vz - s.vz) < DEAD_PUCK;
      if (!puckSettledInSkates(s, puck) && !(settled && dist <= stickClaimRadius(s))) continue;
      if (dist >= claimD) continue;
      claim = s;
      claimD = dist;
    }
    if (claim) {
      const blade = stickBlade(claim);
      if (!segmentHitsCage(puck.x, puck.z, blade.x, blade.z)) {
        notePuckCollision(claim, puck.y, true, 0.38, "xz_distance");
        noteUserPossession(claim.id);
        puck.owner = claim.id;
        puck.x = blade.x;
        puck.z = blade.z;
        puck.y = PUCK_Y;
        puck.vx = claim.vx;
        puck.vz = claim.vz;
        puck.vy = 0;
        return;
      }
    }
  }
  for (const s of world.skaters) {
    if (s.id === world.lastShooter && since < 0.22) continue;
    const dx = puck.x - s.x;
    const dz = puck.z - s.z;
    const rad = s.radius + 0.06;
    const dist = Math.hypot(dx, dz);
    if (dist >= rad || dist < 1e-4) continue;
    if (puckClearsFlatDive(s, puck.y)) continue;
    notePuckCollision(s, puck.y, false, puckVolumeMaxY(s), "xz_distance");
    const nx = dx / dist;
    const nz = dz / dist;
    puck.x = s.x + nx * rad;
    puck.z = s.z + nz * rad;
    const vn = puck.vx * nx + puck.vz * nz;
    if (vn < 0) {
      puck.vx -= 1.45 * vn * nx;
      puck.vz -= 1.45 * vn * nz;
    }
  }
  for (const r of refsOnIce()) {
    const dx = puck.x - r.x;
    const dz = puck.z - r.z;
    const rad = 0.46;
    const dist = Math.hypot(dx, dz);
    if (dist >= rad || dist < 1e-4) continue;
    const nx = dx / dist;
    const nz = dz / dist;
    puck.x = r.x + nx * rad;
    puck.z = r.z + nz * rad;
    const vn = puck.vx * nx + puck.vz * nz;
    if (vn < 0) {
      puck.vx -= 1.45 * vn * nx;
      puck.vz -= 1.45 * vn * nz;
    }
  }
}

function stanceShotSkater(): Skater | undefined {
  const s = world.skaters[world.userId];
  if (!s?.backskate || s.kind === "goalie") return undefined;
  return s;
}

function liveShotFlight(): boolean {
  if (world.lastShooter === null) return false;
  if (world.lastPass > world.lastShoot) return false;
  if (world.time - world.lastShoot > 3.2) return false;
  return Math.hypot(world.puck.vx, world.puck.vz) > 4;
}

/** Root plus the dive reach, mid, and tail circles from cageBodySamples. */
function diveBlockSamples(s: Skater): { x: number; z: number; r: number }[] {
  const { fx, fz } = heading(s.yaw);
  const reach = 1.15;
  return [
    { x: s.x, z: s.z, r: s.radius },
    { x: s.x + fx * reach * 0.62, z: s.z + fz * reach * 0.62, r: 0.32 },
    { x: s.x + fx * reach, z: s.z + fz * reach, r: 0.26 },
    { x: s.x + fx * 0.22, z: s.z + fz * 0.22, r: 0.28 },
  ];
}

/** Shaft from knob to plate, same ends and radius as shaftTouch. */
function diveStickSamples(s: Skater): { x: number; z: number; r: number }[] {
  const hand = skaterKnobLocal();
  const plate = skaterPlateLocal();
  const a = skaterXZ(s, hand.x, hand.z);
  const b = skaterXZ(s, plate.x, plate.z);
  const rad = shaftTouchRadius(s);
  const span = Math.hypot(b.x - a.x, b.z - a.z);
  const n = Math.max(2, Math.ceil(span / Math.max(0.12, rad * 0.75)));
  const pts: { x: number; z: number; r: number }[] = [];
  for (let i = 0; i <= n; i++) {
    const u = i / n;
    pts.push({ x: a.x + (b.x - a.x) * u, z: a.z + (b.z - a.z) * u, r: rad });
  }
  return pts;
}

/** Farthest edge of the circles blockDiveBodies tests, from the skater root. */
function diveTestRadius(s: Skater): number {
  let rad = 0;
  for (const p of diveBlockSamples(s).concat(diveStickSamples(s))) {
    const reach = Math.hypot(p.x - s.x, p.z - s.z) + p.r;
    if (reach > rad) rad = reach;
  }
  return rad;
}

/**
 * Volume the puck tests are using for this skater.
 * A goalie with sampled prisms reports their overall bounds.
 * dive and divePoke lie flat: the top is DIVE_VOLUME_MAX_Y. Other dives keep the standing band.
 * The radius is the live sample extent.
 */
function puckPlayerHitbox(s: Skater, poseUsed: string): ReplayHitbox {
  if (s.kind === "goalie") {
    const shapes = s.goaliePartShapes;
    if (shapes && shapes.length > 0) {
      const bounds = goaliePartShapeBounds(shapes, s.x, s.z);
      if (bounds) return verticalVolume("aabb", bounds.minY, bounds.maxY, bounds.reach, poseUsed);
    }
  }
  if (s.dive > 0.04) {
    const flat = s.kind !== "goalie" && (poseUsed === "dive" || poseUsed === "divePoke");
    const maxY = flat ? DIVE_VOLUME_MAX_Y : PUCK_BODY_MAX_Y;
    return verticalVolume("cylinder", PUCK_BODY_MIN_Y, maxY, diveTestRadius(s), poseUsed);
  }
  if (s.kind === "goalie") {
    return verticalVolume(
      "aabb",
      GOALIE_TORSO_MIN_Y,
      GOAL_H - GOALIE_TORSO_TOP_INSET,
      GOALIE_TORSO_HALF_X,
      poseUsed,
    );
  }
  return verticalVolume(
    "cylinder",
    PUCK_BODY_MIN_Y,
    PUCK_BODY_MAX_Y,
    s.radius + bodyTouchExtra(s.id),
    poseUsed,
  );
}

function poseUsedLabel(s: Skater, sampled: string | null | undefined): string {
  if (sampled) return sampled;
  if (s.dive > 0.04) return "dive";
  if (s.kind === "goalie") return "goalie";
  return "standing";
}

/** Park a reversed live shot on the nearest dive circle. Velocity and height stay. */
function seatDiveBlockContact(puck: Puck, s: Skater): void {
  let best = { x: s.x, z: s.z, r: s.radius };
  let gap = Math.hypot(puck.x - s.x, puck.z - s.z) - s.radius;
  for (const p of diveBlockSamples(s).concat(diveStickSamples(s))) {
    const d = Math.hypot(puck.x - p.x, puck.z - p.z) - p.r;
    if (d < gap) {
      gap = d;
      best = p;
    }
  }
  const dx = puck.x - best.x;
  const dz = puck.z - best.z;
  const dist = Math.hypot(dx, dz) || 1;
  puck.x = best.x + (dx / dist) * best.r;
  puck.z = best.z + (dz / dist) * best.r;
}

/**
 * Perpendicular distance from a point to the puck's travel line.
 * Puck (0, 0) moving +x, defender (5, 1) is 1 m off that line.
 */
function shotPathLateral(
  sx: number,
  sz: number,
  x: number,
  z: number,
  vx: number,
  vz: number,
): number {
  const sp = Math.hypot(vx, vz);
  if (sp < 1e-4) return Math.hypot(sx - x, sz - z);
  return Math.abs((sx - x) * vz - (sz - z) * vx) / sp;
}

/**
 * Extra miss chance for a dive on a dangerous one-timer.
 * Danger at or below 0.22 adds nothing. Within 0.3 m of the shot line the chance is 0.
 * At danger 1 and 2 m off the line, y 0.08 is 0.40 and y 1.40 is 0.92.
 */
function diveOtMissP(danger: number, lat: number, y: number): number {
  if (!(danger > 0.22)) return 0;
  const dU = Math.min(1, (danger - 0.22) / 0.78);
  const latU = Math.max(0, Math.min(1, (lat - 0.3) / 1.7));
  const yU = Math.max(0, Math.min(1, (y - 0.08) / 1.32));
  return dU * latU * (0.4 + 0.52 * yU);
}

type DiveOtMiss = { roll: number; lat: number; danger: number };

/** Null keeps pure geometry: non-one-timers, low danger, and diving goalies. */
function diveOtMissFor(s: Skater, x: number, z: number, vx: number, vz: number): DiveOtMiss | null {
  if (s.kind === "goalie" || !world.lastShotOneTimer || !(world.lastOneTimerDanger > 0.22))
    return null;
  if (!liveShotFlight()) return null;
  return {
    roll: diveOtRoll(s.id),
    lat: shotPathLateral(s.x, s.z, x, z, vx, vz),
    danger: world.lastOneTimerDanger,
  };
}

function diveOtMisses(miss: DiveOtMiss | null, y: number): boolean {
  if (!miss) return false;
  return miss.roll < diveOtMissP(miss.danger, miss.lat, y);
}

/**
 * Swept puck segment against every diving body.
 * A hit sits just outside that sample and reflects like a stance block.
 */
function blockDiveBodies(puck: Puck, x0: number, y0: number, z0: number, y1: number): boolean {
  if (world.whistle || world.stoppage || world.faceoff) return false;
  const x1 = puck.x;
  const z1 = puck.z;
  let bestT = 2;
  let bestNx = 1;
  let bestNz = 0;
  let bestX = 0;
  let bestZ = 0;
  let bestR = 0;
  let bestMaxY = PUCK_BODY_MAX_Y;
  let bestS: Skater | null = null;
  for (const s of world.skaters) {
    if (s.dive <= 0.04) continue;
    const maxY = puckVolumeMaxY(s);
    const inBand = (y: number) => y >= PUCK_BODY_MIN_Y && y <= maxY;
    const miss = diveOtMissFor(s, x0, z0, puck.vx, puck.vz);
    for (const p of diveBlockSamples(s).concat(diveStickSamples(s))) {
      const sx = x0 - p.x;
      const sz = z0 - p.z;
      const sd = Math.hypot(sx, sz);
      if (sd <= p.r) {
        if (!inBand(y0) && !inBand(y1)) continue;
        if (diveOtMisses(miss, inBand(y0) ? y0 : y1)) continue;
        if (0 < bestT) {
          bestT = 0;
          bestNx = sd > 1e-4 ? sx / sd : 1;
          bestNz = sd > 1e-4 ? sz / sd : 0;
          bestX = p.x;
          bestZ = p.z;
          bestR = p.r;
          bestMaxY = maxY;
          bestS = s;
        }
        continue;
      }
      const hit = segmentCircle(x0, z0, x1, z1, p.x, p.z, p.r);
      if (!hit || hit.t >= bestT) continue;
      const y = y0 + (y1 - y0) * hit.t;
      if (!inBand(y)) continue;
      if (diveOtMisses(miss, y)) continue;
      bestT = hit.t;
      bestNx = hit.nx;
      bestNz = hit.ny;
      bestX = p.x;
      bestZ = p.z;
      bestR = p.r;
      bestMaxY = maxY;
      bestS = s;
    }
  }
  if (!bestS) return false;
  const inBand = (y: number) => y >= PUCK_BODY_MIN_Y && y <= bestMaxY;
  const yHit = y0 + (y1 - y0) * bestT;
  const shot = liveShotFlight();
  if (
    shot &&
    bestS.kind === "goalie" &&
    pathMeetsMouth(puck.x, puck.y, puck.z, puck.vx, puck.vy, puck.vz)
  ) {
    noteShotOnGoal();
  }
  if (shot) markShotDeflected();
  const pass =
    !shot &&
    world.lastPasser !== null &&
    world.lastPass >= world.lastShoot &&
    world.time - world.lastPass < 2.2 &&
    Math.hypot(puck.vx, puck.vz) > 4;
  puck.x = bestX + bestNx * (bestR + 0.04);
  puck.z = bestZ + bestNz * (bestR + 0.04);
  puck.y = inBand(yHit) ? yHit : inBand(y1) ? y1 : y0;
  const vn = puck.vx * bestNx + puck.vz * bestNz;
  if (vn < 0) {
    puck.vx -= 1.45 * vn * bestNx;
    puck.vz -= 1.45 * vn * bestNz;
  }
  noteDeflect("rebound", bestS);
  if (shot) touchFlight("shot", bestS);
  else if (pass) touchFlight("pass", bestS);
  notePuckCollision(
    bestS,
    inBand(yHit) ? yHit : inBand(y1) ? y1 : y0,
    true,
    bestMaxY,
    "cylinder_band",
  );
  return true;
}

/**
 * Share of the bodyTouch radius at this shot height.
 * y 0.2 (skates and shins) is 0.2. y 0.8 and above is the full cylinder.
 */
function uprightBodyScale(y: number): number {
  const u = Math.max(0, Math.min(1, (y - 0.2) / 0.6));
  const k = u * u * (3 - 2 * u);
  return 0.2 + 0.8 * k;
}

/**
 * Swept live shot against an upright CPU body and stick.
 * Same seat and 1.45 reflect as a dive block. Low shots use a narrower body.
 */
function blockUprightShot(puck: Puck, x0: number, y0: number, z0: number, y1: number): boolean {
  if (world.whistle || world.stoppage || world.faceoff) return false;
  if (!liveShotFlight()) return false;
  const shooter = world.lastShooter !== null ? world.skaters[world.lastShooter] : null;
  if (!shooter) return false;
  const attack = attackDir(shooter.side);
  const x1 = puck.x;
  const z1 = puck.z;
  const span = Math.hypot(x1 - x0, y1 - y0, z1 - z0);
  const n = Math.max(1, Math.ceil(span / 0.05));
  const inBand = (y: number) => y >= PUCK_BODY_MIN_Y && y <= PUCK_BODY_MAX_Y;
  let bestT = 2;
  let bestNx = 1;
  let bestNz = 0;
  let bestX = 0;
  let bestZ = 0;
  let bestR = 0;
  let bestY = y0;
  let bestS: Skater | null = null;
  let bestShaft = false;
  for (const s of world.skaters) {
    if (s.kind === "goalie" || s.id === world.userId || s.id === shooter.id) continue;
    if (s.side === shooter.side) continue;
    if (s.dive > 0.04) continue;
    if (!shotBlockLane(s, x0, z0, puck.vx, attack)) continue;
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      if (t >= bestT) break;
      const x = x0 + (x1 - x0) * t;
      const y = y0 + (y1 - y0) * t;
      const z = z0 + (z1 - z0) * t;
      const scale = uprightBodyScale(y);
      if (bodyTouch(s, x, y, z, scale)) {
        const rad = (s.radius + bodyTouchExtra(s.id)) * scale;
        const dx = x - s.x;
        const dz = z - s.z;
        const sd = Math.hypot(dx, dz);
        bestT = t;
        bestNx = sd > 1e-4 ? dx / sd : 1;
        bestNz = sd > 1e-4 ? dz / sd : 0;
        bestX = s.x;
        bestZ = s.z;
        bestR = rad;
        bestY = y;
        bestS = s;
        bestShaft = false;
        break;
      }
      if (!shaftTouch(s, x, y, z)) continue;
      const c = shaftClosest(s, x, y, z);
      const dx = x - c.x;
      const dz = z - c.z;
      const sd = Math.hypot(dx, dz);
      bestT = t;
      bestNx = sd > 1e-4 ? dx / sd : 1;
      bestNz = sd > 1e-4 ? dz / sd : 0;
      bestX = c.x;
      bestZ = c.z;
      bestR = c.r;
      bestY = y;
      bestS = s;
      bestShaft = true;
      break;
    }
  }
  if (!bestS) return false;
  notePuckCollision(
    bestS,
    bestY,
    true,
    bestShaft ? shaftCapsuleMaxY(bestS) : PUCK_BODY_MAX_Y,
    bestShaft ? "capsule_intersect" : "cylinder_band",
  );
  markShotDeflected();
  puck.x = bestX + bestNx * (bestR + 0.04);
  puck.z = bestZ + bestNz * (bestR + 0.04);
  puck.y = inBand(bestY) ? bestY : inBand(y1) ? y1 : y0;
  const vn = puck.vx * bestNx + puck.vz * bestNz;
  if (vn < 0) {
    puck.vx -= 1.45 * vn * bestNx;
    puck.vz -= 1.45 * vn * bestNz;
  }
  noteDeflect("rebound", bestS);
  touchFlight("shot", bestS);
  return true;
}

/**
 * Modest speed cut and a small yaw, still mostly toward the net.
 * vx 16, vz 0, attack +1, roll 0.5 stays at vx 13.44.
 */
function tipTowardNet(puck: Puck, attack: number): void {
  const vx0 = puck.vx;
  const vz0 = puck.vz;
  const roll = simRand();
  const ang = (roll * 2 - 1) * 0.1;
  const keep = 0.84;
  const c = Math.cos(ang);
  const s = Math.sin(ang);
  let vx = (vx0 * c - vz0 * s) * keep;
  let vz = (vx0 * s + vz0 * c) * keep;
  const minFwd = Math.max(0, vx0 * attack) * 0.7;
  const fwd = vx * attack;
  if (fwd < minFwd) vx += (minFwd - fwd) * attack;
  puck.vx = vx;
  puck.vz = vz;
}

/**
 * A body or stick the shot actually touches, after the opposing upright block.
 * Opposing skaters take the 1.45 reflect. The shooter's teammates only tip.
 */
function blockLaneTouch(
  puck: Puck,
  x0: number,
  y0: number,
  z0: number,
  y1: number,
): "hard" | "soft" | null {
  if (world.whistle || world.stoppage || world.faceoff) return null;
  if (!liveShotFlight()) return null;
  const shooter = world.lastShooter !== null ? world.skaters[world.lastShooter] : null;
  if (!shooter) return null;
  const attack = attackDir(shooter.side);
  const x1 = puck.x;
  const z1 = puck.z;
  const span = Math.hypot(x1 - x0, y1 - y0, z1 - z0);
  const n = Math.max(1, Math.ceil(span / 0.05));
  const inBand = (y: number) => y >= PUCK_BODY_MIN_Y && y <= PUCK_BODY_MAX_Y;
  let bestT = 2;
  let bestNx = 1;
  let bestNz = 0;
  let bestX = 0;
  let bestZ = 0;
  let bestR = 0;
  let bestY = y0;
  let bestS: Skater | null = null;
  let bestSoft = false;
  let bestShaft = false;
  for (const s of world.skaters) {
    if (s.kind === "goalie" || s.id === shooter.id || s.dive > 0.04) continue;
    const teammate = s.side === shooter.side;
    if (!teammate && shotBlockLane(s, x0, z0, puck.vx, attack)) continue;
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      if (t >= bestT) break;
      const x = x0 + (x1 - x0) * t;
      const y = y0 + (y1 - y0) * t;
      const z = z0 + (z1 - z0) * t;
      if (bodyTouch(s, x, y, z)) {
        const rad = s.radius + bodyTouchExtra(s.id);
        const dx = x - s.x;
        const dz = z - s.z;
        const sd = Math.hypot(dx, dz);
        bestT = t;
        bestNx = sd > 1e-4 ? dx / sd : 1;
        bestNz = sd > 1e-4 ? dz / sd : 0;
        bestX = s.x;
        bestZ = s.z;
        bestR = rad;
        bestY = y;
        bestS = s;
        bestSoft = teammate;
        bestShaft = false;
        break;
      }
      if (!shaftTouch(s, x, y, z)) continue;
      const c = shaftClosest(s, x, y, z);
      const dx = x - c.x;
      const dz = z - c.z;
      const sd = Math.hypot(dx, dz);
      bestT = t;
      bestNx = sd > 1e-4 ? dx / sd : 1;
      bestNz = sd > 1e-4 ? dz / sd : 0;
      bestX = c.x;
      bestZ = c.z;
      bestR = c.r;
      bestY = y;
      bestS = s;
      bestSoft = teammate;
      bestShaft = true;
      break;
    }
  }
  if (!bestS) return null;
  const ySeat = inBand(bestY) ? bestY : inBand(y1) ? y1 : y0;
  notePuckCollision(
    bestS,
    bestY,
    true,
    bestShaft ? shaftCapsuleMaxY(bestS) : PUCK_BODY_MAX_Y,
    bestShaft ? "capsule_intersect" : "cylinder_band",
  );
  markShotDeflected();
  if (bestSoft) {
    const sp = Math.hypot(puck.vx, puck.vz) || 1;
    const ux = puck.vx / sp;
    const uz = puck.vz / sp;
    puck.x = bestX + ux * (bestR + 0.06);
    puck.z = bestZ + uz * (bestR + 0.06);
    puck.y = ySeat;
    tipTowardNet(puck, attack);
    noteDeflect("rebound", bestS);
    touchFlight("shot", bestS);
    return "soft";
  }
  puck.x = bestX + bestNx * (bestR + 0.04);
  puck.z = bestZ + bestNz * (bestR + 0.04);
  puck.y = ySeat;
  const vn = puck.vx * bestNx + puck.vz * bestNz;
  if (vn < 0) {
    puck.vx -= 1.45 * vn * bestNx;
    puck.vz -= 1.45 * vn * bestNz;
  }
  noteDeflect("rebound", bestS);
  touchFlight("shot", bestS);
  return "hard";
}

/** Shot segment through the stance body. Bounce matches a whistle-puck body hit. */
function blockStanceShot(puck: Puck, prevX: number, prevY: number, prevZ: number): boolean {
  if (world.whistle || world.stoppage || world.faceoff) return false;
  if (!liveShotFlight()) return false;
  const s = stanceShotSkater();
  if (!s || s.id === world.lastShooter) return false;
  const inBand = (y: number) => y >= PUCK_BODY_MIN_Y && y <= PUCK_BODY_MAX_Y;
  const reflect = (nx: number, nz: number, y: number) => {
    markShotDeflected();
    notePuckCollision(s, y, true, PUCK_BODY_MAX_Y, "cylinder_band");
    puck.x = s.x + nx * (s.radius + 0.04);
    puck.z = s.z + nz * (s.radius + 0.04);
    puck.y = y;
    const vn = puck.vx * nx + puck.vz * nz;
    if (vn < 0) {
      puck.vx -= 1.45 * vn * nx;
      puck.vz -= 1.45 * vn * nz;
    }
    noteDeflect("rebound", s);
    touchFlight("shot", s);
  };
  const sx = prevX - s.x;
  const sz = prevZ - s.z;
  const sd = Math.hypot(sx, sz);
  if (sd <= s.radius) {
    if (!inBand(prevY) && !inBand(puck.y)) return false;
    const nx = sd > 1e-4 ? sx / sd : 1;
    const nz = sd > 1e-4 ? sz / sd : 0;
    reflect(nx, nz, inBand(puck.y) ? puck.y : prevY);
    return true;
  }
  const hit = segmentCircle(prevX, prevZ, puck.x, puck.z, s.x, s.z, s.radius);
  if (!hit) return false;
  const y = prevY + (puck.y - prevY) * hit.t;
  if (!inBand(y)) return false;
  reflect(hit.nx, hit.ny, y);
  return true;
}

function keepOutOfCircle(s: Skater): void {
  if (s.id === world.homeDot || s.id === world.awayDot) return;
  const dx = s.x - world.faceX;
  const dz = s.z - world.faceZ;
  const d = Math.hypot(dx, dz);
  const min = FACEOFF_R + 0.35;
  if (d < min && d > 1e-4) {
    const k = min / d;
    s.x = world.faceX + dx * k;
    s.z = world.faceZ + dz * k;
    s.vx = 0;
    s.vz = 0;
  }
}

function lockDot(s: Skater | undefined, x: number, z: number, yaw: number): void {
  if (!s) return;
  s.x = x;
  s.z = z;
  s.vx = 0;
  s.vz = 0;
  s.yaw = yaw;
}

/** Spherical offset from a look point. Loose limits match the title orbit. */
export function orbitFromOffset(
  dx: number,
  dy: number,
  dz: number,
  loose = false,
): { theta: number; phi: number; radius: number } {
  const radius = Math.max(loose ? 3.2 : 4.2, Math.hypot(dx, dy, dz));
  let phi = Math.acos(Math.max(-0.99, Math.min(0.99, dy / Math.max(radius, 1e-4))));
  phi = Math.max(0.12, Math.min(loose ? Math.PI / 2 - 0.08 : 1.45, phi));
  return { theta: Math.atan2(dx, dz), phi, radius };
}

/** Same zoom and elevation, from the other end of the rink. */
export function mirrorFreeCamEnds(): void {
  const fc = world.freeCam;
  fc.theta = Math.atan2(Math.sin(fc.theta + Math.PI), Math.cos(fc.theta + Math.PI));
}

function tickFreeCam(dt: number, act: Actions): void {
  if (!windowHasInputFocus()) return;
  const fc = world.freeCam;
  // Current sample only. A stick that has sprung back near center is not a hold.
  // While paused, the right stick joins the keyboard and the left stick.
  const paused = useGame.getState().paused;
  const x = paused ? act.orbitX : act.moveX;
  const y = paused ? act.orbitY : act.moveY;
  const mag = Math.hypot(x, y);
  if (mag > 0.2) {
    fc.theta -= x * dt * 2.15;
    fc.phi = Math.max(0.12, Math.min(1.45, fc.phi - y * dt * 1.35));
    world.pauseDirty = true;
  }
  if (act.zoomIn || act.xDown) {
    fc.radius = Math.max(4.2, fc.radius - dt * 18);
    world.pauseDirty = true;
  }
  if (act.zoomOut) {
    fc.radius = Math.min(120, fc.radius + dt * 18);
    world.pauseDirty = true;
  }
}

type PauseDraft = {
  clockMode: PlayMode;
  drillTargets: DrillTargets;
  scrimmageHome: DrillTargets;
  scrimmageAway: DrillTargets;
  gameMinutes: number;
  rollerMinutes: number;
  otFormat: OtFormat;
  rollerOtFormat: OtFormat;
  shootoutRounds: ShootoutRounds;
};

let pauseDraft: PauseDraft | null = null;
const pauseDraftListeners = new Set<() => void>();

function publishPauseDraft(): void {
  for (const fn of pauseDraftListeners) fn();
}

export function subscribePauseDraft(listener: () => void): () => void {
  pauseDraftListeners.add(listener);
  return () => {
    pauseDraftListeners.delete(listener);
  };
}

export function getPauseDraft(): PauseDraft | null {
  return pauseDraft;
}

function clearPauseDraft(): void {
  if (!pauseDraft) return;
  pauseDraft = null;
  publishPauseDraft();
}

function pausedModeChanged(): boolean {
  return pauseDraft !== null && pauseDraft.clockMode !== useGame.getState().clockMode;
}

function runningDraft(): PauseDraft {
  const s = useGame.getState();
  return {
    clockMode: pauseDraft?.clockMode ?? s.clockMode,
    drillTargets: pauseDraft?.drillTargets ?? s.drillTargets,
    scrimmageHome: pauseDraft?.scrimmageHome ?? s.scrimmageHomeTargets,
    scrimmageAway: pauseDraft?.scrimmageAway ?? s.scrimmageAwayTargets,
    gameMinutes: pauseDraft?.gameMinutes ?? s.gameMinutes,
    rollerMinutes: pauseDraft?.rollerMinutes ?? s.rollerMinutes,
    otFormat: pauseDraft?.otFormat ?? s.otFormat,
    rollerOtFormat: pauseDraft?.rollerOtFormat ?? s.rollerOtFormat,
    shootoutRounds: pauseDraft?.shootoutRounds ?? s.shootoutRounds,
  };
}

function writePauseDraft(next: PauseDraft): void {
  if (
    pauseDraft &&
    pauseDraft.clockMode === next.clockMode &&
    pauseDraft.drillTargets === next.drillTargets &&
    pauseDraft.scrimmageHome === next.scrimmageHome &&
    pauseDraft.scrimmageAway === next.scrimmageAway &&
    pauseDraft.gameMinutes === next.gameMinutes &&
    pauseDraft.rollerMinutes === next.rollerMinutes &&
    pauseDraft.otFormat === next.otFormat &&
    pauseDraft.rollerOtFormat === next.rollerOtFormat &&
    pauseDraft.shootoutRounds === next.shootoutRounds
  ) {
    return;
  }
  pauseDraft = next;
  publishPauseDraft();
}

export function previewPausedMode(m: PlayMode): void {
  const ui = useGame.getState();
  if (!(ui.playing && ui.paused)) {
    ui.setClockMode(m);
    resetWorld({ keepReplay: true });
    return;
  }
  writePauseDraft({ ...runningDraft(), clockMode: m });
}

export function previewPausedMinutes(n: number): void {
  const minutes = clampGameMinutes(n);
  const ui = useGame.getState();
  if (!(ui.playing && ui.paused)) {
    ui.setGameMinutes(minutes);
    return;
  }
  writePauseDraft({ ...runningDraft(), gameMinutes: minutes });
}

export function previewPausedRollerMinutes(n: number): void {
  const minutes = clampRollerMinutes(n);
  const ui = useGame.getState();
  if (!(ui.playing && ui.paused)) {
    ui.setRollerMinutes(minutes);
    return;
  }
  writePauseDraft({ ...runningDraft(), rollerMinutes: minutes });
}

export function previewPausedOtFormat(v: OtFormat): void {
  const ui = useGame.getState();
  if (!(ui.playing && ui.paused)) {
    ui.setOtFormat(v);
    return;
  }
  writePauseDraft({ ...runningDraft(), otFormat: v });
}

export function previewPausedRollerOtFormat(v: OtFormat): void {
  const ui = useGame.getState();
  if (!(ui.playing && ui.paused)) {
    ui.setRollerOtFormat(v);
    return;
  }
  writePauseDraft({ ...runningDraft(), rollerOtFormat: v });
}

export function previewPausedShootoutRounds(n: ShootoutRounds): void {
  const rounds: ShootoutRounds = n === 5 ? 5 : n === 7 ? 7 : 3;
  const ui = useGame.getState();
  if (!(ui.playing && ui.paused)) {
    ui.setShootoutRounds(rounds);
    return;
  }
  writePauseDraft({ ...runningDraft(), shootoutRounds: rounds });
}

export function resumePausedGame(): void {
  clearPauseDraft();
  finishPauseCam();
  useGame.getState().setPaused(false);
}

export function resetPausedGame(): void {
  clearPauseDraft();
  resetWorld({ keepReplay: true });
  useGame.getState().setPaused(false);
}

export function startPausedNewGame(): void {
  const draft = pauseDraft;
  clearPauseDraft();
  if (draft) {
    setDrillPromote(false);
    const ui = useGame.getState();
    if (draft.scrimmageHome !== ui.scrimmageHomeTargets)
      ui.setScrimmageHomeTargets(draft.scrimmageHome);
    if (draft.scrimmageAway !== ui.scrimmageAwayTargets)
      ui.setScrimmageAwayTargets(draft.scrimmageAway);
    if (draft.drillTargets !== ui.drillTargets) ui.setDrillTargets(draft.drillTargets);
    if (draft.gameMinutes !== ui.gameMinutes) ui.setGameMinutes(draft.gameMinutes);
    if (draft.rollerMinutes !== ui.rollerMinutes) ui.setRollerMinutes(draft.rollerMinutes);
    if (draft.otFormat !== ui.otFormat) ui.setOtFormat(draft.otFormat);
    if (draft.rollerOtFormat !== ui.rollerOtFormat) ui.setRollerOtFormat(draft.rollerOtFormat);
    if (draft.shootoutRounds !== ui.shootoutRounds) ui.setShootoutRounds(draft.shootoutRounds);
    if (draft.clockMode !== ui.clockMode) ui.setClockMode(draft.clockMode);
  }
  resetWorld({ keepReplay: true });
  useGame.getState().setPaused(false);
}

export function beginPauseCam(prevMode: CamMode): void {
  clearPauseDraft();
  const ui = useGame.getState();
  const keepLive = prevMode === "freestyle" && ui.freeCamLive && world.freeCam.captured;
  if (!keepLive) world.freeCam.captured = false;
  world.freeCamReapply = false;
  world.pauseDirty = false;
  world.camPick = false;
  world.pauseRestoreMode = prevMode;
}

/** Enter the existing pause. Already paused, or not skating, stays as it is. */
export function pauseGame(): void {
  const ui = useGame.getState();
  if (!ui.playing || ui.paused) return;
  dropWingClaims();
  noteGameplayReplayAngle();
  beginPauseCam(ui.camMode);
  ui.setPaused(true);
}

export function finishPauseCam(): void {
  const ui = useGame.getState();
  if (world.camPick) {
    world.camPick = false;
    if (ui.camMode === "freestyle") {
      ui.setFreeCamLive(true);
      world.freeCam.captured = true;
      world.freeCamReapply = true;
    } else {
      ui.setFreeCamLive(false);
      world.freeCamReapply = false;
    }
  } else if (world.pauseDirty) {
    ui.setCamMode("freestyle");
    ui.setFreeCamLive(true);
    world.freeCam.captured = true;
    world.freeCamReapply = true;
  } else if (world.pauseRestoreMode) {
    const mode = world.pauseRestoreMode as CamMode;
    ui.setCamMode(mode);
    if (mode === "freestyle") {
      ui.setFreeCamLive(true);
      if (world.freeCam.captured) world.freeCamReapply = true;
    } else ui.setFreeCamLive(false);
  }
  ui.setCamAdjust(false);
}

function stepPause(dt: number, act: Actions): boolean {
  const ui = useGame.getState();
  if (ui.pad !== act.padKind) ui.setPad(act.padKind);
  if (world.goalTicker > 0) world.goalTicker = Math.max(0, world.goalTicker - dt);
  if (world.drillCheer > 0) world.drillCheer = Math.max(0, world.drillCheer - dt);
  if (world.drillWon && world.goalTicker <= 0 && !world.periodOver) {
    world.periodOver = true;
    world.stoppage = true;
    world.stoppageT = 0;
    ui.setPeriodOver(true);
  }
  if (
    world.goalTicker <= 0 &&
    world.goalSide &&
    !world.stoppage &&
    !world.drillWon &&
    !instantWait &&
    !instantOn
  ) {
    world.goalSide = null;
    ui.setGoalSide(null);
  }

  if (!ui.playing) {
    dropWingClaims();
    if (ui.camAdjust) ui.setCamAdjust(false);
    if (!world.camPick && !world.replay) tickFreeCam(dt, act);
    if (act.aEdge || act.aTap) {
      resetWorld({ keepReplay: true });
      ui.setPlaying(true);
      world.faceoffA = true;
    }
    return true;
  }

  if (world.periodOver) {
    const keepSkating =
      ui.clockMode === "game" || ui.clockMode === "roller" || world.shootout?.phase === "done";
    if (!keepSkating) {
      // Shootout mode ends here, before stepPlay. Keep the clock moving so the
      // winning crowd hop and the light pulse are not frozen for those 5 seconds.
      if (world.shootout) world.time += dt;
      dropWingClaims();
      world.stoppageT += dt;
      if (ui.homeScore !== ui.awayScore && !world.shootout) stepGoalCelebrate(dt);
      if (world.shootout?.phase === "done") parkShootoutBench();
      if (act.aEdge || act.aTap) {
        applyArmedCpuKitCycle();
        resetWorld({ keepReplay: true });
        world.faceoffA = true;
      }
      return true;
    }
    if (act.aEdge || act.aTap) {
      dropWingClaims();
      applyArmedCpuKitCycle();
      resetWorld({ keepReplay: true });
      world.faceoffA = true;
      return true;
    }
  }

  if (world.replay && act.r3Edge) {
    dropWingClaims();
    endReplay();
    return true;
  }

  if (world.replay && world.replayKind === "pause") {
    dropWingClaims();
    stepReplay(dt, act);
    return true;
  }

  if (act.pausePress) {
    if (ui.paused) {
      if (world.replay) {
        dropWingClaims();
        return true;
      }
      resumePausedGame();
      return false;
    }
    pauseGame();
    return true;
  }

  if (!ui.paused) {
    if (ui.camAdjust) ui.setCamAdjust(false);
    return false;
  }

  dropWingClaims();
  tickFreeCam(dt, act);
  if (world.faceoffA && !act.aDown && !act.aTap && !act.aHoldRel && !act.aEdge) {
    world.faceoffA = false;
  }
  if (act.aEdge && !world.faceoffA) {
    if (pausedModeChanged()) startPausedNewGame();
    else resumePausedGame();
    world.faceoffA = true;
    return true;
  }
  if (act.yEdge) {
    resumePausedGame();
    return true;
  }
  return true;
}

function stepFaceoff(dt: number, act: Actions, user: Skater): void {
  if (useGame.getState().clockMode === "drill") {
    stepDrillDrop(dt);
    return;
  }
  world.faceoffT += dt;
  const home = world.skaters[world.homeDot];
  const away = world.skaters.find((s) => s.id === world.awayDot);
  lockDot(home, world.faceX + defendDir("home") * FACEOFF_DOT_X, world.faceZ, faceYaw("home"));
  lockDot(away, world.faceX + defendDir("away") * FACEOFF_DOT_X, world.faceZ, faceYaw("away"));
  if (world.faceoffPhase !== "live") {
    parkFaceoffWingers(world.skaters, world.homeDot, world.awayDot);
  }
  world.faceoffAimX = act.moveX;
  world.faceoffAimY = act.moveY;

  const r = refForLane(dropperLane());
  if (world.faceoffPhase === "hold") {
    r.handY = 1.38;
    r.pose = "drop";
    if (world.faceoffT > HOLD_T) {
      world.faceoffPhase = "lower";
      world.faceoffT = 0;
    }
  } else if (world.faceoffPhase === "lower") {
    const k = Math.min(1, world.faceoffT / LOWER_T);
    const e = k * k;
    r.handY = 1.38 + (PUCK_Y - 1.38) * e;
    if (world.faceoffT > LOWER_T) {
      world.faceoffPhase = "live";
      world.faceoffT = 0;
      world.puck.y = PUCK_Y;
      world.puck.x = world.faceX;
      world.puck.z = world.faceZ;
      world.puck.owner = null;
    }
  } else if (world.faceoffPhase === "fake") {
    const u = (world.faceoffT % FAKE_T) / FAKE_T;
    const wave = u < 0.5 ? u * 2 : 2 - u * 2;
    r.handY = 0.22 + wave * 0.38;
    if (world.faceoffT > FAKE_T) {
      world.faceoffFakes -= 1;
      world.faceoffT = 0;
      world.faceoffPhase = world.faceoffFakes > 0 ? "fake" : "drop";
    }
  } else if (world.faceoffPhase === "drop") {
    r.handY = Math.max(PUCK_Y, 0.22 - (world.faceoffT / DROP_FLY_T) * 0.18);
    if (world.faceoffT > DROP_FLY_T) {
      world.faceoffPhase = "live";
      world.faceoffT = 0;
      world.puck.y = PUCK_Y;
      world.puck.x = world.faceX;
      world.puck.z = world.faceZ;
      world.puck.owner = null;
    }
  }

  if (world.faceoffPhase !== "live") {
    world.puck.x = world.faceX;
    world.puck.z = world.faceZ;
    world.puck.y = r.handY;
    world.puck.owner = null;
    world.puck.vx = 0;
    world.puck.vz = 0;
    world.puck.vy = 0;
    return;
  }

  world.puck.y = PUCK_Y;
  world.puck.x = world.faceX;
  world.puck.z = world.faceZ;
  world.puck.owner = null;
  world.puckOz = puckOzSide(world.puck);

  // One side has nobody on the dot. The player who is there takes the puck.
  // Do not hand it to a defenseman, goalie, or anyone else off the draw.
  const lone = home && !away ? home : away && !home ? away : null;
  if (lone) {
    winFaceoff(lone);
    return;
  }

  if ((act.aEdge || act.aDown || act.aTap) && home && away) {
    if (simRand() < 0.18) winFaceoff(away);
    else winFaceoff(user, { mx: world.faceoffAimX, my: world.faceoffAimY });
    world.faceoffA = true;
    return;
  }
  if ((act.yEdge || act.yDown) && away) {
    away.stun = 0.9;
    away.struck = 0.7;
    away.vx = 2.4;
    away.vz = (simRand() - 0.5) * 3;
    world.faceoff = false;
    world.faceoffPhase = "live";
    markPuckDrop();
    world.puck.owner = null;
    world.puck.x = world.faceX + 0.15;
    world.puck.z = world.faceZ + (simRand() - 0.5) * 0.8;
    world.puck.vx = -1.4 + simRand() * 0.6;
    world.puck.vz = (simRand() - 0.5) * 6;
    world.puck.y = PUCK_Y;
    world.puckOz = puckOzSide(world.puck);
    poseEveryRef("idle");
    releaseFaceoffCenters();
    return;
  }
  if (act.xEdge || act.xDown) {
    world.faceoff = false;
    world.faceoffPhase = "live";
    markPuckDrop();
    if (away) {
      away.stun = 0.35;
      away.struck = 0.25;
    }
    user.stun = 0.2;
    const ang = simRand() * Math.PI * 2;
    const spd = 5.5 + simRand() * 4;
    world.puck.owner = null;
    world.puck.x = world.faceX;
    world.puck.z = world.faceZ;
    world.puck.vx = Math.cos(ang) * spd;
    world.puck.vz = Math.sin(ang) * spd;
    world.puck.y = PUCK_Y;
    world.puckOz = puckOzSide(world.puck);
    poseEveryRef("idle");
    releaseFaceoffCenters();
    return;
  }
  if (world.faceoffT > 0.5) {
    if (home && away) winFaceoff(away);
    else if (home) winFaceoff(home);
    else if (away) winFaceoff(away);
    else {
      world.faceoff = false;
      markPuckDrop();
      releaseFaceoffCenters();
    }
  }
}

/** Iron the shot is aimed at. Null when this frame has no bar or post threat. */
export type GoalieIronThreatSnap = { kind: "bar" | "post"; y: number; z: number };

/**
 * Goalie pose predicates for one recorded frame.
 * `pose` is the string inferNamedPoseLive returned while the frame was live.
 */
export type GoalieDecisionSnap = {
  goalieShotSave: boolean;
  goalieButterflyPose: boolean;
  goalieCompactButterfly: boolean;
  shotAimsTopCorner: boolean;
  shotTopCornerHand: "blocker" | "glove" | null;
  ironDefensePose: string | null;
  ironThreat: GoalieIronThreatSnap | null;
  goalieZKind: GoalieZKind | null;
  coverPose: number;
  pose: string | null;
};

type ReplayBody = {
  x: number;
  z: number;
  yaw: number;
  vx: number;
  vz: number;
  stride: number;
  lean: number;
  bank: number;
  coverPose: number;
  lPad: number;
  rPad: number;
  deke: number;
  poke: number;
  windup: number;
  stickPull: number;
  follow: number;
  dive: number;
  stun: number;
  struck: number;
  tumble: number;
  tumbleSpin: number;
  celebrate: number;
  smash: number;
  smashKind: number;
  smashHit: number;
  gloveFlash: number;
  backskate: boolean;
  hit: number;
  burst: number;
  trackZ: number;
  trackVz: number;
  /** Point the decision system assigned this frame. Absent on older snaps. */
  aiTarget?: { x: number; z: number };
  aiInterceptT?: number | null;
  aiInterceptPos?: { x: number; z: number } | null;
  burstRequested?: boolean;
  burstActive?: boolean;
  /** Skate effort the decision asked for. Same 0–1 scale as the wish magnitude. */
  effort?: number;
  role?: string;
  lane?: number;
  claimRadius?: number;
  canClaim?: boolean;
  decisionReason?: string;
  maxSpeed?: number;
  currentAccel?: number;
  formationSlot?: string;
  /** Named pose inferred while this frame was live. Null is no override. */
  pose?: string | null;
  /**
   * Discrete blend in progress when the pose was sampled.
   * Null when that pose was settled. Absent on older snaps, which hard-cut.
   */
  crossfade?: PoseCrossfade | null;
  /** Puck volume that was active for collision tests on this frame. */
  hitbox: ReplayHitbox;
  /**
   * Predicate results that chose this goalie's pose on this frame.
   * Absent on skaters and on snaps recorded before this field existed.
   */
  goalieDecision?: GoalieDecisionSnap;
  /** Who was on the ice. Playback rebuilds the roster from these, not the pause lineup. */
  side: "home" | "away";
  kind: SkaterKind;
  number: number;
  /**
   * Scored-on goalie pose on this frame. 0 none, 1 goalieRage1, 2 goalieRage2,
   * 3 goalieUpright. The live whistle is not replayed, so the phase is stored.
   */
  ragePose: number;
};

type ReplayRef = {
  x: number;
  z: number;
  yaw: number;
  pose: RefPose;
  poseT: number;
  handY: number;
  vx: number;
  vz: number;
  struck: number;
  tumble: number;
  tumbleSpin: number;
};

type ReplaySnap = {
  puck: {
    x: number;
    z: number;
    y: number;
    vx: number;
    vz: number;
    vy: number;
    owner: number | null;
    /** Last board or post hit. Null until one lands. Playback does not restore it. */
    lastBounceAt?: number | null;
    /** Inside-mesh contact still showing. Older snaps omit it. */
    mesh?: MeshContactSnap;
  };
  /** Drill shot ghosts still in flight at this frame. Absent on older snaps. */
  ghosts?: { x: number; z: number; y: number; vx: number; vz: number; vy: number; age: number; strike: boolean }[];
  userId: number;
  bodies: ReplayBody[];
  ref: ReplayRef;
  ref2: ReplayRef;
  ref3?: ReplayRef;
  ref4?: ReplayRef;
  rage: StickRage[];
  /** Post-hold faceoff frame. Trim keeps the earliest one still in the buffer. */
  ceremony?: boolean;
  /** Drill and scrimmage boards at this frame, including a card knocked loose. */
  targets?: ReplayTargets;
  /** Shot clock for this frame, so a later goal does not repaint the windup. */
  shot?: {
    lastShoot: number;
    lastShooter: number | null;
    lastShotKind: ShotKind | null;
    lastShotSlap: boolean;
    lastShotBackhand: boolean;
  };
  /** Scoreboard at this frame. The live store stays on the present. */
  hud?: ReplayHud;
  /** Rules in effect when this frame was recorded. */
  settings?: ReplaySettingsSnapshot;
  /**
   * One-timer latch at this frame. Playback does not restore it.
   * Absent on snaps built before this field existed.
   */
  oneTimer?: {
    armed: boolean;
    until: number;
    lastPassTo: number | null;
  };
  /** Puck–player contacts resolved while this frame was simulated. */
  collisions?: ReplayCollision[];
  /** Decision and puck-path readings. Playback does not restore them. */
  ai?: ReplayFrameAi;
  /**
   * Camera that was on screen for this frame.
   * Absent when the rig has not published since the snap was stored.
   */
  cam?: ReplayCamSample;
  /**
   * Controls that produced this frame. Playback does not apply them.
   * Absent only when the snap was stored before this step's readActions.
   */
  actions?: Actions;
  /** Stick basis for this frame. Forward is camFx/camFz. Right is camRx/camRz. */
  camBasis: ReplayCamBasis;
  /** Session seed that drove simRand for this frame. */
  seed: number;
  /** world.time when this frame was recorded. Playback rebases crossfade.start onto the live clock. */
  simTime: number;
};

type ReplayBounceEvent = { time: number; wall: string; x: number; z: number };

type ReplayFrameAi = {
  passReleasedAt: number | null;
  timeSinceRelease: number;
  intendedReceiver: number | null;
  projectedPuck: { t: number; x: number; z: number }[];
  bounceEvents: ReplayBounceEvent[];
  trajectoryCacheInvalidated: boolean;
};

/** Who the live rig was following. Not the pause-replay ice mark. */
export type ReplayCamFollow =
  | { kind: "puck" }
  | { kind: "skater"; index: number }
  | { kind: "point"; x: number; y: number; z: number };

/** Camera axes that turned stick input into world motion for one frame. */
export type ReplayCamBasis = {
  camFx: number;
  camFz: number;
  camRx: number;
  camRz: number;
};

/**
 * One reading of the camera that was already on screen.
 * `orbit` uses the replay convention: theta 0 is +X.
 * `orbitCenter` is the point that orbit surrounds.
 */
export type ReplayCamSample = {
  camMode: CamMode;
  orbit: { theta: number; phi: number; radius: number };
  orbitCenter: { x: number; y: number; z: number };
  pose: {
    eye: { x: number; y: number; z: number };
    look: { x: number; y: number; z: number };
    up: { x: number; y: number; z: number };
    fov: number;
  };
  homeAttack: 1 | -1;
  attackUp: 1 | -1;
  follow: ReplayCamFollow;
  chaseVelocity: { x: number; z: number };
};

type ReplayHud = {
  homeScore: number;
  awayScore: number;
  period: number;
  periodClock: number;
  homeOnGoal: number;
  awayOnGoal: number;
  homeAttempts: number;
  awayAttempts: number;
};

/** Colors a side was wearing. Fallbacks are already resolved. */
type ReplayKitSnapshot = {
  id: number;
  helmet: string;
  jersey: string;
  yoke: string;
  sleeves: string;
  pants: string;
  stripe: string;
  socks: string;
  sockBand: string;
  sockBandLow: string;
  gloves: string;
  number: string;
  numberOutline: string;
};

/**
 * One reading of the rules that produced a clip.
 * Stored on each recorded frame. A download copies the first frame's reading only.
 */
type ReplaySettingsSnapshot = {
  clamps: {
    capLengthClearVy: boolean;
    holdLobInFront: boolean;
    sauceBoardClamp: boolean;
  };
  showRefs: boolean;
  /** Puck ice drag from the Friction slider. */
  friction: number;
  /** Skater coast drag. It does not follow the Friction slider. */
  iceDrag: number;
  pass: {
    hold: number;
    mphPerMps: number;
    skater: { tapMph: number; fullMph: number };
    goalie: { tapMph: number; fullMph: number };
  };
  shot: {
    hold: number;
    skater: { tapMph: number; fullMph: number };
    goalie: { tapMph: number; fullMph: number };
    backhand: { loMph: number; hiMph: number };
    speedAdd: { perMps: number; capMph: number };
  };
  sauce: {
    fullHold: number;
    clearChargeAt: number;
    lowY: number;
    crowdAt: number;
    crowdP: number;
    fallS: number;
    moderateAt: number;
    plateauPassAt: number;
    plateauFullS: number;
    grav: number;
    boardClampBelowWall: number;
    landKeepLoss: number;
  };
  cover: {
    hold: number;
    goalieReleaseExtra: number;
    goalieHold: number;
  };
  checkedPass: {
    before: number;
    start: number;
    scale: number;
  };
  mode: PlayMode;
  lineup: {
    home: Lineup;
    away: Lineup;
  };
  multipliers: {
    user: {
      offense: number;
      defense: number;
      goalie: number;
      offenseMul: number;
      defenseMul: number;
      goalieMul: number;
    };
    cpu: {
      offense: number;
      defense: number;
      goalie: number;
      offenseMul: number;
      defenseMul: number;
      goalieMul: number;
    };
  };
  instantReplay: boolean;
  kits: {
    home: ReplayKitSnapshot;
    away: ReplayKitSnapshot;
  };
};

type ReplayTargets = {
  drillGone: boolean[];
  scrimmageHomeGone: boolean[];
  scrimmageAwayGone: boolean[];
  drillCards: DrillCard[];
};

const REPLAY_CAP = 1800;
const replayBuf: ReplaySnap[] = new Array(REPLAY_CAP);
let replayW = 0;
let replayN = 0;
let replayPlay: ReplaySnap[] = [];
let pauseHold: ReplaySnap | null = null;
/** Boards after the goal, before replay snaps rewind them. */
let goalBoardHold: {
  drillGone: boolean[];
  scrimmageHomeGone: boolean[];
  scrimmageAwayGone: boolean[];
} | null = null;
/** Score and clock at the whistle. A goal replay keeps both on the HUD. */
let goalReplayHud: {
  homeScore: number;
  awayScore: number;
  period: number;
  periodClock: number;
} | null = null;
type ReplayScrub = "lt" | "rt" | "lb" | "rb";
type ReplayLock = { kind: "free" } | { kind: "puck" } | { kind: "skater"; index: number };
let replayScrub: ReplayScrub | null = null;
/** Held in-game transport button. 0 is released. Gamepad shoulders still win. */
let replayShuttle = 0;
let replayLock: ReplayLock = { kind: "free" };
let replayYHeld = false;
let replayYMoved = false;
/** Stick pan moved the ice X. Opening on the puck does not count. */
let replayMarkMoved = false;
/** Free X stays on the puck until the user moves it or locks another target. */
let replayTrackPuck = true;
/** Orbit of the last gameplay camera, captured when pause begins. */
let gameplayReplayAngle: { theta: number; phi: number; radius: number } | null = null;
let replayPanning = false;
let replayPct = 1;
let replayShownFrame = 0;
const replayPctListeners = new Set<() => void>();
/** Export marks only. They do not trim playback or the scrubber. */
type ReplayRangeMark = { frame: number; born: number };
let replayRangeMarks: ReplayRangeMark[] = [];
let replayRangeBorn = 0;
let replayRangePcts: readonly number[] = [];
/** Formation edit. The ring buffer and replayPlay stay untouched. */
let replayFrameLock = false;
let replayEdit: ReplaySnap | null = null;
let replayEditBase: ReplaySnap | null = null;
let replayEditId: number | null = null;
/** Puck selected for a locked-frame slide. Mutually exclusive with replayEditId. */
let replayEditPuck = false;
type GoaliePosePin = {
  z: GoalieZKind | null;
  butterfly: boolean;
  plays: boolean;
  poke: boolean;
  play: "goaliePlayPuck1" | "goaliePlayPuck2" | null;
};
/** Goalie stance captured at lock. Edits must not retarget it. */
let goaliePosePin: Map<number, GoaliePosePin> | null = null;
/** Pose module samples the named goalie still when a frame locks or unlocks. */
let goaliePoseLockHook: (() => void) | null = null;

export function setGoaliePoseLockHook(fn: (() => void) | null): void {
  goaliePoseLockHook = fn;
}

function noteGoaliePoseLock(): void {
  goaliePoseLockHook?.();
}
let replayEditIndex = -1;
const replayEditListeners = new Set<() => void>();
type ReplaySkaterAdj = {
  kind: "skater";
  index: number;
  x0: number;
  z0: number;
  x1: number;
  z1: number;
  yaw0: number;
  yaw1: number;
  puck: boolean;
  px0: number;
  pz0: number;
  px1: number;
  pz1: number;
};
type ReplayMarkAdj = { kind: "mark"; x0: number; z0: number; x1: number; z1: number };
type ReplayPuckAdj = { kind: "puck"; x0: number; z0: number; x1: number; z1: number };
type ReplayAdj = ReplaySkaterAdj | ReplayMarkAdj | ReplayPuckAdj;
let replayUndo: ReplayAdj[] = [];
let replayRedo: ReplayAdj[] = [];
/** Open gesture. Consecutive gestures on the same player, or the X, fold into one undo. */
let replayGesture: ReplayAdj | null = null;
/** Recorded scored-on goalie phase, keyed by skater id. 1 rage1, 2 rage2, 3 upright. */
const replayRagePose = new Map<number, number>();
/** Scoop finishes, then rage 1 and rage 2 each hold for one second. */
const GOALIE_RAGE_AT = 1.22;
const GOALIE_RAGE_HOLD = 1;
let jumboPlay: ReplaySnap[] = [];
let jumboT = 0;
let jumboOn = false;

function markPuckDrop(): void {
  // The rewind floor is the post-hold faceoff frames stored below.
  // A win calls this after clearing the faceoff, so it must not move that floor.
}

/** Drop the pause-replay session. The rolling footage buffer stays. */
function clearReplaySession(): void {
  replayPlay = [];
  clearReplayRangeMarks();
  pauseHold = null;
  goalBoardHold = null;
  jumboPlay = [];
  jumboT = 0;
  jumboOn = false;
}

function clearReplayBuf(): void {
  replayN = 0;
  replayW = 0;
  replayCamPending = 0;
  clearReplaySession();
  noteReplayFootage();
}

function snapOneRef(r: Referee): ReplayRef {
  return {
    x: r.x,
    z: r.z,
    yaw: r.yaw,
    pose: r.pose,
    poseT: r.poseT,
    handY: r.handY,
    vx: r.vx,
    vz: r.vz,
    struck: r.struck,
    tumble: r.tumble,
    tumbleSpin: r.tumbleSpin,
  };
}

function snapRef(): ReplayRef {
  return snapOneRef(world.ref);
}

function snapRef2(): ReplayRef {
  return snapOneRef(world.ref2);
}

function applyOneRef(r: Referee, snap: ReplayRef): void {
  r.x = snap.x;
  r.z = snap.z;
  r.yaw = snap.yaw;
  r.pose = snap.pose;
  r.poseT = snap.poseT;
  r.handY = snap.handY;
  r.vx = snap.vx;
  r.vz = snap.vz;
  r.struck = snap.struck;
  r.tumble = snap.tumble ?? 0;
  r.tumbleSpin = snap.tumbleSpin ?? 0;
}

let replayPoseSample: ((s: Skater, index: number) => string | null) | null = null;

/** Installed by the pose inferrer. Recording stores that frame's pose name. */
export function setReplayPoseSample(
  fn: ((s: Skater, index: number) => string | null) | null,
): void {
  replayPoseSample = fn;
}

/** Pose name the mesh stamps this frame. Null when the inferrer is not installed. */
function liveBoardPose(s: Skater): string | null {
  return replayPoseSample?.(s, s.id) ?? null;
}

/** Pose recorded on this Instant Replay frame. Undefined when the clip is not playing. */
export function instantReplayPoseName(id: number): string | null | undefined {
  if (!world.replay || !replayPoseById || !replayPoseById.has(id)) return undefined;
  return replayPoseById.get(id) ?? null;
}

let replayPoseById: Map<number, string | null> | null = null;
/** Poses from a mounted formation or replay-viewer frame, keyed by skater id. */
let mountedPoseById: Map<number, string | null> | null = null;

/** Show these recorded poses instead of inferring them. Null clears the mount. */
export function setMountedFormationPoses(
  players: readonly { id: number; pose?: string | null }[] | null,
): void {
  if (!players) {
    mountedPoseById = null;
    return;
  }
  goaliePlayChargeId = -1;
  goaliePlayReleaseUntil.clear();
  const next = new Map<number, string | null>();
  for (const p of players) {
    if (p.pose === undefined) continue;
    next.set(p.id, p.pose);
  }
  mountedPoseById = next.size ? next : null;
}

/** Recorded pose for a mounted formation frame. Undefined when this id was not recorded. */
export function mountedFormationPose(id: number): string | null | undefined {
  if (!mountedPoseById || !mountedPoseById.has(id)) return undefined;
  return mountedPoseById.get(id) ?? null;
}

/**
 * Pose predicates for one goalie.
 * Iron and post sweeps cache their answers. Those caches are put back so a
 * recording does not change the next frame's pose.
 */
function readGoalieDecision(s: Skater, pose: string | null): GoalieDecisionSnap {
  const iron = [...ironPoseLatch.entries()];
  const postKey = postMemoKey;
  const post = [...postMemo.entries()];
  const barKey = barMemoKey;
  const bar = [...barMemo.entries()];
  try {
    const shotSave = goalieShotSave(s);
    const hand = shotTopCornerHand(s);
    const aims = shotAimsTopCorner(s);
    const threat = ironThreat(goalieOwnEnd(s));
    const ironPose = ironDefensePose(s);
    const butterfly = goalieButterflyPose(s);
    const compact = goalieCompactButterfly(s);
    const zone = goalieZKind(s);
    return {
      goalieShotSave: shotSave,
      goalieButterflyPose: butterfly,
      goalieCompactButterfly: compact,
      shotAimsTopCorner: aims,
      shotTopCornerHand: hand,
      ironDefensePose: ironPose,
      ironThreat: threat ? { kind: threat.kind, y: threat.y, z: threat.z } : null,
      goalieZKind: zone,
      coverPose: s.coverPose,
      pose,
    };
  } finally {
    ironPoseLatch.clear();
    for (const [id, rec] of iron) ironPoseLatch.set(id, rec);
    postMemoKey = postKey;
    postMemo.clear();
    for (const [side, hit] of post) postMemo.set(side, hit);
    barMemoKey = barKey;
    barMemo.clear();
    for (const [side, hit] of bar) barMemo.set(side, hit);
  }
}

type AiNote = {
  targetX: number;
  targetZ: number;
  effort: number;
  effortSet: boolean;
  burstRequested: boolean;
  reason: string;
  interceptT: number | null;
  interceptX: number | null;
  interceptZ: number | null;
  hasTarget: boolean;
  primary: boolean;
  maxSpeed: number;
  currentAccel: number;
};

const aiNotes = new Map<number, AiNote>();
let puckReleasedAt: number | null = null;
let lastBounceAt: number | null = null;
let replayTrajectoryInvalid = false;
const replayBounceLog: ReplayBounceEvent[] = [];

let primaryLooseLock: { id: number; passAt: number; x: number; z: number; t: number } | null = null;
let looseMissId = -1;
let looseMissPass = Number.NaN;
const loosePuckDist = new Map<number, number>();
const looseClosing = new Map<number, boolean>();
let loosePlanFrame = Number.NaN;
let loosePlan: LoosePlan | null = null;
let projCache: { t: number; x: number; z: number }[] | null = null;
let projCacheVx = 0;
let projCacheVz = 0;
let projSeenBounce: number | null = null;
let projHold = 0;

function clearLooseTrack(): void {
  primaryLooseLock = null;
  looseMissId = -1;
  looseMissPass = Number.NaN;
  loosePuckDist.clear();
  looseClosing.clear();
  loosePlanFrame = Number.NaN;
  loosePlan = null;
}

function clearReplayAiLog(): void {
  aiNotes.clear();
  puckReleasedAt = null;
  lastBounceAt = null;
  replayTrajectoryInvalid = false;
  replayBounceLog.length = 0;
  clearLooseTrack();
  projCache = null;
  projCacheVx = 0;
  projCacheVz = 0;
  projSeenBounce = null;
  projHold = 0;
  railExportDirty = false;
}

function ensureAiNote(id: number): AiNote {
  let note = aiNotes.get(id);
  if (!note) {
    note = {
      targetX: 0,
      targetZ: 0,
      effort: 0,
      effortSet: false,
      burstRequested: false,
      reason: "none",
      interceptT: null,
      interceptX: null,
      interceptZ: null,
      hasTarget: false,
      primary: false,
      maxSpeed: 0,
      currentAccel: 0,
    };
    aiNotes.set(id, note);
  }
  return note;
}

function aiHasTarget(id: number): boolean {
  return aiNotes.get(id)?.hasTarget === true;
}

/** Record a point the decision already chose. Does not steer the skater. */
function noteAiTarget(
  id: number,
  x: number,
  z: number,
  effort: number,
  burst: boolean,
  reason: string,
  interceptT: number | null,
  interceptPos: { x: number; z: number } | null,
  primary = false,
): void {
  const note = ensureAiNote(id);
  note.targetX = x;
  note.targetZ = z;
  note.effort = effort;
  note.effortSet = true;
  note.burstRequested = burst;
  note.reason = reason;
  note.interceptT = interceptT;
  note.interceptX = interceptPos ? interceptPos.x : null;
  note.interceptZ = interceptPos ? interceptPos.z : null;
  note.hasTarget = true;
  note.primary = primary;
}

/** Placeholder along a wish that was not given an ice point. */
function noteAiWish(
  s: Skater,
  wx: number,
  wz: number,
  effort: number,
  burst: boolean,
  reason: string,
): void {
  const m = Math.hypot(wx, wz);
  const x = m > 1e-4 ? s.x + (wx / m) * 4 : s.x;
  const z = m > 1e-4 ? s.z + (wz / m) * 4 : s.z;
  noteAiTarget(s.id, x, z, effort, burst, reason, null, null);
}

/** Cap and accel integrateSkater already applied. Does not change the skate. */
function noteAiMotor(
  id: number,
  burst: boolean,
  effort: number,
  maxSpeed: number,
  accel: number,
): void {
  const note = ensureAiNote(id);
  note.burstRequested = burst;
  note.maxSpeed = maxSpeed;
  note.currentAccel = accel;
  if (!note.effortSet) {
    note.effort = effort;
    note.effortSet = true;
  }
  keepPrimaryBurstRequest(id);
}

/** Debug request only. The skate burst passed into integrateSkater is left as decided. */
function keepPrimaryBurstRequest(id: number): void {
  if (
    world.puck.owner !== null ||
    world.faceoff ||
    world.stoppage ||
    world.whistle ||
    cpuDrillActive()
  )
    return;
  if (world.lastPassTo !== id) return;
  const s = world.skaters[id];
  if (!s || s.kind === "goalie") return;
  const since = looseTimeSinceRelease();
  if (since > 1 || exportCanClaim(s)) return;
  const note = ensureAiNote(id);
  note.burstRequested = true;
  if (
    since < 0.8 &&
    note.reason !== "chase_current" &&
    note.interceptT !== null &&
    interceptReachable(s, note.targetX, note.targetZ, note.interceptT)
  ) {
    note.effort = 1;
    note.effortSet = true;
  }
}

function bounceWallName(nx: number, nz: number): string {
  if (Math.abs(nx) >= Math.abs(nz)) return nx >= 0 ? "end+" : "end-";
  return nz >= 0 ? "side+" : "side-";
}

/** A board or post hit that already happened. The log is export-only. */
function noteExportBounce(wall: string, x: number, z: number): void {
  replayBounceLog.push({ time: world.time, wall, x, z });
  lastBounceAt = world.time;
  replayTrajectoryInvalid = true;
  // The shared rail sample was built before this contact. The export rebuilds
  // its own copy. Chase decisions keep the sample they already took.
  railExportDirty = true;
}

function exportLane(s: Skater): number {
  if (s.kind === "goalie") return 0;
  if (s.kind === "defense") return defenseLaneSign(s);
  return wingRoleSign(s);
}

function exportFormationSlot(s: Skater): string {
  if (s.kind === "goalie") return "goalie";
  if (s.kind === "defense")
    return defenseLaneSign(s) >= 0 ? `ld:${defenseRole(s)}` : `rd:${defenseRole(s)}`;
  return forwardRole(s);
}

function exportRole(s: Skater, reason: string, primary: boolean): string {
  if (s.kind === "goalie") return "none";
  if (primary || reason === "carry" || world.puck.owner === s.id) return "primary";
  if (s.kind === "defense") return "gap";
  const role = forwardRole(s);
  if (role === "left") return "support_left";
  if (role === "right" || role === "bumper") return "support_right";
  if (role === "center") return "center";
  return "none";
}

/** Stick, skates, or the home mate reach. A reading of tryPickup, not a second claim. */
function exportCanClaim(s: Skater): boolean {
  const puck = world.puck;
  if (puck.owner !== null || dekeCommitBlocks(s.id)) return false;
  if (s.stun > 0.04 || s.struck > 0.18 || s.dive > 0) return false;
  const bodyD = Math.hypot(s.x - puck.x, s.z - puck.z);
  if (puckSettledInSkates(s, puck)) return true;
  if (puck.y <= 0.55 && Math.abs(puck.vy) <= 1.1 && bodyD <= stickClaimRadius(s)) return true;
  const moving = Math.hypot(puck.vx, puck.vz);
  return (
    s.side === "home" &&
    s.id !== world.userId &&
    bodyD <= MATE_LOOSE_REACH &&
    puck.y < 0.4 &&
    moving < MATE_LOOSE_SLOW &&
    Math.abs(puck.vy) < 1.2 &&
    !passMeantForUser() &&
    !livePassForOther(s)
  );
}

function samplePuckRelease(): void {
  if (world.puck.owner !== null) {
    puckReleasedAt = null;
    return;
  }
  const event = Math.max(world.lastPass, world.lastShoot, world.lastHitTime);
  const fresh = event >= 0 && world.time - event <= 1 / 60 + 1e-4;
  if (puckReleasedAt === null) {
    puckReleasedAt = fresh ? event : world.time;
    return;
  }
  if (fresh && event > puckReleasedAt) puckReleasedAt = event;
}

/** Open-ice coast. `bounced` stays set on every sample after the first real deflection. */
function coastProjectedPuck(): { t: number; x: number; z: number; bounced: boolean }[] {
  const puck = world.puck;
  const pts: { t: number; x: number; z: number; bounced: boolean }[] = [];
  let x = puck.x;
  let z = puck.z;
  let vx = puck.vx;
  let vz = puck.vz;
  const drag = puckDrag();
  const step = 0.05;
  let next = 0;
  let bounced = false;
  let pending = false;
  for (let t = 0; t <= 2 + 1e-6; t += step) {
    if (t + 1e-6 >= next) {
      if (pending) bounced = true;
      pending = false;
      pts.push({ t: next, x, z, bounced });
      next += 0.1;
    }
    const damp = Math.exp(-drag * step);
    x += vx * step;
    z += vz * step;
    vx *= damp;
    vz *= damp;
    if (resolveRink(x, z, 0.09).hit) {
      const hit = nearestBoards(x, z);
      const vn = vx * hit.nx + vz * hit.nz;
      const pvx = vx;
      const pvz = vz;
      if (vn > 0.75) {
        const b = reflectBoard(vx, vz, hit.nx, hit.nz);
        vx = b.vx;
        vz = b.vz;
      } else if (vn > 0) {
        vx -= vn * hit.nx;
        vz -= vn * hit.nz;
      }
      const sp0 = Math.hypot(pvx, pvz);
      const sp1 = Math.hypot(vx, vz);
      if (sp0 > 0.5 && sp1 > 0.5 && (pvx * vx + pvz * vz) / (sp0 * sp1) < 0.85) pending = true;
      x = hit.x - hit.nx * 0.2;
      z = hit.z - hit.nz * 0.2;
    }
  }
  return pts;
}

function trimProjectedRail(rail: RailPt[]): { t: number; x: number; z: number }[] {
  const out: { t: number; x: number; z: number }[] = [];
  for (const p of rail) {
    if (p.t > 2 + 1e-6) break;
    out.push({ t: p.t, x: p.x, z: p.z });
  }
  return out;
}

function buildProjectedPuck(): { t: number; x: number; z: number }[] {
  // A contact this step wants a fresh path. Resampling the chase rail would
  // run the rim meter a second time, so the export uses a pure copy.
  if (railExportDirty) {
    railExportDirty = false;
    if (boardRide || boardBank) {
      const fresh = trimProjectedRail(simulateBoardRail());
      if (fresh.length > 0) return fresh;
    }
    return coastProjectedPuck().map(({ t, x, z }) => ({ t, x, z }));
  }
  const prevFrame = railFrame;
  const prevCache = railCache;
  const rail = boardRailSamples();
  if (prevFrame !== world.time) {
    railFrame = prevFrame;
    railCache = prevCache;
  }
  if (rail && rail.length > 0) {
    const out = trimProjectedRail(rail);
    if (out.length > 0) return out;
  }
  return coastProjectedPuck().map(({ t, x, z }) => ({ t, x, z }));
}

function puckVelocityJump(vx: number, vz: number): boolean {
  const sp0 = Math.hypot(projCacheVx, projCacheVz);
  const sp1 = Math.hypot(vx, vz);
  if (Math.abs(sp1 - sp0) > 1.25) return true;
  if (sp0 > 2 && sp1 > 2) {
    const dot = (projCacheVx * vx + projCacheVz * vz) / (sp0 * sp1);
    if (dot < 0.8) return true;
  }
  return false;
}

/**
 * Open-ice coast with the same board reflection the rail preview uses.
 * Rebuilt on a velocity jump or a new bounce, and otherwise every fourth read.
 */
function projectExportPuck(): { t: number; x: number; z: number }[] {
  const puck = world.puck;
  const jump =
    projCache === null || puckVelocityJump(puck.vx, puck.vz) || projSeenBounce !== lastBounceAt;
  if (!jump && projCache && projHold < 3) {
    projHold++;
    return projCache.map((p) => ({ ...p }));
  }
  projHold = 0;
  projCacheVx = puck.vx;
  projCacheVz = puck.vz;
  projSeenBounce = lastBounceAt;
  projCache = buildProjectedPuck();
  return projCache.map((p) => ({ ...p }));
}

function takeReplayFrameAi(): ReplayFrameAi {
  samplePuckRelease();
  const loose = world.puck.owner === null;
  const released = loose ? puckReleasedAt : null;
  const releasedNow =
    Math.abs(world.time - world.lastPass) <= 1 / 60 + 1e-4 ||
    Math.abs(world.time - world.lastShoot) <= 1 / 60 + 1e-4;
  const ai: ReplayFrameAi = {
    passReleasedAt: released,
    timeSinceRelease: released === null ? 0 : Math.max(0, world.time - released),
    intendedReceiver: loose ? world.lastPassTo : null,
    projectedPuck: projectExportPuck(),
    bounceEvents: replayBounceLog.map((e) => ({ ...e })),
    trajectoryCacheInvalidated:
      replayTrajectoryInvalid || replayBounceLog.length > 0 || releasedNow,
  };
  replayBounceLog.length = 0;
  replayTrajectoryInvalid = false;
  return ai;
}

function playerAiExport(s: Skater): {
  aiTarget: { x: number; z: number };
  aiInterceptT: number | null;
  aiInterceptPos: { x: number; z: number } | null;
  burstRequested: boolean;
  burstActive: boolean;
  effort: number;
  role: string;
  lane: number;
  claimRadius: number;
  canClaim: boolean;
  decisionReason: string;
  maxSpeed: number;
  currentAccel: number;
  formationSlot: string;
} {
  const note = aiNotes.get(s.id);
  const reason = note?.hasTarget ? note.reason : s.id === world.userId ? "user" : "none";
  const primary = note?.primary === true;
  const interceptPos =
    note && note.interceptX !== null && note.interceptZ !== null
      ? { x: note.interceptX, z: note.interceptZ }
      : null;
  return {
    aiTarget: note?.hasTarget ? { x: note.targetX, z: note.targetZ } : { x: s.x, z: s.z },
    aiInterceptT: note?.interceptT ?? null,
    aiInterceptPos: interceptPos,
    burstRequested: note?.burstRequested ?? false,
    burstActive: s.burst > 0,
    effort: note?.effort ?? 0,
    role: exportRole(s, reason, primary),
    lane: exportLane(s),
    claimRadius: stickClaimRadius(s),
    canClaim: exportCanClaim(s),
    decisionReason: reason,
    maxSpeed: note?.maxSpeed ?? skateStats(s, s.burst > 0).cap,
    currentAccel: note?.currentAccel ?? 0,
    formationSlot: exportFormationSlot(s),
  };
}

function snapBody(s: Skater, index = 0): ReplayBody {
  const pose = replayPoseSample ? replayPoseSample(s, index) : undefined;
  const crossfade = captureCrossfade(s.id);
  const hitbox = puckPlayerHitbox(s, poseUsedLabel(s, pose));
  return {
    x: s.x,
    z: s.z,
    yaw: s.yaw,
    vx: s.vx,
    vz: s.vz,
    stride: s.stride,
    lean: s.lean,
    bank: s.bank,
    coverPose: s.coverPose,
    lPad: s.lPad,
    rPad: s.rPad,
    deke: s.deke,
    poke: s.poke,
    windup: s.windup,
    stickPull: s.stickPull,
    follow: s.follow,
    dive: s.dive,
    stun: s.stun,
    struck: s.struck,
    tumble: s.tumble,
    tumbleSpin: s.tumbleSpin,
    celebrate: s.celebrate,
    smash: s.smash,
    smashKind: s.smashKind,
    smashHit: s.smashHit,
    gloveFlash: s.gloveFlash,
    backskate: s.backskate,
    hit: s.hit,
    burst: s.burst,
    trackZ: s.trackZ,
    trackVz: s.trackVz,
    pose,
    crossfade,
    hitbox,
    ...playerAiExport(s),
    ...(s.kind === "goalie" ? { goalieDecision: readGoalieDecision(s, pose ?? null) } : {}),
    side: s.side,
    kind: s.kind,
    number: s.number,
    ragePose: scoredOnGoalieRagePhase(s),
  };
}

function replayRosterKey(bodies: readonly ReplayBody[]): string | null {
  for (const b of bodies) {
    if (b.side == null || b.kind == null || b.number == null) return null;
  }
  return bodies.map((b) => `${b.side}:${b.kind}:${b.number}`).join("|");
}

/** Show the skaters this frame recorded. Later pause-screen edits stay out of the snap. */
function ensureReplayRoster(bodies: readonly ReplayBody[]): void {
  const want = replayRosterKey(bodies);
  if (want == null) return;
  const live = world.skaters.map((s) => `${s.side}:${s.kind}:${s.number}`).join("|");
  if (want === live) return;
  world.skaters = bodies.map((b, i) => makeSkater(i, b.side, b.kind, b.number, b.x, b.z));
  useGame.getState().bumpLineup();
}

function scoredOnGoalieCanRage(s: Skater): boolean {
  if (s.kind !== "goalie" || s.id === world.userId || s.smashKind > 0) return false;
  if (world.whistle !== "goal" || world.goalSide === null || world.goalSide === s.side)
    return false;
  for (const other of world.skaters) {
    if (other.side === s.side && other.kind !== "goalie" && other.smashKind > 0) return false;
  }
  return true;
}

/** 0 before the scoop ends, then 1, 2, and 3 for rage 1, rage 2, and upright. */
function scoredOnGoalieRagePhase(s: Skater): number {
  if (world.shootout) return 0;
  if (world.replay) return replayRagePose.get(s.id) ?? 0;
  if (!scoredOnGoalieCanRage(s)) return 0;
  const into = world.stoppageT - GOALIE_RAGE_AT;
  if (into < 0) return 0;
  if (into < GOALIE_RAGE_HOLD) return 1;
  if (into < GOALIE_RAGE_HOLD * 2) return 2;
  return 3;
}

/**
 * After the scoop: goalieRage1 for 1s, goalieRage2 for 1s, then goalieUpright.
 * A teammate breaking a stick holds it off. Replay reads the phase stored on that frame.
 */
export function scoredOnGoalieRagePose(
  s: Skater,
): "goalieRage1" | "goalieRage2" | "goalieUpright" | null {
  const phase = scoredOnGoalieRagePhase(s);
  if (phase === 1) return "goalieRage1";
  if (phase === 2) return "goalieRage2";
  if (phase === 3) return "goalieUpright";
  return null;
}

function snapTargets(): ReplayTargets {
  return {
    drillGone: world.drillGone.slice(),
    scrimmageHomeGone: world.scrimmageHomeGone.slice(),
    scrimmageAwayGone: world.scrimmageAwayGone.slice(),
    drillCards: world.drillCards.map((c) => ({ ...c })),
  };
}

function applyReplayTargets(snap: ReplaySnap): void {
  const t = snap.targets;
  if (!t) return;
  world.drillGone = t.drillGone.slice();
  world.scrimmageHomeGone = t.scrimmageHomeGone.slice();
  world.scrimmageAwayGone = t.scrimmageAwayGone.slice();
  world.drillCards = t.drillCards.map((c) => ({ ...c }));
}

/** Keep the post-goal boards. Later snaps rewind them for the replay only. */
function holdGoalBoards(): void {
  if (goalBoardHold) return;
  goalBoardHold = {
    drillGone: world.drillGone.slice(),
    scrimmageHomeGone: world.scrimmageHomeGone.slice(),
    scrimmageAwayGone: world.scrimmageAwayGone.slice(),
  };
}

function restoreGoalBoards(): void {
  const hold = goalBoardHold;
  goalBoardHold = null;
  if (!hold) return;
  world.drillGone = hold.drillGone.slice();
  world.scrimmageHomeGone = hold.scrimmageHomeGone.slice();
  world.scrimmageAwayGone = hold.scrimmageAwayGone.slice();
}

/** Read after the goal is on the live board, so the replay cannot take it off. */
function holdGoalReplayHud(): void {
  const ui = useGame.getState();
  goalReplayHud = {
    homeScore: ui.homeScore,
    awayScore: ui.awayScore,
    period: ui.period,
    periodClock: ui.periodClock,
  };
}

function clearGoalReplayHud(): void {
  goalReplayHud = null;
}

function snapHud(): ReplayHud {
  const ui = useGame.getState();
  const shots = ui.teamShots;
  return {
    homeScore: ui.homeScore,
    awayScore: ui.awayScore,
    period: ui.period,
    periodClock: ui.periodClock,
    homeOnGoal: shots.home.onGoal,
    awayOnGoal: shots.away.onGoal,
    homeAttempts: shots.home.attempts,
    awayAttempts: shots.away.attempts,
  };
}

let replayBoard: ReplayHud | null = null;
const replayBoardListeners = new Set<() => void>();

function sameReplayBoard(a: ReplayHud, b: ReplayHud): boolean {
  return (
    a.homeScore === b.homeScore &&
    a.awayScore === b.awayScore &&
    a.period === b.period &&
    a.periodClock === b.periodClock &&
    a.homeOnGoal === b.homeOnGoal &&
    a.awayOnGoal === b.awayOnGoal &&
    a.homeAttempts === b.homeAttempts &&
    a.awayAttempts === b.awayAttempts
  );
}

function publishReplayBoard(next: ReplayHud | null): void {
  if (replayBoard === next) return;
  if (replayBoard && next && sameReplayBoard(replayBoard, next)) return;
  replayBoard = next;
  for (const fn of replayBoardListeners) fn();
}

function noteReplayBoard(snap: ReplaySnap): void {
  if (!world.replay) return;
  const hud = snap.hud ?? null;
  // Pause replay still follows the frame. A goal replay keeps the whistle's score and clock.
  const held = world.replayKind === "goal" ? goalReplayHud : null;
  if (!held) {
    publishReplayBoard(hud);
    return;
  }
  const shots = useGame.getState().teamShots;
  publishReplayBoard({
    homeScore: held.homeScore,
    awayScore: held.awayScore,
    period: held.period,
    periodClock: held.periodClock,
    homeOnGoal: hud?.homeOnGoal ?? shots.home.onGoal,
    awayOnGoal: hud?.awayOnGoal ?? shots.away.onGoal,
    homeAttempts: hud?.homeAttempts ?? shots.home.attempts,
    awayAttempts: hud?.awayAttempts ?? shots.away.attempts,
  });
}

function clearReplayBoard(): void {
  publishReplayBoard(null);
}

/** Score, clock, and shots for the replay frame on screen. Null in live play.
 *  A goal replay keeps the post-goal score and the clock from the whistle. */
export function replayBoardNow(): ReplayHud | null {
  return replayBoard;
}

export function subscribeReplayBoard(listener: () => void): () => void {
  replayBoardListeners.add(listener);
  return () => {
    replayBoardListeners.delete(listener);
  };
}

/** Actions readActions returned for this step. A second read would clear edges. */
let stepActions: Actions | null = null;

function snapCamBasis(): ReplayCamBasis {
  return {
    camFx: world.camFx,
    camFz: world.camFz,
    camRx: world.camRx,
    camRz: world.camRz,
  };
}

function recordReplay(force = false): void {
  if (world.replay) {
    dropFrameCollisions();
    return;
  }
  // keepInBowl pulls a parked bench back inside the boards. Park again so the snap stays off the ice.
  if (world.shootout) parkShootoutBench();
  // Hold and non-goal stoppages stay out so a long whistle does not fill REPLAY_CAP.
  // Every faceoff keeps lower, fake, drop, and the live beat before the win.
  if (!force && world.faceoff && world.faceoffPhase === "hold") {
    dropFrameCollisions();
    return;
  }
  if (!force && world.stoppage && world.whistle !== "goal" && !offsideTailLive()) {
    dropFrameCollisions();
    return;
  }
  settleSkaterBoards();
  // Start discrete crossfades before the snap so the first frame of a new pose
  // records the blend. Otherwise replay hard-cuts to the target for one frame
  // then blends back (the shot-windup and celebrate double-clutch).
  if (replayPoseSample) {
    for (let i = 0; i < world.skaters.length; i++) {
      const sk = world.skaters[i]!;
      syncPoseCrossfade(sk.id, replayPoseSample(sk, i));
    }
  }
  const ceremony = world.faceoff && world.faceoffPhase !== "hold";
  const collisions = takeFrameCollisions();
  const mesh = replayMeshContact();
  replayBuf[replayW] = {
    puck: {
      x: world.puck.x,
      z: world.puck.z,
      y: world.puck.y,
      vx: world.puck.vx,
      vz: world.puck.vz,
      vy: world.puck.vy,
      owner: world.puck.owner,
      lastBounceAt,
      ...(mesh ? { mesh } : {}),
    },
    ghosts: world.drillGhosts.map((g) => ({
      x: g.x,
      z: g.z,
      y: g.y,
      vx: g.vx,
      vz: g.vz,
      vy: g.vy,
      age: g.age,
      strike: g.strike,
    })),
    userId: world.userId,
    bodies: world.skaters.map((s, i) => snapBody(s, i)),
    ref: snapRef(),
    ref2: snapRef2(),
    ref3: snapOneRef(world.ref3),
    ref4: snapOneRef(world.ref4),
    rage: snapRage(),
    shot: {
      lastShoot: world.lastShoot,
      lastShooter: world.lastShooter,
      lastShotKind: world.lastShotKind,
      lastShotSlap: world.lastShotSlap,
      lastShotBackhand: world.lastShotBackhand,
    },
    ceremony,
    targets: snapTargets(),
    hud: snapHud(),
    settings: captureReplaySettings(),
    oneTimer: {
      armed: world.oneTimerArmed,
      until: world.oneTimerUntil,
      lastPassTo: world.lastPassTo,
    },
    ...(collisions.length ? { collisions } : {}),
    ai: takeReplayFrameAi(),
    ...(stepActions ? { actions: { ...stepActions } } : {}),
    camBasis: snapCamBasis(),
    seed: simSeedNow(),
    simTime: world.time,
  };
  replayW = (replayW + 1) % REPLAY_CAP;
  if (replayN < REPLAY_CAP) {
    replayN++;
    if (replayN === 12) noteReplayFootage();
  }
  replayCamPending = Math.min(REPLAY_CAP, replayCamPending + 1);
  pushInstantTail(replayBuf[(replayW + REPLAY_CAP - 1) % REPLAY_CAP]!);
}

/** Snaps stored since the last camera publish. The rig stamps them after it has placed the view. */
let replayCamPending = 0;

function cloneReplayCam(cam: ReplayCamSample): ReplayCamSample {
  const follow = cam.follow;
  return {
    camMode: cam.camMode,
    orbit: { theta: cam.orbit.theta, phi: cam.orbit.phi, radius: cam.orbit.radius },
    orbitCenter: { x: cam.orbitCenter.x, y: cam.orbitCenter.y, z: cam.orbitCenter.z },
    pose: {
      eye: { x: cam.pose.eye.x, y: cam.pose.eye.y, z: cam.pose.eye.z },
      look: { x: cam.pose.look.x, y: cam.pose.look.y, z: cam.pose.look.z },
      up: { x: cam.pose.up.x, y: cam.pose.up.y, z: cam.pose.up.z },
      fov: cam.pose.fov,
    },
    homeAttack: cam.homeAttack,
    attackUp: cam.attackUp,
    follow:
      follow.kind === "skater"
        ? { kind: "skater", index: follow.index }
        : follow.kind === "point"
          ? { kind: "point", x: follow.x, y: follow.y, z: follow.z }
          : { kind: "puck" },
    chaseVelocity: { x: cam.chaseVelocity.x, z: cam.chaseVelocity.z },
  };
}

/**
 * Copy the live camera reading onto every snap taken since the previous publish.
 * Does not move the camera. A render with no new snaps leaves the buffer alone.
 */
export function noteLiveCam(sample: ReplayCamSample): void {
  const n = Math.min(replayN, replayCamPending);
  for (let k = n; k > 0; k--) {
    const snap = replayBuf[(replayW - k + REPLAY_CAP) % REPLAY_CAP];
    if (snap) snap.cam = cloneReplayCam(sample);
  }
  replayCamPending = 0;
}

/**
 * The goal whistle is stored before the score increments, so that frame still
 * has the old total. In-game replay should change the score on that frame.
 * Instant replay keeps its own board and does not read this stamp.
 */
function stampReplayGoalScore(): void {
  if (world.replay || replayN <= 0) return;
  const snap = replayBuf[(replayW + REPLAY_CAP - 1) % REPLAY_CAP];
  const hud = snap?.hud;
  if (!hud) return;
  const ui = useGame.getState();
  hud.homeScore = ui.homeScore;
  hud.awayScore = ui.awayScore;
}

function applyReplaySnap(snap: ReplaySnap): void {
  const p = world.puck;
  p.x = snap.puck.x;
  p.z = snap.puck.z;
  p.y = snap.puck.y;
  p.vx = snap.puck.vx;
  p.vz = snap.puck.vz;
  p.vy = snap.puck.vy;
  p.owner = snap.puck.owner;
  restoreReplayMesh(snap.puck.mesh ?? null, snap.simTime);
  world.drillGhosts = (snap.ghosts ?? []).map((g) => ({
    x: g.x,
    z: g.z,
    y: g.y,
    vx: g.vx,
    vz: g.vz,
    vy: g.vy,
    owner: null,
    age: g.age,
    strike: g.strike,
  }));
  world.userId = snap.userId;
  replayRagePose.clear();
  ensureReplayRoster(snap.bodies);
  const n = Math.min(snap.bodies.length, world.skaters.length);
  for (let i = 0; i < n; i++) {
    const s = world.skaters[i]!;
    const b = snap.bodies[i]!;
    if (b.ragePose) replayRagePose.set(s.id, b.ragePose);
    s.x = b.x;
    s.z = b.z;
    s.yaw = b.yaw;
    s.vx = b.vx;
    s.vz = b.vz;
    s.stride = b.stride;
    s.lean = b.lean;
    s.bank = b.bank;
    s.coverPose = b.coverPose;
    s.lPad = b.lPad;
    s.rPad = b.rPad;
    s.deke = b.deke;
    s.poke = b.poke;
    s.windup = b.windup;
    s.stickPull = b.stickPull ?? 0;
    s.follow = b.follow;
    s.dive = b.dive;
    s.stun = b.stun;
    s.struck = b.struck;
    s.tumble = b.tumble;
    s.tumbleSpin = b.tumbleSpin ?? 0;
    s.celebrate = b.celebrate;
    s.smash = b.smash ?? 0;
    s.smashKind = b.smashKind ?? 0;
    s.smashHit = b.smashHit ?? 0;
    s.gloveFlash = b.gloveFlash;
    s.backskate = b.backskate ?? false;
    if (world.replayKind === "goal") {
      if (b.hit !== undefined) s.hit = b.hit;
      if (b.burst !== undefined) s.burst = b.burst;
      if (b.trackZ !== undefined) s.trackZ = b.trackZ;
      if (b.trackVz !== undefined) s.trackVz = b.trackVz;
    }
  }
  if (snap.shot) {
    world.lastShoot = snap.shot.lastShoot;
    world.lastShooter = snap.shot.lastShooter;
    world.lastShotKind = snap.shot.lastShotKind;
    world.lastShotSlap = snap.shot.lastShotSlap;
    world.lastShotBackhand = snap.shot.lastShotBackhand;
  }
  if (world.replay) {
    const poses = new Map<number, string | null>();
    const posed = Math.min(snap.bodies.length, world.skaters.length);
    for (let i = 0; i < posed; i++) {
      const b = snap.bodies[i]!;
      if (b.pose === undefined) continue;
      poses.set(world.skaters[i]!.id, b.pose);
    }
    replayPoseById = poses.size ? poses : null;
    prepareCrossfadeRestore();
  }
  const crossN = Math.min(snap.bodies.length, world.skaters.length);
  for (let i = 0; i < crossN; i++) {
    const body = snap.bodies[i]!;
    if (body.crossfade === undefined) continue;
    restoreCrossfade(world.skaters[i]!.id, body.crossfade, snap.simTime);
  }
  applyRage(snap.rage);
  applyReplayTargets(snap);
  if (snap.ref) applyOneRef(world.ref, snap.ref);
  if (snap.ref2) applyOneRef(world.ref2, snap.ref2);
  if (snap.ref3) applyOneRef(world.ref3, snap.ref3);
  if (snap.ref4) applyOneRef(world.ref4, snap.ref4);
  noteReplayBoard(snap);
  // Live parking uses the current attempt. A replay frame can be an earlier shooter.
  if (world.shootout && world.replay) replaySnapShooterId = shooterIdFromSnap(snap);
  else replaySnapShooterId = -1;
  if (world.shootout && !world.replay) parkShootoutBench();
}

function dumpReplayBuf(): ReplaySnap[] {
  const raw: ReplaySnap[] = [];
  const start = replayN < REPLAY_CAP ? 0 : replayW;
  for (let i = 0; i < replayN; i++) {
    const snap = replayBuf[(start + i) % REPLAY_CAP];
    if (snap) raw.push(snap);
  }
  return raw;
}

function trimReplayDead(raw: ReplaySnap[]): ReplaySnap[] {
  if (raw.length < 24) return raw;
  let start = 0;
  for (let i = 0; i < raw.length - 16; i++) {
    const s = raw[i]!;
    const puckSpd = Math.hypot(s.puck.vx, s.puck.vz, s.puck.vy);
    let busy = puckSpd > 1.5;
    if (!busy) {
      for (const b of s.bodies) {
        if (Math.hypot(b.vx, b.vz) > 2.2) {
          busy = true;
          break;
        }
      }
    }
    if (busy) {
      start = Math.max(0, i - 12);
      break;
    }
  }
  // A lowering ref is still. Keep every faceoff ceremony that is still in the buffer.
  let ceremonyAt = -1;
  for (let i = 0; i < raw.length; i++) {
    if (raw[i]?.ceremony) {
      ceremonyAt = i;
      break;
    }
  }
  if (ceremonyAt >= 0 && ceremonyAt < start) start = ceremonyAt;
  if (start <= 0) return raw;
  return raw.slice(start);
}

function clearReplayCamControl(): void {
  replayLock = { kind: "free" };
  replayScrub = null;
  replayYHeld = false;
  replayYMoved = false;
  replayMarkMoved = false;
  replayPanning = false;
  replayTrackPuck = true;
  replayShuttle = 0;
  dropReplayEdit();
  refreshTransportSnap();
}

function publishReplayEdit(): void {
  for (const fn of replayEditListeners) fn();
}

function dropReplayEdit(): void {
  const was = replayFrameLock || replayEdit !== null;
  replayFrameLock = false;
  replayEdit = null;
  replayEditBase = null;
  replayEditId = null;
  replayEditPuck = false;
  replayEditIndex = -1;
  goaliePosePin = null;
  noteGoaliePoseLock();
  replayUndo = [];
  replayRedo = [];
  replayGesture = null;
  if (was) publishReplayEdit();
}

function cloneGoalieDecision(d: GoalieDecisionSnap): GoalieDecisionSnap {
  return { ...d, ironThreat: d.ironThreat ? { ...d.ironThreat } : null };
}

function cloneReplaySnap(snap: ReplaySnap): ReplaySnap {
  return {
    puck: { ...snap.puck },
    userId: snap.userId,
    bodies: snap.bodies.map((b) => ({
      ...b,
      ...(b.hitbox ? { hitbox: { ...b.hitbox } } : {}),
      ...(b.crossfade
        ? { crossfade: { from: b.crossfade.from, to: b.crossfade.to, start: b.crossfade.start } }
        : {}),
      ...(b.goalieDecision ? { goalieDecision: cloneGoalieDecision(b.goalieDecision) } : {}),
      ...(b.aiTarget ? { aiTarget: { ...b.aiTarget } } : {}),
      ...(b.aiInterceptPos ? { aiInterceptPos: { ...b.aiInterceptPos } } : {}),
    })),
    ...(snap.collisions ? { collisions: snap.collisions.map((c) => ({ ...c })) } : {}),
    ref: { ...snap.ref },
    ref2: { ...snap.ref2 },
    ref3: snap.ref3 ? { ...snap.ref3 } : undefined,
    ref4: snap.ref4 ? { ...snap.ref4 } : undefined,
    rage: snap.rage.map((rec) => ({
      id: rec.id,
      kind: rec.kind,
      blade: { ...rec.blade },
      shaft: { ...rec.shaft },
      end: rec.end,
    })),
    ceremony: snap.ceremony,
    hud: snap.hud ? { ...snap.hud } : undefined,
    settings: snap.settings,
    oneTimer: snap.oneTimer ? { ...snap.oneTimer } : undefined,
    ai: snap.ai
      ? {
          ...snap.ai,
          projectedPuck: snap.ai.projectedPuck.map((p) => ({ ...p })),
          bounceEvents: snap.ai.bounceEvents.map((e) => ({ ...e })),
        }
      : undefined,
    targets: snap.targets
      ? {
          drillGone: snap.targets.drillGone.slice(),
          scrimmageHomeGone: snap.targets.scrimmageHomeGone.slice(),
          scrimmageAwayGone: snap.targets.scrimmageAwayGone.slice(),
          drillCards: snap.targets.drillCards.map((c) => ({ ...c })),
        }
      : undefined,
    ...(snap.cam ? { cam: cloneReplayCam(snap.cam) } : {}),
    ...(snap.actions ? { actions: { ...snap.actions } } : {}),
    camBasis: { ...snap.camBasis },
    seed: snap.seed,
    simTime: snap.simTime,
  };
}

function replaySpan(): number {
  return replayPlay.length > 1 ? (replayPlay.length - 1) / 60 : 0;
}

export function replayFootagePct(): number {
  return replayPct;
}

/** Frame index the pause-replay scrubber is showing. 0 is the first stored frame. */
export function replayFrameNow(): number {
  return replayShownFrame;
}

function replayPlayIndex(): number {
  if (!replayPlay.length) return 0;
  return Math.min(replayPlay.length - 1, Math.max(0, Math.floor(world.replayT * 60)));
}

/** Jump the pause replay to a fraction of the footage. 0 is the first frame, 1 is the last. */
export function seekReplay(fraction: number): void {
  if (!world.replay || world.replayKind !== "pause" || replayFrameLock || !replayPlay.length)
    return;
  const u = Math.max(0, Math.min(1, fraction));
  const maxT = replaySpan();
  world.replayT = maxT * u;
  world.replayPlaying = false;
  const i = Math.min(replayPlay.length - 1, Math.max(0, Math.floor(world.replayT * 60)));
  applyReplaySnap(replayPlay[i]!);
  catchReplayMarkLock();
  applyReplayLock();
  publishReplayPct();
}

export function replayLockKind(): "free" | "puck" | "skater" {
  return replayLock.kind;
}

export function replayFrameLocked(): boolean {
  return replayFrameLock;
}

/** Skater index chosen for arrow-key edits, or null when the ice X takes the arrows. */
export function replayEditSkater(): number | null {
  return replayEditId;
}

/** Finished runs, plus a held gesture that starts a new run. */
export function replayUndoDepth(): number {
  if (!replayGesture) return replayUndo.length;
  const prev = replayUndo[replayUndo.length - 1];
  if (prev && sameReplayTarget(prev, replayGesture)) return replayUndo.length;
  return replayUndo.length + 1;
}

export function replayRedoDepth(): number {
  return replayRedo.length;
}

export function subscribeReplayEdit(listener: () => void): () => void {
  replayEditListeners.add(listener);
  return () => {
    replayEditListeners.delete(listener);
  };
}

export type ReplayFormationSide = {
  puck: {
    x: number;
    z: number;
    y: number;
    owner: number | null;
    /** Puck speed. A zero component is omitted. */
    vx?: number;
    vy?: number;
    vz?: number;
    /** Last board or post hit. Null until one lands. Older files omit it. */
    lastBounceAt?: number | null;
    /** Inside-mesh contact. Older files omit it. */
    mesh?: MeshContactSnap;
  };
  players: {
    index: number;
    id: number;
    x: number;
    z: number;
    yaw: number;
    /** Skater speed. A zero component is omitted. */
    vx?: number;
    vz?: number;
    side: "home" | "away";
    kind: SkaterKind;
    number: number;
    /** Named pose sampled while this frame was live. Null is no override. */
    pose?: string | null;
    /** Discrete blend sampled with the pose. Null when settled. Absent on older downloads. */
    crossfade?: PoseCrossfade | null;
    /** Stride phase in radians. Absent on snaps recorded before this field. */
    stride?: number;
    /** Goalie pose predicates. Absent on skaters and on older downloads. */
    goalieDecision?: GoalieDecisionSnap;
    /** Collision volume that was active for this player on this frame. */
    hitbox: ReplayHitbox;
    /** Point the decision system assigned. Older downloads omit it. */
    aiTarget?: { x: number; z: number };
    aiInterceptT?: number | null;
    aiInterceptPos?: { x: number; z: number } | null;
    burstRequested?: boolean;
    burstActive?: boolean;
    effort?: number;
    role?: string;
    lane?: number;
    claimRadius?: number;
    canClaim?: boolean;
    decisionReason?: string;
    maxSpeed?: number;
    currentAccel?: number;
    formationSlot?: string;
  }[];
};

export type ReplayFormationExport = {
  frame: number;
  time: number;
  /** Skater under user control when this frame was recorded. */
  userId: number;
  original: ReplayFormationSide;
  adjusted: ReplayFormationSide;
  /** Present on the first frame of a download. Recorded with that frame, not at download time. */
  settings?: ReplaySettingsSnapshot;
  /** Latch at record time. Omitted when this snap has no oneTimer reading. */
  oneTimerArmed?: boolean;
  oneTimerUntil?: number;
  lastPassTo?: number | null;
  /**
   * Puck–player contacts resolved on this frame.
   * One object when a single contact landed, an array when several did.
   */
  collision?: ReplayCollision | ReplayCollision[];
  /** Decision and puck-path readings from the original snap. Older files omit it. */
  ai?: ReplayFrameAi;
  /** Camera that was on screen. Older files omit it. */
  cam?: ReplayCamSample;
  /** Resolved controls for this frame. Older files omit it. Playback does not apply it. */
  actions?: Actions;
  /** Camera basis that interpreted the stick. Older files omit it. */
  camBasis?: ReplayCamBasis;
  /** Session seed. Present on the first frame of a download. Older files omit it. */
  seed?: number;
  /** world.time when the frame was recorded. Older files omit it. */
  simTime?: number;
  /** Drill ghosts still in flight. Absent on older downloads. */
  ghosts?: { x: number; z: number; y: number; vx: number; vz: number; vy: number; age: number; strike: boolean }[];
  /** Target board at this frame. Absent on older downloads. */
  targets?: { drillGone: boolean[]; drillCards: { x: number; y: number; z: number; vx: number; vy: number; vz: number; age: number }[] };
};

function recordedRoster(
  b: ReplayBody,
  index: number,
): { side: "home" | "away"; kind: SkaterKind; number: number } {
  const live = world.skaters[index];
  const side =
    b.side === "home" || b.side === "away" ? b.side : live?.side === "away" ? "away" : "home";
  const kind =
    b.kind === "winger" || b.kind === "defense" || b.kind === "goalie"
      ? b.kind
      : (live?.kind ?? "winger");
  const number =
    typeof b.number === "number" && Number.isFinite(b.number)
      ? b.number
      : (live?.number ?? index + 1);
  return { side, kind, number };
}

/** A zero or non-finite component is left off the download. */
function replayVelocity(n: number): number | undefined {
  return Number.isFinite(n) && n !== 0 ? n : undefined;
}

function formationSide(snap: ReplaySnap): ReplayFormationSide {
  const vx = replayVelocity(snap.puck.vx);
  const vy = replayVelocity(snap.puck.vy);
  const vz = replayVelocity(snap.puck.vz);
  return {
    puck: {
      x: snap.puck.x,
      z: snap.puck.z,
      y: snap.puck.y,
      owner: snap.puck.owner,
      ...(vx !== undefined ? { vx } : {}),
      ...(vy !== undefined ? { vy } : {}),
      ...(vz !== undefined ? { vz } : {}),
      ...(snap.puck.lastBounceAt !== undefined ? { lastBounceAt: snap.puck.lastBounceAt } : {}),
      ...(snap.puck.mesh ? { mesh: cloneMeshContact(snap.puck.mesh) } : {}),
    },
    players: snap.bodies.map((b, index) => {
      const roster = recordedRoster(b, index);
      const pvx = replayVelocity(b.vx);
      const pvz = replayVelocity(b.vz);
      return {
        index,
        id: world.skaters[index]?.id ?? index,
        x: b.x,
        z: b.z,
        yaw: b.yaw,
        ...(pvx !== undefined ? { vx: pvx } : {}),
        ...(pvz !== undefined ? { vz: pvz } : {}),
        side: roster.side,
        kind: roster.kind,
        number: roster.number,
        ...(b.pose !== undefined ? { pose: b.pose } : {}),
        ...(b.crossfade !== undefined
          ? {
              crossfade: b.crossfade
                ? { from: b.crossfade.from, to: b.crossfade.to, start: b.crossfade.start }
                : null,
            }
          : {}),
        ...(Number.isFinite(b.stride) ? { stride: b.stride } : {}),
        ...(b.goalieDecision ? { goalieDecision: cloneGoalieDecision(b.goalieDecision) } : {}),
        hitbox: { ...b.hitbox },
        ...(b.aiTarget ? { aiTarget: { ...b.aiTarget } } : {}),
        ...(b.aiInterceptT !== undefined ? { aiInterceptT: b.aiInterceptT } : {}),
        ...(b.aiInterceptPos
          ? { aiInterceptPos: { ...b.aiInterceptPos } }
          : b.aiInterceptT !== undefined
            ? { aiInterceptPos: null }
            : {}),
        ...(b.burstRequested !== undefined ? { burstRequested: b.burstRequested } : {}),
        ...(b.burstActive !== undefined ? { burstActive: b.burstActive } : {}),
        ...(b.effort !== undefined ? { effort: b.effort } : {}),
        ...(b.role !== undefined ? { role: b.role } : {}),
        ...(b.lane !== undefined ? { lane: b.lane } : {}),
        ...(b.claimRadius !== undefined ? { claimRadius: b.claimRadius } : {}),
        ...(b.canClaim !== undefined ? { canClaim: b.canClaim } : {}),
        ...(b.decisionReason !== undefined ? { decisionReason: b.decisionReason } : {}),
        ...(b.maxSpeed !== undefined ? { maxSpeed: b.maxSpeed } : {}),
        ...(b.currentAccel !== undefined ? { currentAccel: b.currentAccel } : {}),
        ...(b.formationSlot !== undefined ? { formationSlot: b.formationSlot } : {}),
      };
    }),
  };
}

function lineupSnap(l: Lineup): Lineup {
  return { g: l.g, d: l.d, o: l.o };
}

function replayKit(id: number): ReplayKitSnapshot {
  const kit = kitById(id);
  return {
    id: kit.id,
    helmet: kit.helmet,
    jersey: kit.jersey,
    yoke: kit.yoke,
    sleeves: kit.sleeves,
    pants: kit.pants,
    stripe: kit.pantStripe ?? kit.stripe,
    socks: kit.socks,
    sockBand: kit.sockBand ?? kit.stripe,
    sockBandLow: kit.sockBandLow ?? kit.stripe,
    gloves: kit.gloves,
    number: kit.number,
    numberOutline: kit.numberOutline,
  };
}

function skillMuls(kind: "user" | "cpu"): ReplaySettingsSnapshot["multipliers"]["user"] {
  const ui = useGame.getState();
  const mul = kind === "user" ? userMul : cpuMul;
  if (kind === "user") {
    return {
      offense: ui.userOffense,
      defense: ui.userDefense,
      goalie: ui.userGoalie,
      offenseMul: mul("off"),
      defenseMul: mul("def"),
      goalieMul: mul("g"),
    };
  }
  return {
    offense: ui.cpuOffense,
    defense: ui.cpuDefense,
    goalie: ui.cpuGoalie,
    offenseMul: mul("off"),
    defenseMul: mul("def"),
    goalieMul: mul("g"),
  };
}

/** Rules at this sim frame. A later slider change does not rewrite frames already stored. */
function captureReplaySettings(): ReplaySettingsSnapshot {
  const ui = useGame.getState();
  return {
    clamps: {
      capLengthClearVy: ui.capLengthClearVy,
      holdLobInFront: ui.holdLobInFront,
      sauceBoardClamp: ui.sauceBoardClamp,
    },
    showRefs: ui.showRefs,
    friction: puckDrag(),
    iceDrag: ICE_DRAG,
    pass: {
      hold: PASS_FULL_HOLD,
      mphPerMps: MPH,
      skater: { tapMph: PASS_TAP_MPH, fullMph: PASS_FULL_MPH },
      goalie: { tapMph: GOALIE_PASS_LO_MPH, fullMph: GOALIE_PASS_HI_MPH },
    },
    shot: {
      hold: SHOT_FULL_HOLD,
      skater: { tapMph: SKATER_SHOT_LO_MPH, fullMph: SKATER_SHOT_HI_MPH },
      goalie: { tapMph: GOALIE_SHOT_LO_MPH, fullMph: GOALIE_SHOT_HI_MPH },
      backhand: { loMph: BACKHAND_LO_MPH, hiMph: BACKHAND_HI_MPH },
      speedAdd: { perMps: SHOT_SPEED_ADD_PER_MPS, capMph: SHOT_SPEED_ADD_CAP_MPH },
    },
    sauce: {
      fullHold: SAUCE_FULL_HOLD,
      clearChargeAt: CLEAR_CHARGE_AT,
      lowY: SAUCE_LOW_Y,
      crowdAt: SAUCE_CROWD_AT,
      crowdP: SAUCE_CROWD_P,
      fallS: SAUCE_FALL_S,
      moderateAt: SAUCE_MODERATE_AT,
      plateauPassAt: PLATEAU_PASS_AT,
      plateauFullS: PLATEAU_FULL_S,
      grav: SAUCE_GRAV,
      boardClampBelowWall: SAUCE_BOARD_CLAMP_BELOW,
      landKeepLoss: SAUCE_LAND_KEEP_LOSS,
    },
    cover: {
      hold: COVER_HOLD,
      goalieReleaseExtra: GOALIE_RELEASE_EXTRA,
      goalieHold: GOALIE_HOLD,
    },
    checkedPass: {
      before: PASS_CHECK_BEFORE,
      start: PASS_CHECK_START,
      scale: PASS_CHECK_CUT,
    },
    mode: ui.clockMode,
    lineup: {
      home: lineupSnap(ui.liveHome),
      away: lineupSnap(ui.liveAway),
    },
    multipliers: {
      user: skillMuls("user"),
      cpu: skillMuls("cpu"),
    },
    instantReplay: ui.instantReplay,
    kits: {
      home: replayKit(ui.homeKit),
      away: replayKit(ui.awayKit),
    },
  };
}

function exportedCollision(
  list: readonly ReplayCollision[] | undefined,
): ReplayCollision | ReplayCollision[] | undefined {
  if (!list || list.length === 0) return undefined;
  if (list.length === 1) return { ...list[0] };
  return list.map((c) => ({ ...c }));
}

function replayExport(
  frame: number,
  time: number,
  original: ReplaySnap,
  adjusted: ReplaySnap,
  settings?: ReplaySettingsSnapshot,
  seed?: number,
): ReplayFormationExport {
  const ot = original.oneTimer;
  const collision = exportedCollision(original.collisions);
  return {
    frame,
    time,
    userId: original.userId,
    original: formationSide(original),
    adjusted: formationSide(adjusted),
    ...(settings ? { settings } : {}),
    ...(ot
      ? {
          oneTimerArmed: ot.armed,
          oneTimerUntil: ot.until,
          lastPassTo: ot.lastPassTo,
        }
      : {}),
    ...(collision ? { collision } : {}),
    ...(original.ai
      ? {
          ai: {
            ...original.ai,
            projectedPuck: original.ai.projectedPuck.map((p) => ({ ...p })),
            bounceEvents: original.ai.bounceEvents.map((e) => ({ ...e })),
          },
        }
      : {}),
    ...(original.cam ? { cam: cloneReplayCam(original.cam) } : {}),
    ...(original.actions ? { actions: { ...original.actions } } : {}),
    ...(original.camBasis ? { camBasis: { ...original.camBasis } } : {}),
    ...(seed !== undefined ? { seed } : {}),
    ...(original.simTime !== undefined ? { simTime: original.simTime } : {}),
    ...(original.ghosts && original.ghosts.length
      ? {
          ghosts: original.ghosts.map((g) => ({
            x: g.x,
            z: g.z,
            y: g.y,
            vx: g.vx,
            vz: g.vz,
            vy: g.vy,
            age: g.age,
            strike: g.strike,
          })),
        }
      : {}),
    ...(original.targets
      ? {
          targets: {
            drillGone: original.targets.drillGone.slice(),
            drillCards: original.targets.drillCards.map((c) => ({ ...c })),
          },
        }
      : {}),
  };
}

/** Locked-frame positions. Null until the frame is locked. */
export function exportReplayFrame(): ReplayFormationExport | null {
  if (!replayFrameLock || !replayEdit || !replayEditBase) return null;
  return replayExport(
    replayEditIndex,
    world.replayT,
    replayEditBase,
    replayEdit,
    replayEditBase.settings,
    replayEditBase.seed,
  );
}

function clearReplayRangeMarks(): void {
  if (!replayRangeMarks.length) return;
  replayRangeMarks = [];
  replayRangePcts = [];
  publishReplayEdit();
}

function syncReplayRangePcts(): void {
  const denom = replayPlay.length - 1;
  replayRangePcts =
    denom > 0 ? replayRangeMarks.map((m) => m.frame / denom) : replayRangeMarks.map(() => 0);
}

/** Mark positions along the scrubber, in the order they were dropped. */
export function replayRangeMarkPcts(): readonly number[] {
  return replayRangePcts;
}

/**
 * Drop a mark on the frame the scrubber is showing.
 * The first two presses add marks. A later press replaces the nearer mark,
 * or the one placed earlier when both are the same distance away.
 */
export function markReplayRange(): void {
  if (!world.replay || world.replayKind !== "pause" || !replayPlay.length) return;
  const frame = Math.min(replayPlay.length - 1, Math.max(0, Math.floor(world.replayT * 60)));
  const born = ++replayRangeBorn;
  if (replayRangeMarks.length < 2) {
    replayRangeMarks.push({ frame, born });
  } else {
    const a = replayRangeMarks[0]!;
    const b = replayRangeMarks[1]!;
    const da = Math.abs(a.frame - frame);
    const db = Math.abs(b.frame - frame);
    const idx = da < db ? 0 : db < da ? 1 : a.born <= b.born ? 0 : 1;
    replayRangeMarks[idx] = { frame, born };
  }
  syncReplayRangePcts();
  publishReplayEdit();
}

/** Recorded frames from the earlier mark through the later mark, inclusive. */
export function exportReplayRange(): ReplayFormationExport[] | null {
  if (replayRangeMarks.length < 2 || !replayPlay.length) return null;
  const last = replayPlay.length - 1;
  const lo = Math.max(
    0,
    Math.min(last, Math.min(replayRangeMarks[0]!.frame, replayRangeMarks[1]!.frame)),
  );
  const hi = Math.max(
    0,
    Math.min(last, Math.max(replayRangeMarks[0]!.frame, replayRangeMarks[1]!.frame)),
  );
  const out: ReplayFormationExport[] = [];
  for (let i = lo; i <= hi; i++) {
    const snap = replayPlay[i];
    if (!snap) continue;
    out.push(
      replayExport(
        i,
        i / 60,
        snap,
        snap,
        out.length === 0 ? snap.settings : undefined,
        out.length === 0 ? snap.seed : undefined,
      ),
    );
  }
  return out;
}

function replayPinnedGoalie(s: Skater): GoaliePosePin | null {
  if (!replayFrameLock || !goaliePosePin || s.kind !== "goalie") return null;
  return goaliePosePin.get(s.id) ?? null;
}

/** Sample the stance now. Later puck edits keep this pose. */
function pinReplayGoaliePoses(): void {
  const next = new Map<number, GoaliePosePin>();
  for (const s of world.skaters) {
    if (s.kind !== "goalie") continue;
    next.set(s.id, {
      z: goalieZKind(s),
      butterfly: goalieButterflyPose(s),
      plays: goaliePlaysPuck(s),
      poke: goaliePokeCheckPose(s),
      play: goaliePlayPuckPose(s),
    });
  }
  goaliePosePin = next;
  noteGoaliePoseLock();
}

/** Freeze the current pause-replay frame, or release it and show the buffer frame again. */
export function toggleReplayFrameLock(): boolean {
  if (!world.replay || world.replayKind !== "pause" || !replayPlay.length) {
    if (replayFrameLock) unlockReplayFrame();
    return false;
  }
  if (replayFrameLock) {
    unlockReplayFrame();
    return false;
  }
  const i = Math.min(replayPlay.length - 1, Math.max(0, Math.floor(world.replayT * 60)));
  const snap = replayPlay[i];
  if (!snap) return false;
  replayEditBase = cloneReplaySnap(snap);
  replayEdit = cloneReplaySnap(snap);
  replayEditIndex = i;
  replayEditId = null;
  replayEditPuck = false;
  replayFrameLock = true;
  pinReplayGoaliePoses();
  world.replayPlaying = false;
  publishReplayEdit();
  return true;
}

function unlockReplayFrame(): void {
  dropReplayEdit();
  if (!world.replay || !replayPlay.length) return;
  const i = Math.min(replayPlay.length - 1, Math.max(0, Math.floor(world.replayT * 60)));
  const snap = replayPlay[i];
  if (snap) applyReplaySnap(snap);
  applyReplayLock();
}

export function subscribeReplayPct(listener: () => void): () => void {
  replayPctListeners.add(listener);
  return () => {
    replayPctListeners.delete(listener);
  };
}

function publishReplayPct(): void {
  const span = replaySpan();
  const next = span <= 1e-8 ? 1 : Math.max(0, Math.min(1, world.replayT / span));
  const q = Math.round(next * 1000) / 1000;
  const frame = replayPlayIndex();
  if (q === replayPct && frame === replayShownFrame) return;
  replayPct = q;
  replayShownFrame = frame;
  for (const fn of replayPctListeners) fn();
}

function endReplay(): void {
  const kind = world.replayKind;
  clearReplayBoard();
  clearReplayRangeMarks();
  replayRagePose.clear();
  replaySnapShooterId = -1;
  world.replay = false;
  world.replayT = 0;
  world.replayKind = null;
  world.replayHardCut = false;
  replayPlay = [];
  clearReplayCamControl();
  useGame.getState().setReplay(false);
  if (kind === "pause") {
    if (pauseHold) applyReplaySnap(pauseHold);
    pauseHold = null;
    world.faceoffA = true;
    return;
  }
  replayN = 0;
  replayW = 0;
  replayCamPending = 0;
  noteReplayFootage();
  pauseHold = null;
  resetWorld({ keepScore: true });
  restoreGoalBoards();
  world.faceoffA = true;
}

export function replayHasFootage(): boolean {
  return replayN >= 12;
}

/** Frames stored in the rolling buffer, including footage from earlier games. */
export function replayBufferFrames(): number {
  return replayN;
}

const replayFootageListeners = new Set<() => void>();
let replayFootageReady = false;

function noteReplayFootage(): void {
  const ready = replayN >= 12;
  if (ready === replayFootageReady) return;
  replayFootageReady = ready;
  for (const fn of replayFootageListeners) fn();
}

export function subscribeReplayFootage(listener: () => void): () => void {
  replayFootageListeners.add(listener);
  return () => {
    replayFootageListeners.delete(listener);
  };
}

export function beginJumboReplay(): void {
  jumboPlay = trimReplayDead(dumpReplayBuf());
  jumboOn = jumboPlay.length >= 8;
  jumboT = 0;
}

export function stepJumboReplay(dt: number): void {
  if (!jumboOn || jumboPlay.length < 2) return;
  jumboT += dt * 0.72;
  const maxT = (jumboPlay.length - 1) / 60;
  if (jumboT > maxT) jumboT = maxT;
}

export function jumboReplayView(): {
  puckX: number;
  puckZ: number;
  players: { x: number; z: number; home: boolean }[];
} | null {
  if (!jumboOn || !jumboPlay.length) return null;
  const i = Math.min(jumboPlay.length - 1, Math.max(0, Math.floor(jumboT * 60)));
  const snap = jumboPlay[i];
  if (!snap) return null;
  return {
    puckX: snap.puck.x,
    puckZ: snap.puck.z,
    players: snap.bodies.map((b, idx) => ({
      x: b.x,
      z: b.z,
      home: world.skaters[idx]?.side === "home",
    })),
  };
}

/** Longest pre-release window. Broadcast uses it; classic and chase start later. */
const INSTANT_PRE_FRAMES = 90;
const INSTANT_POST_FRAMES = 30;
const INSTANT_DELAY_S = 2;

export type InstantCam = "broadcast" | "chase" | "classic";

const INSTANT_PRE: Record<InstantCam, number> = { broadcast: 90, classic: 60, chase: 60 };

function shuffleInstantModes(): InstantCam[] {
  // Shootout clips use the broadcast angle only. Chase and classic stay on other goals.
  if (world.shootout) return ["broadcast"];
  const modes: InstantCam[] = ["broadcast", "classic", "chase"];
  for (let i = modes.length - 1; i > 0; i--) {
    const j = Math.floor(simRand() * (i + 1));
    const swap = modes[i]!;
    modes[i] = modes[j]!;
    modes[j] = swap;
  }
  return modes;
}

let instantClip: ReplaySnap[] = [];
/** Index of the possession release inside instantClip. Tail frames are appended after it. */
let instantReleaseAt = 0;
/** Goal frame. Chase stops here. Broadcast and classic play the tail that follows. */
let instantGoalAt = 0;
let instantTail = 0;
let instantWait = false;
let instantOn = false;
let instantUserGoal = false;
let instantModes: InstantCam[] = [];
let instantModeI = 0;
let instantT = 0;
let instantChaseX = 1;
let instantChaseZ = 0;
/** Live world at the cut to a shootout clip, restored when that clip ends. */
let instantResumeSnap: ReplaySnap | null = null;

function dropInstantReplay(): void {
  instantClip = [];
  instantReleaseAt = 0;
  instantGoalAt = 0;
  instantTail = 0;
  instantWait = false;
  instantOn = false;
  instantUserGoal = false;
  instantModes = [];
  instantModeI = 0;
  instantT = 0;
  instantResumeSnap = null;
  replayPoseById = null;
  clearGoalReplayHud();
  clearReplayBoard();
}

function instantModesOk(): boolean {
  const ui = useGame.getState();
  if (!ui.instantReplay) return false;
  // Live shootout goals and series-winning saves. A scripted roll keeps its own clock.
  if (world.shootout) return !shootoutScripted();
  return ui.clockMode === "game" || ui.clockMode === "roller" || ui.clockMode === "scrimmage";
}

function instantModeStart(mode: InstantCam): number {
  return Math.max(0, instantReleaseAt - INSTANT_PRE[mode]);
}

function instantModeEnd(mode: InstantCam): number {
  if (mode === "chase") return instantGoalAt;
  return Math.max(instantGoalAt, instantClip.length - 1);
}

function armInstantReplay(userScored: boolean): void {
  dropInstantReplay();
  if (!instantModesOk()) return;
  const raw = dumpReplayBuf();
  if (raw.length < 2) return;
  // A pass into the net is not a shot. The last possession ends at the later release.
  const released = Math.max(world.lastShoot, world.lastPass);
  const since = Math.max(0, world.time - released);
  const back = Math.round(since * 60);
  let from = Math.max(0, raw.length - 1 - back - INSTANT_PRE_FRAMES);
  // The 90-frame lead can reach the previous attempt when this one is short.
  // Goals record the whistle frame before arming. Saves arm first, so the
  // current step is not in the dump yet.
  if (world.shootout) {
    const steps = Math.max(0, Math.round((world.time - world.shootout.startedAt) * 60));
    const stored = world.whistle === "goal" ? steps + 1 : steps;
    from = Math.max(from, Math.max(0, raw.length - stored));
  }
  instantClip = raw.slice(from).map(cloneReplaySnap);
  instantGoalAt = Math.max(0, instantClip.length - 1);
  instantReleaseAt = Math.max(0, instantGoalAt - back);
  instantTail = INSTANT_POST_FRAMES;
  instantWait = true;
  instantUserGoal = userScored;
  instantModes = shuffleInstantModes();
}

function instantShownIndex(): number {
  const mode = instantModes[instantModeI];
  if (!mode || instantClip.length < 2) return 0;
  const start = instantModeStart(mode);
  const end = instantModeEnd(mode);
  return Math.min(end, start + Math.max(0, Math.floor(instantT * 60)));
}

function instantShownSnap(): ReplaySnap | null {
  const mode = instantModes[instantModeI];
  if (!mode || instantClip.length < 2) return null;
  return instantClip[instantShownIndex()] ?? null;
}

/**
 * Crowd hop during a goal replay. The clip rewinds while goalTicker stays high,
 * so the stands would celebrate the whole time. Null outside that replay.
 * True from the goal frame on, including the tail chase does not play.
 */
export function instantReplayCrowdOn(): boolean | null {
  if (!instantOn || !instantModes[instantModeI] || instantClip.length < 2) return null;
  return instantShownIndex() >= instantGoalAt;
}

function instantModeDur(): number {
  const mode = instantModes[instantModeI];
  if (!mode || instantClip.length < 2) return 0;
  return Math.max(0, instantModeEnd(mode) - instantModeStart(mode)) / 60;
}

function pushInstantTail(snap: ReplaySnap): void {
  if (!instantWait || instantTail <= 0) return;
  instantClip.push(cloneReplaySnap(snap));
  instantTail -= 1;
}

function seedInstantChase(snap: ReplaySnap): void {
  const spd = Math.hypot(snap.puck.vx, snap.puck.vz);
  if (spd > 0.55) {
    instantChaseX = snap.puck.vx / spd;
    instantChaseZ = snap.puck.vz / spd;
    return;
  }
  instantChaseX = world.homeAttack > 0 ? 1 : -1;
  instantChaseZ = 0;
}

function beginInstantReplay(): void {
  if (!instantWait || instantClip.length < 2) {
    if (instantWait && instantClip.length < 2) dropInstantReplay();
    return;
  }
  if (world.shootout && replayN > 0) {
    const last = replayBuf[(replayW + REPLAY_CAP - 1) % REPLAY_CAP];
    instantResumeSnap = last ? cloneReplaySnap(last) : null;
  }
  instantWait = false;
  instantTail = 0;
  instantOn = true;
  instantModeI = 0;
  instantT = 0;
  world.replay = true;
  world.replayKind = "goal";
  world.replayPlaying = true;
  world.replayT = 0;
  world.replayHardCut = true;
  holdGoalBoards();
  const first = instantShownSnap();
  if (first) {
    seedInstantChase(first);
    applyReplaySnap(first);
  }
}

function advanceInstantReplay(): void {
  instantModeI += 1;
  instantT = 0;
  world.replayT = 0;
  world.replayHardCut = true;
  if (instantModeI >= instantModes.length || instantClip.length < 2) {
    finishInstantReplay();
    return;
  }
  const next = instantShownSnap();
  if (next) {
    seedInstantChase(next);
    applyReplaySnap(next);
  }
}

function finishInstantReplay(): void {
  const resume = instantResumeSnap;
  const resumeShootout = !!world.shootout && world.shootout.phase !== "done";
  dropInstantReplay();
  world.replay = false;
  world.replayKind = null;
  world.replayT = 0;
  world.replayPlaying = false;
  world.replayHardCut = true;
  if (resumeShootout) {
    restoreGoalBoards();
    if (resume) applyReplaySnap(resume);
    // The attempt is already decided. Same handoff the result hold used to make.
    beginAttempt();
    return;
  }
  if (world.shootout) {
    restoreGoalBoards();
    return;
  }
  if (endScrimmageMatch()) {
    restoreGoalBoards();
    return;
  }
  if (overtimeWinner) {
    endOvertimeMatch();
    restoreGoalBoards();
    world.faceoffA = true;
    return;
  }
  resetWorld({ keepScore: true });
  restoreGoalBoards();
  world.faceoffA = true;
}

function stepInstantReplay(dt: number, act: Actions): boolean {
  if (!instantOn) return false;
  // The stick is pause. Here it also skips, the same end as X during the delay and then the stick.
  if (act.r3Edge) {
    finishInstantReplay();
    pauseGame();
    return true;
  }
  if (act.xEdge) {
    finishInstantReplay();
    return true;
  }
  if (act.aEdge) {
    advanceInstantReplay();
    return true;
  }
  const dur = instantModeDur();
  instantT += dt;
  world.replayT = instantT;
  if (instantT >= dur) {
    advanceInstantReplay();
    return true;
  }
  const snap = instantShownSnap();
  if (snap) applyReplaySnap(snap);
  return true;
}

export function instantReplayModes(): readonly InstantCam[] {
  return instantModes;
}

export function instantReplayFrames(): number {
  return instantClip.length;
}

export function instantReplayCam(): InstantCam | null {
  if (!instantOn) return null;
  return instantModes[instantModeI] ?? null;
}

function instantScreenUp(): 1 | -1 {
  const homeUp: 1 | -1 = world.homeAttack > 0 ? 1 : -1;
  if (cpuScrimmageWatchOn()) return homeUp === 1 ? -1 : 1;
  return homeUp;
}

/** Puck-centered camera for the mode now playing. Null outside instant replay. */
export function instantReplayPose(): {
  mode: InstantCam;
  lookX: number;
  lookY: number;
  lookZ: number;
  camX: number;
  camY: number;
  camZ: number;
  upX: number;
  upY: number;
  upZ: number;
  fov: number;
} | null {
  const mode = instantReplayCam();
  if (!mode) return null;
  const px = world.puck.x;
  const py = Math.max(0.35, world.puck.y);
  const pz = world.puck.z;
  if (mode === "classic") {
    const atk = instantScreenUp();
    const back = 13.2;
    const camX = atk > 0 ? px - back : px + back;
    return {
      mode,
      lookX: px,
      lookY: py,
      lookZ: pz,
      camX,
      camY: 9.4,
      camZ: pz,
      upX: atk,
      upY: 0,
      upZ: 0,
      fov: 50,
    };
  }
  if (mode === "broadcast") {
    return {
      mode,
      lookX: px,
      lookY: py,
      lookZ: pz,
      camX: px * 0.16,
      camY: 12.2,
      camZ: RINK_W / 2 + 6,
      upX: 0,
      upY: 1,
      upZ: 0,
      fov: 44,
    };
  }
  const spd = Math.hypot(world.puck.vx, world.puck.vz);
  if (spd > 0.55) {
    instantChaseX = world.puck.vx / spd;
    instantChaseZ = world.puck.vz / spd;
  }
  const hm = Math.hypot(instantChaseX, instantChaseZ) || 1;
  const fx = instantChaseX / hm;
  const fz = instantChaseZ / hm;
  return {
    mode,
    lookX: px,
    lookY: py,
    lookZ: pz,
    camX: px - fx * 7.1,
    camY: py + 2.7,
    camZ: pz - fz * 7.1,
    upX: 0,
    upY: 1,
    upZ: 0,
    fov: 44,
  };
}

/**
 * Replay theta 0 sits on +X: offset is (r sin phi cos theta, r cos phi, r sin phi sin theta).
 * A camera on +X of the puck (dx > 0, dz = 0) is theta 0.
 */
function noteGameplayReplayAngle(): void {
  const p = world.puck;
  const ly = Math.max(0.4, p.y);
  const dx = world.camX - p.x;
  const dy = world.camY - ly;
  const dz = world.camZ - p.z;
  const dist = Math.hypot(dx, dy, dz);
  if (!(dist > 0.5)) return;
  let phi = Math.acos(Math.max(-1, Math.min(1, dy / dist)));
  phi = Math.max(REPLAY_PHI_MIN, Math.min(REPLAY_PHI_MAX, phi));
  gameplayReplayAngle = {
    theta: Math.atan2(dz, dx),
    phi,
    radius: Math.max(REPLAY_RADIUS_MIN, Math.min(REPLAY_RADIUS_MAX, dist)),
  };
}

function clampReplayMark(): void {
  const at = clampIceMark(world.replayCam.lx, world.replayCam.lz);
  world.replayCam.lx = at.x;
  world.replayCam.lz = at.z;
}

function seedPauseReplayCam(): void {
  const p = world.puck;
  world.replayCam.lx = p.x;
  world.replayCam.ly = 0.4;
  world.replayCam.lz = p.z;
  clampReplayMark();
  const angle = gameplayReplayAngle;
  if (!angle) {
    world.replayCam.theta = 2.15;
    world.replayCam.phi = 0.82;
    world.replayCam.radius = 14;
    return;
  }
  world.replayCam.theta = angle.theta;
  world.replayCam.phi = angle.phi;
  world.replayCam.radius = angle.radius;
}

function cycleReplayLock(): void {
  replayTrackPuck = false;
  const current =
    replayLock.kind === "skater"
      ? { kind: "skater" as const, index: replayLock.index }
      : replayLock.kind === "puck"
        ? { kind: "puck" as const }
        : null;
  const next = cycleMarkLock(current, world.skaters.length);
  replayLock = next ?? { kind: "free" };
  adoptReplayLockForEdit();
}

/** Slide, yaw, and the open undo gesture follow the lock from the Y tap. */
function adoptReplayLockForEdit(): void {
  if (!replayFrameLock) return;
  const nextId = replayLock.kind === "skater" ? replayLock.index : null;
  const nextPuck = replayLock.kind === "puck";
  if (replayEditId === nextId && replayEditPuck === nextPuck) return;
  closeReplayGesture();
  replayEditId = nextId;
  replayEditPuck = nextPuck;
}

function applyReplayLock(): void {
  const cam = world.replayCam;
  if (replayLock.kind === "free") {
    if (replayTrackPuck) {
      cam.lx = world.puck.x;
      cam.lz = world.puck.z;
      cam.ly = 0.4;
    }
  } else if (replayLock.kind === "puck") {
    cam.lx = world.puck.x;
    cam.lz = world.puck.z;
    cam.ly = 0.4;
  } else {
    const s = world.skaters[replayLock.index];
    if (!s) replayLock = { kind: "free" };
    else {
      cam.lx = s.x;
      cam.lz = s.z;
      cam.ly = 1.05;
    }
  }
  clampReplayMark();
}

/**
 * Ice X locks when its center is this close to a hip or the puck.
 * The marker itself reaches about 0.44 m, and one full stick step moves it
 * about 0.21 m, so 0.18 m was easy to pan across. 0.45 m is that reach.
 * Touching skaters stay at least about 0.84 m apart, so the closer body wins
 * and a neighbor outside this circle is not locked.
 */
const REPLAY_MARK_LOCK = 0.45;
/** Wider catch while a frame is locked, so a nearby player is easier to land on. */
const REPLAY_MARK_LOCK_EDIT = 0.85;
/** Replay camera fov in CameraRig. Click rays use the same angle. */
const REPLAY_PICK_FOV = (46 * Math.PI) / 180;
const REPLAY_PICK_PUCK = 0.09;
const REPLAY_PICK_PUCK_EDIT = 0.22;
const REPLAY_PICK_HIP = 0.28;
const REPLAY_PICK_HIP_EDIT = 0.55;
/** Added to the skater radius for the upright click column while a frame is locked. */
const REPLAY_PICK_BODY_EXTRA = 0.35;
/**
 * Slide of a selected player or the puck, metres per second.
 * The free ice X uses the camera radius times 0.9, same as pause-replay pan.
 */
const REPLAY_EDIT_SPEED = 4;
/** Keyboard A plus arrows. Radians per second, so an 8-way tap eases instead of snapping. */
const REPLAY_YAW_RATE = 2.4;

function replayMarkRadius(): number {
  return replayFrameLock ? REPLAY_MARK_LOCK_EDIT : REPLAY_MARK_LOCK;
}

function skaterCom(s: Skater): { x: number; z: number } {
  return {
    x: Number.isFinite(s.comX) ? s.comX : s.x,
    z: Number.isFinite(s.comZ) ? s.comZ : s.z,
  };
}

function replayMarkHit(x: number, z: number): ReplayLock | null {
  let best: ReplayLock | null = null;
  let bestD = replayMarkRadius();
  const puckD = Math.hypot(world.puck.x - x, world.puck.z - z);
  if (puckD <= bestD) {
    best = { kind: "puck" };
    bestD = puckD;
  }
  for (let i = 0; i < world.skaters.length; i++) {
    const s = world.skaters[i]!;
    const c = skaterCom(s);
    const d = Math.hypot(c.x - x, c.z - z);
    if (d <= bestD) {
      best = { kind: "skater", index: i };
      bestD = d;
    }
  }
  return best;
}

/**
 * After the stick pan is released, an X sitting on a center of mass locks there.
 * On a locked frame that lock is also the body the next slide repositions,
 * the same as driving the formation-library X onto a player or the puck.
 */
function catchReplayMarkLock(): void {
  if (!windowHasInputFocus()) return;
  if (!replayMarkMoved || replayPanning) return;
  // A miss ends the catch. A body that later crosses a stationary X must not take it.
  const hit = replayMarkHit(world.replayCam.lx, world.replayCam.lz);
  replayMarkMoved = false;
  if (!hit) return;
  replayLock = hit;
  replayTrackPuck = false;
  if (!replayFrameLock) return;
  if (hit.kind === "skater") {
    replayEditId = hit.index;
    replayEditPuck = false;
  } else {
    replayEditId = null;
    replayEditPuck = true;
  }
  publishReplayEdit();
}

function raySphereT(
  ox: number,
  oy: number,
  oz: number,
  dx: number,
  dy: number,
  dz: number,
  cx: number,
  cy: number,
  cz: number,
  radius: number,
): number | null {
  const fx = ox - cx;
  const fy = oy - cy;
  const fz = oz - cz;
  const b = fx * dx + fy * dy + fz * dz;
  const c = fx * fx + fy * fy + fz * fz - radius * radius;
  const disc = b * b - c;
  if (disc < 0) return null;
  const s = Math.sqrt(disc);
  const t0 = -b - s;
  if (t0 >= 0) return t0;
  const t1 = -b + s;
  return t1 >= 0 ? t1 : null;
}

/** Upright body column. y is limited to the torso, so an ice click beside the skates misses. */
function rayColumnT(
  ox: number,
  oy: number,
  oz: number,
  dx: number,
  dy: number,
  dz: number,
  cx: number,
  cz: number,
  radius: number,
  y0: number,
  y1: number,
): number | null {
  const fx = ox - cx;
  const fz = oz - cz;
  const a = dx * dx + dz * dz;
  const b = 2 * (fx * dx + fz * dz);
  const c = fx * fx + fz * fz - radius * radius;
  const hitY = (t: number) => {
    if (t < 0) return false;
    const y = oy + dy * t;
    return y >= y0 && y <= y1;
  };
  if (a < 1e-8) {
    if (c > 0) return null;
    if (Math.abs(dy) < 1e-8) return oy >= y0 && oy <= y1 ? 0 : null;
    const t0 = (y0 - oy) / dy;
    const t1 = (y1 - oy) / dy;
    const near = Math.min(t0, t1);
    const far = Math.max(t0, t1);
    if (near >= 0) return near;
    return far >= 0 ? far : null;
  }
  const disc = b * b - 4 * a * c;
  if (disc < 0) return null;
  const s = Math.sqrt(disc);
  const tA = (-b - s) / (2 * a);
  const tB = (-b + s) / (2 * a);
  if (hitY(tA)) return tA;
  if (hitY(tB)) return tB;
  return null;
}

function replayPickRay(
  ndcX: number,
  ndcY: number,
  aspect: number,
): { ox: number; oy: number; oz: number; dx: number; dy: number; dz: number } | null {
  if (!Number.isFinite(ndcX) || !Number.isFinite(ndcY) || !(aspect > 0)) return null;
  const rc = world.replayCam;
  const sp = Math.sin(rc.phi);
  const cp = Math.cos(rc.phi);
  const ox = rc.lx + rc.radius * sp * Math.cos(rc.theta);
  const oy = rc.ly + rc.radius * cp;
  const oz = rc.lz + rc.radius * sp * Math.sin(rc.theta);
  let fx = rc.lx - ox;
  let fy = rc.ly - oy;
  let fz = rc.lz - oz;
  const fl = Math.hypot(fx, fy, fz) || 1;
  fx /= fl;
  fy /= fl;
  fz /= fl;
  let rx = -fz;
  let ry = 0;
  let rz = fx;
  let rl = Math.hypot(rx, rz);
  if (rl < 1e-4) {
    rx = 1;
    rz = 0;
    rl = 1;
  }
  rx /= rl;
  rz /= rl;
  const ux = ry * fz - rz * fy;
  const uy = rz * fx - rx * fz;
  const uz = rx * fy - ry * fx;
  const tan = Math.tan(REPLAY_PICK_FOV / 2);
  const sx = ndcX * tan * aspect;
  const sy = ndcY * tan;
  let dx = fx + rx * sx + ux * sy;
  let dy = fy + ry * sy + uy * sy;
  let dz = fz + rz * sx + uz * sy;
  const dl = Math.hypot(dx, dy, dz) || 1;
  return { ox, oy, oz, dx: dx / dl, dy: dy / dl, dz: dz / dl };
}

function replayRayHit(
  ox: number,
  oy: number,
  oz: number,
  dx: number,
  dy: number,
  dz: number,
): ReplayLock | null {
  let best: ReplayLock | null = null;
  let bestT = Infinity;
  const puckR = replayFrameLock ? REPLAY_PICK_PUCK_EDIT : REPLAY_PICK_PUCK;
  const hipR = replayFrameLock ? REPLAY_PICK_HIP_EDIT : REPLAY_PICK_HIP;
  const bodyExtra = replayFrameLock ? REPLAY_PICK_BODY_EXTRA : 0;
  const puckT = raySphereT(ox, oy, oz, dx, dy, dz, world.puck.x, world.puck.y, world.puck.z, puckR);
  if (puckT !== null && puckT < bestT) {
    best = { kind: "puck" };
    bestT = puckT;
  }
  for (let i = 0; i < world.skaters.length; i++) {
    const s = world.skaters[i]!;
    const column = rayColumnT(ox, oy, oz, dx, dy, dz, s.x, s.z, s.radius + bodyExtra, 0.2, 1.8);
    const com = skaterCom(s);
    const hip = rayColumnT(ox, oy, oz, dx, dy, dz, com.x, com.z, hipR, 0.35, 1.55);
    const t = column === null ? hip : hip === null ? column : Math.min(column, hip);
    if (t !== null && t < bestT) {
      best = { kind: "skater", index: i };
      bestT = t;
    }
  }
  return best;
}

/** y = 0 under the same ray that tests a body. A parallel ray has no ice point. */
function replayIcePoint(ray: {
  ox: number;
  oy: number;
  oz: number;
  dx: number;
  dy: number;
  dz: number;
}): { x: number; z: number } | null {
  if (Math.abs(ray.dy) < 1e-6) return null;
  const t = -ray.oy / ray.dy;
  if (!(t >= 0)) return null;
  return { x: ray.ox + ray.dx * t, z: ray.oz + ray.dz * t };
}

/** Drop the follow and leave the X on that ice point. Bodies stay where they are. */
function placeReplayMark(x: number, z: number): void {
  world.replayCam.lx = x;
  world.replayCam.lz = z;
  clampReplayMark();
  replayLock = { kind: "free" };
  replayTrackPuck = false;
  replayMarkMoved = false;
}

/** Click during pause replay. A body or the puck locks the X. Open ice places it. */
export function pickReplayLock(ndcX: number, ndcY: number, aspect: number): void {
  if (!world.replay || world.replayKind !== "pause") return;
  const ray = replayPickRay(ndcX, ndcY, aspect);
  if (!ray) return;
  const hit = replayRayHit(ray.ox, ray.oy, ray.oz, ray.dx, ray.dy, ray.dz);
  if (replayFrameLock) {
    if (hit?.kind === "skater") {
      replayTrackPuck = false;
      replayEditId = hit.index;
      replayEditPuck = false;
      replayLock = hit;
      replayMarkMoved = false;
      applyReplayLock();
      publishReplayEdit();
      return;
    }
    if (hit?.kind === "puck") {
      replayTrackPuck = false;
      replayEditId = null;
      replayEditPuck = true;
      replayLock = hit;
      replayMarkMoved = false;
      applyReplayLock();
      publishReplayEdit();
      return;
    }
    const had = replayEditId !== null || replayEditPuck;
    replayEditId = null;
    replayEditPuck = false;
    const ice = replayIcePoint(ray);
    if (ice) placeReplayMark(ice.x, ice.z);
    else {
      replayMarkMoved = false;
      replayLock = { kind: "free" };
    }
    if (had) publishReplayEdit();
    return;
  }
  if (hit) {
    replayTrackPuck = false;
    replayLock = hit;
    replayMarkMoved = false;
    applyReplayLock();
    return;
  }
  const ice = replayIcePoint(ray);
  if (!ice) return;
  placeReplayMark(ice.x, ice.z);
}

export function beginPauseReplay(): boolean {
  if (world.replay || replayN < 12) return false;
  const raw = trimReplayDead(dumpReplayBuf());
  const last = raw[raw.length - 1];
  if (!last) return false;
  pauseHold = {
    puck: {
      x: world.puck.x,
      z: world.puck.z,
      y: world.puck.y,
      vx: world.puck.vx,
      vz: world.puck.vz,
      vy: world.puck.vy,
      owner: world.puck.owner,
    },
    userId: world.userId,
    bodies: world.skaters.map((s, i) => snapBody(s, i)),
    ref: snapRef(),
    ref2: snapRef2(),
    ref3: snapOneRef(world.ref3),
    ref4: snapOneRef(world.ref4),
    rage: snapRage(),
    targets: snapTargets(),
    camBasis: snapCamBasis(),
    seed: simSeedNow(),
    simTime: world.time,
  };
  replayPlay = raw;
  clearReplayRangeMarks();
  world.replay = true;
  world.replayKind = "pause";
  world.replayHardCut = true;
  world.replayPlaying = true;
  world.replayT = replaySpan();
  world.replayNet = last.puck.x >= 0 ? 1 : -1;
  applyReplaySnap(last);
  seedPauseReplayCam();
  clearReplayCamControl();
  publishReplayPct();
  useGame.getState().setReplay(true);
  return true;
}

export function rewindPauseReplay(): void {
  if (world.replayKind !== "pause" || replayFrameLock) return;
  world.replayT = Math.max(0, world.replayT - 2);
  world.replayHardCut = true;
  const i = Math.min(replayPlay.length - 1, Math.floor(world.replayT * 60));
  if (replayPlay[i]) applyReplaySnap(replayPlay[i]!);
  applyReplayLock();
  publishReplayPct();
}

export function stopPauseReplay(): void {
  if (world.replayKind !== "pause") return;
  endReplay();
}

const REPLAY_STICK_GATE = 0.12;

/** Left stick past the same rest gate as replay pan. A pad that sits just off center is not a move. */
function replayStickLive(act: Actions): boolean {
  return !act.yDown && Math.hypot(act.stickX, act.stickY) > REPLAY_STICK_GATE;
}
const REPLAY_PHI_MIN = 0.12;
const REPLAY_PHI_MAX = 1.45;
const REPLAY_RADIUS_MIN = 4.2;
const REPLAY_RADIUS_MAX = 120;

/**
 * Mouse orbit during pause replay. Gains match PauseOrbit on freeCam.
 * Replay theta 0 sits on +X (pause theta 0 sits on +Z), so drag-right
 * increases theta and the camera still moves toward screen-left.
 * Drag-down (dy > 0) decreases phi, so the camera rises.
 */
export function orbitReplayPointer(dx: number, dy: number): void {
  const cam = world.replayCam;
  cam.theta += dx * 0.008;
  cam.phi = Math.max(REPLAY_PHI_MIN, Math.min(REPLAY_PHI_MAX, cam.phi - dy * 0.006));
}

/** Wheel zoom during pause replay. deltaY sign and gain match PauseOrbit. */
export function zoomReplayPointer(deltaY: number): void {
  const cam = world.replayCam;
  cam.radius = Math.max(REPLAY_RADIUS_MIN, Math.min(REPLAY_RADIUS_MAX, cam.radius + deltaY * 0.02));
}

function tickPauseReplayCam(dt: number, act: Actions): void {
  if (!windowHasInputFocus()) {
    // Remember Y so a release in a background window does not cycle the lock
    // when this window is focused again. Do not move the camera.
    if (act.yDown) {
      if (Math.hypot(act.orbitX, act.orbitY) > REPLAY_STICK_GATE) replayYMoved = true;
    } else {
      replayYMoved = false;
    }
    replayYHeld = act.yDown;
    replayPanning = true;
    return;
  }
  const cam = world.replayCam;
  // Arrows and the left stick edit the locked frame. Both also sit on moveX and moveY.
  // WASD is only on moveX and moveY. While a frame is locked it must not slide
  // a player, the puck, or the X. Y held keeps the stick on the orbit. Arrows still edit.
  const stickEdit = replayStickLive(act);
  const editing = replayFrameLock && (act.arrowX !== 0 || act.arrowY !== 0 || stickEdit);
  const movingMark = editing && replayEditId === null && !replayEditPuck;
  const mag = editing ? 0 : Math.hypot(act.moveX, act.moveY);
  const omag = Math.hypot(act.orbitX, act.orbitY);
  if (editing) {
    if (act.yDown) replayYMoved = true;
  } else if (act.yDown) {
    if (omag > REPLAY_STICK_GATE) replayYMoved = true;
    if (replayYMoved) {
      cam.theta += act.orbitX * 1.85 * dt;
      cam.phi = Math.max(
        REPLAY_PHI_MIN,
        Math.min(REPLAY_PHI_MAX, cam.phi - act.orbitY * 1.25 * dt),
      );
    }
  } else {
    if (replayYHeld && !replayYMoved) cycleReplayLock();
    replayYMoved = false;
    if (!replayFrameLock && mag > REPLAY_STICK_GATE) {
      replayLock = { kind: "free" };
      replayTrackPuck = false;
      const k = cam.radius * 0.9 * dt;
      // moveX > 0 pans along the replay camera's right (camRx, camRz).
      const dx = world.camRx * act.moveX + world.camFx * act.moveY;
      const dz = world.camRz * act.moveX + world.camFz * act.moveY;
      if (Number.isFinite(dx) && Number.isFinite(dz)) {
        cam.lx += dx * k;
        cam.lz += dz * k;
        clampReplayMark();
        replayMarkMoved = true;
      }
    }
  }
  // Right stick orbits on its own. While Y is held, orbitX already includes it.
  if (!act.yDown && Math.hypot(act.aimX, act.aimY) > REPLAY_STICK_GATE) {
    cam.theta += act.aimX * 1.85 * dt;
    cam.phi = Math.max(REPLAY_PHI_MIN, Math.min(REPLAY_PHI_MAX, cam.phi - act.aimY * 1.25 * dt));
  }
  replayPanning =
    movingMark || (!replayFrameLock && !editing && !act.yDown && mag > REPLAY_STICK_GATE);
  replayYHeld = act.yDown;
  if (act.zoomIn || act.xDown) cam.radius = Math.max(REPLAY_RADIUS_MIN, cam.radius - 18 * dt);
  if (act.zoomOut || act.bDown) cam.radius = Math.min(REPLAY_RADIUS_MAX, cam.radius + 18 * dt);
}

/**
 * Locked-frame step on the ice, in the camera basis writeCamBasis already stored.
 * Up with camFx 1 and camFz 0 is world +X. Right with camRx 0 and camRz 1 is world +Z.
 * Arrows are a full step. The left stick uses that same full step at full deflection.
 * useStick is false while the gamepad stick turns the selected player.
 * useArrows is false while keyboard A turns that player, so the arrows do not also slide.
 */
function replayArrowDelta(
  dt: number,
  act: Actions,
  useStick = true,
  useArrows = true,
  speed = REPLAY_EDIT_SPEED,
): { dx: number; dz: number } | null {
  const ax = useArrows ? act.arrowX : 0;
  const ay = useArrows ? act.arrowY : 0;
  const arrows = ax !== 0 || ay !== 0;
  const live = useStick && replayStickLive(act);
  const sx = live ? act.stickX : 0;
  const sy = live ? act.stickY : 0;
  const x = ax + sx;
  const y = ay + sy;
  if (x === 0 && y === 0) return null;
  const dx = world.camRx * x + world.camFx * y;
  const dz = world.camRz * x + world.camFz * y;
  if (!Number.isFinite(dx) || !Number.isFinite(dz)) return null;
  const planar = Math.hypot(dx, dz);
  if (planar < 1e-8) return null;
  const weight = arrows ? 1 : Math.min(1, Math.hypot(sx, sy));
  const scale = (speed * weight * dt) / planar;
  return { dx: dx * scale, dz: dz * scale };
}

function replayAdjMoved(g: ReplayAdj): boolean {
  if (g.x0 !== g.x1 || g.z0 !== g.z1) return true;
  if (g.kind === "skater" && g.yaw0 !== g.yaw1) return true;
  return g.kind === "skater" && g.puck && (g.px0 !== g.px1 || g.pz0 !== g.pz1);
}

function sameReplayTarget(a: ReplayAdj, b: ReplayAdj): boolean {
  if (a.kind === "mark" && b.kind === "mark") return true;
  if (a.kind === "puck" && b.kind === "puck") return true;
  return a.kind === "skater" && b.kind === "skater" && a.index === b.index;
}

function closeReplayGesture(): void {
  const g = replayGesture;
  if (!g) return;
  replayGesture = null;
  if (!replayAdjMoved(g)) {
    publishReplayEdit();
    return;
  }
  const prev = replayUndo[replayUndo.length - 1];
  if (prev && sameReplayTarget(prev, g)) {
    prev.x1 = g.x1;
    prev.z1 = g.z1;
    if (prev.kind === "skater" && g.kind === "skater") {
      prev.px1 = g.px1;
      prev.pz1 = g.pz1;
      prev.yaw1 = g.yaw1;
      if (g.puck) prev.puck = true;
    }
  } else {
    replayUndo.push(g);
  }
  publishReplayEdit();
}

function openReplayGesture(next: ReplayAdj): void {
  const g = replayGesture;
  if (g?.kind === "mark" && next.kind === "mark") return;
  if (g?.kind === "puck" && next.kind === "puck") return;
  if (g?.kind === "skater" && next.kind === "skater" && g.index === next.index) return;
  closeReplayGesture();
  replayRedo.length = 0;
  replayGesture = next;
  publishReplayEdit();
}

function syncReplayGesture(): void {
  const g = replayGesture;
  const edit = replayEdit;
  if (!g || !edit) return;
  if (g.kind === "mark") {
    g.x1 = world.replayCam.lx;
    g.z1 = world.replayCam.lz;
    return;
  }
  if (g.kind === "puck") {
    g.x1 = edit.puck.x;
    g.z1 = edit.puck.z;
    return;
  }
  const body = edit.bodies[g.index];
  if (!body) return;
  g.x1 = body.x;
  g.z1 = body.z;
  g.yaw1 = body.yaw;
  if (g.puck) {
    g.px1 = edit.puck.x;
    g.pz1 = edit.puck.z;
  }
}

function applyReplayAdj(g: ReplayAdj, dir: 0 | 1): void {
  const edit = replayEdit;
  if (!edit) return;
  if (g.kind === "mark") {
    world.replayCam.lx = dir ? g.x1 : g.x0;
    world.replayCam.lz = dir ? g.z1 : g.z0;
    clampReplayMark();
    replayLock = { kind: "free" };
    replayTrackPuck = false;
    return;
  }
  if (g.kind === "puck") {
    edit.puck.x = dir ? g.x1 : g.x0;
    edit.puck.z = dir ? g.z1 : g.z0;
    return;
  }
  const body = edit.bodies[g.index];
  if (!body) return;
  body.x = dir ? g.x1 : g.x0;
  body.z = dir ? g.z1 : g.z0;
  body.yaw = dir ? g.yaw1 : g.yaw0;
  if (g.puck) {
    edit.puck.x = dir ? g.px1 : g.px0;
    edit.puck.z = dir ? g.pz1 : g.pz0;
  }
}

export function undoReplayEdit(): void {
  if (!replayFrameLock || !replayEdit) return;
  closeReplayGesture();
  const g = replayUndo.pop();
  if (!g) return;
  applyReplayAdj(g, 0);
  replayRedo.push(g);
  applyReplaySnap(replayEdit);
  applyReplayLock();
  publishReplayEdit();
}

export function redoReplayEdit(): void {
  if (!replayFrameLock || !replayEdit) return;
  closeReplayGesture();
  const g = replayRedo.pop();
  if (!g) return;
  applyReplayAdj(g, 1);
  replayUndo.push(g);
  applyReplaySnap(replayEdit);
  applyReplayLock();
  publishReplayEdit();
}

/** Left-stick direction on the ice. Same basis as a locked-frame slide. */
function replayStickWorld(act: Actions): { dx: number; dz: number } | null {
  if (!replayStickLive(act)) return null;
  const dx = world.camRx * act.stickX + world.camFx * act.stickY;
  const dz = world.camRz * act.stickX + world.camFz * act.stickY;
  if (!Number.isFinite(dx) || !Number.isFinite(dz) || Math.hypot(dx, dz) < 1e-8) return null;
  return { dx, dz };
}

/** Arrow direction on the ice, for a gradual keyboard turn. */
function replayArrowWorld(act: Actions): { dx: number; dz: number } | null {
  if (act.arrowX === 0 && act.arrowY === 0) return null;
  const dx = world.camRx * act.arrowX + world.camFx * act.arrowY;
  const dz = world.camRz * act.arrowX + world.camFz * act.arrowY;
  if (!Number.isFinite(dx) || !Number.isFinite(dz) || Math.hypot(dx, dz) < 1e-8) return null;
  return { dx, dz };
}

function nudgeReplayEdit(dt: number, act: Actions): void {
  if (!windowHasInputFocus()) return;
  const edit = replayEdit;
  if (!edit) return;
  const selected = replayEditId !== null ? edit.bodies[replayEditId] : undefined;
  // Gamepad A snaps yaw to the left stick. Keyboard A eases yaw toward the arrows.
  const stickAim = selected && act.aDown ? replayStickWorld(act) : null;
  const arrowAim = selected && act.keyA && !stickAim ? replayArrowWorld(act) : null;
  const movingBody = replayEditId !== null || replayEditPuck;
  const step = replayArrowDelta(
    dt,
    act,
    !stickAim,
    !arrowAim,
    movingBody ? REPLAY_EDIT_SPEED : world.replayCam.radius * 0.9,
  );
  if (!step && !stickAim && !arrowAim) {
    closeReplayGesture();
    return;
  }
  if (replayEditPuck && replayEditId === null && step) {
    replayMarkMoved = false;
    openReplayGesture({
      kind: "puck",
      x0: edit.puck.x,
      z0: edit.puck.z,
      x1: edit.puck.x,
      z1: edit.puck.z,
    });
    edit.puck.x += step.dx;
    edit.puck.z += step.dz;
    syncReplayGesture();
    return;
  }
  if (replayEditId !== null && (stickAim || arrowAim || step)) {
    const body = edit.bodies[replayEditId];
    if (!body) {
      replayEditId = null;
      publishReplayEdit();
      return;
    }
    replayMarkMoved = false;
    const ownerId = world.skaters[replayEditId]?.id;
    const puck = ownerId !== undefined && edit.puck.owner === ownerId;
    openReplayGesture({
      kind: "skater",
      index: replayEditId,
      x0: body.x,
      z0: body.z,
      x1: body.x,
      z1: body.z,
      yaw0: body.yaw,
      yaw1: body.yaw,
      puck,
      px0: edit.puck.x,
      pz0: edit.puck.z,
      px1: edit.puck.x,
      pz1: edit.puck.z,
    });
    if (stickAim) body.yaw = Math.atan2(-stickAim.dx, -stickAim.dz || 0);
    else if (arrowAim)
      body.yaw = turnToward(body.yaw, arrowAim.dx, arrowAim.dz, REPLAY_YAW_RATE, dt);
    if (step) {
      body.x += step.dx;
      body.z += step.dz;
      if (puck) {
        edit.puck.x += step.dx;
        edit.puck.z += step.dz;
      }
    }
    syncReplayGesture();
    return;
  }
  if (!step) return;
  openReplayGesture({
    kind: "mark",
    x0: world.replayCam.lx,
    z0: world.replayCam.lz,
    x1: world.replayCam.lx,
    z1: world.replayCam.lz,
  });
  replayLock = { kind: "free" };
  replayTrackPuck = false;
  world.replayCam.lx += step.dx;
  world.replayCam.lz += step.dz;
  clampReplayMark();
  replayMarkMoved = true;
  syncReplayGesture();
}

function replayScrubNow(act: Actions): ReplayScrub | null {
  if (act.ltDown) return "lt";
  if (act.rtDown) return "rt";
  if (act.lbDown) return "lb";
  if (act.rbDown) return "rb";
  return null;
}

function pauseReplayRate(act: Actions): number {
  const scrub = replayScrubNow(act);
  if (replayScrub && replayScrub !== scrub && replayScrub !== "rt") world.replayPlaying = false;
  replayScrub = scrub;
  if (scrub === "lt") return -3.4;
  if (scrub === "rt") return 3.4;
  if (scrub === "lb") return -0.28;
  if (scrub === "rb") return 0.28;
  if (replayShuttle !== 0) {
    world.replayPlaying = false;
    return replayShuttle;
  }
  return world.replayPlaying ? 1 : 0;
}

let transportSnap = "0:0";
const transportListeners = new Set<() => void>();

function refreshTransportSnap(): void {
  const atEnd =
    world.replayKind === "pause" && replayPlay.length > 1 && world.replayT >= replaySpan() - 1e-4;
  const showPause = world.replayPlaying && replayShuttle === 0 && !atEnd;
  const next = `${replayShuttle}:${showPause ? 1 : 0}`;
  if (next === transportSnap) return;
  transportSnap = next;
  for (const fn of transportListeners) fn();
}

/** `rate:1` while the transport icon is pause. Rate is 0 when no shuttle button is held. */
export function replayTransportSnap(): string {
  return transportSnap;
}

export function subscribeReplayTransport(listener: () => void): () => void {
  transportListeners.add(listener);
  return () => {
    transportListeners.delete(listener);
  };
}

/** Hold a replay-viewer shuttle rate. Release with the same rate. */
export function pressReplayShuttle(rate: number): void {
  if (world.replayKind !== "pause" || replayFrameLock) return;
  replayShuttle = rate;
  world.replayPlaying = false;
  refreshTransportSnap();
}

export function releaseReplayShuttle(rate: number): void {
  if (replayShuttle !== rate) return;
  replayShuttle = 0;
  refreshTransportSnap();
}

/** Play/pause. Starting at the last frame begins again at the first, same as the viewer. */
export function toggleReplayTransport(): void {
  if (world.replayKind !== "pause" || replayFrameLock) return;
  replayShuttle = 0;
  const atEnd = replayPlay.length > 1 && world.replayT >= replaySpan() - 1e-4;
  if (world.replayPlaying && !atEnd) {
    world.replayPlaying = false;
    refreshTransportSnap();
    return;
  }
  if (atEnd) {
    world.replayT = 0;
    world.replayHardCut = true;
    const first = replayPlay[0];
    if (first) applyReplaySnap(first);
    applyReplayLock();
    publishReplayPct();
  }
  world.replayPlaying = true;
  refreshTransportSnap();
}

function stepReplay(dt: number, act: Actions): void {
  if (!replayPlay.length) {
    endReplay();
    return;
  }
  if (world.replayKind === "pause") {
    if (act.viewPress || act.r3Edge) {
      endReplay();
      return;
    }
    if (!replayFrameLock && act.aEdge) world.replayPlaying = !world.replayPlaying;
    tickPauseReplayCam(dt, act);
    if (!replayFrameLock) {
      const rate = pauseReplayRate(act);
      const maxT = replaySpan();
      world.replayT = Math.max(0, Math.min(maxT, world.replayT + dt * rate));
    }
    if (replayFrameLock && replayEdit) {
      nudgeReplayEdit(dt, act);
      applyReplaySnap(replayEdit);
    } else {
      const i = Math.min(replayPlay.length - 1, Math.floor(world.replayT * 60));
      applyReplaySnap(replayPlay[i]!);
    }
    catchReplayMarkLock();
    applyReplayLock();
    publishReplayPct();
    refreshTransportSnap();
    return;
  }
  holdGoalBoards();
  if (act.aEdge || act.bEdge || act.xEdge || act.yEdge) {
    endReplay();
    return;
  }
  world.replayT += dt;
  const i = Math.min(replayPlay.length - 1, Math.floor(world.replayT * 60));
  applyReplaySnap(replayPlay[i]!);
  if (i >= replayPlay.length - 1) endReplay();
}

function scoredOnGoalie(): Skater | undefined {
  if (world.whistle !== "goal" || !world.goalSide) return undefined;
  const side: "home" | "away" = world.goalSide === "home" ? "away" : "home";
  return world.skaters.find((s) => s.kind === "goalie" && s.side === side);
}

function stepGoalieClear(dt: number): void {
  const g = scoredOnGoalie();
  if (!g || g.smashKind > 0) return;
  const t = world.stoppageT;
  const puck = world.puck;
  const out = attackDir(g.side);
  if (t < 0.55) {
    const dx = puck.x - g.x;
    const dz = puck.z - g.z;
    const d = Math.hypot(dx, dz) || 1;
    integrateSkater(g, dx / d, dz / d, Math.min(1, 0.35 + d * 0.55), false, dt);
    g.yaw = turnToward(g.yaw, dx, dz, 9, dt);
    g.coverPose = Math.max(g.coverPose, 0.42);
    g.stun = 0;
    return;
  }
  if (t < 0.95) {
    g.coverPose = Math.min(1, g.coverPose + dt * 2.8);
    g.vx *= Math.exp(-6 * dt);
    g.vz *= Math.exp(-6 * dt);
    g.x += g.vx * dt;
    g.z += g.vz * dt;
    collideSkater(g);
    const gp = goalieGlovePuck(g);
    const netSide = (defendDir(g.side) >= 0 ? 1 : -1) as 1 | -1;
    const reach = Math.hypot(puck.x - g.x, puck.z - g.z);
    const behind = puck.x * defendDir(g.side) > GOAL_LINE_X - 0.2;
    // Same distances tryPickup uses. In the net or not, a far glove does not take the puck.
    const maxReach = behind ? 1.28 : 1.02;
    if (reach > maxReach) return;
    if (segmentHitsCage(puck.x, puck.z, gp.x, gp.z)) return;
    const inNet = inCageVolume(puck.x, puck.z, Math.max(puck.y, 0), netSide);
    const gloveAlong = (gp.x - netSide * GOAL_LINE_X) * netSide;
    if (inNet && gloveAlong <= 0.02) return;
    if (goalieClaimBlocked()) return;
    noteUserPossession(g.id);
    puck.owner = g.id;
    puck.x = gp.x;
    puck.z = gp.z;
    puck.y = Math.max(0.16, gp.y * 0.45);
    puck.vx = 0;
    puck.vz = 0;
    puck.vy = 0;
    return;
  }
  if (t < 1.22) {
    if (puck.owner === g.id) {
      launchPuck(g, out * (8.2 + simRand() * 2.4), (simRand() - 0.5) * 4.2, 1.55);
      g.coverPose = 0.48;
    }
    return;
  }
  // Cover is updateCoverPose's. A floor in (0.08, 0.35) skipped every named
  // stance and left the procedural splay, which is not a saved pose.
  keepGoalieOffNet(g, true);
  const spot = goalieCreasePoint(g);
  const dx = spot.x - g.x;
  const dz = spot.z - g.z;
  const d = Math.hypot(dx, dz) || 1;
  integrateSkater(g, dx / d, dz / d, Math.min(0.72, d / 2.2), false, dt);
  g.yaw = turnToward(g.yaw, -Math.sin(faceYaw(g.side)), -Math.cos(faceYaw(g.side)), 5, dt);
}

function stepGoalPuck(dt: number): void {
  const puck = world.puck;
  const prevX = puck.x;
  const prevZ = puck.z;
  const prevY = puck.y;
  puck.x += puck.vx * dt;
  puck.z += puck.vz * dt;
  puck.y += puck.vy * dt;
  puck.vy -= 12 * dt;
  if (puck.y <= PUCK_Y) {
    puck.y = PUCK_Y;
    if (puck.vy < 0) puck.vy *= -0.22;
    if (Math.abs(puck.vy) < 0.35) puck.vy = 0;
  }
  puck.vx *= Math.exp(-0.55 * dt);
  puck.vz *= Math.exp(-0.55 * dt);
  holdMeshRest();
  bouncePuckCage(puck, prevX, prevZ, prevY);
  containPuckBoards(puck);
  holdMeshRest();
  dropInsideNet(puck, dt, prevX);
  // Shootout goals: once the puck is past the line, keep it inside the posts and depth.
  // Regular games already contain via the longer celebrate path.
  if (world.whistle === "goal" && shootoutLive()) {
    const scoring: 1 | -1 =
      world.goalSide === "home" ? world.homeAttack : (-world.homeAttack as 1 | -1);
    const mouth = scoring * GOAL_LINE_X;
    const along = (world.puck.x - mouth) * scoring;
    const hw = GOAL_W / 2 - 0.06;
    if (along > 0.04 && Math.abs(world.puck.z) > hw) {
      world.puck.z = Math.sign(world.puck.z || 1) * hw;
      const lim = shellAlongLimit(world.puck.z, Math.min(world.puck.y, GOAL_H));
      if (along > lim - 0.04) world.puck.x = mouth + scoring * Math.max(0.08, lim - 0.08);
      if (world.puck.vx * scoring > 0) world.puck.vx *= 0.15;
      world.puck.vz *= 0.15;
    }
  }
}

let goalPileX = 0;
let goalPileZ = 0;
let goalPileSet = false;

export type CheerPose = {
  kind: 0 | 1 | 2 | 3;
  hand: 0 | 1;
  straight: 0 | 1;
  mate: number;
};

const cheerSlots: CheerPose[] = [];

export function cheerFor(id: number): CheerPose | null {
  return cheerSlots[id] ?? null;
}

function skaterCheerLead(side: "home" | "away"): Skater | undefined {
  return world.skaters.find((s) => s.side === side && s.kind !== "goalie" && s.smashKind <= 0);
}

function goalCrew(side: "home" | "away"): Skater[] {
  const out: Skater[] = [];
  for (const s of world.skaters) {
    if (s.side !== side || s.kind === "goalie" || s.smashKind > 0) continue;
    out.push(s);
  }
  return out;
}

function assignGoalCheer(side: "home" | "away", scorerId: number): void {
  cheerSlots.length = 0;
  const ring = goalCrew(side).filter((s) => s.id !== world.userId);
  const n = ring.length;
  const user = world.skaters[world.userId];
  const userIn = !!user && user.side === side && user.kind !== "goalie" && user.smashKind <= 0;
  const kinds = new Array<number>(n).fill(-1);
  let at = 0;
  const placePair = (k: number): boolean => {
    if (at + 1 >= n) return false;
    kinds[at] = k;
    kinds[at + 1] = k;
    at += 2;
    return true;
  };
  const first = simRand() < 0.5 ? 0 : 1;
  const second = first === 0 ? 1 : 0;
  if (n >= 2) placePair(first);
  if (n >= 4 && n - at >= 2 && (n - at > 2 || simRand() < 0.45)) placePair(second);
  const soloA = simRand() < 0.5 ? 2 : 3;
  const soloB = soloA === 2 ? 3 : 2;
  let flip = simRand() < 0.5;
  while (at < n) {
    let k = flip ? soloA : soloB;
    flip = !flip;
    if (k === 2 && n < 3) k = 3;
    if (k === 3 && ring[at]!.id === scorerId) k = n >= 3 ? 2 : first;
    kinds[at] = k;
    at++;
  }
  if (n > 1) {
    const rot = Math.floor(simRand() * n);
    const spun = kinds.map((_, i) => kinds[(i + rot) % n]!);
    for (let i = 0; i < n; i++) kinds[i] = spun[i]!;
  }
  const pairStraight = new Map<number, 0 | 1>();
  for (let i = 0; i < n; i++) {
    const k = kinds[i]!;
    if (k !== 0 && k !== 1) continue;
    const prev = (i + n - 1) % n;
    const next = (i + 1) % n;
    const mateI = kinds[next] === k ? next : prev;
    if (kinds[mateI] !== k) continue;
    const a = ring[i]!.id;
    const b = ring[mateI]!.id;
    const key = a < b ? a * 32 + b : b * 32 + a;
    if (!pairStraight.has(key)) pairStraight.set(key, simRand() < 0.5 ? 1 : 0);
    cheerSlots[a] = {
      kind: k as 0 | 1,
      hand: simRand() < 0.5 ? 0 : 1,
      straight: pairStraight.get(key)!,
      mate: b,
    };
  }
  for (let i = 0; i < n; i++) {
    const id = ring[i]!.id;
    if (cheerSlots[id]) continue;
    let k = kinds[i]!;
    if ((k === 0 || k === 1) && n >= 3) k = 2;
    if (k === 3 && id === scorerId) k = n >= 3 ? 2 : 0;
    if (k === 2 && n < 3) k = id === scorerId ? 0 : 3;
    cheerSlots[id] = {
      kind: k as 0 | 1 | 2 | 3,
      hand: simRand() < 0.5 ? 0 : 1,
      straight: simRand() < 0.5 ? 1 : 0,
      mate: k === 3 ? scorerId : -1,
    };
  }
  if (userIn && user) {
    let partner: Skater | undefined;
    for (const s of ring) {
      const c = cheerSlots[s.id];
      if (c && c.mate < 0 && c.kind !== 2) {
        partner = s;
        break;
      }
    }
    if (partner) {
      const kind: 0 | 1 = simRand() < 0.5 ? 0 : 1;
      const straight: 0 | 1 = 0;
      cheerSlots[user.id] = {
        kind,
        hand: simRand() < 0.5 ? 0 : 1,
        straight,
        mate: partner.id,
      };
      cheerSlots[partner.id] = {
        kind,
        hand: simRand() < 0.5 ? 0 : 1,
        straight,
        mate: user.id,
      };
    } else if (user.id !== scorerId) {
      cheerSlots[user.id] = {
        kind: 3,
        hand: simRand() < 0.5 ? 0 : 1,
        straight: 0,
        mate: scorerId,
      };
    } else {
      cheerSlots[user.id] = {
        kind: simRand() < 0.5 ? 0 : 1,
        hand: simRand() < 0.5 ? 0 : 1,
        straight: simRand() < 0.5 ? 1 : 0,
        mate: ring[0]?.id ?? -1,
      };
    }
  }
  const ids = ring.map((s) => s.id);
  if (userIn && user) ids.push(user.id);
  const used = new Set(ids.map((id) => cheerSlots[id]?.kind));
  if (ids.length >= 3 && used.size < 2) {
    const id = ids[ids.length - 1]!;
    const cur = cheerSlots[id];
    if (cur) {
      let next: 0 | 1 | 2 | 3 = cur.kind === 0 ? 1 : cur.kind === 1 ? 0 : cur.kind === 2 ? 3 : 2;
      if (next === 3 && id === scorerId) next = 2;
      if (next === 2 && n < 3) next = cur.kind === 0 ? 1 : 0;
      cheerSlots[id] = {
        ...cur,
        kind: next,
        mate: next === 3 ? scorerId : next <= 1 ? cur.mate : -1,
      };
    }
  }
}

function packRadius(n: number): number {
  if (n <= 1) return 0.8;
  return 0.9 / (2 * Math.sin(Math.PI / n));
}

function spreadCheerPairs(mates: Skater[], base: { x: number; z: number }[]): void {
  const seen = new Set<number>();
  for (let i = 0; i < mates.length; i++) {
    const s = mates[i]!;
    const plan = cheerSlots[s.id];
    if (!plan || plan.mate < 0 || (plan.kind !== 0 && plan.kind !== 1)) continue;
    if (plan.mate === world.userId || seen.has(s.id)) continue;
    const j = mates.findIndex((m) => m.id === plan.mate);
    if (j < 0) continue;
    seen.add(s.id);
    seen.add(plan.mate);
    const want = plan.kind === 0 ? (plan.straight ? 0.78 : 0.74) : plan.straight ? 1.18 : 0.8;
    const ax0 = base[i]!.x;
    const az0 = base[i]!.z;
    const bx0 = base[j]!.x;
    const bz0 = base[j]!.z;
    const dx = bx0 - ax0;
    const dz = bz0 - az0;
    const d = Math.hypot(dx, dz) || 1;
    const mx = (ax0 + bx0) * 0.5;
    const mz = (az0 + bz0) * 0.5;
    const hx = (dx / d) * want * 0.5;
    const hz = (dz / d) * want * 0.5;
    base[i] = { x: mx - hx, z: mz - hz };
    base[j] = { x: mx + hx, z: mz + hz };
  }
}

const RAGE_STICK = 1.66;
const RAGE_HAND_X = 0.14;
const RAGE_HAND_Y = 1.2;
const RAGE_HAND_Z = 0.34;

type RagePiece = {
  on: boolean;
  x: number;
  y: number;
  z: number;
  rx: number;
  ry: number;
  rz: number;
  dx: number;
  dy: number;
  dz: number;
  vx: number;
  vy: number;
  vz: number;
  sx: number;
  sy: number;
  sz: number;
};

type StickRage = {
  id: number;
  kind: number;
  blade: RagePiece;
  shaft: RagePiece;
  /** Goal-line sign the smash aims at. Unset uses the skater's own net. */
  end?: 1 | -1;
};

let stickRages: StickRage[] = [];
type GoalRefCheck = { id: number; ref: Referee; done: boolean };
let goalRefChecks: GoalRefCheck[] = [];
let goalieRageId: number | null = null;
let goalieRageArmed = false;
let goalRageHold: "home" | "away" | null = null;
/** Ice spot of the puck when the offside whistle blew. The camera stays there. */
let offsideLook: { x: number; z: number } | null = null;

function clearGoalReactions(): void {
  stickRages = [];
  goalRefChecks = [];
  goalieRageId = null;
  goalieRageArmed = false;
  goalRageHold = null;
  offsideLook = null;
}

function goalReactionLive(): boolean {
  return stickRages.length > 0 || goalRefChecks.length > 0 || goalieRageId !== null;
}

function goalReactionSettled(): boolean {
  for (const rec of stickRages) {
    const s = world.skaters[rec.id];
    if (s && s.smashHit <= 0) return false;
  }
  for (const job of goalRefChecks) {
    if (!job.done) return false;
  }
  if (goalieRageId !== null) {
    const g = world.skaters[goalieRageId];
    if (!goalieRageArmed || !g || g.smashHit <= 0) return false;
  }
  return true;
}

function goalStoppageLimit(): number {
  if (getCpuScrimmageWatch() && world.whistle === "goal") return 0;
  if (world.whistle === "goal") return 4;
  if (world.whistle === "offside") return 1.25;
  return 3.2;
}

function goalRageBusy(id: number): boolean {
  if (goalieRageArmed && goalieRageId === id) return true;
  for (const rec of stickRages) if (rec.id === id) return true;
  for (const job of goalRefChecks) if (job.id === id) return true;
  return false;
}

function blankPiece(): RagePiece {
  return {
    on: false,
    x: 0,
    y: 0,
    z: 0,
    rx: 0,
    ry: 0,
    rz: 0,
    dx: 0,
    dy: 1,
    dz: 0,
    vx: 0,
    vy: 0,
    vz: 0,
    sx: 0,
    sy: 0,
    sz: 0,
  };
}

function rageSpot(
  kind: number,
  sideSign: number,
): { x: number; y: number; z: number; sx: number; sz: number } {
  const mouth = sideSign * GOAL_LINE_X;
  const into = -sideSign;
  const post = kind === 3 ? -1 : 1;
  if (kind === 1) {
    const z = post * 0.46;
    return { x: mouth, y: GOAL_H, z, sx: mouth + into * 1.16, sz: z + post * 0.7 };
  }
  const z = post * (GOAL_W / 2);
  return { x: mouth, y: GOAL_H * 0.58, z, sx: mouth + into * 1.06, sz: z + post * 0.62 };
}

function rageHand(s: Skater): { x: number; y: number; z: number } {
  const yaw = s.yaw;
  const fx = -Math.sin(yaw);
  const fz = -Math.cos(yaw);
  const rx = -Math.cos(yaw);
  const rz = Math.sin(yaw);
  return {
    x: s.x + RAGE_HAND_X * rx + RAGE_HAND_Z * fx,
    y: RAGE_HAND_Y,
    z: s.z + RAGE_HAND_X * rz + RAGE_HAND_Z * fz,
  };
}

function snapRage(): StickRage[] {
  return stickRages.map((rec) => ({
    id: rec.id,
    kind: rec.kind,
    blade: { ...rec.blade },
    shaft: { ...rec.shaft },
    end: rec.end,
  }));
}

function applyRage(r: StickRage[] | StickRage | null | undefined): void {
  if (!r) {
    stickRages = [];
    return;
  }
  const list = Array.isArray(r) ? r : [r];
  stickRages = list.map((rec) => ({
    id: rec.id,
    kind: rec.kind,
    blade: { ...rec.blade },
    shaft: { ...rec.shaft },
    end: rec.end,
  }));
}

/** Still stick-smash for the pose gallery. The skater's smash fields are already set. */
export function armStickRage(id: number): void {
  const s = world.skaters[id];
  if (!s || s.kind === "goalie" || s.smashKind <= 0) {
    stickRages = [];
    return;
  }
  stickRages = [{ id, kind: s.smashKind, blade: blankPiece(), shaft: blankPiece() }];
}

/** Crossbar or post the rage stick aims at. Kind 1 is the bar. */
export function rageIron(kind: number, side: "home" | "away"): { x: number; y: number; z: number } {
  const iron = rageSpot(kind <= 0 ? 1 : kind, defendDir(side));
  return { x: iron.x, y: iron.y, z: iron.z };
}

let rageGizmoDrag = false;

/** Pose-editor gizmo drag. The rage preview pauses so the wind-up still can be edited. */
export function setRageGizmoDrag(on: boolean): void {
  rageGizmoDrag = on;
}

export function rageGizmoDragOn(): boolean {
  return rageGizmoDrag;
}

export function rageDraw(id: number): {
  t: number;
  hit: number;
  toss: number;
  bar: boolean;
  ironX: number;
  ironY: number;
  ironZ: number;
  blade: RagePiece;
  shaft: RagePiece;
} | null {
  const rec = stickRages.find((one) => one.id === id);
  if (!rec) return null;
  const s = world.skaters[id];
  if (!s || s.kind === "goalie" || s.smashKind <= 0) return null;
  const iron = rageSpot(s.smashKind, rageEnd(s));
  const hit = s.smashHit > 0 ? s.smashHit : 0;
  return {
    t: s.smash,
    hit,
    toss: hit > 0 ? hit + 0.4 : 0,
    bar: s.smashKind === 1,
    ironX: iron.x,
    ironY: iron.y,
    ironZ: iron.z,
    blade: rec.blade,
    shaft: rec.shaft,
  };
}

function silenceForRage(s: Skater): void {
  s.celebrate = 0;
  s.windup = 0;
  s.follow = 0;
  s.poke = 0;
  s.deke = 0;
  s.hit = 0;
  s.stun = 0;
  s.struck = 0;
  s.dive = 0;
  s.tumble = 0;
  s.tumbleSpin = 0;
  s.coverPose = 0;
}

function armSkaterRage(s: Skater, kind: number): void {
  silenceForRage(s);
  s.smashKind = kind;
  s.smash = 0;
  // Same phase clock as the gallery. Contact is 0.7 s, not "when they arrive".
  s.smashHit = 0.7;
  stickRages.push({ id: s.id, kind, blade: blankPiece(), shaft: blankPiece() });
}

/** Net sign stored on a user smash. CPU rages keep defendDir. */
function rageEnd(s: Skater): number {
  const rec = stickRages.find((one) => one.id === s.id);
  return rec?.end === 1 || rec?.end === -1 ? rec.end : defendDir(s.side);
}

const USER_RAGE_REACH = 2;
/** A shorter B press still skips the goal whistle. A hold is the burst. */
const GOAL_B_TAP = 0.2;
let goalBHold = 0;

function segDist(x: number, z: number, x1: number, z1: number, x2: number, z2: number): number {
  const vx = x2 - x1;
  const vz = z2 - z1;
  const len2 = vx * vx + vz * vz || 1;
  let t = ((x - x1) * vx + (z - z1) * vz) / len2;
  if (t < 0) t = 0;
  else if (t > 1) t = 1;
  return Math.hypot(x - (x1 + vx * t), z - (z1 + vz * t));
}

/** Nearest post or crossbar on either net, in the ice plane. */
function nearestIron(x: number, z: number): { end: 1 | -1; kind: number; d: number } | null {
  let best: { end: 1 | -1; kind: number; d: number } | null = null;
  const hw = GOAL_W / 2;
  for (const end of [1, -1] as const) {
    const mouth = end * GOAL_LINE_X;
    for (const [kind, pz] of [
      [2, hw],
      [3, -hw],
    ] as const) {
      const d = Math.hypot(x - mouth, z - pz);
      if (!best || d < best.d) best = { end, kind, d };
    }
    const bar = segDist(x, z, mouth, -hw, mouth, hw);
    if (!best || bar < best.d - 0.05) best = { end, kind: 1, d: bar };
  }
  return best;
}

function clearOtherStickBreaks(keepId: number): void {
  stickRages = stickRages.filter((rec) => {
    if (rec.id === keepId) return true;
    const s = world.skaters[rec.id];
    if (s) {
      s.smashKind = 0;
      s.smash = 0;
      s.smashHit = 0;
    }
    return false;
  });
  if (goalieRageId !== null && goalieRageId !== keepId) {
    const g = world.skaters[goalieRageId];
    if (g) {
      g.smashKind = 0;
      g.smash = 0;
      g.smashHit = 0;
    }
    goalieRageId = null;
    goalieRageArmed = false;
  }
}

/** X during a goal whistle, within USER_RAGE_REACH of a post or the bar. A home goal does not arm it. */
function tryUserGoalRage(user: Skater): void {
  if (
    world.whistle !== "goal" ||
    world.goalSide === "home" ||
    user.smashKind > 0 ||
    heldBody(user.id)
  )
    return;
  const iron = nearestIron(user.x, user.z);
  if (!iron || iron.d > USER_RAGE_REACH) return;
  clearOtherStickBreaks(user.id);
  armSkaterRage(user, user.kind === "goalie" ? 1 : iron.kind);
  const rec = stickRages.find((one) => one.id === user.id);
  if (rec) rec.end = iron.end;
}

function stepGoalWhistleRage(user: Skater, act: Actions): boolean {
  if (world.whistle !== "goal") return false;
  if (user.smashKind <= 0) {
    if (!act.xEdge) return false;
    tryUserGoalRage(user);
  }
  if (user.smashKind <= 0) return false;
  return checkedCyclePose(user.struck, user.tumble) !== null;
}

/** Same dive as live play. RT, or RB on Wings. Goalies stay up. */
function stepGoalWhistleDive(user: Skater, act: Actions): void {
  if (user.kind === "goalie") return;
  const wings = useGame.getState().controlProfile === "wings";
  const diveDown = wings ? act.rbDown : act.rtDown;
  const diveEdge = wings ? act.rbEdge : act.rtEdge;
  if (diveEdge && world.puck.owner !== user.id && user.dive <= 0) {
    user.poke = 0.52;
    user.dive = 1.5;
  } else if (user.dive > 1 && !diveDown) user.dive = 0.95;
}

function rageKindFor(s: Skater, n: number): number {
  const post = s.z >= 0 ? 2 : 3;
  const other = post === 2 ? 3 : 2;
  if (n % 3 === 2) return 1;
  return n % 2 === 0 ? post : other;
}

function nearestOpenRef(s: Skater, taken: Set<Referee>): Referee | null {
  let best: Referee | null = null;
  let bestD = Infinity;
  for (const r of refsOnIce()) {
    if (taken.has(r) || r.struck > 0.45) continue;
    const d = Math.hypot(r.x - s.x, r.z - s.z);
    if (d < bestD) {
      bestD = d;
      best = r;
    }
  }
  return best;
}

function beginGoalReactions(scoredOn: "home" | "away"): void {
  const kept = stickRages.filter((rec) => {
    const s = world.skaters[rec.id];
    return !!s && s.id === world.userId && s.side === scoredOn;
  });
  clearGoalReactions();
  stickRages = kept;
  for (const s of world.skaters) {
    if (s.side === scoredOn) continue;
    s.smashKind = 0;
    s.smash = 0;
    s.smashHit = 0;
  }
  const userId = world.userId;
  const eligible = (s: Skater) =>
    s.side === scoredOn && s.id !== userId && s.tumble === 0 && s.struck <= 0.45 && !heldBody(s.id);
  const mouth = defendDir(scoredOn) * GOAL_LINE_X;
  const skaters = world.skaters
    .filter((s) => s.kind !== "goalie" && eligible(s))
    .sort((a, b) => Math.hypot(a.x - mouth, a.z) - Math.hypot(b.x - mouth, b.z));
  const userBreaking = kept.length > 0;
  const breaker = userBreaking ? undefined : skaters[0];
  // The scored-on goalie is not armed. A static goalieRage1 still, if one shows, is the named pose.
  if (breaker) armSkaterRage(breaker, rageKindFor(breaker, 0));
  const canCheck = useGame.getState().checkRefs && refsOnIce().some((r) => r.struck <= 0.45);
  if (!canCheck) return;
  const checker = skaters.find((s) => s !== breaker);
  if (!checker) return;
  const ref = nearestOpenRef(checker, new Set());
  if (!ref) return;
  silenceForRage(checker);
  goalRefChecks.push({ id: checker.id, ref, done: false });
}

function kickPiece(
  p: RagePiece,
  x: number,
  y: number,
  z: number,
  dx: number,
  dy: number,
  dz: number,
  vx: number,
  vy: number,
  vz: number,
): void {
  p.on = true;
  p.x = x;
  p.y = y;
  p.z = z;
  p.dx = dx;
  p.dy = dy;
  p.dz = dz;
  p.vx = vx;
  p.vy = vy;
  p.vz = vz;
  p.rx = 0;
  p.ry = 0;
  p.rz = 0;
  p.sx = (simRand() - 0.5) * 16;
  p.sy = (simRand() - 0.5) * 14;
  p.sz = (simRand() - 0.5) * 16;
}

function stepRagePiece(p: RagePiece, dt: number): void {
  if (!p.on) return;
  p.vy -= 11 * dt;
  p.x += p.vx * dt;
  p.y += p.vy * dt;
  p.z += p.vz * dt;
  p.rx += p.sx * dt;
  p.ry += p.sy * dt;
  p.rz += p.sz * dt;
  if (p.y < 0.05) {
    p.y = 0.05;
    if (p.vy < 0) p.vy *= -0.32;
    p.vx *= Math.exp(-1.6 * dt);
    p.vz *= Math.exp(-1.6 * dt);
    p.sx *= Math.exp(-1.2 * dt);
    p.sy *= Math.exp(-1.2 * dt);
    p.sz *= Math.exp(-1.2 * dt);
    if (Math.abs(p.vy) < 0.35) p.vy = 0;
  }
  const ice = resolveRink(p.x, p.z, 0.08);
  if (ice.hit && p.y < wallTop(ice.nx, ice.nz, ice.x, ice.z)) {
    p.x = ice.x;
    p.z = ice.z;
    const b = bounce(p.vx, p.vz, ice.nx, ice.nz, 0.3);
    p.vx = b.vx;
    p.vz = b.vz;
  }
}

function stepRageApproach(s: Skater, dt: number): void {
  // A check has to play out. The rage steer used to keep running, and the
  // stoppage loop skips these bodies, so struck never fell and the next check missed.
  if (checkedCyclePose(s.struck, s.tumble)) {
    if (s.kind === "goalie") decayGoalieDown(s, dt);
    else {
      if (s.stun > 0) s.stun = Math.max(0, s.stun - dt);
      if (s.struck > 0) s.struck = Math.max(0, s.struck - dt);
      syncCheckCycle(s);
    }
    s.vx *= Math.exp(-3 * dt);
    s.vz *= Math.exp(-3 * dt);
    s.x += s.vx * dt;
    s.z += s.vz * dt;
    return;
  }
  s.smash += dt;
  s.poke = 0;
  s.windup = 0;
  s.follow = 0;
  const iron = rageSpot(s.smashKind, rageEnd(s));
  const dx = iron.sx - s.x;
  const dz = iron.sz - s.z;
  const d = Math.hypot(dx, dz) || 1;
  const goalie = s.kind === "goalie";
  const near = goalie ? 0.75 : 0.42;
  const late = goalie ? 0.85 : 1.7;
  const lateD = goalie ? 1.2 : 0.95;
  if (s.smashHit <= 0 && (d < near || (s.smash > late && d < lateD))) {
    s.smashHit = Math.max(0.8, s.smash + 0.52);
  }
  const hold = goalie ? 0.55 : 0.32;
  if (d > hold && (s.smashHit <= 0 || s.smash < s.smashHit)) {
    integrateSkater(s, dx / d, dz / d, 1, false, dt);
  } else {
    s.vx *= Math.exp(-8 * dt);
    s.vz *= Math.exp(-8 * dt);
    s.x += s.vx * dt;
    s.z += s.vz * dt;
    collideSkater(s);
    stepStride(s, dt, Math.hypot(s.vx, s.vz));
  }
  s.yaw = turnToward(s.yaw, iron.x - s.x, iron.z - s.z, 12, dt);
}

function launchRagePieces(s: Skater, rec: StickRage): void {
  const iron = rageSpot(s.smashKind, rageEnd(s));
  const hand = rageHand(s);
  const bdx = hand.x - iron.x;
  const bdy = hand.y - iron.y;
  const bdz = hand.z - iron.z;
  const reach = Math.hypot(bdx, bdy, bdz) || 1;
  const maxReach = RAGE_STICK * 0.9;
  let bx = iron.x;
  let by = iron.y;
  let bz = iron.z;
  if (reach > maxReach) {
    const sc = maxReach / reach;
    bx = hand.x - bdx * sc;
    by = hand.y - bdy * sc;
    bz = hand.z - bdz * sc;
  }
  const dlen = Math.hypot(hand.x - bx, hand.y - by, hand.z - bz) || 1;
  const dir = { x: (hand.x - bx) / dlen, y: (hand.y - by) / dlen, z: (hand.z - bz) / dlen };
  const h = heading(s.yaw);
  const post = s.smashKind === 3 ? -1 : 1;
  if (!rec.blade.on && s.smashHit > 0 && s.smash >= s.smashHit) {
    kickPiece(
      rec.blade,
      bx,
      by,
      bz,
      dir.x,
      dir.y,
      dir.z,
      -h.fx * (3.4 + simRand() * 1.8) + post * h.fz * 1.4,
      3.6 + simRand() * 1.6,
      -h.fz * (3.4 + simRand() * 1.8) - post * h.fx * 1.4,
    );
  }
  if (!rec.shaft.on && s.smashHit > 0 && s.smash >= s.smashHit + 0.4) {
    kickPiece(
      rec.shaft,
      bx + dir.x * RAGE_STICK * 0.75,
      by + dir.y * RAGE_STICK * 0.75,
      bz + dir.z * RAGE_STICK * 0.75,
      dir.x,
      dir.y,
      dir.z,
      -h.fx * (5.2 + simRand() * 1.6) - post * h.fz * 1.8,
      4.4 + simRand() * 1.4,
      -h.fz * (5.2 + simRand() * 1.6) + post * h.fx * 1.8,
    );
  }
}

function stepStickRage(dt: number): void {
  for (const rec of stickRages) {
    const s = world.skaters[rec.id];
    if (!s || s.smashKind <= 0) continue;
    if (s.id === world.userId) {
      if (checkedCyclePose(s.struck, s.tumble)) stepRageApproach(s, dt);
      else s.smash += dt;
      if (s.kind === "goalie") continue;
      stepRagePiece(rec.blade, dt);
      stepRagePiece(rec.shaft, dt);
      launchRagePieces(s, rec);
      continue;
    }
    stepRageApproach(s, dt);
    if (s.kind === "goalie") continue;
    stepRagePiece(rec.blade, dt);
    stepRagePiece(rec.shaft, dt);
    launchRagePieces(s, rec);
  }
}

/**
 * Gallery and pose-editor clock. Live play keeps stepStickRage / stepGoalieRage.
 * Advances smash only. Does not skate the player. Loops after the break.
 */
/** Held rage stills do not advance. Live smash uses stepStickRage and stepGoalieRage. */
export function stepRagePreview(_dt: number): void {}

function stepGoalieRage(_dt: number): void {
  // Do not set smashKind, smash, or smashHit. That clock was the post-goal goalie flail.
}

function stepGoalRefChecks(dt: number): void {
  for (const job of goalRefChecks) {
    const s = world.skaters[job.id];
    if (!s) continue;
    if (job.done) {
      s.vx *= Math.exp(-6 * dt);
      s.vz *= Math.exp(-6 * dt);
      s.x += s.vx * dt;
      s.z += s.vz * dt;
      collideSkater(s);
      continue;
    }
    const r = job.ref;
    if (r.struck > 0.45) {
      job.done = true;
      continue;
    }
    const dx = r.x - s.x;
    const dz = r.z - s.z;
    const d = Math.hypot(dx, dz) || 1;
    s.yaw = turnToward(s.yaw, dx, dz, 14, dt);
    if (d < 1.35) {
      const { fx, fz } = heading(s.yaw);
      s.hit = Math.max(s.hit, 0.48);
      layDownRef(r, fx, fz, s.vx, s.vz, s);
      job.done = true;
      s.vx *= 0.25;
      s.vz *= 0.25;
    } else {
      if (d < 2.6) s.hit = Math.max(s.hit, 0.42);
      integrateSkater(s, dx / d, dz / d, 1, d > 6, dt);
    }
  }
}

function stepGoalReactions(dt: number): void {
  if (goalRageHold && world.stoppageT >= 0.5) {
    const side = goalRageHold;
    beginGoalReactions(side);
  }
  stepGoalieRage(dt);
  stepGoalRefChecks(dt);
}

function stepGoalCelebrate(dt: number): void {
  const scorer = world.lastShooter !== null ? world.skaters[world.lastShooter] : undefined;
  if (!scorer) return;
  const side = scorer.side;
  const user = world.skaters[world.userId];
  const userLeads = !!user && user.side === side && user.kind !== "goalie";
  let lead = userLeads && user ? user : scorer;
  if (lead.kind === "goalie") {
    const mate = skaterCheerLead(side);
    if (mate) lead = mate;
  }
  for (const s of world.skaters) {
    if (s.kind !== "goalie" || s.side !== side || s.celebrate <= 0) continue;
    if (world.whistle !== "goal") continue;
    s.celebrate = Math.max(0, s.celebrate - dt);
    s.coverPose = 0;
    s.vx *= Math.exp(-8 * dt);
    s.vz *= Math.exp(-8 * dt);
    s.x += s.vx * dt;
    s.z += s.vz * dt;
    const atk = attackDir(s.side);
    s.yaw = turnToward(s.yaw, atk, 0, 7, dt);
    collideSkater(s);
  }
  if (world.stoppageT < 0.5) goalPileSet = false;
  else if (!goalPileSet) {
    goalPileX = lead.x;
    goalPileZ = lead.z;
    goalPileSet = true;
  }
  const forming = world.stoppageT < 0.5;
  const ax = forming ? lead.x : goalPileX;
  const az = forming ? lead.z : goalPileZ;
  const mates: Skater[] = [];
  for (const s of world.skaters) {
    if (s.kind === "goalie" || s.side !== side) continue;
    if (world.whistle === "goal" && s.celebrate > 0) s.celebrate = Math.max(0, s.celebrate - dt);
    if (s.id === world.userId) continue;
    mates.push(s);
  }
  const n = mates.length;
  const lsp = Math.hypot(lead.vx, lead.vz);
  const ring = forming ? 1.05 : packRadius(n);
  const spots: { x: number; z: number }[] = [];
  for (let i = 0; i < n; i++) {
    const ang = n > 0 ? (i / n) * Math.PI * 2 + 0.55 : 0;
    spots.push({ x: ax + Math.cos(ang) * ring, z: az + Math.sin(ang) * ring });
  }
  if (!forming) spreadCheerPairs(mates, spots);
  let i = 0;
  for (const s of mates) {
    const spot = spots[i]!;
    i++;
    if (forming && s.id === lead.id) {
      s.vx *= Math.exp(-2.2 * dt);
      s.vz *= Math.exp(-2.2 * dt);
      s.x += s.vx * dt;
      s.z += s.vz * dt;
      collideSkater(s);
      continue;
    }
    if (s.celebrate <= 0.05 && world.whistle === "goal") {
      const ox = s.x - ax;
      const oz = s.z - az;
      const od = Math.hypot(ox, oz) || 1;
      integrateSkater(s, ox / od, oz / od, od > 7 ? 0.12 : 0.7, false, dt);
      continue;
    }
    const tx = spot.x;
    const tz = spot.z;
    const dx = tx - s.x;
    const dz = tz - s.z;
    const d = Math.hypot(dx, dz) || 1;
    let dirx = dx / d;
    let dirz = dz / d;
    if (forming && lsp > 1.5 && d < 2.2) {
      dirx = dirx * 0.3 + (lead.vx / lsp) * 0.7;
      dirz = dirz * 0.3 + (lead.vz / lsp) * 0.7;
      const dl = Math.hypot(dirx, dirz) || 1;
      dirx /= dl;
      dirz /= dl;
    }
    const mag = forming
      ? d < 0.28 && lsp < 1
        ? 0.04
        : 1
      : d < 0.22
        ? 0.02
        : d < 1.6
          ? 0.48
          : 0.86;
    integrateSkater(s, dirx, dirz, mag, forming, dt);
    const plan = cheerSlots[s.id];
    const mate = plan && plan.mate >= 0 ? world.skaters[plan.mate] : undefined;
    const faceMate =
      !forming && !!mate && d < 3.2 && (plan!.kind === 0 || plan!.kind === 1 || plan!.kind === 3);
    if (faceMate && mate) s.yaw = turnToward(s.yaw, mate.x - s.x, mate.z - s.z, 8, dt);
    else if (d < 3.2) s.yaw = turnToward(s.yaw, ax - s.x, az - s.z, 8, dt);
  }
}

function clearBackskate(): void {
  for (const s of world.skaters) s.backskate = false;
}

function applyBackskate(user: Skater, act: Actions): void {
  user.backskate = false;
  if (!act.lbDown || user.dive > 0 || world.faceoff) return;
  user.backskate = true;
  lockBackskateYaw(user);
}

function skillSector(x: number, y: number): "neutral" | "up" | SkillSide {
  const mag = Math.hypot(x, y);
  if (mag < SKILL_STICK_DZ) return "neutral";
  const ny = y / mag;
  const nx = x / mag;
  if (ny >= 0.78) return "up";
  if (ny <= -0.7) return "down";
  if (nx >= 0.2) return "fore";
  if (nx <= -0.2) return "back";
  return ny >= 0 ? "up" : "down";
}

function skillForeRoll(x: number, y: number): number {
  const mag = Math.hypot(x, y) || 1;
  const ny = y / mag;
  if (ny >= 0) return 0;
  return Math.max(0, Math.min(1, -ny / 0.7));
}

function skillDownDepth(x: number, y: number): number {
  const mag = Math.hypot(x, y) || 1;
  const ny = y / mag;
  return Math.max(0, Math.min(1, (-ny - 0.7) / 0.3));
}

function seatUserPuck(user: Skater): void {
  if (world.puck.owner !== user.id || user.kind === "goalie") return;
  const blade = stickBlade(user);
  world.puck.x = blade.x;
  world.puck.z = blade.z;
  world.puck.y = PUCK_Y;
  world.puck.vx = user.vx;
  world.puck.vz = user.vz;
  world.puck.vy = 0;
}

function skillPullFor(sec: SkillSide | "up" | "neutral", x: number, prev: number): number {
  if (sec === "back" || (sec === "down" && x < -0.12)) return 1;
  if (sec === "fore") return -1;
  if (sec === "down" && x > 0.12) return 0;
  return prev;
}

function noteSkillLoad(user: Skater, x: number, y: number, sec: SkillSide): void {
  skillG.side = sec;
  if (sec === "fore") skillG.roll = Math.max(skillG.roll, skillForeRoll(x, y));
  if (sec === "down") {
    skillG.slap = true;
    skillG.down = Math.max(skillG.down, skillDownDepth(x, y));
  }
  user.stickPull = skillPullFor(sec, x, user.stickPull);
  if (user.stickPull > 0.5 || sec === "back") user.windup = 0;
  else if (skillG.slap) user.windup = Math.max(0.7, Math.min(1, 0.62 + skillG.down * 0.38));
  else user.windup = 0;
  seatUserPuck(user);
}

function skillRelease(user: Skater): ShotRelease {
  const spd = Math.hypot(user.vx, user.vz);
  const locked =
    user.id === world.userId &&
    windupLockedBackhand !== null &&
    user.windup > 0.04 &&
    !world.windupCancel;
  const onBack = locked
    ? windupLockedBackhand === true
    : user.stickPull > 0.5 || skillG.side === "back" || puckOnBackhand(user);
  if (onBack) return { kind: "backhand", mph: backhandMph(spd) };
  if (skillG.slap || skillG.side === "down")
    return { kind: "slap", mph: slapMph(skillG.down, spd) };
  if (skillG.side === "fore") return { kind: "wrist", mph: wristMph(skillG.roll, spd) };
  return { kind: "snap", mph: snapMph(spd) };
}

/** Forehand is −1 (local −X). Backhand is +1 (local +X). Down and up are not the hold. */
function aimedDekeSide(sec: SkillSide | "up" | "neutral"): -1 | 1 | 0 {
  if (sec === "fore") return -1;
  if (sec === "back") return 1;
  return 0;
}

function stepSkillStick(user: Skater, act: Actions, allowShot: boolean): { loading: boolean } {
  if (skillHitPush || skillPokePush) {
    if (user.stickPull !== 0) user.stickPull = 0;
    freshSkillGesture();
    clearSkillProtect();
    return { loading: false };
  }
  if (
    useGame.getState().controlProfile !== "stick" ||
    user.kind === "goalie" ||
    world.puck.owner !== user.id
  ) {
    if (user.stickPull !== 0) user.stickPull = 0;
    freshSkillGesture();
    clearSkillProtect();
    return { loading: false };
  }
  const x = act.aimX;
  const y = act.aimY;
  const sec = skillSector(x, y);
  const side = aimedDekeSide(sec);
  if (sec === "neutral") {
    freshSkillGesture();
    if (user.stickPull !== 0) user.stickPull = 0;
    return { loading: false };
  }
  if (skillG.cancel) {
    user.windup = 0;
    user.stickPull = 0;
    return { loading: false };
  }
  if (act.bEdge) {
    skillG.cancel = true;
    skillG.fired = true;
    user.windup = 0;
    user.stickPull = 0;
    world.shotWindupT = 0;
    return { loading: false };
  }
  if (act.xDown) {
    if (sec === "up") skillG.fired = true;
    else {
      if (side !== 0) holdSkillProtect(side);
      noteSkillLoad(user, x, y, sec);
    }
    return { loading: false };
  }
  if (sec === "up") {
    seatUserPuck(user);
    const shotWait = useGame.getState().clockMode === "drill" ? 0.02 : 0.25;
    if (
      allowShot &&
      !skillG.fired &&
      !world.windupCancel &&
      world.time - world.lastShoot > shotWait
    ) {
      const release = skillRelease(user);
      if (release.kind === "slap") user.windup = Math.max(user.windup, 0.72);
      const aim = shotAim(act);
      doShot(user, aim.mx, aim.my, release.kind === "slap", world.shotWindupT, release);
      skillG.fired = true;
    } else if (sec === "up") {
      skillG.fired = true;
    }
    return { loading: true };
  }
  if (side !== 0) holdSkillProtect(side);
  noteSkillLoad(user, x, y, sec);
  return { loading: true };
}

/**
 * Game and roller keep skating between periods and after the final buzzer.
 * Chasing, possession, and offensive-zone holds stay off until the next faceoff or reset.
 */
/** One user pass or shot is still open after the buzzer. CPU carriers are already loose. */
let periodEndUserPlay = false;

function periodEndUserPlayOk(s: Skater): boolean {
  return periodEndUserPlay && s.id === world.userId;
}

/** Drop a CPU puck in place. Leave the user's puck so one pass or shot can finish. */
function settlePeriodEndPuck(): void {
  const id = world.puck.owner;
  const holder = id !== null ? world.skaters[id] : undefined;
  if (!holder || holder.id === world.userId) {
    periodEndUserPlay = !!holder && holder.id === world.userId;
    return;
  }
  periodEndUserPlay = false;
  const sp = Math.hypot(holder.vx, holder.vz);
  const cap = 0.35;
  const k = sp > cap ? cap / sp : 1;
  world.puck.owner = null;
  world.puck.vx = holder.vx * k;
  world.puck.vz = holder.vz * k;
  world.puck.vy = 0;
  const ui = useGame.getState();
  if (ui.hasPuck) ui.setHasPuck(false);
}

export function periodEndLive(): boolean {
  const mode = useGame.getState().clockMode;
  if (mode !== "game" && mode !== "roller") return false;
  return world.periodEndT > 0 || world.periodOver;
}

/** Center ice while a period end or the final celebration is live. */
export function periodEndLook(): { x: number; y: number; z: number } | null {
  if (!periodEndLive()) return null;
  return { x: 0, y: 0.55, z: 0 };
}

function shootoutGoalCount(side: "home" | "away"): number {
  const so = world.shootout;
  if (!so) return 0;
  let n = 0;
  for (const a of so.attempts) if (a.side === side && a.result === "goal") n++;
  return n;
}

function shootoutFocusBody(kind: "skater" | "goalie", side: "home" | "away"): Skater | undefined {
  const so = world.shootout;
  if (kind === "skater" && so && so.shooterId >= 0) {
    const shooter = world.skaters[so.shooterId];
    if (shooter && shooter.side === side && shooter.kind !== "goalie") return shooter;
  }
  return world.skaters.find(
    (s) => s.side === side && (kind === "goalie" ? s.kind === "goalie" : s.kind !== "goalie"),
  );
}

/**
 * After a shootout attempt, look at the shooter on a goal and the defending goalie on a miss.
 * After the series, look at the winner the same way when that last play decided it.
 */
export function shootoutFocusLook(): { x: number; y: number; z: number } | null {
  const so = world.shootout;
  if (!so || (so.phase !== "result" && so.phase !== "done")) return null;
  const attempt = so.attempts[so.attempts.length - 1];
  if (!attempt?.result) return null;
  let kind: "skater" | "goalie" = attempt.result === "goal" ? "skater" : "goalie";
  let side: "home" | "away" =
    attempt.result === "goal" ? attempt.side : attempt.side === "home" ? "away" : "home";
  if (so.phase === "done") {
    const home = shootoutGoalCount("home");
    const away = shootoutGoalCount("away");
    const winner: "home" | "away" | null = home > away ? "home" : away > home ? "away" : null;
    if (!winner) return null;
    const saveWon = attempt.result === "save" && attempt.side !== winner;
    kind = saveWon ? "goalie" : "skater";
    side = winner;
  }
  const focus = shootoutFocusBody(kind, side);
  if (!focus) return null;
  return { x: focus.x, y: 1.05, z: focus.z };
}

/** Credited scorer, then the last shooter. Chest height matches the old user look. */
function goalScorerCam(): Skater | undefined {
  if (world.lastShooter === null) return undefined;
  return world.skaters[world.lastShooter];
}

/**
 * A goal whistle follows the scorer. An offside whistle stays on the ice spot
 * where the puck was when the whistle blew.
 */
export function whistleUserLook(): { x: number; y: number; z: number } | null {
  if (world.replay) return null;
  if (world.whistle === "offside") {
    if (!offsideLook) offsideLook = { x: world.puck.x, z: world.puck.z };
    return { x: offsideLook.x, y: 0.55, z: offsideLook.z };
  }
  offsideLook = null;
  if (world.whistle !== "goal") return null;
  const scorer = goalScorerCam();
  if (scorer) return { x: scorer.x, y: 1.05, z: scorer.z };
  if (getCpuScrimmageWatch()) {
    const holder = world.puck.owner !== null ? world.skaters[world.puck.owner] : undefined;
    const cpu = holder ?? world.skaters.find((p) => p.side === "away" && p.kind !== "goalie");
    if (cpu) return { x: cpu.x, y: 1.05, z: cpu.z };
    return { x: world.puck.x, y: 0.55, z: world.puck.z };
  }
  const s = world.userId >= 0 ? world.skaters[world.userId] : undefined;
  if (!s) return null;
  return { x: s.x, y: 1.05, z: s.z };
}

function winnerSide(): "home" | "away" | null {
  const ui = useGame.getState();
  if (ui.homeScore > ui.awayScore) return "home";
  if (ui.awayScore > ui.homeScore) return "away";
  return null;
}

function armMatchCelebrate(): void {
  matchEndHold = MATCH_END_HOLD;
  const winner = winnerSide();
  if (!winner) return;
  for (const s of world.skaters) {
    if (s.side === winner) s.celebrate = MATCH_END_HOLD + 8;
  }
}

/** Sudden-death goal. Same ending as the final buzzer: no faceoff, then the match celebration. */
function endOvertimeMatch(): void {
  overtimeWinner = false;
  if (world.periodOver) return;
  world.periodOver = true;
  world.stoppage = false;
  world.whistle = null;
  clearDelayedOffside();
  const ui = useGame.getState();
  ui.setPeriodOver(true);
  ui.setWhistle(null);
  if (ui.homeScore > ui.awayScore) armCpuKitCycle();
  armMatchCelebrate();
  settlePeriodEndPuck();
}

function stepMatchEnd(dt: number): void {
  if (matchEndHold <= 0 || !world.periodOver) return;
  const mode = useGame.getState().clockMode;
  if (mode !== "game" && mode !== "roller") {
    matchEndHold = 0;
    return;
  }
  matchEndHold = Math.max(0, matchEndHold - clockDt(dt));
  if (matchEndHold <= 0 && !useGame.getState().paused) resetWorld({ keepReplay: true });
}

const SHOOTOUT_APPROACH_S = 0.85;
const SHOOTOUT_FLIGHT_S = 0.4;
const SHOOTOUT_RESULT_S = 0.7;
/** Skate, dive, and check after a user shootout goal. Crowd cheer stays on its own clock. */
const SHOOTOUT_USER_CHEER_S = 3;
const SHOOTOUT_TRY_CHEER_S = 2;
const SHOOTOUT_WIN_CHEER_S = 5;

let shootoutRoll: (() => boolean) | null = null;

/** Tests pin each shootout attempt. Passing null uses the skill roll again. */
export function setShootoutRoll(fn: (() => boolean) | null): void {
  shootoutRoll = fn;
}

function otLineupFrom(base: Lineup): Lineup {
  const g = base.g > 0 ? 1 : 0;
  const availableSkaters = base.d + base.o;
  if (availableSkaters <= 0) return { g, d: 0, o: 0 };
  const want = Math.min(3, availableSkaters);
  let d = Math.min(1, base.d, want);
  let o = Math.min(2, base.o, want - d);
  let remain = want - (d + o);
  if (remain > 0) {
    const extraD = Math.min(remain, Math.max(0, base.d - d));
    d += extraD;
    o += remain - extraD;
  }
  return { g, d, o };
}

function regOtIce(): boolean {
  const ui = useGame.getState();
  if (world.shootout) return false;
  if (ui.clockMode === "game") return ui.otFormat === "reg" && world.period > GAME_PERIODS;
  if (ui.clockMode === "roller")
    return ui.rollerOtFormat === "reg" && world.period > ROLLER_PERIODS;
  return false;
}

function clearShootout(): void {
  const ui = useGame.getState();
  if (ui.clockMode !== "shootout") shootoutRoll = null;
  const had = world.shootout !== null || ui.shootout !== null;
  world.shootout = null;
  if (had) ui.setShootout(null);
}

export function clearLiveShootoutForReplay(): void {
  world.shootout = null;
  const ui = useGame.getState();
  if (ui.shootout !== null) ui.setShootout(null);
}

function shuffleNums(list: readonly number[]): number[] {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(simRand() * (i + 1));
    const swap = out[i]!;
    out[i] = out[j]!;
    out[j] = swap;
  }
  return out;
}

function rosterShooters(side: "home" | "away"): { starters: number[]; bench: number[] } {
  const ui = useGame.getState();
  const lu = side === "home" ? ui.homeLineup : ui.awayLineup;
  const nums = side === "home" ? HOME_NUMS : AWAY_NUMS;
  const starters: number[] = [];
  for (let i = 0; i < lu.d; i++) {
    const n = nums.d[i];
    if (n != null) starters.push(n);
  }
  for (let i = 0; i < lu.o; i++) {
    const n = nums.o[i];
    if (n != null) starters.push(n);
  }
  const first = starters.slice(0, 5);
  const used = new Set(first);
  const bench: number[] = [];
  for (const n of [...nums.d, ...nums.o]) {
    if (used.has(n)) continue;
    used.add(n);
    bench.push(n);
  }
  return { starters: first, bench };
}

/** First five are the starting skaters, shuffled. The rest are the remaining skaters, shuffled. */
export function shootoutOrder(starters: readonly number[], bench: readonly number[]): number[] {
  const start = shuffleNums(starters.slice(0, 5));
  const used = new Set(start);
  const rest = shuffleNums(bench.filter((n) => !used.has(n)));
  const order = [...start, ...rest];
  return order.length > 0 ? order : [0];
}

/**
 * Stop as soon as the other side cannot catch up in the shots they have left.
 * The scheduled rounds can end early, including halfway through a round.
 * Sudden death starts only after both sides have shot that many times and the score is tied,
 * and each of those extra rounds plays out as a pair.
 */
export function shootoutStillGoing(
  attempts: readonly ShootoutAttempt[],
  rounds: ShootoutRounds = 3,
): boolean {
  if (attempts.some((a) => a.result === null)) return true;
  let home = 0;
  let away = 0;
  let homeN = 0;
  let awayN = 0;
  for (const a of attempts) {
    if (a.side === "home") {
      homeN++;
      if (a.result === "goal") home++;
    } else {
      awayN++;
      if (a.result === "goal") away++;
    }
  }
  if (homeN < rounds || awayN < rounds) {
    const homeLeft = rounds - homeN;
    const awayLeft = rounds - awayN;
    if (home > away + awayLeft) return false;
    if (away > home + homeLeft) return false;
    return true;
  }
  if (homeN !== awayN) return true;
  return home === away;
}

/** Deciding attempt is stored, or the series has already been closed. */
function shootoutWinnerDecided(): boolean {
  const so = world.shootout;
  if (!so) return false;
  if (so.phase === "done") return true;
  if (so.phase !== "result") return false;
  const attempt = so.attempts[so.attempts.length - 1];
  if (!attempt?.result) return false;
  return !shootoutStillGoing(so.attempts, so.rounds);
}

/** Nobody can take or play the puck once the shootout winner is known. */
function shootoutBlocksPuckPlay(): boolean {
  return shootoutWinnerDecided();
}

function dropDecidedShootoutPuck(): void {
  if (!shootoutWinnerDecided()) return;
  world.puck.owner = null;
}

function attemptSide(first: "home" | "away", index: number): "home" | "away" {
  if (index % 2 === 0) return first;
  return first === "home" ? "away" : "home";
}

function shootoutScripted(): boolean {
  return shootoutRoll !== null;
}

function shootoutLive(): boolean {
  return world.shootout?.phase === "live";
}

function shootoutAttemptDecided(): boolean {
  const so = world.shootout;
  if (!so || so.phase === "done") return false;
  const attempt = so.attempts[so.attempts.length - 1];
  return !!attempt?.result;
}

function shootoutStickInput(act: Actions): boolean {
  return (
    Math.hypot(act.moveX, act.moveY) > 0.18 ||
    Math.hypot(act.aimX, act.aimY) > 0.18 ||
    act.aDown ||
    act.xDown ||
    act.yDown ||
    act.bDown ||
    act.burst ||
    act.rtDown ||
    act.ltDown ||
    act.lbDown ||
    act.rbDown ||
    act.viewDown ||
    act.startDown
  );
}

/** Home goalie during a live away attempt. Other skaters and other modes are not this. */
function awayShootoutHomeGoalie(user: Skater): boolean {
  const so = world.shootout;
  if (!so || so.phase !== "live") return false;
  const attempt = so.attempts[so.attempts.length - 1];
  if (!attempt || attempt.side !== "away") return false;
  return user.kind === "goalie" && user.side === "home";
}

/**
 * Idle home goalie slides in the crease in every mode.
 * An away shootout uses this same stick check. Stick input skates by hand.
 */
function homeGoalieIdleCrease(user: Skater, act: Actions): boolean {
  return user.kind === "goalie" && user.side === "home" && !shootoutStickInput(act);
}

function prepareLiveShootout(dt: number): void {
  const so = world.shootout;
  if (!so || so.phase !== "live") return;
  so.t += dt;
  const attempt = so.attempts[so.attempts.length - 1];
  if (!attempt) return;
  if (attempt.side === "home") {
    if (so.shooterId >= 0) world.userId = so.shooterId;
    return;
  }
  const goalie = world.skaters.find((s) => s.side === "home" && s.kind === "goalie");
  if (!goalie) return;
  world.userId = goalie.id;
}

function restrainLiveShootout(): void {
  const so = world.shootout;
  if (!so || so.phase !== "live") return;
  const attempt = so.attempts[so.attempts.length - 1];
  if (!attempt) return;
  parkShootoutBench();
  for (const s of world.skaters) {
    if (s.kind !== "goalie" || s.side !== attempt.side) continue;
    const sign = defendDir(s.side);
    s.x = sign * (GOAL_LINE_X - 0.85);
    s.z = 0;
    s.vx = 0;
    s.vz = 0;
    s.yaw = faceYaw(s.side);
  }
  if (attempt.side !== "away" || so.t < 7.5) return;
  const shooter = so.shooterId >= 0 ? world.skaters[so.shooterId] : undefined;
  if (!shooter || world.puck.owner !== shooter.id) return;
  if (world.lastShooter === shooter.id && world.time - world.lastShoot < 1) return;
  const attack = attackDir(shooter.side);
  const distMouth = (attack * GOAL_LINE_X - shooter.x) * attack;
  if (distMouth > 11 || Math.abs(shooter.z) > 5.2) return;
  shootAtNet(shooter);
}

function cheerShootoutFans(side: "home" | "away", seconds: number): void {
  world.goalSide = side;
  world.goalTicker = seconds;
  useGame.getState().setGoalSide(side);
}

function cheerShootoutSave(attacking: "home" | "away"): void {
  cheerShootoutFans(attacking === "home" ? "away" : "home", SHOOTOUT_TRY_CHEER_S);
}

/** The puck is still moving through the blue paint, so a pad touch can still go in. */
function shootoutHeadingIn(attack: number): boolean {
  const depth = (attack * GOAL_LINE_X - world.puck.x) * attack;
  if (depth < -0.35 || depth > 1.6) return false;
  if (Math.abs(world.puck.z) > GOAL_W / 2 + 0.25) return false;
  return world.puck.vx * attack > 0.35;
}

/** Goalie contact, then a skater contact, is a miss even if the puck later crosses the line. */
function noteShootoutContacts(): void {
  const so = world.shootout;
  if (!so || so.phase !== "live") return;
  const attempt = so.attempts[so.attempts.length - 1];
  if (!attempt || attempt.result) return;
  const keeperSide = attempt.side === "home" ? "away" : "home";
  const owner = world.puck.owner !== null ? world.skaters[world.puck.owner] : undefined;
  const goalieHas = !!owner && owner.kind === "goalie" && owner.side === keeperSide;
  if (goalieHas) {
    if (!so.goalieTouch) {
      so.goalieTouch = true;
      so.goalieTouchAt = world.time;
    }
    failShootoutRebound();
    return;
  }
  if (!so.goalieTouch) {
    const saved = world.goalieSaveT >= so.startedAt - 1e-4;
    if (saved) {
      so.goalieTouch = true;
      so.goalieTouchAt = world.goalieSaveT;
    }
  }
  if (!so.goalieTouch) return;
  const skaterHas = !!owner && owner.kind !== "goalie";
  const shotAfter =
    world.lastShooter !== null &&
    world.lastShoot > so.goalieTouchAt + 1e-4 &&
    world.skaters[world.lastShooter]?.kind !== "goalie";
  const passAfter =
    world.lastPasser !== null &&
    world.lastPass > so.goalieTouchAt + 1e-4 &&
    world.skaters[world.lastPasser]?.kind !== "goalie";
  if (skaterHas || shotAfter || passAfter) failShootoutRebound();
}

/** A save that ends the series. Other misses keep the short result hold. */
function shootoutSaveDecides(): boolean {
  const so = world.shootout;
  if (!so || so.phase === "done" || shootoutScripted()) return false;
  const attempt = so.attempts[so.attempts.length - 1];
  if (attempt?.result !== "save") return false;
  return !shootoutStillGoing(so.attempts, so.rounds);
}

function armShootoutSaveReplay(): void {
  if (instantWait || instantOn) return;
  if (!shootoutSaveDecides()) return;
  armInstantReplay(false);
  if (instantWait) holdGoalReplayHud();
}

function failShootoutRebound(): void {
  const so = world.shootout;
  if (!so || so.phase !== "live") return;
  const attempt = so.attempts[so.attempts.length - 1];
  if (!attempt || attempt.result) return;
  attempt.result = "save";
  so.phase = "result";
  so.t = 0;
  world.stoppage = false;
  if (world.whistle === "goal") {
    world.whistle = null;
    const ui = useGame.getState();
    if (ui.whistle) ui.setWhistle(null);
  }
  cheerShootoutSave(attempt.side);
  publishShootout();
  armShootoutSaveReplay();
}

function settleLiveShootout(): void {
  noteShootoutContacts();
  const so = world.shootout;
  if (!so || so.phase !== "live") return;
  const attempt = so.attempts[so.attempts.length - 1];
  const shooter = so.shooterId >= 0 ? world.skaters[so.shooterId] : undefined;
  if (!attempt || attempt.result || !shooter) return;
  const attack = attackDir(attempt.side);
  const shotRelease = world.lastShooter === shooter.id && world.time >= world.lastShoot;
  const passRelease =
    world.lastPasser === shooter.id &&
    world.lastPass > world.lastShoot &&
    world.time >= world.lastPass;
  const released = shotRelease || passRelease;
  const releaseAt = passRelease ? world.lastPass : world.lastShoot;
  const along = shooter.x * attack;
  if (along > so.backAlong) so.backAlong = along;
  if (so.backAlong - along > SKATER_STICK_LEN) {
    attempt.result = "save";
    so.phase = "result";
    so.t = 0;
    cheerShootoutSave(attempt.side);
    publishShootout();
    armShootoutSaveReplay();
    return;
  }
  const deflected =
    released && world.goalieSaveT >= releaseAt - 1e-4 && world.time - world.goalieSaveT < 0.6;
  const backOverCenter = released && world.puck.x * attack < -0.4;
  const past = released ? (world.puck.x - attack * GOAL_LINE_X) * attack : -1;
  const inNet =
    past > 0.02 &&
    Math.abs(world.puck.z) <= GOAL_W / 2 - 0.02 &&
    world.puck.y < GOAL_H &&
    world.puck.y > -0.02;
  if (inNet && world.whistle !== "goal") {
    stopForGoal((attack >= 0 ? 1 : -1) as 1 | -1);
    if (world.whistle !== "goal") {
      world.whistle = "goal";
      world.goalSide = attempt.side;
      world.goalTicker = SHOOTOUT_TRY_CHEER_S;
      const ui = useGame.getState();
      ui.setWhistle("goal");
      ui.setGoalSide(attempt.side);
    }
  }
  let result: "goal" | "save" | null = null;
  if (world.whistle === "goal" || inNet) result = "goal";
  else if (deflected && !shootoutHeadingIn(attack)) result = "save";
  else if (backOverCenter || past > 0.2) result = "save";
  else if (so.t > 18 && released && world.puck.owner !== shooter.id) result = "save";
  if (!result) return;
  attempt.result = result;
  so.phase = "result";
  so.t = 0;
  if (result === "save") cheerShootoutSave(attempt.side);
  publishShootout();
  if (result === "save") armShootoutSaveReplay();
}

function shootoutScores(side: "home" | "away"): boolean {
  if (shootoutRoll) return shootoutRoll();
  const ui = useGame.getState();
  const attack = side === "home" ? ui.userOffense : ui.cpuOffense;
  const defend = side === "home" ? ui.cpuGoalie : ui.userGoalie;
  const p = 0.34 + (attack - defend) * 0.28;
  return simRand() < Math.max(0.12, Math.min(0.7, p));
}

function shootoutBench(side: "home" | "away"): number[] {
  const so = world.shootout;
  if (!so || so.phase === "done") return [];
  const nums: number[] = [];
  for (const s of world.skaters) {
    if (s.side !== side || s.kind === "goalie" || s.id === so.shooterId) continue;
    nums.push(s.number);
  }
  return nums;
}

function publishShootout(): void {
  const so = world.shootout;
  const ui = useGame.getState();
  if (!so) {
    if (ui.shootout) ui.setShootout(null);
    return;
  }
  ui.setShootout({
    first: so.first,
    order: { home: so.order.home, away: so.order.away },
    attempts: so.attempts.map((a) => ({ side: a.side, number: a.number, result: a.result })),
    bench: { home: shootoutBench("home"), away: shootoutBench("away") },
    rounds: so.rounds,
  });
}

function parkShootoutGoalies(): void {
  if (shootoutWinnerDecided()) return;
  replayRagePose.clear();
  goalieRageId = null;
  goalieRageArmed = false;
  for (const s of world.skaters) {
    if (s.kind !== "goalie") continue;
    const sign = defendDir(s.side);
    s.x = sign * (GOAL_LINE_X - 0.85);
    s.z = 0;
    s.vx = 0;
    s.vz = 0;
    s.yaw = faceYaw(s.side);
    s.celebrate = 0;
    s.coverPose = 0;
    s.smash = 0;
    s.smashKind = 0;
    s.smashHit = 0;
    s.dive = 0;
    s.windup = 0;
    s.follow = 0;
  }
}

function parkShootoutBench(): void {
  const so = world.shootout;
  if (!so) return;
  // Behind the bench glass. yaw π faces the ice, so a replay body is not turned around in the seat.
  const z = -RINK_W / 2 - 2.4;
  const seat = { home: 0, away: 0 };
  for (const s of world.skaters) {
    if (s.kind === "goalie" || s.id === so.shooterId) continue;
    const end = s.side === "home" ? 1 : -1;
    const i = seat[s.side]++;
    s.x = end * (4.6 + i * 0.64);
    s.z = z;
    s.vx = 0;
    s.vz = 0;
    s.yaw = Math.PI;
    s.windup = 0;
    s.follow = 0;
    s.celebrate = 0;
    s.dive = 0;
    s.hit = 0;
    s.poke = 0;
  }
}

function presentShooter(side: "home" | "away", number: number): number {
  const mates = world.skaters
    .filter((s) => s.side === side && s.kind !== "goalie")
    .sort((a, b) => a.id - b.id);
  const shooter = mates[0];
  if (!shooter) return -1;
  const attack = attackDir(side);
  shooter.number = number;
  shooter.x = 0;
  shooter.z = 0;
  shooter.vx = 0;
  shooter.vz = 0;
  shooter.yaw = faceYaw(side);
  shooter.windup = 0;
  shooter.follow = 0;
  shooter.celebrate = 0;
  shooter.dive = 0;
  shooter.hit = 0;
  shooter.poke = 0;
  shooter.stun = 0;
  noteUserPossession(shooter.id);
  world.puck.owner = shooter.id;
  world.puck.x = attack * 0.55;
  world.puck.z = 0;
  world.puck.y = PUCK_Y;
  world.puck.vx = 0;
  world.puck.vz = 0;
  world.puck.vy = 0;
  return shooter.id;
}

function beginAttempt(): void {
  const so = world.shootout;
  if (!so || so.phase === "done") return;
  if (!shootoutStillGoing(so.attempts, so.rounds)) {
    finishShootout();
    return;
  }
  const side = attemptSide(so.first, so.attempts.length);
  const taken = so.attempts.filter((a) => a.side === side).length;
  const order = so.order[side];
  const number = order[taken % order.length] ?? order[0] ?? 0;
  so.attempts.push({ side, number, result: null });
  so.goalieUser = false;
  so.t = 0;
  so.startedAt = world.time;
  so.goalieTouch = false;
  so.goalieTouchAt = -1;
  so.scores = shootoutScripted() ? shootoutScores(side) : false;
  so.phase = shootoutScripted() ? "approach" : "live";
  so.shooterId = presentShooter(side, number);
  so.releaseX = 0;
  const placed = so.shooterId >= 0 ? world.skaters[so.shooterId] : undefined;
  so.backAlong = placed ? placed.x * attackDir(side) : 0;
  world.stoppage = false;
  world.faceoff = false;
  world.whistle = null;
  setGoalieClaimLock(false);
  world.lastShoot = -10;
  world.lastShooter = null;
  world.lastPass = -10;
  world.lastPasser = null;
  if (so.phase === "live") {
    if (side === "home") world.userId = so.shooterId;
    else {
      const goalie = world.skaters.find((s) => s.side === "home" && s.kind === "goalie");
      if (goalie) world.userId = goalie.id;
    }
    if (world.puck.owner === world.userId) world.userPossessedAt = world.time;
  }
  for (const s of world.skaters) {
    if (s.kind === "goalie") s.coverPose = 0;
  }
  const ui = useGame.getState();
  world.whistle = null;
  if (ui.whistle) ui.setWhistle(null);
  publishShootout();
}

function markShootoutResult(): void {
  const so = world.shootout;
  if (!so) return;
  const attempt = so.attempts[so.attempts.length - 1];
  if (!attempt || attempt.result) return;
  attempt.result = so.scores ? "goal" : "save";
  const ui = useGame.getState();
  world.puck.owner = null;
  if (so.scores) {
    world.whistle = "goal";
    cheerShootoutFans(attempt.side, SHOOTOUT_TRY_CHEER_S);
    ui.setWhistle("goal");
    const shooter = world.skaters[so.shooterId];
    if (shooter) shooter.celebrate = SHOOTOUT_RESULT_S + 0.4;
  } else {
    world.whistle = null;
    if (ui.whistle) ui.setWhistle(null);
    cheerShootoutSave(attempt.side);
  }
  publishShootout();
}

function finishShootout(): void {
  const so = world.shootout;
  if (!so || so.phase === "done") return;
  so.phase = "done";
  let home = 0;
  let away = 0;
  for (const a of so.attempts) {
    if (a.result !== "goal") continue;
    if (a.side === "home") home++;
    else away++;
  }
  const ui = useGame.getState();
  if (home > away) ui.setHomeScore(ui.homeScore + 1);
  else if (away > home) ui.setAwayScore(ui.awayScore + 1);
  const winner: "home" | "away" | null = home > away ? "home" : away > home ? "away" : null;
  world.whistle = null;
  world.puck.owner = null;
  world.ltReturnId = null;
  world.puck.vx = 0;
  world.puck.vz = 0;
  world.puck.vy = 0;
  parkShootoutBench();
  publishShootout();
  endOvertimeMatch();
  if (winner) {
    world.goalSide = winner;
    world.goalTicker = SHOOTOUT_WIN_CHEER_S;
    useGame.getState().setGoalSide(winner);
    useGame.getState().setWhistle(null);
  } else {
    world.goalSide = null;
    world.goalTicker = 0;
  }
}

function beginShootout(): void {
  if (world.shootout) return;
  const home = rosterShooters("home");
  const away = rosterShooters("away");
  const first: "home" | "away" = simRand() < 0.5 ? "home" : "away";
  const uiRounds = useGame.getState();
  const rounds = seriesShootoutRounds(uiRounds.clockMode, uiRounds.shootoutRounds);
  world.shootout = {
    first,
    order: {
      home: shootoutOrder(home.starters, home.bench),
      away: shootoutOrder(away.starters, away.bench),
    },
    attempts: [],
    phase: "approach",
    t: 0,
    scores: false,
    shooterId: -1,
    releaseX: 0,
    goalieUser: false,
    backAlong: 0,
    startedAt: 0,
    goalieTouch: false,
    goalieTouchAt: -1,
    rounds,
  };
  world.periodClock = 0;
  world.periodEndT = 0;
  world.faceoff = false;
  world.faceoffPhase = "live";
  world.stoppage = false;
  world.whistle = null;
  world.goalSide = null;
  world.goalTicker = 0;
  const ui = useGame.getState();
  ui.setPeriodClock(0);
  ui.setWhistle(null);
  ui.setGoalSide(null);
  if (ui.periodBreak !== 0) ui.setPeriodBreak(0);
  dropWingClaims();
  for (const r of [world.ref, world.ref2, world.ref3, world.ref4]) {
    r.vx = 0;
    r.vz = 0;
    r.pose = "idle";
  }
  world.ref.x = 0;
  world.ref.z = RINK_W / 2 - 2;
  world.ref2.x = 0;
  world.ref2.z = -6;
  parkShootoutGoalies();
  beginAttempt();
}

function stepShootout(dt: number): void {
  const so = world.shootout;
  if (!so || so.phase === "done") return;
  parkShootoutGoalies();
  parkShootoutBench();
  const attempt = so.attempts[so.attempts.length - 1];
  const shooter = so.shooterId >= 0 ? world.skaters[so.shooterId] : undefined;
  if (!attempt) {
    beginAttempt();
    recordReplay();
    return;
  }
  if (!shooter) return;
  const side = attempt.side;
  const attack = attackDir(side);
  so.t += dt;
  if (so.phase === "approach") {
    const u = Math.min(1, so.t / SHOOTOUT_APPROACH_S);
    shooter.x = attack * 11 * u;
    shooter.z = 0;
    shooter.vx = 0;
    shooter.vz = 0;
    shooter.yaw = faceYaw(side);
    shooter.windup = u;
    shooter.follow = 0;
    noteUserPossession(shooter.id);
    world.puck.owner = shooter.id;
    world.puck.x = shooter.x + attack * 0.55;
    world.puck.z = 0;
    world.puck.y = PUCK_Y;
    world.puck.vx = 0;
    world.puck.vz = 0;
    world.puck.vy = 0;
    if (so.t >= SHOOTOUT_APPROACH_S) {
      so.releaseX = shooter.x + attack * 0.55;
      so.phase = "flight";
      so.t = 0;
      shooter.windup = 0;
      shooter.follow = 0.15;
      world.puck.owner = null;
    }
  } else if (so.phase === "flight") {
    const u = Math.min(1, so.t / SHOOTOUT_FLIGHT_S);
    const netX = attack * (so.scores ? GOAL_LINE_X + 0.45 : GOAL_LINE_X - 0.95);
    shooter.x = attack * 11;
    shooter.z = 0;
    shooter.yaw = faceYaw(side);
    shooter.follow = Math.min(1, 0.15 + u);
    world.puck.owner = null;
    world.puck.x = so.releaseX + (netX - so.releaseX) * u;
    world.puck.y = so.scores ? 0.22 + 0.18 * (1 - u) : 0.55;
    world.puck.z = so.scores ? 0.08 : 0.32 * u;
    world.puck.vx = 0;
    world.puck.vz = 0;
    world.puck.vy = 0;
    if (!so.scores) {
      const keeper = world.skaters.find((s) => s.kind === "goalie" && s.side !== side);
      if (keeper) keeper.coverPose = u;
    }
    if (so.t >= SHOOTOUT_FLIGHT_S) {
      markShootoutResult();
      so.phase = "result";
      so.t = 0;
    }
  } else if (so.phase === "result" && so.t >= SHOOTOUT_RESULT_S) {
    if (!shootoutStillGoing(so.attempts, so.rounds)) {
      finishShootout();
      return;
    }
    beginAttempt();
  }
  recordReplay();
}

/** Decorative shootout bench numbers. The arena draws these, then any real extras that fit. */
export const HOME_BENCH_NUMS = [84, 62, 42, 25, 11, 10, 15, 18, 21];
export const AWAY_BENCH_NUMS = [2, 4, 9, 14, 17, 19, 22, 27, 31];
const SHOOTOUT_BENCH_INNER = 0.88;
const SHOOTOUT_BENCH_OUTER = benchSeatOuterX();
const SHOOTOUT_BENCH_GAP = 0.64;

/** One bench row. The goalie stays at the net-side end. Numbers past the shoulder gap are left off. */
export function shootoutBenchRow(
  side: "home" | "away",
  goalieNum: number,
  extras: readonly number[],
): { x: number; number: number; goalie: boolean }[] {
  const positive = side === "home";
  const lo = positive ? SHOOTOUT_BENCH_INNER : -SHOOTOUT_BENCH_OUTER;
  const hi = positive ? SHOOTOUT_BENCH_OUTER : -SHOOTOUT_BENCH_INNER;
  const goalieX = defendDir(side) >= 0 ? hi : lo;
  const farX = goalieX === lo ? hi : lo;
  const base = side === "home" ? HOME_BENCH_NUMS : AWAY_BENCH_NUMS;
  const seen = new Set<number>([goalieNum]);
  const skaters: number[] = [];
  for (const n of [...base, ...extras]) {
    if (seen.has(n)) continue;
    seen.add(n);
    skaters.push(n);
  }
  const span = Math.abs(farX - goalieX);
  const maxSeats = Math.max(1, Math.floor(span / SHOOTOUT_BENCH_GAP) + 1);
  const count = Math.min(maxSeats, 1 + skaters.length);
  const dir = Math.sign(farX - goalieX) || 1;
  const gap = count <= 1 ? 0 : span / (count - 1);
  const row: { x: number; number: number; goalie: boolean }[] = [
    { x: goalieX, number: goalieNum, goalie: true },
  ];
  for (let i = 1; i < count; i++) {
    row.push({ x: goalieX + dir * gap * i, number: skaters[i - 1]!, goalie: false });
  }
  return row;
}

/** Shooter of the replay frame on screen. -1 until a shootout snap is applied. */
let replaySnapShooterId = -1;

/** Behind the bench, including a keepInBowl clamp just inside the glass. */
function shootoutBenchZone(z: number): boolean {
  return z < -RINK_W / 2 + 1.2;
}

function attackSideFromPuck(
  ownerSide: "home" | "away" | null,
  ownerGoalie: boolean,
  vx: number,
  x: number,
): "home" | "away" {
  if (ownerSide && !ownerGoalie) return ownerSide;
  if (ownerSide && ownerGoalie) return ownerSide === "home" ? "away" : "home";
  if (Math.abs(vx) > 0.05) return attackDir("home") === (vx > 0 ? 1 : -1) ? "home" : "away";
  const homeNet = attackDir("home") * GOAL_LINE_X;
  return Math.abs(x - homeNet) <= Math.abs(x + homeNet) ? "home" : "away";
}

function shooterIdFromSnap(snap: ReplaySnap): number {
  const bodies = snap.bodies;
  const owner = snap.puck.owner;
  if (owner !== null) {
    const held = bodies[owner];
    if (held && held.kind !== "goalie" && !shootoutBenchZone(held.z)) return owner;
  }
  const looseShot = snap.shot?.lastShooter ?? null;
  if (looseShot !== null) {
    const shot = bodies[looseShot];
    if (shot && shot.kind !== "goalie" && !shootoutBenchZone(shot.z)) return looseShot;
  }
  const ownerBody = owner !== null ? bodies[owner] : undefined;
  const side = attackSideFromPuck(
    ownerBody?.side ?? null,
    ownerBody?.kind === "goalie",
    snap.puck.vx,
    snap.puck.x,
  );
  let best = -1;
  let bestD = Infinity;
  for (let i = 0; i < bodies.length; i++) {
    const b = bodies[i]!;
    if (b.kind === "goalie" || b.side !== side || shootoutBenchZone(b.z)) continue;
    const d = Math.hypot(b.x - snap.puck.x, b.z - snap.puck.z);
    if (d < bestD) {
      bestD = d;
      best = i;
    }
  }
  return best;
}

/** Shooter in the applied replay frame, not world.shootout.shooterId. */
function replayFrameShooterId(): number {
  if (replaySnapShooterId >= 0) return replaySnapShooterId;
  const ownerId = world.puck.owner;
  const owner = ownerId !== null ? world.skaters[ownerId] : undefined;
  if (owner && owner.kind !== "goalie" && !shootoutBenchZone(owner.z)) return owner.id;
  const loose = world.lastShooter !== null ? world.skaters[world.lastShooter] : undefined;
  if (ownerId === null && loose && loose.kind !== "goalie" && !shootoutBenchZone(loose.z))
    return loose.id;
  const side = attackSideFromPuck(
    owner?.side ?? null,
    owner?.kind === "goalie",
    world.puck.vx,
    world.puck.x,
  );
  let best = -1;
  let bestD = Infinity;
  for (const s of world.skaters) {
    if (s.kind === "goalie" || s.side !== side || shootoutBenchZone(s.z)) continue;
    const d = Math.hypot(s.x - world.puck.x, s.z - world.puck.z);
    if (d < bestD) {
      bestD = d;
      best = s.id;
    }
  }
  return best;
}

/** A real skater with no seat. Hidden in live play and in replay. */
export function shootoutBenchOverflow(id: number): boolean {
  const so = world.shootout;
  if (!so) return false;
  const s = world.skaters[id];
  if (!s || s.kind === "goalie") return false;
  if (world.replay) {
    if (id === replayFrameShooterId()) return false;
  } else if (id === so.shooterId) return false;
  const goalie = world.skaters.find((g) => g.side === s.side && g.kind === "goalie");
  const row = shootoutBenchRow(s.side, goalie?.number ?? -1, shootoutBench(s.side));
  return !row.some((seat) => !seat.goalie && seat.number === s.number);
}

export function shootoutSkaterHidden(id: number): boolean {
  const so = world.shootout;
  if (!so) return false;
  if (useGame.getState().clockMode !== "shootout") return false;
  const s = world.skaters[id];
  if (!s || s.kind === "goalie") return false;
  // Before the bench-seat test. A stale live shooterId must not hide this frame's shooter.
  if (world.replay) return id !== replayFrameShooterId();
  if (id === so.shooterId) return false;
  if (shootoutBenchOverflow(id)) return true;
  return true;
}

function beginPeriodBreak(): void {
  world.periodEndT = PERIOD_END_HOLD;
  world.periodClock = 0;
  world.whistle = null;
  clearDelayedOffside();
  const ui = useGame.getState();
  ui.setPeriodClock(0);
  ui.setWhistle(null);
  ui.setPeriodBreak(world.period);
  dropWingClaims();
  settlePeriodEndPuck();
}

function startNextPeriod(): void {
  const ui0 = useGame.getState();
  const roller = ui0.clockMode === "roller";
  const periods = roller ? ROLLER_PERIODS : GAME_PERIODS;
  const format = roller ? ui0.rollerOtFormat : ui0.otFormat;
  const regOt = format === "reg" && world.period >= periods;
  const seconds = regOt ? REG_OT_SECONDS : roller ? ROLLER_PERIOD_SECONDS : PERIOD_SECONDS;
  const next: 1 | -1 = world.homeAttack === 1 ? -1 : 1;
  world.period = world.period + 1;
  assignHomeAttack(next);
  world.faceX = 0;
  world.faceZ = 0;
  world.whistle = null;
  resetWorld({ keepScore: true });
  world.periodClock = seconds;
  const ui = useGame.getState();
  ui.setPeriod(world.period);
  ui.setPeriodClock(seconds);
  ui.setPeriodOver(false);
  clearIceWear();
}

/** Viewable CPU drill with no home skater. The away shooter is held and released as usual. */
function stepCpuDrillWatch(dt: number): void {
  if (world.faceoff) stepDrillDrop(dt);
  const dropping = world.faceoff;
  for (const s of world.skaters) {
    refreshCpuBackskate(s);
    const ai = thinkAi(s, dt);
    if (s.kind === "goalie") {
      refreshCpuBackskate(s);
    } else {
      integrateSkater(s, ai.wx, ai.wz, ai.mag, ai.burst, dt);
      squareShotFace(s, dt);
      keepInBowl(s);
    }
  }
  if (dropping) {
    stepRef(dt);
    recordReplay();
    return;
  }
  separateSkaters();
  settleSkaterBoards();
  stepPuck(dt);
  stepRef(dt);
  recordReplay();
}

function stepOpenIce(dt: number, act: Actions): void {
  if (world.faceoff) {
    world.faceoff = false;
    world.faceoffPhase = "live";
    world.puck.x = world.faceX;
    world.puck.z = world.faceZ;
    world.puck.y = PUCK_Y;
    world.puck.owner = null;
    world.puck.vx = 0;
    world.puck.vz = 0;
    world.puck.vy = 0;
    world.stoppage = false;
    world.whistle = null;
    releaseFaceoffCenters();
  }
  for (const s of world.skaters) {
    refreshCpuBackskate(s);
    const ai = thinkAi(s, dt);
    if (s.kind === "goalie") {
      refreshCpuBackskate(s);
    } else {
      integrateSkater(s, ai.wx, ai.wz, ai.mag, ai.burst, dt);
      squareShotFace(s, dt);
      keepInBowl(s);
    }
  }
  for (const s of world.skaters) {
    cpuDefend(s);
    if (s.poke > 0) pokeCheck(s);
    if (s.hit > 0) applyHit(s);
  }
  separateSkaters();
  for (const s of world.skaters) keepInBowl(s);
  easeBurstPoses(dt);
  settleSkaterBoards();
  stepPuck(dt);
  if (!world.stoppage) checkCover(dt, act);
  updateCoverPose(dt);
  stepRef(dt);
  const ui = useGame.getState();
  if (ui.hasPuck) ui.setHasPuck(false);
  recordReplay();
}

/** X during a crowd, offside, or frozen-puck whistle. The same jump the timer takes when it runs out. */
function skipTimedWhistle(): boolean {
  if (world.whistle === "crowd") {
    if (!world.periodOver) resetWorld({ keepScore: true });
    return true;
  }
  if (world.whistle === "offside" || world.whistle === "frozen") {
    if (world.periodOver) return true;
    if (world.shootout) return true;
    if (endScrimmageMatch()) return true;
    if (overtimeWinner) {
      endOvertimeMatch();
      return true;
    }
    resetWorld({ keepScore: true });
    return true;
  }
  return false;
}

function stepPlay(dt: number, act: Actions): void {
  aiNotes.clear();
  latchPrecede();
  userWinding = false;
  shotPlantKeep = 1;
  skillStickLoading = false;
  skillStickSideHold = false;
  userStickCommit = false;
  clearBackskate();
  const ui = useGame.getState();
  world.time += dt;

  if (world.replay) {
    dropWingClaims();
    stepReplay(dt, act);
    return;
  }

  if (world.periodOver) {
    if (ui.clockMode === "drill") {
      dropWingClaims();
      releaseDrillNetPuck(world.puck);
      return;
    }
    if (ui.clockMode !== "game" && ui.clockMode !== "roller" && world.shootout?.phase !== "done") {
      dropWingClaims();
      return;
    }
    stepMatchEnd(dt);
    if (!world.periodOver || useGame.getState().paused) return;
  }

  if (world.periodEndT > 0) {
    if (act.xEdge) {
      world.periodEndT = 0;
      startNextPeriod();
      return;
    }
    world.periodEndT = Math.max(0, world.periodEndT - dt);
    if (world.periodEndT <= 0) {
      startNextPeriod();
      return;
    }
  }

  if (world.shootout && world.shootout.phase !== "done") {
    const so = world.shootout;
    // A live decision keeps the puck and players moving. Scripted attempts stay kinematic.
    if (so.phase === "result" && !shootoutScripted()) {
      // A goal waits on the whistle clock. A series-winning save uses the same 2s delay.
      if (instantWait && world.whistle !== "goal") {
        if (act.xEdge) {
          finishInstantReplay();
          return;
        }
        if (act.aEdge) {
          beginInstantReplay();
          return;
        }
        so.t += dt;
        if (so.t >= INSTANT_DELAY_S) {
          beginInstantReplay();
          return;
        }
        parkShootoutBench();
      } else if (!instantWait) {
        parkShootoutBench();
        so.t += dt;
        const attempt = so.attempts[so.attempts.length - 1];
        const userGoal = attempt?.side === "home" && attempt.result === "goal";
        const hold = userGoal ? SHOOTOUT_USER_CHEER_S : SHOOTOUT_RESULT_S;
        if (so.t >= hold) {
          if (!shootoutStillGoing(so.attempts, so.rounds)) finishShootout();
          else beginAttempt();
        }
      } else {
        parkShootoutBench();
      }
    }
    if (!world.shootout || world.shootout.phase === "done") return;
    if (
      world.shootout.phase !== "live" &&
      !(world.shootout.phase === "result" && !shootoutScripted())
    ) {
      stepShootout(dt);
      return;
    }
    if (world.shootout.phase === "live") prepareLiveShootout(dt);
  }

  syncPassChainHold();
  tickPassChainHold();

  stepBenchDump(dt);
  if (world.lineBrawl) {
    dropWingClaims();
    stepLineBrawl(dt, act);
    return;
  }

  if (
    ui.clockMode === "scrimmage" &&
    !world.periodOver &&
    !scrimmageWinner() &&
    !world.stoppage &&
    !world.faceoff
  ) {
    world.periodClock += clockDt(dt);
    const shown = Math.floor(world.periodClock);
    if (shown !== ui.periodClock) ui.setPeriodClock(shown);
  }

  if (
    ui.clockMode === "drill" &&
    !getCpuDrillProbe() &&
    !world.stoppage &&
    !world.drillWon &&
    !drillDropLive()
  ) {
    world.periodClock += clockDt(dt);
    const shown = Math.floor(world.periodClock);
    if (shown !== ui.periodClock) ui.setPeriodClock(shown);
  }

  if (
    world.periodEndT <= 0 &&
    !world.periodOver &&
    (ui.clockMode === "game" || ui.clockMode === "roller") &&
    !world.shootout &&
    !world.stoppage &&
    !world.faceoff
  ) {
    const roller = ui.clockMode === "roller";
    const scale = roller ? rollerClockScale(ui.rollerMinutes) : gameClockScale(ui.gameMinutes);
    const periods = roller ? ROLLER_PERIODS : GAME_PERIODS;
    // Game speed adds or skips sim steps. Divide it out so the countdown stays on real time.
    world.periodClock = Math.max(0, world.periodClock - clockDt(dt) * scale);
    const shown = Math.floor(world.periodClock);
    if (shown !== ui.periodClock) ui.setPeriodClock(shown);
    if (world.periodClock <= 0) {
      const tied = ui.homeScore === ui.awayScore;
      const format = roller ? ui.rollerOtFormat : ui.otFormat;
      const playoffTie = tied && format === "playoff";
      const regOt = tied && format === "reg" && world.period === periods;
      if (world.period < periods || playoffTie || regOt) {
        beginPeriodBreak();
        return;
      }
      if (tied && format === "reg" && world.period > periods) {
        beginShootout();
        return;
      }
      if (!world.periodOver) {
        world.periodOver = true;
        world.whistle = null;
        clearDelayedOffside();
        ui.setPeriodOver(true);
        ui.setPeriodClock(0);
        ui.setWhistle(null);
        const winner: "home" | "away" | null =
          ui.homeScore > ui.awayScore ? "home" : ui.awayScore > ui.homeScore ? "away" : null;
        if (winner === "home") armCpuKitCycle();
        armMatchCelebrate();
        settlePeriodEndPuck();
      }
    }
  }

  if (periodEndLive()) {
    ozHold.clear();
    clearUserOzPlan();
    ozEntrySide = 0;
    ozEntryFrame = Number.NaN;
    goalieCircleChase.clear();
    goalieLooseSkate.clear();
  }

  dropDecidedShootoutPuck();
  syncSauceWindow(act);
  const sauceLaunched = releaseSelectSauce(act);
  settleSauceFall(sauceLaunched);
  tickSauceFall(act, dt);

  if (world.stoppage) {
    dropWingClaims();
    world.stoppageT += dt;
    if (act.xEdge && skipTimedWhistle()) return;
    // The knock frame already returned past stepPuck. Keep the loose target
    // falling through the whistle so the replay includes it hitting the ice.
    if (ui.clockMode === "drill" || ui.clockMode === "scrimmage") stepDrillCards(dt);
    // Post-goal input, before this change:
    // input.ts has no whistle lock. Burst is B / Space (bDown). Dive is RT,
    // or RB on Wings, and was only read on the live path after this return.
    // X (gamepad button 2, also F/C/K) is xEdge. During a goal whistle the
    // user could skate, but integrateSkater was called with burst false.
    // X did not poke (the poke edge requires whistle !== "goal"). Dive never
    // started. B's rising edge skipped straight to the faceoff after 0.12 s,
    // so a burst press ended the whistle. Rage was beginGoalReactions only:
    // the scored-on CPU, never the user. A skater smash is armSkaterRage
    // (smashHit 0.7, then stepStickRage). A goalie smash waits until
    // stoppageT 1.22 and uses the same approach. Nothing aimed a smash at
    // the other net; rageSpot used defendDir.
    // A short B tap still skips. Holding B is the burst. Dive uses the live
    // button. X starts that smash when the user is within 2 m of a post or bar.
    if (world.whistle === "goal" && !world.periodOver) {
      if (instantWait) {
        if (act.xEdge) {
          finishInstantReplay();
          return;
        }
        if (act.aEdge) {
          beginInstantReplay();
          return;
        }
      }
      if (act.bDown) goalBHold += dt;
      else if (goalBHold > 0 && goalBHold < GOAL_B_TAP && world.stoppageT > 0.12) {
        goalBHold = 0;
        if (!world.shootout) {
          if (endScrimmageMatch()) return;
          if (overtimeWinner) {
            endOvertimeMatch();
            world.faceoffA = true;
            return;
          }
          resetWorld({ keepScore: true });
          world.faceoffA = true;
          return;
        }
      } else goalBHold = 0;
      if (act.aEdge && !world.shootout && !(instantUserGoal && instantWait)) changePlayer();
    } else goalBHold = 0;
    if (world.whistle === "goal" && !world.shootout) {
      stepGoalCelebrate(dt);
      stepStickRage(dt);
      stepGoalReactions(dt);
      stepGoalieClear(dt);
      stepGoalPuck(dt);
    } else if (world.whistle === "goal") {
      stepGoalPuck(dt);
    }
    const user = world.skaters[world.userId];
    if (
      world.offsideCarrier !== null &&
      (world.userId !== world.offsideCarrier ||
        world.skaters[world.offsideCarrier]?.side !== "home")
    ) {
      if (world.puck.owner === world.offsideCarrier) world.puck.owner = null;
      world.offsideCarrier = null;
    }
    if (world.whistle === "offside") stepOffsideGlide(dt);
    const offsideCarry =
      world.whistle === "offside" &&
      !!user &&
      user.kind !== "goalie" &&
      world.puck.owner === user.id;
    if (user && user.kind !== "goalie") {
      const wx = world.camRx * act.moveX + world.camFx * act.moveY;
      const wz = world.camRz * act.moveX + world.camFz * act.moveY;
      const mag = Math.hypot(act.moveX, act.moveY);
      if (offsideCarry) {
        if (world.faceoffA && !act.aDown && !act.aTap && !act.aHoldRel && !act.aEdge)
          world.faceoffA = false;
        const aReady = !world.faceoffA;
        if (aReady && act.bEdge && (act.aDown || act.aHoldRel || act.aTap || act.viewDown)) {
          passChargeCancel = true;
          sauceFall = 0;
        }
        const aim = shotAim(act);
        let passedThis = false;
        if (
          aReady &&
          !passChargeCancel &&
          (act.aTap || act.aHoldRel) &&
          world.time - world.lastPass > 0.2 &&
          world.time - world.userPossessedAt > 0.2
        ) {
          fireUserChargedPass(act, user, aim.mx, aim.my, false);
          passedThis = true;
        }
        if (!act.aDown && !act.viewDown) passChargeCancel = false;
        if (!passedThis && !world.windupCancel && act.xTap && world.time - world.lastShoot > 0.25) {
          doShot(user, aim.mx, aim.my, false, world.shotWindupT);
        }
        if (
          !passedThis &&
          !world.windupCancel &&
          act.xHoldRel &&
          world.time - world.lastShoot > 0.25
        ) {
          doShot(user, aim.mx, aim.my, true, world.shotWindupT);
        }
        if (act.yEdge) {
          user.deke = 1.05;
          applyDeke(user);
        } else if (act.yDown && user.deke > 0.08) {
          user.deke = Math.max(user.deke, 0.5);
        }
        if (user.deke > 0) tickDeke(user, dt);
        const skill = stepSkillStick(user, act, world.lastShoot !== world.time);
        if (skill.loading) {
          skillStickLoading = true;
          world.lastUserActT = world.time;
        }
        if (act.xDown && !world.windupCancel) {
          accumulateOwnedShotWindup(user, dt);
          capBackhandWindup(user);
          if (act.bEdge) {
            world.windupCancel = true;
            user.windup = 0;
            world.shotWindupT = 0;
          } else if (!releaseHeldBackhand(user, act)) {
            markShotPlant();
          }
        } else if (skill.loading) {
          markShotPlant();
        } else if (user.follow <= 0) {
          user.windup = Math.max(0, user.windup - dt * 3);
          if (!act.xDown) world.shotWindupT = 0;
        }
        if (!act.xDown) world.windupCancel = false;
      } else {
        if (world.puck.owner !== user.id) {
          user.stickPull = 0;
          freshSkillGesture();
        }
        armSkillStickHit(user, act, world.puck.owner === user.id);
        finishSkillStickHit(user, act.yEdge);
        if (act.xEdge && world.whistle !== "goal") {
          user.poke = 0.34;
          if (user.kind === "goalie") armUserGoaliePokePose(user);
          const g = goalieInStickRange(user);
          if (g) bumpCreasePoke(g);
        }
      }
      applyBackskate(user, act);
      keepSkillHitFacing(user);
      if (user.hit > 0) applyHit(user);
      const raging = stepGoalWhistleRage(user, act);
      if ((world.whistle === "goal" || world.whistle === "offside") && !raging)
        stepGoalWhistleDive(user, act);
      if (!raging) {
        integrateSkater(user, wx, wz, mag, act.burst && !user.backskate, dt);
      }
      keepInBowl(user);
      if (offsideTailLive() && world.puck.owner === user.id) coastOffsidePuck(0);
      refreshUserStickCommit(act);
      if (world.whistle === "offside") {
        /* Non-user skaters already glided. The user is not in that drift. */
      } else {
        let retaliator: Skater | undefined;
        if (world.creasePokeN >= 2 && world.creasePokeGoalie !== null) {
          const g = world.skaters[world.creasePokeGoalie];
          if (g) {
            let bestD = 99;
            for (const s of world.skaters) {
              if (s.side !== g.side || s.kind === "goalie" || s.id === user.id) continue;
              if (s.struck > 0.25 || s.stun > 0.05) continue;
              const d = Math.hypot(s.x - user.x, s.z - user.z);
              if (d < bestD) {
                bestD = d;
                retaliator = s;
              }
            }
          }
        }
        for (const s of world.skaters) {
          if (s.id === world.userId || s.kind === "goalie") continue;
          if (s.smashKind > 0 || goalRageBusy(s.id)) continue;
          if (world.whistle === "goal" && s.side === (world.goalSide ?? s.side)) continue;
          if (retaliator && s.id === retaliator.id) {
            const dx = user.x - s.x;
            const dz = user.z - s.z;
            const d = Math.hypot(dx, dz) || 1;
            s.yaw = Math.atan2(-dx, -dz);
            integrateSkater(s, dx / d, dz / d, Math.min(1, d / 1.6), d > 2.2, dt);
            if (d < 2.35 && s.hit <= 0 && s.struck <= 0.12) {
              s.hit = 0.52;
              armCheckSwing(s);
            }
            if (s.hit > 0) applyHit(s);
            keepInBowl(s);
            continue;
          }
          const deadShot =
            world.whistle === "offside" &&
            world.offsideCarrier !== null &&
            world.puck.owner !== world.offsideCarrier;
          if (deadShot) {
            s.vx *= Math.exp(-4 * dt);
            s.vz *= Math.exp(-4 * dt);
            s.x += s.vx * dt;
            s.z += s.vz * dt;
          } else {
            const ai = thinkWithoutPuck(s);
            integrateSkater(s, ai.wx, ai.wz, Math.min(0.7, ai.mag), false, dt);
          }
          keepInBowl(s);
        }
      }
    } else {
      if (
        user &&
        user.kind === "goalie" &&
        (world.whistle === "goal" || world.whistle === "offside")
      ) {
        const wx = world.camRx * act.moveX + world.camFx * act.moveY;
        const wz = world.camRz * act.moveX + world.camFz * act.moveY;
        const mag = Math.hypot(act.moveX, act.moveY);
        const raging = stepGoalWhistleRage(user, act);
        if (!raging) integrateSkater(user, wx, wz, mag, act.burst && !user.backskate, dt);
        keepInBowl(user);
        if (offsideTailLive() && world.puck.owner === user.id) coastOffsidePuck(0);
      }
      if (world.whistle === "offside") {
        /* Glide already slowed everyone but the user. Do not damp the puck again. */
      } else {
        const clearingId = scoredOnGoalie()?.id;
        for (const s of world.skaters) {
          if (user && s.id === user.id && user.kind === "goalie" && world.whistle === "goal")
            continue;
          if (s.kind === "goalie" && (s.stun > 0.04 || s.struck > 0.18 || s.tumble !== 0)) continue;
          if (s.id === clearingId) continue;
          if (s.smashKind > 0 || goalRageBusy(s.id)) continue;
          s.vx *= Math.exp(-4 * dt);
          s.vz *= Math.exp(-4 * dt);
          s.x += s.vx * dt;
          s.z += s.vz * dt;
          if (s.struck > 0) s.struck = Math.max(0, s.struck - dt);
          syncCheckCycle(s);
        }
        if (world.whistle === "goal") {
          world.puck.vx *= Math.exp(-0.35 * dt);
          world.puck.vz *= Math.exp(-0.35 * dt);
        } else if (world.whistle !== "crowd") {
          world.puck.vx *= Math.exp(-3 * dt);
          world.puck.vz *= Math.exp(-3 * dt);
        }
      }
    }
    const clearing = scoredOnGoalie();
    for (const s of world.skaters) {
      if (s.kind !== "goalie") continue;
      if (world.whistle === "offside") continue;
      if (clearing && s.id === clearing.id) continue;
      if (s.stun <= 0.04 && s.struck <= 0.18 && s.tumble === 0) continue;
      decayGoalieDown(s, dt);
      s.x += s.vx * dt;
      s.z += s.vz * dt;
      s.vx *= Math.exp(-2.2 * dt);
      s.vz *= Math.exp(-2.2 * dt);
      collideSkater(s);
      keepInBowl(s);
    }
    separateSkaters();
    for (const s of world.skaters) keepInBowl(s);
    if (world.whistle === "offside") {
      const mine = world.puck.owner === world.userId;
      if (ui.hasPuck !== mine) ui.setHasPuck(mine);
      if (
        !mine &&
        (ui.charge !== 0 ||
          ui.chargeKind !== null ||
          ui.sauce !== 0 ||
          ui.chargeWind !== null ||
          ui.chargeMark !== null)
      ) {
        ui.setCharge(0, null, 0, null, null);
      }
    }
    if (world.whistle === "crowd") stepCrowdPuck(dt);
    stepRef(dt);
    updateCoverPose(dt);
    if (world.whistle === "goal" || offsideTailLive()) recordReplay();
    if (instantWait && world.whistle === "goal" && world.stoppageT >= INSTANT_DELAY_S)
      beginInstantReplay();
    if (world.shootout && !instantOn) parkShootoutBench();
    if (instantWait && world.whistle === "goal") {
      /* Hold the celebration until the replay starts or X skips it. */
    } else if (world.whistle === "crowd") {
      // Goal, offside, and cover keep their own stoppage limits.
      if (world.stoppageT >= 2) {
        if (world.periodOver) return;
        resetWorld({ keepScore: true });
      }
    } else if (
      (world.whistle === "cover" && world.stoppageT >= COVER_STOPPAGE_S) ||
      (world.whistle === "frozen" && world.stoppageT >= FROZEN_DELAY_S) ||
      (world.whistle !== "cover" &&
        world.whistle !== "frozen" &&
        world.stoppageT > goalStoppageLimit())
    ) {
      if (world.periodOver) return;
      if (world.shootout) return;
      if (endScrimmageMatch()) return;
      if (overtimeWinner) {
        endOvertimeMatch();
        return;
      }
      resetWorld({ keepScore: true });
    }
    return;
  }

  const wings = ui.controlProfile === "wings";
  const soLive = world.shootout?.phase === "live" ? world.shootout : null;
  const soAttempt = soLive?.attempts[soLive.attempts.length - 1];
  if (world.shootout?.phase === "done") {
    // An earlier Start hold must not hand the goalie back to a benched skater.
    world.ltReturnId = null;
  } else if (soLive && soAttempt?.side === "home" && act.startDown) holdGoalie(true);
  else if (!soLive && world.shootout?.phase !== "result") holdGoalie(act.startDown);
  const user = world.skaters[world.userId];
  if (!user) {
    dropWingClaims();
    if (getCpuDrillWatch() && ui.clockMode === "drill") stepCpuDrillWatch(dt);
    else if (ui.clockMode === "practice" || ui.clockMode === "scrimmage") stepOpenIce(dt, act);
    return;
  }

  if (world.faceoff) {
    dropWingClaims();
    const taker = world.skaters[world.homeDot] ?? user;
    stepFaceoff(dt, act, taker);
    for (const s of world.skaters) {
      if (s.id === world.homeDot || s.id === world.awayDot || s.kind === "goalie") {
        if (s.kind === "goalie" && s.id !== world.userId) {
          thinkGoalie(s, dt);
          refreshCpuBackskate(s);
        }
        continue;
      }
      refreshCpuBackskate(s);
      if (world.faceoffPhase !== "live" && s.kind === "winger") continue;
      const ai = thinkWithoutPuck(s);
      integrateSkater(s, ai.wx, ai.wz, ai.mag * 0.5, false, dt);
      if (s.hit > 0) applyHit(s);
      keepOutOfCircle(s);
      keepInBowl(s);
    }
    if (user.kind === "goalie") {
      const wx = world.camRx * act.moveX + world.camFx * act.moveY;
      const wz = world.camRz * act.moveX + world.camFz * act.moveY;
      integrateSkater(user, wx, wz, Math.hypot(act.moveX, act.moveY), act.burst, dt);
      if (user.dive <= 0) orientGoalieOut(user, dt);
      keepInBowl(user);
    }
    stepRef(dt);
    separateSkaters();
    let restoreFaceoffLock: (() => void) | null = null;
    if (world.faceoff && useGame.getState().clockMode !== "drill") {
      lockDot(
        world.skaters[world.homeDot],
        world.faceX + defendDir("home") * FACEOFF_DOT_X,
        world.faceZ,
        faceYaw("home"),
      );
      lockDot(
        world.skaters.find((s) => s.id === world.awayDot),
        world.faceX + defendDir("away") * FACEOFF_DOT_X,
        world.faceZ,
        faceYaw("away"),
      );
      if (world.faceoffPhase !== "live") {
        const lane = dropperLane();
        const drop = refForLane(lane);
        drop.x = world.faceX;
        drop.z = world.faceZ + lane * REF_STAND;
        drop.vx = 0;
        drop.vz = 0;
      }
      const pair = faceoffCenters();
      if (pair) {
        const [home, away] = pair;
        const hx = home.x;
        const hz = home.z;
        const ax = away.x;
        const az = away.z;
        const px = world.puck.x;
        const pz = world.puck.z;
        holdFaceoffGap(true);
        restoreFaceoffLock = () => {
          home.x = hx;
          home.z = hz;
          away.x = ax;
          away.z = az;
          world.puck.x = px;
          world.puck.z = pz;
        };
      } else {
        // No opposing forward, so the gap has nobody to push against. The snap
        // still steps the lone center back to the same side of the dot.
        const home = world.homeDot >= 0 ? world.skaters[world.homeDot] : undefined;
        const away =
          world.awayDot >= 0 ? world.skaters.find((s) => s.id === world.awayDot) : undefined;
        const lone = home && !away ? home : away && !home ? away : undefined;
        if (lone && lone.kind !== "goalie") {
          const hx = lone.x;
          const hz = lone.z;
          const back = Math.max(0, FACEOFF_BODY_GAP * 0.5 - FACEOFF_DOT_X);
          lone.x += defendDir(lone.side) * back;
          restoreFaceoffLock = () => {
            lone.x = hx;
            lone.z = hz;
          };
        }
      }
    }
    recordReplay();
    // The snap keeps the body gap. Live roots stay on the dots so the crouch still reaches the puck.
    restoreFaceoffLock?.();
    return;
  }

  if (cpuDrillActive()) parkCpuDrillBystanders();

  const hasPuck = world.puck.owner === user.id;
  const homeGoalie = world.skaters.find((s) => s.side === "home" && s.kind === "goalie");
  const goalieHas = !!homeGoalie && world.puck.owner === homeGoalie.id;
  const wx = world.camRx * act.moveX + world.camFx * act.moveY;
  const wz = world.camRz * act.moveX + world.camFz * act.moveY;
  const mag = Math.hypot(act.moveX, act.moveY);
  if (
    mag > 0.12 ||
    act.aDown ||
    act.xDown ||
    act.yDown ||
    act.bDown ||
    act.burst ||
    act.rtDown ||
    act.ltDown ||
    act.lbDown ||
    act.viewDown ||
    act.startDown ||
    (wings && act.rbDown)
  ) {
    world.lastUserActT = world.time;
  }
  if (world.faceoffA && !act.aDown && !act.aTap && !act.aHoldRel && !act.aEdge) {
    world.faceoffA = false;
  }
  const aReady = !world.faceoffA;
  const canChargePass = aReady && (hasPuck || (goalieHas && user.kind !== "goalie"));
  // B while A is down latches a cancel. Releasing A after that must not pass.
  if (
    !periodEndLive() &&
    canChargePass &&
    act.bEdge &&
    (act.aDown || act.aHoldRel || act.aTap || act.viewDown)
  ) {
    passChargeCancel = true;
    sauceFall = 0;
  }

  if (act.xEdge && opponentOwnsPuck(user)) {
    xPokePress = true;
    xPokeArmed = true;
    world.shotWindupT = 0;
    user.windup = 0;
  }
  const pokePressShot = blockShotFromPokePress(act);
  // The cap runs before either arm site. A held X does not start a new clock.
  // A fresh edge, or a button that is already up, may arm again.
  expireArmedOneTimer();
  if (act.xEdge || act.xTap) oneTimerShotLatched = false;
  else if (!act.xDown && !act.xHeld && !act.xHoldRel) oneTimerShotLatched = false;
  if ((!periodEndLive() || periodEndUserPlay) && hasPuck) {
    if (user.kind === "goalie") {
      const aim = shotAim(act);
      if (
        aReady &&
        !passChargeCancel &&
        (act.aTap || act.aHoldRel) &&
        world.time - world.lastPass > 0.2
      ) {
        fireUserChargedPass(act, user, aim.mx, aim.my, true);
      }
      if (!pokePressShot && (act.xTap || act.xHoldRel) && world.time - world.lastShoot > 0.25) {
        doShot(user, act.moveX, act.moveY, act.xHoldRel, world.shotWindupT);
      }
    } else {
      let passedThis = false;
      const aim = shotAim(act);
      if (
        aReady &&
        !passChargeCancel &&
        (act.aTap || act.aHoldRel) &&
        world.time - world.lastPass > 0.2 &&
        world.time - world.userPossessedAt > 0.2
      ) {
        fireUserChargedPass(act, user, aim.mx, aim.my, false);
        passedThis = true;
      }
      if (passedThis && (act.xDown || act.xEdge || act.xTap || act.xHeld || act.xHoldRel)) {
        armUserOneTimer();
      }
      const snapped = !passedThis && !pokePressShot && tryReboundSnap(user, act);
      const shotWait = ui.clockMode === "drill" ? 0.02 : 0.25;
      if (
        !pokePressShot &&
        !passedThis &&
        !snapped &&
        !world.windupCancel &&
        act.xTap &&
        world.time - world.lastShoot > shotWait
      ) {
        doShot(user, aim.mx, aim.my, false, world.shotWindupT);
      }
      if (
        !pokePressShot &&
        !passedThis &&
        !snapped &&
        !world.windupCancel &&
        act.xHoldRel &&
        world.time - world.lastShoot > shotWait
      ) {
        doShot(user, aim.mx, aim.my, true, world.shotWindupT);
      }
      if (!periodEndLive() && act.yEdge) {
        user.deke = 1.05;
        applyDeke(user);
      } else if (!periodEndLive() && act.yDown && user.deke > 0.08) {
        user.deke = Math.max(user.deke, 0.5);
      }
      const skill = stepSkillStick(
        user,
        act,
        !passedThis && !snapped && world.lastShoot !== world.time,
      );
      if (skill.loading) {
        skillStickLoading = true;
        world.lastUserActT = world.time;
      }
    }
    if (user.deke > 0) tickDeke(user, dt);
    if (!pokePressShot && act.xDown && !world.windupCancel) {
      accumulateOwnedShotWindup(user, dt);
      capBackhandWindup(user);
      if (act.bEdge) {
        world.windupCancel = true;
        user.windup = 0;
        world.shotWindupT = 0;
      } else if (user.kind !== "goalie" && !releaseHeldBackhand(user, act)) {
        markShotPlant();
      }
    } else if (skillStickLoading && user.kind !== "goalie") {
      markShotPlant();
    } else if (user.follow <= 0) {
      user.windup = Math.max(0, user.windup - dt * 3);
      if (!act.xDown) world.shotWindupT = 0;
    }
    if (!act.xDown) world.windupCancel = false;
    if (periodEndLive()) skatePeriodEndContact(user, act, wings, mag, wx, wz);
  } else if (!periodEndLive()) {
    const yHit = act.yEdge;
    const rbPoke = !yHit && skillStickPokePush(user, act);
    const sweep = !yHit && !rbPoke && skillStickSweep(user, act);
    const skillPoke = rbPoke || sweep;
    if (sweep) skillSweepPoke = true;
    if (skillPoke && !act.xEdge) xPokeArmed = false;
    if (skillPoke) skillPokePush = true;
    else armSkillStickHit(user, act, false);
    if (user.kind !== "goalie") stepSkillStick(user, act, false);
    const g = homeGoalie;
    const xGo = act.xEdge || act.xTap || act.xDown || act.xHoldRel;
    if (
      aReady &&
      !passChargeCancel &&
      goalieHas &&
      g &&
      (act.aTap || act.aHoldRel) &&
      world.time - world.lastPass > 0.12
    ) {
      const aim = shotAim(act);
      fireUserChargedPass(act, g, aim.mx, aim.my, true, true);
    } else if (
      goalieHas &&
      g &&
      (act.xTap || act.xHoldRel) &&
      world.time - world.lastShoot > 0.25
    ) {
      const aim = shotAim(act);
      doShot(g, aim.mx, aim.my, act.xHoldRel, world.shotWindupT);
    } else if (aReady && act.aEdge && !goalieHas && !shootoutLive() && !shootoutWinnerDecided()) {
      changePlayer();
    }
    const shotArm = xGo;
    if (user.kind !== "goalie" && (userPassInFlight() || oneTimerRearmLive()) && shotArm) {
      armUserOneTimer();
      if (world.oneTimerArmed) user.poke = 0;
    } else if (!pokePressShot && tryReboundSnap(user, act)) {
      user.poke = 0;
    } else if (
      (act.xEdge || skillPoke) &&
      !goalieHas &&
      (user.kind === "goalie" || (!world.oneTimerArmed && !userPassInFlight()))
    ) {
      if (skillPoke) faceSkillStickPoke(user, act);
      user.poke = 0.34;
      if (user.kind === "goalie") armUserGoaliePokePose(user);
    }
    finishSkillStickHit(user, yHit);
    // Wings dives on RB. Classic and Skill Stick stay on RT, so Skill Stick RB can poke.
    // A skater or goalie without the puck can start a dive through stun, a hit, a pass, or a one-timer.
    // A dive already in progress is left to decay. Releasing during the lunge still drops to recovery.
    // The goalie pose is latched from this stick, left versus right in the goalie's frame.
    const diveDown = wings ? act.rbDown : act.rtDown;
    const diveEdge = wings ? act.rbEdge : act.rtEdge;
    if (user.kind === "goalie") stepUserGoaliePads(user, act);
    else if (diveEdge && world.puck.owner !== user.id && user.dive <= 0) {
      user.poke = 0.52;
      user.dive = 1.5;
    } else if (user.dive > 1 && !diveDown) {
      user.dive = 0.95;
    }
    if (goalieHas && g && !world.oneTimerArmed) {
      // The user is still a skater, but X charges the goalie's shot. Same clock as
      // a user goalie hold. The release above already read shotWindupT.
      if (act.xDown && !world.windupCancel) {
        world.shotWindupT += dt;
        g.windup = Math.min(1, world.shotWindupT / SHOT_FULL_HOLD);
        if (act.bEdge) {
          world.windupCancel = true;
          g.windup = 0;
          world.shotWindupT = 0;
        }
      } else if (g.follow <= 0) {
        g.windup = Math.max(0, g.windup - dt * 3);
        if (!act.xDown) world.shotWindupT = 0;
      }
      if (!act.xDown) world.windupCancel = false;
    } else if (!pokePressShot && !world.oneTimerArmed && user.kind !== "goalie" && !goalieHas) {
      if (act.xDown && !world.windupCancel) {
        world.shotWindupT += dt;
        user.windup = Math.min(1, world.shotWindupT / SHOT_FULL_HOLD);
        if (act.bEdge) {
          world.windupCancel = true;
          user.windup = 0;
          world.shotWindupT = 0;
        }
      } else if (user.follow <= 0) {
        user.windup = Math.max(0, user.windup - dt * 3);
        if (!act.xDown) world.shotWindupT = 0;
      }
      if (!act.xDown) world.windupCancel = false;
    } else if (user.follow <= 0) {
      user.windup = Math.max(0, user.windup - dt * 3);
    }
  } else {
    skatePeriodEndContact(user, act, wings, mag, wx, wz);
    if (user.windup > 0) user.windup = Math.max(0, user.windup - dt * 3);
    if (!act.xDown) world.shotWindupT = 0;
    world.oneTimerArmed = false;
    world.oneTimerSlap = false;
    world.oneTimerPass = false;
    world.oneTimerSaucer = false;
  }

  if (periodEndUserPlay && world.puck.owner !== world.userId) periodEndUserPlay = false;

  if (!periodEndLive() && world.oneTimerArmed) {
    const aim = shotAim(act);
    world.oneTimerMx = aim.mx;
    world.oneTimerMy = aim.my;
    if (act.xHeld && !world.windupCancel) {
      world.oneTimerSlap = true;
      world.shotWindupT += dt;
      const t = oneTimerReceiver();
      if (t) t.windup = Math.min(1, world.shotWindupT / SHOT_FULL_HOLD);
      if (act.bEdge) {
        world.windupCancel = true;
        world.oneTimerSlap = false;
        world.shotWindupT = 0;
        if (t) t.windup = 0;
      }
    }
    if (!act.xDown) world.windupCancel = false;
  }

  if (!periodEndLive()) tryFireArmedOneTimer();

  applyBackskate(user, act);
  keepSkillPokeFacing(user);
  // Through-body pickup has to run when the user is not backskating.
  pokeCheck(user);
  keepSkillHitFacing(user);
  if (user.hit > 0) {
    if (applyHit(user)) world.whiffPending = false;
  } else if (world.whiffPending) {
    world.whiffPending = false;
    if (cpuAttacking()) world.whiffUntil = world.time + 4.5;
  }

  if (!act.aDown && !act.viewDown) passChargeCancel = false;

  const commitStick = shotAim(act);
  trackWindupCommit(user, commitStick.mx, commitStick.my);

  // HUD meters. Pass speed fills from aHoldFor across PASS_FULL_HOLD, and only while A is down.
  // Sauce fills from Select's hold across SAUCE_FULL_HOLD, including while A is still up.
  // The two bars do not share a clock. Both meters full still reads Saucer.
  // Releasing Select while A is still held drains sauceFall. It does not clear on that frame.
  // The shot meter used to step to 0.4, then to full once xHeld (0.28s), and the label always said Slap.
  // Skater bar: snap under 0.1s, wrist until half of SHOT_FULL_HOLD, then slap.
  // A goalie shot, including X while the home goalie has the puck, is one section and no tick.
  // shotKind on the speed line stays the previous release. chargeWind is this windup.
  // A sauce-only hold leaves chargeKind null and chargeWind "Saucer" so the pass bar stays hidden.
  let charge = 0;
  let kind: "pass" | "saucer" | "shot" | null = null;
  let sauce = 0;
  let wind: string | null = null;
  let mark: readonly number[] | null = null;
  if (!periodEndLive() && canChargePass && act.aDown && !passChargeCancel) {
    charge = Math.min(1, Math.max(0, act.aHoldFor) / PASS_FULL_HOLD);
    if (act.viewDown) {
      kind = "saucer";
      sauce = sauceCharge01(sauceHold);
      wind = sauceMeterWind(charge, sauce);
    } else if (sauceFall > 0) {
      kind = "saucer";
      sauce = sauceFall;
      wind = sauceMeterWind(charge, sauce);
    } else {
      kind = "pass";
      wind = "Pass";
    }
  } else if (
    !periodEndLive() &&
    act.xDown &&
    !world.windupCancel &&
    (hasPuck || goalieHas || world.shotWindupT > 0.28)
  ) {
    charge = Math.min(1, Math.max(0, world.shotWindupT) / SHOT_FULL_HOLD);
    kind = "shot";
    const directingGoalie = goalieHas && user.kind !== "goalie";
    const back = hasPuck && user.kind !== "goalie" && windupBackhand(user);
    if ((hasPuck && user.kind === "goalie") || directingGoalie) {
      wind = "Shot";
    } else if (back) {
      wind = "Backhand";
    } else if (!hasPuck && world.oneTimerArmed && world.oneTimerSlap) {
      wind = "Slap";
      mark = ONE_TIMER_NOTCH;
    } else {
      wind =
        charge < SKATER_CHARGE_NOTCHES[0]
          ? "Snap"
          : charge < SKATER_CHARGE_NOTCHES[1]
            ? "Wrist"
            : "Slap";
      mark = SKATER_CHARGE_NOTCHES;
    }
  } else if (!periodEndLive() && canChargePass && act.viewDown && !passChargeCancel) {
    sauce = sauceCharge01(sauceHold);
    wind = "Saucer";
  }
  if (act.xDown) {
    const aim = shotAim(act);
    slapMx = aim.mx;
    slapMy = aim.my;
  }
  if (
    ui.charge !== charge ||
    ui.chargeKind !== kind ||
    ui.sauce !== sauce ||
    ui.chargeWind !== wind ||
    ui.chargeMark !== mark
  ) {
    ui.setCharge(charge, kind, sauce, wind, mark);
  }
  const playGoalie =
    user.kind === "goalie" && world.puck.owner === user.id
      ? user
      : user.kind !== "goalie" && homeGoalie && world.puck.owner === homeGoalie.id
        ? homeGoalie
        : null;
  const chargingPlay =
    !!playGoalie &&
    !periodEndLive() &&
    ((aReady && !passChargeCancel && (act.aDown || act.viewDown)) ||
      (act.xDown && !world.windupCancel));
  goaliePlayChargeId = chargingPlay && playGoalie ? playGoalie.id : -1;

  applyWingClaims(user, act, wings);

  const userGoalie = user.kind === "goalie";
  if (userGoalie && world.puck.owner !== user.id && goalieCreasePokeThreat(user)) {
    user.poke = Math.max(user.poke, 0.52);
  }
  const userDiving = user.dive > 0;
  const userStickIdle = mag < 0.16 && !act.xDown && !act.aDown;
  const userLoose = userGoalie && !hasPuck && userStickIdle && !userDiving && goaliePlayLoose(user);
  const userEscape = userGoalie && !userDiving && keepGoalieOffNet(user, userStickIdle && !hasPuck);
  const userNet =
    userGoalie &&
    !hasPuck &&
    userStickIdle &&
    !userDiving &&
    !userLoose &&
    (goalieLineDepth(user) > 0.05 || goalieAgainstCage(user));
  if (userGoalie && userLoose && !userEscape) goalieLooseSkate.add(user.id);
  else goalieLooseSkate.delete(user.id);
  const awayHomeKeeper = awayShootoutHomeGoalie(user);
  const seriesOver = shootoutWinnerDecided();
  if (userGoalie && !seriesOver && sealIronThreat(user, dt)) {
    // The slide owns this frame for a home or away user goalie.
  } else if (homeGoalieIdleCrease(user, act) && !seriesOver) {
    thinkGoalie(user, dt);
  } else if (userDiving) {
    goalieCircleChase.delete(user.id);
    integrateSkater(user, wx, wz, mag, false, dt);
  } else if (
    !seriesOver &&
    !awayHomeKeeper &&
    !user.backskate &&
    !periodEndLive() &&
    !world.shootout?.goalieUser &&
    (userEscape || userNet)
  ) {
    skateGoalieBack(user, dt);
  } else if (
    !seriesOver &&
    !awayHomeKeeper &&
    !user.backskate &&
    !periodEndLive() &&
    userLoose &&
    !world.shootout?.goalieUser
  ) {
    if (puckAtGoalieCircleTop(user.side)) goalieCircleChase.add(user.id);
    const spot = goalieRetrievePoint(user);
    skateGoalieTo(user, spot.x, spot.z, dt);
  } else {
    if (!aiHasTarget(user.id)) {
      noteAiWish(
        user,
        wx,
        wz,
        mag,
        act.burst && !user.backskate,
        user.kind === "goalie" ? "goalie" : "user",
      );
    }
    integrateSkater(user, wx, wz, mag, act.burst && !user.backskate, dt);
    if (user.kind === "goalie" && user.dive <= 0) orientGoalieOut(user, dt);
  }
  keepInBowl(user);
  squareShotFace(user, dt);
  refreshUserStickCommit(act);

  for (const s of world.skaters) {
    if (s.id === world.userId || s.id === user.id) continue;
    if (s.id === world.wingL || s.id === world.wingR) {
      let sx = wx;
      let sz = wz;
      let sm = mag;
      if (userWinding) {
        const sp = Math.hypot(s.vx, s.vz);
        if (sp > 1) {
          sx = (s.vx / sp) * 0.35;
          sz = (s.vz / sp) * 0.35;
          sm = 0.35;
        } else {
          sx = 0;
          sz = 0;
          sm = 0;
        }
      }
      if (!aiHasTarget(s.id)) noteAiWish(s, sx, sz, sm, false, "support_lane");
      integrateSkater(s, sx, sz, sm, false, dt);
      keepInBowl(s);
      continue;
    }
    refreshCpuBackskate(s);
    const ai = thinkAi(s, dt);
    if (s.kind === "goalie") {
      refreshCpuBackskate(s);
    } else {
      integrateSkater(s, ai.wx, ai.wz, ai.mag, ai.burst, dt);
      squareShotFace(s, dt);
      keepInBowl(s);
    }
  }

  for (const s of world.skaters) {
    if (s.id === world.userId || s.id === user.id) continue;
    if (s.id === world.wingL || s.id === world.wingR) continue;
    cpuDefend(s);
    if (s.poke > 0) pokeCheck(s);
    if (s.hit > 0) applyHit(s);
  }

  separateSkaters();
  for (const s of world.skaters) keepInBowl(s);
  ownGoalieTakeUserPuck(user);
  sealGoalieCircleChases(user.kind === "goalie" && !userStickIdle);

  if (!periodEndLive() && hasPuck && user.kind !== "goalie") {
    const idle =
      mag < 0.12 &&
      !act.aDown &&
      !act.xDown &&
      !act.yDown &&
      !act.bDown &&
      !act.burst &&
      user.deke <= 0;
    if (idle) {
      const n = nearestFoe(user);
      if (n.foe && n.d < 1.85) world.idlePokeT += dt;
      else world.idlePokeT = Math.max(0, world.idlePokeT - dt * 0.35);
      if (
        world.idlePokeT >= 2 &&
        n.foe &&
        n.d < 1.85 &&
        !userStickCommit &&
        !skillProtectBlocks(user, n.foe)
      ) {
        cpuIdlePoke(n.foe, user);
      }
    } else {
      world.idlePokeT = 0;
    }
  } else {
    world.idlePokeT = 0;
  }

  easeBurstPoses(dt);
  restrainLiveShootout();
  settleSkaterBoards();
  stepPuck(dt);
  claimDefendingGoaliePuck(dt);
  if (!world.stoppage) checkCover(dt, act);
  updateCoverPose(dt);
  stepRef(dt);
  autoSwitchToHolder();
  if (world.wingL === world.userId || world.wingL === world.puck.owner) world.wingL = null;
  if (world.wingR === world.userId || world.wingR === world.puck.owner) world.wingR = null;

  const mine = world.puck.owner === world.userId;
  if (ui.hasPuck !== mine) ui.setHasPuck(mine);

  tickShotSpeed();
  settleLiveShootout();
  dropDecidedShootoutPuck();
  if (world.shootout?.phase === "done") parkShootoutBench();
  recordReplay();
}

/** Period countdown uses real time. Sim steps are scaled by the game-speed slider. */
function clockDt(dt: number): number {
  return dt / gameSpeedRate(useGame.getState().gameSpeed);
}

const SIM_STEP = 1 / 60;
let playAcc = 0;

/** One rendered frame. Game speed scales how many sim steps run, not the period clock. */
export function stepPlayFrame(realDt: number): void {
  const d = Math.min(realDt, 0.1);
  playAcc += d * gameSpeedRate(useGame.getState().gameSpeed);
  let n = 0;
  while (playAcc >= SIM_STEP && n < 8) {
    stepSim(SIM_STEP);
    playAcc -= SIM_STEP;
    n++;
  }
}

export function resetPlayFrame(): void {
  playAcc = 0;
}

const wearRows: WearSkater[] = [];

function wearClockNow(): WearClock {
  const ui = useGame.getState();
  const mode = ui.clockMode;
  if (mode === "game" || mode === "roller") {
    const roller = mode === "roller";
    const periods = roller ? ROLLER_PERIODS : GAME_PERIODS;
    const format = roller ? ui.rollerOtFormat : ui.otFormat;
    const regOt = format === "reg" && world.period > periods;
    const periodLength = regOt ? REG_OT_SECONDS : roller ? ROLLER_PERIOD_SECONDS : PERIOD_SECONDS;
    return { mode, periodClock: world.periodClock, periodLength };
  }
  return { mode, periodClock: world.periodClock, periodLength: null };
}

function wearSkatersNow(): readonly WearSkater[] {
  const src = world.skaters;
  wearRows.length = src.length;
  for (let i = 0; i < src.length; i++) {
    const s = src[i]!;
    let row = wearRows[i];
    if (!row) {
      row = {
        id: s.id,
        side: s.side,
        number: s.number,
        kind: s.kind,
        x: s.x,
        z: s.z,
        vx: s.vx,
        vz: s.vz,
        yaw: s.yaw,
        stride: s.stride,
        dive: s.dive,
      };
      wearRows[i] = row;
    }
    row.id = s.id;
    row.side = s.side;
    row.number = s.number;
    row.kind = s.kind;
    row.x = s.x;
    row.z = s.z;
    row.vx = s.vx;
    row.vz = s.vz;
    row.yaw = s.backskate ? faceYaw(s.side) : s.yaw;
    row.stride = s.stride;
    row.dive = s.dive;
  }
  return wearRows;
}

export function stepSim(dt: number): void {
  dropFrameCollisions();
  const act = readActions();
  stepActions = act;
  trackSkillStick(act);
  if (stepInstantReplay(dt, act)) return;
  if (stepPause(dt, act)) return;
  const ui = useGame.getState();
  if (!ui.playing) return;
  stepPlay(dt, act);
  if (!world.replay) {
    settleSkaterBoards();
    noteSkateWear(dt, wearSkatersNow(), wearClockNow());
  }
}

export function installControlsProbe(): void {
  window.__controlsTest = {
    getYaw: () => world.skaters[world.userId]?.yaw ?? 0,
    getSpeed: () => {
      const s = world.skaters[world.userId];
      return s ? Math.hypot(s.vx, s.vz) : 0;
    },
    setKeys: (codes: string[]) => setInjectedKeys(codes),
    getReplay: () => ({
      on: world.replay,
      t: world.replayT,
      maxT: replaySpan(),
      playing: world.replayPlaying,
      pct: replayPct,
      lx: world.replayCam.lx,
      ly: world.replayCam.ly,
      lz: world.replayCam.lz,
      theta: world.replayCam.theta,
      phi: world.replayCam.phi,
      radius: world.replayCam.radius,
      px: world.puck.x,
      py: world.puck.y,
      pz: world.puck.z,
      lock: replayLock.kind,
      lockIndex: replayLock.kind === "skater" ? replayLock.index : -1,
      frameLocked: replayFrameLock,
      editId: replayEditId ?? -1,
      sx: replayLock.kind === "skater" ? (world.skaters[replayLock.index]?.x ?? 0) : 0,
      sz: replayLock.kind === "skater" ? (world.skaters[replayLock.index]?.z ?? 0) : 0,
      nSkaters: world.skaters.length,
    }),
    getDebug: () => {
      const s = world.skaters[world.userId];
      const g = world.skaters.find((p) => p.kind === "goalie" && p.side === "away");
      return {
        yaw: s?.yaw ?? 0,
        x: s?.x ?? 0,
        z: s?.z ?? 0,
        userId: world.userId,
        camFx: world.camFx,
        camFz: world.camFz,
        camRx: world.camRx,
        camRz: world.camRz,
        faceoff: world.faceoff,
        owner: world.puck.owner ?? -1,
        phase:
          world.faceoffPhase === "hold"
            ? 0
            : world.faceoffPhase === "lower"
              ? 1
              : world.faceoffPhase === "fake"
                ? 2
                : world.faceoffPhase === "drop"
                  ? 3
                  : 4,
        faceT: world.faceoffT,
        puckY: world.puck.y,
        paused: useGame.getState().paused ? 1 : 0,
        playing: useGame.getState().playing ? 1 : 0,
        camMode:
          useGame.getState().camMode === "classic"
            ? 0
            : useGame.getState().camMode === "chase"
              ? 1
              : useGame.getState().camMode === "broadcast"
                ? 2
                : useGame.getState().camMode === "high"
                  ? 3
                  : 4,
        camAdjust: useGame.getState().camAdjust ? 1 : 0,
        freeCamLive: useGame.getState().freeCamLive ? 1 : 0,
        homeScore: useGame.getState().homeScore,
        awayScore: useGame.getState().awayScore,
        whistle:
          useGame.getState().whistle === "goal"
            ? 1
            : useGame.getState().whistle === "cover"
              ? 2
              : 0,
        puckX: world.puck.x,
        puckZ: world.puck.z,
        puckVx: world.puck.vx,
        lastShotDist: world.lastShotDist,
        homeWingerX:
          world.skaters.find(
            (p) => p.side === "home" && p.kind === "winger" && p.id !== world.homeDot,
          )?.x ?? 0,
        homeWingerZ:
          world.skaters.find(
            (p) => p.side === "home" && p.kind === "winger" && p.id !== world.homeDot,
          )?.z ?? 0,
        camX: (world as { camX?: number }).camX ?? 0,
        camY: (world as { camY?: number }).camY ?? 0,
        camZ: (world as { camZ?: number }).camZ ?? 0,
        idlePokeT: world.idlePokeT,
        faceX: world.faceX,
        faceZ: world.faceZ,
        wrapBehind: world.wrapBehind ? 1 : 0,
        goalieZ: g?.z ?? 0,
        goalieX: g?.x ?? 0,
        coverT: world.coverT,
        coverPose: g?.coverPose ?? 0,
        refLane: world.refLane,
        refZ: world.ref.z,
        ref2Z: world.ref2.z,
        userKind: s?.kind === "goalie" ? 1 : 0,
        homeKit: useGame.getState().homeKit,
        awayKit: useGame.getState().awayKit,
        awaySkate: world.skaters.filter((p) => p.side === "away" && p.kind !== "goalie").length,
        homeSkate: world.skaters.filter((p) => p.side === "home" && p.kind !== "goalie").length,
      };
    },
    setPose: (x: number, z: number, yaw: number) => {
      const s = world.skaters[world.userId];
      if (!s) return;
      s.x = x;
      s.z = z;
      s.yaw = yaw;
      s.vx = 0;
      s.vz = 0;
    },
    skipToLive: () => {
      resetPassChain();
      world.faceoff = true;
      world.faceoffPhase = "live";
      world.faceoffT = 0;
      world.puck.x = world.faceX;
      world.puck.z = world.faceZ;
      world.puck.y = PUCK_Y;
      world.puck.owner = null;
      const drop = refForLane(dropperLane());
      drop.handY = PUCK_Y;
      drop.pose = "drop";
    },
    launchPuck: (x: number, z: number, vx: number, vz: number) => {
      world.faceoff = false;
      world.faceoffPhase = "live";
      world.stoppage = false;
      world.whistle = null;
      clearDelayedOffside();
      world.puck.owner = null;
      world.puck.x = x;
      world.puck.z = z;
      world.puck.y = PUCK_Y;
      world.puck.vx = vx;
      world.puck.vz = vz;
      world.puck.vy = 0;
      useGame.getState().setWhistle(null);
    },
    parkGoalies: () => {
      for (const s of world.skaters) {
        if (s.kind !== "goalie") continue;
        s.z = 1.55;
        s.trackZ = 1.55;
        s.trackVz = 0;
      }
    },
    tick: (n: number) => {
      const steps = Math.max(1, Math.min(400, Math.round(n)));
      for (let i = 0; i < steps; i++) stepSim(1 / 60);
    },
    forceCover: (side: "home" | "away" = "away", z = 1.6) => {
      const g = world.skaters.find((p) => p.kind === "goalie" && p.side === side);
      if (!g) return;
      world.faceoff = false;
      world.faceoffPhase = "live";
      world.stoppage = false;
      world.whistle = null;
      g.z = z;
      g.trackZ = z;
      noteUserPossession(g.id);
      world.puck.owner = g.id;
      world.puck.x = g.x;
      world.puck.z = z;
      world.puck.y = PUCK_Y;
      world.puck.vx = 0;
      world.puck.vz = 0;
      world.coverT = 0;
      world.coverSideZ = z;
      world.goalieSaveT = world.time;
      g.coverPose = 1;
      if (side === "home") {
        world.userId = g.id;
        world.userPossessedAt = world.time;
      }
      useGame.getState().setWhistle(null);
    },
    forceGoal: (net?: 1 | -1) => {
      const side = net === -1 || net === 1 ? net : world.homeAttack;
      const want: "home" | "away" = side === world.homeAttack ? "home" : "away";
      const scorer =
        world.skaters.find(
          (p) => p.id === world.userId && p.side === want && p.kind !== "goalie",
        ) ?? world.skaters.find((p) => p.side === want && p.kind !== "goalie");
      if (scorer) world.lastShooter = scorer.id;
      world.puck.x = side * GOAL_LINE_X + side * 0.3;
      world.puck.z = 0;
      startStoppage("goal", side);
    },
  };
}

function moveMapKey<T>(map: Map<number, T>, from: number, to: number): void {
  if (from === to || !map.has(from)) return;
  const value = map.get(from)!;
  map.delete(from);
  map.set(to, value);
}

function moveSetKey(set: Set<number>, from: number, to: number): void {
  if (from === to || !set.has(from)) return;
  set.delete(from);
  set.add(to);
}

function forgetSkaterId(id: number): void {
  if (world.puck.owner === id) world.puck.owner = null;
  if (world.userId === id) world.userId = -1;
  if (world.homeDot === id) world.homeDot = -1;
  if (world.awayDot === id) world.awayDot = -1;
  if (world.lastPassTo === id) world.lastPassTo = null;
  if (world.lastPasser === id) world.lastPasser = null;
  if (world.lastShooter === id) world.lastShooter = null;
  if (world.ltReturnId === id) world.ltReturnId = null;
  if (world.wingL === id) world.wingL = null;
  if (world.wingR === id) world.wingR = null;
  if (world.offsideCarrier === id) world.offsideCarrier = null;
  if (world.lastHitter === id) world.lastHitter = null;
  if (world.creasePokeGoalie === id) world.creasePokeGoalie = null;
  if (world.namedPoseIndex === id) world.namedPoseIndex = null;
  if (world.benchDump?.id === id) world.benchDump = null;
  if (stickLooseBy === id) stickLooseBy = -1;
  if (stickLooseFrom === id) stickLooseFrom = -1;
  if (userAProtectId === id) userAProtectId = -1;
  if (userXProtectId === id) userXProtectId = -1;
  if (pressPrimary === id) pressPrimary = -1;
  if (pressSecond === id) pressSecond = -1;
  if (goalieReleaseId === id) goalieReleaseId = -1;
  if (passChaseId === id) passChaseId = -1;
  passIntercepts.delete(id);
  if (passInterceptPrimary === id) passInterceptPrimary = -1;
  if (pathChaseId === id) pathChaseId = -1;
  if (pathChaseAway === id) pathChaseAway = -1;
  if (dLedRushId === id) dLedRushId = -1;
  dLedLaneZ.delete(id);
  if (nzSafetyId === id) nzSafetyId = -1;
  if (endChaseHome === id) endChaseHome = -1;
  if (endChaseAway === id) endChaseAway = -1;
  if (precedeId === id) precedeId = null;
  delayOnside = delayOnside.filter((n) => n !== id);
  if (passSpeedCutFor === id) passSpeedCutFor = -1;
  clearCpuOtId(id);
  releasePassChainHoldId(id);
  if (goalieRageId === id) goalieRageId = null;
  if (boardCutId === id) boardCutId = -1;
  if (depthId === id) depthId = -1;
  ozHold.delete(id);
  wingAim.delete(id);
  playLooseMem.delete(id);
  goalieCircleChase.delete(id);
  goalieLooseSkate.delete(id);
  goalieBehindSince.delete(id);
  goalieNetEscape.delete(id);
  pressPeelAt.delete(id);
  pressPeelEnd.delete(id);
  cpuDekeAt.delete(id);
  cpuOtLook.delete(id);
  goalieDiveSave.delete(id);
  postMemo.delete(id);
  barMemo.delete(id);
  goalieMidBlade.delete(id);
  burstPoseW.delete(id);
  passerCheckedAt.delete(id);
  dekeCommit.delete(id);
  userCheckSkaters.delete(id);
  checkCloseLeft.delete(id);
  checkAbsorbed.delete(id);
  checkCycleIds.delete(id);
  delete cheerSlots[id];
  stickRages = stickRages.filter((rec) => rec.id !== id);
  goalRefChecks = goalRefChecks.filter((job) => job.id !== id);
  if (world.lineBrawl) {
    world.lineBrawl.pairs = world.lineBrawl.pairs.filter((p) => p.home !== id && p.away !== id);
    if (world.lineBrawl.focus === id || world.lineBrawl.pairs.length === 0) world.lineBrawl = null;
  }
}

function rewriteSkaterId(from: number, to: number): void {
  if (from === to) return;
  const num = (v: number) => (v === from ? to : v);
  const nul = (v: number | null) => (v === from ? to : v);
  world.userId = num(world.userId);
  if (world.puck.owner === from) world.puck.owner = to;
  world.homeDot = num(world.homeDot);
  world.awayDot = num(world.awayDot);
  world.lastPassTo = nul(world.lastPassTo);
  world.lastPasser = nul(world.lastPasser);
  world.lastShooter = nul(world.lastShooter);
  world.ltReturnId = nul(world.ltReturnId);
  world.wingL = nul(world.wingL);
  world.wingR = nul(world.wingR);
  world.offsideCarrier = nul(world.offsideCarrier);
  world.lastHitter = nul(world.lastHitter);
  world.creasePokeGoalie = nul(world.creasePokeGoalie);
  world.namedPoseIndex = nul(world.namedPoseIndex);
  if (world.benchDump?.id === from) world.benchDump.id = to;
  stickLooseBy = num(stickLooseBy);
  stickLooseFrom = num(stickLooseFrom);
  userAProtectId = num(userAProtectId);
  userXProtectId = num(userXProtectId);
  pressPrimary = num(pressPrimary);
  pressSecond = num(pressSecond);
  goalieReleaseId = num(goalieReleaseId);
  passChaseId = num(passChaseId);
  moveMapKey(passIntercepts, from, to);
  passInterceptPrimary = num(passInterceptPrimary);
  pathChaseId = num(pathChaseId);
  pathChaseAway = num(pathChaseAway);
  dLedRushId = num(dLedRushId);
  moveMapKey(dLedLaneZ, from, to);
  nzSafetyId = num(nzSafetyId);
  endChaseHome = num(endChaseHome);
  endChaseAway = num(endChaseAway);
  if (precedeId === from) precedeId = to;
  delayOnside = delayOnside.map((n) => (n === from ? to : n));
  passSpeedCutFor = num(passSpeedCutFor);
  retargetCpuOtId(from, to);
  retargetPassChainHoldId(from, to);
  if (goalieRageId === from) goalieRageId = to;
  boardCutId = num(boardCutId);
  depthId = num(depthId);
  moveMapKey(ozHold, from, to);
  moveMapKey(wingAim, from, to);
  moveMapKey(playLooseMem, from, to);
  moveSetKey(goalieCircleChase, from, to);
  moveSetKey(goalieLooseSkate, from, to);
  moveMapKey(goalieBehindSince, from, to);
  moveSetKey(goalieNetEscape, from, to);
  moveMapKey(pressPeelAt, from, to);
  moveMapKey(pressPeelEnd, from, to);
  moveMapKey(cpuDekeAt, from, to);
  moveMapKey(cpuOtLook, from, to);
  moveMapKey(goalieDiveSave, from, to);
  moveMapKey(postMemo, from, to);
  moveMapKey(barMemo, from, to);
  moveMapKey(goalieMidBlade, from, to);
  moveMapKey(burstPoseW, from, to);
  moveMapKey(passerCheckedAt, from, to);
  moveMapKey(dekeCommit, from, to);
  for (const rec of dekeCommit.values()) if (rec.deker === from) rec.deker = to;
  moveSetKey(userCheckSkaters, from, to);
  moveMapKey(checkCloseLeft, from, to);
  moveSetKey(checkAbsorbed, from, to);
  moveSetKey(checkCycleIds, from, to);
  if (cheerSlots[from]) {
    cheerSlots[to] = cheerSlots[from]!;
    delete cheerSlots[from];
  }
  for (const rec of stickRages) if (rec.id === from) rec.id = to;
  for (const job of goalRefChecks) if (job.id === from) job.id = to;
  if (world.lineBrawl) {
    if (world.lineBrawl.focus === from) world.lineBrawl.focus = to;
    for (const pair of world.lineBrawl.pairs) {
      if (pair.home === from) pair.home = to;
      if (pair.away === from) pair.away = to;
    }
  }
}

function removeSkater(s: Skater): void {
  let id = s.id;
  if (world.skaters[id] !== s) {
    id = world.skaters.indexOf(s);
    if (id < 0) return;
  }
  forgetSkaterId(id);
  const last = world.skaters.length - 1;
  if (id !== last) {
    const moved = world.skaters[last]!;
    world.skaters[id] = moved;
    rewriteSkaterId(moved.id, id);
    moved.id = id;
  }
  world.skaters.pop();
}

function kindList(side: "home" | "away", kind: SkaterKind): Skater[] {
  return world.skaters
    .filter((p) => p.side === side && p.kind === kind)
    .sort((a, b) => a.id - b.id);
}

function chooseKeep(list: Skater[], count: number): Skater[] {
  if (count <= 0) return [];
  if (list.length <= count) return list;
  const rank = (s: Skater) => {
    if (s.id === world.userId) return 0;
    if (world.puck.owner === s.id) return 1;
    if (world.faceoff && (s.id === world.homeDot || s.id === world.awayDot)) return 2;
    return 3;
  };
  return [...list].sort((a, b) => rank(a) - rank(b) || a.id - b.id).slice(0, count);
}

function nextJersey(side: "home" | "away", kind: SkaterKind, used: Set<number>): number {
  const nums = side === "home" ? HOME_NUMS : AWAY_NUMS;
  const list = kind === "goalie" ? nums.g : kind === "defense" ? nums.d : nums.o;
  for (const n of list) {
    if (n != null && !used.has(n)) return n;
  }
  let n = kind === "goalie" ? 31 : kind === "defense" ? 4 : 9;
  while (used.has(n)) n += 1;
  return n;
}

function placeIncoming(s: Skater, indexAmongKind: number): void {
  s.vx = 0;
  s.vz = 0;
  s.yaw = faceYaw(s.side);
  const sign = defendDir(s.side);
  if (s.kind === "goalie") {
    s.x = sign * (GOAL_LINE_X - 0.9);
    s.z = 0;
    return;
  }
  if (world.faceoff) {
    const zOff = laneZ(4, indexAmongKind % 4, 3.2);
    s.x = world.faceX + sign * (FACEOFF_R + 1.15);
    s.z = world.faceZ + zOff;
    return;
  }
  if (s.kind === "defense") {
    s.x = sign * 16;
    s.z = laneZ(Math.max(2, indexAmongKind + 1), indexAmongKind, 4.4);
    return;
  }
  s.x = sign * (7.2 + (indexAmongKind % 2) * 2.4);
  s.z = laneZ(Math.max(2, indexAmongKind + 1), indexAmongKind, 5.4);
}

function ensureLiveUser(): void {
  const cur = world.userId >= 0 ? world.skaters[world.userId] : undefined;
  if (cur && cur.side === "home") return;
  const home = world.skaters.filter((s) => s.side === "home");
  const pick =
    centerForward(world.skaters, "home") ?? home.find((s) => s.kind !== "goalie") ?? home[0];
  world.userId = pick ? pick.id : -1;
}

function syncSideLineup(side: "home" | "away", lu: Lineup): void {
  const slots: { kind: SkaterKind; n: number }[] = [
    { kind: "goalie", n: lu.g },
    { kind: "defense", n: lu.d },
    { kind: "winger", n: lu.o },
  ];
  const drop: Skater[] = [];
  const add: { kind: SkaterKind; index: number }[] = [];
  for (const slot of slots) {
    const have = kindList(side, slot.kind);
    const keep = new Set(chooseKeep(have, slot.n));
    for (const s of have) if (!keep.has(s)) drop.push(s);
    for (let i = have.length; i < slot.n; i++) add.push({ kind: slot.kind, index: i });
  }
  drop.sort((a, b) => b.id - a.id);
  for (const s of drop) removeSkater(s);
  const used = new Set<number>();
  for (const s of world.skaters) if (s.side === side) used.add(s.number);
  for (const slot of add) {
    const num = nextJersey(side, slot.kind, used);
    used.add(num);
    const s = makeSkater(world.skaters.length, side, slot.kind, num, 0, 0);
    placeIncoming(s, slot.index);
    world.skaters.push(s);
  }
}

/** Match the on-ice roster to the live lineup. Clock, score, puck, and whistle stay. */
export function applyLiveLineup(side: "home" | "away"): void {
  const ui = useGame.getState();
  if (!ui.playing || regOtIce() || world.shootout) return;
  const lu = side === "home" ? ui.liveHome : ui.liveAway;
  syncSideLineup(side, lu);
  ensureLiveUser();
  pressCacheT = Number.NaN;
  depthFrame = Number.NaN;
  const mine = world.puck.owner !== null && world.puck.owner === world.userId;
  if (ui.hasPuck !== mine) ui.setHasPuck(mine);
  if (!mine && ui.chargeKind) ui.setCharge(0, null);
}

function debugSeedFromUrl(): number | null {
  if (typeof window === "undefined" || typeof window.location?.search !== "string") return null;
  const raw = new URLSearchParams(window.location.search).get("seed");
  if (raw === null || raw === "") return null;
  const n = Number(raw);
  if (!Number.isInteger(n) || n < 0 || n > 0xffffffff) return null;
  return n;
}

const debugSeed = debugSeedFromUrl();
if (debugSeed !== null) setSimSeed(debugSeed);
const positioningLive = {
  get PRESS_JOIN() {
    return PRESS_JOIN;
  },
  get pressPeelAt() {
    return pressPeelAt;
  },
  get pressPeelEnd() {
    return pressPeelEnd;
  },
  get pressCacheT() {
    return pressCacheT;
  },
  set pressCacheT(v: any) {
    pressCacheT = v;
  },
  get pressPrimary() {
    return pressPrimary;
  },
  set pressPrimary(v: any) {
    pressPrimary = v;
  },
  get pressSecond() {
    return pressSecond;
  },
  set pressSecond(v: any) {
    pressSecond = v;
  },
  get ozHold() {
    return ozHold;
  },
  get ozEntrySide() {
    return ozEntrySide;
  },
  set ozEntrySide(v: any) {
    ozEntrySide = v;
  },
  get ozEntryFrame() {
    return ozEntryFrame;
  },
  set ozEntryFrame(v: any) {
    ozEntryFrame = v;
  },
  get boardRide() {
    return boardRide;
  },
  set boardRide(v: any) {
    boardRide = v;
  },
  get boardBank() {
    return boardBank;
  },
  set boardBank(v: any) {
    boardBank = v;
  },
  get passCaromHit() {
    return passCaromHit;
  },
  set passCaromHit(v: any) {
    passCaromHit = v;
  },
  get rimFor() {
    return rimFor;
  },
  set rimFor(v: any) {
    rimFor = v;
  },
  get rimAt() {
    return rimAt;
  },
  set rimAt(v: any) {
    rimAt = v;
  },
  get rimAlong() {
    return rimAlong;
  },
  set rimAlong(v: any) {
    rimAlong = v;
  },
  get rimBank() {
    return rimBank;
  },
  set rimBank(v: any) {
    rimBank = v;
  },
  get rimTouched() {
    return rimTouched;
  },
  set rimTouched(v: any) {
    rimTouched = v;
  },
  get rimOffWall() {
    return rimOffWall;
  },
  set rimOffWall(v: any) {
    rimOffWall = v;
  },
  get rimX() {
    return rimX;
  },
  set rimX(v: any) {
    rimX = v;
  },
  get rimZ() {
    return rimZ;
  },
  set rimZ(v: any) {
    rimZ = v;
  },
  get boardPassIntent() {
    return boardPassIntent;
  },
  set boardPassIntent(v: any) {
    boardPassIntent = v;
  },
  get passMeet() {
    return passMeet;
  },
  set passMeet(v: any) {
    passMeet = v;
  },
  get END_CHASE_PAD() {
    return END_CHASE_PAD;
  },
  get wingAim() {
    return wingAim;
  },
  get wingAimFrame() {
    return wingAimFrame;
  },
  set wingAimFrame(v: any) {
    wingAimFrame = v;
  },
  get passChaseFrame() {
    return passChaseFrame;
  },
  set passChaseFrame(v: any) {
    passChaseFrame = v;
  },
  get passChaseId() {
    return passChaseId;
  },
  set passChaseId(v: any) {
    passChaseId = v;
  },
  get pathChaseFrame() {
    return pathChaseFrame;
  },
  set pathChaseFrame(v: any) {
    pathChaseFrame = v;
  },
  get pathChaseId() {
    return pathChaseId;
  },
  set pathChaseId(v: any) {
    pathChaseId = v;
  },
  get pathChaseAway() {
    return pathChaseAway;
  },
  set pathChaseAway(v: any) {
    pathChaseAway = v;
  },
  get dLedRushId() {
    return dLedRushId;
  },
  set dLedRushId(v: any) {
    dLedRushId = v;
  },
  get dLedLaneZ() {
    return dLedLaneZ;
  },
  get nzSafetyFrame() {
    return nzSafetyFrame;
  },
  set nzSafetyFrame(v: any) {
    nzSafetyFrame = v;
  },
  get nzSafetyId() {
    return nzSafetyId;
  },
  set nzSafetyId(v: any) {
    nzSafetyId = v;
  },
  get endChaseHome() {
    return endChaseHome;
  },
  set endChaseHome(v: any) {
    endChaseHome = v;
  },
  get endChaseAway() {
    return endChaseAway;
  },
  set endChaseAway(v: any) {
    endChaseAway = v;
  },
  get passIntercepts() {
    return passIntercepts;
  },
  get passInterceptFrame() {
    return passInterceptFrame;
  },
  set passInterceptFrame(v: any) {
    passInterceptFrame = v;
  },
  get passInterceptPrimary() {
    return passInterceptPrimary;
  },
  set passInterceptPrimary(v: any) {
    passInterceptPrimary = v;
  },
  get otMeetFrame() {
    return otMeetFrame;
  },
  set otMeetFrame(v: any) {
    otMeetFrame = v;
  },
  get otMeetId() {
    return otMeetId;
  },
  set otMeetId(v: any) {
    otMeetId = v;
  },
  get otMeetPass() {
    return otMeetPass;
  },
  set otMeetPass(v: any) {
    otMeetPass = v;
  },
  get otMeetLatched() {
    return otMeetLatched;
  },
  set otMeetLatched(v: any) {
    otMeetLatched = v;
  },
  get RUSH_JOIN_BEHIND() {
    return RUSH_JOIN_BEHIND;
  },
  get cornerCalm() {
    return cornerCalm;
  },
  get faceoffWonAt() {
    return faceoffWonAt;
  },
  set faceoffWonAt(v: any) {
    faceoffWonAt = v;
  },
  get faceoffBreakoutUntil() {
    return faceoffBreakoutUntil;
  },
  set faceoffBreakoutUntil(v: any) {
    faceoffBreakoutUntil = v;
  },
  get faceoffDSpot() {
    return faceoffDSpot;
  },
  get depthFrame() {
    return depthFrame;
  },
  set depthFrame(v: any) {
    depthFrame = v;
  },
  get depthId() {
    return depthId;
  },
  set depthId(v: any) {
    depthId = v;
  },
  get boardCutId() {
    return boardCutId;
  },
  set boardCutId(v: any) {
    boardCutId = v;
  },
  get boardCutX() {
    return boardCutX;
  },
  set boardCutX(v: any) {
    boardCutX = v;
  },
  get boardCutZ() {
    return boardCutZ;
  },
  set boardCutZ(v: any) {
    boardCutZ = v;
  },
  get wallFrame() {
    return wallFrame;
  },
  set wallFrame(v: any) {
    wallFrame = v;
  },
  get wallPlan() {
    return wallPlan;
  },
  set wallPlan(v: any) {
    wallPlan = v;
  },
  get halfRangeDir() {
    return halfRangeDir;
  },
  get boardLeavePass() {
    return boardLeavePass;
  },
  set boardLeavePass(v: any) {
    boardLeavePass = v;
  },
  get railFrame() {
    return railFrame;
  },
  set railFrame(v: any) {
    railFrame = v;
  },
  get railCache() {
    return railCache;
  },
  set railCache(v: any) {
    railCache = v;
  },
  get railExportDirty() {
    return railExportDirty;
  },
  set railExportDirty(v: any) {
    railExportDirty = v;
  },
  get release() {
    return release;
  },
  set release(v: any) {
    release = v;
  },
  get replayTrajectoryInvalid() {
    return replayTrajectoryInvalid;
  },
  set replayTrajectoryInvalid(v: any) {
    replayTrajectoryInvalid = v;
  },
};
bindPositioningSim({
  simLive: positioningLive,
  cpuMul,
  attackDir,
  defendDir,
  nearestFoe,
  goalieCircleTop,
  chaseEndAt,
  aimPastGoal,
  pursueAroundNet,
  puckOzSide,
  zoneAtX,
  attackSign,
  mustHoldOnside,
  teammatesOf,
  nearestBoards,
  rayBoard,
  rideTangent,
  seatOnRide,
  selfBoardShooter,
  rushCounts,
});
const aiLive = {
  get pressPeelAt() {
    return pressPeelAt;
  },
  get pressPeelEnd() {
    return pressPeelEnd;
  },
  get stickLooseUntil() {
    return stickLooseUntil;
  },
  set stickLooseUntil(v: any) {
    stickLooseUntil = v;
  },
  get stickLooseBy() {
    return stickLooseBy;
  },
  set stickLooseBy(v: any) {
    stickLooseBy = v;
  },
  get ozHold() {
    return ozHold;
  },
  get passMeet() {
    return passMeet;
  },
  set passMeet(v: any) {
    passMeet = v;
  },
  get passIntercepts() {
    return passIntercepts;
  },
  get passInterceptFrame() {
    return passInterceptFrame;
  },
  set passInterceptFrame(v: any) {
    passInterceptFrame = v;
  },
  get passInterceptPrimary() {
    return passInterceptPrimary;
  },
  set passInterceptPrimary(v: any) {
    passInterceptPrimary = v;
  },
  get otMeetFrame() {
    return otMeetFrame;
  },
  set otMeetFrame(v: any) {
    otMeetFrame = v;
  },
  get otMeetId() {
    return otMeetId;
  },
  set otMeetId(v: any) {
    otMeetId = v;
  },
  get RUSH_JOIN_BEHIND() {
    return RUSH_JOIN_BEHIND;
  },
  get cornerCalm() {
    return cornerCalm;
  },
  get faceoffDSpot() {
    return faceoffDSpot;
  },
  get boardCutX() {
    return boardCutX;
  },
  set boardCutX(v: any) {
    boardCutX = v;
  },
  get boardCutZ() {
    return boardCutZ;
  },
  set boardCutZ(v: any) {
    boardCutZ = v;
  },
  get BOARD_ONE_TIMER_CAP() {
    return BOARD_ONE_TIMER_CAP;
  },
  get aiNotes() {
    return aiNotes;
  },
  get puckReleasedAt() {
    return puckReleasedAt;
  },
  set puckReleasedAt(v: any) {
    puckReleasedAt = v;
  },
  get primaryLooseLock() {
    return primaryLooseLock;
  },
  set primaryLooseLock(v: any) {
    primaryLooseLock = v;
  },
  get looseMissId() {
    return looseMissId;
  },
  set looseMissId(v: any) {
    looseMissId = v;
  },
  get looseMissPass() {
    return looseMissPass;
  },
  set looseMissPass(v: any) {
    looseMissPass = v;
  },
  get loosePuckDist() {
    return loosePuckDist;
  },
  get looseClosing() {
    return looseClosing;
  },
  get loosePlanFrame() {
    return loosePlanFrame;
  },
  set loosePlanFrame(v: any) {
    loosePlanFrame = v;
  },
  get loosePlan() {
    return loosePlan;
  },
  set loosePlan(v: any) {
    loosePlan = v;
  },
};
bindAiSim({
  aiLive,
  cpuMul,
  userMul,
  userIdle,
  refreshCpuBackskate,
  attackDir,
  defendDir,
  nearestFoe,
  chaseEndAt,
  looseEnd,
  retrieveAroundNet,
  thinkGoalie,
  stickBlade,
  puckOzSide,
  offsidesLive,
  sideOzPossession,
  ozShelfX,
  mustHoldOnside,
  boardOneTimerAge,
  shootAtNet,
  aiPass,
  rushCounts,
  defendersInLane,
  dekeCommitOf,
  dekeCommitBlocks,
  disarmDekeBite,
  dekeMissPoint,
  applyDeke,
  whiffHot,
  armCheckSwing,
  boardRailDefense,
  aiHasTarget,
  noteAiTarget,
  noteAiWish,
  exportCanClaim,
  coastProjectedPuck,
  periodEndLive,
  shootoutWinnerDecided,
});
bindWorldSim({
  faceYaw,
  defendDir,
});
bindPhysicsSim({
  faceYaw,
  cpuMul,
  userMul,
  cageClearZ,
  chaseRoom,
  onIce,
  liveBoardPose,
  burstPoseWeight,
  goaliePace,
  goalieSkateCap,
  shootoutCpuShooter,
  periodEndLive,
  boardPassLoose,
  heldBody,
  decayGoalieDown,
  syncCheckCycle,
  keepOnside,
  keepHomeDefenseInOz,
  resistAttackingBlue,
  noteAiMotor,
  keepSkillHitFacing,
  keepSkillPokeFacing,
  stepCheckClose,
  noteShoulderCheck,
  endCheckSwing,
  noteBackhandWindup,
  logGoalieMove,
  bowlUserChecks,
  holdFaceoffGap,
  readShotPlantKeep: () => shotPlantKeep,
  readUserWinding: () => userWinding,
  divePokeRoll,
  shoulderCheckArmed,
  userCheckSkaters,
  userCheckRefs,
});
bindPuckSim({
  postMemoKeySlot: {
    get current() {
      return postMemoKey;
    },
    set current(v: any) {
      postMemoKey = v;
    },
  },
  barMemoKeySlot: {
    get current() {
      return barMemoKey;
    },
    set current(v: any) {
      barMemoKey = v;
    },
  },
  bankOtFirstSlot: {
    get current() {
      return bankOtFirst;
    },
    set current(v: any) {
      bankOtFirst = v;
    },
  },
  bankOtPassSlot: {
    get current() {
      return bankOtPass;
    },
    set current(v: any) {
      bankOtPass = v;
    },
  },
  boardBankSlot: {
    get current() {
      return boardBank;
    },
    set current(v: any) {
      boardBank = v;
    },
  },
  boardHitStepSlot: {
    get current() {
      return boardHitStep;
    },
    set current(v: any) {
      boardHitStep = v;
    },
  },
  boardLeavePassSlot: {
    get current() {
      return boardLeavePass;
    },
    set current(v: any) {
      boardLeavePass = v;
    },
  },
  boardPassIntentSlot: {
    get current() {
      return boardPassIntent;
    },
    set current(v: any) {
      boardPassIntent = v;
    },
  },
  boardRideSlot: {
    get current() {
      return boardRide;
    },
    set current(v: any) {
      boardRide = v;
    },
  },
  chargedClearSlot: {
    get current() {
      return chargedClear;
    },
    set current(v: any) {
      chargedClear = v;
    },
  },
  chargedPassPowerSlot: {
    get current() {
      return chargedPassPower;
    },
    set current(v: any) {
      chargedPassPower = v;
    },
  },
  chargedSauceSlot: {
    get current() {
      return chargedSauce;
    },
    set current(v: any) {
      chargedSauce = v;
    },
  },
  diveBlockSeatIdSlot: {
    get current() {
      return diveBlockSeatId;
    },
    set current(v: any) {
      diveBlockSeatId = v;
    },
  },
  goalieBankLiveSlot: {
    get current() {
      return goalieBankLive;
    },
    set current(v: any) {
      goalieBankLive = v;
    },
  },
  heightProfileSlot: {
    get current() {
      return heightProfile;
    },
    set current(v: any) {
      heightProfile = v;
    },
  },
  ironResolvedSlot: {
    get current() {
      return ironResolved;
    },
    set current(v: any) {
      ironResolved = v;
    },
  },
  lineCrossXSlot: {
    get current() {
      return lineCrossX;
    },
    set current(v: any) {
      lineCrossX = v;
    },
  },
  lineCrossYSlot: {
    get current() {
      return lineCrossY;
    },
    set current(v: any) {
      lineCrossY = v;
    },
  },
  lineCrossZSlot: {
    get current() {
      return lineCrossZ;
    },
    set current(v: any) {
      lineCrossZ = v;
    },
  },
  lineSaveSideSlot: {
    get current() {
      return lineSaveSide;
    },
    set current(v: any) {
      lineSaveSide = v;
    },
  },
  meshAbsorbShotSlot: {
    get current() {
      return meshAbsorbShot;
    },
    set current(v: any) {
      meshAbsorbShot = v;
    },
  },
  meshContactUsedSlot: {
    get current() {
      return meshContactUsed;
    },
    set current(v: any) {
      meshContactUsed = v;
    },
  },
  oneTimerRearmOpenSlot: {
    get current() {
      return oneTimerRearmOpen;
    },
    set current(v: any) {
      oneTimerRearmOpen = v;
    },
  },
  passCaromHitSlot: {
    get current() {
      return passCaromHit;
    },
    set current(v: any) {
      passCaromHit = v;
    },
  },
  passMeetSlot: {
    get current() {
      return passMeet;
    },
    set current(v: any) {
      passMeet = v;
    },
  },
  passReleaseAtSlot: {
    get current() {
      return passReleaseAt;
    },
    set current(v: any) {
      passReleaseAt = v;
    },
  },
  passReleaseChargeSlot: {
    get current() {
      return passReleaseCharge;
    },
    set current(v: any) {
      passReleaseCharge = v;
    },
  },
  passReleaseIceSlot: {
    get current() {
      return passReleaseIce;
    },
    set current(v: any) {
      passReleaseIce = v;
    },
  },
  passSpeedCutForSlot: {
    get current() {
      return passSpeedCutFor;
    },
    set current(v: any) {
      passSpeedCutFor = v;
    },
  },
  releaseSlot: {
    get current() {
      return release;
    },
    set current(v: any) {
      release = v;
    },
  },
  releasePinSlot: {
    get current() {
      return releasePin;
    },
    set current(v: any) {
      releasePin = v;
    },
  },
  rimRideSlot: {
    get current() {
      return rimRide;
    },
    set current(v: any) {
      rimRide = v;
    },
  },
  sauceFlatNextSlot: {
    get current() {
      return sauceFlatNext;
    },
    set current(v: any) {
      sauceFlatNext = v;
    },
  },
  sauceLandChargeSlot: {
    get current() {
      return sauceLandCharge;
    },
    set current(v: any) {
      sauceLandCharge = v;
    },
  },
  sauceMayLeaveSlot: {
    get current() {
      return sauceMayLeave;
    },
    set current(v: any) {
      sauceMayLeave = v;
    },
  },
  shotIronSlot: {
    get current() {
      return shotIron;
    },
    set current(v: any) {
      shotIron = v;
    },
  },
  BASE_IRON_Y,
  CROSSBAR_R,
  PASS_ARRIVE,
  PASS_CHECK_BEFORE,
  PASS_CHECK_CUT,
  PASS_CONE,
  PASS_FULL_HOLD,
  PASS_FULL_MPH,
  PASS_TAP_MPH,
  PLATEAU_FULL_S,
  PLATEAU_PASS_AT,
  PUCK_R,
  SAUCE_BOARD_CLAMP_BELOW,
  SAUCE_FULL_HOLD,
  SAUCE_LOW_Y,
  SAUCE_MODERATE_AT,
  aimIsBoard,
  allowWrapTuck,
  alongWallSide,
  alreadyInCageOrBehind,
  applyGoalieSave,
  attackDir,
  beginGoalBank,
  beginPassSpeedTrack,
  blockDiveBodies,
  blockLaneTouch,
  blockStanceShot,
  blockUprightShot,
  boardPress,
  bounceWallName,
  cageZone,
  cancelOneTimerIfBoardMissed,
  carrierIntoOwnMouth,
  checkOffside,
  clearBoardNear,
  clearShotShape,
  clearShotTrack,
  clearedMouthOnEntry,
  cornerSnipeLive,
  crossedGoalMouth,
  defendingGoalie,
  dropInsideNet,
  ejectFromCage,
  fitCpuSaucer,
  goalieCoversMouth,
  goaliePuckHold,
  goalieShotSide,
  holdMeshRest,
  inCageVolume,
  interceptGoalieFlight,
  keepCarriedPuckSolid,
  keepOwnCageSolid,
  kickGoalieMiss,
  laneBlocked,
  launchGlassRide,
  lineSaveRebound,
  lineSaveWhiff,
  lineTouchAt,
  maybeCreaseDeflect,
  maybeCrowdStoppage,
  maybeRedirect,
  mouthAt,
  mouthTopY,
  nearestBoards,
  nearestFoe,
  noteExportBounce,
  noteLooseBoardHit,
  noteLooseRelease,
  notePuckCollision,
  noteRimTouch,
  noteShootoutContacts,
  noteShotOnGoal,
  onGloveSave,
  onIce,
  overWall,
  passerCheckedAt,
  periodEndLive,
  placeOnWall,
  puckClearsFlatDive,
  puckFullyInNet,
  puckVolumeMaxY,
  rayBoard,
  rearBasePipeStrike,
  reboundCageBase,
  reflectCylinder,
  releasePracticeGoalPuck,
  rememberOnIce,
  sealCageShell,
  sealTopShelf,
  seatDiveBlockContact,
  seatGlassRide,
  seatPuckOnContact,
  segmentCircle,
  settleBoardPass,
  shellAlongLimit,
  shootoutLive,
  shotAtThisNet,
  shotFromOutsideOz,
  spillCheckedPuck,
  stepBoardGlide,
  stepGoalBank,
  stepRimRide,
  stickBlade,
  stopForGoal,
  stripByGoalie,
  teammatesOf,
  tickFrozenPuck,
  tickTopShelfFreeze,
  tryDefendPost,
  tryGoalieSweep,
  tryPickup,
  trySave,
  updateWrapFlag,
  userStickCommitHolds,
  writeRebound,
});
bindFaceoffSim({
  world,
  attackDir,
  defendDir,
  faceYaw,
  leftWingSign,
  turnToward,
  forwardRoleOf,
  centerForward,
  laneZ,
  refStayPut,
  refOnAbsorb,
});
bindDrillSim({
  world,
  resetWorld,
  defendDir,
  HOLD_T,
  LOWER_T,
  PUCK_Y,
  REF_BOARD_Z,
  REF_STAND,
  advanceCheckedRef,
  armFaceoffBackSkate,
  atCrossbarOrAbove,
  bouncePuckCage,
  collideRefIce,
  containPuckBoards,
  holdCheckedRef,
  inCageVolume,
  lockDot,
  mouthTopY,
  noteUserPossession,
  puckDrag,
  puckFullyInNet,
  refBackInPlay,
  refOnAbsorb,
  refStayPut,
  runningDraft,
  shotHeight,
  startStoppage,
  stickBlade,
  turnToward,
  writePauseDraft,
  clearIronResolved,
  takeIronResolved,
  ironResolvedNow,
});
bindCpuSim({
  world,
  attackDir,
  defendDir,
  userPressIds,
  readNzSafetyFrame,
  writeNzSafetyFrame,
  readNzSafetyId,
  writeNzSafetyId,
  nearestFoe,
  passTraffic,
  teammatesOf,
  userIdle,
  passOrigin,
  cpuReleaseSharp,
  defendersInLane,
  laneBlocked,
  carrierInOffensiveZone,
  oddManTriangleRush,
  bestPassTarget,
  aiPass,
  cpuMul,
  whiffHot,
  shootAtNet,
});
bindGoalieSim({
  world,
  attackDir,
  defendDir,
  faceYaw,
  turnToward,
  zoneAtX,
  goalieFromLine,
  goalieCircleTop,
  stickBlade,
  goaliePostClear,
  goalieRouteBlocked,
  goalieLineDepth,
  chaseRoom,
  onIce,
  PUCK_Y,
  postContact,
  barContact,
  ironThreat,
  shotMouthCrossZ,
  limitReleasedCreaseZ,
  collideSkater,
  cpuReleaseSharp,
  releaseCoverPz: (id: number) => goalieReleaseCover.get(id)?.pz ?? null,
  skaterLocal,
  goalieHandSavePose,
  ironDefensePose,
  shotTopCornerHand,
  goaliePokeCheckPose,
  goalieZKind,
  goalieButterflyPose,
  boardPassLoose,
  boardRailSamples,
  railCatchPoint,
  railCoverTime,
  railSamplePlayable,
  canReachBoardRail,
  earliestRailMeetT,
  finishRailSpot,
  boardPassRemainsInAttackingZone,
  integrateSkater,
  keepInBowl,
  noteAiTarget,
  ontoPassPuck,
  retrieveAroundNet,
  GOALIE_HOLD,
  PASS_FULL_HOLD,
  SAUCE_FULL_HOLD,
  SHOT_FULL_HOLD,
  nearestFoe,
  opposingGoalie,
  clearPassTarget,
  doGoalieOutlet,
  withChargedPass,
  tapePass,
  freeAimToLane,
  rideDir,
  launchGlassRide,
  goalieLengthPlay,
  goalieShotChargeMps,
  goalieSkateCap,
  pausePassChainHold,
  stopPassChainHold,
  noteGoaliePlayRelease,
  shootoutBlocksPuckPlay,
  goaliePuckHold,
  noteUserPossession,
  noteControl,
  noteChainReception,
  readPassReleaseIce: () => passReleaseIce,
  readPassReleaseAt: () => passReleaseAt,
  readPassReleaseCharge: () => passReleaseCharge,
  readChargedPassPower: () => chargedPassPower,
  writeChargedPassPower: (power: number | null) => {
    chargedPassPower = power;
  },
  periodEndLive,
  shotAtThisNet,
  noteRelease,
  launchPuck,
  failShootoutRebound,
  glassRideLive,
  goalieStickLoose: (id: number) => stickLooseBy === id && world.time < stickLooseUntil,
  markGoalieStickLoose: (id: number) => {
    stickLooseUntil = world.time + 0.3;
    stickLooseBy = id;
    stickLooseFrom = id;
  },
});
resetWorld();

declare global {
  interface Window {
    __hfb?: {
      pause: () => void;
    };
    __controlsTest?: {
      getYaw: () => number;
      getSpeed: () => number;
      setKeys: (codes: string[]) => void;
      getReplay?: () => {
        on: boolean;
        t: number;
        maxT: number;
        playing: boolean;
        pct: number;
        lx: number;
        ly: number;
        lz: number;
        px: number;
        py: number;
        pz: number;
        lock: "free" | "puck" | "skater";
        lockIndex: number;
        sx: number;
        sz: number;
        nSkaters: number;
      };
      getDebug?: () => Record<string, number | boolean>;
      setPose?: (x: number, z: number, yaw: number) => void;
      skipToLive?: () => void;
      launchPuck?: (x: number, z: number, vx: number, vz: number) => void;
      parkGoalies?: () => void;
      tick?: (n: number) => void;
      forceGoal?: () => void;
      forceCover?: (side?: "home" | "away", z?: number) => void;
    };
  }
}
