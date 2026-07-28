"use client";

import { useEffect, useRef } from "react";
import { usePointerDevice } from "@/hooks/usePointerDevice";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface SacredGeometryProps {
  activated: boolean;
}

export function SacredGeometry({ activated }: SacredGeometryProps) {
  const motionRef = useRef<HTMLDivElement>(null);
  const pointerDevice = usePointerDevice();
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (pointerDevice !== "fine" || reducedMotion) return;
    let frame = 0;
    const move = (event: PointerEvent) => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        const x = (event.clientX / window.innerWidth - 0.5) * 8;
        const y = (event.clientY / window.innerHeight - 0.5) * 6;
        motionRef.current?.style.setProperty("--geometry-x", `${x}px`);
        motionRef.current?.style.setProperty("--geometry-y", `${y}px`);
      });
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
    };
  }, [pointerDevice, reducedMotion]);

  return (
    <div
      className={`sacred-geometry${activated ? " is-activated" : ""}`}
      aria-hidden="true"
    >
      <div ref={motionRef} className="sacred-geometry__motion">
        <div className="geometry-ring geometry-ring--outer" />
        <div className="geometry-ring geometry-ring--middle" />
        <div className="geometry-ring geometry-ring--inner" />
        <div className="geometry-axis geometry-axis--horizontal" />
        <div className="geometry-axis geometry-axis--vertical" />
        <div className="geometry-diamond" />
        <span className="geometry-node geometry-node--one" />
        <span className="geometry-node geometry-node--two" />
        <span className="geometry-node geometry-node--three" />
        <span className="geometry-node geometry-node--four" />
      </div>
    </div>
  );
}

