/**
 * Loose puck still in front of the net: a goalie must not be written past
 * the goal line. Already past that pad, vx pulls toward center ice.
 * A puck a meter or more behind the line is behind-net play and is left alone.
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
const { GOAL_LINE_X } = rink;

const DT = 1 / 60;
const PAD = 0.2;
const PUCK_BEHIND = 1;

function goalie(side) {
  const s = world.skaters.find((sk) => sk.kind === "goalie" && sk.side === side);
  assert.ok(s, side);
  return s;
}

function endOf(side) {
  return defendDir(side) > 0 ? 1 : -1;
}

function depthOf(g) {
  const end = endOf(g.side);
  return (g.x - end * GOAL_LINE_X) * end;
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
}

function loose(depth, z, end) {
  world.puck.owner = null;
  world.puck.x = end * GOAL_LINE_X + end * depth;
  world.puck.z = z;
  world.puck.y = 0.05;
  world.puck.vx = 0;
  world.puck.vz = 0;
  world.puck.vy = 0;
}

function steerBehind(end) {
  // Enter keeps the user on the home goalie. Without it, Start releases that spot.
  setInjectedKeys([end > 0 ? "KeyW" : "KeyS", "Enter"]);
}

for (const attack of [-1, 1]) {
  for (const side of ["home", "away"]) {
    test(`pulls a ${side} goalie back inside the goal line (attack ${attack})`, () => {
      prepare(attack);
      const g = goalie(side);
      const end = endOf(side);
      world.userId = g.id;
      parkOthers(g);
      place(g, PAD + 0.7, 4);
      loose(-4, 0, end);
      const start = depthOf(g);
      assert.ok(start > PAD, `start depth ${start}`);
      let sawPull = false;
      for (let i = 0; i < 50; i++) {
        const before = depthOf(g);
        stepSim(DT);
        const depth = depthOf(g);
        if (before > PAD + 1e-4) {
          assert.ok(g.vx * end <= -2 + 1e-4, `frame ${i} vx ${g.vx} end ${end} depth ${depth}`);
          assert.ok(depth < before - 0.01, `frame ${i} depth ${depth} did not come back from ${before}`);
          sawPull = true;
        }
        assert.ok(depth <= start + 1e-3, `frame ${i} drifted further behind (${depth})`);
      }
      assert.ok(sawPull, "never started past the pad");
      assert.ok(depthOf(g) <= PAD + 1e-3, `still past the pad at ${depthOf(g)}`);
    });

    test(`stick cannot carry a ${side} goalie behind a loose puck in front (attack ${attack})`, () => {
      prepare(attack);
      const g = goalie(side);
      const end = endOf(side);
      world.userId = g.id;
      parkOthers(g);
      place(g, -0.15, 4);
      loose(-2, 0, end);
      steerBehind(end);
      let maxDepth = depthOf(g);
      for (let i = 0; i < 45; i++) {
        stepSim(DT);
        const depth = depthOf(g);
        if (depth > maxDepth) maxDepth = depth;
        assert.equal(world.puck.owner, null, `puck claimed on frame ${i}`);
      }
      assert.ok(maxDepth <= PAD + 1e-3, `${side} depth ${maxDepth} passed the pad`);
      assert.ok(maxDepth > 0.05, `${side} never reached the pad (max ${maxDepth})`);
    });

    test(`a ${side} goalie may go behind once the puck has crossed (attack ${attack})`, () => {
      prepare(attack);
      const g = goalie(side);
      const end = endOf(side);
      world.userId = g.id;
      parkOthers(g);
      place(g, 0.05, 4);
      loose(PUCK_BEHIND + 0.5, 4, end);
      steerBehind(end);
      let maxDepth = depthOf(g);
      for (let i = 0; i < 40; i++) {
        stepSim(DT);
        const depth = depthOf(g);
        if (depth > maxDepth) maxDepth = depth;
      }
      assert.ok(maxDepth > PAD + 0.15, `${side} stayed in front at ${maxDepth}`);
    });
  }
}

test("crease tracking stays in front of the pad", () => {
  prepare(-1);
  const g = goalie("home");
  const end = endOf("home");
  world.userId = g.id;
  parkOthers(g);
  place(g, -0.85, 0);
  loose(-12, 0, end);
  setInjectedKeys([]);
  for (let i = 0; i < 60; i++) stepSim(DT);
  const depth = depthOf(g);
  assert.ok(depth < 0, `crease goalie went behind the line (${depth})`);
  assert.ok(depth > -1.4, `crease goalie was pulled up ice (${depth})`);
  assert.ok(Math.abs(g.z) < 0.35, `crease goalie slid off center (${g.z})`);
});

function flight(end, depth, vz, speed) {
  world.puck.owner = null;
  world.puck.x = end * GOAL_LINE_X + end * depth;
  world.puck.z = 0;
  world.puck.y = 0.08;
  world.puck.vx = end * speed;
  world.puck.vz = vz;
  world.puck.vy = 0;
  world.lastShooter = null;
  world.lastShoot = -10;
  world.lastPass = -10;
}

for (const attack of [-1, 1]) {
  for (const side of ["home", "away"]) {
    test(`drives a ${side} goalie to the crease intercept (attack ${attack})`, () => {
      prepare(attack);
      const g = goalie(side);
      const end = endOf(side);
      parkOthers(g);
      place(g, -0.85, 0);
      g.dive = 1.2;
      // 4 m in front, 8 m/s at the net: t = 0.5. vz 1.2 lands at z = 0.6, inside the crease.
      for (let i = 0; i < 40; i++) {
        flight(end, -4, 1.2, 8);
        stepSim(DT);
        assert.ok(depthOf(g) <= PAD + 1e-3, `frame ${i} depth ${depthOf(g)}`);
      }
      flight(end, -4, 1.2, 8);
      assert.ok(g.z > 0.35, `did not slide to the intercept z (${g.z})`);
      assert.ok(depthOf(g) > -0.75, `stayed deep in the crease (${depthOf(g)})`);
      assert.equal(g.dive, 0);
      assert.ok(g.poke < 0.2, `poke ${g.poke}`);
      assert.equal(inferNamedPose(g, g.id), "goalieButterfly");
    });

    test(`a ${side} goalie does not chase a late or owned puck (attack ${attack})`, () => {
      prepare(attack);
      const g = goalie(side);
      const end = endOf(side);
      parkOthers(g);
      place(g, -0.85, 0);
      const foe = world.skaters.find((s) => s.side !== side && s.kind !== "goalie");
      assert.ok(foe);
      for (let i = 0; i < 20; i++) {
        flight(end, -16, 4, 8);
        stepSim(DT);
      }
      assert.ok(Math.abs(g.z) < 1.2, `late puck pulled z to ${g.z}`);

      place(g, -0.85, 0);
      for (let i = 0; i < 20; i++) {
        flight(end, -4, 1.2, 8);
        world.puck.owner = foe.id;
        stepSim(DT);
      }
      assert.ok(Math.abs(g.z) < 0.55, `owned puck pulled z to ${g.z}`);
    });
  }
}
