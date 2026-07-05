"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, RoundedBox } from "@react-three/drei";
import * as THREE from "three";

/**
 * igloo.inc-grade depth for the hero — a loose cloud of thin "film cells"
 * suspended in 3D, drifting and catching a soft key light, parallaxing to the
 * pointer and dissolving into the paper-white via matched fog. Monochrome,
 * subtle, and capped for performance. Rendered client-only (see Hero.tsx).
 */

const PAPER = "#f6f5f1";

const CELLS = [
  { p: [-3.1, 1.4, -1], r: [0.1, 0.3, 0.08], s: 1.0, speed: 1.1, rot: 0.4 },
  { p: [3.0, 1.9, -2.4], r: [-0.15, -0.35, -0.1], s: 1.25, speed: 0.9, rot: 0.6 },
  { p: [-3.6, -1.6, -1.8], r: [0.2, 0.4, 0.12], s: 1.1, speed: 1.3, rot: 0.5 },
  { p: [3.5, -1.2, -1.2], r: [-0.1, 0.2, -0.08], s: 0.9, speed: 1.0, rot: 0.7 },
  { p: [-1.4, 2.6, -3.2], r: [0.05, -0.2, 0.05], s: 0.8, speed: 1.4, rot: 0.3 },
  { p: [1.6, -2.7, -2.8], r: [-0.2, 0.3, -0.12], s: 0.85, speed: 1.15, rot: 0.55 },
  { p: [0.2, 0.4, -4.5], r: [0.12, 0.1, 0.06], s: 1.5, speed: 0.7, rot: 0.35 },
];

function Cells() {
  const group = useRef<THREE.Group>(null);
  const { pointer } = useThree();

  useFrame((_, dt) => {
    if (!group.current) return;
    // gentle pointer parallax — lerp toward target rotation
    const tx = pointer.y * 0.12;
    const ty = pointer.x * 0.18;
    group.current.rotation.x += (tx - group.current.rotation.x) * Math.min(1, dt * 2);
    group.current.rotation.y += (ty - group.current.rotation.y) * Math.min(1, dt * 2);
  });

  return (
    <group ref={group}>
      {CELLS.map((c, i) => (
        <Float
          key={i}
          speed={c.speed}
          rotationIntensity={c.rot}
          floatIntensity={0.9}
          floatingRange={[-0.25, 0.25]}
        >
          <RoundedBox
            args={[1.35 * c.s, 1.85 * c.s, 0.05]}
            radius={0.04}
            smoothness={4}
            position={c.p as [number, number, number]}
            rotation={c.r as [number, number, number]}
          >
            <meshStandardMaterial
              color="#ffffff"
              roughness={0.55}
              metalness={0.05}
              emissive="#ffffff"
              emissiveIntensity={0.04}
            />
          </RoundedBox>
        </Float>
      ))}
    </group>
  );
}

export default function HeroScene() {
  const dpr = useMemo<[number, number]>(() => [1, 1.6], []);
  return (
    <Canvas
      className="!absolute inset-0"
      dpr={dpr}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      camera={{ position: [0, 0, 6], fov: 42 }}
      onCreated={({ scene }) => {
        scene.fog = new THREE.Fog(PAPER, 6, 12);
      }}
    >
      <ambientLight intensity={0.85} />
      <directionalLight position={[4, 6, 5]} intensity={1.4} />
      <directionalLight position={[-6, -2, 2]} intensity={0.35} color="#d9d7cf" />
      <Cells />
    </Canvas>
  );
}
