"use client";

import { useCallback, useEffect, useState } from "react";
import { CinematicLoader } from "@/components/loading/CinematicLoader";
import { HeroSection } from "@/components/hero/HeroSection";
import { SiteHeader } from "./SiteHeader";
import { SmoothScrollProvider } from "./SmoothScrollProvider";
import { PageTransition } from "./PageTransition";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { PLACEHOLDER_SECTIONS } from "@/lib/constants";
import { AudioProvider } from "@/components/audio/AudioProvider";
import { AboutSection } from "@/components/about/AboutSection";
import { ProjectsSection } from "@/components/projects/ProjectsSection";
import { SkillsSection } from "@/components/skills/SkillsSection";

export function SiteExperience() {
  const [ready, setReady] = useState(false);
  const markReady = useCallback(() => setReady(true), []);

  useEffect(() => {
    if (!ready || !window.location.hash) return;
    const frame = window.requestAnimationFrame(() => {
      const targetId = decodeURIComponent(window.location.hash.slice(1));
      document.getElementById(targetId)?.scrollIntoView({
        behavior: "auto",
        block: "start",
      });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [ready]);

  return (
    <AudioProvider>
      <SmoothScrollProvider>
        <CinematicLoader onComplete={markReady} />
        <CustomCursor />
        <SiteHeader />
        <PageTransition>
          <main>
            <HeroSection ready={ready} />
            <AboutSection />
            <ProjectsSection />
            <SkillsSection />
            <div className="future-sections">
              {PLACEHOLDER_SECTIONS.filter(
                (section) =>
                  section.id !== "about" &&
                  section.id !== "projects" &&
                  section.id !== "skills",
              ).map((section) => (
                <section
                  id={section.id}
                  className="placeholder-section"
                  key={section.id}
                  aria-labelledby={`${section.id}-title`}
                >
                  <div
                    className="placeholder-section__line"
                    aria-hidden="true"
                  />
                  <SectionLabel index={section.index}>
                    {section.title}
                  </SectionLabel>
                  <div className="placeholder-section__content">
                    <h2 id={`${section.id}-title`}>{section.title}</h2>
                    <p>COMING IN THE NEXT PHASE</p>
                  </div>
                  <span
                    className="placeholder-section__coordinate"
                    aria-hidden="true"
                  >
                    {section.index} / PROBABIL ARCHIVE
                  </span>
                </section>
              ))}
            </div>
          </main>
        </PageTransition>
      </SmoothScrollProvider>
    </AudioProvider>
  );
}
