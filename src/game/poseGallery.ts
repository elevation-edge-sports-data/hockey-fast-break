import { BLUE_LINE_W, BLUE_X, GOAL_LINE_X } from "./rink";
import { attackDir, defendDir, holdBurstPose, resetWorld, world, type Skater } from "./sim";
import { useGame, type ControlProfile, type ShotKind } from "./store";

/** Every still. The public gallery and public editor use this list. */
export const PUBLIC_POSES = [
  "default",
  "ready",
  "backSkate",
  "strideLeft",
  "strideRight",
  "faceoff",
  "coast",
  "puckPossess1",
  "puckPossess2",
  "autoDeke1",
  "autoDeke2",
  "forehandDeke",
  "backhandDeke",
  "speedPuckLeft",
  "speedPuckRight",
  "wrist",
  "wristFollow",
  "backhandShot",
  "backhandFollow",
  "slap",
  "slapFollow",
  "snap",
  "snapFollow",
  "shoulderCheck1",
  "shoulderCheck2",
  "absorb",
  "poke",
  "dive",
  "divePoke",
  "knockout",
  "recover",
  "celebrate",
  "debug",
  "celebrate1",
  "celebrate2",
  "rage1",
  "rage2",
  "rage3",
  "rage4",
  "fight",
  "bench",
  "benchCelebrate",
  "goalieUpright",
  "goalieUprightGlove",
  "goalieUprightBlocker",
  "goalieRage1",
  "goalieRage2",
  "goalieRage3",
  "goalieRage4",
  "goalieButterfly",
  "goaliePokeCheck",
  "goalieMid",
  "goaliePerimeter",
  "goalieCheer",
  "goalieDebug",
  "goalieBench",
  "goalieBenchCelebrate",
  "goaliePlayPuck1",
  "goaliePlayPuck2",
  "goalieCover",
  "goalieGloveSave",
  "goalieBlockerSave",
  "goalieProtectLeft",
  "goalieProtectRight",
  "goalieDivingGloveSave",
  "goalieDivingStickSave",
  "goalieGetUp",
] as const;

export type PublicPoseId = (typeof PUBLIC_POSES)[number];

const PUCK_Y = 0.042;

type HeldUi = { playing: boolean; paused: boolean; camAdjust: boolean };

let heldUi: HeldUi | null = null;
let heldProfile: ControlProfile | null = null;

function quiet(s: Skater): void {
  s.vx = 0;
  s.vz = 0;
  s.lean = 0;
  s.bank = 0;
  s.burst = 0;
  s.deke = 0;
  s.hit = 0;
  s.stun = 0;
  s.poke = 0;
  s.struck = 0;
  s.tumble = 0;
  s.windup = 0;
  s.follow = 0;
  s.celebrate = 0;
  s.smash = 0;
  s.smashKind = 0;
  s.smashHit = 0;
  s.coverPose = 0;
  s.lPad = 0.18;
  s.rPad = 0.18;
  s.dive = 0;
  s.gloveFlash = 0;
  s.backskate = false;
  s.stickPull = 0;
  s.stride = 0;
}

function parkOff(s: Skater, slot: number): void {
  quiet(s);
  s.x = 80;
  s.z = (slot - 4) * 4;
  s.yaw = 0;
}

function clearPlay(): void {
  world.faceoff = false;
  world.faceoffPhase = "live";
  world.faceoffT = 0;
  world.stoppage = false;
  world.whistle = null;
  world.goalieShot = null;
  world.windupCancel = false;
  world.lastShotSlap = false;
  world.lastShotBackhand = false;
  world.lastShooter = null;
  world.lastShoot = -10;
  world.replay = false;
  world.lineBrawl = null;
  world.benchDump = null;
  world.time = 0;
  const puck = world.puck;
  puck.owner = null;
  puck.x = 40;
  puck.z = 40;
  puck.y = 2;
  puck.vx = 0;
  puck.vz = 0;
  puck.vy = 0;
}

function holdPaused(): void {
  const ui = useGame.getState();
  if (!heldUi) heldUi = { playing: ui.playing, paused: ui.paused, camAdjust: ui.camAdjust };
  ui.setPlaying(true);
  ui.setPaused(true);
}

function useStickProfile(on: boolean): void {
  const current = useGame.getState().controlProfile;
  if (on) {
    if (heldProfile === null) heldProfile = current;
    if (current !== "stick") useGame.setState({ controlProfile: "stick" });
    return;
  }
  if (heldProfile !== null) {
    useGame.setState({ controlProfile: heldProfile });
    heldProfile = null;
  }
}

function homeSkater(): Skater {
  const user = world.skaters.find((s) => s.id === world.userId && s.kind !== "goalie");
  if (user) return user;
  const home = world.skaters.find((s) => s.side === "home" && s.kind !== "goalie");
  const any = home ?? world.skaters.find((s) => s.kind !== "goalie");
  if (!any) throw new Error("pose gallery: no skater");
  world.userId = any.id;
  return any;
}

function goalieSkater(): Skater {
  const found =
    world.skaters.find((s) => s.kind === "goalie" && s.side === "home") ??
    world.skaters.find((s) => s.kind === "goalie");
  if (found) return found;
  const id = world.skaters.length;
  const g: Skater = {
    id,
    side: "home",
    kind: "goalie",
    number: 41,
    x: 0,
    z: 0,
    vx: 0,
    vz: 0,
    yaw: 0,
    stride: 0,
    lean: 0,
    bank: 0,
    radius: 0.58,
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
    comX: 0,
    comZ: 0,
  };
  world.skaters.push(g);
  return g;
}

function place(s: Skater): void {
  s.x = 0;
  s.z = 0;
  s.yaw = 0;
  s.vx = 0;
  s.vz = 0;
  s.backskate = false;
}

export function ownPuck(index: number, x: number, z: number): void {
  world.puck.owner = index;
  world.puck.x = x;
  world.puck.z = z;
  world.puck.y = PUCK_Y;
  world.puck.vx = 0;
  world.puck.vz = 0;
  world.puck.vy = 0;
}

export function loosePuck(x: number, z: number, y = PUCK_Y): void {
  world.puck.owner = null;
  world.puck.x = x;
  world.puck.z = z;
  world.puck.y = y;
  world.puck.vx = 0;
  world.puck.vz = 0;
  world.puck.vy = 0;
}

/** Shared reset used by the public stills and, when present, the private gallery. */
export function prepareGalleryPose(goalie: boolean, stick: boolean): { s: Skater; index: number } {
  resetWorld({ keepScore: true, keepReplay: true });
  holdPaused();
  useStickProfile(stick);
  for (let i = 0; i < world.skaters.length; i++) parkOff(world.skaters[i]!, i);
  clearPlay();

  const s = goalie ? goalieSkater() : homeSkater();
  const index = world.skaters.indexOf(s);
  if (index < 0) throw new Error("pose gallery: missing skater");
  quiet(s);
  place(s);
  s.side = "home";
  if (!goalie) world.userId = s.id;
  world.poseHold = true;
  world.namedPose = null;
  world.namedPoseIndex = null;
  return { s, index };
}

/** The still PlayerMesh should stamp from poseOverrides.json. */
export function holdNamedPose(index: number, pose: string): void {
  world.poseHold = true;
  world.namedPose = pose;
  world.namedPoseIndex = index;
}

export function releasePoseGallery(): void {
  useStickProfile(false);
  const held = heldUi;
  heldUi = null;
  resetWorld({ keepScore: true, keepReplay: true });
  if (held) useGame.setState({ playing: held.playing, paused: held.paused, camAdjust: held.camAdjust });
}

/**
 * Held inside that shot's follow window.
 * Snap's window is 0.25s, so its timer sits earlier than the 0.35s wrist hold.
 */
export function holdShotFollow(s: Skater, kind: ShotKind = "wrist"): void {
  s.windup = 0;
  s.follow = kind === "snap" ? 0.12 : 0.35;
  world.lastShotSlap = kind === "slap";
  world.lastShotBackhand = kind === "backhand";
  world.lastShotKind = kind;
  world.lastShooter = s.id;
  world.lastShoot = world.time;
  world.puck.owner = null;
}

function publicGoalie(pose: PublicPoseId): boolean {
  return (
    pose === "goalieUpright" ||
    pose === "goalieUprightGlove" ||
    pose === "goalieUprightBlocker" ||
    pose === "goalieRage1" ||
    pose === "goalieRage2" ||
    pose === "goalieRage3" ||
    pose === "goalieRage4" ||
    pose === "goalieButterfly" ||
    pose === "goaliePokeCheck" ||
    pose === "goalieGloveSave" ||
    pose === "goalieBlockerSave" ||
    pose === "goalieProtectLeft" ||
    pose === "goalieProtectRight" ||
    pose === "goalieDivingGloveSave" ||
    pose === "goalieDivingStickSave" ||
    pose === "goalieGetUp" ||
    pose === "goalieMid" ||
    pose === "goaliePerimeter" ||
    pose === "goalieCheer" ||
    pose === "goalieDebug" ||
    pose === "goalieBench" ||
    pose === "goalieBenchCelebrate" ||
    pose === "goaliePlayPuck1" ||
    pose === "goaliePlayPuck2" ||
    pose === "goalieCover"
  );
}

export function applyPose(pose: PublicPoseId): number {
  const { s, index } = prepareGalleryPose(publicGoalie(pose), pose === "forehandDeke" || pose === "backhandDeke");
  switch (pose) {
    case "default":
      break;
    case "ready":
    case "backSkate":
      break;
    case "strideLeft":
    case "strideRight":
      // READY_SKATE is 2.6. At that speed the ready-stand weight is 0.
      s.vx = 2.6;
      s.stride = Math.PI / 2;
      break;
    case "faceoff":
      world.faceoff = true;
      world.faceoffPhase = "hold";
      world.faceX = 0;
      world.faceZ = 0;
      break;
    case "coast":
      // Not a dot taker, so poseFaceoffDraw stays off and posePuckDrop runs.
      world.faceoff = true;
      world.faceoffPhase = "hold";
      world.faceX = 0;
      world.faceZ = -1.5;
      world.homeDot = -1;
      world.awayDot = -1;
      break;
    case "puckPossess1":
    case "puckPossess2":
      ownPuck(index, 0, -1.1);
      break;
    case "autoDeke1":
    case "autoDeke2":
      // Held deke sits at dekePull 1, the backhand, not the neutral middle.
      s.deke = 0.525;
      ownPuck(index, 0.4, -0.7);
      break;
    case "forehandDeke":
      s.stickPull = -1;
      ownPuck(index, -0.7, -0.85);
      break;
    case "backhandDeke":
      s.stickPull = 1;
      ownPuck(index, 0.7, -0.85);
      break;
    case "speedPuckLeft":
    case "speedPuckRight":
      s.burst = 1;
      s.stride = pose === "speedPuckRight" ? -Math.PI / 2 : Math.PI / 2;
      ownPuck(index, 0, -1.1);
      holdBurstPose(s.id);
      break;
    case "wrist":
      s.windup = 0.28;
      ownPuck(index, 0, -1.05);
      break;
    case "backhandShot":
      s.windup = 0.28;
      world.lastShotBackhand = true;
      ownPuck(index, 0, -1.05);
      break;
    case "slap":
      s.windup = 1;
      s.follow = 0;
      ownPuck(index, 0, -1.05);
      break;
    case "wristFollow":
      holdShotFollow(s, "wrist");
      break;
    case "slapFollow":
      holdShotFollow(s, "slap");
      break;
    case "backhandFollow":
      holdShotFollow(s, "backhand");
      break;
    case "snap":
      break;
    case "snapFollow":
      holdShotFollow(s, "snap");
      break;
    case "poke":
      s.poke = 1;
      // Yaw 0 faces world −Z, so a positive z sits behind the skater.
      loosePuck(0, -1.4);
      break;
    case "shoulderCheck1":
    case "shoulderCheck2":
      s.hit = 1;
      break;
    case "absorb":
      // Full absorb. tumble stays 0 so this is the receiver, not the fall.
      s.struck = 1;
      break;
    case "dive":
    case "divePoke":
      s.dive = 0.95;
      if (pose === "divePoke") s.stride = -Math.PI / 2;
      break;
    case "knockout":
      s.tumble = 1;
      s.struck = 0.55;
      break;
    case "recover":
      // tumbleU is past TUMBLE_UP. Owning the puck blends the knees toward the carry stride.
      s.tumble = 1;
      s.struck = 0.2;
      ownPuck(index, 0, -1.1);
      break;
    case "celebrate":
    case "debug":
    case "celebrate1":
    case "celebrate2":
      s.celebrate = 2;
      world.time = 0.7;
      break;
    case "rage1":
    case "rage2":
    case "rage3":
    case "rage4":
      break;
    case "bench":
    case "benchCelebrate":
      break;
    case "goalieUpright":
    case "goalieUprightGlove":
    case "goalieUprightBlocker":
    case "goalieRage1":
    case "goalieRage2":
    case "goalieRage3":
    case "goalieRage4": {
      const end = defendDir(s.side) > 0 ? 1 : -1;
      const edge = BLUE_X + BLUE_LINE_W * 0.5;
      loosePuck(-end * (edge + 6), 0);
      break;
    }
    case "goalieButterfly":
    case "goaliePokeCheck":
    case "goalieGloveSave":
    case "goalieBlockerSave":
    case "goalieProtectLeft":
    case "goalieProtectRight":
    case "goalieDivingGloveSave":
    case "goalieDivingStickSave": {
      // 2.4 m off the goal line is inside the 4.9 m high-danger slot, the compact butterfly.
      const mouth = defendDir(s.side) * GOAL_LINE_X;
      loosePuck(mouth + attackDir(s.side) * 2.4, 0);
      break;
    }
    case "goaliePerimeter":
      loosePuck(0, 3);
      break;
    case "goalieMid": {
      // Eight meters off the goal line is past the 4.9 m high-danger slot and still in his end.
      const mouth = defendDir(s.side) * GOAL_LINE_X;
      loosePuck(mouth + attackDir(s.side) * 8, 0);
      break;
    }
    case "goalieCheer":
    case "goalieDebug":
      s.celebrate = 2;
      world.time = 0.7;
      break;
    case "goalieBench":
    case "goalieBenchCelebrate":
      break;
    case "goaliePlayPuck1":
    case "goaliePlayPuck2":
      ownPuck(s.id, 0.2, -0.95);
      break;
    case "goalieCover":
      s.coverPose = 1;
      loosePuck(0, -0.55);
      break;
    case "goalieGetUp":
      // p = (1.68 - struck) / 1.52 = 0.42, the GOALIE_ONE skate frame.
      s.tumble = 1;
      s.struck = 1.68 - 0.42 * 1.52;
      break;
    case "fight": {
      const foe = world.skaters.find((o) => o.id !== s.id);
      world.lineBrawl = {
        t: 0,
        focus: s.id,
        last: 0,
        lastAt: -10,
        pairs: [
          {
            home: s.id,
            away: foe?.id ?? -1,
            ko: false,
            celeb: 0,
            hx: 0,
            hz: 0,
            ax: 0,
            az: 0,
            homeSwing: 0.5,
            awaySwing: 0,
            homeKind: 0,
            awayKind: 0,
          },
        ],
      };
      break;
    }
    default: {
      const never: never = pose;
      return never;
    }
  }
  holdNamedPose(index, pose);
  return index;
}
