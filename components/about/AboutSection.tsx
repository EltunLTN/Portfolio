"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef } from "react";
import { useAboutProgress } from "@/hooks/useAboutProgress";
import { useSectionActivation } from "@/hooks/useSectionActivation";
import { useWebGLSupport } from "@/hooks/useWebGLSupport";
import { useAudio } from "@/components/audio/AudioProvider";
import { WebGLErrorBoundary } from "@/components/hero/WebGLErrorBoundary";
import { AboutContent } from "./AboutContent";
import { AboutFallback } from "./AboutFallback";
import { AboutTransition } from "./AboutTransition";

const AboutCanvas = dynamic(() => import("./AboutCanvas"), {
  ssr: false,
  loading: () => <AboutFallback />,
});

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { activeIndex, phase, navigateToStage, reducedMotion } =
    useAboutProgress(sectionRef);
  const { shouldMount, renderState } = useSectionActivation(sectionRef);
  const webglAvailable = useWebGLSupport();
  const { playCue } = useAudio();

  useEffect(() => {
    if (phase === "journey") playCue("knight");
  }, [activeIndex, phase, playCue]);

  const fallback = <AboutFallback />;
  const canvasActive =
    renderState === "active" || renderState === "preparing";

  return (
    <section
      id="about"
      ref={sectionRef}
      className={`about-section about-section--${phase}`}
      aria-labelledby="about-title"
      data-render-state={renderState}
    >
      <p className="sr-only">
        A symbolic chess knight moves through five positions representing
        curiosity, logic, intelligence, creation and direction.
      </p>
      <AboutTransition />
      <div className="about-stage">
        <div
          className="about-visual"
          data-cursor="follow"
          aria-hidden="true"
        >
          {shouldMount && webglAvailable ? (
            <WebGLErrorBoundary fallback={fallback}>
              <AboutCanvas
                activeIndex={activeIndex}
                active={canvasActive}
              />
            </WebGLErrorBoundary>
          ) : (
            fallback
          )}
          <div className="about-visual__veil" />
          <div className="about-doorway" />
        </div>
        <AboutContent
          activeIndex={activeIndex}
          phase={phase}
          reducedMotion={reducedMotion}
          onNavigate={navigateToStage}
        />
        <div className="about-coordinate" aria-hidden="true">
          <span>HALL / 01.005</span>
          <i />
          <span>CHOICE — STRUCTURE</span>
        </div>
      </div>
    </section>
  );
}
