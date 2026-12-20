/**
 * A launched puck (about 26 m/s, owner cleared) must not drag the goalie off
 * a covered crease. Replay 956 frame 978 and replay 727 frame 740 both aimed
 * wide and the crease target jumped to ±CREASE_R. A hard bank then slid him
 * to the iron. The stay-and-reach baseline rejects both. An 8 m/s loose puck
 * is below the latch and still uses the old intercept.
 */
import assert from "node:assert/strict";
import { after, test } from "node:test";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { createServer } from "vite";

const mem = new Map();
globalThis.localStorage = {
  getItem: (k) => (mem.has(k) ? mem.get(k) : null),
  setItem: (k, v) => mem.set(k, String(v)),
  removeItem: (k) => mem.delete(k),
  clear: () => mem.clear(),
  key: (i) => [...mem.keys()][i] ?? null,
  get length() {
    return mem.size;
  },
};
if (typeof globalThis.navigator?.getGamepads !== "function") {
  Object.defineProperty(globalThis.navigator, "getGamepads", {
    configurable: true,
    value: () => [],
  });
}

const repo = dirname(dirname(fileURLToPath(import.meta.url)));
const server = await createServer({
  configFile: false,
  root: repo,
  logLevel: "error",
  appType: "custom",
  server: { middlewareMode: true, hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true },
});
after(() => server.close());

const sim = await server.ssrLoadModule("/src/game/sim.ts");
const store = await server.ssrLoadModule("/src/game/store.ts");
const input = await server.ssrLoadModule("/src/game/input.ts");
const rink = await server.ssrLoadModule("/src/game/rink.ts");
const poses = await server.ssrLoadModule("/src/game/poseOverrideInfer.ts");

const { resetWorld, stepSim, world, defendDir, faceYaw } = sim;
const { inferNamedPose } = poses;
const { useGame } = store;
const { setInjectedKeys } = input;
const { GOAL_LINE_X, CREASE_R } = rink;

const DT = 1 / 60;

function goalie(side) {
  const s = world.skaters.find((sk) => sk.kind === "goalie" && sk.side === side);
  assert.ok(s, side);
  return s;
}

function endOf(side) {
  return defendDir(side) > 0 ? 1 : -1;
}

function prepare(attack) {
  setInjectedKeys([]);
  const ui = useGame.getState();
  ui.setClockMode("game");
  ui.setOffsides(false);
  ui.setPlaying(true);
  ui.setPaused(false);
  resetWorld();
  world.homeAttack = attack;
  resetWorld({ keepScore: true });
  stepSim(DT);
  setInjectedKeys([]);
  world.faceoff = false;
  world.faceoffA = false;
  world.faceoffPhase = "live";
  world.stoppage = false;
  world.stoppageT = 0;
  world.whistle = null;
  world.coverT = 0;
  world.periodOver = false;
  world.replay = false;
  world.goalieShot = null;
  world.reboundN = 0;
  world.goalieSaveT = -10;
  world.lastShoot = -10;
  world.lastPass = -10;
  world.lastPasser = null;
  world.lastShooter = null;
  ui.setWhistle(null);
  ui.setGoalSide(null);
  ui.setPeriodOver(false);
  ui.setPlaying(true);
  ui.setPaused(false);
}

function parkOthers(g) {
  for (const s of world.skaters) {
    if (s.id === g.id) continue;
    s.stun = 40;
    s.vx = 0;
    s.vz = 0;
    s.dive = 0;
    s.hit = 0;
    s.poke = 0;
    s.x = (s.id % 7) - 3;
    s.z = 14 + (s.id % 3);
  }
  const other = world.skaters.find((s) => s.id !== g.id && s.kind !== "goalie");
  assert.ok(other);
  world.userId = other.id;
}

function place(g, depth, z) {
  const end = endOf(g.side);
  g.x = end * GOAL_LINE_X + end * depth;
  g.z = z;
  g.vx = 0;
  g.vz = 0;
  g.yaw = faceYaw(g.side);
  g.stun = 0;
  g.struck = 0;
  g.tumble = 0;
  g.dive = 0;
  g.poke = 0;
  g.hit = 0;
  g.coverPose = 0;
  g.celebrate = 0;
  g.windup = 0;
  g.follow = 0;
  g.backskate = false;
  g.trackZ = z;
  g.trackVz = 0;
}

/** depth is negative in front of the goal line. speed is toward that net. */
function launch(end, depth, z, speed, vz) {
  world.puck.owner = null;
  world.puck.x = end * GOAL_LINE_X + end * depth;
  world.puck.z = z;
  world.puck.y = 0.05;
  world.puck.vx = end * speed;
  world.puck.vz = vz;
  world.puck.vy = 0;
  world.lastShooter = null;
  world.lastShoot = -10;
  world.lastPass = world.time;
}

for (const attack of [-1, 1]) {
  for (const side of ["home", "away"]) {
    test(`a wide ${side} launch keeps the crease (attack ${attack})`, () => {
      prepare(attack);
      const g = goalie(side);
      const end = endOf(side);
      parkOthers(g);
      place(g, -0.85, 0.41);
      const z0 = g.z;
      for (let i = 0; i < 30; i++) {
        // Stay-plane crossing is near z −6. The release side is +z, so the
        // rejected chase may step at most 0.30 m that way.
        launch(end, -8, 4, 22, -30);
        stepSim(DT);
        assert.ok(g.z > z0 - 0.05, `frame ${i} left the release side (${g.z})`);
        assert.ok(g.z < z0 + 0.45, `frame ${i} stepped past the side bias (${g.z})`);
        assert.ok(Math.abs(g.z) < CREASE_R - 0.4, `frame ${i} chased the crease edge (${g.z})`);
      }
      assert.ok(g.z > z0 + 0.12, `did not take the release-side step (${g.z})`);
    });
  }
}

test("a bank drops the baseline and a reachable intercept may move", () => {
  prepare(-1);
  const g = goalie("away");
  const end = endOf(g.side);
  parkOthers(g);
  place(g, -0.85, 0);
  for (let i = 0; i < 12; i++) {
    launch(end, -8, 4, 22, -30);
    stepSim(DT);
  }
  assert.ok(g.z > 0.08 && g.z < 0.4, `wide flight left the side step (${g.z})`);
  for (let i = 0; i < 36; i++) {
    launch(end, -8, 0.5, 22, 0);
    stepSim(DT);
  }
  assert.ok(g.z > 0.15, `new intercept did not draw z (${g.z})`);
  assert.ok(g.z < 1, `z chased the crease edge (${g.z})`);
});

test("a cut toward the post does not leave the stay-plane intercept", () => {
  prepare(-1);
  const g = goalie("away");
  const end = endOf(g.side);
  parkOthers(g);
  place(g, -0.85, 0.41);
  // 6 m in front of the goalie. The ray meets his x near z 0 and the mouth near the post.
  const speed = 26;
  const puckDepth = 0.85 + 6;
  const tStay = 6 / speed;
  const tLine = puckDepth / speed;
  const vz = (0.9 - 0) / (tLine - tStay);
  const pz = 0 - vz * tStay;
  for (let i = 0; i < 24; i++) {
    launch(end, -puckDepth, pz, speed, vz);
    stepSim(DT);
    assert.ok(g.z < 0.5, `frame ${i} chased the post (${g.z})`);
    assert.ok(g.z > 0.41 - 0.5, `frame ${i} passed the bias (${g.z})`);
  }
  assert.ok(g.z < 0.32, `stayed on center (${g.z})`);
});

test("a negative-side one-timer steps toward the release and delays the glove", () => {
  prepare(-1);
  const g = goalie("away");
  const end = endOf(g.side);
  parkOthers(g);
  place(g, -0.85, -0.09);
  const foe = world.skaters.find((s) => s.side !== g.side && s.kind !== "goalie");
  assert.ok(foe);
  for (let i = 0; i < 6; i++) {
    launch(end, -12, -2, 8, 0);
    stepSim(DT);
  }
  const z0 = g.z;
  // Frame 1705 shape: release z −10.9, strong +vz, mouth cross near +0.5.
  for (let i = 0; i < 8; i++) {
    world.puck.owner = null;
    world.puck.x = end * GOAL_LINE_X + end * -6.05;
    world.puck.z = -10.91;
    world.puck.y = 0.14;
    world.puck.vx = end * 15.9;
    world.puck.vz = 30;
    world.puck.vy = 5;
    world.lastShooter = foe.id;
    world.lastShoot = world.time;
    world.lastPass = -10;
    stepSim(DT);
    const after = inferNamedPose(g, g.id);
    if (i < 5) {
      assert.equal(after, "goaliePerimeter", `frame ${i} left the previous stance (${after})`);
      assert.notEqual(after, "goalieUprightBlocker");
    }
    assert.ok(g.z < z0 + 0.05, `frame ${i} slid toward the mouth (${g.z})`);
    assert.ok(g.z > z0 - 0.5, `frame ${i} passed the side bias (${g.z})`);
  }
  assert.ok(g.z < z0 - 0.12, `did not step toward the release (${g.z})`);
  assert.equal(inferNamedPose(g, g.id), "goalieUprightGlove");
});

test("an 8 m/s loose puck still drives the crease intercept", () => {
  prepare(1);
  const g = goalie("away");
  const end = endOf(g.side);
  parkOthers(g);
  place(g, -0.85, 0);
  for (let i = 0; i < 40; i++) {
    launch(end, -4, 0, 8, 1.2);
    stepSim(DT);
  }
  assert.ok(g.z > 0.35, `slow puck did not slide (${g.z})`);
});
