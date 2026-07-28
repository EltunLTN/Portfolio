"use client";

import { useEffect, useState } from "react";
import type { PerformanceQuality } from "@/types";
import { useReducedMotion } from "./useReducedMotion";

type NavigatorWithMemory = Navigator & { deviceMemory?: number };

export function useDevicePerformance(): PerformanceQuality {
  const reducedMotion = useReducedMotion();
  const [quality, setQuality] = useState<PerformanceQuality>("medium");

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const navigatorWithMemory = navigator as NavigatorWithMemory;
      const cores = navigator.hardwareConcurrency ?? 4;
      const memory = navigatorWithMemory.deviceMemory ?? 4;
      const dpr = window.devicePixelRatio || 1;

      if (reducedMotion || cores <= 4 || memory <= 4 || dpr > 2.5) {
        setQuality("low");
      } else if (cores >= 8 && memory >= 8 && dpr <= 2) {
        setQuality("high");
      } else {
        setQuality("medium");
      }
    });
    return () => window.cancelAnimationFrame(frame);
  }, [reducedMotion]);

  return quality;
}
