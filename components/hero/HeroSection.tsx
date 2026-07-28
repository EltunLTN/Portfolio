"use client";

import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Dice5 } from "lucide-react";
import { HeroContent } from "./HeroContent";
import { HeroScrollIndicator } from "./HeroScrollIndicator";
import { SacredGeometry } from "./SacredGeometry";
import { WebGLErrorBoundary } from "./WebGLErrorBoundary";
import { useDevicePerformance } from "@/hooks/useDevicePerformance";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useWebGLSupport } from "@/hooks/useWebGLSupport";
import {
  ANIMATION_TIMING,
  PROBABILITY_PHRASES,
} from "@/lib/constants";

const HeroCanvas = dynamic(() => import("./HeroCanvas"), {
  ssr: false,
  loading: () => null,
});

export function HeroSection({ ready }: { ready: boolean }) {
  const quality = useDevicePerformance();
  const reducedMotion = useReducedMotion();
  const webglAvailable = useWebGLSupport();
  const sectionRef = useRef<HTMLElement>(null);
  const cooldownRef = useRef(false);
  const cooldownTimerRef = useRef<number | null>(null);
  const phraseTimerRef = useRef<number | null>(null);
  const phraseIndexRef = useRef(-1);
  const [activationCount, setActivationCount] = useState(0);
  const [phrase, setPhrase] = useState("");
  const [geometryActive, setGeometryActive] = useState(false);
  const [heroActive, setHeroActive] = useState(true);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(
      ([entry]) => setHeroActive(entry.isIntersecting),
      { rootMargin: "15% 0px 15% 0px", threshold: 0.01 },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    return () => {
      if (phraseTimerRef.current) window.clearTimeout(phraseTimerRef.current);
      if (cooldownTimerRef.current) {
        window.clearTimeout(cooldownTimerRef.current);
      }
    };
  }, []);

  useLayoutEffect(() => {
    if (!sectionRef.current || reducedMotion) return;
    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      gsap
        .timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.35,
          },
        })
        .to(".hero-content", { opacity: 0.22, y: -34, ease: "none" }, 0)
        .to(".hero-visual", { scale: 0.92, opacity: 0.72, ease: "none" }, 0)
        .to(".sacred-geometry", { scale: 1.12, opacity: 0.7, ease: "none" }, 0);
    }, sectionRef);
    return () => context.revert();
  }, [reducedMotion]);

  const activateProbability = useCallback(() => {
    if (cooldownRef.current) return;
    cooldownRef.current = true;
    let nextIndex = Math.floor(Math.random() * PROBABILITY_PHRASES.length);
    if (nextIndex === phraseIndexRef.current) {
      nextIndex = (nextIndex + 1) % PROBABILITY_PHRASES.length;
    }
    phraseIndexRef.current = nextIndex;
    setPhrase(PROBABILITY_PHRASES[nextIndex]);
    setActivationCount((count) => count + 1);
    setGeometryActive(true);

    if (
      "vibrate" in navigator &&
      window.matchMedia("(pointer: coarse)").matches
    ) {
      navigator.vibrate?.(18);
    }

    if (phraseTimerRef.current) window.clearTimeout(phraseTimerRef.current);
    phraseTimerRef.current = window.setTimeout(() => {
      setPhrase("");
      setGeometryActive(false);
    }, ANIMATION_TIMING.phraseVisibility);
    if (cooldownTimerRef.current) {
      window.clearTimeout(cooldownTimerRef.current);
    }
    cooldownTimerRef.current = window.setTimeout(() => {
      cooldownRef.current = false;
    }, ANIMATION_TIMING.probabilityCooldown);
  }, []);

  const staticFallback = (
    <div className="static-die" aria-hidden="true">
      <span />
      <span />
      <span />
      <i />
    </div>
  );

  return (
    <section
      id="home"
      ref={sectionRef}
      className={`hero-section${heroActive ? " is-active" : " is-paused"}`}
      aria-labelledby="hero-title"
    >
      <div className="hero-coordinate hero-coordinate--top" aria-hidden="true">
        <span>ORBIT / 00.001</span>
        <i />
        <span>ORDER — UNCERTAINTY</span>
      </div>

      <HeroContent ready={ready} />

      <div className="hero-visual" data-cursor="die">
        <SacredGeometry activated={geometryActive} />
        {webglAvailable ? (
          <WebGLErrorBoundary fallback={staticFallback}>
            <HeroCanvas
              quality={quality}
              activationCount={activationCount}
              onActivate={activateProbability}
              active={heroActive}
            />
          </WebGLErrorBoundary>
        ) : (
          staticFallback
        )}
        <div className="die-orbit-label" aria-hidden="true">
          <span>OBJECT / P-01</span>
          <span>ROLL POSSIBILITY</span>
        </div>
      </div>

      <div
        className={`probability-message${phrase ? " is-visible" : ""}`}
        role="status"
        aria-live="polite"
        aria-atomic="true"
      >
        <span>PROBABILITY EVENT</span>
        <p>{phrase}</p>
      </div>

      <p id="die-interaction-description" className="sr-only">
        Activate the probability die to reveal one statement about logic,
        uncertainty, order, or creation.
      </p>
      <button
        type="button"
        className="die-access-button"
        onClick={activateProbability}
        aria-label="Roll the probability die to reveal a philosophical statement"
        aria-describedby="die-interaction-description"
        data-cursor="interactive"
      >
        <Dice5 size={15} strokeWidth={1.4} aria-hidden="true" />
        <span>ACTIVATE POSSIBILITY</span>
      </button>

      <div className="hero-coordinate hero-coordinate--bottom" aria-hidden="true">
        <span>INTELLIGENCE / CREATION</span>
        <i />
        <span>SCENE QUALITY: {quality.toUpperCase()}</span>
      </div>
      <HeroScrollIndicator ready={ready} />
    </section>
  );
}
