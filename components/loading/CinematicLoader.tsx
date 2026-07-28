"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface CinematicLoaderProps {
  onComplete: () => void;
}

const SESSION_KEY = "probabil-intro-seen";

export function CinematicLoader({ onComplete }: CinematicLoaderProps) {
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);
  const [departing, setDeparting] = useState(false);
  const [resolvedProgress, setResolvedProgress] = useState(12);

  useEffect(() => {
    const alreadySeen = sessionStorage.getItem(SESSION_KEY) === "true";
    if (alreadySeen || reducedMotion) {
      const completionFrame = window.requestAnimationFrame(() => {
        setVisible(false);
        onComplete();
      });
      return () => window.cancelAnimationFrame(completionFrame);
    }

    let cancelled = false;
    const progressFrame = window.requestAnimationFrame(() => {
      setResolvedProgress(document.readyState === "complete" ? 76 : 34);
    });

    const finishLoading = async () => {
      await document.fonts?.ready;
      if (cancelled) return;
      setResolvedProgress(100);
      window.requestAnimationFrame(() => {
        if (cancelled) return;
        setDeparting(true);
        sessionStorage.setItem(SESSION_KEY, "true");
      });
      window.setTimeout(() => {
        if (cancelled) return;
        setVisible(false);
        onComplete();
      }, 680);
    };

    if (document.readyState === "complete") {
      void finishLoading();
    } else {
      window.addEventListener("load", finishLoading, { once: true });
    }

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(progressFrame);
      window.removeEventListener("load", finishLoading);
    };
  }, [onComplete, reducedMotion]);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          className={`cinematic-loader${departing ? " is-departing" : ""}`}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.45 }}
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
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
