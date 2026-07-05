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

  // brand palette (authored in display space; canvas is <flat linear> so these pass through)
  const vec3 RED  = vec3(0.902, 0.200, 0.161);  // #e63329 — the signal
  const vec3 GOLD = vec3(1.000, 0.720, 0.250);  // warm key
  const vec3 CYAN = vec3(0.180, 0.720, 0.920);  // cool fill / anamorphic streak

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

    // slow scroll dolly — the field eases up + gently zooms as the hero leaves
    vec2 c = uv - 0.5;
    c *= 1.0 - uScroll * 0.14;
    c.y -= uScroll * 0.06;
    uv = c + 0.5;

    // aspect-corrected space so flares stay circular
    vec2 asp = vec2(uAspect, 1.0);

    // the light SOURCE — upper-right, drifting on a slow lissajous + pointer parallax
    vec2 src = vec2(0.72, 0.62);
    src += vec2(sin(uTime * 0.11), cos(uTime * 0.09)) * 0.03;
    src += uPointer * vec2(0.05, 0.035);
    vec2 d = (uv - src) * asp;
    float dc = length(d);

    // flowing haze (drifting fbm) — gives the beams volume
    vec2 hz = uv * asp * 3.0 + vec2(uTime * 0.03, -uTime * 0.02);
    float haze = 0.45 + 0.55 * fbm(hz);

    // dramatic swell — a slow breath + an occasional larger flare that swells across
    float breath = 0.55 + 0.45 * sin(uTime * 0.19);
    float flare  = pow(0.5 + 0.5 * sin(uTime * 0.075 + 1.4), 6.0);
    float swell  = breath + flare * 0.9;

    float absorb = 0.0;  // colored energy (subtracts from white)
    vec3  tint   = vec3(0.0);
    float hot    = 0.0;  // white-hot HDR (adds, can exceed 1 -> blooms)

    // ---- broad colored atmosphere: a saturated wash pooling around the source,
    //      hue drifting warm(top) -> cool(bottom) so the whole field reads LIGHT ----
    float atmo = exp(-dc * 1.05) * (0.6 + 0.4 * haze);
    vec3 atmoHue = mix(CYAN, mix(GOLD, RED, 0.45), smoothstep(0.15, 0.92, uv.y));
    absorb += atmo * 1.9; tint += atmo * 1.9 * atmoHue;

    // ---- main flare: tight white-hot core + wide saturated warm corona ----
    float core = gauss(dc, 0.032);
    hot += core * (2.0 + 1.2 * swell);
    float corona = gauss(dc, 0.30);
    absorb += corona * 2.6; tint += corona * 2.6 * mix(GOLD, RED, 0.42);

    // ---- searchlight: a bold warm shaft sweeping slowly (the spotlight finds you) ----
    float ang = atan(d.y, d.x);
    float wedge = pow(max(cos(ang - uTime * 0.06), 0.0), 4.0);
    float shaft = wedge * exp(-dc * 0.5) * (0.5 + 0.5 * haze);
    absorb += shaft * 2.8; tint += shaft * 2.8 * mix(GOLD, RED, 0.30);
    hot += shaft * 0.55 * swell;

    // ---- god-ray spokes: saturated beams sweeping the opposite way ----
    float spokes = 0.5 + 0.5 * sin(ang * 6.0 + uTime * 0.22);
    spokes = pow(smoothstep(0.35, 1.0, spokes), 2.0);
    float rays = spokes * smoothstep(0.0, 0.9, dc) * exp(-dc * 1.05) * haze;
    absorb += rays * 1.9; tint += rays * 1.9 * mix(GOLD, CYAN, 0.5 + 0.5 * sin(ang * 2.0 + uTime * 0.1));
    hot += rays * 0.16 * swell;

    // ---- anamorphic horizontal streak (thin in y, wide in x) through the core ----
    float streak = gauss(d.y, 0.011) * gauss(d.x, 0.5);
    hot += streak * 0.9 * swell;
    absorb += streak * 1.3; tint += streak * 1.3 * CYAN;
    // faint vertical companion — a soft cross glint
    float vstreak = gauss(d.x, 0.008) * gauss(d.y, 0.28);
    hot += vstreak * 0.6 * swell;

    // ---- ghost chain: saturated colored artefacts marching along the flare axis ----
    for (int i = 0; i < 5; i++){
      float t = (float(i) + 1.0) * 0.30 - 0.22;         // positions incl. past centre
      vec2 gp = mix(src, vec2(0.5), t);
      float gd = length((uv - gp) * asp);
      vec3 gh = i == 0 ? RED : i == 1 ? CYAN : i == 2 ? GOLD : i == 3 ? RED : CYAN;
      float ring = gauss(gd - 0.02 * float(i % 3 + 1), 0.014);
      float disc = gauss(gd, 0.035);
      float e = ring * 0.9 + disc * 0.6;
      absorb += e; tint += e * gh;
    }

    // breathing swell across the whole colored field (never a strobe)
    absorb *= 0.82 + 0.30 * breath;

    // the dominant hue of the light pooled here (weighted average)
    vec3 hue = tint / max(absorb, 1e-4);

    // envelopes: entrance flood-in, headline legibility, scroll-away fade
    absorb *= uEntrance; hot *= uEntrance;
    float leftMask = mix(0.05, 1.0, smoothstep(0.28, 0.72, vUv.x));  // left stays white
    absorb *= leftMask; hot *= leftMask;
    float leave = 1.0 - smoothstep(0.0, 0.85, uScroll);
    absorb *= leave; hot *= leave;

    // bright saturated LIGHT on white: lerp white -> hue, soft-saturating so it
    // never muddies to dark no matter how much energy stacks. Hot cores stay
    // additive (>1) so only they cross the bloom threshold.
    float sat = 1.0 - exp(-absorb * 1.15);          // 0..1, never overshoots dark
    vec3 col = mix(vec3(1.0), hue, sat * 0.92);
    col += hot;

    // whisper of film grain (kept tiny — a texture, never a strobe)
    float grain = hash21(vUv * 800.0 + fract(uTime) * 13.0) - 0.5;
    col += grain * 0.012;

    col = clamp(col, 0.0, 8.0);                     // keep HDR headroom for bloom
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
        flat                         // NoToneMapping — #ffffff stays true white
        linear                       // no sRGB re-encode — authored colors pass through
        dpr={[1, isMobile ? 1 : 1.75]}
        frameloop={reduce ? "demand" : "always"}
        gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
        camera={{ position: [0, 0, 1], fov: 50 }}
        onCreated={() => setReady(true)}
      >
        <color attach="background" args={["#ffffff"]} />

        <LightField scroll={scroll} introDone={introDone} reduce={reduce} />

        {/* minimal stack: only the HDR cores (>1) bloom; CA fringes the colored edges */}
        <EffectComposer>
          <Bloom mipmapBlur intensity={1.15} luminanceThreshold={1.0} luminanceSmoothing={0.25} radius={0.75} />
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
