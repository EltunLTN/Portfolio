"use client";

import { Edges, RoundedBox } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type { Group } from "three";
import { useTheme } from "@/components/layout/ThemeProvider";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type Pip = {
  position: [number, number, number];
  rotation: [number, number, number];
};

const FACE_PIPS: Pip[] = [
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
  ...[
    [-0.3, 0.3, -0.81],
    [0.3, -0.3, -0.81],
  ].map((position) => ({
    position: position as Pip["position"],
    rotation: [Math.PI / 2, 0, 0] as Pip["rotation"],
  })),
  ...[
    [0.81, 0.32, -0.32],
    [0.81, 0, 0],
    [0.81, -0.32, 0.32],
  ].map((position) => ({
    position: position as Pip["position"],
    rotation: [0, 0, Math.PI / 2] as Pip["rotation"],
  })),
  ...[
    [-0.81, 0.32, -0.32],
    [-0.81, 0.32, 0.32],
    [-0.81, -0.32, -0.32],
    [-0.81, -0.32, 0.32],
  ].map((position) => ({
    position: position as Pip["position"],
    rotation: [0, 0, Math.PI / 2] as Pip["rotation"],
  })),
  { position: [0, 0.81, 0], rotation: [0, 0, 0] },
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

function SquareFrame({ size, depth, color }: { size: number; depth: number; color: string }) {
  const thickness = 0.026;

  return (
    <group>
      {[-1, 1].map((direction) => (
        <mesh key={`horizontal-${direction}`} position={[0, (direction * size) / 2, 0]}>
          <boxGeometry args={[size, thickness, depth]} />
          <meshStandardMaterial color={color} metalness={0.82} roughness={0.26} />
        </mesh>
      ))}
      {[-1, 1].map((direction) => (
        <mesh key={`vertical-${direction}`} position={[(direction * size) / 2, 0, 0]}>
          <boxGeometry args={[thickness, size, depth]} />
          <meshStandardMaterial color={color} metalness={0.82} roughness={0.26} />
        </mesh>
      ))}
    </group>
  );
}

function ProbabilityEngine({ light }: { light: boolean }) {
  const engine = useRef<Group>(null);
  const core = useRef<Group>(null);
  const frameA = useRef<Group>(null);
  const frameB = useRef<Group>(null);
  const reducedMotion = useReducedMotion();
  const metal = light ? "#82663b" : "#c7a466";
  const coreColor = light ? "#292a2c" : "#1b1c20";
  const pipColor = light ? "#d7c29a" : "#e8d5aa";

  useFrame(({ clock, pointer }, delta) => {
    if (
      !engine.current ||
      !core.current ||
      !frameA.current ||
      !frameB.current ||
      reducedMotion
    ) {
      return;
    }

    const easing = Math.min(delta * 1.4, 1);
    engine.current.rotation.x +=
      (pointer.y * 0.1 - engine.current.rotation.x) * easing;
    engine.current.rotation.y +=
      (pointer.x * 0.12 - engine.current.rotation.y) * easing;
    engine.current.position.y = Math.sin(clock.elapsedTime * 0.42) * 0.055;
    core.current.rotation.x += delta * 0.045;
    core.current.rotation.y += delta * 0.075;
    frameA.current.rotation.z += delta * 0.028;
    frameB.current.rotation.y -= delta * 0.022;
  });

  return (
    <group ref={engine} rotation={[0.04, -0.12, -0.05]}>
      <group ref={frameA} rotation={[0.74, 0.25, 0.48]}>
        <SquareFrame size={3.24} depth={0.04} color={metal} />
      </group>
      <group ref={frameB} rotation={[-0.58, 0.72, 0.12]}>
        <SquareFrame size={2.64} depth={0.045} color={metal} />
      </group>

      <mesh rotation={[Math.PI / 2.5, 0.1, -0.25]}>
        <torusGeometry args={[2.12, 0.012, 8, 96]} />
        <meshBasicMaterial color={metal} transparent opacity={light ? 0.42 : 0.58} />
      </mesh>
      <mesh rotation={[0.2, Math.PI / 2.1, 0.52]}>
        <torusGeometry args={[1.82, 0.009, 8, 96]} />
        <meshBasicMaterial color={metal} transparent opacity={0.3} />
      </mesh>

      <group ref={core} rotation={[-0.32, 0.62, 0.14]}>
        <RoundedBox args={[1.42, 1.42, 1.42]} radius={0.09} smoothness={3}>
          <meshStandardMaterial color={coreColor} roughness={0.32} metalness={0.66} />
          <Edges color={metal} opacity={0.78} transparent />
        </RoundedBox>
        {FACE_PIPS.map(({ position, rotation }, index) => (
          <mesh
            key={`${index}-${position.join("-")}`}
            position={position.map((value) => value * 0.87) as Pip["position"]}
            rotation={rotation}
          >
            <cylinderGeometry args={[0.065, 0.065, 0.024, 16]} />
            <meshStandardMaterial color={pipColor} metalness={0.82} roughness={0.2} />
          </mesh>
        ))}
      </group>

      {[
        [2.1, 0.18, 0.18],
        [-1.86, 0.92, -0.32],
        [0.62, 1.94, -0.42],
        [-0.46, -1.86, 0.3],
        [1.18, -1.42, -0.54],
        [-1.48, -0.96, 0.46],
      ].map((position, index) => (
        <mesh key={position.join("-")} position={position as [number, number, number]}>
          {index % 2 === 0 ? (
            <octahedronGeometry args={[0.095, 0]} />
          ) : (
            <sphereGeometry args={[0.06, 12, 12]} />
          )}
          <meshStandardMaterial
            color={index === 0 ? (light ? "#84383d" : "#d9777b") : metal}
            metalness={0.7}
            roughness={0.26}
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
      camera={{ position: [0, 0, 6.2], fov: 38 }}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      frameloop={reducedMotion ? "demand" : "always"}
      aria-hidden="true"
    >
      <ambientLight intensity={light ? 0.82 : 0.72} />
      <directionalLight
        position={[-3, 4, 5]}
        color={light ? "#fff5df" : "#ead2a0"}
        intensity={light ? 2.2 : 2.6}
      />
      <pointLight
        position={[3, -1, 3]}
        color={light ? "#8d2f35" : "#b44f56"}
        intensity={light ? 4 : 7}
        distance={8}
      />
      <ProbabilityEngine light={light} />
    </Canvas>
  );
}
