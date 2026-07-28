"use client";

import { useEffect, useState } from "react";

export type PointerDevice = "fine" | "coarse" | "none";

export function usePointerDevice(): PointerDevice {
  const [pointerDevice, setPointerDevice] = useState<PointerDevice>("none");

  useEffect(() => {
    const fineQuery = window.matchMedia("(pointer: fine)");
    const coarseQuery = window.matchMedia("(pointer: coarse)");
    let frame = 0;
    const update = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        setPointerDevice(
          fineQuery.matches ? "fine" : coarseQuery.matches ? "coarse" : "none",
        );
      });
    };

    update();
    fineQuery.addEventListener("change", update);
    coarseQuery.addEventListener("change", update);
    return () => {
      window.cancelAnimationFrame(frame);
      fineQuery.removeEventListener("change", update);
      coarseQuery.removeEventListener("change", update);
    };
  }, []);

  return pointerDevice;
}
