"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { MeshDistortMaterial, ContactShadows, Float } from "@react-three/drei";
import * as THREE from "three";

/**
 * igloo.inc-grade hero object — a smooth, glossy "ink drop / lens" that slowly
 * rotates and gently undulates (never flickers), drifting with the pointer and
 * floating over a soft contact shadow on the stark-white floor. All motion is
 * continuous and eased; nothing flashes.
 */

function InkDrop() {
  const spin = useRef<THREE.Mesh>(null);
  const parallax = useRef<THREE.Group>(null);
  const { size } = useThree();
  // push the drop to the right on wide screens (headline keeps the left);
  // on mobile, drop it to the lower third so it never sits behind the text
  const wide = size.width > 1024;
  const offsetX = wide ? 1.7 : 0;
  const offsetY = wide ? 0.1 : -2.1;

  useFrame((state, dt) => {
    if (spin.current) spin.current.rotation.y += dt * 0.12;
    if (parallax.current) {
      const tx = state.pointer.x * 0.35;
      const ty = -state.pointer.y * 0.25;
      parallax.current.rotation.y += (tx - parallax.current.rotation.y) * Math.min(1, dt * 1.4);
      parallax.current.rotation.x += (ty - parallax.current.rotation.x) * Math.min(1, dt * 1.4);
    }
  });

  return (
    <group ref={parallax} position={[offsetX, offsetY, 0]}>
      <Float speed={1.1} rotationIntensity={0.25} floatIntensity={0.7}>
        <mesh ref={spin}>
          <icosahedronGeometry args={[1.5, 64]} />
          <MeshDistortMaterial color="#141418" roughness={0.26} metalness={0.35} distort={0.3} speed={1.1} />
        </mesh>
      </Float>

      {/* faint satellite droplets for depth */}
      {[
        { p: [-2.4, 1.5, -2], s: 0.28 },
        { p: [2.6, -1.4, -1.6], s: 0.2 },
        { p: [-1.6, -1.8, -2.4], s: 0.16 },
      ].map((d, i) => (
        <mesh key={i} position={d.p as [number, number, number]}>
          <sphereGeometry args={[d.s, 32, 32]} />
          <meshStandardMaterial color="#c9c8c2" roughness={0.6} metalness={0} />
        </mesh>
      ))}
    </group>
  );
}

export default function HeroScene() {
  const dpr = useMemo<[number, number]>(() => [1, 1.8], []);
  return (
    <Canvas
      className="!absolute inset-0"
      dpr={dpr}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      camera={{ position: [0, 0, 5.5], fov: 42 }}
    >
      <ambientLight intensity={0.55} />
      <directionalLight position={[4, 5, 5]} intensity={2.1} />
      <directionalLight position={[-5, -1, -3]} intensity={0.5} color="#9aa8ff" />
      <InkDrop />
      <ContactShadows position={[0, -1.9, 0]} opacity={0.32} scale={12} blur={2.8} far={4} color="#0b0b0c" />
    </Canvas>
  );
}
