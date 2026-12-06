/**
 * Game mode is three 20:00 periods. Real length is 1, 1.5, 2, 3, 4, or 5 minutes (default 1.5)
 * and scales that countdown. Teams switch ends; the attack net stays up-screen.
 */
import assert from "node:assert/strict";
import { after, test } from "node:test";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { createServer } from "vite";
import * as THREE from "three";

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
const inferMod = await server.ssrLoadModule("/src/game/poseOverrideInfer.ts");
const rink = await server.ssrLoadModule("/src/game/rink.ts");
const input = await server.ssrLoadModule("/src/game/input.ts");

const { attackDir, beginPauseReplay, faceYaw, periodEndLive, periodEndLook, resetPlayFrame, resetWorld, scoredOnGoalieRagePose, setShootoutRoll, shootoutBenchOverflow, shootoutFocusLook, shootoutSkaterHidden, shootoutStillGoing, stepPlayFrame, stepSim, stopPauseReplay, world } = sim;
const {
  useGame,
  GAME_MINUTES_DEFAULT,
  GAME_MINUTES_MIN,
  GAME_MINUTES_MAX,
  GAME_PERIODS,
  gameClockScale,
  clampGameMinutes,
  periodOrdinal,
  periodEndCopy,
  ROLLER_MINUTES_DEFAULT,
  ROLLER_PERIODS,
  ROLLER_CLOCK_DISPLAY_MINUTES,
  rollerClockScale,
  clampRollerMinutes,
  clampOtFormat,
  gameSpeedRate,
  REG_OT_SECONDS,
  shootoutColumns,
  seriesShootoutRounds,
} = store;
const { GOAL_LINE_X, GOAL_D, BLUE_X, RINK_W, CREASE_R } = rink;
const { inferNamedPose } = inferMod;
const { setInjectedKeys, setInjectedStart } = input;

const DT = 1 / 60;

function step(n = 1) {
  for (let i = 0; i < n; i++) stepSim(DT);
}

function playFrames(n) {
  for (let i = 0; i < n; i++) stepPlayFrame(DT);
}

/** One real second. Sim steps follow the slider; the period clock stays on real time. */
function realSecond() {
  resetPlayFrame();
  playFrames(60);
}

function freshRoller() {
  const ui = useGame.getState();
  ui.setPaused(false);
  ui.setPlaying(true);
  ui.setClockMode("roller");
  ui.setRollerMinutes(3);
  ui.setGameSpeed(1);
  resetWorld();
  world.replay = false;
  world.lineBrawl = null;
  world.periodOver = false;
}

function freshGame() {
  const ui = useGame.getState();
  ui.setPaused(false);
  ui.setPlaying(true);
  ui.setClockMode("game");
  ui.setGameMinutes(2);
  ui.setOtFormat("playoff");
  ui.setGameSpeed(1);
  resetWorld();
  world.replay = false;
  world.lineBrawl = null;
  world.periodOver = false;
}

function liveClock() {
  world.faceoff = false;
  world.faceoffPhase = "live";
  world.stoppage = false;
  world.whistle = null;
  world.replay = false;
  world.lineBrawl = null;
  world.periodOver = false;
  useGame.getState().setPlaying(true);
  useGame.getState().setPaused(false);
  useGame.getState().setPeriodOver(false);
}

function expirePeriod() {
  liveClock();
  world.periodClock = 0.01;
  step(1);
}

function drainPeriodBreak() {
  const ended = useGame.getState().periodBreak;
  assert.ok(ended > 0, "end-of-period banner");
  assert.equal(world.period, ended);
  assert.equal(world.faceoff, false);
  assert.equal(world.periodOver, false);
  const coast = world.skaters[world.userId];
  coast.vx = 4;
  coast.vz = -0.6;
  const spots = world.skaters.map((s) => ({ x: s.x, z: s.z }));
  const puck0 = { x: world.puck.x, z: world.puck.z };
  step(45);
  assert.equal(useGame.getState().periodBreak, ended, "banner stays up");
  assert.equal(world.period, ended);
  assert.equal(periodEndLive(), true);
  const moved =
    world.skaters.some((s, i) => Math.hypot(s.x - spots[i].x, s.z - spots[i].z) > 0.05) ||
    Math.hypot(world.puck.x - puck0.x, world.puck.z - puck0.z) > 0.05;
  assert.ok(moved, "players or the puck keep moving through the period break");
  let guard = 0;
  while (useGame.getState().periodBreak > 0 && guard < 400) {
    step(1);
    guard++;
  }
  assert.equal(useGame.getState().periodBreak, 0);
  assert.equal(world.periodEndT, 0);
}

function headingX(yaw) {
  return -Math.sin(yaw);
}

function classicCam(attack) {
  const atk = attack > 0 ? 1 : -1;
  const cam = new THREE.PerspectiveCamera(50, 16 / 9, 0.15, 240);
  cam.up.set(atk, 0, 0);
  cam.position.set(-atk * 13.2, 9.4, 0);
  cam.lookAt(0, 0.55, 0);
  cam.updateMatrixWorld();
  cam.updateProjectionMatrix();
  return cam;
}

function highCam(attack) {
  const atk = attack > 0 ? 1 : -1;
  const cam = new THREE.PerspectiveCamera(50, 16 / 9, 0.15, 240);
  cam.up.set(atk, 0, 0);
  cam.position.set(0, 32, 0);
  cam.lookAt(0, 0, 0);
  cam.updateMatrixWorld();
  cam.updateProjectionMatrix();
  return cam;
}

function ndc(cam, x, y, z) {
  return new THREE.Vector3(x, y, z).project(cam);
}

function assertAttackNetOnTop(attack) {
  for (const cam of [classicCam(attack), highCam(attack)]) {
    const atk = attack > 0 ? 1 : -1;
    const net = ndc(cam, atk * GOAL_LINE_X, 1.1, 0);
    const own = ndc(cam, -atk * GOAL_LINE_X, 1.1, 0);
    assert.ok(net.z < 1, `attack net behind camera z=${net.z}`);
    assert.ok(net.y > 0.2, `attack net not at the top y=${net.y.toFixed(3)}`);
    if (own.z <= 1) assert.ok(own.y < net.y, `defend net above the attack net`);
  }
  const s = world.skaters[world.userId];
  const fx = headingX(s.yaw);
  assert.ok(fx * attack > 0.9, `user faces ${fx} while attack is ${attack}`);
  assert.ok(s.x * attack < 0, `user x ${s.x} is not on the defensive side of attack ${attack}`);
  const cam = classicCam(attack);
  const feet = ndc(cam, s.x, 1, s.z);
  const ahead = ndc(cam, s.x + fx * 4, 1, s.z);
  assert.ok(ahead.y > feet.y + 0.02, `user faces down-screen ahead=${ahead.y.toFixed(3)} feet=${feet.y.toFixed(3)}`);
  const homeG = world.skaters.find((p) => p.side === "home" && p.kind === "goalie");
  const awayG = world.skaters.find((p) => p.side === "away" && p.kind === "goalie");
  assert.ok(homeG && homeG.x * attack < 0, "home goalie did not switch ends");
  assert.ok(awayG && awayG.x * attack > 0, "away goalie did not switch ends");
}

test("period length is 1 to 5 minutes and defaults to 1.5", () => {
  mem.set("hfb-game-length", "10");
  mem.set("hfb-game-minutes", "8");
  assert.equal(GAME_MINUTES_MIN, 1);
  assert.equal(GAME_MINUTES_MAX, 5);
  assert.equal(GAME_MINUTES_DEFAULT, 1.5);
  assert.equal(GAME_PERIODS, 3);
  assert.equal(useGame.getState().gameMinutes, 1.5);
  assert.equal(useGame.getState().otFormat, "playoff");
  assert.equal(useGame.getState().rollerOtFormat, "reg");
  assert.equal(periodOrdinal(3, "roller"), "OT");
  assert.equal(periodEndCopy(3, 0, 0, "roller").title, "END OT");
  assert.equal(clampOtFormat("reg"), "reg");
  assert.equal(clampOtFormat("playoff"), "playoff");
  assert.equal(clampOtFormat("shootout"), "playoff");
  assert.equal(clampOtFormat(null), "playoff");
  assert.equal(clampGameMinutes(0), 1);
  assert.equal(clampGameMinutes(1.2), 1);
  assert.equal(clampGameMinutes(1.4), 1.5);
  assert.equal(clampGameMinutes(1.5), 1.5);
  assert.equal(clampGameMinutes(5), 5);
  assert.equal(clampGameMinutes(9), 5);
  assert.equal(gameClockScale(1), 20);
  assert.equal(gameClockScale(2), 10);
  assert.equal(gameClockScale(4), 5);
  assert.equal(gameClockScale(5), 4);
  assert.ok(Math.abs(gameClockScale(3) - 20 / 3) < 1e-9);
  assert.equal(periodOrdinal(1), "1st");
  assert.equal(periodOrdinal(2), "2nd");
  assert.equal(periodOrdinal(3), "3rd");
  assert.equal(periodOrdinal(4), "OT");
  assert.equal(periodOrdinal(5), "2OT");
  assert.equal(periodOrdinal(6), "3OT");
  assert.equal(periodOrdinal(7), "4OT");
  assert.equal(periodEndCopy(1, 2, 0).title, "END 1ST");
  assert.equal(periodEndCopy(1, 2, 0).score, "YOU 2-0 CPU");
  assert.equal(periodEndCopy(2, 4, 3).title, "END 2ND");
  assert.equal(periodEndCopy(2, 4, 3).score, "YOU 4-3 CPU");
  assert.equal(periodEndCopy(3, 1, 1).title, "END 3RD");
  assert.equal(periodEndCopy(4, 1, 1).title, "END OT");
  assert.equal(periodEndCopy(4, 1, 1).score, "YOU 1-1 CPU");
  assert.equal(periodEndCopy(5, 2, 2).title, "END 2OT");
  assert.equal(periodEndCopy(6, 3, 3).title, "END 3OT");
});

test("the 20:00 clock scales with the real period length", () => {
  freshGame();
  liveClock();
  world.periodClock = 1200;
  useGame.getState().setPeriodClock(1200);
  useGame.getState().setGameMinutes(2);
  realSecond();
  assert.ok(Math.abs(world.periodClock - 1190) < 0.05, `2 min scale dropped to ${world.periodClock}`);
  assert.equal(useGame.getState().periodClock, Math.floor(world.periodClock));

  world.periodClock = 1200;
  useGame.getState().setGameMinutes(1);
  realSecond();
  assert.ok(Math.abs(world.periodClock - 1180) < 0.02, `1 min scale dropped to ${world.periodClock}`);

  world.periodClock = 1200;
  useGame.getState().setGameMinutes(5);
  realSecond();
  assert.ok(Math.abs(world.periodClock - 1196) < 0.02, `5 min scale dropped to ${world.periodClock}`);
  assert.equal(world.period, 1);
  assert.equal(world.homeAttack, -1);
});

test("three periods switch ends and keep the attack net at the top", () => {
  freshGame();
  useGame.getState().setHomeScore(2);
  useGame.getState().setAwayScore(1);
  assert.equal(world.period, 1);
  assert.equal(world.homeAttack, -1);
  assertAttackNetOnTop(-1);

  const view1 = world.periodView;
  expirePeriod();
  assert.equal(useGame.getState().periodBreak, 1);
  assert.deepEqual(periodEndCopy(1, useGame.getState().homeScore, useGame.getState().awayScore), {
    title: "END 1ST",
    score: "YOU 2-1 CPU",
  });
  assert.equal(world.homeAttack, -1);
  drainPeriodBreak();
  assert.equal(world.period, 2);
  assert.equal(useGame.getState().period, 2);
  assert.equal(world.homeAttack, 1);
  assert.ok(world.periodView > view1);
  assert.equal(world.periodOver, false);
  assert.equal(useGame.getState().periodOver, false);
  assert.equal(world.periodClock, 1200);
  assert.equal(useGame.getState().periodClock, 1200);
  assert.equal(world.faceX, 0);
  assert.equal(world.faceZ, 0);
  assert.equal(world.faceoff, true);
  assert.equal(useGame.getState().homeScore, 2);
  assert.equal(useGame.getState().awayScore, 1);
  assertAttackNetOnTop(1);

  const held = world.periodClock;
  const view2 = world.periodView;
  step(30);
  assert.equal(world.periodClock, held);
  assert.equal(world.homeAttack, 1);
  resetWorld({ keepScore: true });
  assert.equal(world.period, 2);
  assert.equal(world.homeAttack, 1);
  assert.equal(world.periodView, view2);
  assert.equal(useGame.getState().homeScore, 2);

  expirePeriod();
  assert.equal(useGame.getState().periodBreak, 2);
  assert.equal(periodEndCopy(useGame.getState().periodBreak, 2, 1).title, "END 2ND");
  assert.equal(periodEndCopy(2, useGame.getState().homeScore, useGame.getState().awayScore).score, "YOU 2-1 CPU");
  drainPeriodBreak();
  assert.equal(world.period, 3);
  assert.equal(useGame.getState().period, 3);
  assert.equal(world.homeAttack, -1);
  assert.equal(world.periodOver, false);
  assert.equal(world.periodClock, 1200);
  assertAttackNetOnTop(-1);

  expirePeriod();
  assert.equal(useGame.getState().periodBreak, 0);
  assert.equal(world.periodEndT, 0);
  assert.equal(world.period, 3);
  assert.equal(useGame.getState().period, 3);
  assert.equal(world.periodOver, true);
  assert.equal(useGame.getState().periodOver, true);
  assert.equal(useGame.getState().periodClock, 0);
  assert.equal(world.homeAttack, -1);
  assert.equal(useGame.getState().homeScore, 2);
  assert.equal(useGame.getState().awayScore, 1);

  resetWorld();
  assert.equal(world.period, 1);
  assert.equal(useGame.getState().period, 1);
  assert.equal(world.homeAttack, -1);
  assert.equal(world.periodOver, false);
  assert.equal(world.periodClock, 1200);
  assert.equal(useGame.getState().homeScore, 0);
});

test("X skips the end-of-period delay into the next period", () => {
  freshGame();
  useGame.getState().setHomeScore(2);
  useGame.getState().setAwayScore(1);
  expirePeriod();
  assert.equal(useGame.getState().periodBreak, 1);
  assert.equal(world.period, 1);
  assert.ok(world.periodEndT > 1);
  setInjectedKeys([]);
  step(1);
  assert.equal(world.period, 1);
  setInjectedKeys(["KeyF"]);
  step(1);
  setInjectedKeys([]);
  assert.equal(useGame.getState().periodBreak, 0);
  assert.equal(world.periodEndT, 0);
  assert.equal(world.period, 2);
  assert.equal(useGame.getState().period, 2);
  assert.equal(world.homeAttack, 1);
  assert.equal(world.faceoff, true);
  assert.equal(useGame.getState().homeScore, 2);
  assert.equal(useGame.getState().awayScore, 1);
  assert.equal(world.periodClock, 1200);
});

test("roller is two 18:00 periods and switches ends after the first", () => {
  assert.equal(ROLLER_PERIODS, 2);
  assert.equal(ROLLER_CLOCK_DISPLAY_MINUTES, 18);
  assert.equal(ROLLER_MINUTES_DEFAULT, 1.5);
  assert.equal(useGame.getState().rollerMinutes, 1.5);
  assert.equal(useGame.getState().gameMinutes, 2);
  assert.equal(rollerClockScale(1), 18);
  assert.equal(rollerClockScale(3), 6);
  assert.equal(rollerClockScale(5), 18 / 5);
  assert.equal(clampRollerMinutes(0), 1);
  assert.equal(clampRollerMinutes(9), 5);
  assert.equal(clampRollerMinutes(Number.NaN), 1.5);

  freshRoller();
  assert.equal(world.period, 1);
  assert.equal(world.homeAttack, -1);
  assert.equal(world.periodClock, 18 * 60);
  assertAttackNetOnTop(-1);
  liveClock();
  world.periodClock = 18 * 60;
  realSecond();
  assert.ok(Math.abs(world.periodClock - (18 * 60 - 6)) < 0.05, `3 min scale dropped to ${world.periodClock}`);

  world.periodClock = 18 * 60;
  useGame.getState().setRollerMinutes(1);
  realSecond();
  assert.ok(Math.abs(world.periodClock - (18 * 60 - 18)) < 0.05, `1 min scale dropped to ${world.periodClock}`);

  world.periodClock = 18 * 60;
  useGame.getState().setRollerMinutes(5);
  realSecond();
  assert.ok(Math.abs(world.periodClock - (18 * 60 - 3.6)) < 0.05, `5 min scale dropped to ${world.periodClock}`);
  assert.equal(useGame.getState().gameMinutes, 2);

  useGame.getState().setHomeScore(1);
  useGame.getState().setAwayScore(0);
  expirePeriod();
  assert.equal(useGame.getState().periodBreak, 1);
  assert.deepEqual(periodEndCopy(1, useGame.getState().homeScore, useGame.getState().awayScore), {
    title: "END 1ST",
    score: "YOU 1-0 CPU",
  });
  assert.equal(world.homeAttack, -1);
  drainPeriodBreak();
  assert.equal(world.period, 2);
  assert.equal(useGame.getState().period, 2);
  assert.equal(world.homeAttack, 1);
  assert.equal(world.periodOver, false);
  assert.equal(world.periodClock, 18 * 60);
  assert.equal(world.faceX, 0);
  assert.equal(world.faceZ, 0);
  assert.equal(world.faceoff, true);
  assert.equal(useGame.getState().homeScore, 1);
  assertAttackNetOnTop(1);

  const held = world.periodClock;
  const view = world.periodView;
  step(30);
  assert.equal(world.periodClock, held);
  resetWorld({ keepScore: true });
  assert.equal(world.period, 2);
  assert.equal(world.homeAttack, 1);
  assert.equal(world.periodView, view);

  expirePeriod();
  assert.equal(useGame.getState().periodBreak, 0);
  assert.equal(world.periodEndT, 0);
  assert.equal(world.period, 2);
  assert.equal(world.periodOver, true);
  assert.equal(useGame.getState().periodOver, true);
  assert.equal(useGame.getState().periodClock, 0);
  assert.equal(world.homeAttack, 1);
  assert.equal(useGame.getState().homeScore, 1);

  resetWorld();
  assert.equal(world.period, 1);
  assert.equal(world.homeAttack, -1);
  assert.equal(world.periodClock, 18 * 60);
  assert.equal(world.periodOver, false);
  assert.equal(useGame.getState().homeScore, 0);
  assert.equal(useGame.getState().periodBreak, 0);
});

test("end-of-period banner stays on game and roller, and pause or reset holds it", () => {
  freshGame();
  useGame.getState().setHomeScore(2);
  useGame.getState().setAwayScore(0);
  expirePeriod();
  assert.equal(periodEndCopy(useGame.getState().periodBreak, 2, 0).score, "YOU 2-0 CPU");
  useGame.getState().setPaused(true);
  step(180);
  assert.equal(useGame.getState().periodBreak, 1);
  assert.equal(world.period, 1);
  assert.ok(world.periodEndT >= 2);
  useGame.getState().setPaused(false);
  resetWorld();
  assert.equal(useGame.getState().periodBreak, 0);
  assert.equal(world.periodEndT, 0);
  assert.equal(world.period, 1);

  for (const mode of ["practice", "scrimmage", "drill"]) {
    useGame.getState().setClockMode(mode);
    useGame.getState().setPaused(false);
    useGame.getState().setPlaying(true);
    resetWorld();
    liveClock();
    world.period = 1;
    world.periodClock = 0.01;
    step(8);
    assert.equal(useGame.getState().periodBreak, 0, mode);
    assert.equal(periodEndLive(), false, mode);
  }
});

test("period end drops a CPU puck and leaves the user one pass or shot", () => {
  freshGame();
  const user = world.skaters[world.userId];
  const cpu = world.skaters.find((s) => s.id !== user.id && s.kind !== "goalie");
  assert.ok(cpu);
  cpu.x = 4;
  cpu.z = 2;
  cpu.vx = 8;
  cpu.vz = 0;
  world.puck.owner = cpu.id;
  world.puck.x = cpu.x;
  world.puck.z = cpu.z;
  world.puck.y = 0.042;
  world.puck.vx = 8;
  world.puck.vz = 0;
  world.puck.vy = 1;
  expirePeriod();
  assert.equal(periodEndLive(), true);
  assert.equal(world.puck.owner, null);
  assert.ok(Math.hypot(world.puck.vx, world.puck.vz) <= 0.35 + 1e-6);
  assert.equal(world.puck.vy, 0);

  freshGame();
  liveClock();
  const cpuLive = world.skaters.find((s) => s.id !== world.userId && s.kind !== "goalie");
  assert.ok(cpuLive);
  world.puck.owner = cpuLive.id;
  world.puck.vx = 4;
  world.puck.vz = 0;
  step(5);
  assert.equal(world.puck.owner, cpuLive.id);
  assert.equal(periodEndLive(), false);

  freshGame();
  const u = world.skaters[world.userId];
  u.x = 0;
  u.z = 0;
  u.yaw = -Math.PI / 2;
  u.vx = 0;
  u.vz = 0;
  world.puck.owner = u.id;
  world.puck.x = u.x + 0.4;
  world.puck.z = 0;
  world.puck.y = 0.042;
  world.puck.vx = 0;
  world.puck.vz = 0;
  world.puck.vy = 0;
  world.faceoff = false;
  world.faceoffA = false;
  expirePeriod();
  assert.equal(world.puck.owner, u.id);
  setInjectedKeys(["KeyE"]);
  step(1);
  setInjectedKeys([]);
  step(1);
  assert.equal(world.puck.owner, null, "the last pass leaves the stick");
  assert.ok(Math.hypot(world.puck.vx, world.puck.vz) > 4);
  world.puck.owner = u.id;
  world.puck.vx = 0;
  world.puck.vz = 0;
  setInjectedKeys(["KeyE"]);
  step(1);
  setInjectedKeys([]);
  step(1);
  assert.equal(world.puck.owner, u.id, "a second pass stays locked");

  freshGame();
  useGame.getState().setHomeScore(2);
  useGame.getState().setAwayScore(0);
  world.period = 3;
  useGame.getState().setPeriod(3);
  const cpuEnd = world.skaters.find((s) => s.side === "away" && s.kind !== "goalie");
  assert.ok(cpuEnd);
  cpuEnd.vx = 3;
  cpuEnd.vz = 0;
  world.puck.owner = cpuEnd.id;
  world.puck.vx = 3;
  world.puck.vz = 0;
  world.puck.vy = 0.2;
  liveClock();
  world.periodClock = 0.01;
  step(1);
  assert.equal(world.periodOver, true);
  assert.equal(world.puck.owner, null);
  assert.ok(Math.hypot(world.puck.vx, world.puck.vz) <= 0.35 + 1e-6);

  freshGame();
  useGame.getState().setHomeScore(1);
  useGame.getState().setAwayScore(0);
  world.period = 3;
  useGame.getState().setPeriod(3);
  const shooter = world.skaters[world.userId];
  shooter.x = 0;
  shooter.z = 0;
  shooter.yaw = -Math.PI / 2;
  world.puck.owner = shooter.id;
  world.puck.x = shooter.x + 0.4;
  world.puck.z = 0;
  world.puck.y = 0.042;
  world.puck.vx = 0;
  world.puck.vz = 0;
  world.puck.vy = 0;
  world.faceoffA = false;
  liveClock();
  world.periodClock = 0.01;
  step(1);
  assert.equal(world.periodOver, true);
  assert.equal(world.puck.owner, shooter.id);
  setInjectedKeys(["KeyF"]);
  step(1);
  setInjectedKeys([]);
  step(1);
  assert.notEqual(world.puck.owner, shooter.id);
});

test("period end keeps skating and the camera look stays on center ice", () => {
  freshGame();
  assert.equal(periodEndLive(), false);
  assert.equal(periodEndLook(), null);

  useGame.getState().setHomeScore(2);
  useGame.getState().setAwayScore(0);
  expirePeriod();
  assert.equal(useGame.getState().periodBreak, 1);
  assert.equal(periodEndLive(), true);

  const user = world.skaters[world.userId];
  user.x = -8;
  user.z = 10;
  user.vx = 5;
  user.vz = -1.2;
  world.puck.owner = null;
  world.puck.x = 12;
  world.puck.z = 8;
  world.puck.y = 0.05;
  world.puck.vx = 7;
  world.puck.vz = 0;
  world.puck.vy = 0;
  const ux = user.x;
  const uz = user.z;
  const px = world.puck.x;
  const look = periodEndLook();
  assert.ok(look);
  assert.equal(look.x, 0);
  assert.equal(look.z, 0);
  assert.equal(look.y, 0.55);
  assert.ok(Math.hypot(look.x - user.x, look.z - user.z) > 8);
  assert.ok(Math.hypot(look.x - world.puck.x, look.z - world.puck.z) > 8);

  const home = useGame.getState().homeScore;
  const away = useGame.getState().awayScore;
  step(1);
  assert.ok(Math.abs(world.puck.x - px) > 0.05, `puck froze at ${world.puck.x}`);
  step(24);
  assert.ok(Math.hypot(user.x - ux, user.z - uz) > 0.2, `user froze dx=${user.x - ux}`);
  assert.equal(useGame.getState().homeScore, home);
  assert.equal(useGame.getState().awayScore, away);
  assert.equal(useGame.getState().periodBreak, 1);
  const followed = periodEndLook();
  assert.equal(followed.x, 0);
  assert.equal(followed.z, 0);
  assert.equal(followed.y, 0.55);

  let guard = 0;
  while (useGame.getState().periodBreak > 0 && guard < 400) {
    step(1);
    guard++;
  }
  assert.equal(world.period, 2);
  world.period = 3;
  useGame.getState().setPeriod(3);
  liveClock();
  world.periodClock = 0.01;
  step(1);
  assert.equal(world.periodOver, true);
  assert.equal(periodEndLive(), true);
  const u2 = world.skaters[world.userId];
  u2.x = -8;
  u2.z = 10;
  u2.vx = 5;
  u2.vz = 0;
  world.puck.owner = null;
  world.puck.x = 12;
  world.puck.z = -8;
  world.puck.vx = 6;
  world.puck.vz = 0.4;
  world.puck.vy = 0;
  const x2 = u2.x;
  const p2 = world.puck.x;
  const score = useGame.getState().homeScore;
  step(20);
  assert.equal(world.periodOver, true);
  assert.equal(world.period, 3);
  assert.equal(useGame.getState().homeScore, score);
  assert.ok(Math.abs(u2.x - x2) > 0.15, `final buzzer froze the user at ${u2.x}`);
  assert.ok(Math.abs(world.puck.x - p2) > 0.25, `final buzzer froze the puck at ${world.puck.x}`);
  const finalLook = periodEndLook();
  assert.equal(finalLook.x, 0);
  assert.equal(finalLook.z, 0);
  assert.equal(finalLook.y, 0.55);
  assert.equal(useGame.getState().paused, false);
});

test("period end suspends chasing, possession, and zone holds", () => {
  freshGame();
  useGame.getState().setOffsides(true);
  expirePeriod();
  assert.equal(periodEndLive(), true);
  assert.equal(world.periodOver, false);

  const cpu = world.skaters.find((s) => s.side === "away" && s.kind !== "goalie");
  const chaser = world.skaters.find(
    (s) => s.side === "home" && s.kind === "winger" && s.id !== world.userId,
  );
  const defender = world.skaters.find(
    (s) => s.side === "home" && s.kind === "defense" && s.id !== world.userId,
  );
  const goalie = world.skaters.find((s) => s.side === "home" && s.kind === "goalie");
  assert.ok(cpu && chaser && defender && goalie);

  cpu.x = 6;
  cpu.z = 3;
  cpu.vx = 3.2;
  cpu.vz = 0;
  cpu.stun = 0;
  cpu.struck = 0;
  cpu.dive = 0;
  cpu.yaw = -Math.PI / 2;
  chaser.x = -16;
  chaser.z = -8;
  chaser.vx = -2.5;
  chaser.vz = 0;
  chaser.stun = 0;
  chaser.struck = 0;
  chaser.dive = 0;
  defender.x = -(BLUE_X - 0.35 + 1.1);
  defender.z = 11;
  defender.vx = 0;
  defender.vz = 0;
  defender.stun = 0;
  defender.struck = 0;
  goalie.vx = 0;
  goalie.vz = 0;
  world.puck.owner = null;
  world.puck.x = cpu.x + 0.12;
  world.puck.z = cpu.z;
  world.puck.y = 0.042;
  world.puck.vx = 0;
  world.puck.vz = 0;
  world.puck.vy = 0;
  const cpuX = cpu.x;
  const chaseX = chaser.x;
  const defX = defender.x;
  const goalieX = goalie.x;
  step(2);
  assert.equal(world.puck.owner, null, "period break picked up the puck");
  step(40);
  assert.equal(world.puck.owner, null, "period break gained possession");
  assert.ok(cpu.x > cpuX + 0.2, `skater with the loose puck froze at ${cpu.x}`);
  assert.ok(chaser.x < chaseX - 0.15, `forecheck turned toward the puck at ${chaser.x}`);
  assert.ok(Math.abs(defender.x - defX) < 0.45, `zone hold moved the defender by ${defender.x - defX}`);
  assert.ok(Math.abs(goalie.x - goalieX) < 0.45, `goalie chased during the break to ${goalie.x}`);
  assert.equal(useGame.getState().periodBreak, 1);
  assert.equal(world.whistle, null);

  let guard = 0;
  while (useGame.getState().periodBreak > 0 && guard < 400) {
    step(1);
    guard++;
  }
  assert.equal(world.period, 2);
  assert.equal(world.faceoff, true);
  assert.equal(world.periodOver, false);
  assert.equal(periodEndLive(), false);

  useGame.getState().setHomeScore(1);
  useGame.getState().setAwayScore(0);
  world.period = 3;
  useGame.getState().setPeriod(3);
  liveClock();
  world.periodClock = 0.01;
  step(1);
  assert.equal(world.periodOver, true);
  assert.equal(periodEndLive(), true);
  const cpu2 = world.skaters.find((s) => s.side === "away" && s.kind !== "goalie");
  cpu2.x = -4;
  cpu2.z = -2;
  cpu2.vx = -3;
  cpu2.vz = 0.4;
  cpu2.stun = 0;
  cpu2.struck = 0;
  cpu2.dive = 0;
  world.puck.owner = null;
  world.puck.x = cpu2.x + 0.1;
  world.puck.z = cpu2.z;
  world.puck.y = 0.042;
  world.puck.vx = 0;
  world.puck.vz = 0;
  world.puck.vy = 0;
  const x2 = cpu2.x;
  const score = useGame.getState().homeScore;
  step(8);
  assert.equal(world.puck.owner, null, "final buzzer picked up the puck");
  assert.ok(cpu2.x < x2 - 0.1, `final buzzer froze the skater at ${cpu2.x}`);
  assert.equal(useGame.getState().homeScore, score);
  assert.equal(world.periodOver, true);
  assert.equal(world.whistle, null);

  resetWorld();
  liveClock();
  world.faceoff = false;
  world.faceoffPhase = "live";
  const cpu3 = world.skaters.find((s) => s.side === "away" && s.kind !== "goalie");
  cpu3.x = 2;
  cpu3.z = 1;
  cpu3.vx = 0;
  cpu3.vz = 0;
  cpu3.stun = 0;
  cpu3.struck = 0;
  cpu3.dive = 0;
  cpu3.yaw = -Math.PI / 2;
  for (const s of world.skaters) {
    if (s.id === cpu3.id) continue;
    s.x = (s.side === "home" ? -1 : 1) * 18;
    s.z = ((s.id % 5) - 2) * 2.2;
    s.vx = 0;
    s.vz = 0;
  }
  world.puck.owner = null;
  world.puck.x = cpu3.x + 0.12;
  world.puck.z = cpu3.z;
  world.puck.y = 0.042;
  world.puck.vx = 0;
  world.puck.vz = 0;
  world.puck.vy = 0;
  step(3);
  assert.equal(world.puck.owner, cpu3.id, "live play did not resume pickup");
  assert.equal(periodEndLive(), false);
});

test("the game speed slider does not change the period countdown", () => {
  try {
    useGame.getState().setGameSpeed(0.5);
    assert.equal(useGame.getState().gameSpeed, 0.5);
    useGame.getState().setGameSpeed(1.5);
    assert.equal(useGame.getState().gameSpeed, 1.5);
    assert.ok(Math.abs(gameSpeedRate(0.5) - 0.4) < 1e-9);
    assert.ok(Math.abs(gameSpeedRate(0.75) - 0.6) < 1e-9);
    assert.ok(Math.abs(gameSpeedRate(0.8) - 0.64) < 1e-9);
    assert.equal(gameSpeedRate(1), 0.8);
    assert.equal(gameSpeedRate(1.25), 1);
    assert.ok(Math.abs(gameSpeedRate(1.5) - 1.2) < 1e-9);
    assert.equal(gameSpeedRate(Number.NaN), 0.8);
    assert.equal(gameSpeedRate(0), 0.4);
    assert.equal(gameSpeedRate(2), 1.2);
    const drops = [];
    // 0.5–1.5 map to rates 0.4–1.2. Each of these is a whole number of 60 Hz steps.
    for (const speed of [0.5, 0.75, 1, 1.25, 1.5]) {
      freshGame();
      liveClock();
      resetPlayFrame();
      useGame.getState().setGameMinutes(1);
      useGame.getState().setGameSpeed(speed);
      world.periodClock = 1200;
      useGame.getState().setPeriodClock(1200);
      for (let i = 0; i < 60; i++) stepPlayFrame(DT);
      const drop = 1200 - world.periodClock;
      drops.push(drop);
      assert.equal(world.stoppage, false, `speed ${speed} stopped play`);
      assert.equal(world.faceoff, false, `speed ${speed} faced off`);
      assert.ok(Math.abs(drop - 20) < 0.05, `speed ${speed} dropped ${drop}`);
    }
    assert.ok(Math.abs(drops[0] - drops[1]) < 0.02);
    assert.ok(Math.abs(drops[2] - drops[1]) < 0.02);

    freshRoller();
    liveClock();
    resetPlayFrame();
    useGame.getState().setRollerMinutes(1);
    world.periodClock = 18 * 60;
    for (const speed of [0.5, 0.75, 1.25, 1.5]) {
      useGame.getState().setGameSpeed(speed);
      world.periodClock = 18 * 60;
      resetPlayFrame();
      for (let i = 0; i < 60; i++) stepPlayFrame(DT);
      const drop = 18 * 60 - world.periodClock;
      assert.ok(Math.abs(drop - 18) < 0.05, `roller speed ${speed} dropped ${drop}`);
    }
  } finally {
    useGame.getState().setGameSpeed(1);
    resetPlayFrame();
  }
});

test("period end still checks, dives, and bursts, including a referee", () => {
  freshGame();
  useGame.getState().setCheckRefs(true);
  expirePeriod();
  assert.equal(periodEndLive(), true);
  const user = world.skaters[world.userId];
  user.x = 0;
  user.z = 0;
  user.yaw = -Math.PI / 2;
  user.vx = 0;
  user.vz = 0;
  user.dive = 0;
  user.hit = 0;
  user.stun = 0;
  user.struck = 0;
  world.puck.owner = null;
  world.camFx = 1;
  world.camFz = 0;
  world.camRx = 0;
  world.camRz = 1;
  setInjectedKeys(["KeyW", "Space"]);
  step(18);
  setInjectedKeys([]);
  assert.equal(user.burst, 1);
  assert.ok(Math.hypot(user.vx, user.vz) > 2, `burst speed ${Math.hypot(user.vx, user.vz)}`);

  user.dive = 0;
  user.vx = 0;
  user.vz = 0;
  setInjectedKeys(["ShiftLeft"]);
  step(1);
  setInjectedKeys([]);
  assert.ok(user.dive > 1, `dive ${user.dive}`);

  user.dive = 0;
  user.hit = 0;
  user.x = world.ref.x - 1.05;
  user.z = world.ref.z;
  user.yaw = -Math.PI / 2;
  user.vx = 0;
  user.vz = 0;
  world.ref.struck = 0;
  world.ref.tumble = 0;
  world.ref.vx = 0;
  world.ref.vz = 0;
  world.lastHitTime = -10;
  setInjectedKeys(["KeyQ"]);
  step(1);
  setInjectedKeys([]);
  assert.ok(world.ref.struck > 1, `ref struck ${world.ref.struck}`);
  step(1);

  const cpu = world.skaters.find((s) => s.side === "away" && s.kind !== "goalie");
  assert.ok(cpu);
  user.hit = 0;
  user.dive = 0;
  user.poke = 0;
  user.x = cpu.x - 1.05;
  user.z = cpu.z;
  user.yaw = -Math.PI / 2;
  user.vx = 0;
  user.vz = 0;
  cpu.struck = 0;
  cpu.tumble = 0;
  cpu.stun = 0;
  cpu.vx = 0;
  cpu.vz = 0;
  world.lastHitTime = -10;
  setInjectedKeys(["KeyQ"]);
  step(1);
  setInjectedKeys([]);
  assert.ok(cpu.struck > 0.2, `cpu struck ${cpu.struck}`);

  user.dive = 0;
  user.poke = 0;
  world.puck.owner = user.id;
  setInjectedKeys(["ShiftLeft"]);
  step(1);
  setInjectedKeys([]);
  assert.ok(user.dive > 1, `dive with the puck ${user.dive}`);
  assert.equal(periodEndLive(), true);
  assert.equal(useGame.getState().paused, false);
});

test("the final buzzer celebrates for 12 seconds, then starts a new game", () => {
  freshGame();
  useGame.getState().setHomeScore(2);
  useGame.getState().setAwayScore(0);
  useGame.getState().setPeriod(3);
  world.period = 3;
  expirePeriod();
  assert.equal(world.periodOver, true);
  assert.equal(useGame.getState().paused, false);
  const user = world.skaters[world.userId];
  assert.ok(user.celebrate > 8, `celebrate ${user.celebrate}`);
  const away = world.skaters.find((s) => s.side === "away" && s.kind !== "goalie");
  assert.ok(away);
  assert.equal(away.celebrate, 0);
  resetPlayFrame();
  playFrames(719);
  assert.equal(useGame.getState().paused, false);
  assert.equal(world.periodOver, true);
  playFrames(1);
  assert.equal(useGame.getState().paused, false);
  assert.equal(world.periodOver, false);
  assert.equal(world.period, 1);
  assert.equal(useGame.getState().homeScore, 0);
  assert.equal(useGame.getState().awayScore, 0);
});

function countKind(side, kind) {
  return world.skaters.filter((s) => s.side === side && s.kind === kind).length;
}

function tiedThroughPeriod(period) {
  freshGame();
  useGame.getState().setHomeScore(1);
  useGame.getState().setAwayScore(1);
  for (let i = 1; i < period; i++) {
    world.period = i;
    useGame.getState().setPeriod(i);
    expirePeriod();
    assert.equal(world.periodOver, false, `period ${i} ended a tie`);
    drainPeriodBreak();
  }
  assert.equal(world.period, period);
}

test("a tied game plays sudden-death overtime and does not end 0-0", () => {
  tiedThroughPeriod(3);
  assert.equal(world.homeAttack, -1);
  expirePeriod();
  assert.equal(world.periodOver, false);
  assert.equal(useGame.getState().periodOver, false);
  assert.equal(useGame.getState().periodBreak, 3);
  assert.equal(periodEndCopy(3, 1, 1).title, "END 3RD");
  assert.equal(world.period, 3);
  drainPeriodBreak();
  assert.equal(world.period, 4);
  assert.equal(useGame.getState().period, 4);
  assert.equal(periodOrdinal(world.period), "OT");
  assert.equal(world.periodOver, false);
  assert.equal(world.periodClock, 1200);
  assert.equal(useGame.getState().periodClock, 1200);
  assert.equal(useGame.getState().gameMinutes, 2);
  assert.equal(world.homeAttack, 1);
  assert.equal(world.faceoff, true);
  assert.equal(world.faceX, 0);
  assert.equal(world.faceZ, 0);
  assert.equal(useGame.getState().homeScore, 1);
  assert.equal(useGame.getState().awayScore, 1);
  for (const side of ["home", "away"]) {
    assert.equal(countKind(side, "goalie"), 1, side);
    assert.equal(countKind(side, "defense"), 2, side);
    assert.equal(countKind(side, "winger"), 3, side);
  }

  expirePeriod();
  assert.equal(world.periodOver, false);
  assert.equal(useGame.getState().periodBreak, 4);
  assert.equal(periodEndCopy(useGame.getState().periodBreak, 1, 1).title, "END OT");
  drainPeriodBreak();
  assert.equal(world.period, 5);
  assert.equal(periodOrdinal(world.period), "2OT");
  assert.equal(periodEndCopy(5, 1, 1).title, "END 2OT");
  assert.equal(world.periodClock, 1200);
  assert.equal(world.homeAttack, -1);
  assert.equal(world.periodOver, false);
  assert.equal(useGame.getState().homeScore, 1);
  assert.equal(useGame.getState().awayScore, 1);

  useGame.getState().setHomeScore(2);
  useGame.getState().setAwayScore(1);
  world.period = 4;
  useGame.getState().setPeriod(4);
  expirePeriod();
  assert.equal(world.periodOver, true);
  assert.equal(world.period, 4);
  assert.equal(useGame.getState().periodBreak, 0);
});

function sorted(nums) {
  return [...nums].sort((a, b) => a - b);
}

function reachRegOt() {
  freshGame();
  const starters = {
    home: world.skaters.filter((s) => s.side === "home" && s.kind !== "goalie").map((s) => s.number),
    away: world.skaters.filter((s) => s.side === "away" && s.kind !== "goalie").map((s) => s.number),
  };
  useGame.getState().setOtFormat("reg");
  useGame.getState().setHomeScore(0);
  useGame.getState().setAwayScore(0);
  for (let i = 1; i <= 2; i++) {
    world.period = i;
    useGame.getState().setPeriod(i);
    expirePeriod();
    assert.equal(world.periodOver, false, `period ${i} ended a tie`);
    drainPeriodBreak();
  }
  world.period = 3;
  useGame.getState().setPeriod(3);
  expirePeriod();
  assert.equal(world.periodOver, false);
  assert.equal(useGame.getState().periodBreak, 3);
  drainPeriodBreak();
  assert.equal(world.period, 4);
  assert.equal(world.periodClock, REG_OT_SECONDS);
  assert.equal(useGame.getState().periodClock, REG_OT_SECONDS);
  return starters;
}

test("regular-season overtime is one 5:00 3-on-3 period at the regulation clock rate", () => {
  const starters = reachRegOt();
  assert.deepEqual(sorted(starters.home), [7, 8, 29, 62, 88]);
  for (const side of ["home", "away"]) {
    assert.equal(countKind(side, "goalie"), 1, side);
    assert.equal(countKind(side, "winger"), 2, side);
    assert.equal(countKind(side, "defense"), 1, side);
  }
  assert.equal(world.shootout, null);
  liveClock();
  for (const s of world.skaters) s.stun = 30;
  world.puck.owner = null;
  world.puck.vx = 0;
  world.puck.vz = 0;
  world.periodClock = REG_OT_SECONDS;
  const before = world.periodClock;
  step(30);
  const drop = before - world.periodClock;
  assert.ok(Math.abs(drop - 6.25) < 0.2, `5:00 clock dropped ${drop}`);
  assert.equal(world.period, 4);
  assert.equal(world.periodOver, false);
  useGame.getState().setOtFormat("playoff");
});

test("regular-season overtime does not add skaters a short side does not have", () => {
  freshGame();
  const ui = useGame.getState();
  ui.setOtFormat("reg");
  ui.setHomeScore(0);
  ui.setAwayScore(0);
  for (let i = 1; i <= 2; i++) {
    world.period = i;
    ui.setPeriod(i);
    expirePeriod();
    drainPeriodBreak();
  }
  world.period = 3;
  ui.setPeriod(3);
  expirePeriod();
  ui.setLiveHome({ g: 1, d: 2, o: 3 });
  ui.setLiveAway({ g: 1, d: 0, o: 1 });
  drainPeriodBreak();
  assert.equal(world.period, 4);
  assert.deepEqual(useGame.getState().liveHome, { g: 1, d: 1, o: 2 });
  assert.deepEqual(useGame.getState().liveAway, { g: 1, d: 0, o: 1 });
  assert.deepEqual(useGame.getState().homeLineup, { g: 1, d: 2, o: 3 });
  assert.deepEqual(useGame.getState().awayLineup, { g: 1, d: 2, o: 3 });
  assert.equal(countKind("home", "goalie"), 1);
  assert.equal(countKind("home", "defense"), 1);
  assert.equal(countKind("home", "winger"), 2);
  assert.equal(countKind("away", "goalie"), 1);
  assert.equal(countKind("away", "defense"), 0);
  assert.equal(countKind("away", "winger"), 1);
  ui.setOtFormat("playoff");
});

test("a regular-season overtime goal ends the match", () => {
  reachRegOt();
  liveClock();
  world.periodClock = 200;
  useGame.getState().setPeriodClock(200);
  crossNet(world.homeAttack);
  assert.equal(world.whistle, "goal");
  assert.equal(world.periodOver, false);
  assert.equal(useGame.getState().homeScore, 1);
  assert.equal(world.shootout, null);
  let guard = 0;
  while (!world.periodOver && guard < 500) {
    step(1);
    guard++;
  }
  assert.equal(world.periodOver, true);
  assert.equal(world.period, 4);
  assert.equal(world.shootout, null);
  assert.equal(useGame.getState().homeScore, 1);
  assert.equal(useGame.getState().awayScore, 0);
  useGame.getState().setOtFormat("playoff");
});

test("a tied regular-season overtime goes to a three-round shootout", () => {
  const starters = reachRegOt();
  const script = [false, false, false, false, false, false, true, false];
  let roll = 0;
  setShootoutRoll(() => script[roll++] ?? false);
  expirePeriod();
  assert.equal(world.periodOver, false);
  assert.equal(world.period, 4);
  assert.equal(useGame.getState().periodBreak, 0);
  assert.ok(world.shootout);
  const homeOrder = world.shootout.order.home;
  const awayOrder = world.shootout.order.away;
  assert.deepEqual(sorted(homeOrder.slice(0, 5)), sorted(starters.home));
  assert.deepEqual(sorted(homeOrder.slice(5)), [4, 5, 9, 10, 12]);
  assert.deepEqual(sorted(awayOrder.slice(0, 5)), sorted(starters.away));
  assert.equal(awayOrder.length, starters.away.length + 5);
  assert.ok(awayOrder.slice(5).every((n) => !starters.away.includes(n)));
  const first = world.shootout.first;
  step(1);
  for (const s of world.skaters) {
    if (s.kind === "goalie") {
      assert.ok(Math.abs(Math.abs(s.x) - (GOAL_LINE_X - 0.85)) < 0.25, `goalie x ${s.x}`);
    } else if (s.id !== world.shootout.shooterId) {
      assert.ok(s.z < -RINK_W / 2, `benched z ${s.z}`);
    }
  }
  assert.equal(countKind("home", "goalie") + countKind("away", "goalie"), 2);
  let guard = 0;
  while ((world.shootout?.attempts.filter((a) => a.result).length ?? 0) < 6 && guard < 2500) {
    step(1);
    guard++;
  }
  assert.equal(world.shootout.attempts.filter((a) => a.result).length, 6);
  assert.equal(world.periodOver, false);
  assert.equal(shootoutStillGoing(world.shootout.attempts), true);
  assert.equal(world.period, 4);
  guard = 0;
  while (!world.periodOver && guard < 2500) {
    step(1);
    guard++;
  }
  assert.equal(world.periodOver, true);
  assert.equal(world.period, 4);
  const attempts = useGame.getState().shootout.attempts;
  assert.equal(attempts.length, 8);
  for (let i = 0; i < attempts.length; i++) {
    const side = i % 2 === 0 ? first : first === "home" ? "away" : "home";
    assert.equal(attempts[i].side, side);
    assert.equal(attempts[i].result, i < 6 ? "save" : i === 6 ? "goal" : "save");
  }
  assert.equal(shootoutStillGoing(attempts), false);
  if (first === "home") {
    assert.equal(useGame.getState().homeScore, 1);
    assert.equal(useGame.getState().awayScore, 0);
  } else {
    assert.equal(useGame.getState().homeScore, 0);
    assert.equal(useGame.getState().awayScore, 1);
  }
  const stayed = world.skaters.find((s) => s.kind !== "goalie" && s.id !== world.shootout.shooterId);
  assert.ok(stayed && stayed.z < -RINK_W / 2, `skater joined the ice at z ${stayed?.z}`);
  assert.ok(useGame.getState().shootout);
  setShootoutRoll(null);
  useGame.getState().setOtFormat("playoff");
});

test("shootout mode starts on the first shot and ends with a winner", () => {
  freshGame();
  const ui = useGame.getState();
  ui.setClockMode("shootout");
  const script = [false, false, false, false, false, false, true, false];
  let roll = 0;
  setShootoutRoll(() => script[roll++] ?? false);
  resetWorld();
  ui.setPlaying(true);
  ui.setPaused(false);
  assert.equal(useGame.getState().clockMode, "shootout");
  assert.equal(world.period, 1);
  assert.equal(world.faceoff, false);
  assert.equal(useGame.getState().homeScore, 0);
  assert.equal(useGame.getState().awayScore, 0);
  assert.ok(world.shootout);
  assert.equal(world.shootout.phase, "approach");
  for (const side of ["home", "away"]) {
    assert.equal(countKind(side, "goalie"), 1, side);
    assert.equal(countKind(side, "defense") + countKind(side, "winger"), 5, side);
  }
  const open = shootoutColumns(useGame.getState().shootout.attempts);
  assert.equal(open.home.length, 3);
  assert.equal(open.away.length, 3);
  assert.equal(open.home[0], null);
  assert.equal(open.away[0], null);
  assert.equal(open.home[2], null);
  assert.equal(open.away[2], null);
  step(1);
  for (const s of world.skaters) {
    if (s.kind !== "goalie") continue;
    assert.ok(Math.abs(Math.abs(s.x) - (GOAL_LINE_X - 0.85)) < 0.25, `goalie x ${s.x}`);
  }
  assert.ok(world.skaters.some((s) => s.kind !== "goalie" && s.id !== world.shootout.shooterId && s.z < -RINK_W / 2));
  let guard = 0;
  while ((world.shootout?.attempts.filter((a) => a.result).length ?? 0) < 6 && guard < 2500) {
    step(1);
    guard++;
  }
  const mid = shootoutColumns(world.shootout.attempts);
  assert.equal(mid.home.length, 3);
  assert.equal(mid.away.length, 3);
  assert.ok(mid.home.every((r) => r === "save"));
  assert.ok(mid.away.every((r) => r === "save"));
  assert.equal(world.periodOver, false);
  guard = 0;
  while (!world.periodOver && guard < 2500) {
    step(1);
    guard++;
  }
  assert.equal(world.periodOver, true);
  assert.equal(world.period, 1);
  assert.equal(useGame.getState().clockMode, "shootout");
  assert.ok(world.goalTicker > 4.5, `win cheer ${world.goalTicker}`);
  const winSide = world.goalSide;
  const winTime = world.time;
  step(1);
  assert.equal(world.goalSide, winSide);
  assert.ok(world.time > winTime, "win celebration clock is frozen");
  assert.ok(world.goalTicker > 4.5, `win cheer after a step ${world.goalTicker}`);
  assert.ok(useGame.getState().shootout, "shootout grid record cleared");
  for (const s of world.skaters) {
    if (s.kind === "goalie" || s.id === world.shootout.shooterId) continue;
    assert.ok(s.z < -RINK_W / 2, `skater joined the ice at z ${s.z}`);
  }
  const skateId =
    world.skaters[world.userId]?.kind === "goalie" || world.userId === world.shootout.shooterId
      ? world.userId
      : world.shootout.shooterId;
  world.userId = skateId;
  const skater = world.skaters[skateId];
  const x0 = skater.x;
  const z0 = skater.z;
  world.camFx = 1;
  world.camFz = 0;
  world.camRx = 0;
  world.camRz = 1;
  setInjectedKeys(["KeyW"]);
  step(10);
  const moved = world.skaters[world.userId];
  assert.equal(moved.id, skateId);
  assert.ok(Math.hypot(moved.x - x0, moved.z - z0) > 0.08, `user froze at ${moved.x},${moved.z}`);
  for (const s of world.skaters) {
    if (s.kind === "goalie" || s.id === world.shootout.shooterId) continue;
    assert.ok(s.z < -RINK_W / 2, `teammate joined at z ${s.z}`);
  }
  setInjectedKeys([]);
  const done = useGame.getState().shootout.attempts;
  assert.equal(done.length, 8);
  const goals = { home: 0, away: 0 };
  for (const a of done) if (a.result === "goal") goals[a.side] += 1;
  assert.equal(goals.home + goals.away, 1);
  if (goals.home > goals.away) {
    assert.equal(useGame.getState().homeScore, 1);
    assert.equal(useGame.getState().awayScore, 0);
  } else {
    assert.equal(useGame.getState().homeScore, 0);
    assert.equal(useGame.getState().awayScore, 1);
  }
  setShootoutRoll(null);
  useGame.getState().setClockMode("game");
  useGame.getState().setOtFormat("playoff");
});

test("a shootout goal cheers for 2 seconds and the user can take the goalie", () => {
  freshGame();
  const ui = useGame.getState();
  ui.setClockMode("shootout");
  setShootoutRoll(() => true);
  resetWorld();
  ui.setPlaying(true);
  ui.setPaused(false);
  let guard = 0;
  while (world.shootout?.attempts[0]?.result !== "goal" && guard < 400) {
    step(1);
    guard++;
  }
  assert.equal(world.shootout.attempts[0].result, "goal");
  assert.equal(world.goalSide, world.shootout.attempts[0].side);
  assert.ok(world.goalTicker > 1.5 && world.goalTicker <= 2, `goal cheer ${world.goalTicker}`);

  setShootoutRoll(null);
  resetWorld();
  ui.setPlaying(true);
  const attempt = world.shootout.attempts[0];
  assert.equal(world.shootout.phase, "live");
  if (attempt.side === "home") {
    assert.equal(world.userId, world.shootout.shooterId);
    assert.equal(world.skaters[world.userId].kind === "goalie", false);
    setInjectedKeys(["KeyW"]);
    step(1);
    assert.equal(world.userId, world.shootout.shooterId);
    assert.equal(world.shootout.goalieUser, false);
  } else {
    assert.equal(world.skaters[world.userId].kind, "goalie");
    assert.equal(world.skaters[world.userId].side, "home");
    assert.equal(world.shootout.goalieUser, false);
    step(1);
    assert.equal(world.shootout.goalieUser, false);
    setInjectedKeys(["KeyW"]);
    step(1);
    assert.equal(world.shootout.goalieUser, false);
    assert.equal(world.skaters[world.userId].kind, "goalie");
    setInjectedKeys([]);
    step(1);
    assert.equal(world.shootout.goalieUser, false);
  }
  setInjectedKeys([]);
  setShootoutRoll(null);
  resetWorld();
  ui.setClockMode("shootout");
  ui.setPlaying(true);
  ui.setPaused(false);
  const live = world.shootout;
  assert.equal(live.phase, "live");
  const shot = live.attempts[live.attempts.length - 1];
  const keeper = world.skaters.find((s) => s.kind === "goalie" && s.side !== shot.side);
  assert.ok(keeper);
  world.lastShooter = live.shooterId;
  world.lastShoot = world.time - 1;
  world.puck.owner = keeper.id;
  world.puck.vx = 0;
  world.puck.vz = 0;
  world.puck.vy = 0;
  world.puck.x = keeper.x;
  world.puck.z = keeper.z;
  step(1);
  assert.equal(world.shootout.phase, "result");
  assert.equal(world.shootout.attempts.length, 1);
  assert.equal(world.shootout.attempts[0].result, "save");
  world.coverT = 3;
  world.whistle = null;
  step(1);
  assert.notEqual(world.whistle, "cover");
  assert.equal(world.shootout.phase, "result");
  assert.equal(world.shootout.attempts[0].result, "save");
  resetWorld();
  ui.setClockMode("shootout");
  ui.setPlaying(true);
  ui.setPaused(false);
  world.lastShoot = -10;
  world.lastShooter = null;
  world.lastPasser = world.shootout.shooterId;
  world.lastPass = world.time;
  world.goalieSaveT = world.time;
  world.puck.owner = null;
  world.puck.x = 0;
  world.puck.z = 0;
  world.puck.vx = 0;
  world.puck.vz = 0;
  step(1);
  assert.equal(world.shootout.attempts[0].result, "save");
  setShootoutRoll(null);
  resetWorld();
  ui.setClockMode("shootout");
  ui.setPlaying(true);
  world.lastShooter = world.shootout.shooterId;
  world.lastShoot = world.time;
  world.goalieSaveT = world.time;
  world.puck.owner = null;
  world.puck.vx = 0;
  world.puck.vz = 0;
  world.puck.x = 0;
  world.puck.z = 0;
  step(1);
  assert.equal(world.shootout.attempts[0].result, "save");
  ui.setClockMode("game");
  ui.setOtFormat("playoff");
});

test("a shootout ends as soon as the other team cannot catch up", () => {
  const shot = (side, result) => ({ side, number: 1, result });
  assert.equal(
    shootoutStillGoing([
      shot("home", "goal"),
      shot("away", "save"),
      shot("home", "goal"),
      shot("away", "save"),
    ]),
    false,
  );
  assert.equal(
    shootoutStillGoing([
      shot("home", "goal"),
      shot("away", "save"),
      shot("home", "goal"),
    ]),
    true,
  );
  assert.equal(
    shootoutStillGoing([
      shot("home", "goal"),
      shot("away", "goal"),
      shot("home", "goal"),
      shot("away", "save"),
      shot("home", "goal"),
    ]),
    false,
  );
  const tied = [];
  for (let i = 0; i < 6; i++) tied.push(shot(i % 2 === 0 ? "home" : "away", "save"));
  assert.equal(shootoutStillGoing(tied), true);
  assert.equal(shootoutStillGoing([...tied, shot("home", "goal")]), true);
  assert.equal(shootoutStillGoing([...tied, shot("home", "goal"), shot("away", "save")]), false);

  freshGame();
  const ui = useGame.getState();
  ui.setClockMode("shootout");
  const script = [true, false, true, false];
  let roll = 0;
  setShootoutRoll(() => script[roll++] ?? false);
  resetWorld();
  ui.setPlaying(true);
  ui.setPaused(false);
  let guard = 0;
  while (!world.periodOver && guard < 2500) {
    step(1);
    guard++;
  }
  assert.equal(world.periodOver, true);
  assert.equal(useGame.getState().shootout.attempts.length, 4);
  const cols = shootoutColumns(useGame.getState().shootout.attempts);
  assert.equal(cols.home.length, 3);
  assert.equal(cols.away.length, 3);
  const goals = { home: 0, away: 0 };
  for (const a of useGame.getState().shootout.attempts) {
    if (a.result === "goal") goals[a.side] += 1;
  }
  assert.equal(Math.max(goals.home, goals.away), 2);
  assert.equal(Math.min(goals.home, goals.away), 0);
  setShootoutRoll(null);
  ui.setClockMode("game");
  ui.setOtFormat("playoff");
});

test("a cpu shootout skater keeps the puck, and skating back fails the attempt", () => {
  freshGame();
  const ui = useGame.getState();
  ui.setClockMode("shootout");
  setShootoutRoll(null);
  resetWorld();
  ui.setPlaying(true);
  ui.setPaused(false);
  const cpu = world.skaters.find((s) => s.side === "away" && s.kind !== "goalie");
  const homeG = world.skaters.find((s) => s.side === "home" && s.kind === "goalie");
  world.shootout.attempts[0].side = "away";
  world.shootout.shooterId = cpu.id;
  world.puck.owner = cpu.id;
  world.userId = homeG.id;
  cpu.x = 0;
  cpu.z = 0;
  for (let i = 0; i < 20; i++) {
    step(1);
    if (world.shootout.phase !== "live") break;
    assert.equal(world.puck.owner, cpu.id);
    assert.notEqual(world.lastPasser, cpu.id);
  }
  assert.ok(Math.hypot(cpu.x, cpu.z) > 0.5, `cpu stayed put at ${cpu.x},${cpu.z}`);
  const atk = -world.homeAttack;
  cpu.x = homeG.x - atk * 0.35;
  cpu.z = homeG.z;
  world.puck.owner = cpu.id;
  world.puck.x = cpu.x;
  world.puck.z = cpu.z;
  world.puck.y = 0.08;
  homeG.yaw = Math.atan2(-(cpu.x - homeG.x), -(cpu.z - homeG.z));
  setInjectedKeys(["KeyF"]);
  step(1);
  setInjectedKeys([]);
  assert.equal(world.shootout.attempts[0].result, "save");
  resetWorld();
  ui.setPlaying(true);
  const shooter = world.skaters[world.shootout.shooterId];
  const attack = shooter.side === "home" ? world.homeAttack : -world.homeAttack;
  shooter.x = -attack * 1.5;
  step(1);
  assert.equal(world.shootout.attempts[0].result, "save");
  assert.equal(world.shootout.phase, "result");
  setShootoutRoll(null);
  ui.setClockMode("game");
  ui.setOtFormat("playoff");
});

test("an away shootout returns the home goalie to the crease when the stick is up", () => {
  freshGame();
  const ui = useGame.getState();
  ui.setClockMode("shootout");
  setShootoutRoll(null);
  resetWorld();
  ui.setPlaying(true);
  ui.setPaused(false);
  const so = world.shootout;
  const goalie = world.skaters.find((s) => s.side === "home" && s.kind === "goalie");
  const shooter = world.skaters.find((s) => s.side === "away" && s.kind !== "goalie");
  assert.ok(goalie && shooter);
  so.attempts[0].side = "away";
  so.phase = "live";
  so.t = 0.2;
  so.shooterId = shooter.id;
  so.goalieUser = false;
  const end = -attackDir("home");
  const netX = end * (GOAL_LINE_X - 0.85);
  shooter.x = 0;
  shooter.z = 0;
  shooter.vx = 0;
  shooter.vz = 0;
  world.puck.owner = shooter.id;
  world.puck.x = shooter.x;
  world.puck.z = 0;
  world.puck.vx = 0;
  world.puck.vz = 0;
  world.puck.vy = 0;
  world.whistle = null;
  world.stoppage = false;
  world.faceoff = false;
  goalie.x = netX;
  goalie.z = 0.7;
  goalie.vx = 0;
  goalie.vz = 0;
  goalie.dive = 0;
  goalie.stun = 0;
  goalie.tumble = 0;
  setInjectedKeys([]);
  step(1);
  assert.ok(Math.abs(goalie.z) < 0.7, `idle crease z ${goalie.z}`);
  assert.equal(so.goalieUser, false);

  goalie.x = netX;
  goalie.z = 0;
  goalie.vx = 0;
  goalie.vz = 0;
  setInjectedKeys(["KeyD"]);
  const x0 = goalie.x;
  const z0 = goalie.z;
  step(10);
  setInjectedKeys([]);
  assert.equal(so.goalieUser, false);
  assert.ok(
    Math.hypot(goalie.x - x0, goalie.z - z0) > 0.05,
    `stick did not move the goalie ${goalie.x},${goalie.z}`,
  );

  goalie.x = netX;
  goalie.z = 0.7;
  goalie.vx = 0;
  goalie.vz = 0;
  step(1);
  assert.ok(Math.abs(goalie.z) < 0.7, `crease did not resume at ${goalie.z}`);
  assert.equal(so.goalieUser, false);
  assert.equal(so.phase, "live");

  setShootoutRoll(null);
  ui.setClockMode("game");
  ui.setOtFormat("playoff");
});

test("a crease poke of a shootout pass is a save for either goalie", () => {
  freshGame();
  const ui = useGame.getState();
  ui.setClockMode("shootout");
  setShootoutRoll(null);
  setInjectedKeys([]);

  const sendPass = (side) => {
    resetWorld();
    ui.setPlaying(true);
    ui.setPaused(false);
    const so = world.shootout;
    const shooter =
      side === "home"
        ? world.skaters.find((s) => s.side === "home" && s.kind !== "goalie")
        : world.skaters.find((s) => s.side === "away" && s.kind !== "goalie");
    const keeper = world.skaters.find((s) => s.kind === "goalie" && s.side !== side);
    assert.ok(shooter && keeper);
    so.attempts[0].side = side;
    so.attempts[0].result = null;
    so.phase = "live";
    so.t = 0.4;
    so.shooterId = shooter.id;
    const end = side === "home" ? world.homeAttack : -world.homeAttack;
    keeper.x = end * (GOAL_LINE_X - 0.85);
    keeper.z = 0;
    keeper.vx = 0;
    keeper.vz = 0;
    keeper.yaw = faceYaw(keeper.side);
    keeper.stun = 0;
    keeper.dive = 0;
    keeper.tumble = 0;
    shooter.x = -end * 4;
    shooter.z = 6;
    shooter.vx = 0;
    shooter.vz = 0;
    for (const s of world.skaters) {
      if (s === keeper || s === shooter) continue;
      s.x = 0;
      s.z = 8;
      s.vx = 0;
      s.vz = 0;
    }
    const mouth = end * GOAL_LINE_X;
    world.puck.owner = null;
    world.puck.x = mouth - end * (CREASE_R + 0.12);
    world.puck.z = 0;
    world.puck.y = 0.08;
    world.puck.vx = end * 12;
    world.puck.vz = 0;
    world.puck.vy = 0;
    world.lastPasser = shooter.id;
    world.lastPass = world.time;
    world.lastShooter = shooter.id;
    world.lastShoot = world.time - 1;
    world.goalieSaveT = -10;
    world.whistle = null;
    world.stoppage = false;
    world.faceoff = false;
    const x0 = shooter.x;
    const z0 = shooter.z;
    step(1);
    assert.equal(so.attempts[0].result, "save");
    assert.equal(so.phase, "result");
    assert.equal(world.goalieSaveT, world.time);
    assert.equal(world.lastPasser, keeper.id);
    assert.ok(Math.hypot(shooter.x - x0, shooter.z - z0) < 0.4, "save landed before a skate-back");
  };

  sendPass("home");
  sendPass("away");

  resetWorld();
  ui.setPlaying(true);
  const shot = world.shootout;
  const shotSide = shot.attempts[0].side;
  const shotShooter = world.skaters[shot.shooterId];
  const shotKeeper = world.skaters.find((s) => s.kind === "goalie" && s.side !== shotSide);
  assert.ok(shotShooter && shotKeeper);
  const shotEnd = shotSide === "home" ? world.homeAttack : -world.homeAttack;
  shotKeeper.x = shotEnd * (GOAL_LINE_X - 0.85);
  shotKeeper.z = 0;
  shotKeeper.vx = 0;
  shotKeeper.vz = 0;
  shotKeeper.stun = 0;
  shotKeeper.dive = 0;
  shotKeeper.tumble = 0;
  shotShooter.x = -shotEnd * 4;
  shotShooter.z = 6;
  world.puck.owner = null;
  world.puck.x = shotEnd * GOAL_LINE_X - shotEnd * (CREASE_R + 0.12);
  world.puck.z = 0;
  world.puck.y = 0.08;
  world.puck.vx = shotEnd * 12;
  world.puck.vz = 0;
  world.puck.vy = 0;
  world.lastShooter = shotShooter.id;
  world.lastShoot = world.time;
  world.lastPasser = shotShooter.id;
  world.lastPass = -10;
  world.goalieSaveT = -10;
  world.whistle = null;
  world.stoppage = false;
  world.faceoff = false;
  step(1);
  assert.notEqual(world.lastPasser, shotKeeper.id);

  ui.setClockMode("game");
  resetWorld();
  liveClock();
  const awayG = world.skaters.find((s) => s.kind === "goalie" && s.side === "away");
  assert.ok(awayG);
  const gameEnd = attackDir("home");
  awayG.x = gameEnd * (GOAL_LINE_X - 0.85);
  awayG.z = 0;
  awayG.vx = 0;
  awayG.vz = 0;
  awayG.yaw = faceYaw("away");
  awayG.stun = 0;
  awayG.dive = 0;
  awayG.tumble = 0;
  for (const s of world.skaters) {
    if (s.kind === "goalie") continue;
    s.x = 0;
    s.z = 8;
    s.vx = 0;
    s.vz = 0;
    s.stun = 2;
  }
  world.puck.owner = null;
  world.puck.x = gameEnd * GOAL_LINE_X - gameEnd * (CREASE_R + 0.12);
  world.puck.z = 0;
  world.puck.y = 0.08;
  world.puck.vx = gameEnd * 12;
  world.puck.vz = 0;
  world.puck.vy = 0;
  world.lastPasser = world.userId;
  world.lastPass = world.time;
  world.lastShooter = world.userId;
  world.lastShoot = world.time - 1;
  world.goalieSaveT = -10;
  step(1);
  assert.equal(world.shootout, null);
  assert.equal(world.goalieSaveT, -10);
  assert.equal(world.lastPasser, awayG.id);

  setShootoutRoll(null);
  ui.setClockMode("game");
  ui.setOtFormat("playoff");
});

test("a goalie faces the ice, and X poke-checks outside a shootout", () => {
  freshGame();
  liveClock();
  const g = world.skaters.find((s) => s.side === "home" && s.kind === "goalie");
  const attack = attackDir("home");
  world.userId = g.id;
  g.yaw = faceYaw("home") + Math.PI;
  g.vx = 0;
  g.vz = 0;
  g.dive = 0;
  g.stun = 0;
  g.tumble = 0;
  world.puck.owner = null;
  world.puck.x = g.x + attack * 8;
  world.puck.z = g.z;
  world.puck.y = 0.08;
  world.puck.vx = 0;
  world.puck.vz = 0;
  world.puck.vy = 0;
  step(40);
  const fx = -Math.sin(g.yaw);
  assert.ok(fx * attack > 0.35, `goalie looks into the net at yaw ${g.yaw}`);
  world.userId = g.id;
  world.puck.owner = null;
  world.puck.x = g.x + attack * 3;
  world.puck.z = g.z;
  world.puck.y = 0.08;
  world.puck.vx = 0;
  world.puck.vz = 0;
  setInjectedStart(true);
  setInjectedKeys(["KeyF"]);
  step(1);
  setInjectedKeys([]);
  setInjectedStart(false);
  assert.ok(g.poke > 0.2, `X did not poke poke=${g.poke} user=${world.userId}`);
  assert.equal(world.puck.owner, null);
  assert.notEqual(inferNamedPose(g, g.id), "goaliePokeCheck");
  world.puck.x = g.x + attack * 1.6;
  assert.equal(inferNamedPose(g, g.id), "goaliePokeCheck");

  const ui = useGame.getState();
  ui.setClockMode("shootout");
  setShootoutRoll(null);
  resetWorld();
  ui.setPlaying(true);
  ui.setPaused(false);
  const so = world.shootout;
  const keeper = world.skaters.find((s) => s.side === "home" && s.kind === "goalie");
  assert.ok(keeper);
  so.attempts[0].side = "away";
  so.phase = "live";
  world.userId = keeper.id;
  world.faceoff = false;
  world.stoppage = false;
  world.whistle = null;
  const dir = attackDir("home");
  world.puck.owner = null;
  world.puck.x = keeper.x + dir * 8;
  world.puck.z = keeper.z;
  world.puck.y = 0.08;
  world.puck.vx = 0;
  world.puck.vz = 0;
  world.puck.vy = 0;
  keeper.coverPose = 0.8;
  keeper.poke = 0;
  setInjectedKeys([]);
  step(1);
  setInjectedKeys(["KeyF"]);
  step(1);
  setInjectedKeys([]);
  assert.notEqual(inferNamedPose(keeper, keeper.id), "goaliePokeCheck");
  assert.equal(world.puck.owner, null);
  assert.equal(so.phase, "live");
  assert.equal(so.attempts[0].result, null);

  world.puck.owner = null;
  world.puck.x = keeper.x;
  world.puck.z = keeper.z;
  world.puck.y = 0.08;
  world.puck.vx = 0;
  world.puck.vz = 0;
  world.puck.vy = 0;
  step(1);
  setInjectedKeys(["KeyF"]);
  step(1);
  setInjectedKeys([]);
  assert.equal(so.attempts[0].result, "save");
  assert.equal(so.phase, "result");
  uiReset();
});

function uiReset() {
  setInjectedKeys([]);
  useGame.getState().setClockMode("game");
  useGame.getState().setOtFormat("playoff");
}

test("a shootout shot across the goal line counts, and play does not freeze", () => {
  freshGame();
  const ui = useGame.getState();
  ui.setClockMode("shootout");
  setShootoutRoll(null);
  resetWorld();
  ui.setPlaying(true);
  ui.setPaused(false);
  const so = world.shootout;
  const attempt = so.attempts[0];
  const attack = attempt.side === "home" ? world.homeAttack : -world.homeAttack;
  const mouth = attack * GOAL_LINE_X;
  world.puck.owner = null;
  world.puck.x = mouth - attack * 0.2;
  world.puck.y = 0.4;
  world.puck.z = 0.05;
  world.puck.vx = attack * 24;
  world.puck.vy = 0;
  world.puck.vz = 0;
  world.lastShooter = so.shooterId;
  world.lastShoot = world.time;
  step(1);
  assert.equal(world.shootout.attempts[0].result, "goal");
  assert.equal(world.whistle, "goal");
  assert.ok((world.puck.x - mouth) * attack > -0.02, `puck stopped short at ${world.puck.x}`);
  const crossedAt = world.puck.x;
  step(1);
  assert.equal(world.shootout.phase, "result");
  assert.notEqual(world.puck.x, crossedAt);

  resetWorld();
  ui.setPlaying(true);
  const live = world.shootout;
  const side = live.attempts[0].side;
  const dir = side === "home" ? world.homeAttack : -world.homeAttack;
  world.lastShooter = live.shooterId;
  world.lastShoot = world.time;
  world.goalieSaveT = world.time;
  world.puck.owner = null;
  world.puck.x = dir * 3;
  world.puck.y = 0.2;
  world.puck.z = 3.2;
  world.puck.vx = 0;
  world.puck.vy = 0;
  world.puck.vz = 0;
  step(1);
  assert.equal(world.shootout.attempts[0].result, "save");
  world.puck.vx = dir * 9;
  world.puck.vz = 0;
  const held = world.puck.x;
  step(1);
  assert.equal(world.shootout.phase, "result");
  assert.ok(Math.abs(world.puck.x - held) > 0.04, `puck froze at ${world.puck.x}`);

  const cpu = world.skaters.find((s) => s.side === "away" && s.kind !== "goalie" && s.id !== world.shootout.shooterId);
  const home = world.skaters.find((s) => s.side === "home" && s.kind !== "goalie" && s.id !== world.shootout.shooterId);
  assert.ok(cpu);
  assert.ok(home);
  assert.equal(shootoutSkaterHidden(cpu.id), true);
  assert.equal(shootoutSkaterHidden(home.id), true);
  world.replay = true;
  assert.equal(shootoutSkaterHidden(cpu.id), true);
  assert.equal(shootoutSkaterHidden(home.id), true);
  assert.equal(shootoutSkaterHidden(world.shootout.shooterId), false);
  const staleShooter = world.shootout.shooterId;
  world.shootout.shooterId = cpu.id;
  assert.equal(shootoutSkaterHidden(cpu.id), true);
  assert.equal(shootoutSkaterHidden(staleShooter), false);
  world.shootout.shooterId = staleShooter;
  const spare = world.skaters.find((s) => s.kind !== "goalie" && s.id !== world.shootout.shooterId);
  const before = world.skaters.length;
  let overflowId = -1;
  for (let n = 0; n < 20; n++) {
    const id = world.skaters.length;
    world.skaters.push({ ...spare, id, number: 500 + n });
    if (shootoutBenchOverflow(id)) overflowId = id;
  }
  assert.ok(overflowId >= 0);
  assert.equal(shootoutSkaterHidden(overflowId), true);
  world.skaters.length = before;
  const saveLook = shootoutFocusLook();
  const saveSide = world.shootout.attempts[0].side === "home" ? "away" : "home";
  const saveGoalie = world.skaters.find((s) => s.side === saveSide && s.kind === "goalie");
  assert.ok(saveLook && saveGoalie);
  assert.equal(saveLook.x, saveGoalie.x);
  assert.equal(saveLook.z, saveGoalie.z);
  world.shootout.attempts[0].result = "goal";
  const goalLook = shootoutFocusLook();
  const scorer = world.skaters[world.shootout.shooterId];
  assert.ok(goalLook && scorer);
  assert.equal(goalLook.x, scorer.x);
  assert.equal(goalLook.z, scorer.z);
  world.shootout.phase = "done";
  world.shootout.attempts = [
    { side: "home", number: 8, result: "goal" },
    { side: "away", number: 9, result: "save" },
  ];
  const winLook = shootoutFocusLook();
  const homeGoalie = world.skaters.find((s) => s.side === "home" && s.kind === "goalie");
  assert.ok(winLook && homeGoalie);
  assert.equal(winLook.x, homeGoalie.x);
  assert.equal(winLook.z, homeGoalie.z);
  world.shootout.attempts = [
    { side: "away", number: 9, result: "save" },
    { side: "home", number: 8, result: "goal" },
  ];
  const goalWin = shootoutFocusLook();
  const homeSkater = world.skaters.find((s) => s.side === "home" && s.kind !== "goalie");
  assert.ok(goalWin && homeSkater);
  assert.equal(goalWin.x, homeSkater.x);
  assert.equal(goalWin.z, homeSkater.z);
  world.replay = false;

  setShootoutRoll(null);
  ui.setClockMode("game");
  ui.setOtFormat("playoff");
});

test("a shootout clears a scored-on goalie rage", () => {
  reachRegOt();
  const homeG = world.skaters.find((s) => s.side === "home" && s.kind === "goalie");
  const awayG = world.skaters.find((s) => s.side === "away" && s.kind === "goalie");
  const skater = world.skaters.find((s) => s.kind !== "goalie");
  assert.ok(homeG && awayG && skater);
  world.userId = skater.id;
  homeG.celebrate = 2;
  homeG.coverPose = 1;
  homeG.smashKind = 0;
  homeG.dive = 0;
  homeG.tumble = 0;
  homeG.struck = 0;
  awayG.celebrate = 1.5;
  awayG.coverPose = 0.8;
  world.whistle = "goal";
  world.goalSide = "away";
  world.stoppage = true;
  world.stoppageT = 2;
  assert.equal(scoredOnGoalieRagePose(homeG), "goalieRage1");
  homeG.smashKind = 1;
  assert.equal(inferNamedPose(homeG, homeG.id), "goalieRage1");
  expirePeriod();
  assert.ok(world.shootout);
  assert.equal(homeG.celebrate, 0);
  assert.equal(homeG.coverPose, 0);
  assert.equal(homeG.smash, 0);
  assert.equal(homeG.smashKind, 0);
  assert.equal(homeG.smashHit, 0);
  assert.equal(awayG.celebrate, 0);
  assert.equal(awayG.coverPose, 0);
  world.whistle = "goal";
  world.goalSide = "away";
  world.stoppage = true;
  world.stoppageT = 2;
  homeG.smashKind = 1;
  world.replay = true;
  assert.equal(scoredOnGoalieRagePose(homeG), null);
  assert.notEqual(inferNamedPose(homeG, homeG.id), "goalieRage1");
  assert.notEqual(inferNamedPose(homeG, homeG.id), "goalieRage2");
  world.shootout = null;
  world.replay = false;
  world.userId = skater.id;
  homeG.smashKind = 0;
  assert.equal(scoredOnGoalieRagePose(homeG), "goalieRage1");
  useGame.getState().setOtFormat("playoff");
  useGame.getState().setWhistle(null);
  useGame.getState().setGoalSide(null);
});

test("shootout replay keeps bench skaters off the ice", () => {
  freshGame();
  const ui = useGame.getState();
  ui.setClockMode("shootout");
  ui.setInstantReplay(false);
  setShootoutRoll(null);
  resetWorld();
  ui.setPlaying(true);
  ui.setPaused(false);
  for (let i = 0; i < 30; i++) step(1);
  const extras = () =>
    world.skaters.filter((s) => s.kind !== "goalie" && s.id !== world.shootout.shooterId);
  assert.ok(extras().length > 0);
  for (const s of extras()) assert.ok(s.z < -RINK_W / 2, `live bench z ${s.z}`);
  const shooter = world.skaters[world.shootout.shooterId];
  assert.ok(shooter && Math.abs(shooter.z) < RINK_W / 2);
  for (const s of extras()) {
    s.x = 0;
    s.z = 0;
  }
  assert.equal(beginPauseReplay(), true);
  for (let i = 0; i < 8; i++) step(1);
  assert.equal(world.replay, true);
  assert.equal(world.replayKind, "pause");
  for (const s of extras()) {
    assert.ok(s.z < -RINK_W / 2, `replay bench z ${s.z}`);
    assert.equal(shootoutSkaterHidden(s.id), true, `replay shows ${s.id}`);
  }
  const liveShooter = world.shootout.shooterId;
  const parked = extras()[0];
  assert.ok(parked);
  world.shootout.shooterId = parked.id;
  assert.equal(shootoutSkaterHidden(liveShooter), false);
  world.shootout.shooterId = liveShooter;
  for (const s of world.skaters) {
    if (s.kind !== "goalie") continue;
    assert.ok(Math.abs(s.z) < RINK_W / 2, `goalie z ${s.z}`);
  }
  assert.ok(Math.abs(world.skaters[world.shootout.shooterId].z) < RINK_W / 2);
  stopPauseReplay();
  setShootoutRoll(null);
  ui.setClockMode("game");
  ui.setOtFormat("playoff");
});

test("shootout replay shows a loose-puck shooter when the live shooterId is stale", () => {
  freshGame();
  const ui = useGame.getState();
  ui.setClockMode("shootout");
  setShootoutRoll(null);
  resetWorld();
  ui.setPlaying(true);
  ui.setPaused(false);
  step(5);
  const so = world.shootout;
  const shooter = world.skaters[so.shooterId];
  const other = world.skaters.find((s) => s.kind !== "goalie" && s.id !== shooter.id);
  assert.ok(shooter && other);
  const attack = shooter.side === "home" ? world.homeAttack : -world.homeAttack;
  shooter.x = attack * (GOAL_LINE_X - 4);
  shooter.z = 0.2;
  world.puck.owner = null;
  world.puck.x = shooter.x + attack * 1.5;
  world.puck.z = 0.05;
  world.puck.vx = attack * 10;
  world.puck.vz = 0;
  world.puck.vy = 0;
  world.lastShooter = shooter.id;
  for (const s of world.skaters) {
    if (s.kind === "goalie" || s.id === shooter.id) continue;
    s.z = -RINK_W / 2 - 2.4;
  }
  so.shooterId = other.id;
  world.replay = true;
  assert.equal(shootoutSkaterHidden(shooter.id), false);
  assert.equal(shootoutSkaterHidden(other.id), true);
  assert.equal(shootoutBenchOverflow(shooter.id), false);
  world.replay = false;
  setShootoutRoll(null);
  ui.setClockMode("game");
  ui.setOtFormat("playoff");
});

test("a fast shootout shot stops on the net mesh", () => {
  freshGame();
  const ui = useGame.getState();
  ui.setClockMode("shootout");
  setShootoutRoll(null);
  resetWorld();
  ui.setPlaying(true);
  ui.setPaused(false);
  const so = world.shootout;
  const attempt = so.attempts[0];
  const attack = attempt.side === "home" ? world.homeAttack : -world.homeAttack;
  const mouth = attack * GOAL_LINE_X;
  world.puck.owner = null;
  world.puck.x = mouth - attack * 0.15;
  world.puck.y = 0.55;
  world.puck.z = 0.2;
  world.puck.vx = attack * 90;
  world.puck.vy = 0;
  world.puck.vz = 0;
  world.lastShooter = so.shooterId;
  world.lastShoot = world.time;
  step(1);
  const past = (world.puck.x - mouth) * attack;
  assert.ok(past < GOAL_D + 0.2, `puck tunneled ${past.toFixed(2)} m past the goal line`);
  assert.ok(past > -0.08, `puck left the net at ${past.toFixed(2)}`);
  step(8);
  const later = (world.puck.x - mouth) * attack;
  assert.ok(later < GOAL_D + 0.2, `puck kept going through at ${later.toFixed(2)}`);
  setShootoutRoll(null);
  ui.setClockMode("game");
  ui.setOtFormat("playoff");
});

test("a goalie touch followed by a skater touch misses, and a pad rebound can still score", () => {
  freshGame();
  const ui = useGame.getState();
  ui.setClockMode("shootout");
  setShootoutRoll(null);
  resetWorld();
  ui.setPlaying(true);
  ui.setPaused(false);
  const so = world.shootout;
  const attempt = so.attempts[0];
  const attack = attempt.side === "home" ? world.homeAttack : -world.homeAttack;
  const mouth = attack * GOAL_LINE_X;
  const skater = world.skaters.find((s) => s.kind !== "goalie" && s.id !== so.shooterId);
  assert.ok(skater);
  world.time = 2;
  world.goalieSaveT = 1;
  world.lastShooter = skater.id;
  world.lastShoot = 2;
  world.lastPasser = null;
  world.lastPass = -10;
  world.puck.owner = null;
  world.puck.x = mouth - attack * 0.2;
  world.puck.y = 0.35;
  world.puck.z = 0.05;
  world.puck.vx = attack * 24;
  world.puck.vy = 0;
  world.puck.vz = 0;
  const home = ui.homeScore;
  const away = ui.awayScore;
  step(1);
  assert.equal(attempt.result, "save");
  assert.notEqual(world.whistle, "goal");
  assert.equal(useGame.getState().homeScore, home);
  assert.equal(useGame.getState().awayScore, away);

  resetWorld();
  ui.setPlaying(true);
  const live = world.shootout;
  const side = live.attempts[0].side;
  const dir = side === "home" ? world.homeAttack : -world.homeAttack;
  const line = dir * GOAL_LINE_X;
  world.time = 2;
  world.goalieSaveT = 1;
  world.lastShooter = live.shooterId;
  world.lastShoot = 0.4;
  world.lastPasser = null;
  world.lastPass = -10;
  world.puck.owner = null;
  world.puck.x = line - dir * 0.2;
  world.puck.y = 0.35;
  world.puck.z = 0.05;
  world.puck.vx = dir * 24;
  world.puck.vy = 0;
  world.puck.vz = 0;
  step(1);
  assert.equal(live.attempts[0].result, "goal");
  setShootoutRoll(null);
  ui.setClockMode("game");
  ui.setOtFormat("playoff");
});

test("a goalie who has the puck fails the shootout attempt immediately and can still shoot", () => {
  freshGame();
  const ui = useGame.getState();
  ui.setClockMode("shootout");
  setShootoutRoll(null);
  resetWorld();
  ui.setPlaying(true);
  ui.setPaused(false);
  const so = world.shootout;
  const goalie = world.skaters.find((s) => s.side === "home" && s.kind === "goalie");
  assert.ok(goalie);
  so.attempts[0].side = "away";
  so.phase = "live";
  world.userId = goalie.id;
  world.puck.owner = goalie.id;
  world.puck.x = goalie.x;
  world.puck.z = goalie.z;
  world.puck.y = 0.08;
  world.puck.vx = 0;
  world.puck.vz = 0;
  world.puck.vy = 0;
  world.lastPass = -10;
  world.lastShoot = -10;
  setInjectedKeys([]);
  step(1);
  assert.equal(so.attempts[0].result, "save");
  assert.equal(so.phase, "result");
  assert.equal(world.puck.owner, goalie.id);
  world.lastShoot = -10;
  world.faceoff = false;
  setInjectedKeys(["KeyF"]);
  step(1);
  assert.equal(so.phase, "result", "press keeps the failed attempt");
  assert.equal(world.puck.owner, goalie.id);
  setInjectedKeys([]);
  step(1);
  assert.notEqual(world.puck.owner, goalie.id, "shot after the fail");
  assert.ok(Math.hypot(world.puck.vx, world.puck.vz) > 1, `shot speed ${world.puck.vx},${world.puck.vz}`);
  assert.equal(so.attempts[0].result, "save");
  assert.equal(so.phase, "result");

  resetWorld();
  ui.setPlaying(true);
  const sauce = world.shootout;
  const sauceG = world.skaters.find((s) => s.side === "home" && s.kind === "goalie");
  assert.ok(sauceG);
  sauce.attempts[0].side = "away";
  sauce.phase = "live";
  world.userId = sauceG.id;
  world.puck.owner = sauceG.id;
  world.puck.x = sauceG.x;
  world.puck.z = sauceG.z;
  world.puck.y = 0.08;
  world.puck.vx = 0;
  world.puck.vz = 0;
  world.puck.vy = 0;
  world.lastPass = -10;
  world.lastShoot = -10;
  setInjectedKeys([]);
  step(1);
  assert.equal(sauce.attempts[0].result, "save");
  assert.equal(sauce.phase, "result");
  setInjectedKeys(["KeyE", "KeyR"]);
  step(1);
  assert.equal(world.puck.owner, sauceG.id);
  setInjectedKeys(["KeyR"]);
  step(1);
  setInjectedKeys([]);
  assert.equal(world.lastPasser, sauceG.id, "saucer after the fail");
  assert.notEqual(world.puck.owner, sauceG.id);
  assert.ok(world.puck.vy > 0.4, `saucer vy ${world.puck.vy}`);
  assert.equal(sauce.attempts[0].result, "save");

  resetWorld();
  ui.setPlaying(true);
  const pass = world.shootout;
  const passG = world.skaters.find((s) => s.side === "home" && s.kind === "goalie");
  assert.ok(passG);
  pass.attempts[0].side = "away";
  pass.phase = "live";
  world.userId = passG.id;
  world.puck.owner = passG.id;
  world.puck.x = passG.x;
  world.puck.z = passG.z;
  world.puck.y = 0.08;
  world.puck.vx = 0;
  world.puck.vz = 0;
  world.puck.vy = 0;
  world.lastPass = -10;
  world.lastShoot = -10;
  setInjectedKeys([]);
  step(1);
  assert.equal(pass.attempts[0].result, "save");
  setInjectedKeys(["KeyE"]);
  step(1);
  assert.equal(world.puck.owner, passG.id);
  setInjectedKeys([]);
  step(1);
  assert.equal(world.lastPasser, passG.id, "pass after the fail");
  assert.notEqual(world.puck.owner, passG.id);
  assert.equal(pass.attempts[0].result, "save");

  setShootoutRoll(null);
  ui.setClockMode("game");
  ui.setOtFormat("playoff");
});

test("a shootout goalie can shoot and saucer with the puck", () => {
  freshGame();
  const ui = useGame.getState();
  ui.setClockMode("shootout");
  setShootoutRoll(null);
  resetWorld();
  ui.setPlaying(true);
  ui.setPaused(false);
  const so = world.shootout;
  const goalie = world.skaters.find((s) => s.side === "home" && s.kind === "goalie");
  assert.ok(goalie);
  so.attempts[0].side = "away";
  world.userId = goalie.id;
  world.puck.owner = goalie.id;
  world.puck.x = goalie.x;
  world.puck.z = goalie.z;
  world.puck.y = 0.08;
  world.puck.vx = 0;
  world.puck.vz = 0;
  world.puck.vy = 0;
  world.lastPass = -10;
  world.lastShoot = -10;
  setInjectedKeys(["KeyF"]);
  step(1);
  setInjectedKeys([]);
  step(1);
  assert.notEqual(world.puck.owner, goalie.id, "X did not shoot");
  assert.ok(Math.hypot(world.puck.vx, world.puck.vz) > 1, `shot speed ${world.puck.vx},${world.puck.vz}`);

  resetWorld();
  ui.setPlaying(true);
  const live = world.shootout;
  const keeper = world.skaters.find((s) => s.side === "home" && s.kind === "goalie");
  assert.ok(keeper);
  live.attempts[0].side = "away";
  world.userId = keeper.id;
  world.puck.owner = keeper.id;
  world.puck.x = keeper.x;
  world.puck.z = keeper.z;
  world.puck.y = 0.08;
  world.puck.vx = 0;
  world.puck.vz = 0;
  world.puck.vy = 0;
  world.lastPass = -10;
  world.lastShoot = -10;
  setInjectedKeys(["KeyE", "KeyR"]);
  step(1);
  setInjectedKeys(["KeyR"]);
  step(1);
  setInjectedKeys([]);
  assert.equal(world.lastPasser, keeper.id, "Select did not saucer");
  assert.notEqual(world.puck.owner, keeper.id);
  assert.ok(world.puck.vy > 0.4, `saucer vy ${world.puck.vy}`);
  setShootoutRoll(null);
  ui.setClockMode("game");
  ui.setOtFormat("playoff");
});

test("shootout rounds are 3, 5, or 7 and still end early", () => {
  const shot = (side, result) => ({ side, number: 1, result });
  const pair = [];
  for (let i = 0; i < 3; i++) {
    pair.push(shot("home", i === 0 ? "goal" : "save"));
    pair.push(shot("away", "save"));
  }
  assert.equal(shootoutStillGoing(pair, 3), false);
  assert.equal(shootoutStillGoing(pair, 5), true);
  assert.equal(shootoutStillGoing(pair, 7), true);
  assert.equal(shootoutColumns(pair, 5).home.length, 5);
  assert.equal(shootoutColumns(pair, 7).away.length, 7);
  const tied = [];
  for (let i = 0; i < 10; i++) tied.push(shot(i % 2 === 0 ? "home" : "away", "save"));
  assert.equal(shootoutStillGoing(tied, 5), true);
  assert.equal(shootoutStillGoing([...tied, shot("home", "goal")], 5), true);
  assert.equal(shootoutStillGoing([...tied, shot("home", "goal"), shot("away", "save")], 5), false);

  freshGame();
  const ui = useGame.getState();
  assert.equal(ui.shootoutRounds, 3);
  ui.setShootoutRounds(9);
  assert.equal(useGame.getState().shootoutRounds, 3);
  assert.equal(localStorage.getItem("hfb-shootout-rounds"), "3");
  ui.setShootoutRounds(5);
  assert.equal(useGame.getState().shootoutRounds, 5);
  ui.setClockMode("shootout");
  const script = [true, false, true, false];
  let roll = 0;
  setShootoutRoll(() => script[roll++] ?? false);
  resetWorld();
  ui.setPlaying(true);
  ui.setPaused(false);
  assert.equal(world.shootout.rounds, 5);
  assert.equal(useGame.getState().shootout.rounds, 5);
  assert.equal(shootoutColumns(useGame.getState().shootout.attempts, 5).home.length, 5);
  assert.equal(seriesShootoutRounds("shootout", 7), 7);
  assert.equal(seriesShootoutRounds("game", 7), 3);
  assert.equal(seriesShootoutRounds("roller", 5), 3);
  assert.equal(seriesShootoutRounds("scrimmage", 7), 3);
  let guard = 0;
  while ((world.shootout?.attempts.filter((a) => a.result).length ?? 0) < 4 && guard < 800) {
    step(1);
    guard++;
  }
  assert.equal(world.shootout.attempts.filter((a) => a.result).length, 4);
  assert.equal(world.periodOver, false);
  assert.notEqual(world.shootout.phase, "done");
  ui.setShootoutRounds(7);
  ui.setClockMode("game");
  ui.setOtFormat("reg");
  ui.setHomeScore(1);
  ui.setAwayScore(1);
  ui.setPeriod(GAME_PERIODS + 1);
  world.period = GAME_PERIODS + 1;
  world.shootout = null;
  world.periodEndT = 0;
  world.periodClock = 0.01;
  liveClock();
  step(1);
  assert.equal(world.shootout.rounds, 3);
  assert.equal(useGame.getState().shootout.rounds, 3);
  assert.equal(useGame.getState().shootoutRounds, 7);

  ui.setClockMode("roller");
  ui.setRollerOtFormat("reg");
  ui.setHomeScore(0);
  ui.setAwayScore(0);
  ui.setPeriod(ROLLER_PERIODS + 1);
  world.period = ROLLER_PERIODS + 1;
  world.shootout = null;
  world.periodOver = false;
  world.periodEndT = 0;
  world.periodClock = 0.01;
  liveClock();
  step(1);
  assert.equal(world.shootout.rounds, 3);
  assert.equal(useGame.getState().shootout.rounds, 3);

  ui.setShootoutRounds(3);
  setShootoutRoll(null);
  ui.setClockMode("game");
  ui.setOtFormat("playoff");
  ui.setRollerOtFormat("reg");
});

test("a user shootout goal stays open for 3 seconds, and a win still dives and checks", () => {
  freshGame();
  const ui = useGame.getState();
  ui.setClockMode("shootout");
  ui.setCheckRefs(true);
  ui.setCheckGoalies(true);
  setShootoutRoll(null);
  resetWorld();
  ui.setPlaying(true);
  ui.setPaused(false);
  const so = world.shootout;
  const home = world.skaters.find((s) => s.side === "home" && s.kind !== "goalie");
  assert.ok(home);
  so.attempts[0].side = "home";
  so.shooterId = home.id;
  world.userId = home.id;
  const attack = world.homeAttack;
  home.x = 0;
  home.z = 0;
  home.vx = 0;
  home.vz = 0;
  so.backAlong = home.x * attack;
  const mouth = attack * GOAL_LINE_X;
  parkNets();
  world.goalieShot = "score";
  world.puck.owner = null;
  world.puck.x = mouth - attack * 0.2;
  world.puck.y = 0.35;
  world.puck.z = 0.05;
  world.puck.vx = attack * 24;
  world.puck.vy = 0;
  world.puck.vz = 0;
  world.lastShooter = home.id;
  world.lastShoot = world.time;
  world.goalieSaveT = -10;
  step(1);
  assert.equal(so.attempts[0].result, "goal");
  assert.equal(so.phase, "result");
  assert.equal(world.whistle, "goal");
  assert.ok(world.goalTicker <= 2 && world.goalTicker > 1.5, `cheer ${world.goalTicker}`);

  const benched = world.skaters.find((s) => s.kind !== "goalie" && s.id !== home.id);
  assert.ok(benched);
  const benchZ = benched.z;
  assert.ok(benchZ < -RINK_W / 2, `bench z ${benchZ}`);

  world.camFx = 1;
  world.camFz = 0;
  world.camRx = 0;
  world.camRz = 1;
  const x0 = home.x;
  const z0 = home.z;
  setInjectedKeys(["KeyW"]);
  step(20);
  setInjectedKeys([]);
  assert.ok(Math.hypot(home.x - x0, home.z - z0) > 0.2, `user stayed at ${home.x},${home.z}`);
  assert.equal(so.phase, "result");
  assert.ok(benched.z < -RINK_W / 2, `left the bench at ${benched.z}`);

  home.dive = 0;
  setInjectedKeys(["ShiftLeft"]);
  step(1);
  setInjectedKeys([]);
  assert.ok(home.dive > 0.4, `dive ${home.dive}`);

  const goalie = world.skaters.find((s) => s.side === "away" && s.kind === "goalie");
  assert.ok(goalie);
  home.dive = 0;
  home.hit = 0;
  home.x = goalie.x - 0.6;
  home.z = goalie.z;
  home.yaw = Math.atan2(-(goalie.x - home.x), -(goalie.z - home.z));
  goalie.struck = 0;
  setInjectedKeys(["KeyQ"]);
  step(1);
  setInjectedKeys([]);
  step(1);
  assert.ok(goalie.struck > 0.2, `goalie struck ${goalie.struck}`);
  assert.equal(inferNamedPose(goalie, goalie.id), "goalieGetUp");

  const ref = world.ref;
  home.hit = 0;
  home.x = ref.x - 0.6;
  home.z = ref.z;
  home.yaw = Math.atan2(-(ref.x - home.x), -(ref.z - home.z));
  ref.struck = 0;
  setInjectedKeys(["KeyQ"]);
  step(1);
  setInjectedKeys([]);
  assert.ok(ref.struck > 0.2, `ref struck ${ref.struck}`);
  assert.equal(so.phase, "result");
  assert.ok(benched.z < -RINK_W / 2, `pile pulled ${benched.z}`);

  let guard = 0;
  while (so.phase === "result" && guard < 220) {
    step(1);
    guard++;
  }
  assert.ok(guard >= 100, `celebration ended after ${guard} frames`);
  assert.notEqual(so.phase, "result");

  const script = [true, false, true, false];
  let roll = 0;
  setShootoutRoll(() => script[roll++] ?? false);
  resetWorld();
  ui.setPlaying(true);
  guard = 0;
  while (!world.periodOver && guard < 2500) {
    step(1);
    guard++;
  }
  assert.equal(world.shootout.phase, "done");
  const user = world.skaters[world.shootout.shooterId];
  assert.ok(user && user.kind !== "goalie");
  world.userId = user.id;
  user.dive = 0;
  user.x = 0;
  user.z = 0;
  setInjectedKeys(["ShiftLeft"]);
  step(1);
  setInjectedKeys([]);
  assert.ok(user.dive > 0.4, `win dive ${user.dive}`);
  const foe = world.skaters.find((s) => s.side === "away" && s.kind === "goalie");
  assert.ok(foe);
  user.dive = 0;
  user.hit = 0;
  user.x = foe.x - 0.6;
  user.z = foe.z;
  user.yaw = Math.atan2(-(foe.x - user.x), -(foe.z - user.z));
  foe.struck = 0;
  setInjectedKeys(["KeyQ"]);
  step(1);
  setInjectedKeys([]);
  assert.ok(foe.struck > 0.2, `win check ${foe.struck}`);
  assert.equal(inferNamedPose(foe, foe.id), "goalieGetUp");

  ui.setClockMode("game");
  user.dive = 0;
  setInjectedKeys(["ShiftLeft"]);
  step(1);
  setInjectedKeys([]);
  assert.ok(user.dive > 0.4, `game win dive ${user.dive}`);

  setShootoutRoll(null);
  ui.setClockMode("game");
  ui.setOtFormat("playoff");
});

test("a missed shootout attempt cheers the defending fans for 2 seconds", () => {
  freshGame();
  const ui = useGame.getState();
  ui.setClockMode("shootout");
  setShootoutRoll(() => false);
  resetWorld();
  ui.setPlaying(true);
  ui.setPaused(false);
  let guard = 0;
  while (world.shootout?.attempts[0]?.result !== "save" && guard < 400) {
    step(1);
    guard++;
  }
  const attempt = world.shootout.attempts[0];
  const defending = attempt.side === "home" ? "away" : "home";
  assert.equal(attempt.result, "save");
  assert.equal(world.whistle, null);
  assert.equal(world.goalSide, defending);
  assert.equal(useGame.getState().goalSide, defending);
  assert.ok(world.goalTicker > 1.5 && world.goalTicker <= 2, `save cheer ${world.goalTicker}`);
  setShootoutRoll(null);
  ui.setClockMode("game");
  ui.setOtFormat("playoff");
});

test("roller defaults to regular overtime and playoff overtime keeps going", () => {
  freshRoller();
  assert.equal(useGame.getState().rollerOtFormat, "reg");
  useGame.getState().setHomeScore(0);
  useGame.getState().setAwayScore(0);
  world.period = 2;
  useGame.getState().setPeriod(2);
  expirePeriod();
  assert.equal(world.periodOver, false);
  assert.equal(useGame.getState().periodBreak, 2);
  drainPeriodBreak();
  assert.equal(world.period, 3);
  assert.equal(world.periodClock, REG_OT_SECONDS);
  assert.equal(useGame.getState().liveHome.d, 1);
  assert.equal(useGame.getState().liveHome.o, 2);
  assert.equal(useGame.getState().liveHome.g, 1);
  assert.equal(useGame.getState().liveAway.d, 1);
  assert.equal(useGame.getState().liveAway.o, 2);
  assert.equal(useGame.getState().homeLineup.d, 1);

  crossNet(world.homeAttack);
  assert.equal(world.whistle, "goal");
  assert.equal(world.periodOver, false);
  let scored = 0;
  while (!world.periodOver && scored < 500) {
    step(1);
    scored++;
  }
  assert.equal(world.periodOver, true);
  assert.equal(world.shootout, null);

  freshRoller();
  useGame.getState().setHomeScore(0);
  useGame.getState().setAwayScore(0);
  world.period = 2;
  useGame.getState().setPeriod(2);
  expirePeriod();
  drainPeriodBreak();
  useGame.getState().setHomeScore(0);
  useGame.getState().setAwayScore(0);
  expirePeriod();
  assert.ok(world.shootout);
  assert.equal(world.periodOver, false);
  setShootoutRoll(null);

  freshRoller();
  useGame.getState().setRollerOtFormat("playoff");
  useGame.getState().setHomeScore(1);
  useGame.getState().setAwayScore(1);
  world.period = 2;
  useGame.getState().setPeriod(2);
  expirePeriod();
  assert.equal(useGame.getState().periodBreak, 2);
  drainPeriodBreak();
  assert.equal(world.period, 3);
  assert.equal(world.periodClock, 18 * 60);
  assert.equal(useGame.getState().liveHome.d, 1);
  assert.equal(world.shootout, null);
  useGame.getState().setRollerOtFormat("reg");
});

function parkNets() {
  for (const s of world.skaters) {
    if (s.kind !== "goalie") continue;
    s.x = 0;
    s.z = 18;
    s.vx = 0;
    s.vz = 0;
    s.stun = 30;
  }
}

function crossNet(side) {
  parkNets();
  const mouth = side * GOAL_LINE_X;
  world.goalieShot = "score";
  world.lastShoot = -10;
  world.lastShooter = null;
  world.puck.owner = null;
  world.puck.x = mouth - side * 0.01;
  world.puck.z = 0;
  world.puck.y = 0.2;
  world.puck.vx = side * 2;
  world.puck.vz = 0;
  world.puck.vy = 0;
  world.faceoff = false;
  world.faceoffPhase = "live";
  world.stoppage = false;
  world.whistle = null;
  world.periodOver = false;
  world.replay = false;
  useGame.getState().setOffsides(false);
  useGame.getState().setWhistle(null);
  useGame.getState().setPeriodOver(false);
  useGame.getState().setPlaying(true);
  useGame.getState().setPaused(false);
  step(1);
}

test("a regulation goal still faces off, and an overtime goal ends the match", () => {
  freshGame();
  useGame.getState().setHomeScore(0);
  useGame.getState().setAwayScore(0);
  world.period = 3;
  useGame.getState().setPeriod(3);
  world.periodClock = 600;
  useGame.getState().setPeriodClock(600);
  liveClock();
  world.periodClock = 600;
  crossNet(world.homeAttack);
  assert.equal(world.whistle, "goal");
  assert.equal(world.periodOver, false);
  assert.equal(useGame.getState().homeScore, 1);
  let guard = 0;
  while (!world.faceoff && guard < 500) {
    step(1);
    guard++;
  }
  assert.equal(world.faceoff, true);
  assert.equal(world.periodOver, false);
  assert.equal(world.period, 3);
  assert.equal(useGame.getState().homeScore, 1);
  assert.equal(useGame.getState().awayScore, 0);

  freshGame();
  useGame.getState().setHomeScore(1);
  useGame.getState().setAwayScore(1);
  world.period = 4;
  useGame.getState().setPeriod(4);
  world.homeAttack = -1;
  world.periodClock = 480;
  useGame.getState().setPeriodClock(480);
  liveClock();
  world.period = 4;
  world.periodClock = 480;
  const before = world.periodClock;
  crossNet(world.homeAttack);
  assert.equal(world.whistle, "goal");
  assert.equal(world.periodOver, false);
  assert.equal(world.faceoff, false);
  assert.equal(useGame.getState().homeScore, 2);
  assert.equal(useGame.getState().awayScore, 1);
  assert.equal(world.period, 4);
  guard = 0;
  while (!world.periodOver && guard < 500) {
    step(1);
    guard++;
    assert.equal(world.faceoff, false);
  }
  assert.equal(world.periodOver, true);
  assert.equal(useGame.getState().periodOver, true);
  assert.equal(world.faceoff, false);
  assert.equal(world.whistle, null);
  assert.equal(world.stoppage, false);
  assert.equal(world.period, 4);
  assert.equal(useGame.getState().period, 4);
  assert.ok(world.periodClock > 400, `ot clock cleared to ${world.periodClock}`);
  assert.ok(Math.abs(world.periodClock - before) < 1, `ot clock ran during the goal ${world.periodClock}`);
  assert.equal(useGame.getState().paused, false);
  const user = world.skaters[world.userId];
  assert.ok(user.celebrate > 8, `celebrate ${user.celebrate}`);
  const away = world.skaters.find((s) => s.side === "away" && s.kind !== "goalie");
  assert.equal(away.celebrate, 0);
  resetPlayFrame();
  playFrames(719);
  assert.equal(useGame.getState().paused, false);
  assert.equal(world.periodOver, true);
  playFrames(1);
  assert.equal(useGame.getState().paused, false);
  assert.equal(world.periodOver, false);
  assert.equal(world.period, 1);
  assert.equal(useGame.getState().homeScore, 0);
  assert.equal(useGame.getState().awayScore, 0);

  freshGame();
  useGame.getState().setHomeScore(0);
  useGame.getState().setAwayScore(0);
  world.period = 5;
  useGame.getState().setPeriod(5);
  world.periodClock = 900;
  liveClock();
  world.period = 5;
  world.periodClock = 900;
  crossNet(-world.homeAttack);
  assert.equal(useGame.getState().awayScore, 1);
  assert.equal(world.whistle, "goal");
  assert.equal(world.periodOver, false);
  step(10);
  setInjectedKeys(["Space"]);
  step(3);
  setInjectedKeys([]);
  step(1);
  assert.equal(world.periodOver, true);
  assert.equal(world.faceoff, false);
  assert.equal(world.period, 5);
  assert.equal(useGame.getState().homeScore, 0);
  assert.equal(useGame.getState().awayScore, 1);
});
