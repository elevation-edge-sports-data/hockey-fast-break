import { setInjectedActions, setInjectedKeys, type Actions } from "./input";
import { lerpAngle } from "./iceMark";
import { prepareCrossfadeRestore, restoreCrossfade, type PoseCrossfade } from "./poseOverrides";
import { GOAL_LINE_X, RINK_L } from "./rink";
import {
  clearLiveShootoutForReplay,
  clearSimSeed,
  setMountedFormationPoses,
  restoreReplayMesh,
  resetWorld,
  setSimSeed,
  stepSim,
  strideFromTravel,
  world,
  type GoalieDecisionSnap,
  type MeshContactSnap,
  type GoalieZKind,
  type ReplayCamBasis,
  type ReplayCamSample,
  type DrillCard,
  type Skater,
  type SkaterKind,
} from "./sim";

export type FormationPlayer = {
  index: number;
  id: number;
  x: number;
  z: number;
  yaw: number;
  /** Recorded team. Absent on older downloads, which still split the list in half. */
  side?: "home" | "away";
  /** Recorded position. Absent on older downloads, which still guess a goalie from the goal line. */
  kind?: SkaterKind;
  /** Recorded jersey. Absent on older downloads, which still derive one from the id. */
  number?: number;
  /** Named pose sampled in gameplay. Absent on older downloads, which still infer one. */
  pose?: string | null;
  /** Discrete blend sampled with the pose. Null when settled. Absent on older downloads. */
  crossfade?: PoseCrossfade | null;
  /** world.time captured with this crossfade. Set while sampling a clip. Not stored in the file. */
  crossfadeAt?: number;
  /** Lateral and longitudinal speed. A zero component is omitted. */
  vx?: number;
  vz?: number;
  /** Stride phase in radians. Absent on older downloads. */
  stride?: number;
  /** Goalie pose predicates. Absent on skaters and on older downloads. */
  goalieDecision?: GoalieDecisionSnap;
};

export type FormationSide = {
  puck: {
    x: number;
    z: number;
    y: number;
    owner: number | null;
    /** Puck speed. A zero component is omitted. */
    vx?: number;
    vy?: number;
    vz?: number;
    /** Inside-mesh contact. Older files omit it and the net stays at rest. */
    mesh?: MeshContactSnap;
  };
  players: FormationPlayer[];
};

/** Same shape the locked-frame Save button writes. userId and controlledId are optional download fields. */
export type FormationFrame = {
  frame: number;
  time: number;
  /** Skater index under user control when the frame was recorded. */
  userId?: number;
  /** Skater id, when a download names the controlled player that way. */
  controlledId?: number;
  /** Camera that was on screen. Older files omit it. */
  cam?: ReplayCamSample;
  /** Resolved controls for this frame. Older files omit it. */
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
  original: FormationSide;
  adjusted: FormationSide;
};

export type FormationView = "original" | "adjusted";

export type FormationEntry = {
  id: string;
  name: string;
  frame: FormationFrame;
};

const STORAGE_KEY = "hfb-formation-library";

const CLASSIC_BACK = 13.2;
const CLASSIC_EYE_Y = 9.4;
const CLASSIC_MIN_BACK = 2;
const CLASSIC_UP_COS = Math.cos((25 * Math.PI) / 180);

/** Classic eye point: behind the look target along the attack axis, rink length up the screen. */
export function classicFormationEye(look: { x: number; y: number; z: number }) {
  const atk: 1 | -1 = world.homeAttack >= 0 ? 1 : -1;
  const limit = RINK_L / 2 - 1.6;
  let x = atk > 0 ? Math.max(-limit, look.x - CLASSIC_BACK) : Math.min(limit, look.x + CLASSIC_BACK);
  let y = CLASSIC_EYE_Y;
  const z = look.z;
  let behind = (look.x - x) * atk;
  if (behind < CLASSIC_MIN_BACK) behind = CLASSIC_MIN_BACK;
  x = look.x - atk * behind;
  const dy = look.y - y;
  const dz = look.z - z;
  const len = Math.hypot(behind, dy, dz);
  if (!(len > 1e-4 && behind / len <= CLASSIC_UP_COS)) {
    const minPerp = behind * Math.tan((25 * Math.PI) / 180);
    y = look.y + Math.sqrt(Math.max(0, minPerp * minPerp - dz * dz)) + 1e-3;
  }
  return { x, y, z, atk };
}

/** Orbit that reproduces a classic eye, so a later drag starts from that angle. */
export function formationOrbitFromEye(
  look: { x: number; y: number; z: number },
  eye: { x: number; y: number; z: number },
) {
  const dx = eye.x - look.x;
  const dy = eye.y - look.y;
  const dz = eye.z - look.z;
  return {
    theta: Math.atan2(dz, dx),
    phi: Math.atan2(Math.hypot(dx, dz), dy),
    radius: Math.hypot(dx, dy, dz),
  };
}

function num(v: unknown): number | null {
  return typeof v === "number" && Number.isFinite(v) ? v : null;
}

/** A missing or non-numeric control id is ignored. It does not reject the frame. */
function optionalNum(v: unknown): number | undefined {
  if (v == null) return undefined;
  const n = num(v);
  return n === null ? undefined : n;
}

/** A missing or out-of-range seed is dropped. Zero is a real seed. It does not reject the frame. */
function optionalSeed(v: unknown): number | undefined {
  if (typeof v !== "number" || !Number.isInteger(v) || v < 0 || v > 0xffffffff) return undefined;
  return v;
}

/** A missing, non-numeric, or zero speed is omitted. It does not reject the frame. */
function optionalVelocity(v: unknown): number | undefined {
  const n = optionalNum(v);
  return n !== undefined && n !== 0 ? n : undefined;
}

function optionalIronThreat(v: unknown): GoalieDecisionSnap["ironThreat"] | undefined {
  if (v === null) return null;
  if (!v || typeof v !== "object") return undefined;
  const t = v as Record<string, unknown>;
  const y = num(t.y);
  const z = num(t.z);
  if ((t.kind !== "bar" && t.kind !== "post") || y === null || z === null) return undefined;
  return { kind: t.kind, y, z };
}

function optionalZone(v: unknown): GoalieZKind | null | undefined {
  if (v === null) return null;
  if (v === "upright" || v === "perimeter" || v === "mid" || v === "butterfly") return v;
  return undefined;
}

/** Missing or a bad shape is dropped. A complete snapshot is kept. It does not reject the player. */
function optionalGoalieDecision(v: unknown): GoalieDecisionSnap | undefined {
  if (v == null || typeof v !== "object") return undefined;
  const d = v as Record<string, unknown>;
  const hand = d.shotTopCornerHand;
  if (hand !== null && hand !== "blocker" && hand !== "glove") return undefined;
  const iron = d.ironDefensePose;
  if (iron !== null && typeof iron !== "string") return undefined;
  const threat = optionalIronThreat(d.ironThreat);
  if (threat === undefined) return undefined;
  const zone = optionalZone(d.goalieZKind);
  if (zone === undefined) return undefined;
  const cover = num(d.coverPose);
  if (cover === null) return undefined;
  const pose = d.pose === null ? null : typeof d.pose === "string" ? d.pose : undefined;
  if (pose === undefined) return undefined;
  if (
    typeof d.goalieShotSave !== "boolean" ||
    typeof d.goalieButterflyPose !== "boolean" ||
    typeof d.goalieCompactButterfly !== "boolean" ||
    typeof d.shotAimsTopCorner !== "boolean"
  ) {
    return undefined;
  }
  return {
    goalieShotSave: d.goalieShotSave,
    goalieButterflyPose: d.goalieButterflyPose,
    goalieCompactButterfly: d.goalieCompactButterfly,
    shotAimsTopCorner: d.shotAimsTopCorner,
    shotTopCornerHand: hand,
    ironDefensePose: iron,
    ironThreat: threat,
    goalieZKind: zone,
    coverPose: cover,
    pose,
  };
}

/** Missing is allowed. Null is a settled pose. A bad shape is dropped and the pose hard-cuts. */
function optionalCrossfade(v: unknown): PoseCrossfade | null | undefined {
  if (v === undefined) return undefined;
  if (v === null) return null;
  if (!v || typeof v !== "object") return undefined;
  const c = v as Record<string, unknown>;
  const start = num(c.start);
  if (typeof c.from !== "string" || typeof c.to !== "string" || start === null) return undefined;
  return { from: c.from, to: c.to, start };
}

/** Missing is allowed. Null is a recorded frame with no named pose. Anything else rejects the player. */
function optionalPose(v: unknown): string | null | undefined | false {
  if (v === undefined) return undefined;
  if (v === null) return null;
  if (typeof v === "string") return v;
  return false;
}

/** Missing is allowed. A present value of the wrong shape rejects the player. */
function optionalSide(v: unknown): "home" | "away" | undefined | null {
  if (v == null) return undefined;
  if (v === "home" || v === "away") return v;
  return null;
}

function optionalKind(v: unknown): SkaterKind | undefined | null {
  if (v == null) return undefined;
  if (v === "winger" || v === "defense" || v === "goalie") return v;
  return null;
}

function asPlayer(v: unknown): FormationPlayer | null {
  if (!v || typeof v !== "object") return null;
  const p = v as Record<string, unknown>;
  const index = num(p.index);
  const id = num(p.id);
  const x = num(p.x);
  const z = num(p.z);
  // Older locked-frame exports omit yaw. A present non-number is still invalid.
  const yaw = p.yaw == null ? 0 : num(p.yaw);
  const side = optionalSide(p.side);
  const kind = optionalKind(p.kind);
  const jersey = p.number == null ? undefined : num(p.number);
  const pose = optionalPose(p.pose);
  const crossfade = optionalCrossfade(p.crossfade);
  const stride = optionalNum(p.stride);
  const vx = optionalVelocity(p.vx);
  const vz = optionalVelocity(p.vz);
  const goalieDecision = optionalGoalieDecision(p.goalieDecision);
  if (index === null || id === null || x === null || z === null || yaw === null) return null;
  if (side === null || kind === null || jersey === null || pose === false) return null;
  return {
    index,
    id,
    x,
    z,
    yaw,
    ...(vx !== undefined ? { vx } : {}),
    ...(vz !== undefined ? { vz } : {}),
    ...(side !== undefined ? { side } : {}),
    ...(kind !== undefined ? { kind } : {}),
    ...(jersey !== undefined ? { number: jersey } : {}),
    ...(pose !== undefined ? { pose } : {}),
    ...(crossfade !== undefined ? { crossfade } : {}),
    ...(stride !== undefined ? { stride } : {}),
    ...(goalieDecision ? { goalieDecision } : {}),
  };
}

function asSide(v: unknown): FormationSide | null {
  if (!v || typeof v !== "object") return null;
  const s = v as Record<string, unknown>;
  const puck = s.puck;
  if (!puck || typeof puck !== "object" || !Array.isArray(s.players)) return null;
  const p = puck as Record<string, unknown>;
  const x = num(p.x);
  const z = num(p.z);
  const y = num(p.y);
  if (x === null || z === null || y === null) return null;
  const owner = p.owner === null ? null : num(p.owner);
  if (p.owner !== null && owner === null) return null;
  const vx = optionalVelocity(p.vx);
  const vy = optionalVelocity(p.vy);
  const vz = optionalVelocity(p.vz);
  const mesh = asMesh(p.mesh);
  const players: FormationPlayer[] = [];
  for (const row of s.players) {
    const player = asPlayer(row);
    if (!player) return null;
    players.push(player);
  }
  return {
    puck: {
      x,
      z,
      y,
      owner,
      ...(vx !== undefined ? { vx } : {}),
      ...(vy !== undefined ? { vy } : {}),
      ...(vz !== undefined ? { vz } : {}),
      ...(mesh ? { mesh } : {}),
    },
    players,
  };
}

function asMesh(v: unknown): MeshContactSnap | undefined {
  if (!v || typeof v !== "object") return undefined;
  const m = v as Record<string, unknown>;
  const x = num(m.x);
  const y = num(m.y);
  const z = num(m.z);
  const nx = num(m.nx);
  const ny = num(m.ny);
  const nz = num(m.nz);
  const strength = num(m.strength);
  const born = num(m.born);
  const side = m.side === 1 || m.side === -1 ? m.side : null;
  if (
    x === null ||
    y === null ||
    z === null ||
    nx === null ||
    ny === null ||
    nz === null ||
    strength === null ||
    born === null ||
    side === null
  ) {
    return undefined;
  }
  return { side, x, y, z, nx, ny, nz, strength, born };
}

function camPoint(v: unknown): { x: number; y: number; z: number } | null {
  if (!v || typeof v !== "object") return null;
  const p = v as Record<string, unknown>;
  const x = num(p.x);
  const y = num(p.y);
  const z = num(p.z);
  if (x === null || y === null || z === null) return null;
  return { x, y, z };
}

function attackSign(v: unknown): 1 | -1 | null {
  return v === 1 || v === -1 ? v : null;
}

const ACTION_NUMBERS = [
  "moveX",
  "moveY",
  "orbitX",
  "orbitY",
  "aHoldFor",
  "selectHoldFor",
  "startHoldFor",
  "aimX",
  "aimY",
  "arrowX",
  "arrowY",
  "stickX",
  "stickY",
] as const;

const ACTION_BOOLS = [
  "burst",
  "aEdge",
  "aTap",
  "aHoldRel",
  "aHeld",
  "aDown",
  "xEdge",
  "xTap",
  "xHoldRel",
  "xHeld",
  "xDown",
  "yEdge",
  "yHeld",
  "yDown",
  "bEdge",
  "bDown",
  "r3Edge",
  "pausePress",
  "ltEdge",
  "ltDown",
  "rtEdge",
  "rtDown",
  "lbEdge",
  "lbDown",
  "rbEdge",
  "rbDown",
  "viewPress",
  "viewDown",
  "startDown",
  "zoomIn",
  "zoomOut",
  "keyA",
] as const;

/** A missing or bad action log is dropped. It does not reject the frame. */
function optionalActions(v: unknown): Actions | undefined {
  if (!v || typeof v !== "object") return undefined;
  const raw = v as Record<string, unknown>;
  const out = {} as Actions;
  for (const key of ACTION_NUMBERS) {
    const n = num(raw[key]);
    if (n === null) return undefined;
    out[key] = n;
  }
  for (const key of ACTION_BOOLS) {
    if (typeof raw[key] !== "boolean") return undefined;
    out[key] = raw[key];
  }
  if (raw.padKind !== "Keyboard" && raw.padKind !== "Gamepad") return undefined;
  if (raw.padName !== null && typeof raw.padName !== "string") return undefined;
  out.padKind = raw.padKind;
  out.padName = raw.padName;
  return out;
}

/** A missing or bad stick basis is dropped. It does not reject the frame. */
function optionalCamBasis(v: unknown): ReplayCamBasis | undefined {
  if (!v || typeof v !== "object") return undefined;
  const b = v as Record<string, unknown>;
  const camFx = num(b.camFx);
  const camFz = num(b.camFz);
  const camRx = num(b.camRx);
  const camRz = num(b.camRz);
  if (camFx === null || camFz === null || camRx === null || camRz === null) return undefined;
  return { camFx, camFz, camRx, camRz };
}

/** A missing or bad camera sample is dropped. It does not reject the frame. */
function optionalCam(v: unknown): ReplayCamSample | undefined {
  if (v == null || typeof v !== "object") return undefined;
  const c = v as Record<string, unknown>;
  const mode = c.camMode;
  if (mode !== "classic" && mode !== "chase" && mode !== "broadcast" && mode !== "high" && mode !== "freestyle") {
    return undefined;
  }
  const orbitRaw = c.orbit;
  if (!orbitRaw || typeof orbitRaw !== "object") return undefined;
  const orbit = orbitRaw as Record<string, unknown>;
  const theta = num(orbit.theta);
  const phi = num(orbit.phi);
  const radius = num(orbit.radius);
  const center = camPoint(c.orbitCenter);
  const poseRaw = c.pose;
  if (theta === null || phi === null || radius === null || !center || !poseRaw || typeof poseRaw !== "object") {
    return undefined;
  }
  const pose = poseRaw as Record<string, unknown>;
  const eye = camPoint(pose.eye);
  const look = camPoint(pose.look);
  const up = camPoint(pose.up);
  const fov = num(pose.fov);
  const homeAttack = attackSign(c.homeAttack);
  const attackUp = attackSign(c.attackUp);
  const chaseRaw = c.chaseVelocity;
  if (!eye || !look || !up || fov === null || !homeAttack || !attackUp || !chaseRaw || typeof chaseRaw !== "object") {
    return undefined;
  }
  const chase = chaseRaw as Record<string, unknown>;
  const vx = num(chase.x);
  const vz = num(chase.z);
  if (vx === null || vz === null) return undefined;
  const followRaw = c.follow;
  if (!followRaw || typeof followRaw !== "object") return undefined;
  const follow = followRaw as Record<string, unknown>;
  let parsedFollow: ReplayCamSample["follow"];
  if (follow.kind === "puck") parsedFollow = { kind: "puck" };
  else if (follow.kind === "skater") {
    const index = num(follow.index);
    if (index === null) return undefined;
    parsedFollow = { kind: "skater", index };
  } else if (follow.kind === "point") {
    const point = camPoint(follow);
    if (!point) return undefined;
    parsedFollow = { kind: "point", x: point.x, y: point.y, z: point.z };
  } else return undefined;
  return {
    camMode: mode,
    orbit: { theta, phi, radius },
    orbitCenter: center,
    pose: { eye, look, up, fov },
    homeAttack,
    attackUp,
    follow: parsedFollow,
    chaseVelocity: { x: vx, z: vz },
  };
}

/** A missing or bad ghost list is dropped. It does not reject the frame. */
function optionalGhosts(v: unknown): FormationFrame["ghosts"] {
  if (v == null) return undefined;
  if (!Array.isArray(v)) return undefined;
  const ghosts: NonNullable<FormationFrame["ghosts"]> = [];
  for (const item of v) {
    if (!item || typeof item !== "object") return undefined;
    const g = item as Record<string, unknown>;
    const x = num(g.x);
    const z = num(g.z);
    const y = num(g.y);
    const vx = num(g.vx);
    const vz = num(g.vz);
    const vy = num(g.vy);
    const age = num(g.age);
    if (
      x === null ||
      z === null ||
      y === null ||
      vx === null ||
      vz === null ||
      vy === null ||
      age === null ||
      typeof g.strike !== "boolean"
    ) {
      return undefined;
    }
    ghosts.push({ x, z, y, vx, vz, vy, age, strike: g.strike });
  }
  return ghosts;
}

/** A missing or bad target board is dropped. It does not reject the frame. */
function optionalTargets(v: unknown): FormationFrame["targets"] {
  if (v == null) return undefined;
  if (typeof v !== "object") return undefined;
  const t = v as Record<string, unknown>;
  if (!Array.isArray(t.drillGone) || !Array.isArray(t.drillCards)) return undefined;
  const drillGone: boolean[] = [];
  for (const flag of t.drillGone) {
    if (typeof flag !== "boolean") return undefined;
    drillGone.push(flag);
  }
  const drillCards: NonNullable<FormationFrame["targets"]>["drillCards"] = [];
  for (const item of t.drillCards) {
    if (!item || typeof item !== "object") return undefined;
    const c = item as Record<string, unknown>;
    const x = num(c.x);
    const y = num(c.y);
    const z = num(c.z);
    const vx = num(c.vx);
    const vy = num(c.vy);
    const vz = num(c.vz);
    const age = num(c.age);
    if (
      x === null ||
      y === null ||
      z === null ||
      vx === null ||
      vy === null ||
      vz === null ||
      age === null
    ) {
      return undefined;
    }
    const card = {
      x,
      y,
      z,
      vx,
      vy,
      vz,
      age,
      rx: num(c.rx) ?? 0,
      ry: num(c.ry) ?? 0,
      rz: num(c.rz) ?? 0,
      sx: num(c.sx) ?? 0,
      sy: num(c.sy) ?? 0,
      sz: num(c.sz) ?? 0,
      w: num(c.w) ?? 1,
      h: num(c.h) ?? 1,
      pts: num(c.pts) ?? 0,
      flutter: num(c.flutter) ?? 0,
    };
    drillCards.push(card);
  }
  return { drillGone, drillCards };
}

function asFrame(v: unknown): FormationFrame | null {
  if (!v || typeof v !== "object") return null;
  const f = v as Record<string, unknown>;
  const frame = num(f.frame);
  const time = num(f.time);
  const original = asSide(f.original);
  const adjusted = asSide(f.adjusted);
  if (frame === null || time === null || !original || !adjusted) return null;
  const userId = optionalNum(f.userId);
  const controlledId = optionalNum(f.controlledId);
  const cam = optionalCam(f.cam);
  const actions = optionalActions(f.actions);
  const camBasis = optionalCamBasis(f.camBasis);
  const seed = optionalSeed(f.seed);
  const simTime = optionalNum(f.simTime);
  const ghosts = optionalGhosts(f.ghosts);
  const targets = optionalTargets(f.targets);
  return {
    frame,
    time,
    ...(userId !== undefined ? { userId } : {}),
    ...(controlledId !== undefined ? { controlledId } : {}),
    ...(cam ? { cam } : {}),
    ...(actions ? { actions } : {}),
    ...(camBasis ? { camBasis } : {}),
    ...(seed !== undefined ? { seed } : {}),
    ...(simTime !== undefined ? { simTime } : {}),
    ...(ghosts ? { ghosts } : {}),
    ...(targets ? { targets } : {}),
    original,
    adjusted,
  };
}

/** One saved frame, or every frame in a range download. */
export function framesFromUnknown(data: unknown): FormationFrame[] | string {
  const list = Array.isArray(data) ? data : [data];
  if (!list.length) return "That file has no frames.";
  const frames: FormationFrame[] = [];
  for (const item of list) {
    const frame = asFrame(item);
    if (!frame) return "That file is not a replay frame.";
    frames.push(frame);
  }
  return frames;
}

export function parseFormationJson(text: string): FormationFrame[] | string {
  let data: unknown;
  try {
    data = JSON.parse(text);
  } catch {
    return "That file is not JSON.";
  }
  return framesFromUnknown(data);
}

function entryName(fileName: string, frames: FormationFrame[], frame: FormationFrame): string {
  if (frames.length === 1) return fileName;
  return `${fileName} · ${frame.frame}`;
}

/** Appended to a library name when an edit is copied to the left panel. */
export const FORMATION_EDITED_SUFFIX = " (edited)";

export function editedFormationName(name: string): string {
  return name.endsWith(FORMATION_EDITED_SUFFIX) ? name : `${name}${FORMATION_EDITED_SUFFIX}`;
}

export function isEditedFormationName(name: string): boolean {
  return name.endsWith(FORMATION_EDITED_SUFFIX);
}

/** Display name before " (edited)", or null when this row is not an edit copy. */
export function editedSourceName(name: string): string | null {
  if (!isEditedFormationName(name)) return null;
  const source = name.slice(0, -FORMATION_EDITED_SUFFIX.length).trim();
  return source || null;
}

export function entriesFromFile(fileName: string, text: string, idAt: () => string): FormationEntry[] | string {
  const frames = parseFormationJson(text);
  if (typeof frames === "string") return frames;
  return frames.map((frame) => ({
    id: idAt(),
    name: entryName(fileName, frames, frame),
    frame,
  }));
}

function asEntry(v: unknown): FormationEntry | null {
  if (!v || typeof v !== "object") return null;
  const row = v as Record<string, unknown>;
  if (typeof row.id !== "string" || typeof row.name !== "string") return null;
  const frame = asFrame(row.frame);
  if (!frame) return null;
  return { id: row.id, name: row.name, frame };
}

export function readFormationLibrary(): FormationEntry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const data: unknown = JSON.parse(raw);
    if (!Array.isArray(data)) return [];
    return data.flatMap((item) => {
      const entry = asEntry(item);
      return entry ? [entry] : [];
    });
  } catch {
    return [];
  }
}

export function writeFormationLibrary(entries: FormationEntry[]): string | null {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    return null;
  } catch {
    return "The browser could not store that frame.";
  }
}

const RETIRED_KEY = "hfb-formation-retired";

/**
 * Names whose files were unlinked. import.meta.glob is eager, so a Vite
 * restart is required for the glob to drop the file completely. Until then
 * this list hides the stale module.
 */
export function readRetiredFormations(): string[] {
  try {
    const raw = localStorage.getItem(RETIRED_KEY);
    if (!raw) return [];
    const data: unknown = JSON.parse(raw);
    if (!Array.isArray(data)) return [];
    return data.filter((item) => typeof item === "string");
  } catch {
    return [];
  }
}

export function writeRetiredFormations(names: readonly string[]): void {
  try {
    localStorage.setItem(RETIRED_KEY, JSON.stringify(names));
  } catch {
    /* The list still updates for this session. */
  }
}

const bundledModules = import.meta.glob("../../formations/*.json", { eager: true });

function moduleJson(mod: unknown): unknown {
  if (mod && typeof mod === "object" && "default" in mod) return (mod as { default: unknown }).default;
  return mod;
}

/**
 * Left list is unsaved imports. Right list is formations/ files, plus a file
 * saved earlier in this session. A shared name does not hide the import.
 * Retired names drop the repo copy after the file is unlinked. A Vite
 * restart is required for the glob to drop the file completely.
 */
export function partitionFormationLibrary(
  local: readonly FormationEntry[],
  bundled: readonly FormationEntry[],
  saved: readonly FormationEntry[] = [],
  retired: readonly string[] = [],
): { imported: FormationEntry[]; repo: FormationEntry[] } {
  const repoSaved = saved.filter((entry) => !retired.includes(entry.name));
  const taken = new Set(repoSaved.map((entry) => entry.name));
  const repo = [
    ...repoSaved,
    ...bundled.filter((entry) => !retired.includes(entry.name) && !taken.has(entry.name)),
  ];
  const imported = local.filter((entry) => !entry.id.startsWith("bundled:"));
  return { imported, repo };
}

function asJsonBasename(raw: string): string | null {
  const base = raw.trim();
  if (!base || base === "." || base === "..") return null;
  return base.toLowerCase().endsWith(".json") ? base : `${base}.json`;
}

function bundledBasename(id: string): string | null {
  const rest = id.slice("bundled:".length);
  const cut = rest.lastIndexOf(":");
  const path = (cut >= 0 ? rest.slice(0, cut) : rest).replace(/\\/g, "/");
  return asJsonBasename(path.split("/").pop() ?? "");
}

function displayBasename(name: string): string | null {
  const trimmed = name.trim().replace(/\\/g, "/").split("/").pop()?.trim() ?? "";
  const marked = trimmed.match(/^(.*\.json) · \d+$/i);
  return asJsonBasename(marked?.[1] ?? trimmed);
}

/**
 * Name Save posts. An "(edited)" row updates the original file when the field
 * still shows that copy. A renamed field is saved under the typed name.
 */
export function formationSaveName(entryName: string, typed: string): string {
  const typedTrim = typed.trim();
  const source = editedSourceName(entryName);
  if (!source) return typedTrim;
  const auto = entryName.replace(/\.json$/i, "");
  if (typedTrim !== auto && typedTrim !== entryName && typedTrim !== `${auto}.json`) return typedTrim;
  const file = displayBasename(source) ?? source;
  return file.replace(/\.json$/i, "");
}

/**
 * Left-panel copies of a right-panel remove. Every frame of that file is copied
 * so unlinking the json does not drop the other frames. Left rows are not copied.
 */
export function copiesForRightRemove<T extends { id: string; name: string; frame: FormationFrame }>(
  entry: T,
  rows: readonly T[],
  idAt: () => string,
): T[] {
  if (!entry.id.startsWith("bundled:")) return [];
  const file = repoJsonName(entry.id, entry.name);
  const group = file
    ? rows.filter((row) => row.id.startsWith("bundled:") && repoJsonName(row.id, row.name) === file)
    : [entry];
  const list = group.length ? group : [entry];
  return list.map((row) => ({
    ...row,
    id: idAt(),
    frame: structuredClone(row.frame),
  }));
}

/** Json basename for a library row. A multi-frame label keeps the file before " · ". */
export function repoJsonName(id: string, name: string): string | null {
  if (id.startsWith("bundled:")) return bundledBasename(id);
  return displayBasename(name);
}

/**
 * Repo files the eager glob still lists after a remove. The retired list hides
 * them, and each one still has to be unlinked. A Vite restart is required for
 * the glob to drop the file completely.
 */
export function retiredRepoFiles(
  retired: readonly string[],
  bundled: readonly { id: string; name: string }[],
): string[] {
  const files = new Set<string>();
  for (const row of bundled) {
    if (!row.id.startsWith("bundled:")) continue;
    const file = repoJsonName(row.id, row.name);
    if (file && (retired.includes(file) || retired.includes(row.name))) files.add(file);
  }
  return [...files];
}

/**
 * Repo json this Remove should unlink.
 * A right-panel row owns its file. A left-panel row owns it only after that
 * name has left the right list, so a same-named import does not delete a file
 * the right panel still shows. Null means the row was never written.
 */
export function libraryRemoveFile(
  entry: { id: string; name: string },
  rows: readonly { id: string; name: string }[],
  retired: readonly string[],
): string | null {
  const file = repoJsonName(entry.id, entry.name);
  if (!file) return null;
  if (entry.id.startsWith("bundled:")) return file;
  const listed = rows.some(
    (row) =>
      row.id !== entry.id &&
      row.id.startsWith("bundled:") &&
      repoJsonName(row.id, row.name) === file,
  );
  if (listed) return null;
  if (retired.includes(file) || retired.includes(entry.name)) return file;
  return null;
}

/** Hide every right-panel row of a file after it has been unlinked. */
export function retiredNamesForFile(
  rows: readonly { id: string; name: string }[],
  retired: readonly string[],
  file: string,
): string[] {
  const names = new Set(retired);
  names.add(file);
  for (const row of rows) {
    if (!row.id.startsWith("bundled:")) continue;
    if (repoJsonName(row.id, row.name) === file) names.add(row.name);
  }
  return [...names];
}

/**
 * Drop the removed row after the file is unlinked and keep its retired-list entry.
 * A Vite restart is required for the glob to drop the file completely.
 */
export function libraryStateAfterDelete<T extends { id: string; name: string }>(
  local: readonly T[],
  saved: readonly T[],
  retired: readonly string[],
  rows: readonly { id: string; name: string }[],
  removedId: string,
  file: string,
): { local: T[]; saved: T[]; retired: string[] } {
  return {
    local: local.filter((item) => item.id !== removedId),
    saved: saved.filter((item) => repoJsonName(item.id, item.name) !== file),
    retired: retiredNamesForFile(rows, retired, file),
  };
}

/** Dev server unlinks the json. A missing file still succeeds. */
export async function deleteRepoJson(
  folder: "formations" | "replays",
  name: string,
): Promise<string | null> {
  try {
    const res = await fetch(`/api/${folder}`, {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name }),
    });
    if (!res.ok) return null;
    const body = (await res.json()) as { name?: unknown };
    return typeof body.name === "string" && body.name ? body.name : null;
  } catch {
    return null;
  }
}

/** Next frame after a left-panel remove: a remaining left row, or a right row when the left side is empty. */
export function nextAfterLeftRemove<T>(
  left: readonly T[],
  right: readonly T[],
  random: () => number = Math.random,
): T | null {
  const pool = left.length ? left : right;
  if (!pool.length) return null;
  const i = Math.min(pool.length - 1, Math.floor(random() * pool.length));
  return pool[i] ?? null;
}

/** JSON files checked in under formations/. */
export function bundledFormationEntries(): FormationEntry[] {
  const out: FormationEntry[] = [];
  for (const [path, mod] of Object.entries(bundledModules)) {
    const name = path.split("/").pop() ?? path;
    const frames = framesFromUnknown(moduleJson(mod));
    if (typeof frames === "string") continue;
    frames.forEach((frame, i) => {
      out.push({
        id: `bundled:${path}:${i}`,
        name: entryName(name, frames, frame),
        frame,
      });
    });
  }
  return out;
}

function goalieIndexes(players: FormationPlayer[]): Set<number> {
  const picked = new Set<number>();
  for (const end of [GOAL_LINE_X, -GOAL_LINE_X]) {
    let best = -1;
    let bestD = 4;
    for (const p of players) {
      const d = Math.hypot(p.x - end, p.z);
      if (d < bestD) {
        bestD = d;
        best = p.index;
      }
    }
    if (best >= 0) picked.add(best);
  }
  return picked;
}

function stillSkater(p: FormationPlayer, side: "home" | "away", kind: SkaterKind): Skater {
  return {
    id: p.id,
    side,
    kind,
    number: p.number !== undefined ? p.number : Math.max(1, Math.round(Math.abs(p.id)) % 99 || p.index + 1),
    x: p.x,
    z: p.z,
    vx: 0,
    vz: 0,
    yaw: p.yaw,
    stride: p.stride ?? 0,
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
    comX: p.x,
    comZ: p.z,
  };
}

/**
 * Bodies are stored home-first, the same order the replay buffer records.
 * A recorded side, kind, or number wins. Older files still split the list
 * in half and treat a player within 4 m of a goal line as the goalie.
 */
export function formationSkaters(players: FormationPlayer[]): Skater[] {
  const ordered = players.slice().sort((a, b) => a.index - b.index);
  const goalies = goalieIndexes(ordered);
  const homeCut = Math.ceil(ordered.length / 2);
  return ordered.map((p, i) =>
    stillSkater(
      p,
      p.side ?? (i < homeCut ? "home" : "away"),
      p.kind ?? (goalies.has(p.index) ? "goalie" : "winger"),
    ),
  );
}

/**
 * Show one saved side on the rink meshes.
 * Restores the skaters, puck, and replay flags that were current when it mounted.
 */
export function mountFormation(side: FormationSide): () => void {
  clearLiveShootoutForReplay();
  const prevSkaters = world.skaters;
  const puck = { ...world.puck };
  const replay = world.replay;
  const replayKind = world.replayKind;
  const replayPlaying = world.replayPlaying;
  const replayT = world.replayT;
  world.skaters = formationSkaters(side.players);
  world.puck.x = side.puck.x;
  world.puck.z = side.puck.z;
  world.puck.y = side.puck.y;
  world.puck.vx = 0;
  world.puck.vz = 0;
  world.puck.vy = 0;
  world.puck.owner = side.puck.owner;
  setMountedFormationPoses(side.players);
  let done = false;
  return () => {
    if (done) return;
    done = true;
    setMountedFormationPoses(null);
    world.skaters = prevSkaters;
    world.puck.x = puck.x;
    world.puck.z = puck.z;
    world.puck.y = puck.y;
    world.puck.vx = puck.vx;
    world.puck.vz = puck.vz;
    world.puck.vy = puck.vy;
    world.puck.owner = puck.owner;
    world.replay = replay;
    world.replayKind = replayKind;
    world.replayPlaying = replayPlaying;
    world.replayT = replayT;
  };
}

/** Selected player or puck while a frame is locked. Same 4 m/s as the in-game replay slide. */
export const LOCK_SLIDE_MPS = 4;

/** Whole frame the scrubber is on. A fractional cursor locks the earlier frame. */
export function lockedReplayIndex(cursor: number, frameCount: number): number {
  const last = Math.max(0, frameCount - 1);
  if (!Number.isFinite(cursor)) return 0;
  return Math.min(last, Math.max(0, Math.floor(cursor)));
}

/** Put a locked frame back to the snapshot taken when editing started. */
export function restoreFormationFrame(target: FormationFrame, source: FormationFrame): void {
  target.original = structuredClone(source.original);
  target.adjusted = structuredClone(source.adjusted);
}

/** The side on screen. Adjusted is the default. A missing side falls back to the other. */
export function formationSideOf(frame: FormationFrame, view: FormationView): FormationSide {
  if (view === "original") return frame.original ?? frame.adjusted;
  return frame.adjusted ?? frame.original;
}

/** Copy the live rink onto the side being viewed so Save keeps that edit. */
export function writeAdjustedPositions(frame: FormationFrame, view: FormationView = "adjusted"): void {
  const side = formationSideOf(frame, view);
  side.puck.x = world.puck.x;
  side.puck.z = world.puck.z;
  side.puck.y = world.puck.y;
  side.puck.owner = world.puck.owner;
  for (const player of side.players) {
    const skater = world.skaters.find((s) => s.id === player.id);
    if (!skater) continue;
    player.x = skater.x;
    player.z = skater.z;
    player.yaw = skater.yaw;
  }
}

/** Keyboard A eases a facing at the locked-frame rate, 2.4 rad/s. */
export const FORM_YAW_RATE = 2.4;

export function formYawSnap(dx: number, dz: number): number {
  return Math.atan2(-dx, -dz || 0);
}

export function formYawToward(yaw: number, dx: number, dz: number, dt: number): number {
  const desired = Math.atan2(-dx, -dz);
  let d = desired - yaw;
  while (d > Math.PI) d -= Math.PI * 2;
  while (d < -Math.PI) d += Math.PI * 2;
  const max = FORM_YAW_RATE * dt;
  if (d > max) d = max;
  if (d < -max) d = -max;
  return yaw + d;
}

export type FormEdit =
  | { kind: "puck"; x0: number; z0: number; x1: number; z1: number; owner0: number | null; owner1: number | null }
  | {
      kind: "skater";
      id: number;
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

export type FormHist = {
  undo: FormEdit[];
  redo: FormEdit[];
  gesture: FormEdit | null;
};

export function freshFormHist(): FormHist {
  return { undo: [], redo: [], gesture: null };
}

export function sameFormTarget(a: FormEdit, b: FormEdit): boolean {
  if (a.kind === "puck" && b.kind === "puck") return true;
  return a.kind === "skater" && b.kind === "skater" && a.id === b.id;
}

export function formEditMoved(g: FormEdit): boolean {
  if (g.x0 !== g.x1 || g.z0 !== g.z1) return true;
  if (g.kind === "puck" && g.owner0 !== g.owner1) return true;
  if (g.kind === "skater" && g.yaw0 !== g.yaw1) return true;
  return g.kind === "skater" && g.puck && (g.px0 !== g.px1 || g.pz0 !== g.pz1);
}

/** An open drag counts, unless it continues the undo step already on the stack. */
export function formUndoDepth(h: FormHist): number {
  const g = h.gesture;
  if (!g) return h.undo.length;
  const prev = h.undo[h.undo.length - 1];
  if (prev && sameFormTarget(prev, g)) return h.undo.length;
  return h.undo.length + 1;
}

export function closeFormGesture(h: FormHist): void {
  const g = h.gesture;
  if (!g) return;
  h.gesture = null;
  if (!formEditMoved(g)) return;
  const prev = h.undo[h.undo.length - 1];
  if (prev && sameFormTarget(prev, g)) {
    prev.x1 = g.x1;
    prev.z1 = g.z1;
    if (prev.kind === "skater" && g.kind === "skater") {
      prev.yaw1 = g.yaw1;
      prev.px1 = g.px1;
      prev.pz1 = g.pz1;
      if (g.puck) prev.puck = true;
    } else if (prev.kind === "puck" && g.kind === "puck") {
      prev.owner1 = g.owner1;
    }
    return;
  }
  h.undo.push(g);
}

export function openFormGesture(h: FormHist, next: FormEdit): void {
  const g = h.gesture;
  if (g && sameFormTarget(g, next)) return;
  closeFormGesture(h);
  h.redo.length = 0;
  h.gesture = next;
}

export function syncFormGesture(
  h: FormHist,
  end: { x: number; z: number; yaw?: number; px?: number; pz?: number; owner?: number | null },
): void {
  const g = h.gesture;
  if (!g) return;
  g.x1 = end.x;
  g.z1 = end.z;
  if (g.kind === "puck") {
    if (end.owner !== undefined) g.owner1 = end.owner;
    return;
  }
  if (end.yaw !== undefined) g.yaw1 = end.yaw;
  if (end.px !== undefined) g.px1 = end.px;
  if (end.pz !== undefined) g.pz1 = end.pz;
}

/** Local offset in the yaw+π frame shared with the skater mesh. */
export function formLocalOffset(yaw: number, dx: number, dz: number): { lx: number; lz: number } {
  const ry = yaw + Math.PI;
  const c = Math.cos(ry);
  const sn = Math.sin(ry);
  return { lx: dx * c - dz * sn, lz: dx * sn + dz * c };
}

export function formWorldOffset(yaw: number, x: number, z: number, lx: number, lz: number): { x: number; z: number } {
  const ry = yaw + Math.PI;
  const c = Math.cos(ry);
  const sn = Math.sin(ry);
  return { x: x + lx * c + lz * sn, z: z - lx * sn + lz * c };
}

export function undoFormEdit(h: FormHist): FormEdit | null {
  closeFormGesture(h);
  const g = h.undo.pop();
  if (!g) return null;
  h.redo.push(g);
  return g;
}

export function redoFormEdit(h: FormHist): FormEdit | null {
  closeFormGesture(h);
  const g = h.redo.pop();
  if (!g) return null;
  h.undo.push(g);
  return g;
}

function lerpNum(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function possessPose(pose: string | null | undefined): boolean {
  return typeof pose === "string" && pose.startsWith("puckPossess");
}

/** Path length of this id from the first adjusted frame through `cursor`. */
function travelSinceStart(frames: readonly FormationFrame[], id: number, cursor: number): number {
  const last = Math.max(0, frames.length - 1);
  const u = Math.max(0, Math.min(last, cursor));
  const i0 = Math.floor(u);
  const t = i0 >= last ? 0 : u - i0;
  const at = (i: number) => frames[i]?.adjusted.players.find((row) => row.id === id);
  let dist = 0;
  let prev = at(0);
  for (let i = 1; i <= i0; i++) {
    const cur = at(i);
    if (prev && cur) dist += Math.hypot(cur.x - prev.x, cur.z - prev.z);
    if (cur) prev = cur;
  }
  if (t > 0 && i0 < last) {
    const cur = at(i0);
    const next = at(i0 + 1);
    if (cur && next) dist += Math.hypot(next.x - cur.x, next.z - cur.z) * t;
  }
  return dist;
}

/** Speed stays on the frame it was recorded. It switches with the pose, and a zero stays off. */
function heldVelocity(a: number | undefined, b: number | undefined, t: number): number | undefined {
  const v = t > 0.5 && b !== undefined ? b : a !== undefined ? a : b;
  return v !== undefined && v !== 0 ? v : undefined;
}

function replayStride(
  frames: readonly FormationFrame[],
  p: FormationPlayer,
  q: FormationPlayer,
  pose: string | null | undefined,
  cursor: number,
  t: number,
): number | undefined {
  if (p.stride !== undefined && q.stride !== undefined) return lerpNum(p.stride, q.stride, t);
  if (p.stride !== undefined) return p.stride;
  if (q.stride !== undefined) return q.stride;
  if (!possessPose(pose)) return undefined;
  return strideFromTravel(travelSinceStart(frames, p.id, cursor));
}

export type ReplaySample = {
  players: FormationPlayer[];
  puck: FormationSide["puck"];
  userId?: number;
  controlledId?: number;
  /** world.time of the frame under the playhead. Older files omit it. */
  simTime?: number;
  /** Drill ghosts from the frame under the playhead. Older files omit them. */
  ghosts?: FormationFrame["ghosts"];
  /** Target board from the frame under the playhead. Older files omit it. */
  targets?: FormationFrame["targets"];
};

/** Linear positions between two adjusted frames. `cursor` is a frame index, and it may sit between frames. */
export function sampleReplay(frames: readonly FormationFrame[], cursor: number): ReplaySample {
  const last = Math.max(0, frames.length - 1);
  const u = Math.max(0, Math.min(last, cursor));
  const i0 = Math.floor(u);
  const i1 = Math.min(last, i0 + 1);
  const t = i1 === i0 ? 0 : u - i0;
  const a = frames[i0]!;
  const b = frames[i1]!;
  const players = a.adjusted.players.map((p) => {
    const dest = b.adjusted.players.find((row) => row.index === p.index);
    const q = dest ?? p;
    const side = p.side ?? q.side;
    const kind = p.kind ?? q.kind;
    const number = p.number ?? q.number;
    const useDestPose = t > 0.5 && dest != null && q.pose !== undefined;
    const pose = useDestPose ? q.pose : p.pose !== undefined ? p.pose : q.pose;
    const crossfade = useDestPose ? q.crossfade : p.crossfade !== undefined ? p.crossfade : q.crossfade;
    const crossfadeAt = useDestPose ? b.simTime : p.crossfade !== undefined ? a.simTime : b.simTime;
    const stride = replayStride(frames, p, q, pose, u, t);
    const vx = heldVelocity(p.vx, q.vx, t);
    const vz = heldVelocity(p.vz, q.vz, t);
    return {
      index: p.index,
      id: p.id,
      x: lerpNum(p.x, q.x, t),
      z: lerpNum(p.z, q.z, t),
      yaw: lerpAngle(p.yaw, q.yaw, t),
      ...(vx !== undefined ? { vx } : {}),
      ...(vz !== undefined ? { vz } : {}),
      ...(side ? { side } : {}),
      ...(kind ? { kind } : {}),
      ...(number !== undefined ? { number } : {}),
      ...(pose !== undefined ? { pose } : {}),
      ...(crossfade !== undefined ? { crossfade } : {}),
      ...(crossfade !== undefined && crossfadeAt !== undefined ? { crossfadeAt } : {}),
      ...(stride !== undefined ? { stride } : {}),
    };
  });
  const ap = a.adjusted.puck;
  const bp = b.adjusted.puck;
  const puckVx = heldVelocity(ap.vx, bp.vx, t);
  const puckVy = heldVelocity(ap.vy, bp.vy, t);
  const puckVz = heldVelocity(ap.vz, bp.vz, t);
  let puckX = lerpNum(ap.x, bp.x, t);
  let puckZ = lerpNum(ap.z, bp.z, t);
  let puckY = lerpNum(ap.y, bp.y, t);
  let puckOwner = ap.owner;
  let puckMesh = ap.mesh;
  const jump = Math.abs(ap.x - bp.x) > 3 || (ap.owner === null) !== (bp.owner === null);
  if (jump) {
    const src = t > 0 ? bp : ap;
    puckX = src.x;
    puckZ = src.z;
    puckY = src.y;
    puckOwner = src.owner;
    puckMesh = src.mesh;
  }
  const ghosts = t > 0.5 ? b.ghosts : a.ghosts;
  const targets = t > 0.5 ? b.targets : a.targets;
  return {
    players,
    puck: {
      x: puckX,
      z: puckZ,
      y: puckY,
      owner: puckOwner,
      ...(puckVx !== undefined ? { vx: puckVx } : {}),
      ...(puckVy !== undefined ? { vy: puckVy } : {}),
      ...(puckVz !== undefined ? { vz: puckVz } : {}),
      ...(puckMesh ? { mesh: { ...puckMesh } } : {}),
    },
    ...(a.userId !== undefined ? { userId: a.userId } : {}),
    ...(a.controlledId !== undefined ? { controlledId: a.controlledId } : {}),
    ...(a.simTime !== undefined ? { simTime: a.simTime } : {}),
    ...(ghosts !== undefined ? { ghosts } : {}),
    ...(targets !== undefined ? { targets } : {}),
  };
}

/**
 * Slot in the sorted roster. controlledId prefers a player id, then an index.
 * userId prefers the recorded skater index, then an id. -1 when neither matches.
 */
export function controlledSkaterIndex(
  frame: { userId?: number; controlledId?: number },
  players: readonly FormationPlayer[],
): number {
  const ordered = players.slice().sort((a, b) => a.index - b.index);
  const slot = (n: number | undefined, mode: "id" | "index"): number => {
    if (n === undefined) return -1;
    return ordered.findIndex((p) => (mode === "id" ? p.id === n : p.index === n));
  };
  if (frame.controlledId !== undefined) {
    const byId = slot(frame.controlledId, "id");
    if (byId >= 0) return byId;
    const byIndex = slot(frame.controlledId, "index");
    if (byIndex >= 0) return byIndex;
  }
  if (frame.userId !== undefined) {
    const byIndex = slot(frame.userId, "index");
    if (byIndex >= 0) return byIndex;
    const byId = slot(frame.userId, "id");
    if (byId >= 0) return byId;
  }
  return -1;
}

function restoreReplayDrill(ghosts: FormationFrame["ghosts"], targets: FormationFrame["targets"]): void {
  world.drillGhosts = (ghosts ?? []).map((g) => ({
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
  if (targets) {
    world.drillGone = targets.drillGone.slice();
    world.drillCards = targets.drillCards.map((c) => ({ ...c })) as DrillCard[];
  }
}

/** Move the mounted roster. A recorded side, kind, or number replaces the mounted one. */
export function applyReplayPose(
  players: readonly FormationPlayer[],
  puck: FormationSide["puck"],
  recordedAt?: number,
  ghosts?: FormationFrame["ghosts"],
  targets?: FormationFrame["targets"],
): void {
  for (const player of players) {
    const skater = world.skaters.find((s) => s.id === player.id);
    if (!skater) continue;
    skater.x = player.x;
    skater.z = player.z;
    skater.yaw = player.yaw;
    if (player.stride !== undefined) skater.stride = player.stride;
    if (player.side) skater.side = player.side;
    if (player.kind) {
      skater.kind = player.kind;
      skater.radius = player.kind === "goalie" ? 0.58 : 0.42;
    }
    if (player.number !== undefined) skater.number = player.number;
  }
  world.puck.x = puck.x;
  world.puck.z = puck.z;
  world.puck.y = puck.y;
  world.puck.vx = 0;
  world.puck.vz = 0;
  world.puck.vy = 0;
  world.puck.owner = puck.owner;
  restoreReplayMesh(puck.mesh ?? null, recordedAt);
  restoreReplayDrill(ghosts, targets);
  setMountedFormationPoses(players);
  prepareCrossfadeRestore();
  for (const player of players) {
    if (player.crossfade === undefined) continue;
    restoreCrossfade(player.id, player.crossfade, player.crossfadeAt ?? recordedAt);
  }
}

export type ResimOptions = {
  /** Side restored and compared. Adjusted when omitted. */
  view?: "original" | "adjusted";
  /** Steps to run. Defaults to frames.length - 1. */
  maxFrames?: number;
  /** Meters. A larger position error is divergence. Defaults to 0.35. */
  positionTol?: number;
  /** When set, speed error uses the same tolerance. Defaults to false. */
  checkVelocity?: boolean;
  /** Replay recorded actions. Defaults to true. */
  replayActions?: boolean;
  onFrame?: (info: ResimFrameInfo) => void;
};

export type ResimFrameInfo = {
  frameIndex: number;
  recorded: FormationFrame;
  maxDelta: number;
  puckDelta: number;
  diverged: boolean;
};

export type ResimResult = {
  framesStepped: number;
  firstDivergence?: { frameIndex: number; maxDelta: number; puckDelta: number };
  maxDeltaSeen: number;
  hadActions: boolean;
  hadSeed: boolean;
  diverged: boolean;
};

function zeroResim(): ResimResult {
  return {
    framesStepped: 0,
    maxDeltaSeen: 0,
    hadActions: false,
    hadSeed: false,
    diverged: false,
  };
}

/** Puck position error, including height. */
function puckPositionDelta(puck: FormationSide["puck"]): number {
  return Math.hypot(world.puck.x - puck.x, world.puck.y - puck.y, world.puck.z - puck.z);
}

function maxPositionDelta(side: FormationSide): number {
  let max = puckPositionDelta(side.puck);
  for (const player of side.players) {
    const skater = world.skaters.find((s) => s.id === player.id);
    const delta = skater
      ? Math.hypot(skater.x - player.x, skater.z - player.z)
      : Number.POSITIVE_INFINITY;
    if (delta > max) max = delta;
  }
  return max;
}

/** Horizontal skater speed, and the puck's full velocity. Omitted components are zero. */
function maxSpeedDelta(side: FormationSide): number {
  let max = Math.hypot(
    world.puck.vx - (side.puck.vx ?? 0),
    world.puck.vy - (side.puck.vy ?? 0),
    world.puck.vz - (side.puck.vz ?? 0),
  );
  for (const player of side.players) {
    const skater = world.skaters.find((s) => s.id === player.id);
    if (!skater) continue;
    const delta = Math.hypot(skater.vx - (player.vx ?? 0), skater.vz - (player.vz ?? 0));
    if (delta > max) max = delta;
  }
  return max;
}

/**
 * Restore the first frame and step the sim, replaying that frame's recorded actions.
 * The first later frame whose error leaves positionTol is the divergence.
 */
export function resimulateClip(
  frames: readonly FormationFrame[],
  options?: ResimOptions,
): ResimResult {
  if (frames.length < 2) return zeroResim();

  const view = options?.view ?? "adjusted";
  const positionTol = options?.positionTol ?? 0.35;
  const checkVelocity = options?.checkVelocity ?? false;
  const replayActions = options?.replayActions ?? true;
  const cap = frames.length - 1;
  const requested = options?.maxFrames;
  const limit =
    requested === undefined || !Number.isFinite(requested)
      ? cap
      : Math.min(cap, Math.max(0, Math.floor(requested)));
  const seed = frames[0].seed;
  const hadSeed = seed !== undefined;
  const hadActions = frames.some((frame) => frame.actions != null);
  let framesStepped = 0;
  let maxDeltaSeen = 0;
  let firstDivergence: ResimResult["firstDivergence"];

  setInjectedKeys([]);
  setInjectedActions(null);
  try {
    if (seed !== undefined) setSimSeed(seed);
    else clearSimSeed();
    resetWorld();
    const first = formationSideOf(frames[0], view);
    applyReplayPose(first.players, first.puck, frames[0].simTime);
    if (frames[0].userId !== undefined) world.userId = frames[0].userId;

    for (let i = 0; i < limit; i++) {
      const previous = frames[i];
      const next = frames[i + 1];
      if (!previous || !next) break;
      if (replayActions && previous.actions) setInjectedActions(previous.actions);
      else setInjectedActions(null);
      stepSim(1 / 60);
      framesStepped += 1;
      const side = formationSideOf(next, view);
      let maxDelta = maxPositionDelta(side);
      if (checkVelocity) maxDelta = Math.max(maxDelta, maxSpeedDelta(side));
      const puckDelta = puckPositionDelta(side.puck);
      if (maxDelta > maxDeltaSeen) maxDeltaSeen = maxDelta;
      const diverged = maxDelta > positionTol;
      if (diverged && !firstDivergence) {
        firstDivergence = { frameIndex: i + 1, maxDelta, puckDelta };
      }
      options?.onFrame?.({
        frameIndex: i + 1,
        recorded: next,
        maxDelta,
        puckDelta,
        diverged,
      });
    }
  } finally {
    setInjectedKeys([]);
    setInjectedActions(null);
    clearSimSeed();
  }

  return {
    framesStepped,
    ...(firstDivergence ? { firstDivergence } : {}),
    maxDeltaSeen,
    hadActions,
    hadSeed,
    diverged: firstDivergence !== undefined,
  };
}
