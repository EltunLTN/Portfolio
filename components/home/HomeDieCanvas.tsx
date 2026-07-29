"use client";

import { Edges, RoundedBox } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type { Group } from "three";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useTheme } from "@/components/layout/ThemeProvider";

type Pip = {
  position: [number, number, number];
  rotation: [number, number, number];
};

const FACE_PIPS: Pip[] = [
  // Front: five
  ...[
    [-0.34, 0.34, 0.81],
    [0.34, 0.34, 0.81],
    [0, 0, 0.81],
    [-0.34, -0.34, 0.81],
    [0.34, -0.34, 0.81],
  ].map((position) => ({
    position: position as Pip["position"],
    rotation: [Math.PI / 2, 0, 0] as Pip["rotation"],
  })),
  // Back: two
  ...[
    [-0.3, 0.3, -0.81],
    [0.3, -0.3, -0.81],
  ].map((position) => ({
    position: position as Pip["position"],
    rotation: [Math.PI / 2, 0, 0] as Pip["rotation"],
  })),
  // Right: three
  ...[
    [0.81, 0.32, -0.32],
    [0.81, 0, 0],
    [0.81, -0.32, 0.32],
  ].map((position) => ({
    position: position as Pip["position"],
    rotation: [0, 0, Math.PI / 2] as Pip["rotation"],
  })),
  // Left: four
  ...[
    [-0.81, 0.32, -0.32],
    [-0.81, 0.32, 0.32],
    [-0.81, -0.32, -0.32],
    [-0.81, -0.32, 0.32],
  ].map((position) => ({
    position: position as Pip["position"],
    rotation: [0, 0, Math.PI / 2] as Pip["rotation"],
  })),
  // Top: one
  {
    position: [0, 0.81, 0],
    rotation: [0, 0, 0],
  },
  // Bottom: six
  ...[
    [-0.32, -0.81, -0.36],
    [-0.32, -0.81, 0],
    [-0.32, -0.81, 0.36],
    [0.32, -0.81, -0.36],
    [0.32, -0.81, 0],
    [0.32, -0.81, 0.36],
  ].map((position) => ({
    position: position as Pip["position"],
    rotation: [0, 0, 0] as Pip["rotation"],
  })),
];

function Die({ light }: { light: boolean }) {
  const ref = useRef<Group>(null);
  const reducedMotion = useReducedMotion();

  useFrame(({ clock, pointer }, delta) => {
    if (!ref.current || reducedMotion) return;
    ref.current.rotation.y += delta * 0.06;
    ref.current.rotation.x +=
      (pointer.y * 0.08 - ref.current.rotation.x) * Math.min(delta * 1.5, 1);
    ref.current.rotation.z +=
      (pointer.x * 0.07 - ref.current.rotation.z) * Math.min(delta * 1.5, 1);
    ref.current.position.y = Math.sin(clock.elapsedTime * 0.5) * 0.07;
  });

  return (
    <group ref={ref} rotation={[-0.25, 0.58, 0.08]}>
      <RoundedBox args={[1.6, 1.6, 1.6]} radius={0.13} smoothness={4}>
        <meshStandardMaterial
          color={light ? "#d7d0c3" : "#30323a"}
          roughness={light ? 0.48 : 0.42}
          metalness={light ? 0.38 : 0.45}
        />
        <Edges color={light ? "#5b4a31" : "#d0b275"} opacity={0.5} transparent />
      </RoundedBox>
      {FACE_PIPS.map(({ position, rotation }, index) => (
        <mesh
          key={`${index}-${position.join("-")}`}
          position={position}
          rotation={rotation}
        >
          <cylinderGeometry args={[0.09, 0.09, 0.028, 20]} />
          <meshStandardMaterial
            color={light ? "#4b3d29" : "#d2b779"}
            metalness={0.72}
            roughness={0.28}
          />
        </mesh>
      ))}
    </group>
  );
}

export default function HomeDieCanvas() {
  const { resolvedTheme } = useTheme();
  const reducedMotion = useReducedMotion();
  const light = resolvedTheme === "light";

  return (
    <Canvas
      dpr={[0.9, 1.5]}
      camera={{ position: [0, 0, 5], fov: 38 }}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      frameloop={reducedMotion ? "demand" : "always"}
      aria-hidden="true"
    >
      <ambientLight intensity={light ? 1.1 : 1.15} />
      <directionalLight
        position={[-3, 4, 5]}
        color={light ? "#fff6e5" : "#f2d99b"}
        intensity={light ? 2.4 : 2.8}
      />
      <pointLight
        position={[3, -1, 3]}
        color={light ? "#b89a67" : "#9d6d35"}
        intensity={light ? 5 : 9}
        distance={8}
      />
      <Die light={light} />
    </Canvas>
  );
}
