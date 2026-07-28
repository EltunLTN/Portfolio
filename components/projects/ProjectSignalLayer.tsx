"use client";

import { Line } from "@react-three/drei";
import type { Project } from "@/data/projects";

const COLORS: Record<Project["accentMode"], string> = {
  gold: "#b58a46",
  ivory: "#c8c0ae",
  steel: "#75859b",
  crimson: "#6d3036",
};

export function ProjectSignalLayer({
  project,
}: {
  project: Project | null;
}) {
  if (!project) return null;
  const [x, , z] = project.boardPosition;
  const color = COLORS[project.accentMode];
  const points: [number, number, number][] = [
    [x, 0.14, z],
    [x * 0.5, 0.16, z - 1.2],
    [-x * 0.25, 0.16, z - 2.25],
    [0, 0.16, -3.25],
  ];

  return (
    <group>
      <Line
        points={points}
        color={color}
        transparent
        opacity={0.48}
        lineWidth={0.8}
      />
      {points.map((point, index) => (
        <mesh key={`${project.id}-${index}`} position={point}>
          <sphereGeometry args={[0.055 + index * 0.008, 12, 10]} />
          <meshBasicMaterial color={color} transparent opacity={0.65} />
        </mesh>
      ))}
    </group>
  );
}
