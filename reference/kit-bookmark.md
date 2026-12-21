# Kit bookmark

Snapshot of the detailed-stripe kit work so it can be restored later. Source files were not changed when this note was written.

## 1. Optional UniformKit fields

From `src/game/uniforms.ts`, on `UniformKit`, after `armStripe` and before `socks`:

```ts
  /** Thin color on either side of pantStripe. Omitted kits draw the existing single stripe. */
  pantStripeEdge?: string;
  /** Thin color on either side of armStripe. Omitted kits draw the existing single sleeve stripe. */
  armStripeEdge?: string;
  /** Center sock band between sockBand and sockBandLow. Omitted kits keep the two existing bands. */
  sockMid?: string;
  /** Mid-torso horizontal band. Omitted kits keep a solid jersey body. */
  torsoStripe?: string;
  /** Thin color above and below torsoStripe. */
  torsoStripeEdge?: string;
  /** Thin band near the jersey hem. */
  hemStripe?: string;
  /** Thin color above hemStripe. */
  hemStripeEdge?: string;
```

Omitted fields keep the previous single pant stripe, single sleeve stripe, two sock bands, or solid jersey.

## 2. Kit id 10

Full object from the `UNIFORMS` array in `src/game/uniforms.ts`. UI name is Kit 11 (`kitName` is `id + 1`). Red is `#AF1E2D`. Blue is `#192168`. White edges stay `#ffffff`.

```ts
  {
    id: 10,
    helmet: "#192168",
    iconTop: "#192168",
    iconMid: "#AF1E2D",
    iconBot: "#192168",
    visor: "#0a2048",
    jersey: "#AF1E2D",
    yoke: "#AF1E2D",
    sleeves: "#AF1E2D",
    pants: "#192168",
    stripe: "#AF1E2D",
    pantStripe: "#AF1E2D",
    sockBand: "#ffffff",
    sockBandLow: "#ffffff",
    armStripe: "#192168",
    pantStripeEdge: "#ffffff",
    armStripeEdge: "#ffffff",
    sockMid: "#192168",
    torsoStripe: "#192168",
    torsoStripeEdge: "#ffffff",
    hemStripe: "#192168",
    hemStripeEdge: "#ffffff",
    socks: "#AF1E2D",
    gloves: "#192168",
    skates: "#0d0f12",
    number: "#ffffff",
    numberOutline: "#192168",
    stick: "#1a1c1f",
    tape: "#ffffff",
    ribbon: "#AF1E2D",
    crowdPri: "#AF1E2D",
    crowdSec: "#192168",
    crowdPriRatio: 0.75,
  },
```

## 3. PlayerMesh stripe drawing

`src/game/PlayerMesh.tsx` draws the extra bands only when the kit sets the matching field. Kits that omit a field keep the old mesh.

- Pants: `PantSideStripe` (standing and seated hips) and `ThighStripe` (skater thighs, `GoalieThigh`, seated legs). `pantStripeEdge` draws a wider Z band, then the existing stripe in front.
- Sleeves: `SleeveStripes` on both arms, standing and seated. `armStripeEdge` skips the shoulder wraps and draws a thinner center at upper-arm y = -0.17 with thin edges above and below. Without that field, kits 2, 4, 5, 7, and 8 keep the elbow cuff and the others keep the shoulder band.
- Socks: `SockBands`. `sockMid` adds `sockStripeGeo` at y = -0.14 between the bands at y = -0.1 and y = -0.18.
- Torso and hem: `JerseyStripes`, called for standing (`seated={false}`) and seated (`seated`). The chest band is centered on the crest (`torsoMeshCenterY + CREST_Y_LIFT`). Hem sits just above the pants overlap. Those four materials use `TORSO_BAND_LAYER` (`depthWrite: false`, polygonOffset 2) and `renderOrder` 1 so `JerseyCrest` (renderOrder 2, `CREST_Z`) covers the chest overlap.

Known issue: the torso stripes do not stay flush on the jersey surface from all angles. The boxes are currently 0.416 by 0.242, which is 1 mm outside `torsoGeo` (0.414 by 0.24) and centered on the same origin. That sizing still lifts off the cloth at some views. Do not treat the current torso depth as solved.

### Geometry and materials

```ts
const pantStripeGeo = new THREE.BoxGeometry(0.012, 0.2, 0.08);
/** Wider in Z than pantStripeGeo. Each side of the center stripe keeps a 12 mm edge. */
const pantStripeEdgeGeo = new THREE.BoxGeometry(0.012, 0.2, 0.104);

const thighStripeGeo = new THREE.BoxGeometry(0.01, 0.34, 0.036);
/** Wider in Z than thighStripeGeo. Each side of the center stripe keeps an 8 mm edge. */
const thighStripeEdgeGeo = new THREE.BoxGeometry(0.01, 0.34, 0.052);

const armStripeGeo = new THREE.BoxGeometry(0.135, 0.055, 0.155);
/** Thinner center for kits that set armStripeEdge. Same wrap as armStripeGeo. */
const ARM_STRIPE_CENTER_H = 0.028;
const ARM_STRIPE_EDGE_H = 0.01;
/** Upper-arm local Y. The shoulder seam is 0 and the elbow joint is -0.28. */
const ARM_STRIPE_EDGE_Y = -0.17;
const armStripeCenterGeo = new THREE.BoxGeometry(0.135, ARM_STRIPE_CENTER_H, 0.155);
const armStripeEdgeGeo = new THREE.BoxGeometry(0.135, ARM_STRIPE_EDGE_H, 0.155);

const sockStripeGeo = new THREE.BoxGeometry(0.145, 0.04, 0.165);
/**
 * Flush with torsoGeo (0.414 × 0.24). 1 mm per side so the band stays on the cloth
 * and still wins the depth test on the front and the back.
 */
const TORSO_BAND_X = 0.416;
const TORSO_BAND_Z = 0.242;
/** Center band only. Edge bands stay TORSO_EDGE_H and sit flush against this height. */
const TORSO_STRIPE_H = 0.08;
const TORSO_EDGE_H = 0.012;
const HEM_STRIPE_H = 0.016;
const HEM_EDGE_H = 0.01;
const torsoStripeGeo = new THREE.BoxGeometry(TORSO_BAND_X, TORSO_STRIPE_H, TORSO_BAND_Z);
const torsoStripeEdgeGeo = new THREE.BoxGeometry(TORSO_BAND_X, TORSO_EDGE_H, TORSO_BAND_Z);
const hemStripeGeo = new THREE.BoxGeometry(TORSO_BAND_X, HEM_STRIPE_H, TORSO_BAND_Z);
const hemStripeEdgeGeo = new THREE.BoxGeometry(TORSO_BAND_X, HEM_EDGE_H, TORSO_BAND_Z);
/**
 * The band box reaches z=±0.121, just outside the jersey faces and in front of the crest at CREST_Z.
 * Skip the depth write so the crest, drawn later, covers the overlap.
 */
const TORSO_BAND_LAYER: THREE.MeshBasicMaterialParameters = {
  depthWrite: false,
  polygonOffset: true,
  polygonOffsetFactor: 2,
  polygonOffsetUnits: 2,
};
const TORSO_BAND_ORDER = 1;
```

`KitMats` adds nullable materials for the seven fields. `buildKitMats` creates them only when the kit sets the color. Torso and hem colors pass `TORSO_BAND_LAYER`:

```ts
  pantStripeEdge: THREE.MeshBasicMaterial | null;
  armStripeEdge: THREE.MeshBasicMaterial | null;
  sockMid: THREE.MeshBasicMaterial | null;
  torsoStripe: THREE.MeshBasicMaterial | null;
  torsoStripeEdge: THREE.MeshBasicMaterial | null;
  hemStripe: THREE.MeshBasicMaterial | null;
  hemStripeEdge: THREE.MeshBasicMaterial | null;
```

```ts
    pantStripeEdge: kit.pantStripeEdge ? basicMat(kit.pantStripeEdge) : null,
    armStripeEdge: kit.armStripeEdge ? basicMat(kit.armStripeEdge) : null,
    sockMid: kit.sockMid ? basicMat(kit.sockMid) : null,
    torsoStripe: kit.torsoStripe ? basicMat(kit.torsoStripe, TORSO_BAND_LAYER) : null,
    torsoStripeEdge: kit.torsoStripeEdge ? basicMat(kit.torsoStripeEdge, TORSO_BAND_LAYER) : null,
    hemStripe: kit.hemStripe ? basicMat(kit.hemStripe, TORSO_BAND_LAYER) : null,
    hemStripeEdge: kit.hemStripeEdge ? basicMat(kit.hemStripeEdge, TORSO_BAND_LAYER) : null,
```

### PantSideStripe, ThighStripe, JerseyStripes, SleeveStripes, SockBands

```tsx
/** Side pant stripe. An edge color draws a wider band 1 mm out, then this stripe 2 mm out. */
function PantSideStripe({
  side,
  mats,
  y,
  scaleY,
}: {
  side: -1 | 1;
  mats: KitMats;
  y: number;
  scaleY: number;
}) {
  const edge = mats.pantStripeEdge;
  const x = side * PANT_STRIPE_X;
  const scale: [number, number, number] = [1, scaleY, 1];
  return (
    <>
      {edge ? (
        <mesh
          geometry={pantStripeEdgeGeo}
          material={edge}
          position={[x + side * 0.001, y, 0]}
          scale={scale}
        />
      ) : null}
      <mesh
        geometry={pantStripeGeo}
        material={mats.stripe}
        position={[edge ? x + side * 0.002 : x, y, 0]}
        scale={scale}
      />
    </>
  );
}

/** Outer thigh stripe. The edge band sits 2 mm inward so this stripe stays in front. */
function ThighStripe({
  side,
  y,
  mats,
}: {
  side: -1 | 1;
  y: number;
  mats: Pick<KitMats, "stripe" | "pantStripeEdge">;
}) {
  return (
    <>
      {mats.pantStripeEdge ? (
        <mesh
          geometry={thighStripeEdgeGeo}
          material={mats.pantStripeEdge}
          position={[side * 0.08, y, 0]}
        />
      ) : null}
      <mesh geometry={thighStripeGeo} material={mats.stripe} position={[side * 0.082, y, 0]} />
    </>
  );
}

/** Chest and hem bands. The chest band is centered on the crest. Omitted colors draw nothing. */
function JerseyStripes({
  kit,
  mats,
  seated,
  torsoShift,
}: {
  kit: UniformKit;
  mats: KitMats;
  seated: boolean;
  torsoShift: number;
}) {
  const torsoMat = kit.torsoStripe ? mats.torsoStripe : null;
  const hemMat = kit.hemStripe ? mats.hemStripe : null;
  if (!torsoMat && !hemMat) return null;
  const hem = torsoMeshCenterY(kit.id, seated) - torsoShift - JERSEY_HALF_H;
  const torsoY = torsoMeshCenterY(kit.id, seated) - torsoShift + CREST_Y_LIFT;
  const hemY = hem + HEM_BAND_CLEAR + HEM_STRIPE_H / 2;
  const torsoEdge = kit.torsoStripeEdge ? mats.torsoStripeEdge : null;
  const hemEdge = kit.hemStripeEdge ? mats.hemStripeEdge : null;
  return (
    <>
      {torsoMat ? (
        <>
          {torsoEdge ? (
            <>
              <mesh
                geometry={torsoStripeEdgeGeo}
                material={torsoEdge}
                position={[0, torsoY + TORSO_STRIPE_H / 2 + TORSO_EDGE_H / 2, 0]}
                renderOrder={TORSO_BAND_ORDER}
              />
              <mesh
                geometry={torsoStripeEdgeGeo}
                material={torsoEdge}
                position={[0, torsoY - TORSO_STRIPE_H / 2 - TORSO_EDGE_H / 2, 0]}
                renderOrder={TORSO_BAND_ORDER}
              />
            </>
          ) : null}
          <mesh
            geometry={torsoStripeGeo}
            material={torsoMat}
            position={[0, torsoY, 0]}
            renderOrder={TORSO_BAND_ORDER}
          />
        </>
      ) : null}
      {hemMat ? (
        <>
          {hemEdge ? (
            <mesh
              geometry={hemStripeEdgeGeo}
              material={hemEdge}
              position={[0, hemY + HEM_STRIPE_H / 2 + HEM_EDGE_H / 2, 0]}
              renderOrder={TORSO_BAND_ORDER}
            />
          ) : null}
          <mesh
            geometry={hemStripeGeo}
            material={hemMat}
            position={[0, hemY, 0]}
            renderOrder={TORSO_BAND_ORDER}
          />
        </>
      ) : null}
    </>
  );
}

/** Kit id 1 paints this layout with the pants cloth at the shoulder. Kits 2, 4, 5, 7, and 8 wear the same cuff at the elbow. */
function SleeveStripes({ kit, mats }: { kit: UniformKit; mats: KitMats }) {
  const material = kit.id === 1 ? mats.pants : mats.armStripe;
  if (!material) return null;
  if (mats.armStripeEdge) {
    const bandY = ARM_STRIPE_EDGE_Y;
    const edgeLift = ARM_STRIPE_CENTER_H / 2 + ARM_STRIPE_EDGE_H / 2;
    return (
      <>
        <mesh
          geometry={armStripeEdgeGeo}
          material={mats.armStripeEdge}
          position={[0, bandY + edgeLift, 0.02]}
        />
        <mesh
          geometry={armStripeEdgeGeo}
          material={mats.armStripeEdge}
          position={[0, bandY - edgeLift, 0.02]}
        />
        <mesh geometry={armStripeCenterGeo} material={material} position={[0, bandY, 0.02]} />
      </>
    );
  }
  const low = kit.id === 2 || kit.id === 4 || kit.id === 5 || kit.id === 7 || kit.id === 8;
  const bandY = low ? -0.2 : -0.08;
  const wrapY = low ? -0.2475 : -0.0325;
  return (
    <>
      <mesh geometry={armStripeGeo} material={material} position={[0, bandY, 0.02]} />
      <mesh geometry={armSideStripeGeo} material={material} position={[-0.065, wrapY, 0.02]} />
      <mesh geometry={armSideStripeGeo} material={material} position={[0.065, wrapY, 0.02]} />
      <mesh geometry={armEndStripeGeo} material={material} position={[0, wrapY, -0.055]} />
      <mesh geometry={armEndStripeGeo} material={material} position={[0, wrapY, 0.095]} />
    </>
  );
}

function SockBands({
  mats,
  z,
}: {
  mats: Pick<KitMats, "sockBand" | "sockBandLow" | "sockMid">;
  z: number;
}) {
  return (
    <>
      <mesh geometry={sockStripeGeo} material={mats.sockBand} position={[0, -0.1, z]} />
      {mats.sockMid ? (
        <mesh geometry={sockStripeGeo} material={mats.sockMid} position={[0, -0.14, z]} />
      ) : null}
      <mesh geometry={sockStripeGeo} material={mats.sockBandLow} position={[0, -0.18, z]} />
    </>
  );
}
```
