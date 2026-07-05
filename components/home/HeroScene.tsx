"use client";

import { useRef, useMemo, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { EffectComposer, Bloom, ChromaticAberration } from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";
import * as THREE from "three";

/* ============================================================================
   HERO — "THE LIGHTS COME UP"
   A lens wide open on a film set, on STARK WHITE. Soft, warm, gel-toned bokeh
   drifts across an ivory field and RACKS INTO FOCUS as the frame settles —
   the focus-pull that finds its subject. "Where actors are seen."

   Physics inverted from the old (broken) additive-beam-on-black: here light is
   translucent WARM TINT that darkens white into soft shadow-pools (real bokeh
   over a bright field). Only the thin lens-RIM of each orb pushes past 1.0, so
   bloom catches the rims while the white field itself never washes out.

   Monochrome-warm discipline + exactly ONE restrained REC-red orb (the brand
   signal). Energy biased right so the left headline stays crisp. Smooth eased
   motion only. prefers-reduced-motion freezes one composed, in-focus still.
   ========================================================================== */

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

/* — the fullscreen bokeh field shader — */
const vertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    // ignore the camera — a clip-space quad that always fills the viewport
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  precision highp float;
  varying vec2 vUv;

  uniform float uTime;
  uniform float uAspect;
  uniform vec2  uPointer;   // -1..1, damped
  uniform float uScroll;    // 0 at top -> 1 as hero leaves
  uniform float uFocus;     // 0 (wide, soft, unfocused) -> 1 (racked into focus)

  #define N 16
  #define PI 3.14159265

  // palette — an ivory stage lit warm, with the ONE red signal
  const vec3 FIELD = vec3(0.988, 0.984, 0.976);  // near-white ivory (the lit screen)
  const vec3 WARM  = vec3(1.000, 0.855, 0.560);  // tungsten / amber gel
  const vec3 IVORY = vec3(1.000, 0.955, 0.870);  // soft warm white
  const vec3 RED   = vec3(0.902, 0.200, 0.161);  // #e63329 — REC red, the one signal

  float hash11(float p){
    p = fract(p * 0.1031);
    p *= p + 33.33;
    p *= p + p;
    return fract(p);
  }
  float hash21(vec2 p){
    p = fract(p * vec2(123.34, 345.45));
    p += dot(p, p + 34.345);
    return fract(p.x * p.y);
  }

  void main(){
    vec2 uv = vUv;
    vec2 asp = vec2(uAspect, 1.0);

    // slow scroll dolly — the frame eases + gently drifts up as the hero leaves
    vec2 cc = uv - 0.5;
    cc *= 1.0 - uScroll * 0.10;
    cc.y -= uScroll * 0.04;
    uv = cc + 0.5;

    // breath — the set lights never sit perfectly still
    float breath = 0.5 + 0.5 * sin(uTime * 0.35);

    vec3  tint = vec3(0.0);   // premultiplied translucent disc colour
    float cover = 0.0;        // total coverage (darkens the white base)
    float rim  = 0.0;         // bright lens-edges (only these bloom)

    // ---- the bokeh: warm out-of-focus lens discs, racking into focus ----
    for (int i = 0; i < N; i++){
      float fi = float(i);
      float rx = hash11(fi * 1.37 + 0.11);
      float ry = hash11(fi * 2.71 + 3.10);
      float rr = hash11(fi * 3.93 + 1.70);   // size roll
      float rc = hash11(fi * 5.19 + 0.50);   // colour roll
      float rb = hash11(fi * 7.77 + 2.20);   // brightness roll

      // resting position — biased right & vertically spread (left stays clean)
      vec2 p = vec2(0.34 + rx * 0.80, 0.06 + ry * 0.94);

      // slow independent drift + gentle parallax (big discs lead)
      float t = uTime * 0.045;
      p.x += 0.035 * sin(t * 6.2831 + fi * 1.7);
      p.y += 0.030 * cos(t * 5.0000 + fi * 2.3);
      p += uPointer * (0.015 + rr * 0.035);

      // radius: a few big + soft, many small — racks from wide-open to resting
      float baseR = mix(0.04, 0.32, rr * rr);
      float R = baseR * mix(2.2, 1.0, uFocus);

      vec2  d    = (uv - p) * asp;
      float dist = length(d);

      // small discs read crisp, big discs read soft — a depth cue
      float k    = mix(0.88, 0.64, rr);
      float body = smoothstep(R, R * k, dist);
      // the bright edge-ring — the unmistakable lens-bokeh tell
      float ring = smoothstep(R * 0.85, R * 0.98, dist) *
                   (1.0 - smoothstep(R * 0.98, R * 1.05, dist));

      float bright = 0.5 + 0.5 * rb;
      // fainter when wide-open/unfocused, firming as it racks in
      float a = body * mix(0.05, 0.17, uFocus) * bright;

      vec3 c = mix(WARM, IVORY, rc * 0.65);
      tint  += c * a;
      cover += a;
      rim   += ring * (0.55 + 0.9 * rb) * mix(0.12, 0.75, uFocus) * (0.85 + 0.15 * breath);
    }

    // ---- composite the warm bokeh OVER the white field (over-operator) ----
    float A = clamp(cover, 0.0, 0.84);
    vec3 col = FIELD * (1.0 - A) + tint;        // tint is premultiplied warm shading
    col += mix(WARM, vec3(1.0), 0.20) * rim;    // bright lens-rims (some push >1 -> bloom)

    // ---- the ONE red signal — a small gelled orb, lower-left, softly pulsing ----
    float rec = 0.5 + 0.5 * sin(uTime * (PI * 2.0 / 2.4));
    float rd  = length((uv - vec2(0.11, 0.16)) * asp);
    float rBody = smoothstep(0.055, 0.0, rd);
    col = mix(col, RED, rBody * 0.10 * (0.7 + 0.3 * rec));         // faint red tint
    col += RED * smoothstep(0.020, 0.006, rd) * (0.35 + 0.35 * rec); // hot core -> blooms

    // ---- a soft warm vignette — the frame of the lens ----
    float vig = smoothstep(1.25, 0.35, length((vUv - 0.5) * vec2(1.10, 1.0)));
    col *= 0.965 + 0.035 * vig;
    col = mix(col, col * IVORY, (1.0 - vig) * 0.30);   // edges warm slightly

    // keep the upper-left calm so the white headline stays crisp
    float clear = smoothstep(0.28, 0.62, vUv.x);
    col = mix(FIELD, col, mix(0.30, 1.0, clear));

    // fine film grain (barely there on white — texture, not noise)
    float grain = hash21(vUv * vec2(720.0, 405.0) + fract(uTime) * 19.0) - 0.5;
    col += grain * 0.012 * (1.0 - smoothstep(0.5, 1.0, uScroll));

    // EXIT — dissolve the frame to pure white as the hero scrolls away (seamless
    // hand-off to the stark-white site below)
    col = mix(col, vec3(1.0), smoothstep(0.45, 1.0, uScroll));

    col = clamp(col, 0.0, 6.0);
    gl_FragColor = vec4(col, 1.0);
  }
`;

/* ── the fullscreen quad + all animation (one cheap useFrame, zero per-frame alloc) ── */
function BokehField({ scroll, introDone, reduce }: { scroll?: ScrollRef; introDone: boolean; reduce: boolean }) {
  const mat = useRef<THREE.ShaderMaterial>(null);
  const px = useRef(0);
  const py = useRef(0);
  const foc = useRef(0);      // linear focus progress (eased only for output)
  const posed = useRef(false);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uAspect: { value: 1 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uScroll: { value: 0 },
      uFocus: { value: 0 },
    }),
    [],
  );

  useFrame((state, dt) => {
    // Mutate the MATERIAL's own uniforms — R3F may clone the object passed via
    // the `uniforms` prop, so the memoized object is not what the GPU reads.
    const u = mat.current?.uniforms;
    if (!u) return;
    u.uAspect.value = state.size.width / Math.max(state.size.height, 1);

    // reduced motion: compose one still, in-focus frame, then hold
    if (reduce) {
      if (!posed.current) {
        u.uTime.value = 14.0;      // a hand-picked, well-composed still
        u.uFocus.value = 1;
        u.uPointer.value.set(0, 0);
        posed.current = true;
      }
      u.uScroll.value = scroll ? scroll.current : 0; // scroll-linked fade is allowed
      return;
    }

    const d = Math.min(dt, 1 / 30);   // clamp — a tab-return never jumps
    u.uTime.value += d;

    // focus-pull — racks from wide-open/soft to resting focus once the intro is
    // done. Accumulate from the SAME dt as uTime (never mix clock sources).
    if (introDone) foc.current = Math.min(foc.current + d / 1.6, 1);
    const e = foc.current;
    u.uFocus.value = e * e * (3.0 - 2.0 * e);          // smoothstep ease

    // damped pointer parallax (clamped small so it never swings toward the text)
    px.current = THREE.MathUtils.damp(px.current, state.pointer.x, 3, d);
    py.current = THREE.MathUtils.damp(py.current, state.pointer.y, 3, d);
    u.uPointer.value.set(px.current, py.current);

    u.uScroll.value = scroll ? scroll.current : 0;
  });

  return (
    <mesh frustumCulled={false}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={mat}
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        depthTest={false}
        depthWrite={false}
      />
    </mesh>
  );
}

export default function HeroScene({ scroll, introDone = true }: { scroll?: ScrollRef; introDone?: boolean }) {
  const reduce = useReducedMotion();
  const [ready, setReady] = useState(false);
  const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
  // vec2 uniform — must be a real Vector2 (array uploads NaN and blanks the pass)
  const caOffset = useMemo(() => new THREE.Vector2(0.0008, 0.0008), []);

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        opacity: ready ? 1 : 0,
        transition: "opacity 1.1s cubic-bezier(0.16,1,0.3,1)",
      }}
    >
      <Canvas
        className="!absolute inset-0"
        flat                         // NoToneMapping — we author the tones directly
        linear                       // no sRGB re-encode — authored colors pass through
        dpr={[1, isMobile ? 1 : 1.75]}
        frameloop={reduce ? "demand" : "always"}
        gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
        camera={{ position: [0, 0, 1], fov: 50 }}
        onCreated={() => setReady(true)}
      >
        <color attach="background" args={["#ffffff"]} />

        <BokehField scroll={scroll} introDone={introDone} reduce={reduce} />

        {/* bloom lifts ONLY the >1.0 lens-rims + red core — the white field stays put */}
        <EffectComposer>
          <Bloom mipmapBlur intensity={0.7} luminanceThreshold={1.0} luminanceSmoothing={0.15} radius={0.72} />
          <ChromaticAberration
            blendFunction={BlendFunction.NORMAL}
            offset={caOffset}
            radialModulation={true}
            modulationOffset={0.4}
          />
        </EffectComposer>
      </Canvas>
    </div>
  );
}
