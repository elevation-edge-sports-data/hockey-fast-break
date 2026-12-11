/**
 * Home #8's pass in dev/reference/hockey-replay-795-1088.json.
 * #88 and #29 both skate the puck toward the boards. When the puck goes past
 * #88, #29 stays on that path instead of cutting back to center ice.
 */
import assert from "node:assert/strict";
import { after, test } from "node:test";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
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
const { resetWorld, stepSim, world } = sim;
const { useGame } = store;
const { setInjectedKeys } = input;

const clip = JSON.parse(
  readFileSync(join(repo, "dev/reference/hockey-replay-795-1088.json"), "utf8"),
);

function home(number) {
  return world.skaters.find((s) => s.side === "home" && s.number === number);
}

test("home #29 keeps chasing #8's pass toward the boards after #88 is bypassed", () => {
  const start = clip.find((f) => f.time >= 15.42);
  setInjectedKeys([]);
  const ui = useGame.getState();
  ui.setClockMode("game");
  ui.setOffsides(true);
  ui.setPlaying(true);
  ui.setPaused(false);
  ui.setControlProfile("classic");
  ui.setFriction(0.25);
  resetWorld();
  world.homeAttack = -1;
  resetWorld({ keepScore: true });
  world.faceoff = false;
  world.faceoffPhase = "live";
  world.stoppage = false;
  world.whistle = null;
  world.delayedOffside = 0;
  world.periodOver = false;
  world.periodEndT = 0;
  world.replay = false;
  world.time = start.time;
  world.userId = start.userId;
  world.oneTimerArmed = false;

  const sp = start.original.puck;
  world.puck.owner = sp.owner;
  world.puck.x = sp.x;
  world.puck.z = sp.z;
  world.puck.y = sp.y ?? 0.04;
  world.puck.vx = sp.vx || 0;
  world.puck.vz = sp.vz || 0;
  world.puck.vy = sp.vy || 0;
  for (const row of start.original.players) {
    const s = world.skaters[row.id];
    if (!s) continue;
    s.x = row.x;
    s.z = row.z;
    s.vx = row.vx || 0;
    s.vz = row.vz || 0;
    s.yaw = row.yaw || 0;
    s.number = row.number;
    s.stun = 0;
    s.struck = 0;
    s.dive = 0;
    s.tumble = 0;
    s.hit = 0;
    s.poke = 0;
    s.windup = 0;
    s.follow = 0;
  }
  world.lastPass = 15.38;
  world.lastPassX = 16.2;
  world.lastPassZ = -0.2;
  world.lastPasser = 2;
  world.lastPassTo = start.lastPassTo;
  world.lastShoot = 10;
  world.lastShooter = null;
  world.goalieSaveT = -10;
  world.lastHitTime = -10;

  const before = home(29);
  const z0 = before.z;
  let worstVz = before.vz;
  for (let i = 0; i < 48; i++) {
    stepSim(1 / 60);
    const s = home(29);
    if (world.time > start.time + 0.2 && s.vz > worstVz) worstVz = s.vz;
  }
  const after = home(29);
  assert.ok(after.z < z0 - 4, `#29 left the boards (${after.z.toFixed(2)} from ${z0.toFixed(2)})`);
  assert.ok(after.vz < -4, `#29 turned off the pass (${after.vz.toFixed(2)})`);
  assert.ok(worstVz < 0, `#29 reversed toward center (vz ${worstVz.toFixed(2)})`);
});
