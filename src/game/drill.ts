import {
  bounce,
  cageDepthAt,
  reflectBoard,
  resolveCage,
  resolveRink,
  BLUE_X,
  FACEOFF_EZ_X,
  FACEOFF_SPOT_Z,
  GOAL_H,
  GOAL_LINE_X,
  GOAL_W,
  RINK_W,
} from "./rink";
import { simRand } from "./rng";
import {
  armCpuKitCycle,
  useGame,
  type DrillTargets,
  type OtFormat,
  type PlayMode,
  type ShootoutRounds,
} from "./store";
import type { DrillGhost, DrillTarget, Puck, Referee, Skater, World } from "./sim";

type DrillPauseDraft = {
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

type IronResolved = "in" | "back" | "out" | null;

let world!: World;
let resetWorld!: (opts?: { keepScore?: boolean; keepReplay?: boolean }) => void;
let defendDir!: (side: "home" | "away") => number;
let HOLD_T!: number;
let LOWER_T!: number;
let PUCK_Y!: number;
let REF_BOARD_Z!: number;
let REF_STAND!: number;
let advanceCheckedRef!: (r: Referee, dt: number) => void;
let armFaceoffBackSkate!: () => void;
let atCrossbarOrAbove!: (y: number) => boolean;
let bouncePuckCage!: (puck: Puck, prevX: number, prevZ: number, prevY: number) => void;
let collideRefIce!: (r: Referee) => void;
let containPuckBoards!: (puck: Puck) => boolean;
let holdCheckedRef!: (r: Referee, netX: number, dt: number) => void;
let inCageVolume!: (x: number, z: number, y: number, side: 1 | -1) => boolean;
let lockDot!: (s: Skater | undefined, x: number, z: number, yaw: number) => void;
let mouthTopY!: () => number;
let noteUserPossession!: (nextOwner: number | null) => void;
let puckDrag!: () => number;
let puckFullyInNet!: (x: number, y: number, z: number) => boolean;
let refBackInPlay!: () => boolean;
let refOnAbsorb!: WeakSet<Referee>;
let refStayPut!: WeakSet<Referee>;
let runningDraft!: () => DrillPauseDraft;
let shotHeight!: (hgt: number) => { wantY: number; loft: number };
let startStoppage!: (kind: "goal" | "cover" | "offside" | "crowd" | "frozen", net?: 1 | -1) => void;
let stickBlade!: (s: Skater) => { x: number; z: number };
let turnToward!: (yaw: number, tx: number, tz: number, rate: number, dt: number) => number;
let writePauseDraft!: (next: DrillPauseDraft) => void;
let clearIronResolved!: () => void;
let takeIronResolved!: () => IronResolved;
let ironResolvedNow!: () => IronResolved;

/** Filled once from sim.ts after world and the sim helpers exist. No import cycle. */
export function bindDrillSim(bind: {
  world: World;
  resetWorld: (opts?: { keepScore?: boolean; keepReplay?: boolean }) => void;
  defendDir: (side: "home" | "away") => number;
  HOLD_T: number;
  LOWER_T: number;
  PUCK_Y: number;
  REF_BOARD_Z: number;
  REF_STAND: number;
  advanceCheckedRef: (r: Referee, dt: number) => void;
  armFaceoffBackSkate: () => void;
  atCrossbarOrAbove: (y: number) => boolean;
  bouncePuckCage: (puck: Puck, prevX: number, prevZ: number, prevY: number) => void;
  collideRefIce: (r: Referee) => void;
  containPuckBoards: (puck: Puck) => boolean;
  holdCheckedRef: (r: Referee, netX: number, dt: number) => void;
  inCageVolume: (x: number, z: number, y: number, side: 1 | -1) => boolean;
  lockDot: (s: Skater | undefined, x: number, z: number, yaw: number) => void;
  mouthTopY: () => number;
  noteUserPossession: (nextOwner: number | null) => void;
  puckDrag: () => number;
  puckFullyInNet: (x: number, y: number, z: number) => boolean;
  refBackInPlay: () => boolean;
  refOnAbsorb: WeakSet<Referee>;
  refStayPut: WeakSet<Referee>;
  runningDraft: () => DrillPauseDraft;
  shotHeight: (hgt: number) => { wantY: number; loft: number };
  startStoppage: (kind: "goal" | "cover" | "offside" | "crowd" | "frozen", net?: 1 | -1) => void;
  stickBlade: (s: Skater) => { x: number; z: number };
  turnToward: (yaw: number, tx: number, tz: number, rate: number, dt: number) => number;
  writePauseDraft: (next: DrillPauseDraft) => void;
  clearIronResolved: () => void;
  takeIronResolved: () => IronResolved;
  ironResolvedNow: () => IronResolved;
}): void {
  world = bind.world;
  resetWorld = bind.resetWorld;
  defendDir = bind.defendDir;
  HOLD_T = bind.HOLD_T;
  LOWER_T = bind.LOWER_T;
  PUCK_Y = bind.PUCK_Y;
  REF_BOARD_Z = bind.REF_BOARD_Z;
  REF_STAND = bind.REF_STAND;
  advanceCheckedRef = bind.advanceCheckedRef;
  armFaceoffBackSkate = bind.armFaceoffBackSkate;
  atCrossbarOrAbove = bind.atCrossbarOrAbove;
  bouncePuckCage = bind.bouncePuckCage;
  collideRefIce = bind.collideRefIce;
  containPuckBoards = bind.containPuckBoards;
  holdCheckedRef = bind.holdCheckedRef;
  inCageVolume = bind.inCageVolume;
  lockDot = bind.lockDot;
  mouthTopY = bind.mouthTopY;
  noteUserPossession = bind.noteUserPossession;
  puckDrag = bind.puckDrag;
  puckFullyInNet = bind.puckFullyInNet;
  refBackInPlay = bind.refBackInPlay;
  refOnAbsorb = bind.refOnAbsorb;
  refStayPut = bind.refStayPut;
  runningDraft = bind.runningDraft;
  shotHeight = bind.shotHeight;
  startStoppage = bind.startStoppage;
  stickBlade = bind.stickBlade;
  turnToward = bind.turnToward;
  writePauseDraft = bind.writePauseDraft;
  clearIronResolved = bind.clearIronResolved;
  takeIronResolved = bind.takeIronResolved;
  ironResolvedNow = bind.ironResolvedNow;
}

let drillPipeHit = false;
let drillFromPass = false;
let drillPassSide = false;
let drillPuckLive = false;
let drillRecastAt = Infinity;
let drillFlightStashed = false;
let drillNetTouch = false;
export let steppingGhost = false;
const drillSettledUntil = new WeakMap<Puck, number>();
let drillWinPuck: Puck | null = null;
let drillWinAt = -10;
let drillWinKicked = false;
let drillWinLodged = false;
let drillEncoreLive = false;
let drillEncoreAt = -10;
let drillEncoreShots = 0;
let drillPuckFrozen = false;
let drillPin: { x: number; y: number; z: number } | null = null;
let drillWinPin: { x: number; y: number; z: number } | null = null;

export function setDrillPipeHit(v: boolean): void {
  drillPipeHit = v;
}
export function setDrillFromPass(v: boolean): void {
  drillFromPass = v;
}
export function getDrillFromPass(): boolean {
  return drillFromPass;
}
export function setDrillPassSide(v: boolean): void {
  drillPassSide = v;
}
export function setDrillPuckLive(v: boolean): void {
  drillPuckLive = v;
}
export function getDrillPuckLive(): boolean {
  return drillPuckLive;
}
export function setDrillRecastAt(v: number): void {
  drillRecastAt = v;
}
export function setDrillFlightStashed(v: boolean): void {
  drillFlightStashed = v;
}
export function getDrillFlightStashed(): boolean {
  return drillFlightStashed;
}
export function setDrillNetTouch(v: boolean): void {
  drillNetTouch = v;
}
export function getDrillNetTouch(): boolean {
  return drillNetTouch;
}
export function deleteDrillSettled(puck: Puck): void {
  drillSettledUntil.delete(puck);
}
export function setDrillWinPuck(v: Puck | null): void {
  drillWinPuck = v;
}
export function getDrillWinPuck(): Puck | null {
  return drillWinPuck;
}
export function setDrillWinAt(v: number): void {
  drillWinAt = v;
}
export function setDrillWinKicked(v: boolean): void {
  drillWinKicked = v;
}
export function getDrillWinKicked(): boolean {
  return drillWinKicked;
}
export function setDrillWinLodged(v: boolean): void {
  drillWinLodged = v;
}
export function getDrillWinLodged(): boolean {
  return drillWinLodged;
}
export function setDrillEncoreLive(v: boolean): void {
  drillEncoreLive = v;
}
export function getDrillEncoreLive(): boolean {
  return drillEncoreLive;
}
export function setDrillEncoreAt(v: number): void {
  drillEncoreAt = v;
}
export function setDrillEncoreShots(v: number): void {
  drillEncoreShots = v;
}
export function setDrillPuckFrozen(v: boolean): void {
  drillPuckFrozen = v;
}
export function getDrillPuckFrozen(): boolean {
  return drillPuckFrozen;
}
export function setDrillPin(v: { x: number; y: number; z: number } | null): void {
  drillPin = v;
}
export function setDrillWinPin(v: { x: number; y: number; z: number } | null): void {
  drillWinPin = v;
}

function drillGhostScoring(): boolean {
  return world.drillGhosts.some((g) => g.strike);
}

function releaseDrillShotState(): void {
  if (drillPuckLive || drillGhostScoring()) return;
  world.drillShot = false;
  drillFromPass = false;
  drillPassSide = false;
}

/**
 * Headless CPU drill accuracy sample. Stays off in play.
 * One away shooter is held on a spot and uses the normal release.
 * The clock does not end the run, and a hit does not clear the board.
 */
let cpuDrillProbe = false;
let cpuDrillWatch = false;
let cpuDrillSpotName = "";
let cpuDrillSpot: { x: number; z: number } | null = null;
let cpuDrillTargetHits = 0;
let cpuDrillOnNet = 0;
let cpuDrillNoted = false;
/** Watchable 0v6 scrimmage. Off unless ?cpuScrimmage= is set. Does not change shot aim. */
let cpuScrimmageWatch = false;

export function setCpuDrillProbe(on: boolean): void {
  cpuDrillProbe = on;
}

/** Where the probe holds the shooter. Ignored while the probe is off. */
export function setCpuDrillSpot(x: number, z: number): void {
  cpuDrillSpot = { x, z };
}

/** True only while ?cpuScrimmage= is driving a watchable clear. */
export function cpuScrimmageWatchOn(): boolean {
  return cpuScrimmageWatch;
}

const CPU_DRILL_WATCH_SPOTS = {
  dot: { name: "attacking faceoff dot", x: FACEOFF_EZ_X, z: FACEOFF_SPOT_Z },
  blue: { name: "attacking blue line", x: BLUE_X, z: 0 },
  center: { name: "center ice", x: 0, z: 0 },
} as const;

/**
 * Start a watchable CPU drill from ?cpuDrill=4|8|12|16 and optional
 * ?cpuDrillSpot=dot|blue|center. Returns a HUD label, or null when the query is absent.
 * Off unless that query is set.
 */
export function startCpuDrillWatchFromUrl(): string | null {
  if (typeof window === "undefined") return null;
  const q = new URLSearchParams(window.location.search);
  const raw = q.get("cpuDrill");
  if (raw !== "4" && raw !== "8" && raw !== "12" && raw !== "16") return null;
  const spotKey = q.get("cpuDrillSpot") ?? "dot";
  const spot =
    CPU_DRILL_WATCH_SPOTS[spotKey as keyof typeof CPU_DRILL_WATCH_SPOTS] ??
    CPU_DRILL_WATCH_SPOTS.dot;
  const ui = useGame.getState();
  ui.setClockMode("drill");
  ui.setDrillTargets(Number(raw) as 4 | 8 | 12 | 16);
  ui.setHomeLineup({ g: 0, d: 0, o: 0 });
  ui.setAwayLineup({ g: 0, d: 0, o: 1 });
  ui.setGameSpeed(1.25);
  ui.setCpuOffense(2);
  ui.setCpuDefense(2);
  ui.setCpuGoalie(1.6);
  ui.setOffsides(false);
  ui.setPaused(false);
  ui.setPlaying(true);
  cpuDrillWatch = true;
  cpuDrillSpotName = spot.name;
  setCpuDrillProbe(true);
  setCpuDrillSpot(spot.x, spot.z);
  resetWorld({ keepReplay: true });
  const meters = Math.abs(GOAL_LINE_X - spot.x).toFixed(1);
  return `CPU drill · ${spot.name} · ${meters} m`;
}

/**
 * Watch a 0v6 scrimmage clear from ?cpuScrimmage=4|8|12|16.
 * Home is empty. Away is 0G/2D/4F. Off unless that query is set.
 * ?cpuDrill= wins when both are present.
 */
export function startCpuScrimmageWatchFromUrl(): string | null {
  if (typeof window === "undefined") return null;
  const q = new URLSearchParams(window.location.search);
  if (
    q.get("cpuDrill") === "4" ||
    q.get("cpuDrill") === "8" ||
    q.get("cpuDrill") === "12" ||
    q.get("cpuDrill") === "16"
  ) {
    return null;
  }
  const raw = q.get("cpuScrimmage");
  if (raw !== "4" && raw !== "8" && raw !== "12" && raw !== "16") return null;
  const ui = useGame.getState();
  ui.setClockMode("scrimmage");
  ui.setHomeLineup({ g: 0, d: 0, o: 0 });
  ui.setAwayLineup({ g: 0, d: 2, o: 4 });
  ui.setScrimmageHomeTargets(Number(raw) as 4 | 8 | 12 | 16);
  ui.setScrimmageAwayTargets(Number(raw) as 4 | 8 | 12 | 16);
  ui.setGameSpeed(1.25);
  ui.setCpuOffense(2);
  ui.setCpuDefense(2);
  ui.setCpuGoalie(1.6);
  ui.setOffsides(false);
  ui.setPaused(false);
  ui.setPlaying(true);
  cpuScrimmageWatch = true;
  resetWorld({ keepReplay: true });
  return `CPU scrimmage · 0v6 · ${raw} targets`;
}

/** Camera look for the watchable drill. Null in normal play. */
export function cpuDrillWatchLook(): { x: number; y: number; z: number } | null {
  if (!cpuDrillWatch || !cpuDrillActive()) return null;
  const s = cpuDrillShooter();
  if (!s) return null;
  return { x: s.x, y: 1.05, z: s.z };
}

export function resetCpuDrillAccuracy(): void {
  cpuDrillTargetHits = 0;
  cpuDrillOnNet = 0;
  cpuDrillNoted = false;
}

export function cpuDrillAccuracy(): { targetHits: number; onNet: number } {
  return { targetHits: cpuDrillTargetHits, onNet: cpuDrillOnNet };
}

/** One result per release. A target hit is also on net. Ghosts do not count. */
function noteCpuDrillShot(targetHit: boolean): void {
  if (!cpuDrillProbe || cpuDrillNoted || steppingGhost) return;
  cpuDrillNoted = true;
  cpuDrillOnNet += 1;
  if (targetHit) cpuDrillTargetHits += 1;
}

export function cpuDrillActive(): boolean {
  return cpuDrillProbe && useGame.getState().clockMode === "drill";
}

export function cpuDrillShooter(): Skater | undefined {
  if (!cpuDrillActive()) return undefined;
  return world.skaters.find((s) => s.side === "away" && s.kind !== "goalie");
}

/** Cell center of the first target still up. CPU_SHOT_ERR still scatters the release. */
export function cpuDrillCellLock(): { tZ: number; wantY: number } | null {
  if (!cpuDrillActive()) return null;
  const list = drillTargetList();
  const i = world.drillGone.findIndex((gone) => !gone);
  const t = i >= 0 ? list[i] : undefined;
  if (!t) return null;
  const { cols, rows } = drillGrid();
  const hw = GOAL_W / 2;
  const z = -hw + (t.col + 0.5) * (GOAL_W / cols);
  const y = (t.row + 0.5) * (GOAL_H / rows);
  return {
    tZ: z,
    wantY: Math.max(PUCK_Y + 0.08, Math.min(mouthTopY() - 0.03, y)),
  };
}

/** Held spot, facing the +X target net. The same place for every release. */
export function holdCpuDrillSpot(s: Skater): void {
  s.x = cpuDrillSpot ? cpuDrillSpot.x : GOAL_LINE_X - 8;
  s.z = cpuDrillSpot ? cpuDrillSpot.z : 0;
  s.vx = 0;
  s.vz = 0;
  s.yaw = drillFaceYaw();
}

export function parkCpuDrillBystanders(): void {
  const shooter = cpuDrillShooter();
  if (!shooter) return;
  for (const s of world.skaters) {
    if (s.id === shooter.id) continue;
    s.x = -GOAL_LINE_X + 1.5;
    s.z = 0;
    s.vx = 0;
    s.vz = 0;
  }
}

function buildDrillTargets(cols: number, rows: number, cornersOnly = false): DrillTarget[] {
  const out: DrillTarget[] = [];
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const top = row === rows - 1;
      const side = col === 0 || col === cols - 1;
      const corner = (row === rows - 1 || row === 0) && side;
      if (cornersOnly) {
        if (!corner) continue;
      } else if (!top && !side) continue;
      out.push({ col, row, pts: cornersOnly ? 10 : corner ? 20 : 10 });
    }
  }
  return out;
}

const DRILL_4 = buildDrillTargets(4, 3, true);
const DRILL_8 = buildDrillTargets(4, 3);
const DRILL_12 = buildDrillTargets(6, 4);
const DRILL_16 = buildDrillTargets(8, 5);

let drillPromote = false;

export function getCpuDrillProbe(): boolean {
  return cpuDrillProbe;
}
export function setCpuDrillNoted(v: boolean): void {
  cpuDrillNoted = v;
}
export function getCpuDrillWatch(): boolean {
  return cpuDrillWatch;
}
export function getCpuScrimmageWatch(): boolean {
  return cpuScrimmageWatch;
}
export function setDrillPromote(v: boolean): void {
  drillPromote = v;
}

export function targetBoard(n: DrillTargets): { cols: number; rows: number; list: DrillTarget[] } {
  if (n === 4) return { cols: 4, rows: 3, list: DRILL_4 };
  if (n === 12) return { cols: 6, rows: 4, list: DRILL_12 };
  if (n === 16) return { cols: 8, rows: 5, list: DRILL_16 };
  return { cols: 4, rows: 3, list: DRILL_8 };
}

export function drillTargetList(): DrillTarget[] {
  return targetBoard(useGame.getState().drillTargets).list;
}

export function drillGrid(): { cols: number; rows: number } {
  const board = targetBoard(useGame.getState().drillTargets);
  return { cols: board.cols, rows: board.rows };
}

export function applyDrillPromote(): void {
  if (!drillPromote) return;
  drillPromote = false;
  const cur = useGame.getState().drillTargets;
  const next: DrillTargets = cur === 4 ? 8 : cur === 8 ? 12 : cur === 12 ? 16 : 16;
  if (next !== cur) useGame.getState().setDrillTargets(next);
}

export function drillMaxScore(): number {
  return drillTargetList().reduce((sum, t) => sum + t.pts, 0);
}

function gridCellIndex(
  y: number,
  z: number,
  cols: number,
  rows: number,
  targets: DrillTarget[],
): number {
  const hw = GOAL_W / 2;
  if (y < 0 || y > GOAL_H || Math.abs(z) > hw) return -1;
  const col = Math.min(cols - 1, Math.max(0, Math.floor(((z + hw) / GOAL_W) * cols)));
  const row = Math.min(rows - 1, Math.max(0, Math.floor((y / GOAL_H) * rows)));
  return targets.findIndex((t) => t.col === col && t.row === row);
}

export function drillCellIndex(y: number, z: number): number {
  const { cols, rows, list } = targetBoard(useGame.getState().drillTargets);
  return gridCellIndex(y, z, cols, rows, list);
}

function drill16MouthCell(
  lat: number,
  hgt: number,
  zSign: number,
): { col: number; row: number } | null {
  const half = GOAL_W / 2;
  let tZ = Math.max(-1, Math.min(1, lat)) * (half - 0.16) * zSign;
  let wantY = shotHeight(hgt).wantY;
  tZ = Math.max(-half + 0.12, Math.min(half - 0.12, tZ));
  wantY = Math.max(PUCK_Y, Math.min(mouthTopY(), wantY));
  if (wantY < 0 || wantY > GOAL_H || Math.abs(tZ) > half) return null;
  const cols = 8;
  const rows = 5;
  return {
    col: Math.min(cols - 1, Math.max(0, Math.floor(((tZ + half) / GOAL_W) * cols))),
    row: Math.min(rows - 1, Math.max(0, Math.floor((wantY / GOAL_H) * rows))),
  };
}

export function drill16CornerSpot(
  lat: number,
  hgt: number,
  zSign: number,
): { tZ: number; wantY: number } | null {
  const ui = useGame.getState();
  if (ui.clockMode !== "drill" || ui.drillTargets !== 16) return null;
  const cell = drill16MouthCell(lat, hgt, zSign);
  if (!cell) return null;
  const cols = 8;
  const rows = 5;
  const side = cell.col === 0 || cell.col === cols - 1;
  const top = cell.row === rows - 1;
  const corner = (cell.row === 0 || cell.row === rows - 1) && side;
  let col = cell.col;
  let row = cell.row;
  if (!corner) {
    if (top || side) return null;
    if (Math.hypot(lat, hgt) < 0.8) return null;
    const nearC = cell.col === 1 ? 0 : cell.col === cols - 2 ? cols - 1 : -1;
    const nearR = cell.row <= 1 ? 0 : cell.row >= rows - 2 ? rows - 1 : -1;
    if (nearC < 0 || nearR < 0) return null;
    col = nearC;
    row = nearR;
  }
  const half = GOAL_W / 2;
  const colW = GOAL_W / cols;
  const rowH = GOAL_H / rows;
  const z0 = -half + col * colW;
  const z1 = z0 + colW;
  const zLo = Math.min(z0, z1);
  const zHi = Math.max(z0, z1);
  const tZ = col === 0 ? (zLo + 0.16 + zHi - 0.04) / 2 : (zLo + 0.04 + zHi - 0.16) / 2;
  const wantY = row === 0 ? rowH * 0.42 : 4 * rowH + rowH * 0.22;
  return { tZ, wantY };
}

function drill16CornerIndex(y: number, z: number): number {
  if (useGame.getState().drillTargets !== 16) return -1;
  const i = drillCellIndex(y, z);
  if (i < 0) return -1;
  return drillTargetList()[i]!.pts === 20 ? i : -1;
}

function drill16EnteredCorner(
  prevX: number,
  prevY: number,
  prevZ: number,
  x: number,
  y: number,
  z: number,
): number {
  const mouth = GOAL_LINE_X;
  if ((prevX - mouth) * (x - mouth) <= 0 && x !== prevX && prevX < mouth) {
    const t = (mouth - prevX) / (x - prevX || 1);
    const hit = drill16CornerIndex(prevY + (y - prevY) * t, prevZ + (z - prevZ) * t);
    if (hit >= 0) return hit;
  }
  if (x > mouth - 0.12 && x < mouth + 0.2) {
    const hit = drill16CornerIndex(y, z);
    if (hit >= 0) return hit;
  }
  if (prevX > mouth - 0.12 && prevX < mouth + 0.2) {
    const hit = drill16CornerIndex(prevY, prevZ);
    if (hit >= 0) return hit;
  }
  return -1;
}

export function resetScrimmageBoards(): void {
  const ui = useGame.getState();
  world.scrimmageHomeGone = Array.from(
    { length: targetBoard(ui.scrimmageHomeTargets).list.length },
    () => false,
  );
  world.scrimmageAwayGone = Array.from(
    { length: targetBoard(ui.scrimmageAwayTargets).list.length },
    () => false,
  );
  ui.setScrimmageDown(0, 0);
}

export function resetDrill(): void {
  const n = drillTargetList().length;
  world.drillGone = Array.from({ length: n }, () => false);
  world.drillFlash = Array.from({ length: n }, () => 0);
  world.drillShot = false;
  world.drillWon = false;
  world.drillElapsed = 0;
  world.drillCheer = 0;
  world.drillGhosts = [];
  world.drillCards = [];
  drillPipeHit = false;
  drillFromPass = false;
  drillPassSide = false;
  drillPuckLive = false;
  drillRecastAt = Infinity;
  drillFlightStashed = false;
  drillNetTouch = false;
  drillSettledUntil.delete(world.puck);
  drillWinPuck = null;
  drillWinAt = -10;
  drillWinKicked = false;
  drillWinLodged = false;
  drillEncoreLive = false;
  drillEncoreAt = -10;
  drillEncoreShots = 0;
  drillPuckFrozen = false;
  drillPin = null;
  drillWinPin = null;
  useGame.getState().setDrillScore(0);
}

export function spawnDrillGhost(p: Puck, strike = false): void {
  const g: DrillGhost = {
    x: p.x,
    y: p.y,
    z: p.z,
    vx: p.vx,
    vy: p.vy,
    vz: p.vz,
    owner: null,
    age: 0,
    strike,
  };
  const until = drillSettledUntil.get(p);
  if (until !== undefined) drillSettledUntil.set(g, until);
  world.drillGhosts.push(g);
}

/** Knocked board piece. `awayFromNet` is +1 or -1 toward center ice. */
function spawnLooseTarget(
  x: number,
  y: number,
  z: number,
  awayFromNet: number,
  w: number,
  h: number,
  pts: number,
): void {
  const kick = 3.4 + simRand() * 2.1;
  world.drillCards.push({
    x,
    y,
    z,
    vx: awayFromNet * kick,
    vy: 1.15 + simRand() * 1.5,
    vz: world.puck.vz * 0.05 + (simRand() - 0.5) * 1.7,
    rx: (simRand() - 0.5) * 0.25,
    ry: (simRand() - 0.5) * 0.45,
    rz: Math.PI / 2 + (simRand() - 0.5) * 0.18,
    sx: (simRand() - 0.5) * 16,
    sy: (simRand() - 0.5) * 12,
    sz: (simRand() < 0.5 ? -1 : 1) * (9 + simRand() * 8),
    w,
    h,
    pts,
    age: 0,
    flutter: simRand() * Math.PI * 2,
  });
}

function spawnDrillCard(i: number): void {
  const t = drillTargetList()[i];
  if (!t) return;
  const { cols, rows } = drillGrid();
  const hw = GOAL_W / 2;
  const colW = GOAL_W / cols;
  const rowH = GOAL_H / rows;
  const y = (t.row + 0.5) * rowH;
  const z = -hw + (t.col + 0.5) * colW;
  spawnLooseTarget(GOAL_LINE_X - 0.05, y, z, -1, rowH * 0.88, colW * 0.88, t.pts);
}

function spawnScrimmageCard(team: "home" | "away", index: number): void {
  const ui = useGame.getState();
  const count = team === "home" ? ui.scrimmageHomeTargets : ui.scrimmageAwayTargets;
  const grid = targetBoard(count);
  const t = grid.list[index];
  if (!t) return;
  const netX = defendDir(team) * GOAL_LINE_X;
  const towardCenter = -Math.sign(netX) || -1;
  const colW = GOAL_W / grid.cols;
  const rowH = GOAL_H / grid.rows;
  const y = (t.row + 0.5) * rowH;
  const z = -GOAL_W / 2 + (t.col + 0.5) * colW;
  spawnLooseTarget(netX + towardCenter * 0.05, y, z, towardCenter, rowH * 0.88, colW * 0.88, 0);
}

function easeAngle(cur: number, target: number, k: number, dt: number): number {
  let d = target - cur;
  while (d > Math.PI) d -= Math.PI * 2;
  while (d < -Math.PI) d += Math.PI * 2;
  return cur + d * Math.min(1, k * dt);
}

export function stepDrillGhosts(dt: number): void {
  if (world.drillGhosts.length === 0) {
    releaseDrillShotState();
    return;
  }
  steppingGhost = true;
  for (const g of world.drillGhosts) {
    g.age += dt;
    if (drillWinLodged && drillWinPin && g === drillWinPuck) {
      g.x = drillWinPin.x;
      g.y = drillWinPin.y;
      g.z = drillWinPin.z;
      g.vx = 0;
      g.vy = 0;
      g.vz = 0;
      g.owner = null;
      g.strike = false;
      continue;
    }
    const prevX = g.x;
    const prevY = g.y;
    const prevZ = g.z;
    g.x += g.vx * dt;
    g.z += g.vz * dt;
    g.y += g.vy * dt;
    g.vy -= 12 * dt;
    if (g.y <= PUCK_Y) {
      g.y = PUCK_Y;
      if (g.vy < 0) g.vy *= -0.28;
      if (Math.abs(g.vy) < 0.4) g.vy = 0;
    }
    const damp = Math.exp(-puckDrag() * dt);
    g.vx *= damp;
    g.vz *= damp;
    containPuckBoards(g);
    const shotX = g.x;
    const shotY = g.y;
    const shotZ = g.z;
    bouncePuckCage(g, prevX, prevZ, prevY);
    containPuckBoards(g);
    const mouth = GOAL_LINE_X;
    if ((prevX < mouth && g.x >= mouth) || (g.x >= mouth && g.vx > 0)) {
      g.x = mouth + 0.04;
      g.vx = 0;
      g.vz = 0;
      g.vy = 0;
    }
    const awayMouth = -GOAL_LINE_X;
    if ((prevX > awayMouth && g.x <= awayMouth) || (g.x <= awayMouth && g.vx < 0)) {
      g.x = awayMouth - 0.04;
      g.vx = 0;
      g.vz = 0;
      g.vy = 0;
    }
    if (g.strike) {
      const strike = strikeDrillMouth(prevX, prevY, prevZ, g.x, g.y, g.z, shotX, shotY, shotZ, g);
      if (strike.crossed || strike.hit || g.age >= 2.5) g.strike = false;
    }
    if (drillWinLodged && drillWinPin && g === drillWinPuck) {
      g.x = drillWinPin.x;
      g.y = drillWinPin.y;
      g.z = drillWinPin.z;
      g.vx = 0;
      g.vy = 0;
      g.vz = 0;
      g.owner = null;
      g.strike = false;
      continue;
    }
    drillReboundNet(g);
  }
  steppingGhost = false;
  if (
    world.drillGhosts.some(
      (g) => g.age >= 1.5 && !g.strike && !(drillWinLodged && g === drillWinPuck),
    )
  ) {
    world.drillGhosts = world.drillGhosts.filter(
      (g) => g.age < 1.5 || g.strike || (drillWinLodged && g === drillWinPuck),
    );
  }
  releaseDrillShotState();
}

export function stepDrillCards(dt: number): void {
  if (world.drillCards.length === 0) return;
  for (const c of world.drillCards) {
    c.age += dt;
    const air = c.y > 0.08;
    if (air) {
      const f = Math.sin(c.age * 21 + c.flutter);
      c.vy += f * 4.5 * dt;
      c.sx += Math.cos(c.age * 16 + c.flutter) * 9 * dt;
      c.sz += f * 7 * dt;
      c.vx *= Math.exp(-0.35 * dt);
      c.vz *= Math.exp(-0.35 * dt);
      c.sx *= Math.exp(-0.4 * dt);
      c.sy *= Math.exp(-0.4 * dt);
      c.sz *= Math.exp(-0.4 * dt);
    }
    c.vy -= 11 * dt;
    c.x += c.vx * dt;
    c.y += c.vy * dt;
    c.z += c.vz * dt;
    c.rx += c.sx * dt;
    c.ry += c.sy * dt;
    c.rz += c.sz * dt;
    const spinning = Math.hypot(c.sx, c.sy, c.sz);
    const floor = spinning > 2.2 ? 0.055 : 0.016;
    if (c.y <= floor) {
      c.y = floor;
      if (c.vy < 0) c.vy = Math.abs(c.vy) * 0.16;
      c.vx *= Math.exp(-1.6 * dt);
      c.vz *= Math.exp(-1.6 * dt);
      c.sx *= Math.exp(-3.4 * dt);
      c.sy *= Math.exp(-2.4 * dt);
      c.sz *= Math.exp(-3.4 * dt);
      if (Math.abs(c.vy) < 0.4) {
        c.vy = 0;
        c.rx = easeAngle(c.rx, Math.round(c.rx / Math.PI) * Math.PI, 11, dt);
        c.rz = easeAngle(c.rz, Math.round(c.rz / Math.PI) * Math.PI, 11, dt);
      }
    }
    const ice = resolveRink(c.x, c.z, 0.18);
    if (ice.hit) {
      c.x = ice.x;
      c.z = ice.z;
      const b = bounce(c.vx, c.vz, ice.nx, ice.nz, 0.22);
      c.vx = b.vx;
      c.vz = b.vz;
    }
  }
  if (world.drillCards.some((c) => c.age >= 1.5 && c.y <= 0.08)) {
    world.drillCards = world.drillCards.filter((c) => c.age < 1.5 || c.y > 0.08);
  }
}

export function giveUserPuck(): void {
  const cpu = cpuDrillShooter();
  if (cpu) {
    const b = stickBlade(cpu);
    noteUserPossession(cpu.id);
    world.puck.owner = cpu.id;
    world.puck.x = b.x;
    world.puck.z = b.z;
    world.puck.y = PUCK_Y;
    world.puck.vx = 0;
    world.puck.vz = 0;
    world.puck.vy = 0;
    drillPuckLive = false;
    drillFromPass = false;
    drillPassSide = false;
    drillSettledUntil.delete(world.puck);
    if (!drillGhostScoring()) world.drillShot = false;
    useGame.getState().setHasPuck(false);
    return;
  }
  const u =
    world.skaters.find((s) => s.id === world.userId) ??
    world.skaters.find((s) => s.side === "home");
  if (!u) return;
  world.userId = u.id;
  const b = stickBlade(u);
  noteUserPossession(u.id);
  world.puck.owner = u.id;
  world.puck.x = b.x;
  world.puck.z = b.z;
  world.puck.y = PUCK_Y;
  world.puck.vx = 0;
  world.puck.vz = 0;
  world.puck.vy = 0;
  drillPuckLive = false;
  drillFromPass = false;
  drillPassSide = false;
  drillSettledUntil.delete(world.puck);
  if (!drillGhostScoring()) world.drillShot = false;
  useGame.getState().setHasPuck(true);
}

export function recycleDrillPuck(strike = false): void {
  spawnDrillGhost(world.puck, strike);
  giveUserPuck();
}

export function drillScoreSoft(puck: Puck): boolean {
  const until = drillSettledUntil.get(puck);
  return until !== undefined && world.time < until;
}

export function clampDrillScoreSpeed(puck: Puck): void {
  const sp = Math.hypot(puck.vx, puck.vz);
  if (sp > 1.35) {
    const s = 1.35 / sp;
    puck.vx *= s;
    puck.vz *= s;
  }
  if (puck.vy > 1.1) puck.vy = 1.1;
  else if (puck.vy < -1.1) puck.vy = -1.1;
}

function buryDrillScore(puck: Puck, i: number): void {
  const t = drillTargetList()[i];
  if (!t) return;
  const { cols, rows } = drillGrid();
  const hw = GOAL_W / 2;
  const colW = GOAL_W / cols;
  const rowH = GOAL_H / rows;
  const z = Math.max(-hw + 0.14, Math.min(hw - 0.14, -hw + (t.col + 0.5) * colW));
  const y = Math.max(PUCK_Y, Math.min(GOAL_H - 0.1, (t.row + 0.5) * rowH));
  const side = 1;
  const mouth = side * GOAL_LINE_X;
  const depth = Math.max(0.08, cageDepthAt(z, Math.min(y, GOAL_H)));
  let inset = Math.min(0.16, Math.max(0.07, depth * 0.4));
  if (inset > depth - 0.05) inset = Math.max(0.03, depth - 0.05);
  puck.x = mouth + side * inset;
  puck.y = y;
  puck.z = z;
  const trickle = (i % 5) / 4;
  const out = 0.2 + trickle * 1.05;
  puck.vx = -side * out;
  puck.vz = ((i % 3) - 1) * 0.22;
  puck.vy = y > PUCK_Y + 0.2 ? -0.35 : 0.05;
  drillSettledUntil.set(puck, world.time + 0.7);
}

function hitDrillTarget(i: number, puck?: Puck): void {
  const sample = cpuDrillProbe && !cpuDrillWatch;
  if (i < 0 || (!sample && world.drillGone[i])) return;
  if (sample) noteCpuDrillShot(true);
  else world.drillGone[i] = true;
  spawnDrillCard(i);
  const pts = drillTargetList()[i]!.pts;
  const ui = useGame.getState();
  ui.setDrillScore(ui.drillScore + pts);
  world.goalSide = "home";
  world.goalTicker = 0.48;
  world.drillCheer = 0.48;
  ui.setGoalSide("home");
  let wonNow = false;
  if (!sample && world.drillGone.length > 0 && world.drillGone.every(Boolean)) {
    world.drillWon = true;
    wonNow = true;
    if (!cpuDrillProbe) drillPromote = true;
    world.drillElapsed = cpuDrillProbe ? world.time : world.periodClock;
    world.goalTicker = 8;
    world.drillCheer = 8;
    const u = world.skaters[world.userId];
    if (u) {
      u.celebrate = 8;
      world.lastShooter = u.id;
    }
    world.ref2.pose = "goal";
    world.ref2.poseT = 0;
  }
  if (puck) buryDrillScore(puck, i);
  if (wonNow) {
    armCpuKitCycle();
    noteDrillWin(puck);
  }
}

function strikeTargetBoard(
  side: 1 | -1,
  prevX: number,
  prevY: number,
  prevZ: number,
  x: number,
  y: number,
  z: number,
  cols: number,
  rows: number,
  targets: DrillTarget[],
  gone: boolean[],
): { crossed: boolean; index: number; fresh: boolean } {
  const mouth = side * GOAL_LINE_X;
  const fromIce = side > 0 ? prevX < mouth : prevX > mouth;
  const crossed = (prevX - mouth) * (x - mouth) <= 0 && x !== prevX && fromIce;
  if (!crossed) return { crossed: false, index: -1, fresh: false };
  const t = (mouth - prevX) / (x - prevX || 1);
  const hy = prevY + (y - prevY) * t;
  const hz = prevZ + (z - prevZ) * t;
  let index = gridCellIndex(hy, hz, cols, rows, targets);
  if (index < 0) {
    const planeOutside = hy < 0 || hy > GOAL_H || Math.abs(hz) > GOAL_W / 2;
    const endOnIce = (x - mouth) * side <= 0;
    // The plane sample missed the board. An end already inside the cage is the
    // exterior tunnel, not a mouth entry. A center still on the ice side can strike.
    if (!planeOutside || endOnIce) index = gridCellIndex(y, z, cols, rows, targets);
  }
  const fresh = index >= 0 && !gone[index];
  return { crossed: true, index, fresh };
}

function strikeDrillMouth(
  prevX: number,
  prevY: number,
  prevZ: number,
  x: number,
  y: number,
  z: number,
  shotX: number,
  shotY: number,
  shotZ: number,
  puck?: Puck,
): { crossed: boolean; hit: boolean; onNet: boolean } {
  const grid = targetBoard(useGame.getState().drillTargets);
  // Prefer the free-flight end (pre-cage). Net mesh / cage resolution often
  // seats a shot just short of the goal line, so the post-bounce position
  // never crosses the mouth plane even when the shot clearly hits a target.
  const free = strikeTargetBoard(
    1,
    prevX,
    prevY,
    prevZ,
    shotX,
    shotY,
    shotZ,
    grid.cols,
    grid.rows,
    grid.list,
    world.drillGone,
  );
  const resolved = strikeTargetBoard(
    1,
    prevX,
    prevY,
    prevZ,
    x,
    y,
    z,
    grid.cols,
    grid.rows,
    grid.list,
    world.drillGone,
  );
  const board = free.fresh || free.crossed ? free : resolved;
  let i = board.fresh ? board.index : -1;
  if (board.index < 0) {
    const corner = drill16EnteredCorner(prevX, prevY, prevZ, shotX, shotY, shotZ);
    if (corner >= 0 && !world.drillGone[corner]) i = corner;
  }
  let onNet = i >= 0;
  const endX = board === free ? shotX : x;
  const endY = board === free ? shotY : y;
  const endZ = board === free ? shotZ : z;
  if (!onNet && board.crossed && endX !== prevX) {
    const t = (GOAL_LINE_X - prevX) / (endX - prevX || 1);
    const hy = prevY + (endY - prevY) * t;
    const hz = prevZ + (endZ - prevZ) * t;
    onNet = hy >= 0 && hy <= GOAL_H && Math.abs(hz) <= GOAL_W / 2;
  }
  if (i >= 0) {
    hitDrillTarget(i, puck);
    return { crossed: board.crossed, hit: true, onNet: true };
  }
  return { crossed: board.crossed, hit: false, onNet };
}

export function teamOnMouth(mouth: 1 | -1): "home" | "away" {
  const homeMouth: 1 | -1 = defendDir("home") >= 0 ? 1 : -1;
  return homeMouth === mouth ? "home" : "away";
}

export function scrimmageGone(team: "home" | "away"): boolean[] {
  return team === "home" ? world.scrimmageHomeGone : world.scrimmageAwayGone;
}

function knockScrimmage(team: "home" | "away", index: number): void {
  const gone = scrimmageGone(team);
  if (index < 0 || index >= gone.length || gone[index]) return;
  gone[index] = true;
  spawnScrimmageCard(team, index);
  const homeScored = world.scrimmageAwayGone.filter(Boolean).length;
  const awayScored = world.scrimmageHomeGone.filter(Boolean).length;
  useGame.getState().setScrimmageDown(homeScored, awayScored);
  const mouth: 1 | -1 = defendDir(team) >= 0 ? 1 : -1;
  startStoppage("goal", mouth);
}

export function tickScrimmage(
  prevX: number,
  prevY: number,
  prevZ: number,
  x: number,
  y: number,
  z: number,
): boolean {
  const ui = useGame.getState();
  if (ui.clockMode !== "scrimmage" || world.stoppage || world.periodOver) return false;
  // A carried puck follows the stick. Skating the puck into a target is not a release.
  // Only a free puck (after an actual shot/pass/sauce/sauce+pass that cleared ownership)
  // may dislodge a scrimmage target.
  if (world.puck.owner !== null) return false;
  for (const mouth of [1, -1] as const) {
    const team = teamOnMouth(mouth);
    const count = team === "home" ? ui.scrimmageHomeTargets : ui.scrimmageAwayTargets;
    const grid = targetBoard(count);
    const hit = strikeTargetBoard(
      mouth,
      prevX,
      prevY,
      prevZ,
      x,
      y,
      z,
      grid.cols,
      grid.rows,
      grid.list,
      scrimmageGone(team),
    );
    if (hit.fresh) {
      knockScrimmage(team, hit.index);
      return true;
    }
    if (bounceScrimmageFace(mouth, prevX, prevY, prevZ, x, y, z)) return true;
  }
  return false;
}

/** Incoming speed kept when a scrimmage puck hits the mouth and misses a live target. */
const SCRIMMAGE_MOUTH_KEEP = 0.75;

/** Scrimmage misses bounce off the mouth like a board, then keep 75% of the incoming speed. */
function bounceScrimmageFace(
  mouth: 1 | -1,
  prevX: number,
  prevY: number,
  prevZ: number,
  x: number,
  y: number,
  z: number,
): boolean {
  // A carried puck follows the stick. The possess plate can cross this mouth
  // in one tick while the carrier is still behind the net. That is not a shot.
  if (world.puck.owner !== null) return false;
  if ((prevX - mouth * GOAL_LINE_X) * (x - mouth * GOAL_LINE_X) >= 0 || x === prevX) return false;
  const line = mouth * GOAL_LINE_X;
  const t = (line - prevX) / (x - prevX || 1);
  if (t < 0 || t > 1) return false;
  const hy = prevY + (y - prevY) * t;
  const hz = prevZ + (z - prevZ) * t;
  const hw = GOAL_W / 2;
  if (hy < -0.02 || hy > GOAL_H || Math.abs(hz) > hw) return false;
  const puck = world.puck;
  const fromIce = (prevX - line) * mouth < 0;
  puck.owner = null;
  puck.x = line + mouth * (fromIce ? -0.07 : 0.07);
  puck.y = Math.max(PUCK_Y, Math.min(hy, GOAL_H - 0.04));
  puck.z = Math.max(-hw + 0.04, Math.min(hw - 0.04, hz));
  // Outward normal points toward the ice. reflectBoard damps only an inbound
  // normal, so pass the approach direction. Scale that reflected velocity so
  // the puck leaves along it at 75% of the speed it arrived with.
  const inbound = fromIce ? mouth : -mouth;
  const incoming = Math.hypot(puck.vx, puck.vy, puck.vz);
  const refl = reflectBoard(puck.vx, puck.vz, inbound, 0);
  const reflected = Math.hypot(refl.vx, puck.vy, refl.vz);
  const keep = reflected > 1e-8 ? (SCRIMMAGE_MOUTH_KEEP * incoming) / reflected : 0;
  puck.vx = refl.vx * keep;
  puck.vy *= keep;
  puck.vz = refl.vz * keep;
  return true;
}

export function tickDrill(
  dt: number,
  prevX: number,
  prevY: number,
  prevZ: number,
  shotX: number,
  shotY: number,
  shotZ: number,
): boolean {
  if (useGame.getState().clockMode !== "drill") return false;
  for (let i = 0; i < world.drillFlash.length; i++) {
    if (world.drillFlash[i]! > 0) world.drillFlash[i] = Math.max(0, world.drillFlash[i]! - dt);
  }
  const puck = world.puck;
  if (world.drillWon || !world.drillShot || !drillPuckLive || puck.owner !== null) {
    if (!drillGhostScoring()) {
      clearIronResolved();
      drillPipeHit = false;
    }
    if (puck.owner !== null || world.drillWon || !drillPuckLive) releaseDrillShotState();
    return true;
  }
  const mouth = GOAL_LINE_X;
  const crossed = (prevX - mouth) * (puck.x - mouth) <= 0 && puck.x !== prevX && prevX < mouth;
  const past = puck.x > mouth + 0.55;
  const farLine = -GOAL_LINE_X;
  const crossedFar =
    drillFromPass &&
    puck.x !== prevX &&
    (prevX - farLine) * (puck.x - farLine) <= 0 &&
    prevX > farLine;
  const released = drillFromPass ? world.lastPass : world.lastShoot;
  if (
    world.time - released < 0.06 &&
    ironResolvedNow() === null &&
    !drillPipeHit &&
    !crossed &&
    !past &&
    !drillPassSide &&
    !crossedFar
  ) {
    return true;
  }
  const pipe = drillPipeHit;
  drillPipeHit = false;
  const resolved = takeIronResolved();
  let settled = false;
  if (resolved !== "back" && resolved !== "out") {
    const strike = strikeDrillMouth(
      prevX,
      prevY,
      prevZ,
      puck.x,
      puck.y,
      puck.z,
      shotX,
      shotY,
      shotZ,
      puck,
    );
    if (strike.crossed || strike.hit) settled = true;
    if (strike.onNet && !strike.hit) noteCpuDrillShot(false);
  }
  if (pipe || resolved !== null) settled = true;
  if (crossedFar) settled = true;
  if (drillPassSide && !settled) {
    drillPassSide = false;
    spawnDrillGhost(world.puck, true);
    giveUserPuck();
    return true;
  }
  drillPassSide = false;
  const u = world.skaters[world.userId];
  const behind = !drillFromPass && !!(u && puck.x < u.x - 0.45);
  const missed = past || behind || crossedFar;
  const recastAt = Number.isFinite(drillRecastAt) ? drillRecastAt : released + 1;
  const recastDue = world.time >= recastAt;
  if (!settled && !missed && !recastDue) return true;
  if (world.drillWon) {
    if (drillWinKicked) spawnDrillGhost(world.puck);
  } else recycleDrillPuck(recastDue && !settled && !missed);
  return true;
}

/** Targets stay on the +X net. Drill shots use this side, not home's attack end. */
export function drillAttackSide(): 1 | -1 {
  return 1;
}

/** Opening drill yaw. Same convention as faceYaw: −π/2 faces the +X target net. */
export function drillFaceYaw(): number {
  return drillAttackSide() > 0 ? -Math.PI / 2 : Math.PI / 2;
}

/** Center-ice spot on the side opposite the target net, so the shot is toward that net. */
export function drillStartX(): number {
  return -drillAttackSide() * 1.15;
}

function drillCageSide(puck: Puck): 1 | -1 | 0 {
  const cage = resolveCage(puck.x, puck.z, 0.1);
  for (const side of [1, -1] as const) {
    const mouth = side * GOAL_LINE_X;
    const along = (puck.x - mouth) * side;
    const az = Math.abs(puck.z);
    const depth = Math.max(0.12, cageDepthAt(Math.min(az, GOAL_W / 2 - 0.001), 0));
    const near = az < GOAL_W / 2 + 0.35 && along > -0.35 && along < depth + 0.4;
    if (!near) continue;
    if (inCageVolume(puck.x, puck.z, puck.y, side)) return side;
    if (cage.hit && puck.y < GOAL_H + 0.35 && along > -0.25 && along < depth + 0.2) return side;
    if (
      puck.y > GOAL_H - 0.06 &&
      puck.y < GOAL_H + 0.55 &&
      along > -0.12 &&
      along < depth + 0.18 &&
      az < GOAL_W / 2 + 0.12
    ) {
      return side;
    }
    const shell = cageDepthAt(
      Math.min(az, GOAL_W / 2 - 0.001),
      Math.min(Math.max(puck.y, 0), GOAL_H),
    );
    if (
      shell > 0.04 &&
      puck.y < GOAL_H + 0.2 &&
      along > shell - 0.16 &&
      along < shell + 0.18 &&
      az < GOAL_W / 2 + 0.1
    ) {
      return side;
    }
  }
  return 0;
}

function drillPuckInNet(puck: Puck): boolean {
  const side = drillAttackSide();
  const mouth = side * GOAL_LINE_X;
  const along = (puck.x - mouth) * side;
  if (along <= 0.015) return false;
  const hw = GOAL_W / 2;
  if (Math.abs(puck.z) > hw - 0.02) return false;
  if (puck.y > GOAL_H + 0.08 || puck.y < -0.02) return false;
  const depth = Math.max(
    0.08,
    cageDepthAt(Math.min(Math.abs(puck.z), hw - 0.001), Math.min(Math.max(puck.y, 0), GOAL_H)),
  );
  return along < depth + 0.05;
}

function drillMeshLodge(z: number, y: number): { x: number; y: number; z: number } {
  const side = drillAttackSide();
  const mouth = side * GOAL_LINE_X;
  const hw = GOAL_W / 2;
  const zz = Math.max(-(hw - 0.1), Math.min(hw - 0.1, z));
  const yy = Math.max(PUCK_Y, Math.min(GOAL_H - 0.08, y));
  const depth = Math.max(0.2, cageDepthAt(zz, Math.min(yy, GOAL_H)));
  const along = Math.max(0.12, depth - 0.03);
  return { x: mouth + side * along, y: yy, z: zz };
}

export function drillTopShelfPin(): { x: number; y: number; z: number } {
  const y = Math.min(mouthTopY() - 0.02, GOAL_H * 0.8);
  return drillMeshLodge(0, y);
}

function noteDrillWin(puck?: Puck): void {
  const scored = puck ?? world.puck;
  drillWinPuck = scored;
  drillWinAt = world.time;
  drillWinKicked = false;
  drillWinLodged = false;
  drillEncoreLive = false;
  drillEncoreShots = 0;
  drillPuckFrozen = false;
  drillPin = null;
  drillPuckLive = false;
  world.drillShot = false;
  if (scored !== world.puck) {
    drillWinLodged = true;
    const pin = drillMeshLodge(scored.z, scored.y);
    drillWinPin = pin;
    drillPin = pin;
    scored.x = pin.x;
    scored.y = pin.y;
    scored.z = pin.z;
    scored.vx = 0;
    scored.vy = 0;
    scored.vz = 0;
    scored.owner = null;
    return;
  }
  if (!drillPuckInNet(scored)) drillWinKicked = true;
}

export function holdDrillPin(): void {
  if (!drillPin) return;
  const puck = world.puck;
  puck.owner = null;
  puck.x = drillPin.x;
  puck.y = drillPin.y;
  puck.z = drillPin.z;
  puck.vx = 0;
  puck.vy = 0;
  puck.vz = 0;
}

export function stepDrillWinPuck(): void {
  if (!world.drillWon || drillWinLodged || drillWinKicked || drillPuckFrozen || drillEncoreLive)
    return;
  const puck = drillWinPuck;
  if (!puck || puck !== world.puck) return;
  const side = drillAttackSide();
  const mouth = side * GOAL_LINE_X;
  const along = (puck.x - mouth) * side;
  const sp = Math.hypot(puck.vx, puck.vz);
  const kicked = along < -0.45 || (along <= 0.015 && sp > 0.55);
  if (kicked) {
    drillWinKicked = true;
    return;
  }
  const age = world.time - drillWinAt;
  if (age < 0.45 && sp > 0.15) return;
  if (along <= 0.015 && sp > 0.35) {
    drillWinKicked = true;
    return;
  }
  drillWinLodged = true;
  drillPuckFrozen = true;
  const pin = drillMeshLodge(puck.z, puck.y);
  drillPin = pin;
  puck.owner = null;
  puck.x = pin.x;
  puck.y = pin.y;
  puck.z = pin.z;
  puck.vx = 0;
  puck.vy = 0;
  puck.vz = 0;
}

export function settleDrillEncore(): void {
  if (!drillEncoreLive || drillPuckFrozen) return;
  const side = drillAttackSide();
  const mouth = side * GOAL_LINE_X;
  const arrived = (world.puck.x - mouth) * side > -0.4 || world.time - drillEncoreAt > 0.9;
  if (!arrived) return;
  const pin = drillTopShelfPin();
  drillPin = pin;
  drillPuckFrozen = true;
  drillEncoreLive = false;
  drillPuckLive = false;
  world.drillShot = false;
  world.puck.owner = null;
  world.puck.x = pin.x;
  world.puck.y = pin.y;
  world.puck.z = pin.z;
  world.puck.vx = 0;
  world.puck.vy = 0;
  world.puck.vz = 0;
}

export function drillUserEncore(s: Skater): boolean {
  if (s.id !== world.userId || s.kind === "goalie") return false;
  if (!world.drillWon || drillPuckFrozen || drillEncoreLive || drillEncoreShots >= 1) return false;
  if (drillWinKicked && !drillWinLodged) return true;
  return drillWinLodged && drillWinPuck !== world.puck && world.puck.owner === s.id;
}

export function releaseDrillNetPuck(puck: Puck): void {
  if (useGame.getState().clockMode !== "drill" || world.drillWon || !world.periodOver) return;
  const side = drillCageSide(puck);
  if (!side) return;
  const mouth = side * GOAL_LINE_X;
  puck.owner = null;
  puck.x = mouth - side * 2.5;
  puck.z = Math.max(-0.55, Math.min(0.55, puck.z));
  puck.y = PUCK_Y;
  puck.vx = 0;
  puck.vz = 0;
  puck.vy = 0;
}

export function noteDrillPipe(): void {
  if (steppingGhost || !world.drillShot) return;
  if (useGame.getState().clockMode !== "drill") return;
  drillPipeHit = true;
}

export function drillReboundNet(puck: Puck): void {
  if (useGame.getState().clockMode !== "drill" || puck.owner !== null) return;
  const soft = drillScoreSoft(puck);
  const x0 = puck.x;
  const y0 = puck.y;
  const z0 = puck.z;
  const vx0 = puck.vx;
  const vy0 = puck.vy;
  const vz0 = puck.vz;
  const hw = GOAL_W / 2;
  for (const side of [1, -1] as const) {
    const mouth = side * GOAL_LINE_X;
    if (Math.abs(puck.x - mouth) > 3.2) continue;
    const zAbs = Math.min(Math.abs(puck.z), hw - 0.001);
    const yMesh = Math.max(0, Math.min(puck.y, GOAL_H));
    const depth = cageDepthAt(zAbs, yMesh);
    const along = (puck.x - mouth) * side;
    if (
      depth > 0.04 &&
      Math.abs(puck.z) < hw + 0.05 &&
      puck.y < GOAL_H + 0.25 &&
      puck.y > -0.05 &&
      along > depth - 0.02
    ) {
      puck.x = mouth + side * Math.max(0.05, depth - 0.06);
      if (puck.vx * side > 0) {
        puck.vx = soft ? -side * Math.min(0.7, Math.abs(puck.vx) * 0.08) : -puck.vx * 0.62;
      }
      puck.vz *= soft ? 0.4 : 0.8;
    }
    const roof = cageDepthAt(zAbs, GOAL_H);
    if (
      along > 0.02 &&
      along < roof + 0.1 &&
      Math.abs(puck.z) < hw - 0.02 &&
      puck.y > GOAL_H - 0.02 &&
      puck.y < GOAL_H + 0.45
    ) {
      if (!(puckFullyInNet(puck.x, puck.y, puck.z) && atCrossbarOrAbove(puck.y))) {
        puck.y = GOAL_H - 0.05;
        if (puck.vy > 0) puck.vy = soft ? -Math.min(0.4, puck.vy * 0.08) : -puck.vy * 0.5;
      }
    }
    for (const zPost of [hw, -hw]) {
      const dx = puck.x - mouth;
      const dz = puck.z - zPost;
      const dist = Math.hypot(dx, dz);
      const rad = 0.12;
      if (dist >= rad || dist < 1e-6 || puck.y > GOAL_H + 0.08 || puck.y < -0.02) continue;
      const nx = dx / dist;
      const nz = dz / dist;
      puck.x = mouth + nx * rad;
      puck.z = zPost + nz * rad;
      const vn = puck.vx * nx + puck.vz * nz;
      if (vn < 0) {
        const k = soft ? 0.08 : 1.32;
        puck.vx -= k * vn * nx;
        puck.vz -= k * vn * nz;
      }
    }
  }
  if (puck.y > GOAL_H + 0.2) {
    if (soft) clampDrillScoreSpeed(puck);
    markDrillNetTouch(puck, x0, y0, z0, vx0, vy0, vz0);
    return;
  }
  if (!soft) {
    const cage = resolveCage(puck.x, puck.z, 0.09);
    if (cage.hit) {
      const vn = puck.vx * cage.nx + puck.vz * cage.nz;
      puck.x = cage.x;
      puck.z = cage.z;
      if (vn < 0) {
        puck.vx -= 1.26 * vn * cage.nx;
        puck.vz -= 1.26 * vn * cage.nz;
      }
    }
  }
  for (const side of [1, -1] as const) {
    const mouth = side * GOAL_LINE_X;
    if (Math.abs(puck.x - mouth) > 3.2) continue;
    const zAbs = Math.min(Math.abs(puck.z), hw - 0.001);
    const depth = cageDepthAt(zAbs, Math.max(0, Math.min(puck.y, GOAL_H)));
    const along = (puck.x - mouth) * side;
    if (depth <= 0.04 || Math.abs(puck.z) >= hw + 0.02 || along < depth - 0.03) continue;
    puck.x = mouth + side * (depth - 0.06);
    if (puck.vx * side > 0) {
      puck.vx = soft ? -side * Math.min(0.7, Math.abs(puck.vx) * 0.08) : -Math.abs(puck.vx) * 0.62;
    }
  }
  if (soft) clampDrillScoreSpeed(puck);
  markDrillNetTouch(puck, x0, y0, z0, vx0, vy0, vz0);
}

function markDrillNetTouch(
  puck: Puck,
  x0: number,
  y0: number,
  z0: number,
  vx0: number,
  vy0: number,
  vz0: number,
): void {
  if (steppingGhost || puck !== world.puck || !world.drillShot) return;
  if (
    puck.x === x0 &&
    puck.y === y0 &&
    puck.z === z0 &&
    puck.vx === vx0 &&
    puck.vy === vy0 &&
    puck.vz === vz0
  ) {
    return;
  }
  drillNetTouch = true;
}

function placeDrillBoxRef(r: Referee): void {
  r.x = 2.6 / 2 + 0.05;
  r.z = RINK_W / 2 + 1.55 - 0.32;
  r.vx = 0;
  r.vz = 0;
  r.yaw = 0;
  r.pose = "idle";
  r.poseT = 0;
  r.struck = 0;
  r.tumble = 0;
  refOnAbsorb.delete(r);
}

function placeDrillIceRef(r: Referee): void {
  r.x = -3.6;
  r.z = -REF_BOARD_Z;
  r.vx = 0;
  r.vz = 0;
  r.yaw = Math.PI;
  r.pose = "idle";
  r.poseT = 0;
  r.struck = 0;
  r.tumble = 0;
  refOnAbsorb.delete(r);
}

export function drillDropLive(): boolean {
  return useGame.getState().clockMode === "drill" && world.faceoff && world.faceoffPhase !== "live";
}

export function beginDrillDrop(): void {
  world.faceX = 0;
  world.faceZ = 0;
  world.faceoff = true;
  world.faceoffT = 0;
  world.faceoffA = false;
  world.faceoffPhase = "hold";
  world.faceoffFakes = 0;
  world.faceoffAimX = 0;
  world.faceoffAimY = 0;
  const r = world.ref2;
  r.x = world.faceX;
  r.z = world.faceZ - REF_STAND;
  r.yaw = 0;
  r.pose = "drop";
  r.poseT = 0;
  r.handY = 1.38;
  r.vx = 0;
  r.vz = 0;
  r.struck = 0;
  r.tumble = 0;
  refStayPut.delete(r);
  refOnAbsorb.delete(r);
  placeDrillBoxRef(world.ref);
  armFaceoffBackSkate();
  world.puck.x = world.faceX;
  world.puck.z = world.faceZ;
  world.puck.y = r.handY;
  world.puck.owner = null;
  world.puck.vx = 0;
  world.puck.vz = 0;
  world.puck.vy = 0;
  useGame.getState().setHasPuck(false);
}

export function stepDrillDrop(dt: number): void {
  world.faceoffT += dt;
  const user = world.skaters[world.userId];
  if (user) lockDot(user, drillStartX(), 0, drillFaceYaw());
  const r = world.ref2;
  r.pose = "drop";
  r.poseT += dt;
  r.vx = 0;
  r.vz = 0;
  r.x = world.faceX;
  r.z = world.faceZ - REF_STAND;
  r.yaw = 0;
  if (world.faceoffPhase === "hold") {
    r.handY = 1.38;
    if (world.faceoffT > HOLD_T) {
      world.faceoffPhase = "lower";
      world.faceoffT = 0;
    }
  } else if (world.faceoffPhase === "lower") {
    const k = Math.min(1, world.faceoffT / LOWER_T);
    const e = k * k;
    r.handY = 1.38 + (PUCK_Y - 1.38) * e;
    if (world.faceoffT > LOWER_T) {
      world.faceoff = false;
      world.faceoffPhase = "live";
      world.faceoffT = 0;
      r.pose = "idle";
      r.handY = 1.38;
      giveUserPuck();
      return;
    }
  } else {
    world.faceoff = false;
    world.faceoffPhase = "live";
    world.faceoffT = 0;
    r.pose = "idle";
    giveUserPuck();
    return;
  }
  world.puck.x = world.faceX;
  world.puck.z = world.faceZ;
  world.puck.y = r.handY;
  world.puck.owner = null;
  world.puck.vx = 0;
  world.puck.vz = 0;
  world.puck.vy = 0;
}

export function stepDrillRefs(dt: number): void {
  if (drillDropLive()) return;
  placeDrillBoxRef(world.ref);
  const r = world.ref2;
  r.poseT += dt;
  if (r.struck > 0 || r.tumble !== 0) {
    advanceCheckedRef(r, dt);
    r.vx *= Math.exp(-3.2 * dt);
    r.vz *= Math.exp(-3.2 * dt);
    r.x += r.vx * dt;
    r.z += r.vz * dt;
    if (!(world.drillWon && world.goalTicker > 0)) {
      const lim = BLUE_X - 0.45;
      r.x = Math.max(-lim, Math.min(lim, r.x));
    }
    collideRefIce(r);
    return;
  }
  refOnAbsorb.delete(r);
  if (refBackInPlay()) refStayPut.delete(r);
  r.vx = 0;
  r.vz = 0;
  if (world.drillWon && world.goalTicker > 0) {
    const netX = world.homeAttack * GOAL_LINE_X;
    if (refStayPut.has(r)) {
      holdCheckedRef(r, netX, dt);
      return;
    }
    const k = Math.min(1, 3.6 * dt);
    r.x += (world.homeAttack * FACEOFF_EZ_X - r.x) * k;
    r.z += (-FACEOFF_SPOT_Z - r.z) * k;
    r.yaw = turnToward(r.yaw, netX - r.x, -r.z, 10, dt);
    r.pose = "goal";
    return;
  }
  const standX = -3.6;
  const standZ = -REF_BOARD_Z;
  let tx = standX;
  let tz = standZ;
  const user = world.skaters[world.userId];
  if (user) {
    const onSpot = Math.hypot(user.x - standX, user.z - standZ) < 1.7;
    const onRef = Math.hypot(user.x - r.x, user.z - r.z) < 1.55;
    if (onSpot || onRef) {
      const sign = user.x >= standX ? -1 : 1;
      const lo = -BLUE_X + 0.65;
      const hi = BLUE_X - 0.65;
      tx = Math.max(lo, Math.min(hi, standX + sign * 2.4));
      const alt = Math.max(lo, Math.min(hi, standX - sign * 2.4));
      if (Math.hypot(user.x - alt, user.z - standZ) > Math.hypot(user.x - tx, user.z - standZ))
        tx = alt;
      if (Math.hypot(user.x - tx, user.z - standZ) < 1.35) tz = standZ + 1.5;
    }
  }
  const k = Math.min(1, 3.2 * dt);
  r.x += (tx - r.x) * k;
  r.z += (tz - r.z) * k;
  r.yaw = turnToward(r.yaw, 0, 1, 5, dt);
  r.pose = "idle";
}

export function previewPausedTargets(n: DrillTargets): void {
  const ui = useGame.getState();
  if (!(ui.playing && ui.paused)) {
    drillPromote = false;
    ui.setDrillTargets(n);
    if (useGame.getState().clockMode === "drill") resetWorld({ keepReplay: true });
    return;
  }
  const v: DrillTargets = n === 16 ? 16 : n === 12 ? 12 : n === 8 ? 8 : 4;
  writePauseDraft({ ...runningDraft(), drillTargets: v });
}

export function previewPausedScrimmage(side: "home" | "away", n: DrillTargets): void {
  const v: DrillTargets = n === 16 ? 16 : n === 12 ? 12 : n === 8 ? 8 : 4;
  const ui = useGame.getState();
  if (!(ui.playing && ui.paused)) {
    if (side === "home") ui.setScrimmageHomeTargets(v);
    else ui.setScrimmageAwayTargets(v);
    if (useGame.getState().clockMode === "scrimmage") resetWorld({ keepReplay: true });
    return;
  }
  writePauseDraft({
    ...runningDraft(),
    ...(side === "home" ? { scrimmageHome: v } : { scrimmageAway: v }),
  });
}
