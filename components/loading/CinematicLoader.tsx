"use client";

import gsap from "gsap";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { ANIMATION_TIMING } from "@/lib/constants";

interface CinematicLoaderProps {
  onComplete: () => void;
}

const SESSION_KEY = "probabil-intro-seen";

export function CinematicLoader({ onComplete }: CinematicLoaderProps) {
  const reducedMotion = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const [resolvedProgress, setResolvedProgress] = useState(12);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    let cancelled = false;
    let completed = false;
    let safetyTimeout = 0;
    let transition: gsap.core.Timeline | null = null;
    const alreadySeen = sessionStorage.getItem(SESSION_KEY) === "true";

    const revealHero = () => {
      if (cancelled || completed) return;
      completed = true;
      window.clearTimeout(safetyTimeout);
      setResolvedProgress(100);
      sessionStorage.setItem(SESSION_KEY, "true");

      if (reducedMotion || alreadySeen) {
        gsap.to(root, {
          opacity: 0,
          duration: reducedMotion ? 0.08 : 0.22,
          onComplete: () => {
            if (cancelled) return;
            setVisible(false);
            onComplete();
          },
        });
        return;
      }

      const orbit = root.querySelector(".loader-symbol__orbit");
      const symbol = root.querySelector(".loader-symbol");
      const aura = root.querySelector(".loader-aura");
      const interfaceElements = root.querySelectorAll(
        ".loader-percentage, .loader-copy, .loader-progress",
      );

      transition = gsap
        .timeline({
          defaults: { ease: "power3.inOut" },
          onComplete: () => {
            if (cancelled) return;
            setVisible(false);
            onComplete();
          },
        })
        .to({}, { duration: 0.08 })
        .set(orbit, { animationPlayState: "paused" })
        .to(orbit, { rotation: "+=35deg", duration: 0.28, ease: "power2.out" })
        .to(interfaceElements, { opacity: 0, duration: 0.18 }, "-=0.12")
        .to(symbol, { scale: 0.025, opacity: 0, duration: 0.42 }, "-=0.05")
        .to(
          aura,
          { scale: 72, opacity: 0, duration: 0.58, ease: "power2.in" },
          "-=0.32",
        )
        .to(root, { opacity: 0, duration: 0.34 }, "-=0.2");
    };

    if (alreadySeen || reducedMotion) {
      const completionFrame = window.requestAnimationFrame(revealHero);
      return () => {
        cancelled = true;
        window.cancelAnimationFrame(completionFrame);
        gsap.killTweensOf(root);
      };
    }

    const progressFrame = window.requestAnimationFrame(() => {
      setResolvedProgress(document.readyState === "complete" ? 76 : 34);
    });

    const finishFromAssets = async () => {
      await (document.fonts?.ready ?? Promise.resolve());
      revealHero();
    };

    if (document.readyState === "complete") {
      void finishFromAssets();
    } else {
      window.addEventListener("load", finishFromAssets, { once: true });
    }

    safetyTimeout = window.setTimeout(
      revealHero,
      ANIMATION_TIMING.loaderSafetyTimeout,
    );

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(progressFrame);
      window.clearTimeout(safetyTimeout);
      window.removeEventListener("load", finishFromAssets);
      transition?.kill();
    };
  }, [onComplete, reducedMotion]);

  if (!visible) return null;

  return (
    <div
      ref={rootRef}
      className="cinematic-loader"
      role="status"
      aria-live="polite"
      aria-label={`Loading portfolio, ${resolvedProgress} percent`}
    >
      <div className="loader-aura" aria-hidden="true" />
      <div className="loader-symbol" aria-hidden="true">
        <span className="loader-symbol__orbit" />
        <span className="loader-symbol__axis" />
        <span className="loader-symbol__point" />
      </div>
      <div className="loader-percentage">{resolvedProgress}</div>
      <div className="loader-copy">
        <span>INITIALISING PROBABILITY ENGINE</span>
        <small>ORDER EMERGES FROM UNCERTAINTY</small>
      </div>
      <div className="loader-progress" aria-hidden="true">
        <span style={{ transform: `scaleX(${resolvedProgress / 100})` }} />
      </div>
    </div>
  );
}
