"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useCallback, useLayoutEffect, useRef, useState } from "react";
import {
  ABOUT_PHASE_RANGES,
  JOURNEY_STAGES,
  type AboutPhase,
} from "@/data/about";
import { useReducedMotion } from "./useReducedMotion";

type AboutProgressState = {
  activeIndex: number;
  phase: AboutPhase;
};

function resolveState(progress: number): AboutProgressState {
  if (progress >= ABOUT_PHASE_RANGES.outro[0]) {
    return { activeIndex: JOURNEY_STAGES.length - 1, phase: "outro" };
  }
  if (progress >= ABOUT_PHASE_RANGES.principles[0]) {
    return { activeIndex: JOURNEY_STAGES.length - 1, phase: "principles" };
  }
  if (
    progress >= ABOUT_PHASE_RANGES.chaos[0] &&
    progress < ABOUT_PHASE_RANGES.chaos[1]
  ) {
    return { activeIndex: 1, phase: "chaos" };
  }

  const index = JOURNEY_STAGES.findIndex(
    ({ progressRange }) =>
      progress >= progressRange[0] && progress < progressRange[1],
  );
  return {
    activeIndex:
      index >= 0
        ? index
        : progress < JOURNEY_STAGES[0].progressRange[0]
          ? 0
          : JOURNEY_STAGES.length - 1,
    phase:
      progress < ABOUT_PHASE_RANGES.journey[0] ? "intro" : "journey",
  };
}

export function useAboutProgress(sectionRef: React.RefObject<HTMLElement | null>) {
  const reducedMotion = useReducedMotion();
  const stateRef = useRef<AboutProgressState>({
    activeIndex: 0,
    phase: "intro",
  });
  const [state, setState] = useState<AboutProgressState>({
    activeIndex: 0,
    phase: "intro",
  });

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion) return;

    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    const createTrigger = () =>
      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.25,
        invalidateOnRefresh: true,
        onUpdate: ({ progress }) => {
          section.style.setProperty("--about-progress", progress.toFixed(4));
          const next = resolveState(progress);
          const current = stateRef.current;
          if (
            next.activeIndex !== current.activeIndex ||
            next.phase !== current.phase
          ) {
            stateRef.current = next;
            setState(next);
          }
        },
      });

    media.add("(min-width: 901px)", createTrigger);
    const refreshFrame = window.requestAnimationFrame(() =>
      ScrollTrigger.refresh(),
    );

    return () => {
      window.cancelAnimationFrame(refreshFrame);
      media.revert();
      section.style.removeProperty("--about-progress");
    };
  }, [reducedMotion, sectionRef]);

  const navigateToStage = useCallback(
    (index: number) => {
      const section = sectionRef.current;
      const stage = JOURNEY_STAGES[index];
      if (!section || !stage) return;
      if (window.matchMedia("(max-width: 900px)").matches) {
        section
          .querySelector<HTMLElement>(`[data-stage="${stage.id}"]`)
          ?.scrollIntoView({
            behavior: reducedMotion ? "auto" : "smooth",
            block: "center",
          });
        return;
      }
      const midpoint = (stage.progressRange[0] + stage.progressRange[1]) / 2;
      const top = section.offsetTop;
      const distance = Math.max(section.offsetHeight - window.innerHeight, 0);
      window.scrollTo({
        top: top + distance * midpoint,
        behavior: reducedMotion ? "auto" : "smooth",
      });
    },
    [reducedMotion, sectionRef],
  );

  return {
    ...state,
    navigateToStage,
    reducedMotion,
  };
}
