"use client";

import { useEffect, useState } from "react";
import type { PerformanceQuality } from "@/types";
import { useReducedMotion } from "./useReducedMotion";
import { usePointerDevice } from "./usePointerDevice";

type NavigatorWithMemory = Navigator & { deviceMemory?: number };

export function useDevicePerformance(): PerformanceQuality {
  const reducedMotion = useReducedMotion();
  const pointerDevice = usePointerDevice();
  const [quality, setQuality] = useState<PerformanceQuality>("medium");

  useEffect(() => {
    let frame = 0;
    const evaluate = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        const navigatorWithMemory = navigator as NavigatorWithMemory;
        const cores = navigator.hardwareConcurrency ?? 4;
        const memory = navigatorWithMemory.deviceMemory ?? 4;
        const dpr = window.devicePixelRatio || 1;
        const pixels = window.screen.width * window.screen.height * dpr;

        if (
          reducedMotion ||
          cores <= 4 ||
          memory <= 4 ||
          dpr > 2.75 ||
          pixels > 9_000_000
        ) {
          setQuality("low");
        } else if (
          pointerDevice === "fine" &&
          cores >= 8 &&
          memory >= 8 &&
          dpr <= 2
        ) {
          setQuality("high");
        } else {
          setQuality("medium");
        }
      });
    };
    evaluate();
    window.addEventListener("resize", evaluate, { passive: true });
    window.addEventListener("orientationchange", evaluate, { passive: true });
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", evaluate);
      window.removeEventListener("orientationchange", evaluate);
    };
  }, [pointerDevice, reducedMotion]);

  return quality;
}
