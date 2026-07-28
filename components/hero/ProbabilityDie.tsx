"use client";

import { Edges } from "@react-three/drei/core/Edges.js";
import { RoundedBox } from "@react-three/drei/core/RoundedBox.js";
import { useFrame } from "@react-three/fiber";
import gsap from "gsap";
import { useEffect, useRef, useState } from "react";
import {
  CylinderGeometry,
  MeshStandardMaterial,
  type Group,
} from "three";
import type { DieInteractionProps } from "@/types";
import { settleEase } from "@/lib/animation";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type PipFace = {
  position: [number, number, number];
  rotation: [number, number, number];
};

const PIP = 0.34;
const FACE = 0.776;
const PIP_GEOMETRY = new CylinderGeometry(0.086, 0.086, 0.027, 24);
const PIP_MATERIAL = new MeshStandardMaterial({
  color: "#ae8849",
  roughness: 0.34,
  metalness: 0.8,
});

type FaceValue = 1 | 2 | 3 | 4 | 5 | 6;

const PIP_LAYOUTS: Record<FaceValue, readonly [number, number][]> = {
  1: [[0, 0]],
  2: [
    [-PIP, PIP],
    [PIP, -PIP],
  ],
  3: [
    [-PIP, PIP],
    [0, 0],
    [PIP, -PIP],
  ],
  4: [
    [-PIP, PIP],
    [PIP, PIP],
    [-PIP, -PIP],
    [PIP, -PIP],
  ],
  5: [
    [-PIP, PIP],
    [PIP, PIP],
    [0, 0],
    [-PIP, -PIP],
    [PIP, -PIP],
  ],
  6: [
    [-PIP, PIP],
    [PIP, PIP],
    [-PIP, 0],
    [PIP, 0],
    [-PIP, -PIP],
    [PIP, -PIP],
  ],
};

export const DIE_FACE_VALUES = {
  front: 1,
  back: 6,
  left: 3,
  right: 4,
  top: 2,
  bottom: 5,
} as const satisfies Record<
  "front" | "back" | "left" | "right" | "top" | "bottom",
  FaceValue
>;

function facePips(
  side: "front" | "back" | "left" | "right" | "top" | "bottom",
  points: readonly [number, number][],
): PipFace[] {
  return points.map(([a, b]) => {
    switch (side) {
      case "front":
        return { position: [a, b, FACE], rotation: [Math.PI / 2, 0, 0] };
      case "back":
        return { position: [-a, b, -FACE], rotation: [Math.PI / 2, 0, 0] };
      case "left":
        return { position: [-FACE, b, a], rotation: [0, 0, Math.PI / 2] };
      case "right":
        return { position: [FACE, b, -a], rotation: [0, 0, Math.PI / 2] };
      case "top":
        return { position: [a, FACE, -b], rotation: [0, 0, 0] };
      case "bottom":
        return { position: [a, -FACE, b], rotation: [0, 0, 0] };
    }
  });
}

const PIPS: PipFace[] = [
  ...facePips("front", PIP_LAYOUTS[DIE_FACE_VALUES.front]),
  ...facePips("back", PIP_LAYOUTS[DIE_FACE_VALUES.back]),
  ...facePips("left", PIP_LAYOUTS[DIE_FACE_VALUES.left]),
  ...facePips("right", PIP_LAYOUTS[DIE_FACE_VALUES.right]),
  ...facePips("top", PIP_LAYOUTS[DIE_FACE_VALUES.top]),
  ...facePips("bottom", PIP_LAYOUTS[DIE_FACE_VALUES.bottom]),
];

export function ProbabilityDie({
  activationCount,
  onActivate,
  onHoverChange,
}: DieInteractionProps) {
  const groupRef = useRef<Group>(null);
  const materialRef = useRef<MeshStandardMaterial>(null);
  const reducedMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const idlePhase = 0.73;

  useFrame(({ clock, pointer }, delta) => {
    const group = groupRef.current;
    if (!group || reducedMotion) return;
    const idleSpeed = hovered ? 0.38 : 1;
    group.rotation.y += delta * 0.075 * idleSpeed;
    group.rotation.x += delta * 0.035 * idleSpeed;
    group.position.y = Math.sin(clock.elapsedTime * 0.43 + idlePhase) * 0.08;
    group.rotation.z +=
      (pointer.x * 0.055 - group.rotation.z) * Math.min(delta * 1.5, 1);
  });

  useEffect(() => {
    if (activationCount === 0 || !groupRef.current) return;
    const group = groupRef.current;
    const material = materialRef.current;
    const turnsX = Math.PI * (2 + Math.floor(Math.random() * 3));
    const turnsY = Math.PI * (3 + Math.floor(Math.random() * 4));
    const turnsZ = (Math.PI / 2) * Math.floor(Math.random() * 4);
    const timeline = gsap.timeline();
    timeline.to(group.rotation, {
      x: group.rotation.x + turnsX,
      y: group.rotation.y + turnsY,
      z: turnsZ,
      duration: reducedMotion ? 0.01 : 1.25,
      ease: settleEase,
    });
    if (material) {
      timeline
        .to(
          material,
          {
            emissiveIntensity: 0.48,
            duration: reducedMotion ? 0 : 0.18,
            yoyo: true,
            repeat: 1,
          },
          0.12,
        )
        .to(material, { emissiveIntensity: 0.06, duration: 0.3 }, 0.52);
    }
    return () => {
      timeline.kill();
    };
  }, [activationCount, reducedMotion]);

  const updateHover = (next: boolean) => {
    setHovered(next);
    onHoverChange?.(next);
    if (materialRef.current) {
      gsap.to(materialRef.current, {
        emissiveIntensity: next ? 0.18 : 0.06,
        duration: reducedMotion ? 0 : 0.28,
        overwrite: true,
      });
    }
  };

  return (
    <group
      ref={groupRef}
      rotation={[-0.34, 0.62, 0.14]}
      scale={hovered ? 1.025 : 1}
      onClick={(event) => {
        event.stopPropagation();
        onActivate();
      }}
      onPointerOver={(event) => {
        event.stopPropagation();
        updateHover(true);
      }}
      onPointerOut={() => updateHover(false)}
    >
      <RoundedBox args={[1.55, 1.55, 1.55]} radius={0.12} smoothness={4}>
        <meshStandardMaterial
          ref={materialRef}
          color="#17191b"
          roughness={0.36}
          metalness={0.58}
          emissive="#8c642f"
          emissiveIntensity={0.06}
        />
        <Edges color="#c6a15c" threshold={18} opacity={0.38} transparent />
      </RoundedBox>
      {PIPS.map((pip, index) => (
        <mesh
          key={`${pip.position.join("-")}-${index}`}
          position={pip.position}
          rotation={pip.rotation}
          geometry={PIP_GEOMETRY}
          material={PIP_MATERIAL}
        />
      ))}
    </group>
  );
}
