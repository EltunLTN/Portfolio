"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import type { PointerEvent, ReactNode } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

interface MagneticButtonProps {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  onClick?: () => void;
}

export function MagneticButton({
  href,
  children,
  variant = "primary",
  onClick,
}: MagneticButtonProps) {
  const reducedMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 24 });
  const springY = useSpring(y, { stiffness: 260, damping: 24 });

  const handleMove = (event: PointerEvent<HTMLAnchorElement>) => {
    if (reducedMotion || event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - bounds.left - bounds.width / 2) * 0.08);
    y.set((event.clientY - bounds.top - bounds.height / 2) * 0.08);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.a
      href={href}
      className={cn("magnetic-button", `magnetic-button--${variant}`)}
      onPointerMove={handleMove}
      onPointerLeave={reset}
      onClick={onClick}
      style={reducedMotion ? undefined : { x: springX, y: springY }}
      data-cursor="interactive"
    >
      <span>{children}</span>
      <ArrowDownRight size={15} strokeWidth={1.5} aria-hidden="true" />
    </motion.a>
  );
}

