"use client";

import gsap from "gsap";
import { useLayoutEffect, useRef } from "react";
import { HERO_CONTENT } from "@/lib/constants";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { scrollToSection } from "@/lib/utils";
import { cinematicEase } from "@/lib/animation";

export function HeroContent({ ready }: { ready: boolean }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useLayoutEffect(() => {
    if (!ready || !rootRef.current) return;
    const context = gsap.context(() => {
      const timeline = gsap.timeline({ defaults: { ease: cinematicEase } });
      if (reducedMotion) {
        timeline.fromTo(
          ".hero-reveal",
          { opacity: 0 },
          { opacity: 1, duration: 0.28, stagger: 0.02 },
        );
        return;
      }
      timeline
        .from(".hero-kicker", { opacity: 0, y: 8, duration: 0.42 })
        .from(
          ".hero-name__letter",
          { opacity: 0, yPercent: 55, rotateX: -25, duration: 0.48, stagger: 0.018 },
          "-=0.15",
        )
        .from(
          ".hero-alias",
          { opacity: 0, y: 18, letterSpacing: "0.16em", duration: 0.7 },
          "-=0.3",
        )
        .from(
          ".hero-statement__line",
          { opacity: 0, y: 18, duration: 0.48, stagger: 0.06 },
          "-=0.35",
        )
        .from(
          ".hero-supporting",
          { opacity: 0, y: 14, duration: 0.42 },
          "-=0.2",
        )
        .from(
          ".hero-actions-row",
          { opacity: 0, y: 12, duration: 0.4 },
          "-=0.12",
        )
        .from(
          ".hero-quote, .hero-metadata",
          { opacity: 0, duration: 0.45, stagger: 0.08 },
          "-=0.08",
        );
    }, rootRef);
    return () => context.revert();
  }, [ready, reducedMotion]);

  return (
    <div ref={rootRef} className="hero-content">
      <p className="hero-kicker hero-reveal">{HERO_CONTENT.label}</p>
      <h1
        id="hero-title"
        className="hero-name hero-reveal"
        aria-label={HERO_CONTENT.name}
      >
        {Array.from(HERO_CONTENT.name).map((letter, index) => (
          <span
            className="hero-name__letter"
            aria-hidden="true"
            key={`${letter}-${index}`}
          >
            {letter === " " ? "\u00A0" : letter}
          </span>
        ))}
      </h1>
      <div className="hero-alias hero-reveal">{HERO_CONTENT.alias}</div>
      <p className="hero-statement hero-reveal">
        {HERO_CONTENT.statement.map((line) => (
          <span className="hero-statement__line" key={line}>
            {line}
          </span>
        ))}
      </p>
      <p className="hero-supporting hero-reveal">{HERO_CONTENT.supporting}</p>

      <div className="hero-actions-row hero-reveal">
        <MagneticButton
          href="#about"
          onClick={() => scrollToSection("#about", reducedMotion)}
        >
          {HERO_CONTENT.primaryAction}
        </MagneticButton>
        <MagneticButton
          href="#projects"
          variant="secondary"
          onClick={() => scrollToSection("#projects", reducedMotion)}
        >
          {HERO_CONTENT.secondaryAction}
        </MagneticButton>
      </div>

      <figure className="hero-quote hero-reveal">
        <blockquote>{HERO_CONTENT.quote}</blockquote>
        <figcaption>
          <span>— ALBERT EINSTEIN</span>
          <p>{HERO_CONTENT.response}</p>
        </figcaption>
      </figure>

      <div className="hero-metadata hero-reveal" aria-label="System metadata">
        <span>SYS. PROBABIL / 001</span>
        <span>AZ · 41.7151° N</span>
        <span>STATE: EXPLORING</span>
      </div>
    </div>
  );
}
