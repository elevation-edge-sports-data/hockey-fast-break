/**
 * Headless check for the goalie play-puck pose.
 * No browser in this session: a Vite SSR load runs the real stance math and one sim step.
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

const THREE = await server.ssrLoadModule("three");
const stance = await server.ssrLoadModule("/src/game/goalieStance.ts");
const sim = await server.ssrLoadModule("/src/game/sim.ts");
const store = await server.ssrLoadModule("/src/game/store.ts");
const rink = await server.ssrLoadModule("/src/game/rink.ts");

const { GOALIE_STICK_LEN, GOALIE_Z, GOALIE_SOCKET_X, GOALIE_SOCKET_Y, poseGoaliePlay, poseGoalieZLimbs } = stance;
const {
  defendDir,
  deflectIronIn,
  faceYaw,
  goalieButterflyPose,
  goaliePokeCheckPose,
  goalieDiveSavePose,
  goaliePlaysPuck,
  goaliePlayPuckPose,
  goalieShotSave,
  goalieZKind,
  shotTopCornerHand,
  beginPauseReplay,
  stopPauseReplay,
  seekReplay,
  markReplayRange,
  exportReplayRange,
  ironDefensePose,
  ironWasWatched,
  planBlockerRebound,
  planLowStickRebound,
  resetWorld,
  stepSim,
  stickBlade,
  world,
} = sim;
const poses = await server.ssrLoadModule("/src/game/poseOverrideInfer.ts");
const { inferNamedPose } = poses;
const formLib = await server.ssrLoadModule("/src/game/formationLibrary.ts");
const { mountFormation, parseFormationJson } = formLib;
const input = await server.ssrLoadModule("/src/game/input.ts");
const { setInjectedKeys } = input;
const { useGame } = store;
const { FACEOFF_EZ_X, FACEOFF_R, GOAL_H, GOAL_LINE_X, GOAL_PIPE_R, GOAL_W } = rink;

function basis(root) {
  root.updateWorldMatrix(true, true);
  const fwd = new THREE.Vector3(0, 0, 1).applyQuaternion(root.quaternion);
  fwd.y = 0;
  fwd.normalize();
  const catcher = new THREE.Vector3(0, 1, 0).cross(fwd).normalize();
  const origin = new THREE.Vector3();
  root.getWorldPosition(origin);
  return { fwd, catcher, origin };
}

function puckAt(root, fwdDist, latDist) {
  const { fwd, catcher, origin } = basis(root);
  return {
    fwd,
    x: origin.x + fwd.x * fwdDist + catcher.x * latDist,
    z: origin.z + fwd.z * fwdDist + catcher.z * latDist,
  };
}

function padFrontOf(root, shin) {
  const { fwd, origin } = basis(root);
  const pad = shin.getObjectByName("goalieShinPad");
  const geo = pad.geometry;
  if (!geo.boundingBox) geo.computeBoundingBox();
  const bb = geo.boundingBox;
  let front = -Infinity;
  const c = new THREE.Vector3();
  for (let i = 0; i < 8; i++) {
    c.set(i & 1 ? bb.max.x : bb.min.x, i & 2 ? bb.max.y : bb.min.y, i & 4 ? bb.max.z : bb.min.z);
    pad.localToWorld(c);
    const along = (c.x - origin.x) * fwd.x + (c.z - origin.z) * fwd.z;
    if (along > front) front = along;
  }
  return front;
}

function stickLow(stick) {
  let best = Infinity;
  stick.updateWorldMatrix(true, true);
  stick.traverse((obj) => {
    if (!obj.isMesh || !obj.geometry) return;
    const geo = obj.geometry;
    if (!geo.boundingBox) geo.computeBoundingBox();
    const bb = geo.boundingBox;
    const c = new THREE.Vector3();
    for (let i = 0; i < 8; i++) {
      c.set(i & 1 ? bb.max.x : bb.min.x, i & 2 ? bb.max.y : bb.min.y, i & 4 ? bb.max.z : bb.min.z);
      obj.localToWorld(c);
      if (c.y < best) best = c.y;
    }
  });
  return best;
}

function buildGoalie(yaw) {
  const root = new THREE.Group();
  root.scale.set(1.14, 1, 1.14);
  root.rotation.y = yaw;
  root.position.set(12, 0, -6);
  const body = new THREE.Group();
  root.add(body);
  const leg = (side, name) => {
    const g = new THREE.Group();
    const shin = new THREE.Group();
    shin.name = name;
    const pad = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.44, 0.12));
    pad.name = "goalieShinPad";
    pad.position.set(side * 0.04, -0.22, 0.08);
    shin.add(pad);
    const boot = new THREE.Group();
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.01, 0.28));
    blade.name = "goalieSkateBlade";
    boot.add(blade);
    shin.add(boot);
    g.add(shin);
    body.add(g);
    return { g, shin, boot };
  };
  const l = leg(-1, "goalieStickPad");
  const r = leg(1, "goalieGlovePad");
  const arm = () => {
    const g = new THREE.Group();
    const fore = new THREE.Group();
    fore.position.set(0, -0.28, 0.02);
    g.add(fore);
    body.add(g);
    return { g, fore };
  };
  const blocker = arm();
  const glove = arm();
  const board = new THREE.Group();
  board.name = "goalieBlocker";
  board.position.set(0, -0.28, 0.03);
  board.add(new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.36, 0.18)));
  blocker.fore.add(board);
  const stick = new THREE.Group();
  stick.position.set(0.03, -0.22, 0.05);
  const knob = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.026, 0.036));
  knob.name = "goalieKnob";
  const shaft = new THREE.Group();
  shaft.name = "goalieShaft";
  shaft.add(new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.014, 1, 8)));
  const paddle = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1, 0.04));
  paddle.position.set(0, -0.21, 0);
  paddle.scale.set(1, 0.58, 1);
  shaft.add(paddle);
  const blade = new THREE.Group();
  blade.name = "goalieBlade";
  const ice = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.032, 0.26));
  ice.name = "goalieIce";
  ice.position.set(0, 0.016, 0.13);
  blade.add(ice);
  stick.add(knob, shaft, blade);
  blocker.fore.add(stick);
  poseGoalieZLimbs(root, body, l.g, r.g, l.shin, r.shin, l.boot, r.boot, GOALIE_Z.perimeter, 0);
  return {
    root,
    body,
    ...{
      lLeg: l.g,
      rLeg: r.g,
      lShin: l.shin,
      rShin: r.shin,
      lBoot: l.boot,
      rBoot: r.boot,
      lArm: blocker.g,
      lFore: blocker.fore,
      rArm: glove.g,
      rFore: glove.fore,
      stick,
      board,
    },
  };
}

const palmAxis = new THREE.Vector3(0, 0, 1)
  .applyEuler(new THREE.Euler(0.1, 0.16, 0.22))
  .normalize();
const boardAxis = new THREE.Vector3(1, 0, 0).applyEuler(new THREE.Euler(0.12, 0, 0)).normalize();

function play(rig, fwdDist, latDist) {
  const front = Math.max(padFrontOf(rig.root, rig.lShin), padFrontOf(rig.root, rig.rShin));
  const spot = puckAt(rig.root, fwdDist, latDist);
  poseGoaliePlay(
    rig.lArm,
    rig.lFore,
    rig.rArm,
    rig.rFore,
    rig.stick,
    spot.x,
    spot.z,
    front,
    palmAxis,
    boardAxis,
  );
  return { front, spot };
}

function assertPerimeterBody(rig) {
  assert.ok(Math.abs(rig.body.rotation.x - GOALIE_Z.perimeter.torso) < 1e-6);
  assert.ok(Math.abs(rig.body.rotation.x - GOALIE_Z.mid.torso) > 0.2);
  assert.ok(Math.abs(rig.body.rotation.x - GOALIE_Z.butterfly.torso) > 0.3);
  for (const leg of [rig.lLeg, rig.rLeg]) {
    const side = leg === rig.lLeg ? -1 : 1;
    assert.ok(Math.abs(leg.position.x - side * GOALIE_SOCKET_X) < 1e-6);
    assert.ok(Math.abs(leg.position.y - GOALIE_SOCKET_Y) < 1e-6);
    assert.ok(Math.abs(leg.position.z) < 1e-6);
  }
  for (const [leg, shin, boot] of [
    [rig.lLeg, rig.lShin, rig.lBoot],
    [rig.rLeg, rig.rShin, rig.rBoot],
  ]) {
    const hip = new THREE.Vector3();
    const knee = new THREE.Vector3();
    const ankle = new THREE.Vector3();
    leg.getWorldPosition(hip);
    shin.getWorldPosition(knee);
    boot.getWorldPosition(ankle);
    rig.root.worldToLocal(hip);
    rig.root.worldToLocal(knee);
    rig.root.worldToLocal(ankle);
    const lead = knee.z - hip.z;
    assert.ok(lead > 0.14 && lead < 0.22, `knee lead ${lead.toFixed(3)} is not the perimeter Z`);
    assert.ok(ankle.z < knee.z - 0.04, "shin should lean forward, ankle behind the knee");
    const up = new THREE.Vector3(0, 1, 0).applyQuaternion(
      boot.getWorldQuaternion(new THREE.Quaternion()),
    );
    assert.ok(up.y > 0.95, `skate up ${up.y.toFixed(3)}`);
  }
}

function assertHands(rig) {
  const origin = new THREE.Vector3();
  const heel = new THREE.Vector3();
  rig.stick.getWorldPosition(origin);
  rig.stick.getObjectByName("goalieBlade").getWorldPosition(heel);
  const shaft = heel.clone().sub(origin);
  const len = shaft.length();
  assert.ok(len > 0.4, `shaft ${len.toFixed(3)}`);
  const along = (point) => point.clone().sub(origin).dot(shaft) / len;
  const miss = (point) => {
    const t = point.clone().sub(origin).dot(shaft) / (len * len);
    return origin.clone().addScaledVector(shaft, t).distanceTo(point);
  };
  const blocker = new THREE.Vector3(0.03, -0.22, 0.05);
  rig.lFore.localToWorld(blocker);
  assert.ok(
    blocker.distanceTo(origin) < 0.025,
    `blocker off the stick origin ${blocker.distanceTo(origin).toFixed(3)}`,
  );
  const glove = new THREE.Vector3(0.02, -0.32, 0.02);
  rig.rFore.localToWorld(glove);
  const gap = along(glove) - along(blocker);
  assert.ok(miss(glove) < 0.05, `glove off the shaft by ${miss(glove).toFixed(3)}`);
  assert.ok(gap >= 0.12, `glove is only ${gap.toFixed(3)} m down the shaft`);
  assert.ok(along(glove) < len - 0.02, "glove should stay on the shaft, short of the heel");
  const pocket = new THREE.Vector3();
  rig.rFore.localToWorld(pocket.set(0.02, -0.32, 0.02));
  rig.body.worldToLocal(pocket);
  const catcher = new THREE.Vector3(0.38, 1.18, 0.26);
  assert.ok(
    pocket.distanceTo(catcher) > 0.12,
    `glove still in the catcher set (${pocket.x.toFixed(2)}, ${pocket.y.toFixed(2)}, ${pocket.z.toFixed(2)})`,
  );
  const bone = new THREE.Vector3(0, 1, 0)
    .applyQuaternion(rig.rFore.getWorldQuaternion(new THREE.Quaternion()))
    .normalize();
  const palm = palmAxis
    .clone()
    .applyQuaternion(rig.rFore.getWorldQuaternion(new THREE.Quaternion()));
  palm.addScaledVector(bone, -palm.dot(bone)).normalize();
  const up = new THREE.Vector3(0, 1, 0).addScaledVector(bone, -bone.y).normalize();
  const { fwd } = basis(rig.root);
  const fwdFlat = fwd.clone().addScaledVector(bone, -fwd.dot(bone)).normalize();
  assert.ok(palm.dot(up) > 0.75, `palm up ${palm.dot(up).toFixed(3)}`);
  assert.ok(
    palm.dot(fwdFlat) < palm.dot(up) - 0.25,
    "palm should sit on the shaft, not face the shooter",
  );
  const bq = rig.board.getWorldQuaternion(new THREE.Quaternion());
  const by = new THREE.Vector3(0, 1, 0).applyQuaternion(bq);
  const bx = new THREE.Vector3(1, 0, 0).applyQuaternion(bq);
  const sy = new THREE.Vector3(0, 1, 0).applyQuaternion(
    rig.stick.getWorldQuaternion(new THREE.Quaternion()),
  );
  assert.ok(by.dot(sy) > 0.9, `blocker long axis ${by.dot(sy).toFixed(3)}`);
  assert.ok(
    bx.clone().setY(0).normalize().dot(fwd) > 0.75,
    `blocker face ${bx.dot(fwd).toFixed(3)}`,
  );
}

function assertStickLength(stick) {
  const shaft = stick.getObjectByName("goalieShaft");
  const blade = stick.getObjectByName("goalieBlade");
  const knob = stick.getObjectByName("goalieKnob");
  assert.equal(shaft.scale.y, GOALIE_STICK_LEN);
  const len = knob.position.distanceTo(blade.position);
  assert.ok(Math.abs(len - GOALIE_STICK_LEN) < 1e-6, `knob to heel ${len}`);
}

function assertIceOn(rig, x, z, front) {
  assertPerimeterBody(rig);
  assertHands(rig);
  assertStickLength(rig.stick);
  const ice = new THREE.Vector3();
  rig.stick.getObjectByName("goalieIce").getWorldPosition(ice);
  const grip = new THREE.Vector3();
  rig.stick.getWorldPosition(grip);
  const toIce = ice.clone().sub(grip);
  toIce.y = 0;
  const toPuck = new THREE.Vector3(x - grip.x, 0, z - grip.z);
  if (toPuck.length() > 0.05 && toIce.length() > 0.05) {
    assert.ok(toIce.normalize().dot(toPuck.normalize()) > 0.85, "blade is not aimed toward the puck");
  }
  // The shaft no longer stretches to the puck, so a high grip leaves the heel above the ice.
  assert.ok(ice.y > 0.02, `ice y ${ice.y.toFixed(3)}`);
  const { fwd, origin } = basis(rig.root);
  const iceFwd = (ice.x - origin.x) * fwd.x + (ice.z - origin.z) * fwd.z;
  assert.ok(
    iceFwd > front + 0.12,
    `ice ${iceFwd.toFixed(3)} is not in front of the pads ${front.toFixed(3)}`,
  );
  const low = stickLow(rig.stick);
  // Root scale (1.14, 1, 1.14) shears a flat blade, so a corner sits a few millimeters under the center.
  assert.ok(low > 0.015, `stick dug in at ${low.toFixed(3)}`);
}

test("goalie shaft stays the upright length", () => {
  const shaft = new THREE.Group();
  const knob = new THREE.Object3D();
  knob.name = "goalieKnob";
  const blade = new THREE.Object3D();
  blade.name = "goalieBlade";
  stance.layoutGoalieStick(shaft, knob, blade);
  assert.equal(shaft.scale.y, 1.326);
  assert.ok(Math.abs(knob.position.y - 1.326 / 3) < 1e-9);
  assert.ok(Math.abs(blade.position.y - (-2 * 1.326) / 3) < 1e-9);
  assert.ok(Math.abs(knob.position.distanceTo(blade.position) - 1.326) < 1e-9);
});

test("play pose keeps the perimeter body and puts both hands on the stick", () => {
  // Root sits at (12, 0, −6). These puck points are world literals.
  // ry = π/2: local +Z is world +X. up × that forward is world −Z, the catcher.
  // ry = π/2+π: local +Z is world −X. up × that forward is world +Z, the catcher.
  const cases = [
    {
      yaw: Math.PI / 2,
      worldFwd: new THREE.Vector3(1, 0, 0),
      catcherSide: [12 + 0.9, -6 - 0.4],
      blockerSide: [12 + 0.85, -6 + 0.35],
    },
    {
      yaw: Math.PI / 2 + Math.PI,
      worldFwd: new THREE.Vector3(-1, 0, 0),
      catcherSide: [12 - 0.9, -6 + 0.4],
      blockerSide: [12 - 0.85, -6 - 0.35],
    },
  ];
  for (const row of cases) {
    const rig = buildGoalie(row.yaw);
    const { fwd } = basis(rig.root);
    assert.ok(
      fwd.dot(row.worldFwd) > 0.99,
      `root forward ${fwd.x.toFixed(3)}, ${fwd.z.toFixed(3)}`,
    );
    for (const [x, z] of [row.catcherSide, row.blockerSide]) {
      const front = Math.max(padFrontOf(rig.root, rig.lShin), padFrontOf(rig.root, rig.rShin));
      poseGoaliePlay(
        rig.lArm,
        rig.lFore,
        rig.rArm,
        rig.rFore,
        rig.stick,
        x,
        z,
        front,
        palmAxis,
        boardAxis,
      );
      assertIceOn(rig, x, z, front);
    }
  }
});

test("a puck behind the pads or past reach still plants the blade in front", () => {
  const rig = buildGoalie(Math.PI / 2);
  const behind = play(rig, -0.4, -0.2);
  assertPerimeterBody(rig);
  assertHands(rig);
  const ice = new THREE.Vector3();
  rig.stick.getObjectByName("goalieIce").getWorldPosition(ice);
  const { fwd, origin } = basis(rig.root);
  const iceFwd = (ice.x - origin.x) * fwd.x + (ice.z - origin.z) * fwd.z;
  assert.ok(iceFwd > behind.front + 0.12);
  assert.ok(Math.hypot(ice.x - behind.spot.x, ice.z - behind.spot.z) > 0.3);

  const far = buildGoalie(Math.PI / 2);
  const held = play(far, 1.05, 0);
  const iceHold = new THREE.Vector3();
  far.stick.getObjectByName("goalieIce").getWorldPosition(iceHold);
  const { fwd: farFwd, origin: farOrigin } = basis(far.root);
  const farIceFwd = (iceHold.x - farOrigin.x) * farFwd.x + (iceHold.z - farOrigin.z) * farFwd.z;
  assert.ok(farIceFwd > held.front + 0.12, `far ice ${farIceFwd.toFixed(3)} is not in front of the pads`);
  assertStickLength(far.stick);
  assertHands(far);
});

function live() {
  useGame.setState({ playing: true, paused: false, offsides: false });
  resetWorld();
  world.faceoff = false;
  world.faceoffPhase = "live";
  world.stoppage = false;
  world.whistle = null;
  world.goalieShot = null;
  world.reboundN = 0;
  world.goalieSaveT = -10;
  world.lastShooter = null;
  world.lastPass = -10;
  world.lastShoot = -10;
  world.lastShotCorner = false;
  world.puck.owner = null;
  world.puck.y = 0.042;
  world.puck.vx = 0;
  world.puck.vy = 0;
  world.puck.vz = 0;
  useGame.getState().setWhistle(null);
  useGame.getState().setGoalSide(null);
}

function goalie(side) {
  const s = world.skaters.find((sk) => sk.kind === "goalie" && sk.side === side);
  assert.ok(s, side);
  return s;
}

function parkExcept(id) {
  for (const s of world.skaters) {
    if (s.id === id) continue;
    s.x = 0;
    s.z = (s.id % 2 === 0 ? 1 : -1) * (6 + s.id * 0.4);
    s.vx = 0;
    s.vz = 0;
  }
}

function calmSkaters() {
  for (const s of world.skaters) {
    s.dive = 0;
    s.tumble = 0;
    s.celebrate = 0;
    s.gloveFlash = 0;
    s.coverPose = 0;
    s.stun = 0;
    s.struck = 0;
    s.vx = 0;
    s.vz = 0;
  }
}

test("play pose is a wind-up or release, not a loose puck or a save", () => {
  live();
  world.homeAttack = 1;
  const away = goalie("away");
  const home = goalie("home");
  const mouth = GOAL_LINE_X;
  away.x = mouth - 0.9;
  away.z = 0;
  world.puck.x = mouth - 3.1;
  world.puck.z = 0.4;
  world.puck.y = 0.042;
  parkExcept(away.id);
  assert.equal(goaliePlaysPuck(away), false);
  stepSim(1 / 60);
  assert.notEqual(world.puck.owner, away.id);
  assert.equal(goaliePlaysPuck(away), false);
  assert.equal(goaliePlayPuckPose(away), null);
  assert.equal(goalieZKind(away), "butterfly");

  const shooter = world.skaters.find((s) => s.side === "home" && s.kind !== "goalie");
  world.lastShooter = shooter.id;
  world.lastShoot = world.time;
  world.lastPass = -10;
  world.puck.vx = 12;
  world.puck.vz = 0;
  assert.equal(goalieShotSave(away), true);
  assert.equal(goaliePlaysPuck(away), false);

  world.puck.vx = 0;
  world.puck.vz = 0;
  world.lastShooter = null;
  world.reboundN = 1;
  world.goalieSaveT = world.time;
  assert.equal(goaliePlaysPuck(away), false);
  world.goalieSaveT = world.time - 3;
  assert.equal(goaliePlaysPuck(away), false);
  world.reboundN = 0;

  world.puck.owner = away.id;
  world.reboundN = 1;
  world.goalieSaveT = world.time;
  away.coverPose = 0;
  away.gloveFlash = 0;
  away.windup = 0;
  assert.equal(goaliePlaysPuck(away), false);
  assert.equal(goaliePlayPuckPose(away), null);
  away.windup = 0.35;
  assert.equal(goaliePlaysPuck(away), true);
  assert.equal(goaliePlayPuckPose(away), "goaliePlayPuck1");
  away.windup = 0;
  assert.equal(goaliePlaysPuck(away), false);
  away.coverPose = 0.2;
  assert.equal(goaliePlaysPuck(away), false);
  away.coverPose = 0;
  away.gloveFlash = 0.3;
  assert.equal(goaliePlaysPuck(away), false);
  away.gloveFlash = 0;
  world.goalieShot = "out";
  assert.equal(goaliePlaysPuck(away), false);
  world.goalieShot = null;
  world.faceoff = true;
  assert.equal(goaliePlaysPuck(away), false);
  world.faceoff = false;
  world.stoppage = true;
  assert.equal(goaliePlaysPuck(away), false);
  world.stoppage = false;
  away.dive = 0.2;
  assert.equal(goaliePlaysPuck(away), false);
  away.dive = 0;
  world.puck.owner = null;
  world.reboundN = 0;
  world.goalieSaveT = -10;

  const homeMouth = -GOAL_LINE_X;
  world.userId = home.id;
  home.x = homeMouth + 1.1;
  home.z = 0;
  home.vx = 3;
  home.vz = 0;
  home.coverPose = 0;
  home.gloveFlash = 0;
  home.dive = 0;
  world.puck.x = homeMouth + 3.4;
  world.puck.z = 0;
  world.puck.y = 0.042;
  world.puck.vx = 0;
  world.puck.vz = 0;
  world.puck.owner = null;
  assert.equal(goaliePlaysPuck(home), false);
  assert.equal(goaliePlayPuckPose(home), null);
  world.lastShooter = shooter.id;
  world.lastShoot = world.time;
  world.lastPass = -10;
  world.puck.vx = -12;
  assert.equal(goalieShotSave(home), true);
  assert.equal(goaliePlaysPuck(home), false);
  world.puck.vx = 0;
  world.lastShooter = null;
  home.vx = 0;
  home.vz = 0;
  home.x = homeMouth + 2.5;
  world.puck.x = homeMouth + 4.4;
  assert.equal(goaliePlaysPuck(home), false);
  home.x = homeMouth + 0.7;
  assert.equal(goaliePlaysPuck(home), false);

  calmSkaters();
  world.stoppage = false;
  world.whistle = null;
  world.faceoff = false;
  world.goalSide = null;
  world.goalTicker = 0;
  world.periodOver = false;
  world.goalieShot = null;
  world.reboundN = 0;
  world.goalieSaveT = -10;
  world.lastShotCorner = false;
  world.puck.owner = null;
  useGame.getState().setWhistle(null);
  useGame.getState().setGoalSide(null);
  useGame.getState().setPeriodOver(false);
  const hw = GOAL_W / 2;
  away.x = mouth - 0.9;
  away.z = 0;
  parkExcept(away.id);
  world.userId = home.id;
  home.x = 0;
  home.z = 8;
  world.lastShooter = shooter.id;
  world.lastShoot = world.time;
  world.lastPass = -10;
  world.puck.x = mouth - 0.55;
  world.puck.z = hw;
  world.puck.y = 0.2;
  world.puck.vx = 40;
  world.puck.vz = 0;
  world.puck.vy = 0;
  stepSim(1 / 60);
  calmSkaters();
  world.stoppage = false;
  world.whistle = null;
  world.faceoff = false;
  world.goalSide = null;
  world.goalTicker = 0;
  world.periodOver = false;
  world.goalieShot = null;
  world.reboundN = 0;
  world.goalieSaveT = -10;
  world.lastShooter = null;
  world.puck.owner = null;
  world.puck.y = 0.042;
  world.puck.vy = 0;
  useGame.getState().setWhistle(null);
  useGame.getState().setGoalSide(null);
  useGame.getState().setPeriodOver(false);
  away.x = mouth - 0.9;
  away.z = 0;
  world.puck.x = mouth - 3.1;
  world.puck.z = 0.4;
  world.puck.vx = 0;
  world.puck.vz = 0;
  parkExcept(away.id);
  stepSim(1 / 60);
  assert.notEqual(world.puck.owner, away.id);
  assert.equal(goaliePlaysPuck(away), false, "iron window should keep the save pose");
  world.time += 3;
  away.x = mouth - 0.9;
  away.z = 0;
  away.vx = 0;
  away.vz = 0;
  world.puck.x = mouth - 3.1;
  world.puck.z = 0.4;
  world.puck.vx = 0;
  world.puck.vz = 0;
  world.puck.owner = null;
  world.reboundN = 0;
  world.goalieSaveT = -10;
  world.goalieShot = null;
  world.lastShooter = null;
  parkExcept(away.id);
  stepSim(1 / 60);
  assert.equal(goaliePlaysPuck(away), false);
  assert.equal(goaliePlayPuckPose(away), null);
});

function plantCarrier(carrier, goalieSkater) {
  const end = defendDir("home");
  const mouth = end * GOAL_LINE_X;
  for (const s of world.skaters) {
    s.dive = 0;
    s.tumble = 0;
    s.celebrate = 0;
    s.gloveFlash = 0;
    s.coverPose = 0;
    s.windup = 0;
    s.follow = 0;
    s.stun = 0;
    s.struck = 0;
    s.vx = 0;
    s.vz = 0;
  }
  goalieSkater.x = mouth - end * 0.9;
  goalieSkater.z = 0;
  carrier.x = mouth - end * 8;
  carrier.z = 5;
  carrier.number = 8;
  world.userId = carrier.id;
  world.puck.owner = carrier.id;
  world.puck.x = carrier.x + end * 0.4;
  world.puck.z = carrier.z;
  world.puck.y = 0.042;
  world.puck.vx = 0;
  world.puck.vz = 0;
  world.puck.vy = 0;
  world.faceoff = false;
  world.faceoffPhase = "live";
  world.stoppage = false;
  world.whistle = null;
  world.goalieShot = null;
  world.replay = false;
}

test("frame 1348 keeps the goalie off play-puck, and the download shows that pose", () => {
  useGame.setState({ playing: true, paused: false, offsides: false });
  useGame.getState().setClockMode("game");
  resetWorld();
  world.faceoff = false;
  world.faceoffPhase = "live";
  world.stoppage = false;
  world.whistle = null;
  const homeG = goalie("home");
  const rd = world.skaters.find((s) => s.side === "home" && s.kind === "defense" && s.number === 8);
  assert.equal(homeG.number, 39);
  assert.ok(rd, "home RD #8");
  for (let i = 0; i < 40; i++) stepSim(1 / 60);
  plantCarrier(rd, homeG);
  stepSim(1 / 60);
  assert.equal(world.puck.owner, rd.id);
  const livePose = inferNamedPose(homeG, homeG.id);
  assert.notEqual(livePose, "goaliePlayPuck1");
  assert.notEqual(livePose, "goaliePlayPuck2");
  assert.equal(goaliePlaysPuck(homeG), false);
  setInjectedKeys([]);
  useGame.getState().setPaused(true);
  let release = null;
  try {
    assert.equal(beginPauseReplay(), true);
    world.replayPlaying = false;
    seekReplay(1);
    markReplayRange();
    seekReplay(0);
    markReplayRange();
    const range = exportReplayRange();
    assert.ok(range && range.length > 1);
    const frame = range[range.length - 1];
    const row = frame.adjusted.players.find((p) => p.id === homeG.id);
    assert.ok(row);
    assert.equal(row.pose, livePose);
    assert.notEqual(row.pose, "goaliePlayPuck1");
    assert.notEqual(row.pose, "goaliePlayPuck2");
    assert.equal(frame.adjusted.puck.owner, rd.id);
    release = mountFormation(frame.adjusted);
    const shown = world.skaters.find((s) => s.id === homeG.id);
    assert.ok(shown);
    assert.equal(inferNamedPose(shown, shown.id), livePose);
  } finally {
    if (release) release();
    if (world.replay) stopPauseReplay();
    setInjectedKeys([]);
    useGame.getState().setPaused(false);
  }
});

test("a downloaded goalie windup keeps the play-puck pose", () => {
  useGame.setState({ playing: true, paused: false, offsides: false });
  useGame.getState().setClockMode("game");
  resetWorld();
  world.faceoff = false;
  world.faceoffPhase = "live";
  world.stoppage = false;
  world.whistle = null;
  const g = goalie("home");
  world.userId = g.id;
  for (let i = 0; i < 40; i++) stepSim(1 / 60);
  g.x = 0;
  g.z = 0;
  g.vx = 0;
  g.vz = 0;
  g.dive = 0;
  g.coverPose = 0;
  g.gloveFlash = 0;
  g.windup = 0;
  world.coverT = 1;
  world.puck.owner = g.id;
  world.puck.x = g.x;
  world.puck.z = g.z;
  world.puck.y = 0.042;
  world.puck.vx = 0;
  world.puck.vz = 0;
  world.puck.vy = 0;
  world.faceoff = false;
  world.stoppage = false;
  world.whistle = null;
  world.goalieShot = null;
  setInjectedKeys(["KeyE"]);
  stepSim(1 / 60);
  const livePose = inferNamedPose(g, g.id);
  assert.equal(world.puck.owner, g.id);
  assert.equal(livePose, "goaliePlayPuck1");
  setInjectedKeys([]);
  useGame.getState().setPaused(true);
  let release = null;
  try {
    assert.equal(beginPauseReplay(), true);
    world.replayPlaying = false;
    seekReplay(1);
    markReplayRange();
    seekReplay(0);
    markReplayRange();
    const range = exportReplayRange();
    const frame = range[range.length - 1];
    const row = frame.adjusted.players.find((p) => p.id === g.id);
    assert.equal(row.pose, "goaliePlayPuck1");
    release = mountFormation(frame.adjusted);
    const shown = world.skaters.find((s) => s.id === g.id);
    assert.equal(inferNamedPose(shown, shown.id), "goaliePlayPuck1");
    assert.equal(goaliePlaysPuck(shown), false);
    assert.equal(goaliePlayPuckPose(shown), null);
  } finally {
    if (release) release();
    if (world.replay) stopPauseReplay();
    setInjectedKeys([]);
    useGame.getState().setPaused(false);
  }
});

test("a recorded frame stores each goalie's pose decision", () => {
  useGame.setState({ playing: true, paused: false, offsides: false });
  useGame.getState().setClockMode("game");
  resetWorld();
  world.faceoff = false;
  world.faceoffPhase = "live";
  world.stoppage = false;
  world.whistle = null;
  setInjectedKeys([]);
  for (let i = 0; i < 24; i++) stepSim(1 / 60);
  const goalies = world.skaters.filter((s) => s.kind === "goalie");
  assert.equal(goalies.length, 2);
  const live = new Map(
    goalies.map((s) => {
      const pose = inferNamedPose(s, s.id);
      const shotTopCornerHandNow = shotTopCornerHand(s);
      const ironDefensePoseNow = ironDefensePose(s);
      return [
        s.id,
        {
          goalieShotSave: goalieShotSave(s),
          goalieButterflyPose: goalieButterflyPose(s),
          shotTopCornerHand: shotTopCornerHandNow,
          ironDefensePose: ironDefensePoseNow,
          goalieZKind: goalieZKind(s),
          coverPose: s.coverPose,
          pose,
        },
      ];
    }),
  );
  useGame.getState().setPaused(true);
  try {
    assert.equal(beginPauseReplay(), true);
    world.replayPlaying = false;
    seekReplay(1);
    markReplayRange();
    seekReplay(0);
    markReplayRange();
    const range = exportReplayRange();
    assert.ok(range && range.length > 1);
    const frame = range[range.length - 1];
    const parsed = parseFormationJson(JSON.stringify(range));
    assert.ok(Array.isArray(parsed));
    const parsedFrame = parsed[parsed.length - 1];
    for (const side of [frame.original, frame.adjusted]) {
      const rows = side.players.filter((p) => p.kind === "goalie");
      assert.equal(rows.length, 2);
      for (const row of rows) {
        const d = row.goalieDecision;
        const expect = live.get(row.id);
        assert.ok(d, `goalie ${row.id} has no decision snapshot`);
        assert.ok(expect);
        assert.equal(typeof d.goalieShotSave, "boolean");
        assert.equal(d.goalieShotSave, expect.goalieShotSave);
        assert.equal(typeof d.goalieButterflyPose, "boolean");
        assert.equal(d.goalieButterflyPose, expect.goalieButterflyPose);
        assert.equal(typeof d.goalieCompactButterfly, "boolean");
        assert.equal(d.shotAimsTopCorner, d.shotTopCornerHand !== null);
        assert.equal(d.shotTopCornerHand, expect.shotTopCornerHand);
        assert.equal(d.ironDefensePose, expect.ironDefensePose);
        if (d.ironDefensePose === null) assert.equal(d.ironThreat, null);
        else {
          assert.ok(d.ironThreat);
          assert.ok(d.ironThreat.kind === "bar" || d.ironThreat.kind === "post");
          assert.equal(typeof d.ironThreat.y, "number");
          assert.equal(typeof d.ironThreat.z, "number");
        }
        assert.equal(d.goalieZKind, expect.goalieZKind);
        assert.equal(d.coverPose, expect.coverPose);
        assert.equal(typeof d.pose, "string");
        assert.equal(d.pose, row.pose);
        assert.equal(d.pose, expect.pose);
        const kept = parsedFrame.adjusted.players.find((p) => p.id === row.id);
        assert.deepEqual(kept.goalieDecision, d);
      }
      for (const row of side.players) {
        if (row.kind !== "goalie") assert.equal(row.goalieDecision, undefined);
      }
    }
  } finally {
    if (world.replay) stopPauseReplay();
    setInjectedKeys([]);
    useGame.getState().setPaused(false);
  }
});

const PUCK_Y = 0.042;
const BAR_R = GOAL_PIPE_R + 0.04;
const CIRCLE_TOP = GOAL_LINE_X - FACEOFF_EZ_X + FACEOFF_R;
// Horizontal drag means a slower shot from farther out dies before the post and bar sweeps reach the mouth.
const RELEASE = CIRCLE_TOP + 1.5;
const SHOT_V = 18;

function segCircle(x0, y0, x1, y1, cx, cy, rad) {
  const dx = x1 - x0;
  const dy = y1 - y0;
  const fx = x0 - cx;
  const fy = y0 - cy;
  const a = dx * dx + dy * dy;
  if (a < 1e-8) return null;
  const b = 2 * (fx * dx + fy * dy);
  const c = fx * fx + fy * fy - rad * rad;
  const disc = b * b - 4 * a * c;
  if (disc < 0) return null;
  const root = Math.sqrt(disc);
  const t1 = (-b - root) / (2 * a);
  const t2 = (-b + root) / (2 * a);
  const t = t1 >= 0 && t1 <= 1 ? t1 : t2 >= 0 && t2 <= 1 ? t2 : null;
  if (t === null) return null;
  return { t, x: x0 + dx * t, y: y0 + dy * t };
}

/** Same 1/60 step as the goalie bar and post sweeps. */
function predictShot(x0, z0, vx, vy, end) {
  const mouth = end * GOAL_LINE_X;
  const hw = GOAL_W / 2;
  let x = x0;
  let y = PUCK_Y;
  let z = z0;
  let pvx = vx;
  let pvy = vy;
  let pvz = 0;
  const dt = 1 / 60;
  const along0 = (mouth - x) * end;
  const steps = Math.min(150, Math.ceil(along0 / Math.max(3, pvx * end) / dt) + 8);
  let bar = false;
  let post = false;
  let yCross = null;
  for (let i = 0; i < steps; i++) {
    const px = x;
    const py = y;
    const pz = z;
    x += pvx * dt;
    z += pvz * dt;
    y += pvy * dt;
    pvy -= 12 * dt;
    if (y <= PUCK_Y) {
      y = PUCK_Y;
      if (pvy < 0) pvy *= -0.28;
      if (Math.abs(pvy) < 0.4) pvy = 0;
    }
    const damp = Math.exp(-0.2 * dt);
    pvx *= damp;
    pvz *= damp;
    const barHit = segCircle(px, py, x, y, mouth, GOAL_H, BAR_R);
    if (barHit) {
      const zHit = pz + (z - pz) * barHit.t;
      if (Math.abs(zHit) <= hw + 0.02) bar = true;
    }
    for (const zPost of [hw, -hw]) {
      const postHit = segCircle(px, pz, x, z, mouth, zPost, 0.11);
      if (!postHit) continue;
      const yHit = py + (y - py) * postHit.t;
      if (yHit <= GOAL_H + 0.08 && yHit >= -0.02) post = true;
    }
    if (yCross === null && (px - mouth) * end <= 0 && (x - mouth) * end >= 0) {
      const span = x - px || 1;
      yCross = py + (y - py) * ((mouth - px) / span);
    }
    if ((px - mouth) * end < 0.2 && (x - mouth) * end > 0.28) break;
    if (Math.hypot(pvx, pvz) < 2.2) break;
  }
  return { bar, post, yCross };
}

function vyAimedAtBar(x, z, vx, end) {
  let lo = null;
  let hi = null;
  for (let vy = 2; vy <= 32; vy += 0.04) {
    const hit = predictShot(x, z, vx, vy, end);
    if (hit.bar && !hit.post) {
      if (lo === null) lo = vy;
      hi = vy;
    } else if (lo !== null) {
      break;
    }
  }
  assert.ok(lo !== null && hi !== null, "no crossbar loft");
  return (lo + hi) / 2;
}

function vyClearlyOver(x, z, vx, end) {
  for (let vy = 6; vy <= 40; vy += 0.08) {
    const hit = predictShot(x, z, vx, vy, end);
    if (!hit.bar && !hit.post && hit.yCross !== null && hit.yCross > GOAL_H + 0.45) return vy;
  }
  assert.fail("no over-bar loft");
}

function vyAimedAtPost(x, z, vx, end) {
  let best = null;
  for (let vy = 0; vy <= 14; vy += 0.04) {
    const hit = predictShot(x, z, vx, vy, end);
    if (!hit.post || hit.bar || hit.yCross === null || hit.yCross > 0.7) continue;
    const err = Math.abs(hit.yCross - 0.45);
    if (!best || err < best.err) best = { vy, err };
  }
  assert.ok(best, "no post loft");
  return best.vy;
}

const IRON_POSES = new Set([
  "goalieUpright",
  "goalieGloveSave",
  "goalieBlockerSave",
  "goalieUprightGlove",
  "goalieUprightBlocker",
]);

function playingIron(g) {
  return IRON_POSES.has(ironDefensePose(g)) && goalieZKind(g) !== "butterfly";
}

function placeLongShot(end, z, vy) {
  live();
  const mouth = end * GOAL_LINE_X;
  const g = world.skaters.find((s) => s.kind === "goalie" && defendDir(s.side) === end);
  assert.ok(g);
  const shooter = world.skaters.find((s) => s.side !== g.side && s.kind !== "goalie");
  assert.ok(shooter);
  world.userId = shooter.id;
  g.x = mouth - end * 0.9;
  g.z = 0;
  g.vx = 0;
  g.vz = 0;
  g.lean = 0;
  g.poke = 0;
  g.dive = 0;
  g.tumble = 0;
  g.coverPose = 0;
  g.lPad = 15 / 90;
  g.rPad = 15 / 90;
  world.puck.owner = null;
  world.puck.x = mouth - end * RELEASE;
  world.puck.z = z;
  world.puck.y = PUCK_Y;
  world.puck.vx = 0;
  world.puck.vy = 0;
  world.puck.vz = 0;
  parkExcept(g.id);
  calmSkaters();
  g.x = mouth - end * 0.9;
  g.z = 0;
  assert.ok((mouth - world.puck.x) * end > CIRCLE_TOP + 1);
  assert.equal(goalieButterflyPose(g), false);
  assert.notEqual(goalieZKind(g), "butterfly");
  assert.equal(goalieShotSave(g), false);
  world.lastShooter = shooter.id;
  world.lastShoot = world.time;
  world.lastPass = -10;
  world.puck.vx = end * SHOT_V;
  world.puck.vy = vy;
  world.puck.vz = 0;
  return { g, x0: g.x, mouth };
}

test("a long shot at the crossbar leaves idle and plays the save", () => {
  for (const end of [1, -1]) {
    const mouth = end * GOAL_LINE_X;
    const x = mouth - end * RELEASE;
    const vx = end * SHOT_V;
    const vy = vyAimedAtBar(x, 0, vx, end);
    const aimed = predictShot(x, 0, vx, vy, end);
    assert.equal(aimed.bar, true, `end ${end} loft must meet the bar`);
    assert.equal(aimed.post, false);

    const { g, x0 } = placeLongShot(end, 0, vy);
    let leftIdle = false;
    let challenged = false;
    let stillSaving = false;
    let pose = null;
    for (let i = 0; i < 200; i++) {
      const along = (mouth - world.puck.x) * end;
      if (along < 0.35) break;
      parkExcept(g.id);
      stepSim(1 / 60);
      const alongAfter = (mouth - world.puck.x) * end;
      const toward = (g.x - x0) * end;
      const now = ironDefensePose(g);
      if (now) pose = now;
      if (playingIron(g)) leftIdle = true;
      if (toward > 0.2) challenged = true;
      if (
        alongAfter < 4 &&
        alongAfter > 0.2 &&
        now === "goalieUpright" &&
        goalieButterflyPose(g) === false &&
        g.lean > 0.22 &&
        toward > 0.2
      ) {
        stillSaving = true;
      }
      if (alongAfter < 0.2) break;
    }
    assert.equal(pose, "goalieUpright", `end ${end} center bar pose`);
    assert.equal(leftIdle, true, `end ${end} stayed idle`);
    assert.equal(challenged, true, `end ${end} watched from the crease`);
    assert.equal(stillSaving, true, `end ${end} dropped the save before the puck arrived`);
  }
});

test("a shot clearly over the bar can still be watched", () => {
  for (const end of [1, -1]) {
    const mouth = end * GOAL_LINE_X;
    const x = mouth - end * RELEASE;
    const vx = end * SHOT_V;
    const vy = vyClearlyOver(x, 0, vx, end);
    const aimed = predictShot(x, 0, vx, vy, end);
    assert.equal(aimed.bar, false);
    assert.ok(aimed.yCross > GOAL_H + 0.45);

    const { g, x0 } = placeLongShot(end, 0, vy);
    let maxToward = 0;
    let maxAbsZ = 0;
    let maxLean = 0;
    for (let i = 0; i < 200; i++) {
      const along = (mouth - world.puck.x) * end;
      if (along < 0.3) break;
      parkExcept(g.id);
      stepSim(1 / 60);
      maxToward = Math.max(maxToward, (g.x - x0) * end);
      maxAbsZ = Math.max(maxAbsZ, Math.abs(g.z));
      maxLean = Math.max(maxLean, g.lean);
      if ((mouth - world.puck.x) * end < 0.2) break;
    }
    assert.ok(maxToward < 0.2, `end ${end} challenged a miss (${maxToward})`);
    assert.ok(maxAbsZ < 0.25, `end ${end} slid on a miss (${maxAbsZ})`);
    assert.ok(maxLean < 0.2, `end ${end} leaned into a miss (${maxLean})`);
  }
});

test("a long shot at the post still slides off the crease", () => {
  for (const end of [1, -1]) {
    for (const zSign of [1, -1]) {
      const mouth = end * GOAL_LINE_X;
      const z = zSign * (GOAL_W / 2);
      const x = mouth - end * RELEASE;
      const vx = end * SHOT_V;
      const vy = vyAimedAtPost(x, z, vx, end);
      const aimed = predictShot(x, z, vx, vy, end);
      assert.equal(aimed.post, true, `end ${end} post ${zSign}`);
      assert.equal(aimed.bar, false);

      const { g } = placeLongShot(end, z, vy);
      let leftIdle = false;
      let slid = false;
      for (let i = 0; i < 200; i++) {
        const along = (mouth - world.puck.x) * end;
        if (along < 0.35) break;
        parkExcept(g.id);
        stepSim(1 / 60);
        if (playingIron(g)) leftIdle = true;
        if ((g.z - 0) * zSign > 0.25 && g.lean > 0.22) slid = true;
        if ((mouth - world.puck.x) * end < 0.2) break;
      }
      assert.equal(leftIdle, true, `end ${end} post ${zSign} stayed idle`);
      assert.equal(slid, true, `end ${end} post ${zSign} did not slide`);
    }
  }
});

test("a goalie standing off the iron is watching", () => {
  live();
  const end = defendDir("home");
  const g = goalie("home");
  const mouth = end * GOAL_LINE_X;
  g.x = mouth - end * 0.9;
  g.z = 0;
  g.lean = 0.08;
  g.dive = 0;
  g.tumble = 0;
  g.struck = 0;
  const zBar = (GOAL_W / 2) * 0.8;
  assert.equal(ironWasWatched(end, "bar", zBar), true);
  g.x = mouth - end * 0.62;
  g.z = Math.max(-(GOAL_W / 2 - 0.2), Math.min(GOAL_W / 2 - 0.2, zBar));
  g.lean = 0.26;
  assert.equal(ironWasWatched(end, "bar", zBar), false);
});

test("a long blocker save is placed and a zone one is not", () => {
  live();
  const end = defendDir("home") >= 0 ? 1 : -1;
  const g = goalie("home");
  const mouth = end * GOAL_LINE_X;
  g.x = mouth - end * 1.05;
  g.z = 0;
  g.yaw = faceYaw("home");
  const mate = world.skaters.find((s) => s.side === "home" && s.kind !== "goalie");
  const foe = world.skaters.find((s) => s.side !== "home" && s.kind !== "goalie");
  assert.ok(mate && foe);
  mate.x = g.x - end * 6;
  mate.z = 2.2;
  foe.x = g.x - end * 4.5;
  foe.z = -3.2;
  for (const s of world.skaters) {
    if (s.id === g.id || s.id === mate.id || s.id === foe.id) continue;
    s.x = -end * 40;
    s.z = 18;
  }
  world.lastShotDist = 28;
  const placed = planBlockerRebound(g, g.x, 0.45, g.z + 0.35, 0.15);
  assert.equal(placed.controlled, true);
  const toMate = (mate.x - g.x) * placed.vx + (mate.z - g.z) * placed.vz;
  assert.ok(toMate > 0, "a long blocker save should go toward a teammate");
  assert.ok(placed.vy < 1.3, `placed rebound loft ${placed.vy}`);
  const away = planBlockerRebound(g, g.x, 0.45, g.z + 0.35, 0.9);
  assert.equal(away.controlled, true);
  assert.ok(away.vz * (foe.z - g.z) < 0, "a long blocker save should leave the opponent");
  assert.ok(away.vy < 1.3);

  world.lastShotDist = 8;
  const endGlass = planBlockerRebound(g, g.x, 0.45, g.z + 0.35, 0.05);
  const sideGlass = planBlockerRebound(g, g.x, 0.45, g.z + 0.35, 0.25);
  const corner = planBlockerRebound(g, g.x, 0.45, g.z + 0.35, 0.42);
  const over = planBlockerRebound(g, g.x, 0.45, g.z + 0.35, 0.62);
  const fromMate = planBlockerRebound(g, g.x, 0.45, g.z + 0.35, 0.78);
  const atFoe = planBlockerRebound(g, g.x, 0.45, g.z + 0.35, 0.95);
  for (const plan of [endGlass, sideGlass, corner, over, fromMate, atFoe]) {
    assert.equal(plan.controlled, false);
  }
  assert.ok(endGlass.vx * end > 0.3, "zone rebound can hit the end glass");
  assert.ok(endGlass.vy > 1.4);
  assert.ok(Math.abs(sideGlass.vz) > Math.abs(sideGlass.vx), "zone rebound can hit the side glass");
  assert.ok(corner.vx * end > 0.2 && Math.abs(corner.vz) > 1, "zone rebound can hit the corner");
  assert.ok(over.vy > endGlass.vy, "a zone rebound can clear the glass");
  assert.ok(fromMate.vz * (mate.z - g.z) < 0, "a zone rebound can leave a teammate");
  const towardFoe = (foe.x - g.x) * atFoe.vx + (foe.z - g.z) * atFoe.vz;
  assert.ok(towardFoe > 0, "a zone rebound can go toward the other team");
});

test("a low stick rebound stays on the ice or goes back", () => {
  live();
  const end = defendDir("home") >= 0 ? 1 : -1;
  const g = goalie("home");
  const mouth = end * GOAL_LINE_X;
  g.x = mouth - end * 1.05;
  g.z = 0.15;
  g.yaw = faceYaw("home");
  const blade = stickBlade(g);
  const low = planLowStickRebound(end, blade.x, 0.12, blade.z, 0.1, 0.4);
  assert.equal(low.net, false);
  assert.ok(low.vy < 1.2, `low rebound left the ice at vy ${low.vy}`);
  assert.ok(low.vx * -end > 1, "low rebound should stay in front of the goal line");
  const net = planLowStickRebound(end, blade.x, 0.12, blade.z, 0.8, 0.05);
  assert.equal(net.net, true);
  assert.ok(net.vx * end > 1, "a stick kick into the net goes back");
  assert.ok(net.vy > 1.5, "a stick kick into the net is lifted");
  const board = planLowStickRebound(end, blade.x, 0.12, blade.z, 0.8, 0.3);
  const glass = planLowStickRebound(end, blade.x, 0.12, blade.z, 0.8, 0.6);
  const crowd = planLowStickRebound(end, blade.x, 0.12, blade.z, 0.8, 0.9);
  for (const plan of [board, glass, crowd]) {
    assert.equal(plan.net, false);
    assert.ok(plan.vx * end > 0.4, "high stick kick should travel back");
  }
  assert.ok(glass.vy > board.vy + 0.4, "glass is above the boards");
  assert.ok(crowd.vy > glass.vy + 0.4, "the crowd kick clears the glass");
});

test("a low shot on the goalie stick does not pop up in front", () => {
  let saw = 0;
  let popped = 0;
  for (let n = 0; n < 12; n++) {
    live();
    const end = defendDir("home") >= 0 ? 1 : -1;
    const g = goalie("home");
    g.stun = 0.3;
    g.yaw = faceYaw("home");
    g.vx = 0;
    g.vz = 0;
    const blade = stickBlade(g);
    const shooter = world.skaters.find((s) => s.side !== "home" && s.kind !== "goalie");
    world.userId = shooter.id;
    world.lastUserActT = world.time;
    world.lastShooter = shooter.id;
    world.lastShoot = world.time;
    world.lastPass = -10;
    world.puck.owner = null;
    world.puck.x = blade.x - end * 0.15;
    world.puck.z = blade.z;
    world.puck.y = 0.14;
    world.puck.vx = end * 18;
    world.puck.vy = 0;
    world.puck.vz = 0;
    world.reboundN = 0;
    parkExcept(g.id);
    stepSim(1 / 60);
    if (world.reboundN < 1 || world.puck.owner !== null) continue;
    saw++;
    const forward = world.puck.vx * -end;
    if (world.puck.vy > 1.6 && forward > 0.8) popped++;
  }
  assert.ok(saw > 0, "the stick never played the low shot");
  assert.equal(popped, 0);
});

test("a passive iron watch can deflect in", () => {
  assert.equal(deflectIronIn(true, "out", 0.1), "in");
  assert.equal(deflectIronIn(true, "back", 0.2), "in");
  assert.equal(deflectIronIn(true, "lodge", 0.37), "in");
  assert.equal(deflectIronIn(true, "out", 0.5), "out");
  assert.equal(deflectIronIn(true, "in", 0.1), "in");
  assert.equal(deflectIronIn(false, "out", 0.1), "out");
});

test("diving stick save needs a real shot the goalie cannot play in front", () => {
  live();
  const g = goalie("home");
  const end = defendDir("home") > 0 ? 1 : -1;
  const attack = -end;
  const foe = world.skaters.find((s) => s.side === "away" && s.kind !== "goalie");
  assert.ok(foe);
  const crease = new Set(["goalieButterfly", "goalieMid", "goalieUpright", "goaliePerimeter", "goalieCover"]);
  g.x = end * (GOAL_LINE_X - 0.85);
  g.z = 0;
  g.yaw = faceYaw("home");
  g.vx = 0;
  g.vz = 0;
  g.dive = 1.2;
  g.tumble = 0;
  g.celebrate = 0;
  g.coverPose = 0;
  g.struck = 0;
  g.stun = 0;
  world.puck.owner = null;
  world.puck.x = g.x + attack * 4;
  world.puck.z = 0;
  world.puck.y = 0.2;
  world.puck.vx = 0;
  world.puck.vy = 0;
  world.puck.vz = 0;
  world.lastShooter = null;
  world.lastShoot = -10;
  world.lastPass = -10;
  // Home faces the attack. +Z is the goalie's left, the stick-dive side.
  g.vz = 1;
  assert.equal(goalieDiveSavePose(g), "goalieDivingStickSave");
  assert.equal(goalieShotSave(g), false);
  const quiet = inferNamedPose(g, g.id);
  assert.notEqual(quiet, "goalieDivingStickSave");
  assert.ok(crease.has(quiet), quiet);

  world.puck.vx = end * 12;
  world.lastShooter = foe.id;
  world.lastShoot = world.time;
  world.lastPass = -10;
  assert.equal(goalieShotSave(g), true);
  assert.equal(inferNamedPose(g, g.id), "goalieDivingStickSave");

  world.puck.x = g.x + attack * 0.4;
  world.puck.z = 0;
  const inFront = inferNamedPose(g, g.id);
  assert.notEqual(inFront, "goalieDivingStickSave");

  world.puck.x = g.x + end * 0.6;
  world.puck.z = 0;
  assert.equal(inferNamedPose(g, g.id), "goalieDivingStickSave");

  g.x = end * (GOAL_LINE_X + 0.31);
  world.puck.x = g.x + attack * 4;
  world.puck.z = 0;
  assert.notEqual(inferNamedPose(g, g.id), "goalieDivingStickSave");
});

test("poke check is a close loose puck in front of the goal line, not a carried puck", () => {
  live();
  const g = goalie("home");
  const end = defendDir("home") > 0 ? 1 : -1;
  const attack = -end;
  g.x = end * (GOAL_LINE_X - 0.85);
  g.z = 0;
  g.yaw = faceYaw("home");
  g.vx = 0;
  g.vz = 0;
  g.dive = 0;
  g.tumble = 0;
  g.celebrate = 0;
  g.coverPose = 0;
  g.struck = 0;
  g.stun = 0;
  const foe = world.skaters.find((s) => s.side === "away" && s.kind !== "goalie");
  const mate = world.skaters.find((s) => s.side === "home" && s.kind !== "goalie");
  assert.ok(foe && mate);
  const crease = new Set(["goalieButterfly", "goalieMid", "goalieUpright", "goaliePerimeter", "goalieCover"]);
  world.puck.owner = null;
  world.puck.x = g.x + attack * 1.5;
  world.puck.y = 0.08;
  world.puck.z = 0;
  world.puck.vx = 0;
  world.puck.vy = 0;
  world.puck.vz = 0;
  assert.equal(goaliePokeCheckPose(g), true);
  assert.equal(inferNamedPose(g, g.id), "goaliePokeCheck");

  world.puck.x = g.x + attack * 2.5;
  assert.equal(goaliePokeCheckPose(g), true);
  world.puck.x = g.x + attack * 2.51;
  assert.equal(goaliePokeCheckPose(g), false);
  assert.ok(crease.has(inferNamedPose(g, g.id)), inferNamedPose(g, g.id));

  world.puck.x = g.x + attack * 1.5;
  g.x = end * (GOAL_LINE_X + 0.16);
  assert.equal(goaliePokeCheckPose(g), false);
  assert.ok(crease.has(inferNamedPose(g, g.id)), inferNamedPose(g, g.id));

  g.x = end * (GOAL_LINE_X - 0.85);
  world.puck.x = g.x + attack * 1.5;
  world.puck.vx = end * 12;
  world.lastShooter = foe.id;
  world.lastShoot = world.time;
  world.lastPass = -10;
  assert.equal(goaliePokeCheckPose(g), false);
  assert.notEqual(inferNamedPose(g, g.id), "goaliePokeCheck");

  world.puck.vx = 0;
  world.lastShooter = null;
  world.puck.owner = foe.id;
  assert.equal(goaliePokeCheckPose(g), false);
  world.puck.owner = g.id;
  assert.equal(goaliePokeCheckPose(g), false);
  world.puck.owner = mate.id;
  assert.equal(goaliePokeCheckPose(g), false);
});
