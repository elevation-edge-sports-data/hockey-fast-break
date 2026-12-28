/**
 * Smoke check for resimulateClip. Run with: node scripts/resim-smoke.mjs
 * Not part of npm test. A replay under replays/ is used when one is present.
 */
import { readdirSync, readFileSync } from "node:fs";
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

const POSITION_TOL = 0.5;
const MAX_FRAMES = 12;

function side(puckX) {
  return {
    puck: { x: puckX, z: 1, y: 0.042, owner: null },
    players: [
      { index: 0, id: 0, x: puckX - 2, z: -4, yaw: 0 },
      { index: 1, id: 1, x: puckX + 2, z: 4, yaw: 0.4 },
    ],
  };
}

function clip(count, puckX, extra) {
  const frames = [];
  for (let i = 0; i < count; i++) {
    const at = side(puckX(i));
    frames.push({
      frame: i,
      time: i / 60,
      original: at,
      adjusted: at,
      ...extra?.(i),
    });
  }
  return frames;
}

function report(name, result) {
  const delta = Number.isFinite(result.maxDeltaSeen)
    ? result.maxDeltaSeen.toFixed(3)
    : String(result.maxDeltaSeen);
  console.log(
    `${name}: stepped ${result.framesStepped} diverged ${result.diverged} maxDeltaSeen ${delta} hadSeed ${result.hadSeed} hadActions ${result.hadActions}`,
  );
}

function firstReplay(framesFromUnknown) {
  let names = [];
  try {
    names = readdirSync(join(repo, "replays")).filter((name) => name.endsWith(".json"));
  } catch {
    return null;
  }
  if (!names.length) return null;
  const name = names[0];
  const data = JSON.parse(readFileSync(join(repo, "replays", name), "utf8"));
  const frames = framesFromUnknown(data);
  if (typeof frames === "string" || frames.length < 2) return null;
  return { name, frames };
}

try {
  const { resimulateClip, framesFromUnknown } = await server.ssrLoadModule(
    "/src/game/formationLibrary.ts",
  );
  const input = await server.ssrLoadModule("/src/game/input.ts");
  const actions = input.readActions();
  actions.aEdge = false;
  actions.aTap = false;
  actions.aHoldRel = false;
  actions.moveX = 0;
  actions.moveY = 0;

  const still = clip(4, () => 0);
  const seeded = clip(4, (i) => (i === 0 ? 0 : 2), (i) =>
    i === 0 ? { seed: 1, actions } : { actions },
  );

  report("still", resimulateClip(still, { positionTol: POSITION_TOL, maxFrames: MAX_FRAMES }));
  report("seeded", resimulateClip(seeded, { positionTol: POSITION_TOL, maxFrames: MAX_FRAMES }));

  const saved = firstReplay(framesFromUnknown);
  if (saved) {
    report(
      saved.name,
      resimulateClip(saved.frames, { positionTol: POSITION_TOL, maxFrames: MAX_FRAMES }),
    );
  }
} finally {
  await server.close();
}
