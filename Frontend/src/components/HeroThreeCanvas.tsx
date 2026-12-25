"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface MoteData {
  position: [number, number, number];
  scale: number;
  speed: number;
  phase: number;
  color: string;
}

function FloatingSpiceField() {
  const groupRef = useRef<THREE.Group>(null);

  const motes = useMemo<MoteData[]>(() => {
    const palette = ["#FFC72C", "#E51920", "#F59E0B", "#0D0D0D"];
    return Array.from({ length: 22 }, (_, i) => {
      const angle = (i / 22) * Math.PI * 2;
      const radius = 1.9 + ((i * 7) % 5) * 0.48;
      return {
        position: [
          Math.cos(angle) * radius * 1.45,
          Math.sin(angle) * radius * 0.85,
          -1.2 + ((i * 3) % 5) * 0.35,
        ],
        scale: 0.035 + (i % 4) * 0.014,
        speed: 0.45 + (i % 5) * 0.14,
        phase: i * 0.85,
        color: palette[i % palette.length],
      };
    });
  }, []);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    // Subtle mouse-driven 3D camera parallax
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      state.pointer.x * 0.18,
      0.05
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      -state.pointer.y * 0.12,
      0.05
    );

    groupRef.current.children.forEach((child, idx) => {
      const m = motes[idx];
      if (!m) return;
      child.position.y =
        m.position[1] + Math.sin(t * m.speed + m.phase) * 0.16;
      child.rotation.x = t * 0.4 + m.phase;
      child.rotation.z = t * 0.3 + m.phase;
    });
  });

  return (
    <group ref={groupRef}>
      {motes.map((m, idx) => (
        <mesh key={idx} position={m.position} scale={m.scale}>
          {idx % 3 === 0 ? (
            <torusGeometry args={[1, 0.38, 12, 24]} />
          ) : (
            <dodecahedronGeometry args={[1, 0]} />
          )}
          <meshStandardMaterial
            color={m.color}
            roughness={0.35}
            metalness={0.15}
            transparent
            opacity={0.55}
          />
        </mesh>
      ))}
    </group>
  );
}

export default function HeroThreeCanvas() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-15 opacity-80"
    >
      <Canvas
        camera={{ position: [0, 0, 5.5], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={1.1} />
        <directionalLight position={[4, 5, 4]} intensity={1.4} />
        <FloatingSpiceField />
      </Canvas>
    </div>
  );
}
