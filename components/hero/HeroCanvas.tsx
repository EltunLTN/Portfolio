"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Suspense } from "react";
import type { PerformanceQuality } from "@/types";
import { CosmicEnvironment } from "./CosmicEnvironment";
import { ProbabilityDie } from "./ProbabilityDie";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface HeroCanvasProps {
  quality: PerformanceQuality;
  activationCount: number;
  onActivate: () => void;
}

function CameraDrift({
  enabled,
  children,
}: {
  enabled: boolean;
  children: React.ReactNode;
}) {
  useFrame(({ camera, pointer }, delta) => {
    if (!enabled) return;
    const blend = Math.min(delta * 1.4, 1);
    camera.position.set(
      camera.position.x + (pointer.x * 0.11 - camera.position.x) * blend,
      camera.position.y + (pointer.y * 0.07 - camera.position.y) * blend,
      camera.position.z,
    );
    camera.lookAt(0, 0, 0);
  });
  return children;
}

export default function HeroCanvas({
  quality,
  activationCount,
  onActivate,
}: HeroCanvasProps) {
  const reducedMotion = useReducedMotion();
  const dpr: [number, number] =
    quality === "high" ? [1, 1.8] : quality === "medium" ? [1, 1.45] : [0.8, 1.1];

  return (
    <Canvas
      dpr={dpr}
      camera={{ position: [0, 0, 5], fov: 38 }}
      gl={{
        antialias: quality !== "low",
        alpha: false,
        powerPreference: quality === "low" ? "low-power" : "high-performance",
      }}
      frameloop={reducedMotion ? "demand" : "always"}
      aria-hidden="true"
    >
      <Suspense fallback={null}>
        <CameraDrift enabled={!reducedMotion && quality !== "low"}>
          <CosmicEnvironment quality={quality} />
          <ProbabilityDie
            activationCount={activationCount}
            onActivate={onActivate}
          />
        </CameraDrift>
      </Suspense>
    </Canvas>
  );
}
