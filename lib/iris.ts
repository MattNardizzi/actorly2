/* ============================================================================
   THE IRIS — one source of truth for the camera aperture.
   The intro (CameraIntro) floods white by rotating 7 blades open + scaling a
   disc 0→46. The homepage set-pieces (MegaTitleCard, IrisWipe) reprise the same
   geometry so every aperture on the site is literally the same lens.
   Pure data + a couple of tiny render helpers — no animation lives here.
   ========================================================================== */

export const IRIS = {
  viewBox: 168,
  center: 84,
  /** the single aperture-blade triangle, tip at the lens centre (84,84) */
  bladePoints: "84,84 60,10 108,10",
  count: 7,
  /** blades open to this many degrees (± alternating), matching the intro */
  openDeg: 46,
} as const;

/** Base resting rotation for blade `i`, evenly spaced around the aperture. */
export function bladeBaseRotation(i: number) {
  return (360 / IRIS.count) * i;
}

/** The open target for blade `i` — alternating ± so the leaves interleave. */
export function bladeOpenRotation(i: number) {
  return i % 2 ? IRIS.openDeg : -IRIS.openDeg;
}

export const IRIS_BLADE_INDICES = Array.from({ length: IRIS.count }, (_, i) => i);
