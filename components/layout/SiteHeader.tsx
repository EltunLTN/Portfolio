"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { NAVIGATION_ITEMS, FEATURE_FLAGS } from "@/lib/constants";
import { SoundToggle } from "@/components/ui/SoundToggle";
import { MobileMenu } from "./MobileMenu";
import { CubeNavigation } from "./CubeNavigation";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const menuTriggerRef = useRef<HTMLButtonElement>(null);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const sections = NAVIGATION_ITEMS.map((item) =>
      document.getElementById(item.href.slice(1)),
    ).filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: [0.05, 0.25, 0.5] },
    );
    sections.forEach((section) => observer.observe(section));

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
        <a
          className="site-brand"
          href="#home"
          aria-label="PROBABIL — home"
          data-cursor="interactive"
        >
          <span className="brand-mark" aria-hidden="true">
            <i />
            <i />
          </span>
          <span>PROBABIL</span>
          <small>AI / SYSTEMS</small>
        </a>

        {FEATURE_FLAGS.cubeNavigation ? (
          <CubeNavigation
            activeSection={activeSection}
            onNavigate={(sectionId) => {
              document.getElementById(sectionId)?.scrollIntoView();
            }}
          />
        ) : (
          <nav className="desktop-navigation" aria-label="Primary navigation">
            {NAVIGATION_ITEMS.map((item, index) => (
              <a
                key={item.href}
                href={item.href}
                className={
                  activeSection === item.href.slice(1) ? "is-active" : ""
                }
                aria-current={
                  activeSection === item.href.slice(1) ? "page" : undefined
                }
                data-cursor="interactive"
              >
                <span>0{index + 1}</span>
                {item.label}
              </a>
            ))}
          </nav>
        )}

        <div className="header-actions">
          <SoundToggle />
          <button
            ref={menuTriggerRef}
            type="button"
            className="menu-trigger"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label="Open navigation"
            onClick={() => setMenuOpen(true)}
            data-cursor="interactive"
          >
            <span />
            <span />
            <span className="menu-trigger__label">INDEX</span>
          </button>
        </div>
      </header>

      <div id="mobile-navigation">
        <MobileMenu
          open={menuOpen}
          activeSection={activeSection}
          onClose={closeMenu}
          triggerRef={menuTriggerRef}
        />
      </div>
    </>
  );
}

