import assert from "node:assert/strict";
import test from "node:test";
import * as THREE from "three";
import {
  goaliePartShapeBounds,
  goaliePartShapeHits,
  goaliePartShapeSweep,
} from "../src/game/goalieParts.ts";

function worldMatrix(obj) {
  return Array.from(obj.matrixWorld.elements);
}

function boxShape(obj, box) {
  return { kind: "box", m: worldMatrix(obj), ...box };
}

test("sheared box matches the mesh local frame", () => {
  const root = new THREE.Group();
  root.scale.set(1.14, 1, 1.14);
  root.rotation.y = Math.PI / 2;
  const part = new THREE.Group();
  part.position.set(0.2, 1.1, -0.4);
  part.rotation.set(0.35, -0.5, 0.8);
  root.add(part);
  root.updateWorldMatrix(true, true);
  const box = { cx: 0, cy: -0.14, cz: 0.02, hx: 0.06, hy: 0.14, hz: 0.07 };
  const shape = boxShape(part, box);
  const at = (x, y, z) => part.localToWorld(new THREE.Vector3(x, y, z));
  const center = at(box.cx, box.cy, box.cz);
  assert.equal(goaliePartShapeHits([shape], center.x, center.y, center.z), true);
  const inside = at(box.cx + box.hx - 1e-4, box.cy - box.hy + 1e-4, box.cz + box.hz - 1e-4);
  assert.equal(goaliePartShapeHits([shape], inside.x, inside.y, inside.z), true);
  for (const [x, y, z] of [
    [box.cx + box.hx + 1e-3, box.cy, box.cz],
    [box.cx - box.hx - 1e-3, box.cy, box.cz],
    [box.cx, box.cy + box.hy + 1e-3, box.cz],
    [box.cx, box.cy, box.cz - box.hz - 1e-3],
  ]) {
    const p = at(x, y, z);
    assert.equal(goaliePartShapeHits([shape], p.x, p.y, p.z), false, `${x},${y},${z}`);
  }
  // Root yaw π/2 sends local +Z to world +X and local +X to world −Z, then the 1.14 scale.
  const probe = new THREE.Object3D();
  root.add(probe);
  root.updateWorldMatrix(true, true);
  const plusZ = new THREE.Vector3(0, 0, 1)
    .applyMatrix4(probe.matrixWorld)
    .sub(new THREE.Vector3().setFromMatrixPosition(probe.matrixWorld));
  const plusX = new THREE.Vector3(1, 0, 0)
    .applyMatrix4(probe.matrixWorld)
    .sub(new THREE.Vector3().setFromMatrixPosition(probe.matrixWorld));
  assert.ok(plusZ.x > 1.1 && Math.abs(plusZ.z) < 1e-6, `local +Z -> ${plusZ.toArray()}`);
  assert.ok(plusX.z < -1.1 && Math.abs(plusX.x) < 1e-6, `local +X -> ${plusX.toArray()}`);
});

test("tapered shaft cylinder follows the mesh matrix", () => {
  const geo = new THREE.CylinderGeometry(0.009, 0.014, 1, 8);
  let topR = 0;
  let botR = 0;
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i);
    const r = Math.hypot(pos.getX(i), pos.getZ(i));
    if (y > 0.49) topR = Math.max(topR, r);
    if (y < -0.49) botR = Math.max(botR, r);
  }
  assert.ok(Math.abs(topR - 0.009) < 1e-6, `top radius ${topR}`);
  assert.ok(Math.abs(botR - 0.014) < 1e-6, `bottom radius ${botR}`);

  const root = new THREE.Group();
  root.scale.set(1.14, 1, 1.14);
  root.rotation.set(0.2, 1.1, -0.4);
  const shaft = new THREE.Group();
  shaft.position.set(0.1, -0.4, 0.2);
  shaft.scale.set(1, 1.326, 1);
  shaft.rotation.set(-0.6, 0.3, 0.15);
  const mesh = new THREE.Mesh(geo);
  mesh.position.set(0, 0.14, 0);
  mesh.scale.set(1, 0.72, 1);
  shaft.add(mesh);
  root.add(shaft);
  root.updateWorldMatrix(true, true);
  const shape = {
    kind: "cylinder",
    m: worldMatrix(mesh),
    cy: 0,
    hy: 0.5,
    r0: 0.014,
    r1: 0.009,
  };
  const at = (x, y, z) => mesh.localToWorld(new THREE.Vector3(x, y, z));
  const hit = (x, y, z) => {
    const p = at(x, y, z);
    return goaliePartShapeHits([shape], p.x, p.y, p.z);
  };
  assert.equal(hit(0, 0, 0), true);
  assert.equal(hit(0.009, 0.5, 0), true);
  assert.equal(hit(0.011, 0.5, 0), false);
  assert.equal(hit(0, -0.5, 0.014), true);
  assert.equal(hit(0.016, -0.5, 0), false);
  assert.equal(hit(0, 0.55, 0), false);
  // Midpoint radius is 0.0115.
  assert.equal(hit(0.011, 0, 0), true);
  assert.equal(hit(0.012, 0, 0), false);
});

test("bounds span the transformed corners", () => {
  const root = new THREE.Group();
  root.position.set(10, 0, -4);
  root.rotation.y = 0.4;
  const part = new THREE.Group();
  part.position.set(1, 2, 3);
  part.rotation.set(0.2, -0.3, 0.5);
  part.scale.set(1.14, 1, 1.14);
  root.add(part);
  root.updateWorldMatrix(true, true);
  const box = { cx: 0.1, cy: -0.2, cz: 0.3, hx: 0.4, hy: 0.5, hz: 0.6 };
  const bounds = goaliePartShapeBounds([boxShape(part, box)], root.position.x, root.position.z);
  assert.ok(bounds);
  let minY = Infinity;
  let maxY = -Infinity;
  let reach = 0;
  for (const x of [box.cx - box.hx, box.cx + box.hx]) {
    for (const y of [box.cy - box.hy, box.cy + box.hy]) {
      for (const z of [box.cz - box.hz, box.cz + box.hz]) {
        const w = part.localToWorld(new THREE.Vector3(x, y, z));
        minY = Math.min(minY, w.y);
        maxY = Math.max(maxY, w.y);
        reach = Math.max(reach, Math.hypot(w.x - root.position.x, w.z - root.position.z));
      }
    }
  }
  assert.ok(Math.abs(bounds.minY - minY) < 1e-6, `${bounds.minY} vs ${minY}`);
  assert.ok(Math.abs(bounds.maxY - maxY) < 1e-6, `${bounds.maxY} vs ${maxY}`);
  assert.ok(Math.abs(bounds.reach - reach) < 1e-6, `${bounds.reach} vs ${reach}`);
});

function placedBox(geo, position, rotation = [0, 0, 0], scale = [1, 1, 1]) {
  const mesh = new THREE.Mesh(geo);
  mesh.position.set(position[0], position[1], position[2]);
  mesh.rotation.set(rotation[0], rotation[1], rotation[2]);
  mesh.scale.set(scale[0], scale[1], scale[2]);
  mesh.updateMatrix();
  geo.computeBoundingBox();
  const b = geo.boundingBox;
  let minX = Infinity;
  let minY = Infinity;
  let minZ = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  let maxZ = -Infinity;
  for (const x of [b.min.x, b.max.x]) {
    for (const y of [b.min.y, b.max.y]) {
      for (const z of [b.min.z, b.max.z]) {
        const p = new THREE.Vector3(x, y, z).applyMatrix4(mesh.matrix);
        minX = Math.min(minX, p.x);
        minY = Math.min(minY, p.y);
        minZ = Math.min(minZ, p.z);
        maxX = Math.max(maxX, p.x);
        maxY = Math.max(maxY, p.y);
        maxZ = Math.max(maxZ, p.z);
      }
    }
  }
  return {
    cx: (minX + maxX) / 2,
    cy: (minY + maxY) / 2,
    cz: (minZ + maxZ) / 2,
    hx: (maxX - minX) / 2,
    hy: (maxY - minY) / 2,
    hz: (maxZ - minZ) / 2,
  };
}

function union(boxes) {
  let minX = Infinity;
  let minY = Infinity;
  let minZ = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  let maxZ = -Infinity;
  for (const b of boxes) {
    minX = Math.min(minX, b.cx - b.hx);
    minY = Math.min(minY, b.cy - b.hy);
    minZ = Math.min(minZ, b.cz - b.hz);
    maxX = Math.max(maxX, b.cx + b.hx);
    maxY = Math.max(maxY, b.cy + b.hy);
    maxZ = Math.max(maxZ, b.cz + b.hz);
  }
  return {
    cx: (minX + maxX) / 2,
    cy: (minY + maxY) / 2,
    cz: (minZ + maxZ) / 2,
    hx: (maxX - minX) / 2,
    hy: (maxY - minY) / 2,
    hz: (maxZ - minZ) / 2,
  };
}

test("kit split fills the same arm and forearm prism", () => {
  const upper = new THREE.BoxGeometry(0.12, 0.28, 0.14);
  const fullArm = placedBox(upper, [0, -0.14, 0.02]);
  const splitArm = union([
    placedBox(upper, [0, -0.14, 0.055], [0, 0, 0], [1, 1, 0.5]),
    placedBox(upper, [0, -0.14, -0.015], [0, 0, 0], [1, 1, 0.5]),
  ]);
  for (const key of ["cx", "cy", "cz", "hx", "hy", "hz"]) {
    assert.ok(
      Math.abs(fullArm[key] - splitArm[key]) < 1e-6,
      `arm ${key} ${fullArm[key]} vs ${splitArm[key]}`,
    );
  }
  const fore = new THREE.BoxGeometry(0.11, 0.26, 0.13);
  const fullFore = placedBox(fore, [0, -0.13, 0.03]);
  const splitFore = union([
    placedBox(fore, [0, -0.13, 0.062], [0, 0, 0], [1, 1, 0.5]),
    placedBox(fore, [0, -0.13, -0.002], [0, 0, 0], [1, 1, 0.5]),
  ]);
  for (const key of ["cx", "cy", "hx", "hy"]) {
    assert.ok(
      Math.abs(fullFore[key] - splitFore[key]) < 1e-4,
      `fore ${key} ${fullFore[key]} vs ${splitFore[key]}`,
    );
  }
  // Kit 0's two Z halves are about 1 mm shallower than the full forearm prism.
  assert.ok(
    Math.abs(fullFore.hz - splitFore.hz) < 0.001,
    `fore hz ${fullFore.hz} vs ${splitFore.hz}`,
  );
  assert.ok(Math.abs(fullFore.cz - splitFore.cz) < 1e-4);
});

test("blocker and shin pad unions match the pad meshes", () => {
  const glove = placedBox(new THREE.BoxGeometry(0.14, 0.12, 0.16), [0, 0, 0], [0, 0, -Math.PI / 2]);
  const board = placedBox(new THREE.BoxGeometry(0.055, 0.36, 0.18), [0.088, 0, 0]);
  const trim = placedBox(new THREE.BoxGeometry(0.075, 0.36, 0.028), [0.098, 0, 0.09]);
  const blocker = union([glove, board, trim]);
  const thigh = placedBox(
    new THREE.BoxGeometry(0.22, 0.34, 0.12),
    [0, 0.14, 0.026],
    [0, 0, 0],
    [1.42 * 0.8, 0.48 * 1.2, 0.3],
  );
  const knee = placedBox(
    new THREE.BoxGeometry(0.23, 0.09, 0.13),
    [0, 0.02, 0.026],
    [0, 0, 0],
    [1.42 * 0.8, 1.25 * 1.2, 0.276923],
  );
  const ankle = placedBox(
    new THREE.BoxGeometry(0.2, 0.09, 0.14),
    [0, 0.08, 0.026],
    [0, 0, 0],
    [0.8, 1.2, 0.257143],
  );
  // Shin-face corners from makeGoalieShinPad, shifted by the mesh position (0, -0.22, 0.02).
  const shinFace = {
    cx: 0,
    cy: -0.22 + 0.07,
    cz: 0.02 + (0.024 - 0.012) / 2,
    hx: 0.12,
    hy: 0.18,
    hz: 0.018,
  };
  const shin = union([thigh, knee, ankle, shinFace]);
  assert.ok(Math.abs(blocker.cx - 0.03775) < 1e-4);
  assert.ok(Math.abs(blocker.hx - 0.09775) < 1e-4);
  assert.ok(Math.abs(blocker.hy - 0.18) < 1e-4);
  assert.ok(Math.abs(blocker.hz - 0.097) < 1e-4);
  assert.ok(Math.abs(shin.cy + 0.04604) < 1e-4);
  assert.ok(Math.abs(shin.hx - 0.13064) < 1e-4);
  assert.ok(Math.abs(shin.hy - 0.28396) < 1e-4);
  assert.ok(Math.abs(shin.hz - 0.018) < 1e-4);
  assert.ok(Math.abs(shin.cz - 0.026) < 1e-4);
});

test("sweep hits a posed prism the endpoints miss", () => {
  const part = new THREE.Group();
  part.position.set(4, 0.8, -2);
  part.rotation.set(0.15, 0.7, -0.25);
  part.updateWorldMatrix(true, true);
  const ends = (axis) => {
    const a = new THREE.Vector3();
    const b = new THREE.Vector3();
    a[axis] = -0.2;
    b[axis] = 0.2;
    part.localToWorld(a);
    part.localToWorld(b);
    return [a, b];
  };
  const box = boxShape(part, { cx: 0, cy: 0, cz: 0, hx: 0.05, hy: 0.08, hz: 0.08 });
  const [boxA, boxB] = ends("x");
  assert.ok(Math.abs(boxA.distanceTo(boxB) - 0.4) < 1e-6);
  assert.equal(goaliePartShapeHits([box], boxB.x, boxB.y, boxB.z), false);
  assert.equal(goaliePartShapeHits([box], boxA.x, boxA.y, boxA.z), false);
  assert.equal(
    goaliePartShapeSweep([box], boxA.x, boxA.y, boxA.z, boxB.x, boxB.y, boxB.z),
    true,
  );

  const cylinder = {
    kind: "cylinder",
    m: worldMatrix(part),
    cy: 0,
    hy: 0.05,
    r0: 0.02,
    r1: 0.02,
  };
  const [cylA, cylB] = ends("y");
  assert.ok(Math.abs(cylA.distanceTo(cylB) - 0.4) < 1e-6);
  assert.equal(goaliePartShapeHits([cylinder], cylB.x, cylB.y, cylB.z), false);
  assert.equal(goaliePartShapeHits([cylinder], cylA.x, cylA.y, cylA.z), false);
  assert.equal(
    goaliePartShapeSweep([cylinder], cylA.x, cylA.y, cylA.z, cylB.x, cylB.y, cylB.z),
    true,
  );
});
