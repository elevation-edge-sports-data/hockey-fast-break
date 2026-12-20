/**
 * Posed goalie prisms. Each shape's `m` is the part's column-major world matrix
 * after the live pose. A box is the prism in that part's local frame
 * (center and half-extents). Scale, rotation, and shear from the goalie root
 * stay in `m`, so the test is the same transform the mesh is drawn with.
 * The shaft cylinder's axis is the mesh's local +Y. `r0` is the radius at
 * local y = cy - hy and `r1` is the radius at cy + hy.
 */
export type GoaliePartBox = {
  kind: "box";
  m: number[];
  cx: number;
  cy: number;
  cz: number;
  hx: number;
  hy: number;
  hz: number;
};

export type GoaliePartCylinder = {
  kind: "cylinder";
  m: number[];
  cy: number;
  hy: number;
  r0: number;
  r1: number;
};

export type GoaliePartShape = GoaliePartBox | GoaliePartCylinder;

const _inv = new Array<number>(16);

/** Affine inverse. Returns false when the linear part is singular. */
function invertAffine(m: number[], out: number[]): boolean {
  const a00 = m[0] ?? 0;
  const a10 = m[1] ?? 0;
  const a20 = m[2] ?? 0;
  const a01 = m[4] ?? 0;
  const a11 = m[5] ?? 0;
  const a21 = m[6] ?? 0;
  const a02 = m[8] ?? 0;
  const a12 = m[9] ?? 0;
  const a22 = m[10] ?? 0;
  const tx = m[12] ?? 0;
  const ty = m[13] ?? 0;
  const tz = m[14] ?? 0;
  const det =
    a00 * (a11 * a22 - a12 * a21) - a01 * (a10 * a22 - a12 * a20) + a02 * (a10 * a21 - a11 * a20);
  if (Math.abs(det) < 1e-12) return false;
  const i00 = (a11 * a22 - a12 * a21) / det;
  const i01 = (a02 * a21 - a01 * a22) / det;
  const i02 = (a01 * a12 - a02 * a11) / det;
  const i10 = (a12 * a20 - a10 * a22) / det;
  const i11 = (a00 * a22 - a02 * a20) / det;
  const i12 = (a02 * a10 - a00 * a12) / det;
  const i20 = (a10 * a21 - a11 * a20) / det;
  const i21 = (a01 * a20 - a00 * a21) / det;
  const i22 = (a00 * a11 - a01 * a10) / det;
  out[0] = i00;
  out[1] = i10;
  out[2] = i20;
  out[3] = 0;
  out[4] = i01;
  out[5] = i11;
  out[6] = i21;
  out[7] = 0;
  out[8] = i02;
  out[9] = i12;
  out[10] = i22;
  out[11] = 0;
  out[12] = -(i00 * tx + i01 * ty + i02 * tz);
  out[13] = -(i10 * tx + i11 * ty + i12 * tz);
  out[14] = -(i20 * tx + i21 * ty + i22 * tz);
  out[15] = 1;
  return true;
}

function worldToLocal(
  m: number[],
  x: number,
  y: number,
  z: number,
): { x: number; y: number; z: number } | null {
  if (!invertAffine(m, _inv)) return null;
  return {
    x: (_inv[0] ?? 0) * x + (_inv[4] ?? 0) * y + (_inv[8] ?? 0) * z + (_inv[12] ?? 0),
    y: (_inv[1] ?? 0) * x + (_inv[5] ?? 0) * y + (_inv[9] ?? 0) * z + (_inv[13] ?? 0),
    z: (_inv[2] ?? 0) * x + (_inv[6] ?? 0) * y + (_inv[10] ?? 0) * z + (_inv[14] ?? 0),
  };
}

/** One micron past the surface still counts, so an inverse round-trip on the face is a hit. */
const SURFACE = 1e-6;

function boxHolds(shape: GoaliePartBox, x: number, y: number, z: number): boolean {
  return (
    Math.abs(x - shape.cx) <= shape.hx + SURFACE &&
    Math.abs(y - shape.cy) <= shape.hy + SURFACE &&
    Math.abs(z - shape.cz) <= shape.hz + SURFACE
  );
}

function cylinderHolds(shape: GoaliePartCylinder, x: number, y: number, z: number): boolean {
  const dy = y - shape.cy;
  if (Math.abs(dy) > shape.hy + SURFACE) return false;
  const span = shape.hy * 2;
  const u = span > 1e-8 ? Math.min(1, Math.max(0, (dy + shape.hy) / span)) : 0;
  const r = shape.r0 + (shape.r1 - shape.r0) * u + SURFACE;
  return x * x + z * z <= r * r;
}

/** True on the first posed prism that contains this world point. */
export function goaliePartShapeHits(
  shapes: readonly GoaliePartShape[],
  x: number,
  y: number,
  z: number,
): boolean {
  for (const shape of shapes) {
    const local = worldToLocal(shape.m, x, y, z);
    if (!local) continue;
    if (shape.kind === "box") {
      if (boxHolds(shape, local.x, local.y, local.z)) return true;
    } else if (cylinderHolds(shape, local.x, local.y, local.z)) return true;
  }
  return false;
}

/**
 * True when the segment from A to B meets any posed prism.
 * Samples step at most 0.08 m (at least one step). That size is chosen so a
 * 24 m/s puck cannot tunnel through typical pad or torso thickness at 60 Hz.
 */
export function goaliePartShapeSweep(
  shapes: readonly GoaliePartShape[],
  ax: number,
  ay: number,
  az: number,
  bx: number,
  by: number,
  bz: number,
): boolean {
  const dx = bx - ax;
  const dy = by - ay;
  const dz = bz - az;
  const length = Math.hypot(dx, dy, dz);
  const steps = Math.max(1, Math.ceil(length / 0.08));
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    if (goaliePartShapeHits(shapes, ax + dx * t, ay + dy * t, az + dz * t)) return true;
  }
  return false;
}

function transformCorner(
  m: number[],
  x: number,
  y: number,
  z: number,
): { x: number; y: number; z: number } {
  return {
    x: (m[0] ?? 0) * x + (m[4] ?? 0) * y + (m[8] ?? 0) * z + (m[12] ?? 0),
    y: (m[1] ?? 0) * x + (m[5] ?? 0) * y + (m[9] ?? 0) * z + (m[13] ?? 0),
    z: (m[2] ?? 0) * x + (m[6] ?? 0) * y + (m[10] ?? 0) * z + (m[14] ?? 0),
  };
}

/**
 * World vertical span and the farthest horizontal point from the skater root.
 * Box corners are the prism corners. The cylinder uses the corners of its
 * local bounding box (max radius), which contains the tapered shaft.
 */
export function goaliePartShapeBounds(
  shapes: readonly GoaliePartShape[],
  rootX: number,
  rootZ: number,
): { minY: number; maxY: number; reach: number } | null {
  if (shapes.length === 0) return null;
  let minY = Infinity;
  let maxY = -Infinity;
  let reach = 0;
  let any = false;
  for (const shape of shapes) {
    const hx = shape.kind === "box" ? shape.hx : Math.max(shape.r0, shape.r1);
    const hy = shape.hy;
    const hz = shape.kind === "box" ? shape.hz : Math.max(shape.r0, shape.r1);
    const cx = shape.kind === "box" ? shape.cx : 0;
    const cy = shape.cy;
    const cz = shape.kind === "box" ? shape.cz : 0;
    for (const x of [cx - hx, cx + hx]) {
      for (const y of [cy - hy, cy + hy]) {
        for (const z of [cz - hz, cz + hz]) {
          const w = transformCorner(shape.m, x, y, z);
          any = true;
          if (w.y < minY) minY = w.y;
          if (w.y > maxY) maxY = w.y;
          const far = Math.hypot(w.x - rootX, w.z - rootZ);
          if (far > reach) reach = far;
        }
      }
    }
  }
  if (!any) return null;
  return { minY, maxY, reach };
}
