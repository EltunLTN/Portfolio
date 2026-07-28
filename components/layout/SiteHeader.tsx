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
    const sections = NAVIGATION_ITEMS.map((item) =>
      document.getElementById(item.href.slice(1)),
    ).filter(Boolean) as HTMLElement[];
    let frame = 0;
    const update = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        setScrolled(window.scrollY > 24);
        const marker = window.innerHeight * 0.35;
        const current = sections.find((section) => {
          const bounds = section.getBoundingClientRect();
          return bounds.top <= marker && bounds.bottom > marker;
        });
        if (current) setActiveSection(current.id);
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    window.addEventListener("hashchange", update);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("hashchange", update);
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
