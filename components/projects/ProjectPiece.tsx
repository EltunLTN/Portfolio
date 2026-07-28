"use client";

import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";
import type { Project } from "@/data/projects";
import { ProjectPieceModel } from "./ProjectPieceModel";

const REVEAL_STEP: Record<Project["piece"], number> = {
  pawn: 1,
  rook: 2,
  bishop: 2,
  knight: 3,
  queen: 4,
  king: 5,
};

interface ProjectPieceProps {
  project: Project;
  selected: boolean;
  hovered: boolean;
  filtered: boolean;
  assemblyStep: number;
  active: boolean;
  reducedMotion: boolean;
  onHover: (id: string | null) => void;
  onSelect: (id: string) => void;
}

export function ProjectPiece({
  project,
  selected,
  hovered,
  filtered,
  assemblyStep,
  active,
  reducedMotion,
  onHover,
  onSelect,
}: ProjectPieceProps) {
  const pieceRef = useRef<THREE.Group>(null);
  const revealed = assemblyStep >= REVEAL_STEP[project.piece];
  const emphasis = selected || hovered;
  const opacity = filtered ? (selected ? 1 : 0.18) : selected ? 1 : 0.84;

  useFrame((_, delta) => {
    if (!pieceRef.current || !active || reducedMotion) return;
    const targetScale = revealed ? (emphasis ? 1.08 : 1) : 0.001;
    const blend = Math.min(delta * 4.2, 1);
    pieceRef.current.scale.lerp(
      new THREE.Vector3(targetScale, targetScale, targetScale),
      blend,
    );
    pieceRef.current.position.y = THREE.MathUtils.lerp(
      pieceRef.current.position.y,
      emphasis ? 0.15 : 0,
      blend,
    );
    if (selected) pieceRef.current.rotation.y += delta * 0.12;
  });

  return (
    <group
      position={project.boardPosition}
      onPointerOver={(event) => {
        event.stopPropagation();
        onHover(project.id);
      }}
      onPointerOut={() => onHover(null)}
      onClick={(event) => {
        event.stopPropagation();
        onSelect(project.id);
      }}
    >
      <group
        ref={pieceRef}
        scale={revealed || reducedMotion ? 1 : 0.001}
      >
        <ProjectPieceModel
          piece={project.piece}
          opacity={opacity}
          selected={selected}
        />
      </group>
      <mesh position={[0, 0.09, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.52, emphasis ? 0.61 : 0.56, 32]} />
        <meshBasicMaterial
          color={selected ? "#d0a45d" : "#72552d"}
          transparent
          opacity={revealed ? (emphasis ? 0.8 : 0.16) : 0}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}
