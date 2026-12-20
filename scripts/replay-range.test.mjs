/**
 * Pause-replay range marks are export-only.
 * Two marks bound a download. A later mark replaces the nearer one,
 * or the earlier one when the distances match. Scrub and lock stay put.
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
if (typeof globalThis.navigator !== "object" || globalThis.navigator === null) globalThis.navigator = {};
Object.defineProperty(globalThis.navigator, "getGamepads", {
  configurable: true,
  value: () => [],
});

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
const formations = await server.ssrLoadModule("/src/game/formationLibrary.ts");
const uniforms = await server.ssrLoadModule("/src/game/uniforms.ts");
const {
  resetWorld,
  stepSim,
  world,
  beginPauseReplay,
  stopPauseReplay,
  seekReplay,
  replayFootagePct,
  toggleReplayFrameLock,
  replayFrameLocked,
  exportReplayFrame,
  markReplayRange,
  exportReplayRange,
  replayRangeMarkPcts,
  setSimSeed,
  clearSimSeed,
  simSeedNow,
} = sim;
const { useGame } = store;
const { setInjectedKeys } = input;
const { parseFormationJson } = formations;
const { kitById } = uniforms;

const DT = 1 / 60;

function bootReplay() {
  useGame.getState().setClockMode("practice");
  useGame.getState().setPlaying(true);
  useGame.getState().setPaused(false);
  resetWorld();
  useGame.getState().setPlaying(true);
  useGame.getState().setPaused(false);
  world.faceoff = false;
  world.faceoffPhase = "live";
  world.stoppage = false;
  world.whistle = null;
  world.puck.owner = null;
  world.puck.vx = 3;
  world.puck.vz = 0;
  setInjectedKeys([]);
  for (let i = 0; i < 40; i++) stepSim(DT);
  useGame.getState().setPaused(true);
  if (!beginPauseReplay()) throw new Error("replay did not start");
  world.replayPlaying = false;
  seekReplay(1);
  const maxT = world.replayT;
  const last = Math.floor(maxT * 60);
  assert.ok(last >= 8, `replay too short (${last})`);
  return { maxT, last };
}

function shownFrame() {
  return Math.max(0, Math.floor(world.replayT * 60));
}

const PUCK_BASE = ["owner", "x", "y", "z"];
const PUCK_SPEED = ["vx", "vy", "vz"];
const PUCK_EXTRA = ["lastBounceAt", "mesh"];
const PLAYER_BASE = ["hitbox", "id", "index", "kind", "number", "side", "x", "yaw", "z"];
const PLAYER_EXTRA = [
  "goalieDecision",
  "pose",
  "crossfade",
  "stride",
  "vx",
  "vz",
  "aiTarget",
  "aiInterceptT",
  "aiInterceptPos",
  "burstRequested",
  "burstActive",
  "effort",
  "role",
  "lane",
  "claimRadius",
  "canClaim",
  "decisionReason",
  "maxSpeed",
  "currentAccel",
  "formationSlot",
];

function assertExportKeys(obj, required, optional) {
  const keys = Object.keys(obj);
  for (const key of required) assert.ok(keys.includes(key), `missing ${key}`);
  const allowed = new Set([...required, ...optional]);
  for (const key of keys) assert.ok(allowed.has(key), `unexpected ${key}`);
}

function assertCompactSpeed(obj, names) {
  for (const name of names) {
    if (!Object.prototype.hasOwnProperty.call(obj, name)) continue;
    assert.equal(typeof obj[name], "number");
    assert.notEqual(obj[name], 0);
  }
}

function assertAiExport(frame) {
  const ai = frame.ai;
  assert.equal(typeof ai.timeSinceRelease, "number");
  assert.ok(ai.passReleasedAt === null || typeof ai.passReleasedAt === "number");
  assert.ok(ai.intendedReceiver === null || typeof ai.intendedReceiver === "number");
  assert.equal(typeof ai.trajectoryCacheInvalidated, "boolean");
  assert.ok(Array.isArray(ai.bounceEvents));
  assert.ok(Array.isArray(ai.projectedPuck) && ai.projectedPuck.length > 1);
  const last = ai.projectedPuck[ai.projectedPuck.length - 1];
  assert.ok(last.t <= 2.001 && last.t > 0.5);
  assert.equal(typeof last.x, "number");
  assert.equal(typeof last.z, "number");
  for (const side of [frame.original, frame.adjusted]) {
    assert.ok(side.puck.lastBounceAt === null || typeof side.puck.lastBounceAt === "number");
    for (const player of side.players) {
      assert.equal(typeof player.aiTarget.x, "number");
      assert.equal(typeof player.aiTarget.z, "number");
      assert.ok(player.aiInterceptT === null || typeof player.aiInterceptT === "number");
      assert.ok(player.aiInterceptPos === null || typeof player.aiInterceptPos.x === "number");
      assert.equal(typeof player.burstRequested, "boolean");
      assert.equal(typeof player.burstActive, "boolean");
      assert.equal(typeof player.effort, "number");
      assert.equal(typeof player.role, "string");
      assert.equal(typeof player.lane, "number");
      assert.equal(typeof player.claimRadius, "number");
      assert.equal(typeof player.canClaim, "boolean");
      assert.equal(typeof player.decisionReason, "string");
      assert.equal(typeof player.maxSpeed, "number");
      assert.equal(typeof player.currentAccel, "number");
      assert.equal(typeof player.formationSlot, "string");
    }
  }
}

function markFrame(frame, last, maxT) {
  if (frame <= 0) seekReplay(0);
  else if (frame >= last) seekReplay(1);
  else {
    world.replayT = Math.min(maxT, (frame + 0.5) / 60);
    for (let n = 0; shownFrame() !== frame && n < 12; n++) {
      world.replayT = Math.min(maxT, (frame + 0.05 * (n + 1)) / 60);
    }
  }
  assert.equal(shownFrame(), frame, `scrub showed ${shownFrame()} instead of ${frame}`);
  markReplayRange();
}

test("marks export the inclusive span and leave the scrubber free", () => {
  assert.equal(exportReplayRange(), null);
  markReplayRange();
  assert.equal(exportReplayRange(), null);

  const { maxT, last } = bootReplay();
  try {
    assert.equal(exportReplayRange(), null);
    assert.equal(replayRangeMarkPcts().length, 0);
    const empty = replayRangeMarkPcts();
    assert.equal(replayRangeMarkPcts(), empty);

    markFrame(0, last, maxT);
    assert.equal(exportReplayRange(), null);
    assert.equal(replayRangeMarkPcts().length, 1);
    assert.notEqual(replayRangeMarkPcts(), empty);

    markFrame(0, last, maxT);
    const same = exportReplayRange();
    assert.equal(same.length, 1);
    assert.equal(same[0].frame, 0);
    assert.equal(same[0].time, 0);
    assert.deepEqual(same[0].original, same[0].adjusted);

    stopPauseReplay();
    const span = bootReplay();
    markFrame(2, span.last, span.maxT);
    markFrame(5, span.last, span.maxT);
    let range = exportReplayRange();
    assert.deepEqual(
      range.map((frame) => frame.frame),
      [2, 3, 4, 5],
    );
    for (const [i, frame] of range.entries()) {
      assert.equal(frame.time, frame.frame / 60);
      assert.deepEqual(frame.original, frame.adjusted);
      assert.ok(frame.original.players.length > 0);
      const keys = [
        "actions",
        "adjusted",
        "ai",
        "camBasis",
        "frame",
        "original",
        "simTime",
        "time",
        "userId",
        "oneTimerArmed",
        "oneTimerUntil",
        "lastPassTo",
      ];
      if (i === 0) keys.push("settings", "seed");
      if (frame.collision) keys.push("collision");
      assert.deepEqual(Object.keys(frame).sort(), keys.sort());
      assert.equal(frame.userId, world.userId);
      assert.ok(frame.original.players.some((p) => p.id === frame.userId));
      assertExportKeys(frame.original.puck, PUCK_BASE, [...PUCK_SPEED, ...PUCK_EXTRA]);
      assertAiExport(frame);
      assertCompactSpeed(frame.original.puck, PUCK_SPEED);
      for (const side of [frame.original, frame.adjusted]) {
        assertExportKeys(side.players[0], PLAYER_BASE, PLAYER_EXTRA);
        assertCompactSpeed(side.players[0], ["vx", "vz"]);
        for (const player of side.players) {
          const live = world.skaters[player.index];
          assert.equal(player.side, live.side);
          assert.equal(player.kind, live.kind);
          assert.equal(player.number, live.number);
        }
      }
    }
    const stamped = range[0].original.players[0];
    const live0 = world.skaters[stamped.index];
    const keep = { number: live0.number, kind: live0.kind, side: live0.side };
    live0.number = 99;
    live0.kind = live0.kind === "winger" ? "defense" : "winger";
    live0.side = live0.side === "home" ? "away" : "home";
    const reread = exportReplayRange();
    assert.equal(reread[0].original.players[0].number, stamped.number);
    assert.equal(reread[0].original.players[0].kind, stamped.kind);
    assert.equal(reread[0].original.players[0].side, stamped.side);
    assert.equal(reread[0].adjusted.players[0].number, range[0].adjusted.players[0].number);
    live0.number = keep.number;
    live0.kind = keep.kind;
    live0.side = keep.side;

    stopPauseReplay();
    const flipped = bootReplay();
    markFrame(5, flipped.last, flipped.maxT);
    markFrame(2, flipped.last, flipped.maxT);
    range = exportReplayRange();
    assert.deepEqual(
      range.map((frame) => frame.frame),
      [2, 3, 4, 5],
    );

    const held = exportReplayRange();
    seekReplay(0);
    assert.equal(replayFootagePct(), 0);
    world.replayPlaying = true;
    stepSim(DT);
    stepSim(DT);
    assert.ok(world.replayT > 0);
    seekReplay(1);
    assert.equal(replayFootagePct(), 1);
    assert.deepEqual(exportReplayRange(), held);

    stopPauseReplay();
    const wide = bootReplay();
    markFrame(0, wide.last, wide.maxT);
    markFrame(wide.last, wide.last, wide.maxT);
    const full = exportReplayRange();
    assert.equal(full[0].frame, 0);
    assert.equal(full[full.length - 1].frame, wide.last);
    assert.equal(full.length, wide.last + 1);
    assert.notEqual(full[0].original.puck.x, full[full.length - 1].original.puck.x);
    const pcts = replayRangeMarkPcts();
    assert.equal(pcts.length, 2);
    assert.equal(pcts[0], 0);
    assert.ok(Math.abs(pcts[1] - wide.last / Math.round(wide.maxT * 60)) < 1e-9);

    const shotT = world.replayT;
    assert.equal(toggleReplayFrameLock(), true);
    const shot = exportReplayFrame();
    assert.equal(shot.frame, Math.floor(shotT * 60));
    assert.equal(shot.userId, full[shot.frame].userId);
    const withoutCollision = (frame) => Object.keys(frame).filter((key) => key !== "collision").sort();
    assert.deepEqual(withoutCollision(shot), withoutCollision(full[0]));
    assertExportKeys(shot.adjusted.players[0], PLAYER_BASE, PLAYER_EXTRA);
    assertCompactSpeed(shot.adjusted.players[0], ["vx", "vz"]);
    const shotLive = world.skaters[shot.adjusted.players[0].index];
    assert.equal(shot.adjusted.players[0].side, shotLive.side);
    assert.equal(shot.adjusted.players[0].kind, shotLive.kind);
    assert.equal(shot.adjusted.players[0].number, shotLive.number);
    assert.equal(shot.original.players[0].number, shot.adjusted.players[0].number);
    seekReplay(0);
    assert.equal(world.replayT, shotT);
    assert.deepEqual(exportReplayRange(), full);
    assert.equal(toggleReplayFrameLock(), false);
    assert.equal(exportReplayFrame(), null);
    assert.equal(replayFrameLocked(), false);
    assert.deepEqual(exportReplayRange(), full);
  } finally {
    if (replayFrameLocked()) toggleReplayFrameLock();
    stopPauseReplay();
    setInjectedKeys([]);
  }
});

test("a replay frame stores that step's actions and camera basis", () => {
  useGame.getState().setClockMode("practice");
  useGame.getState().setPlaying(true);
  useGame.getState().setPaused(false);
  resetWorld();
  useGame.getState().setPlaying(true);
  useGame.getState().setPaused(false);
  world.faceoff = false;
  world.faceoffPhase = "live";
  world.stoppage = false;
  world.whistle = null;
  world.camFx = 1;
  world.camFz = 0;
  world.camRx = 0;
  world.camRz = 1;
  setInjectedKeys([]);
  for (let i = 0; i < 12; i++) stepSim(DT);
  world.camFx = 0;
  world.camFz = 1;
  world.camRx = -1;
  world.camRz = 0;
  setInjectedKeys(["KeyD", "KeyF"]);
  stepSim(DT);
  setInjectedKeys([]);
  stepSim(DT);
  useGame.getState().setPaused(true);
  try {
    assert.equal(beginPauseReplay(), true);
    world.replayPlaying = false;
    seekReplay(1);
    markReplayRange();
    seekReplay(0);
    markReplayRange();
    const range = exportReplayRange();
    assert.ok(range.length >= 2);
    const held = range[range.length - 2];
    const released = range[range.length - 1];
    assert.equal(held.actions.moveX, 1);
    assert.equal(held.actions.moveY, 0);
    assert.equal(held.actions.xDown, true);
    assert.equal(held.actions.xEdge, true);
    assert.equal(released.actions.moveX, 0);
    assert.equal(released.actions.xDown, false);
    assert.equal(released.actions.xTap, true);
    assert.equal(range[0].camBasis.camFx, 1);
    assert.deepEqual(held.camBasis, { camFx: 0, camFz: 1, camRx: -1, camRz: 0 });
    assert.deepEqual(released.camBasis, held.camBasis);
    const parsed = parseFormationJson(JSON.stringify(range));
    assert.ok(Array.isArray(parsed), parsed);
    assert.deepEqual(parsed[parsed.length - 2].actions, held.actions);
    assert.deepEqual(parsed[parsed.length - 1].actions, released.actions);
    assert.deepEqual(parsed[parsed.length - 2].camBasis, held.camBasis);
    const broken = structuredClone(parsed[0]);
    broken.actions = { moveX: "no" };
    broken.camBasis = { camFx: 1 };
    const kept = parseFormationJson(JSON.stringify([broken]));
    assert.ok(Array.isArray(kept), kept);
    assert.equal(kept[0].actions, undefined);
    assert.equal(kept[0].camBasis, undefined);
    assert.equal(kept[0].frame, broken.frame);
    const shotT = world.replayT;
    assert.equal(toggleReplayFrameLock(), true);
    const shot = exportReplayFrame();
    assert.deepEqual(shot.actions, range[Math.floor(shotT * 60)].actions);
    assert.deepEqual(shot.camBasis, range[Math.floor(shotT * 60)].camBasis);
  } finally {
    if (replayFrameLocked()) toggleReplayFrameLock();
    stopPauseReplay();
    setInjectedKeys([]);
    world.camFx = 1;
    world.camFz = 0;
    world.camRx = 0;
    world.camRz = 1;
    useGame.getState().setPaused(false);
  }
});

test("a forced seed stays for the session and is stored once", () => {
  setSimSeed(0x5eed);
  try {
    assert.equal(simSeedNow(), 0x5eed);
    resetWorld({ keepScore: true });
    assert.equal(simSeedNow(), 0x5eed);
    const { maxT, last } = bootReplay();
    assert.equal(simSeedNow(), 0x5eed);
    markFrame(0, last, maxT);
    markFrame(last, last, maxT);
    const range = exportReplayRange();
    assert.equal(range[0].seed, 0x5eed);
    assert.equal(
      range.slice(1).some((frame) => Object.prototype.hasOwnProperty.call(frame, "seed")),
      false,
    );
    const parsed = parseFormationJson(JSON.stringify(range));
    assert.ok(Array.isArray(parsed), parsed);
    assert.equal(parsed[0].seed, 0x5eed);
    const again = parseFormationJson(JSON.stringify(parsed));
    assert.equal(again[0].seed, 0x5eed);
    const broken = structuredClone(parsed[0]);
    broken.seed = -1;
    const kept = parseFormationJson(JSON.stringify([broken]));
    assert.ok(Array.isArray(kept), kept);
    assert.equal(kept[0].seed, undefined);
    assert.equal(kept[0].frame, broken.frame);
  } finally {
    if (replayFrameLocked()) toggleReplayFrameLock();
    stopPauseReplay();
    clearSimSeed();
    setInjectedKeys([]);
    useGame.getState().setPaused(false);
  }
});

test("a later mark replaces the nearer mark, or the older one on a tie", () => {
  const { maxT, last } = bootReplay();
  try {
    markFrame(0, last, maxT);
    markFrame(last, last, maxT);
    markFrame(last - 1, last, maxT);
    let range = exportReplayRange();
    assert.equal(range[0].frame, 0);
    assert.equal(range[range.length - 1].frame, last - 1);

    markFrame(1, last, maxT);
    range = exportReplayRange();
    assert.equal(range[0].frame, 1);
    assert.equal(range[range.length - 1].frame, last - 1);

    stopPauseReplay();
    const again = bootReplay();
    markFrame(0, again.last, again.maxT);
    markFrame(8, again.last, again.maxT);
    markFrame(4, again.last, again.maxT);
    range = exportReplayRange();
    assert.deepEqual(
      range.map((frame) => frame.frame),
      [4, 5, 6, 7, 8],
    );
  } finally {
    stopPauseReplay();
    setInjectedKeys([]);
  }
});

test("leaving replay clears the marks", () => {
  const { maxT, last } = bootReplay();
  try {
    markFrame(0, last, maxT);
    markFrame(last, last, maxT);
    assert.ok(exportReplayRange().length > 1);
  } finally {
    stopPauseReplay();
  }
  assert.equal(exportReplayRange(), null);
  assert.deepEqual([...replayRangeMarkPcts()], []);
  const next = bootReplay();
  try {
    assert.equal(replayRangeMarkPcts().length, 0);
    assert.equal(exportReplayRange(), null);
    assert.ok(next.last >= 8);
  } finally {
    stopPauseReplay();
  }
});

test("a downloaded replay keeps one settings snapshot from the start of the clip", () => {
  const ui = useGame.getState();
  ui.setClockMode("practice");
  ui.setHomeLineup({ g: 0, d: 1, o: 1 });
  ui.setAwayLineup({ g: 1, d: 0, o: 1 });
  ui.setHomeKit(0);
  ui.setAwayKit(2);
  ui.setFriction(0.2);
  ui.setShowRefs(false);
  ui.setInstantReplay(false);
  ui.setUserOffense(1.2);
  ui.setCpuOffense(2);
  ui.setPlaying(true);
  ui.setPaused(false);
  resetWorld();
  ui.setPlaying(true);
  ui.setPaused(false);
  world.faceoff = false;
  world.faceoffPhase = "live";
  world.stoppage = false;
  world.whistle = null;
  world.puck.owner = null;
  world.puck.vx = 3;
  world.puck.vz = 0;
  setInjectedKeys([]);
  for (let i = 0; i < 20; i++) stepSim(DT);
  ui.setPaused(true);
  try {
    assert.equal(beginPauseReplay(), true);
    world.replayPlaying = false;
    const maxT = world.replayT;
    const last = Math.floor(maxT * 60);
    markFrame(0, last, maxT);
    markFrame(last, last, maxT);
    const full = exportReplayRange();
    assert.ok(full.length > 8);
    const settings = full[0].settings;
    assert.ok(settings);
    assert.equal(
      full.slice(1).some((frame) => Object.prototype.hasOwnProperty.call(frame, "settings")),
      false,
    );
    assert.equal(full[0].seed, simSeedNow());
    assert.equal(
      full.slice(1).some((frame) => Object.prototype.hasOwnProperty.call(frame, "seed")),
      false,
    );
    assert.deepEqual(Object.keys(settings).sort(), [
      "checkedPass",
      "clamps",
      "cover",
      "friction",
      "iceDrag",
      "instantReplay",
      "kits",
      "lineup",
      "mode",
      "multipliers",
      "pass",
      "sauce",
      "shot",
      "showRefs",
    ]);
    assert.equal(settings.mode, "practice");
    assert.equal(settings.friction, 0.2);
    assert.equal(settings.iceDrag, 0.85);
    assert.deepEqual(settings.clamps, {
      capLengthClearVy: false,
      holdLobInFront: false,
      sauceBoardClamp: false,
    });
    assert.equal(settings.showRefs, false);
    assert.equal(settings.instantReplay, false);
    assert.deepEqual(settings.lineup, {
      home: { g: 0, d: 1, o: 1 },
      away: { g: 1, d: 0, o: 1 },
    });
    const home = kitById(0);
    const away = kitById(2);
    assert.equal(settings.kits.home.id, 0);
    assert.equal(settings.kits.away.id, 2);
    assert.equal(settings.kits.home.jersey, home.jersey);
    assert.equal(settings.kits.home.helmet, home.helmet);
    assert.equal(settings.kits.home.pants, home.pants);
    assert.equal(settings.kits.home.stripe, home.pantStripe ?? home.stripe);
    assert.equal(settings.kits.away.jersey, away.jersey);
    assert.equal(settings.kits.away.yoke, away.yoke);
    assert.equal(settings.kits.away.sleeves, away.sleeves);
    assert.equal(settings.pass.hold, 1.5);
    assert.equal(settings.pass.mphPerMps, 2.23694);
    assert.deepEqual(settings.pass.skater, { tapMph: 55, fullMph: 95 });
    assert.deepEqual(settings.pass.goalie, { tapMph: 45, fullMph: 85 });
    assert.equal(settings.shot.hold, 1.5);
    assert.deepEqual(settings.shot.skater, { tapMph: 73, fullMph: 105 });
    assert.deepEqual(settings.shot.goalie, { tapMph: 55, fullMph: 87 });
    assert.deepEqual(settings.shot.backhand, { loMph: 58, hiMph: 68 });
    assert.deepEqual(settings.shot.speedAdd, { perMps: 0.08, capMph: 1.6 });
    assert.equal(settings.sauce.fullHold, 1);
    assert.equal(settings.sauce.clearChargeAt, 0.9);
    assert.equal(settings.sauce.lowY, 0.38);
    assert.equal(settings.sauce.crowdAt, 0.8);
    assert.equal(settings.sauce.crowdP, 0.2);
    assert.equal(settings.sauce.fallS, 1);
    assert.equal(settings.sauce.moderateAt, 0.35);
    assert.equal(settings.sauce.plateauPassAt, 0.5);
    assert.equal(settings.sauce.plateauFullS, 0.5);
    assert.equal(settings.sauce.grav, 46);
    assert.equal(settings.sauce.boardClampBelowWall, 0.28);
    assert.equal(settings.sauce.landKeepLoss, 0.62);
    assert.deepEqual(settings.cover, { hold: 2, goalieReleaseExtra: 2, goalieHold: 0.5 });
    assert.deepEqual(settings.checkedPass, { before: 0.32, start: 0.2, scale: 0.5 });
    const userOff = useGame.getState().userOffense;
    const cpuOff = useGame.getState().cpuOffense;
    assert.equal(settings.multipliers.user.offense, userOff);
    assert.equal(settings.multipliers.cpu.offense, cpuOff);
    assert.ok(Math.abs(settings.multipliers.user.offenseMul - (0.55 + Math.min(1.2, userOff) * 0.9)) < 1e-9);
    assert.ok(Math.abs(settings.multipliers.cpu.offenseMul - (0.55 + Math.min(2, cpuOff * 0.5) * 0.9)) < 1e-9);

    const parsed = parseFormationJson(JSON.stringify(full));
    assert.ok(Array.isArray(parsed), parsed);
    assert.equal(parsed.length, full.length);
    assert.equal(parsed[0].frame, full[0].frame);
    assert.equal(parsed[0].settings, undefined);
    assert.equal(parsed[0].seed, full[0].seed);
    assert.deepEqual(parsed[0].actions, full[0].actions);
    assert.deepEqual(parsed[0].camBasis, full[0].camBasis);
    const roundTrip = parseFormationJson(JSON.stringify(parsed));
    assert.ok(Array.isArray(roundTrip), roundTrip);
    assert.equal(roundTrip[0].seed, full[0].seed);
    assert.deepEqual(roundTrip[0].actions, full[0].actions);
    assert.deepEqual(roundTrip[0].camBasis, full[0].camBasis);
    assert.equal(parsed[0].original.players.length, full[0].original.players.length);

    ui.setFriction(0.9);
    ui.setShowRefs(true);
    ui.setInstantReplay(true);
    ui.setHomeKit(4);
    ui.setAwayKit(6);
    ui.setUserOffense(0);
    const held = exportReplayRange();
    assert.deepEqual(held[0].settings, settings);
    assert.equal(held[0].settings.kits.home.id, 0);
    assert.equal(held[0].settings.friction, 0.2);

    seekReplay(1);
    assert.equal(toggleReplayFrameLock(), true);
    const shot = exportReplayFrame();
    assert.equal(shot.settings.friction, 0.2);
    assert.equal(shot.settings.kits.away.id, 2);
    assert.equal(shot.settings.showRefs, false);
    assert.equal(toggleReplayFrameLock(), false);

    const head = full.length;
    stopPauseReplay();
    ui.setPaused(false);
    ui.setFriction(0.8);
    world.faceoff = false;
    world.faceoffPhase = "live";
    world.stoppage = false;
    world.whistle = null;
    world.puck.vx = 4;
    for (let i = 0; i < 16; i++) stepSim(DT);
    ui.setPaused(true);
    assert.equal(beginPauseReplay(), true);
    world.replayPlaying = false;
    const tailMax = world.replayT;
    const tailLast = Math.floor(tailMax * 60);
    assert.ok(tailLast > head);
    markFrame(head, tailLast, tailMax);
    markFrame(tailLast, tailLast, tailMax);
    const tail = exportReplayRange();
    assert.ok(tail.length > 1);
    assert.equal(tail[0].settings.friction, 0.8);
    assert.equal(tail[0].settings.clamps.capLengthClearVy, false);
    assert.equal(tail[0].settings.kits.home.id, 4);
    assert.equal(
      tail.slice(1).some((frame) => Object.prototype.hasOwnProperty.call(frame, "settings")),
      false,
    );
    assert.equal(tail[0].seed, full[0].seed);
    assert.equal(
      tail.slice(1).some((frame) => Object.prototype.hasOwnProperty.call(frame, "seed")),
      false,
    );
    markFrame(0, tailLast, tailMax);
    markFrame(head - 1, tailLast, tailMax);
    const opening = exportReplayRange();
    assert.equal(opening[0].frame, 0);
    assert.deepEqual(opening[0].settings, settings);
  } finally {
    if (replayFrameLocked()) toggleReplayFrameLock();
    stopPauseReplay();
    setInjectedKeys([]);
    useGame.getState().setPaused(false);
  }
});

test("a newly recorded frame keeps nonzero velocity and omits zeros", () => {
  bootReplay();
  try {
    stopPauseReplay();
    const ui = useGame.getState();
    ui.setPlaying(true);
    ui.setPaused(false);
    world.faceoff = false;
    world.faceoffPhase = "live";
    world.stoppage = false;
    world.whistle = null;
    world.puck.owner = null;
    world.puck.vx = 18;
    world.puck.vy = 0;
    world.puck.vz = -7;
    world.skaters[0].vx = 6;
    world.skaters[0].vz = 0;
    stepSim(DT);
    const livePuck = { vx: world.puck.vx, vy: world.puck.vy, vz: world.puck.vz };
    const livePlayers = world.skaters.map((s) => ({ vx: s.vx, vz: s.vz }));
    ui.setPaused(true);
    assert.equal(beginPauseReplay(), true);
    world.replayPlaying = false;
    seekReplay(1);
    assert.equal(toggleReplayFrameLock(), true);
    const shot = exportReplayFrame();
    const checkPuck = (puck) => {
      for (const name of PUCK_SPEED) {
        if (livePuck[name] === 0) assert.equal(name in puck, false, name);
        else assert.equal(puck[name], livePuck[name]);
      }
    };
    checkPuck(shot.original.puck);
    checkPuck(shot.adjusted.puck);
    assert.ok(PUCK_SPEED.some((name) => shot.original.puck[name] === livePuck[name] && livePuck[name] !== 0));
    for (const side of [shot.original, shot.adjusted]) {
      for (const player of side.players) {
        const live = livePlayers[player.index];
        for (const name of ["vx", "vz"]) {
          if (live[name] === 0) assert.equal(name in player, false);
          else assert.equal(player[name], live[name]);
        }
      }
    }
    const parsed = parseFormationJson(JSON.stringify(shot));
    assert.notEqual(typeof parsed, "string");
    checkPuck(parsed[0].original.puck);
    const zeroed = structuredClone(parsed[0]);
    for (const side of [zeroed.original, zeroed.adjusted]) {
      side.puck.vx = 0;
      side.puck.vy = 0;
      side.puck.vz = 0;
      side.players[0].vx = 0;
      side.players[0].vz = 0;
    }
    const dropped = parseFormationJson(JSON.stringify(zeroed));
    assert.notEqual(typeof dropped, "string");
    assert.equal("vx" in dropped[0].original.puck, false);
    assert.equal("vy" in dropped[0].original.puck, false);
    assert.equal("vz" in dropped[0].original.puck, false);
    assert.equal("vx" in dropped[0].adjusted.puck, false);
    assert.equal("vx" in dropped[0].original.players[0], false);
    assert.equal("vz" in dropped[0].original.players[0], false);
    assert.equal("vz" in dropped[0].adjusted.players[0], false);
  } finally {
    if (replayFrameLocked()) toggleReplayFrameLock();
    stopPauseReplay();
    setInjectedKeys([]);
    useGame.getState().setPaused(false);
  }
});

test("a diving player exports a flat cylinder and a high puck clears it", () => {
  useGame.getState().setClockMode("practice");
  useGame.getState().setPlaying(true);
  useGame.getState().setPaused(false);
  resetWorld();
  useGame.getState().setPlaying(true);
  useGame.getState().setPaused(false);
  world.faceoff = false;
  world.faceoffPhase = "live";
  world.stoppage = false;
  world.whistle = null;
  world.puck.owner = null;
  setInjectedKeys([]);
  for (let i = 0; i < 16; i++) stepSim(DT);
  try {
    const diver = world.skaters.find((s) => s.kind === "winger");
    assert.ok(diver);
    world.userId = diver.id;
    for (const s of world.skaters) {
      s.vx = 0;
      s.vz = 0;
      s.poke = 0;
      s.dive = 0;
      if (s.id === diver.id) continue;
      s.stun = 1;
      s.x = 20;
      s.z = (s.id - 6) * 1.5;
    }
    diver.x = 0;
    diver.z = 0;
    diver.yaw = 0;
    diver.dive = 0.8;
    diver.stun = 0;
    diver.poke = 0;
    world.puck.owner = null;
    world.puck.x = 0;
    world.puck.z = 0;
    world.puck.y = 1.45;
    world.puck.vx = 8;
    world.puck.vy = 0;
    world.puck.vz = 0;
    world.lastShooter = null;
    world.lastShoot = -10;
    world.whistle = null;
    world.stoppage = false;
    world.faceoff = false;
    useGame.getState().setPlaying(true);
    useGame.getState().setPaused(false);
    stepSim(DT);
    useGame.getState().setPaused(true);
    assert.equal(beginPauseReplay(), true);
    world.replayPlaying = false;
    seekReplay(1);
    assert.equal(toggleReplayFrameLock(), true);
    const shot = exportReplayFrame();
    const player = shot.original.players.find((p) => p.id === diver.id);
    const adjusted = shot.adjusted.players.find((p) => p.id === diver.id);
    assert.ok(player && adjusted);
    const box = player.hitbox;
    assert.equal(box.type, "cylinder");
    assert.equal(box.minY, 0.02);
    assert.ok(box.maxY >= 0.25 && box.maxY <= 0.4, `dive maxY ${box.maxY}`);
    assert.ok(box.maxY < 0.5);
    assert.equal(box.centerY, (box.minY + box.maxY) / 2);
    assert.equal(box.halfHeight, (box.maxY - box.minY) / 2);
    assert.ok(box.radius > diver.radius);
    assert.equal(box.poseUsed, player.pose || "dive");
    assert.ok(box.poseUsed === "dive" || box.poseUsed === "divePoke");
    assert.deepEqual(player.hitbox, adjusted.hitbox);
    const other = shot.original.players.find((p) => p.kind !== "goalie" && p.id !== diver.id);
    assert.ok(other);
    const extra = other.id === shot.userId ? 0.2 : 0.1;
    assert.equal(other.hitbox.type, "cylinder");
    assert.equal(other.hitbox.maxY, 1.82);
    assert.equal(other.hitbox.radius, 0.42 + extra);
    const goalie = shot.original.players.find((p) => p.kind === "goalie");
    assert.ok(goalie);
    assert.equal(goalie.hitbox.type, "aabb");
    assert.equal(goalie.hitbox.minY, 0.05);
    assert.equal(goalie.hitbox.radius, 0.36);
    assert.equal(goalie.hitbox.centerY, (goalie.hitbox.minY + goalie.hitbox.maxY) / 2);
    const hits = Array.isArray(shot.collision) ? shot.collision : shot.collision ? [shot.collision] : [];
    const block = hits.find((hit) => hit.playerId === diver.id);
    assert.equal(block, undefined, `high puck must clear the dive ${JSON.stringify(hits)}`);
    if (replayFrameLocked()) toggleReplayFrameLock();
    stopPauseReplay();
    useGame.getState().setPaused(false);
    diver.dive = 0.8;
    diver.x = 0;
    diver.z = 0;
    diver.yaw = 0;
    world.puck.owner = null;
    world.puck.x = 0;
    world.puck.z = 0;
    world.puck.y = 0.1;
    world.puck.vx = 8;
    world.puck.vy = 0;
    world.puck.vz = 0;
    world.lastShooter = null;
    world.lastShoot = -10;
    stepSim(DT);
    useGame.getState().setPaused(true);
    assert.equal(beginPauseReplay(), true);
    world.replayPlaying = false;
    seekReplay(1);
    assert.equal(toggleReplayFrameLock(), true);
    const lowShot = exportReplayFrame();
    const lowPlayer = lowShot.original.players.find((p) => p.id === diver.id);
    assert.ok(lowPlayer);
    assert.equal(lowPlayer.hitbox.maxY, box.maxY);
    assert.equal(lowPlayer.hitbox.centerY, (lowPlayer.hitbox.minY + lowPlayer.hitbox.maxY) / 2);
    assert.equal(lowPlayer.hitbox.halfHeight, (lowPlayer.hitbox.maxY - lowPlayer.hitbox.minY) / 2);
    const lowHits = Array.isArray(lowShot.collision) ? lowShot.collision : lowShot.collision ? [lowShot.collision] : [];
    const lowBlock = lowHits.find((hit) => hit.playerId === diver.id && hit.accepted);
    assert.ok(lowBlock, `low puck should meet the dive ${JSON.stringify(lowHits)}`);
    assert.equal(lowBlock.playerMaxYAtTest, lowPlayer.hitbox.maxY);
    assert.ok(lowBlock.puckYAtTest <= lowPlayer.hitbox.maxY, `puck y ${lowBlock.puckYAtTest}`);
    assert.ok(lowBlock.puckYAtTest < 0.5);
  } finally {
    if (replayFrameLocked()) toggleReplayFrameLock();
    stopPauseReplay();
    setInjectedKeys([]);
    useGame.getState().setPaused(false);
  }
});
