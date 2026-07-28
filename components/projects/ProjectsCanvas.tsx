"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Suspense } from "react";
import * as THREE from "three";
import {
  PROJECTS,
  projectMatchesFilter,
  type ProjectFilter,
} from "@/data/projects";
import { useDevicePerformance } from "@/hooks/useDevicePerformance";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { QUALITY_SETTINGS } from "@/lib/constants";
import { ProjectBoard } from "./ProjectBoard";
import { ProjectPiece } from "./ProjectPiece";
import { ProjectSignalLayer } from "./ProjectSignalLayer";

interface ProjectsCanvasProps {
  selectedId: string | null;
  hoveredId: string | null;
  filter: ProjectFilter;
  assemblyStep: number;
  active: boolean;
  onHover: (id: string | null) => void;
  onSelect: (id: string) => void;
}

function ProjectCamera({
  selectedId,
  active,
  reducedMotion,
}: {
  selectedId: string | null;
  active: boolean;
  reducedMotion: boolean;
}) {
  const { camera, size, invalidate } = useThree();
  const selected = PROJECTS.find((project) => project.id === selectedId);

  useFrame((_, delta) => {
    if (!active || reducedMotion) return;
    const mobile = size.width <= 680;
    const targetPosition = selected
      ? new THREE.Vector3(
          ...(mobile
            ? ([selected.boardPosition[0] * 0.5, 7.4, 13] as const)
            : selected.cameraPosition),
        )
      : new THREE.Vector3(0, mobile ? 8.6 : 7.2, mobile ? 14 : 12);
    const target = selected
      ? new THREE.Vector3(
          ...(mobile
            ? ([
                selected.boardPosition[0] * 0.45,
                0.4,
                selected.boardPosition[2],
              ] as const)
            : selected.cameraTarget),
        )
      : new THREE.Vector3(0, 0, 0.8);
    camera.position.lerp(targetPosition, Math.min(delta * 0.65, 1));
    camera.lookAt(target);
  });

  if (reducedMotion) invalidate();
  return null;
}

function Scene({
  selectedId,
  hoveredId,
  filter,
  assemblyStep,
  active,
  onHover,
  onSelect,
}: ProjectsCanvasProps) {
  const quality = useDevicePerformance();
  const reducedMotion = useReducedMotion();
  const selected =
    PROJECTS.find((project) => project.id === selectedId) ?? null;

  return (
    <>
      <color attach="background" args={["#070a0f"]} />
      <fog attach="fog" args={["#070a0f", 10, 25]} />
      <hemisphereLight args={["#30425e", "#08090b", 0.78]} />
      <directionalLight
        position={[-3, 9, 6]}
        color="#d6c8aa"
        intensity={2.15}
        castShadow={quality === "high"}
        shadow-mapSize-width={quality === "high" ? 1024 : 512}
        shadow-mapSize-height={quality === "high" ? 1024 : 512}
      />
      <pointLight
        position={[0, 3.2, 4]}
        color="#b5843f"
        intensity={selected ? 8 : 4}
        distance={10}
      />
      <ProjectBoard />
      {PROJECTS.map((project) => (
        <ProjectPiece
          key={project.id}
          project={project}
          selected={project.id === selectedId}
          hovered={project.id === hoveredId}
          filtered={!projectMatchesFilter(project, filter)}
          assemblyStep={assemblyStep}
          active={active}
          reducedMotion={reducedMotion}
          onHover={onHover}
          onSelect={onSelect}
        />
      ))}
      <ProjectSignalLayer project={selected} />
      <ProjectCamera
        selectedId={selectedId}
        active={active}
        reducedMotion={reducedMotion}
      />
    </>
  );
}

export default function ProjectsCanvas(props: ProjectsCanvasProps) {
  const quality = useDevicePerformance();
  const reducedMotion = useReducedMotion();
  const settings = QUALITY_SETTINGS[quality];
  return (
    <Canvas
      dpr={[quality === "low" ? 0.72 : 0.95, settings.maxDpr]}
      camera={{ position: [0, 7.2, 12], fov: quality === "low" ? 48 : 43 }}
      gl={{
        antialias: quality !== "low",
        alpha: false,
        powerPreference: quality === "low" ? "low-power" : "high-performance",
      }}
      shadows={quality === "high"}
      frameloop={props.active && !reducedMotion ? "always" : "demand"}
      aria-hidden="true"
    >
      <Suspense fallback={null}>
        <Scene {...props} />
      </Suspense>
    </Canvas>
  );
}
