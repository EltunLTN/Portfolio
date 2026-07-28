"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLayoutEffect, useRef, useState } from "react";
import { useReducedMotion } from "./useReducedMotion";

export type ProjectsPhase = "intro" | "assembly" | "board" | "skills";

type ProgressState = {
  phase: ProjectsPhase;
  assemblyStep: number;
};

function stateForProgress(progress: number): ProgressState {
  if (progress >= 0.84) return { phase: "skills", assemblyStep: 5 };
  if (progress >= 0.38) return { phase: "board", assemblyStep: 5 };
  if (progress >= 0.12) {
    return {
      phase: "assembly",
      assemblyStep: Math.min(5, Math.floor(((progress - 0.12) / 0.26) * 6)),
    };
  }
  return { phase: "intro", assemblyStep: 0 };
}

export function useProjectsProgress(
  sectionRef: React.RefObject<HTMLElement | null>,
) {
  const reducedMotion = useReducedMotion();
  const stateRef = useRef<ProgressState>({ phase: "intro", assemblyStep: 0 });
  const [state, setState] = useState<ProgressState>({
    phase: "intro",
    assemblyStep: 0,
  });

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const flowLayout = window.matchMedia("(max-width: 900px)").matches;
    if (reducedMotion || flowLayout) {
      const complete: ProgressState = { phase: "board", assemblyStep: 5 };
      stateRef.current = complete;
      section.style.setProperty("--projects-progress", "0.55");
      const mobileFrame = window.requestAnimationFrame(() =>
        setState(complete),
      );
      return () => {
        window.cancelAnimationFrame(mobileFrame);
        section.style.removeProperty("--projects-progress");
      };
    }

    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.22,
        invalidateOnRefresh: true,
        onUpdate: ({ progress }) => {
          section.style.setProperty(
            "--projects-progress",
            progress.toFixed(4),
          );
          const next = stateForProgress(progress);
          if (
            next.phase !== stateRef.current.phase ||
            next.assemblyStep !== stateRef.current.assemblyStep
          ) {
            stateRef.current = next;
            setState(next);
          }
        },
      });
    }, section);
    const refreshFrame = window.requestAnimationFrame(() =>
      ScrollTrigger.refresh(),
    );
    return () => {
      window.cancelAnimationFrame(refreshFrame);
      context.revert();
      section.style.removeProperty("--projects-progress");
    };
  }, [reducedMotion, sectionRef]);

  return { ...state, reducedMotion };
}
