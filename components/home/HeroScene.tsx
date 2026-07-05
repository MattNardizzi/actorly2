"use client";

import { useRef, useMemo, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { EffectComposer, Bloom, ChromaticAberration } from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";
import * as THREE from "three";

/* ============================================================================
   HERO — "THE LIGHT FINDS YOU"
   Not an object — LIGHT is the hero. A full-bleed cinematic light field on
   stark white: a slow searchlight sweeps the frame, anamorphic flares swell,
   colored god-ray beams drift through flowing haze. The spotlight finding you
   IS the concept — "Where actors are seen."

   Because bright/additive light is invisible on white, "light" reads as
   SATURATED COLOR (brand red / warm gold / cool cyan) via Beer-Lambert
   absorption (col = exp(-absorb)), while tiny HDR white-hot cores push >1 so
   only THEY cross the bloom threshold — the white field itself never washes.

   Energy is biased right/centre so the left headline stays crisp. Smooth eased
   motion only (never a strobe). prefers-reduced-motion freezes one composed
   still. A direct continuation of CameraIntro's iris-flood-to-white.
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

/* — the fullscreen light-field shader — */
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
  uniform float uEntrance;  // 0..1 eased, blooms the light out of the white flood

  // palette — a dark theatre lit by one warm projector beam + the REC-red signal
  const vec3 RED  = vec3(0.902, 0.200, 0.161);  // #e63329 — the ONE signal (REC red)
  const vec3 WARM = vec3(1.000, 0.905, 0.760);  // tungsten projector light
  const vec3 INK  = vec3(0.043, 0.043, 0.052);  // #0b0b0d — theatre black
  #define PI  3.14159265
  #define TAU 6.28318530

  float hash21(vec2 p){
    p = fract(p * vec2(123.34, 345.45));
    p += dot(p, p + 34.345);
    return fract(p.x * p.y);
  }
  float vnoise(vec2 p){
    vec2 i = floor(p), f = fract(p);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }
  float fbm(vec2 p){
    float s = 0.0, a = 0.5;
    for (int i = 0; i < 4; i++){ s += a * vnoise(p); p *= 2.02; a *= 0.5; }
    return s;
  }
  float gauss(float x, float s){ return exp(-(x * x) / (2.0 * s * s)); }

  void main(){
    vec2 uv = vUv;

    // slow scroll dolly — the frame eases + gently zooms as the hero leaves
    vec2 cc = uv - 0.5;
    cc *= 1.0 - uScroll * 0.12;
    cc.y -= uScroll * 0.05;
    uv = cc + 0.5;

    vec2 asp = vec2(uAspect, 1.0);

    // ---- the dark THEATRE: an ink field with a soft vignette (the room) ----
    float vig = smoothstep(1.30, 0.35, length((vUv - 0.5) * vec2(1.15, 1.0)));
    vec3 col  = INK * (0.5 + 0.5 * vig);

    // timing: slow breath + a gentle 24fps gate flicker (smooth — never a strobe)
    float breath = 0.5 + 0.5 * sin(uTime * 0.2);
    float swell  = 0.85 + 0.30 * breath;
    float flick  = 0.86 + 0.14 * (0.5 + 0.5 * sin(uTime * 3.3)) * (0.55 + 0.45 * fbm(vec2(uTime * 5.0, 2.0)));

    // ===== THE PROJECTION — a vintage projector throws its beam across the dark =====
    vec2 lamp = vec2(1.06, 1.05);                          // the lens, off the top-right
    lamp += uPointer * vec2(0.03, 0.02);
    vec2  dl    = (uv - lamp) * asp;
    float distL = length(dl);
    float sway  = sin(uTime * 0.07) * 0.05;
    vec2  axis  = normalize(vec2(-0.60 + sway, -1.0));     // fans down-and-left
    float along = dot(dl, axis);
    float perp  = length(dl - axis * max(along, 0.0));

    float hw   = 0.05 + max(along, 0.0) * 0.5;             // cone widens with throw
    float cone = smoothstep(hw, hw * 0.3, perp);           // the shaft body
    float core = gauss(perp, hw * 0.5);                    // bright core down the axis
    float lenf = smoothstep(-0.05, 0.10, along) * (0.35 + 0.65 * exp(-max(along, 0.0) * 0.7));
    float haze = 0.6 + 0.4 * fbm(uv * asp * 3.0 + vec2(uTime * 0.03, 0.0));
    float stri = 0.82 + 0.18 * sin(perp * 15.0 + along * 3.0 - uTime * 0.4);
    float beam = (cone * 0.5 + core * 0.9) * lenf * haze * stri;

    // all the ADDED light — collected so we can dim it in the headline zone
    vec3 light = vec3(0.0);
    light += WARM * beam * 1.2 * swell * flick;            // the visible warm shaft

    // dust drifting in the beam (bright specks, only where the light is)
    float dust  = fbm(uv * asp * 12.0 + vec2(-uTime * 0.05, uTime * 0.06));
    float motes = smoothstep(0.70, 0.97, dust) * (cone * 0.6 + core) * lenf * flick;
    light += WARM * motes * 1.5;

    // the lamp bulb (white-hot -> blooms) + anamorphic lens streak
    light += vec3(1.0) * gauss(distL, 0.06) * (2.2 + 1.0 * swell) * flick;
    light += WARM * gauss(dl.y, 0.010) * gauss(dl.x, 0.6) * (1.2 + 0.5 * swell) * flick;

    // where the beam LANDS — a soft warm pool on the screen (lower-centre)
    light += WARM * gauss(along - 1.4, 0.5) * gauss(perp, 0.42) * 0.28 * flick;

    // headline legibility: keep the upper-left calm so the white title stays crisp
    light *= mix(0.26, 1.0, smoothstep(0.30, 0.66, vUv.x));

    // ---- REC red signal, lower-left — the ONE colour, pulsing at the intro's cadence ----
    float rec = 0.5 + 0.5 * sin(uTime * (TAU / 1.8));
    float rd  = length((uv - vec2(0.085, 0.12)) * asp);
    vec3  recLight = RED * (gauss(rd, 0.011) * (0.9 + 0.5 * rec) + gauss(rd, 0.028) * 0.35 * rec);

    col += light + recLight;

    // ENTRANCE — the intro's white flood recedes as the projector ignites out of black
    col = mix(vec3(1.0), col, uEntrance);

    // film grain — the texture of old film (visible on the dark), fades out on exit
    float grain = hash21(vUv * vec2(640.0, 360.0) + fract(uTime) * 17.0) - 0.5;
    col += grain * 0.03 * (1.0 - smoothstep(0.5, 1.0, uScroll));

    // EXIT — dissolve the whole frame toward the white site as the hero scrolls away
    col = mix(col, vec3(1.0), smoothstep(0.5, 1.0, uScroll));

    col = clamp(col, 0.0, 8.0);
    gl_FragColor = vec4(col, 1.0);
  }
`;

/* ── the fullscreen quad + all animation (one cheap useFrame, zero per-frame alloc) ── */
function LightField({ scroll, introDone, reduce }: { scroll?: ScrollRef; introDone: boolean; reduce: boolean }) {
  const mat = useRef<THREE.ShaderMaterial>(null);
  const px = useRef(0);
  const py = useRef(0);
  const ent = useRef(0);      // linear entrance progress (eased only for output)
  const posed = useRef(false);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uAspect: { value: 1 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uScroll: { value: 0 },
      uEntrance: { value: 0 },
    }),
    [],
  );

  useFrame((state, dt) => {
    // Mutate the MATERIAL's own uniforms — R3F may clone the object passed via
    // the `uniforms` prop, so the memoized object is not what the GPU reads.
    const u = mat.current?.uniforms;
    if (!u) return;
    u.uAspect.value = state.size.width / Math.max(state.size.height, 1);

    // reduced motion: compose one still frame, then hold
    if (reduce) {
      if (!posed.current) {
        u.uTime.value = 22.0;      // a hand-picked, well-composed still
        u.uEntrance.value = 1;
        u.uPointer.value.set(0, 0);
        posed.current = true;
      }
      u.uScroll.value = scroll ? scroll.current : 0; // scroll-linked fade is allowed
      return;
    }

    const d = Math.min(dt, 1 / 30);   // clamp — a tab-return never jumps
    u.uTime.value += d;

    // entrance — blooms the light out of the intro's white flood. Accumulate
    // from the SAME dt as uTime (never mix clock sources) so it can't desync.
    if (introDone) ent.current = Math.min(ent.current + d / 1.4, 1);
    const e = ent.current;
    u.uEntrance.value = e * e * (3.0 - 2.0 * e);          // smoothstep ease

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
  const caOffset = useMemo(() => new THREE.Vector2(0.0011, 0.0011), []);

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
        <color attach="background" args={["#0b0b0d"]} />

        <LightField scroll={scroll} introDone={introDone} reduce={reduce} />

        {/* bloom makes the beam + white-hot lamp glow against the dark theatre */}
        <EffectComposer>
          <Bloom mipmapBlur intensity={0.8} luminanceThreshold={0.55} luminanceSmoothing={0.3} radius={0.7} />
          <ChromaticAberration
            blendFunction={BlendFunction.NORMAL}
            offset={caOffset}
            radialModulation={true}
            modulationOffset={0.35}
          />
        </EffectComposer>
      </Canvas>
    </div>
  );
}
