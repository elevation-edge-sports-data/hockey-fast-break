/**
 * A goalie touch can still go in.
 * Clean shots into the body are almost always saves.
 * The same shot with a screen scores off the goalie sometimes.
 * The same shot after a teammate tip scores off the goalie more often than a clean one.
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

const { attackDir, faceYaw, resetWorld, stepSim, world } = sim;
const { useGame } = store;
const { setInjectedKeys, setInjectedAim } = input;
const { GOAL_LINE_X } = rink;

const DT = 1 / 60;
const N = 160;

function step(n = 1) {
  for (let i = 0; i < n; i++) stepSim(DT);
}

function boot() {
  setInjectedKeys([]);
  setInjectedAim(0, 0);
  const ui = useGame.getState();
  if (ui.clockMode === "scrimmage" || ui.clockMode === "practice") ui.setClockMode("roller");
  ui.setClockMode("game");
  ui.setPlaying(true);
  ui.setPaused(false);
  ui.setOffsides(false);
  ui.setControlProfile("classic");
  resetWorld();
  world.homeAttack = 1;
  resetWorld({ keepScore: true });
  world.faceoff = false;
  world.faceoffPhase = "live";
  world.stoppage = false;
  world.whistle = null;
  world.periodOver = false;
  world.periodEndT = 0;
  world.shootout = null;
  useGame.getState().setWhistle(null);
  useGame.getState().setPeriodOver(false);
}

function hold(s, x, z) {
  s.x = x;
  s.z = z;
  s.vx = 0;
  s.vz = 0;
  s.stun = 40;
  s.struck = 0;
  s.dive = 0;
  s.tumble = 0;
  s.celebrate = 0;
  s.poke = 0;
  s.coverPose = 0;
  s.gloveFlash = 0;
  s.windup = 0;
  s.follow = 0;
}

function freshShot(shooter) {
  world.time += 1.2;
  world.lastShooter = shooter.id;
  world.lastShoot = world.time;
  world.lastPass = -10;
  world.lastPasser = null;
  world.lastShotOneTimer = false;
  world.lastShotSlap = false;
  world.lastShotRedirect = false;
  world.lastShotCorner = false;
  world.lastShotCornerSide = 0;
  world.reboundN = 0;
  world.reboundSoft = false;
  world.passChain = 0;
  world.goalieSaveT = -10;
  world.goalieShot = null;
  world.whistle = null;
  world.stoppage = false;
  world.stoppageT = 0;
  world.periodOver = false;
  world.periodEndT = 0;
  world.periodClock = 900;
  world.replay = false;
  world.faceoff = false;
  world.faceoffPhase = "live";
  world.goalBank = null;
  world.goalTicker = 0;
  world.goalSide = null;
  world.shootout = null;
  world.puck.owner = null;
  const ui = useGame.getState();
  ui.setWhistle(null);
  ui.setPeriodOver(false);
  ui.setPlaying(true);
  ui.setPaused(false);
  ui.setGoalSide(null);
}

function placePuck(g, end) {
  world.puck.owner = null;
  world.puck.x = g.x - end * 1.15;
  world.puck.z = g.z;
  world.puck.y = 0.58;
  world.puck.vx = end * 16;
  world.puck.vz = 0;
  world.puck.vy = 0;
}

/** Goal off a goalie touch, or a touch that stayed out. */
function finishShot(end) {
  const mouth = end * GOAL_LINE_X;
  const t0 = world.lastShoot;
  let touched = false;
  for (let i = 0; i < 70; i++) {
    step(1);
    if (world.goalieSaveT >= t0 - 1e-4) touched = true;
    if (world.whistle === "goal") return { touched, goal: touched };
    if (!touched) continue;
    const ahead = (mouth - world.puck.x) * end;
    const goingOut = world.puck.vx * end < -0.4 && ahead > 0.25;
    if (world.puck.owner !== null || goingOut) return { touched, goal: false };
  }
  return { touched, goal: world.whistle === "goal" && touched };
}

test("a goalie touch can still go in, more so on a screen and after a tip", () => {
  boot();
  const end = attackDir("home");
  const keeper = world.skaters.find((s) => s.kind === "goalie" && s.side === "away");
  const mates = world.skaters.filter((s) => s.side === "home" && s.kind !== "goalie");
  assert.ok(keeper);
  assert.ok(mates.length >= 2);
  const shooter = mates[0];
  const other = mates[1];
  world.userId = shooter.id;
  const mouth = end * GOAL_LINE_X;

  function setup(kind) {
    freshShot(shooter);
    hold(shooter, end * (GOAL_LINE_X - 16), 0);
    hold(keeper, end * (GOAL_LINE_X - 0.85), 0);
    keeper.yaw = faceYaw("away");
    for (const s of world.skaters) {
      if (s.id === shooter.id || s.id === keeper.id) continue;
      hold(s, 0, 8 + (s.id % 4) * 0.4);
    }
    if (kind === "screen") {
      hold(other, shooter.x + (mouth - shooter.x) * 0.45, 0);
    }
    if (kind === "tip") {
      hold(other, end * (GOAL_LINE_X - 6), 0);
      world.puck.owner = null;
      world.puck.x = other.x;
      world.puck.z = 0;
      world.puck.y = 0.7;
      world.puck.vx = end * 14;
      world.puck.vz = 0;
      world.puck.vy = 0;
      const spd0 = Math.hypot(world.puck.vx, world.puck.vz);
      step(1);
      const spd1 = Math.hypot(world.puck.vx, world.puck.vz);
      assert.ok(spd1 < spd0 * 0.95, `tip did not touch the shot (${spd0.toFixed(2)} -> ${spd1.toFixed(2)})`);
      assert.notEqual(world.whistle, "goal");
      assert.equal(world.goalieSaveT, -10);
      hold(other, 0, 8);
      world.reboundN = 0;
      world.goalieSaveT = -10;
      world.puck.owner = null;
      hold(keeper, end * (GOAL_LINE_X - 0.85), 0);
    }
    placePuck(keeper, end);
  }

  const tally = { clean: { goals: 0, touched: 0 }, screen: { goals: 0, touched: 0 }, tip: { goals: 0, touched: 0 } };
  for (const kind of ["clean", "screen", "tip"]) {
    for (let i = 0; i < N; i++) {
      setup(kind);
      const out = finishShot(end);
      if (out.touched) tally[kind].touched += 1;
      if (out.goal) tally[kind].goals += 1;
    }
  }

  const rate = (kind) => tally[kind].goals / N;
  const touch = (kind) => tally[kind].touched / N;
  const detail = `clean ${tally.clean.goals}/${tally.clean.touched} screen ${tally.screen.goals}/${tally.screen.touched} tip ${tally.tip.goals}/${tally.tip.touched} of ${N}`;
  assert.ok(touch("clean") > 0.92, `clean shot missed the goalie ${detail}`);
  assert.ok(touch("screen") > 0.92, `screened shot missed the goalie ${detail}`);
  assert.ok(touch("tip") > 0.45, `tipped shot missed the goalie ${detail}`);
  assert.ok(rate("clean") < 0.12, `clean shot scored too often ${detail}`);
  assert.ok(rate("screen") > 0.05 && rate("screen") < 0.36, `screen was not an occasional goalie goal ${detail}`);
  assert.ok(rate("tip") > rate("clean"), `tip did not beat a clean shot ${detail}`);
  assert.ok(rate("tip") > 0.08, `tip rarely beat the goalie ${detail}`);
});
