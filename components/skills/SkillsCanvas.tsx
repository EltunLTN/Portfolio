"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import type {
  Skill,
  SkillDomainId,
} from "@/data/skills";
import { useDevicePerformance } from "@/hooks/useDevicePerformance";
import { QUALITY_SETTINGS } from "@/lib/constants";
import { SkillsCube } from "./SkillsCube";

export interface SkillsCanvasProps {
  rotation: [number, number, number];
  activeDomainId: SkillDomainId | null;
  selectedSkill: Skill | null;
  matchingSkillIds: Set<string>;
  active: boolean;
  reducedMotion: boolean;
  interactive: boolean;
  onHover: (skill: Skill | null) => void;
  onSelect: (skill: Skill) => void;
}

function SkillsScene(props: SkillsCanvasProps) {
  return (
    <>
      <color attach="background" args={["#07090d"]} />
      <fog attach="fog" args={["#07090d", 8, 18]} />
      <hemisphereLight args={["#39485f", "#07080b", 0.72]} />
      <directionalLight
        position={[-4, 6, 5]}
        color="#d6c8aa"
        intensity={2.1}
      />
      <directionalLight
        position={[5, -2, -3]}
        color="#6b7890"
        intensity={0.72}
      />
      <pointLight
        position={[0, 0, 1.2]}
        color="#bd9652"
        intensity={props.selectedSkill ? 7 : 3.4}
        distance={8}
      />
      <SkillsCube {...props} />
    </>
  );
}

export default function SkillsCanvas(props: SkillsCanvasProps) {
  const quality = useDevicePerformance();
  const settings = QUALITY_SETTINGS[quality];
  return (
    <Canvas
      dpr={[quality === "low" ? 0.68 : 0.9, settings.maxDpr]}
      camera={{
        position: [0, 0.25, quality === "low" ? 8.8 : 8],
        fov: quality === "low" ? 45 : 41,
      }}
      gl={{
        antialias: quality !== "low",
        alpha: false,
        powerPreference:
          quality === "low" ? "low-power" : "high-performance",
      }}
      frameloop={props.active && !props.reducedMotion ? "always" : "demand"}
      aria-hidden="true"
    >
      <Suspense fallback={null}>
        <SkillsScene {...props} />
      </Suspense>
    </Canvas>
  );
}
