"use client";

import { useEffect } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    document.documentElement.style.scrollBehavior = reducedMotion
      ? "auto"
      : "smooth";
    return () => {
      document.documentElement.style.scrollBehavior = "";
    };
  }, [reducedMotion]);

  return children;
}

