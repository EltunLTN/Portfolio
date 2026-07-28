"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Suspense } from "react";
import type { PerformanceQuality } from "@/types";
import { CosmicEnvironment } from "./CosmicEnvironment";
import { ProbabilityDie } from "./ProbabilityDie";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { usePointerDevice } from "@/hooks/usePointerDevice";
import { QUALITY_SETTINGS } from "@/lib/constants";

interface HeroCanvasProps {
  quality: PerformanceQuality;
  activationCount: number;
  onActivate: () => void;
  active: boolean;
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
  active,
}: HeroCanvasProps) {
  const reducedMotion = useReducedMotion();
  const pointerDevice = usePointerDevice();
  const settings = QUALITY_SETTINGS[quality];
  const dpr: [number, number] = [
    quality === "low" ? 0.8 : 1,
    settings.maxDpr,
  ];

  return (
    <Canvas
      dpr={dpr}
      camera={{ position: [0, 0, 5], fov: quality === "low" ? 43 : 38 }}
      gl={{
        antialias: quality !== "low",
        alpha: false,
        powerPreference: quality === "low" ? "low-power" : "high-performance",
      }}
      frameloop={reducedMotion || !active ? "demand" : "always"}
      aria-hidden="true"
    >
      <Suspense fallback={null}>
        <CameraDrift
          enabled={
            !reducedMotion &&
            settings.pointerParallax &&
            pointerDevice === "fine"
          }
        >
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
