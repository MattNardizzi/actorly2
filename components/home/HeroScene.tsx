"use client";

import { useRef, useMemo, useState, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, ContactShadows, RoundedBox, Center, Float } from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import * as THREE from "three";

/* ============================================================================
   HERO — "THE REVERSE SHOT"
   The same hand-crank cinema camera you look THROUGH in the intro, now revealed
   as the instrument itself, resting in the white studio. The intro is the POV
   behind the lens (iris opens, floods white → homepage lands); this is the
   reverse angle — the operator becomes the subject.

   One charcoal object on a slow ±31° oscillating turntable. Magazines spin, the
   crank ticks, a 7-blade iris breathes at the lens throat, and ONE red REC dot
   is the only colour in the frame. Charcoal-on-white, never flickers, freezes
   elegantly under prefers-reduced-motion. Palette + motifs rhyme the intro.
   ========================================================================== */

/* — palette (mirrors globals.css @theme tokens) — */
const INK = "#0b0b0c";
const INK_2 = "#16161a";
const GRAPHITE_BLADE = "#22222a";
const SIGNAL = "#e63329";

/* — motion constants — */
const HERO_YAW = -0.34;      // base 3/4 "money" pose (rad)
const OSC_AMP = 0.5;         // turntable oscillation amplitude (±rad ≈ ±29°)
const OSC_SPEED = 0.26;      // slow sine, period ≈ 24s
const IRIS_BLADES = 7;       // matches the intro's aperture
const IRIS_REST = -0.16;     // resting blade angle (~82% open)
const IRIS_BREATH = 0.05;    // breath amplitude
const IRIS_BREATH_SPEED = 0.9; // ≈ 7s period
const ENTRANCE = 1.15;       // hand-off duration (s) as the intro's iris flood clears

/* mechanical-shutter ease (in-out cubic ≈ cubic-bezier(0.87,0,0.13,1)) */
const easeShutter = (x: number) =>
  x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;

type ScrollRef = { current: number };

/* prefers-reduced-motion — FREEZE to a still frame, never just slow down */
function useReducedMotion() {
  const [reduce, setReduce] = useState(false);
  useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    const on = () => setReduce(m.matches);
    on();
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, []);
  return reduce;
}

/* ── the camera model + all animation (one cheap useFrame, zero per-frame alloc) ── */
function CameraRig({ scroll, introDone, reduce }: { scroll?: ScrollRef; introDone: boolean; reduce: boolean }) {
  const { size } = useThree();
  const wide = size.width > 1024;
  const offsetX = wide ? 1.7 : 0;
  const offsetY = wide ? 0.1 : -1.55;
  const modelScale = wide ? 0.82 : 0.48;

  const parallax = useRef<THREE.Group>(null);
  const turntable = useRef<THREE.Group>(null);
  const magA = useRef<THREE.Group>(null);
  const magB = useRef<THREE.Group>(null);
  const crank = useRef<THREE.Group>(null);
  const halo = useRef<THREE.Mesh>(null);
  const blades = useRef<(THREE.Group | null)[]>([]);

  const t0 = useRef<number | null>(null);   // entrance start (first frame introDone)
  const posed = useRef(false);              // reduced-motion: set the still pose once

  /* build every geometry ONCE */
  const bladeGeo = useMemo(() => makeBladeGeometry(), []);
  const holeGeo = useMemo(() => new THREE.CylinderGeometry(0.055, 0.055, 0.06, 16), []);
  const barrelGeo = useMemo(() => makeBarrelGeometry(), []);

  const setBlades = (a: number) => {
    for (let i = 0; i < blades.current.length; i++) {
      const b = blades.current[i];
      if (b) b.rotation.z = a;
    }
  };

  useFrame((state, dt) => {
    // clamp dt so a tab-return never jumps the animation
    const d = Math.min(dt, 1 / 30);

    // ── reduced motion: compose one elegant still, then do nothing ──
    if (reduce) {
      if (!posed.current) {
        if (turntable.current) turntable.current.rotation.y = HERO_YAW;
        if (crank.current) crank.current.rotation.z = -0.9;
        setBlades(IRIS_REST);
        posed.current = true;
      }
      return;
    }

    const t = state.clock.elapsedTime;

    // entrance hand-off — begins the first frame the intro clears
    if (introDone && t0.current === null) t0.current = t;
    const p = t0.current === null ? 0 : Math.min((t - t0.current) / ENTRANCE, 1);
    const ep = easeShutter(p);

    // ── turntable: slow ±29° oscillation around the 3/4 pose (never a full spin) ──
    const osc = Math.sin(t * OSC_SPEED) * OSC_AMP;
    const scrollP = scroll ? scroll.current : 0; // 0 at top → 1 when hero scrolls out
    if (turntable.current) {
      // entrance eases from a quarter-swing into the steady oscillation;
      // scroll adds a slow extra yaw as the section leaves (the "dolly/rotate")
      const target = HERO_YAW + osc + scrollP * 0.5;
      turntable.current.rotation.y = THREE.MathUtils.lerp(HERO_YAW - 0.4, target, ep);
    }

    // ── continuous mechanics: reels spin (one reversed), crank ticks fastest ──
    if (magA.current) magA.current.rotation.z += d * 0.9;
    if (magB.current) magB.current.rotation.z -= d * 0.7;
    if (crank.current) crank.current.rotation.z -= d * 1.4;

    // ── the ONE micro-moment: the iris breathes (entrance opens 40%→rest) ──
    const breath = IRIS_REST + Math.sin(t * IRIS_BREATH_SPEED) * IRIS_BREATH;
    const opened = THREE.MathUtils.lerp(0.42, breath, ep); // 0.42 ≈ ~40% open at hand-off
    setBlades(opened);

    // ── REC halo: a calm heartbeat (the GLOWING CORE never moves → no strobe) ──
    if (halo.current) {
      const pulse = 0.5 + 0.5 * Math.sin(t * (Math.PI * 2) / 1.8); // 1.8s, HeroCamera's cadence
      const mat = halo.current.material as THREE.MeshBasicMaterial;
      mat.opacity = (0.12 + 0.16 * pulse) * ep;
      const s = 1 + 0.5 * pulse;
      halo.current.scale.setScalar(s);
    }

    // ── pointer parallax (damped, clamped small so it never swings toward text) ──
    if (parallax.current) {
      const tx = state.pointer.y * 0.06;
      const ty = state.pointer.x * 0.08;
      parallax.current.rotation.x = THREE.MathUtils.damp(parallax.current.rotation.x, tx, 4, d);
      parallax.current.rotation.y = THREE.MathUtils.damp(parallax.current.rotation.y, ty, 4, d);
    }

    // ── scroll dolly: camera eases back a touch as the hero leaves ──
    const cam = state.camera;
    cam.position.z = THREE.MathUtils.damp(cam.position.z, 6 + scrollP * 2.2, 3, d);
  });

  return (
    <>
      <group ref={parallax} position={[offsetX, offsetY, 0]}>
        <group ref={turntable} rotation={[0, HERO_YAW, 0]}>
          <Float speed={reduce ? 0 : 0.9} rotationIntensity={reduce ? 0 : 0.12} floatIntensity={reduce ? 0 : 0.35}>
            <Center scale={modelScale}>
              {/* ── camera body ── */}
              <RoundedBox args={[2.15, 1.65, 1.15]} radius={0.13} smoothness={5} creaseAngle={0.5}>
                <meshStandardMaterial color={INK_2} metalness={0.9} roughness={0.34} envMapIntensity={0.85} />
              </RoundedBox>

              {/* recessed viewfinder plate on the body face */}
              <mesh position={[-0.25, 0.15, 0.585]}>
                <planeGeometry args={[1.05, 0.72]} />
                <meshStandardMaterial color={INK} metalness={0.5} roughness={0.6} />
              </mesh>

              {/* ── REC dot: the ONLY colour, the ONLY glow ── */}
              <mesh position={[0.62, 0.5, 0.59]}>
                <circleGeometry args={[0.05, 32]} />
                {/* linear >1 + toneMapped=false → crosses the bloom threshold; core stays fixed */}
                <meshBasicMaterial color={reduce ? SIGNAL : ([6, 0.6, 0.5] as unknown as THREE.ColorRepresentation)} toneMapped={!reduce ? false : true} />
              </mesh>
              {/* soft breathing halo (scale/opacity animate — never the core) */}
              <mesh ref={halo} position={[0.62, 0.5, 0.585]}>
                <circleGeometry args={[0.07, 32]} />
                <meshBasicMaterial color={SIGNAL} transparent opacity={0} toneMapped={false} depthWrite={false} />
              </mesh>

              {/* ── two film magazines on top (spinning reels) ── */}
              <Magazine ref={magA} position={[-0.52, 1.02, 0.05]} holeGeo={holeGeo} />
              <Magazine ref={magB} position={[0.52, 1.02, 0.05]} holeGeo={holeGeo} />

              {/* ── lens assembly (protrudes from the front, breathing iris) ── */}
              <group position={[-0.18, -0.12, 0.57]}>
                {/* stepped barrel */}
                <mesh geometry={barrelGeo} rotation={[Math.PI / 2, 0, 0]}>
                  <meshStandardMaterial color={INK} metalness={0.35} roughness={0.55} envMapIntensity={0.7} />
                </mesh>
                {/* front bezel ring — the one clearcoat glint */}
                <mesh position={[0, 0, 0.7]} rotation={[Math.PI / 2, 0, 0]}>
                  <torusGeometry args={[0.44, 0.05, 20, 64]} />
                  <meshPhysicalMaterial color={INK} metalness={1} roughness={0.28} clearcoat={1} clearcoatRoughness={0.2} envMapIntensity={1} />
                </mesh>
                {/* front element — polished dark glass */}
                <mesh position={[0, 0, 0.68]}>
                  <circleGeometry args={[0.4, 48]} />
                  <meshPhysicalMaterial color="#050506" metalness={0.1} roughness={0.08} clearcoat={1} clearcoatRoughness={0.06} envMapIntensity={1.4} />
                </mesh>
                {/* iris — 7 blades, each pivoting about its outer hinge */}
                <group position={[0, 0, 0.71]}>
                  {Array.from({ length: IRIS_BLADES }).map((_, i) => (
                    <group key={i} rotation={[0, 0, (Math.PI * 2 * i) / IRIS_BLADES]}>
                      <group position={[0.34, 0, 0]} ref={(el) => { blades.current[i] = el; }}>
                        <mesh geometry={bladeGeo}>
                          <meshStandardMaterial color={GRAPHITE_BLADE} metalness={0.55} roughness={0.42} side={THREE.DoubleSide} />
                        </mesh>
                      </group>
                    </group>
                  ))}
                </group>
              </group>

              {/* ── hand-crank on the right cheek ── */}
              <group ref={crank} position={[1.16, -0.1, 0.15]}>
                <mesh rotation={[Math.PI / 2, 0, 0]}>
                  <cylinderGeometry args={[0.07, 0.07, 0.18, 20]} />
                  <meshStandardMaterial color={INK_2} metalness={0.7} roughness={0.4} />
                </mesh>
                {/* crank arm + knob (offset so it visibly rotates) */}
                <mesh position={[0, 0.28, 0.12]}>
                  <boxGeometry args={[0.07, 0.5, 0.06]} />
                  <meshStandardMaterial color={INK_2} metalness={0.6} roughness={0.45} />
                </mesh>
                <mesh position={[0, 0.52, 0.16]} rotation={[Math.PI / 2, 0, 0]}>
                  <cylinderGeometry args={[0.075, 0.075, 0.14, 16]} />
                  <meshStandardMaterial color="#3a3a44" metalness={0.5} roughness={0.5} />
                </mesh>
              </group>
            </Center>
          </Float>
        </group>
      </group>

      {/* grounded soft shadow on the white floor — baked once, never re-blurs */}
      <ContactShadows
        position={[offsetX, offsetY - 1.35, 0]}
        scale={9}
        far={4}
        blur={2.8}
        opacity={0.34}
        color={INK}
        resolution={wide ? 512 : 256}
        frames={1}
      />
    </>
  );
}

/* one film magazine: a drum facing the viewer with a 5-hole reel face that spins */
const Magazine = ({
  position,
  holeGeo,
  ref,
}: {
  position: [number, number, number];
  holeGeo: THREE.CylinderGeometry;
  ref?: React.Ref<THREE.Group>;
}) => {
  return (
    <group position={position}>
      {/* the drum */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.5, 0.5, 0.34, 48]} />
        <meshStandardMaterial color={INK} metalness={0.75} roughness={0.4} envMapIntensity={0.8} />
      </mesh>
      {/* spinning reel face */}
      <group ref={ref} position={[0, 0, 0.18]}>
        <mesh>
          <ringGeometry args={[0.14, 0.46, 48]} />
          <meshStandardMaterial color={INK_2} metalness={0.5} roughness={0.5} side={THREE.DoubleSide} />
        </mesh>
        <mesh>
          <circleGeometry args={[0.1, 24]} />
          <meshStandardMaterial color="#3a3a44" metalness={0.5} roughness={0.5} />
        </mesh>
        {Array.from({ length: 5 }).map((_, i) => {
          const a = (Math.PI * 2 * i) / 5;
          return (
            <mesh key={i} geometry={holeGeo} rotation={[Math.PI / 2, 0, 0]} position={[Math.cos(a) * 0.3, Math.sin(a) * 0.3, 0.01]}>
              <meshStandardMaterial color="#050506" metalness={0.2} roughness={0.7} />
            </mesh>
          );
        })}
      </group>
    </group>
  );
};

/* a single iris blade — hinge at local origin, extends toward the aperture centre */
function makeBladeGeometry() {
  const s = new THREE.Shape();
  s.moveTo(0, -0.035);
  s.lineTo(-0.44, -0.02);
  s.quadraticCurveTo(-0.30, 0.13, 0, 0.05);
  s.lineTo(0, -0.035);
  const g = new THREE.ExtrudeGeometry(s, { depth: 0.03, bevelEnabled: false });
  g.translate(0, 0, -0.015);
  return g;
}

/* stepped lens barrel — a lathe silhouette (revolved around Y, laid along Z by the mesh) */
function makeBarrelGeometry() {
  const p: THREE.Vector2[] = [
    new THREE.Vector2(0.34, 0.0),
    new THREE.Vector2(0.34, 0.08),
    new THREE.Vector2(0.3, 0.11),
    new THREE.Vector2(0.3, 0.3),
    new THREE.Vector2(0.37, 0.33),
    new THREE.Vector2(0.37, 0.48),
    new THREE.Vector2(0.3, 0.51),
    new THREE.Vector2(0.3, 0.64),
    new THREE.Vector2(0.44, 0.68),
    new THREE.Vector2(0.44, 0.7),
    new THREE.Vector2(0.38, 0.72),
  ];
  return new THREE.LatheGeometry(p, 64);
}

export default function HeroScene({ scroll, introDone = true }: { scroll?: ScrollRef; introDone?: boolean }) {
  const reduce = useReducedMotion();
  const [ready, setReady] = useState(false);

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        opacity: ready ? 1 : 0,
        transition: "opacity 0.9s cubic-bezier(0.16,1,0.3,1)",
      }}
    >
      <Canvas
        className="!absolute inset-0"
        dpr={[1, 2]}
        frameloop="always"
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance", toneMappingExposure: 1.0 }}
        camera={{ position: [0, 0, 6], fov: 35 }}
        onCreated={() => setReady(true)}
      >
        {/* DOM white === studio white (seamless; also keeps EffectComposer opaque-safe) */}
        <color attach="background" args={["#ffffff"]} />

        <CameraRig scroll={scroll} introDone={introDone} reduce={reduce} />

        {/* one real light — ONLY to cast the contact shadow; the Lightformers do the look */}
        <directionalLight position={[3, 5, 4]} intensity={1.5} />

        {/* hand-built white studio — no preset, no external HDR, on-palette */}
        <Environment resolution={reduce ? 128 : 256}>
          <Lightformer form="rect" intensity={4} scale={[6, 6, 1]} position={[2, 4, 4]} onUpdate={(s) => s.lookAt(0, 0, 0)} />
          <Lightformer form="rect" intensity={1.2} scale={[6, 6, 1]} position={[-4, 1, 2]} color="#f4f4f2" onUpdate={(s) => s.lookAt(0, 0, 0)} />
          <Lightformer form="rect" intensity={6} scale={[0.4, 8, 1]} position={[-2, 2, -3]} onUpdate={(s) => s.lookAt(0, 0, 0)} />
          <Lightformer form="rect" intensity={0.5} scale={[6, 4, 1]} position={[0, -3, 1]} onUpdate={(s) => s.lookAt(0, 0, 0)} />
        </Environment>

        {/* threshold bloom — ONLY the REC dot crosses it; white + charcoal never do */}
        {!reduce && (
          <EffectComposer>
            <Bloom mipmapBlur intensity={0.9} luminanceThreshold={1} luminanceSmoothing={0.2} radius={0.6} />
          </EffectComposer>
        )}
      </Canvas>
    </div>
  );
}
