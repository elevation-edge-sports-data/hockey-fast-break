/**
 * Goalie save yaw follows the threat and the active hand.
 * A wide iron shot must open the blocker or the glove instead of squaring
 * back to faceYaw. Butterfly stays inside the tighter cap.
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

const { resetWorld, stepSim, world, defendDir, attackDir, faceYaw, ironDefensePose } = sim;
const { inferNamedPose } = poses;
const { useGame } = store;
const { setInjectedKeys } = input;
const { GOAL_LINE_X, GOAL_W } = rink;

const DT = 1 / 60;

function wrap(d) {
  let a = d;
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
}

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
    s.windup = 0;
    s.x = (s.id % 7) - 3;
    s.z = 14 + (s.id % 3);
  }
}

function placeGoalie(g) {
  const end = endOf(g.side);
  g.x = end * GOAL_LINE_X + end * -0.85;
  g.z = 0;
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
  g.lPad = 0;
  g.rPad = 0;
}

function foe(g) {
  const s = world.skaters.find((sk) => sk.side !== g.side && sk.kind !== "goalie");
  assert.ok(s);
  return s;
}

/**
 * Wide puck already on the hand's side, aimed at that post.
 * Blocker is +Z when this goalie attacks +X, and the opposite end mirrors it.
 * Opening the blocker is a negative delta from faceYaw. Opening the glove is positive.
 */
function launchWide(g, hand) {
  const end = endOf(g.side);
  const mouth = end * GOAL_LINE_X;
  const blockerDir = attackDir(g.side) > 0 ? 1 : -1;
  const postZ = (hand === "blocker" ? 1 : -1) * blockerDir * (GOAL_W / 2);
  const wide = Math.sign(postZ) * 4.4;
  const x = mouth - end * 4.6;
  world.puck.owner = null;
  world.puck.x = x;
  world.puck.z = wide;
  world.puck.y = 0.95;
  const dx = mouth - x;
  const dz = postZ - wide;
  const dist = Math.hypot(dx, dz) || 1;
  const speed = 16;
  world.puck.vx = (dx / dist) * speed;
  world.puck.vz = (dz / dist) * speed;
  world.puck.vy = 1.5;
  world.lastPass = -10;
  world.lastShoot = world.time;
  world.lastShooter = foe(g).id;
  world.whistle = null;
  world.stoppage = false;
  world.goalieShot = null;
}

function openOf(g) {
  return wrap(g.yaw - faceYaw(g.side));
}

for (const attack of [1, -1]) {
  for (const side of ["home", "away"]) {
    for (const hand of ["blocker", "glove"]) {
      test(`a ${side} ${hand} iron save opens that hand (attack ${attack})`, () => {
        prepare(attack);
        const g = goalie(side);
        parkOthers(g);
        placeGoalie(g);
        launchWide(g, hand);
        for (let i = 0; i < 10; i++) stepSim(DT);
        const open = openOf(g);
        const pose = inferNamedPose(g, g.id);
        const iron = ironDefensePose(g);
        const want = hand === "blocker" ? "Blocker" : "Glove";
        assert.ok(
          pose.includes(want),
          `${side} ${hand} attack ${attack} pose ${pose} iron ${iron} open ${open.toFixed(3)}`,
        );
        if (hand === "blocker") {
          assert.ok(open < -0.45, `blocker open ${open.toFixed(3)} pose ${pose}`);
        } else {
          assert.ok(open > 0.45, `glove open ${open.toFixed(3)} pose ${pose}`);
        }
      });

      test(`a ${side} ${hand} save that is already open does not square (attack ${attack})`, () => {
        prepare(attack);
        const g = goalie(side);
        parkOthers(g);
        placeGoalie(g);
        const seeded = hand === "blocker" ? -0.8 : 0.8;
        g.yaw = faceYaw(g.side) + seeded;
        launchWide(g, hand);
        for (let i = 0; i < 8; i++) stepSim(DT);
        const open = openOf(g);
        if (hand === "blocker") {
          assert.ok(open < -0.55, `squared back to ${open.toFixed(3)}`);
        } else {
          assert.ok(open > 0.55, `squared back to ${open.toFixed(3)}`);
        }
      });
    }

    test(`a ${side} butterfly stays nearer square than an upright hand (attack ${attack})`, () => {
      prepare(attack);
      const g = goalie(side);
      parkOthers(g);
      placeGoalie(g);
      const end = endOf(g.side);
      const mouth = end * GOAL_LINE_X;
      world.puck.owner = null;
      world.puck.x = mouth - end * 3.2;
      world.puck.z = 2.4;
      world.puck.y = 0.08;
      world.puck.vx = 0;
      world.puck.vz = 0;
      world.puck.vy = 0;
      world.lastShoot = -10;
      world.lastShooter = null;
      for (let i = 0; i < 12; i++) stepSim(DT);
      const pose = inferNamedPose(g, g.id);
      const open = openOf(g);
      assert.equal(pose, "goalieButterfly", `${side} attack ${attack} pose ${pose}`);
      assert.ok(Math.abs(open) < 0.55, `butterfly opened ${open.toFixed(3)}`);
      // Puck is at +Z. That is the blocker side only while this goalie attacks +X.
      if (attackDir(g.side) > 0) {
        assert.ok(open < -0.25, `butterfly did not face +Z (${open.toFixed(3)})`);
      } else {
        assert.ok(open > 0.25, `butterfly did not face +Z (${open.toFixed(3)})`);
      }
    });
  }
}
