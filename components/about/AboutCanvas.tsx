"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import { useDevicePerformance } from "@/hooks/useDevicePerformance";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { QUALITY_SETTINGS } from "@/lib/constants";
import { HallEnvironment } from "./HallEnvironment";
import { KnightJourney } from "./KnightJourney";

interface AboutCanvasProps {
  activeIndex: number;
  active: boolean;
}

export default function AboutCanvas({
  activeIndex,
  active,
}: AboutCanvasProps) {
  const quality = useDevicePerformance();
  const reducedMotion = useReducedMotion();
  const settings = QUALITY_SETTINGS[quality];

  return (
    <Canvas
      dpr={[quality === "low" ? 0.75 : 1, settings.maxDpr]}
      camera={{ position: [0, 5.5, 10], fov: quality === "low" ? 47 : 43 }}
      gl={{
        antialias: quality !== "low",
        alpha: false,
        powerPreference: quality === "low" ? "low-power" : "high-performance",
      }}
      shadows={quality === "high"}
      frameloop={active && !reducedMotion ? "always" : "demand"}
      aria-hidden="true"
    >
      <Suspense fallback={null}>
        <HallEnvironment
          quality={quality}
          active={active}
          reducedMotion={reducedMotion}
        />
        <KnightJourney
          activeIndex={activeIndex}
          active={active}
          reducedMotion={reducedMotion}
        />
      </Suspense>
    </Canvas>
  );
}
