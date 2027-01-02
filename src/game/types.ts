import type { GoaliePartShape } from "./goalieParts";
import { BLUE_X, GOAL_LINE_X, RINK_W } from "./rink";
import {
  lineupTotal,
  modeLineupCap,
  useGame,
  type Lineup,
  type ShootoutAttempt,
  type ShootoutRounds,
  type ShotKind,
  type WhistleKind,
} from "./store";

export type SkaterKind = "winger" | "defense" | "goalie";
export type FaceoffPhase = "hold" | "lower" | "fake" | "drop" | "live";

export type Skater = {
  id: number;
  side: "home" | "away";
  kind: SkaterKind;
  number: number;
  x: number;
  z: number;
  vx: number;
  vz: number;
  yaw: number;
  stride: number;
  lean: number;
  bank: number;
  radius: number;
  burst: number;
  deke: number;
  hit: number;
  stun: number;
  poke: number;
  struck: number;
  /** Non-zero is a full fall. Zero is absorb, staying up. Not the twist. */
  tumble: number;
  /** Reaction twist. Zero on a fall, signed on absorb. */
  tumbleSpin: number;
  windup: number;
  follow: number;
  trackZ: number;
  trackVz: number;
  celebrate: number;
  smash: number;
  smashKind: number;
  smashHit: number;
  coverPose: number;
  lPad: number;
  rPad: number;
  dive: number;
  gloveFlash: number;
  /** LB stance. Torso faces the other end; vx/vz still carry the skates. */
  backskate: boolean;
  /** Skill Stick aimed deke. −1 forehand, 0 neutral, +1 backhand. Not the Y auto-deke. */
  stickPull: number;
  /** Ice projection of the hip, the same point as the player ring. */
  comX: number;
  comZ: number;
  /** Posed goalie prisms. Absent on skaters and until the live mesh has been sampled. */
  goaliePartShapes?: GoaliePartShape[];
};

export type Puck = {
  x: number;
  z: number;
  y: number;
  vx: number;
  vz: number;
  vy: number;
  owner: number | null;
};

export type DrillGhost = Puck & { age: number; strike: boolean };

export type DrillCard = {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  rx: number;
  ry: number;
  rz: number;
  sx: number;
  sy: number;
  sz: number;
  w: number;
  h: number;
  pts: number;
  age: number;
  flutter: number;
};

export type RefPose = "idle" | "drop" | "goal" | "cover";

export type Referee = {
  x: number;
  z: number;
  yaw: number;
  pose: RefPose;
  poseT: number;
  handY: number;
  vx: number;
  vz: number;
  struck: number;
  /** Non-zero is a full fall. Zero is absorb. Not the twist. */
  tumble: number;
  /** Reaction twist. Zero on a fall, signed on absorb. */
  tumbleSpin: number;
};

export type FreeCam = {
  theta: number;
  phi: number;
  radius: number;
  tx: number;
  ty: number;
  tz: number;
  captured: boolean;
};

export type ReplayCam = {
  theta: number;
  phi: number;
  radius: number;
  lx: number;
  ly: number;
  lz: number;
};

export type BenchDump = {
  id: number;
  t: number;
  dur: number;
  x0: number;
  z0: number;
  x1: number;
  z1: number;
  y: number;
  phase: "fly" | "bench" | "back";
  kind: "help" | "shove";
  gap: boolean;
};

export type BrawlPair = {
  home: number;
  away: number;
  ko: boolean;
  celeb: number;
  hx: number;
  hz: number;
  ax: number;
  az: number;
  homeSwing: number;
  awaySwing: number;
  homeKind: 0 | 1;
  awayKind: 0 | 1;
};

export type LineBrawl = {
  t: number;
  focus: number;
  last: 0 | 1 | 2;
  lastAt: number;
  pairs: BrawlPair[];
};

export type ShootoutPhase = "approach" | "flight" | "result" | "live" | "done";

/** Live shootout. Attempts are copied onto the store for the HUD. */
export type ShootoutLive = {
  first: "home" | "away";
  order: { home: number[]; away: number[] };
  attempts: ShootoutAttempt[];
  phase: ShootoutPhase;
  t: number;
  scores: boolean;
  shooterId: number;
  releaseX: number;
  /** Cleared at each attempt. Away-shootout crease control follows the stick each frame. */
  goalieUser: boolean;
  /** Furthest attack-axis center of the shooter this attempt. Backing up from it fails. */
  backAlong: number;
  /** world.time when this attempt started. Earlier saves do not count. */
  startedAt: number;
  /** The defending goalie has touched the puck since startedAt. */
  goalieTouch: boolean;
  /** world.time of that goalie touch. A later skater touch fails the attempt. */
  goalieTouchAt: number;
  /** Scheduled rounds before sudden death. Fixed when the series starts. */
  rounds: ShootoutRounds;
};

export type World = {
  time: number;
  skaters: Skater[];
  puck: Puck;
  userId: number;
  lastShoot: number;
  lastPass: number;
  lastPassTo: number | null;
  lastPasser: number | null;
  /** world.time when this user last became the puck owner. */
  userPossessedAt: number;
  oneTimerUntil: number;
  faceoff: boolean;
  faceoffT: number;
  faceoffA: boolean;
  faceoffPhase: FaceoffPhase;
  faceoffFakes: number;
  faceoffAimX: number;
  faceoffAimY: number;
  homeDot: number;
  awayDot: number;
  faceX: number;
  faceZ: number;
  camFx: number;
  camFz: number;
  camRx: number;
  camRy: number;
  camRz: number;
  camUx: number;
  camUy: number;
  camUz: number;
  camX: number;
  camY: number;
  camZ: number;
  ref: Referee;
  ref2: Referee;
  ref3: Referee;
  ref4: Referee;
  stoppage: boolean;
  stoppageT: number;
  coverT: number;
  whistle: WhistleKind;
  userSx: number;
  userSy: number;
  userVisible: boolean;
  puckSx: number;
  puckSy: number;
  puckVisible: boolean;
  lastShotSlap: boolean;
  lastShotBackhand: boolean;
  lastShotKind: ShotKind | null;
  lastShotOneTimer: boolean;
  lastShotRedirect: boolean;
  lastShooter: number | null;
  lastShotDist: number;
  lastShotCorner: boolean;
  lastShotCornerSide: number;
  shotWindupT: number;
  oneTimerArmed: boolean;
  oneTimerSlap: boolean;
  oneTimerMx: number;
  oneTimerMy: number;
  oneTimerPass: boolean;
  oneTimerSaucer: boolean;
  puckOz: 0 | 1 | -1;
  delayedOffside: 0 | 1 | -1;
  shotSpeedLive: boolean;
  shotSpeedMax: number;
  windupCancel: boolean;
  wrapBehind: boolean;
  wrapSide: number;
  drillGone: boolean[];
  scrimmageHomeGone: boolean[];
  scrimmageAwayGone: boolean[];
  drillFlash: number[];
  drillShot: boolean;
  drillCheer: number;
  drillGhosts: DrillGhost[];
  drillCards: DrillCard[];
  drillWon: boolean;
  drillElapsed: number;
  drillView: number;
  goalTicker: number;
  goalSide: "home" | "away" | null;
  goalieSaveT: number;
  coverSideZ: number;
  idlePokeT: number;
  aimCompassLock: "up" | "down" | "left" | "right" | null;
  refLane: number;
  ltReturnId: number | null;
  wingL: number | null;
  wingR: number | null;
  offsideCarrier: number | null;
  freeCam: FreeCam;
  pauseDirty: boolean;
  freeCamReapply: boolean;
  /** User picked a camera mode on the load screen or while paused. */
  camPick: boolean;
  pauseRestoreMode: string;
  replay: boolean;
  replayT: number;
  replayNet: 1 | -1;
  replayKind: "goal" | "pause" | null;
  replayHardCut: boolean;
  replayPlaying: boolean;
  replayCam: ReplayCam;
  goalPuckT: number;
  goalBank: { side: 1 | -1; hits: number[]; i: number; t: number } | null;
  lastPassX: number;
  lastPassZ: number;
  lastOneTimerDanger: number;
  reboundN: number;
  reboundSoft: boolean;
  lastHitter: number | null;
  lastHitTime: number;
  lastUserActT: number;
  periodClock: number;
  periodOver: boolean;
  periodEndT: number;
  period: number;
  periodView: number;
  /** Regular-season shootout. Null during playoff overtime and regulation. */
  shootout: ShootoutLive | null;
  goalieRecallT: number;
  goalieShot: "score" | "out" | null;
  whiffUntil: number;
  whiffPending: boolean;
  ppRelease: "home" | "away" | null;
  ppChaos: boolean;
  creasePokeN: number;
  creasePokeGoalie: number | null;
  /** Completed home passes. Time never clears this; faceoff, goal, and away possession do. */
  passChain: number;
  homeAttack: 1 | -1;
  benchDump: BenchDump | null;
  lineBrawl: LineBrawl | null;
  /** PlayerMesh skips pose writes while a pose editor drives the joints. */
  poseEditorActive: boolean;
  /** Save is in flight. Pose writes stay off even if a bake frame starts. */
  poseEditorLock: boolean;
  /** Gallery or the pose editor is holding a still. Live play leaves this false. */
  poseHold: boolean;
  /** Named still to stamp from poseOverrides.json. Null keeps the procedural pose. */
  namedPose: string | null;
  /** Skater index that namedPose applies to. */
  namedPoseIndex: number | null;
};

export type DrillTarget = { col: number; row: number; pts: number };

let faceYaw!: (side: "home" | "away") => number;
let defendDir!: (side: "home" | "away") => number;

/** Filled once from sim.ts before the first skater is spawned. No import cycle. */
export function bindWorldSim(bind: {
  faceYaw: (side: "home" | "away") => number;
  defendDir: (side: "home" | "away") => number;
}): void {
  faceYaw = bind.faceYaw;
  defendDir = bind.defendDir;
}

// Slots: g starter then backup, d LD then RD, o LW, C, RW. Later entries are added skaters only.
export const HOME_NUMS = { g: [39, 31], d: [7, 8, 4, 5], o: [62, 29, 88, 9, 10, 12] };
export const AWAY_NUMS = { g: [41, 30], d: [42, 84, 2, 3], o: [92, 11, 91, 13, 14, 15] };

export function benchGoalieNumber(side: "home" | "away", onIceG: number): number {
  const nums = side === "home" ? HOME_NUMS : AWAY_NUMS;
  if (onIceG >= 1) return nums.g[1] ?? nums.g[0] ?? 30;
  return nums.g[0] ?? 1;
}

export function penaltyNumbers(side: "home" | "away", lu: Lineup): number[] {
  const nums = side === "home" ? HOME_NUMS : AWAY_NUMS;
  const unused: number[] = [];
  for (let i = lu.o; i < 3; i++) {
    const n = nums.o[i];
    if (n != null) unused.push(n);
  }
  for (let i = lu.d; i < 2; i++) {
    const n = nums.d[i];
    if (n != null) unused.push(n);
  }
  if (lu.g < 1 && nums.g[0] != null) unused.push(nums.g[0]);
  const cap = modeLineupCap(useGame.getState().clockMode);
  return unused.slice(0, Math.max(0, cap - lineupTotal(lu)));
}

/** Periods 1 and 3. Home defends +X, the end beside the home bench. */
export const OPENING_HOME_ATTACK = -1 as const;

export const world: World = {
  time: 0,
  skaters: [],
  puck: { x: 0, z: 0, y: 0.9, vx: 0, vz: 0, vy: 0, owner: null },
  userId: 0,
  lastShoot: -10,
  lastPass: -10,
  lastPassTo: null,
  lastPasser: null,
  userPossessedAt: -10,
  oneTimerUntil: -10,
  faceoff: true,
  faceoffT: 0,
  faceoffA: false,
  faceoffPhase: "hold",
  faceoffFakes: 0,
  faceoffAimX: 0,
  faceoffAimY: 0,
  homeDot: 0,
  awayDot: 0,
  faceX: 0,
  faceZ: 0,
  camFx: 1,
  camFz: 0,
  camRx: 0,
  camRy: 0,
  camRz: 1,
  camUx: 0,
  camUy: 1,
  camUz: 0,
  camX: 0,
  camY: 8,
  camZ: 0,
  ref: {
    x: 0,
    z: 1.12,
    yaw: 0,
    pose: "drop",
    poseT: 0,
    handY: 1.38,
    vx: 0,
    vz: 0,
    struck: 0,
    tumble: 0,
    tumbleSpin: 0,
  },
  ref2: {
    x: 0,
    z: -12.8,
    yaw: 0,
    pose: "idle",
    poseT: 0,
    handY: 1.38,
    vx: 0,
    vz: 0,
    struck: 0,
    tumble: 0,
    tumbleSpin: 0,
  },
  ref3: {
    x: -(BLUE_X + 4.5),
    z: RINK_W / 2 - 1.15,
    yaw: 0,
    pose: "idle",
    poseT: 0,
    handY: 1.38,
    vx: 0,
    vz: 0,
    struck: 0,
    tumble: 0,
    tumbleSpin: 0,
  },
  ref4: {
    x: -(BLUE_X + 4.5),
    z: -(RINK_W / 2 - 1.15),
    yaw: 0,
    pose: "idle",
    poseT: 0,
    handY: 1.38,
    vx: 0,
    vz: 0,
    struck: 0,
    tumble: 0,
    tumbleSpin: 0,
  },
  stoppage: false,
  stoppageT: 0,
  coverT: 0,
  whistle: null,
  userSx: 0,
  userSy: 0,
  userVisible: true,
  puckSx: 0,
  puckSy: 0,
  puckVisible: true,
  lastShotSlap: false,
  lastShotBackhand: false,
  lastShotKind: null,
  lastShotOneTimer: false,
  lastShotRedirect: false,
  lastShooter: null,
  lastShotDist: 0,
  lastShotCorner: false,
  lastShotCornerSide: 0,
  shotWindupT: 0,
  oneTimerArmed: false,
  oneTimerSlap: false,
  oneTimerMx: 0,
  oneTimerMy: 0,
  oneTimerPass: false,
  oneTimerSaucer: false,
  puckOz: 0,
  delayedOffside: 0,
  shotSpeedLive: false,
  shotSpeedMax: 0,
  windupCancel: false,
  wrapBehind: false,
  wrapSide: 0,
  drillGone: [false, false, false, false, false, false, false, false],
  scrimmageHomeGone: [],
  scrimmageAwayGone: [],
  drillFlash: [0, 0, 0, 0, 0, 0, 0, 0],
  drillShot: false,
  drillCheer: 0,
  drillGhosts: [],
  drillCards: [],
  drillWon: false,
  drillElapsed: 0,
  drillView: 0,
  goalTicker: 0,
  goalSide: null,
  goalieSaveT: -10,
  coverSideZ: 0,
  idlePokeT: 0,
  aimCompassLock: null,
  refLane: 1,
  ltReturnId: null,
  wingL: null,
  wingR: null,
  offsideCarrier: null,
  freeCam: { theta: Math.PI * 0.5, phi: 0.72, radius: 28, tx: 0, ty: 0.5, tz: 0, captured: false },
  pauseDirty: false,
  freeCamReapply: false,
  camPick: false,
  pauseRestoreMode: "classic",
  replay: false,
  replayT: 0,
  replayNet: 1,
  replayKind: null,
  replayHardCut: false,
  replayPlaying: true,
  replayCam: { theta: 2.2, phi: 0.82, radius: 14, lx: 0, ly: 0.5, lz: 0 },
  goalPuckT: 0,
  goalBank: null,
  lastPassX: 0,
  lastPassZ: 0,
  lastOneTimerDanger: 0,
  reboundN: 0,
  reboundSoft: false,
  lastHitter: null,
  lastHitTime: -10,
  lastUserActT: 0,
  periodClock: 1200,
  periodOver: false,
  periodEndT: 0,
  period: 1,
  periodView: 0,
  shootout: null,
  goalieRecallT: 0,
  goalieShot: null,
  whiffUntil: -10,
  whiffPending: false,
  ppRelease: null,
  ppChaos: false,
  creasePokeN: 0,
  creasePokeGoalie: null,
  passChain: 0,
  homeAttack: OPENING_HOME_ATTACK,
  benchDump: null,
  lineBrawl: null,
  poseEditorActive: false,
  poseEditorLock: false,
  poseHold: false,
  namedPose: null,
  namedPoseIndex: null,
};

export function makeSkater(
  id: number,
  side: "home" | "away",
  kind: SkaterKind,
  number: number,
  x: number,
  z: number,
): Skater {
  return {
    id,
    side,
    kind,
    number,
    x,
    z,
    vx: 0,
    vz: 0,
    yaw: faceYaw(side),
    stride: id * 0.7,
    lean: 0,
    bank: 0,
    radius: kind === "goalie" ? 0.58 : 0.42,
    burst: 0,
    deke: 0,
    hit: 0,
    stun: 0,
    poke: 0,
    struck: 0,
    tumble: 0,
    tumbleSpin: 0,
    windup: 0,
    follow: 0,
    trackZ: 0,
    trackVz: 0,
    celebrate: 0,
    smash: 0,
    smashKind: 0,
    smashHit: 0,
    coverPose: 0,
    lPad: 0.18,
    rPad: 0.18,
    dive: 0,
    gloveFlash: 0,
    backskate: false,
    stickPull: 0,
    comX: x,
    comZ: z,
  };
}

export function laneZ(count: number, i: number, span: number): number {
  if (count <= 1) return 0;
  return -span + (2 * span * i) / (count - 1);
}

export function spawnSide(side: "home" | "away", lu: Lineup, startId: number): Skater[] {
  const sign = defendDir(side);
  const nums = side === "home" ? HOME_NUMS : AWAY_NUMS;
  const out: Skater[] = [];
  let id = startId;
  const netX = sign * (GOAL_LINE_X - 0.9);

  if (lu.g > 0) {
    out.push(makeSkater(id++, side, "goalie", nums.g[0]!, netX, 0));
  }
  for (let i = 0; i < lu.d; i++) {
    const z = laneZ(lu.d, i, 4.4);
    out.push(makeSkater(id++, side, "defense", nums.d[i] ?? 5 + i, sign * 16, z));
  }
  for (let i = 0; i < lu.o; i++) {
    const z = laneZ(lu.o, i, 5.4);
    const x = sign * (7.2 + (i % 2) * 2.4);
    out.push(makeSkater(id++, side, "winger", nums.o[i] ?? 10 + i, x, z));
  }
  return out;
}
