"use client";

import { Line } from "@react-three/drei/core/Line.js";
import { Stars } from "@react-three/drei/core/Stars.js";
import type { PerformanceQuality } from "@/types";
import { QUALITY_SETTINGS } from "@/lib/constants";

const ORBIT_A: [number, number, number][] = Array.from(
  { length: 65 },
  (_, index) => {
    const angle = (index / 64) * Math.PI * 2;
    return [Math.cos(angle) * 2.2, Math.sin(angle) * 0.62, -0.25];
  },
);

const ORBIT_B: [number, number, number][] = Array.from(
  { length: 65 },
  (_, index) => {
    const angle = (index / 64) * Math.PI * 2;
    return [Math.cos(angle) * 1.75, Math.sin(angle) * 1.75, -0.5];
  },
);

export function CosmicEnvironment({
  quality,
}: {
  quality: PerformanceQuality;
}) {
  const starCount = QUALITY_SETTINGS[quality].particleCount;

  return (
    <>
      <color attach="background" args={["#07090d"]} />
      <fog attach="fog" args={["#07090d", 5.5, 14]} />
      <ambientLight intensity={0.32} color="#8d98ad" />
      <directionalLight
        position={[-3, 4, 5]}
        intensity={2.2}
        color="#f0d391"
      />
      <pointLight
        position={[3, -2, 3]}
        intensity={14}
        distance={8}
        color="#9d6d35"
      />
      <pointLight
        position={[-4, 1, -2]}
        intensity={7}
        distance={9}
        color="#1d3154"
      />
      <Stars
        radius={14}
        depth={6}
        count={starCount}
        factor={1}
        saturation={0}
        fade
        speed={0.08}
      />
      <Line
        points={ORBIT_A}
        color="#b89452"
        transparent
        opacity={0.14}
        lineWidth={0.55}
      />
      <Line
        points={ORBIT_B}
        color="#aeb6c4"
        transparent
        opacity={0.08}
        lineWidth={0.45}
        rotation={[0.48, 0.2, 0]}
      />
      <mesh position={[0, 0, -3.2]} rotation={[0.45, 0.2, 0]}>
        <torusGeometry args={[3.1, 0.008, 6, 96]} />
        <meshBasicMaterial color="#b89452" transparent opacity={0.1} />
      </mesh>
      <gridHelper
        args={[15, 28, "#574c37", "#222836"]}
        position={[0, -3.1, -1.2]}
        rotation={[0.03, 0, 0]}
      />
    </>
  );
}
