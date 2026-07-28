"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useEffect, useRef } from "react";
import { NAVIGATION_ITEMS } from "@/lib/constants";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface MobileMenuProps {
  open: boolean;
  activeSection: string;
  onClose: () => void;
  triggerRef: React.RefObject<HTMLButtonElement | null>;
}

export function MobileMenu({
  open,
  activeSection,
  onClose,
  triggerRef,
}: MobileMenuProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    firstLinkRef.current?.focus();

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        triggerRef.current?.focus();
        return;
      }

      if (event.key !== "Tab" || !panelRef.current) return;
      const focusable = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled])',
        ),
      );
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };

    document.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKey);
    };
  }, [onClose, open, triggerRef]);

  const duration = reducedMotion ? 0 : 0.45;

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          ref={panelRef}
          className="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
          animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
          exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="mobile-menu__top">
            <span className="brand-mark" aria-hidden="true">
              <i />
              <i />
            </span>
            <span className="mobile-menu__brand">PROBABIL</span>
            <button
              type="button"
              className="mobile-menu__close"
              onClick={onClose}
              aria-label="Close navigation"
              data-cursor="interactive"
            >
              <X size={20} strokeWidth={1.4} aria-hidden="true" />
            </button>
          </div>

          <nav className="mobile-menu__nav" aria-label="Mobile navigation">
            {NAVIGATION_ITEMS.map((item, index) => (
              <motion.a
                key={item.href}
                ref={index === 0 ? firstLinkRef : undefined}
                href={item.href}
                className={activeSection === item.href.slice(1) ? "is-active" : ""}
                onClick={onClose}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: reducedMotion ? 0 : 0.45,
                  delay: reducedMotion ? 0 : 0.12 + index * 0.045,
                }}
              >
                <span>0{index + 1}</span>
                {item.label}
              </motion.a>
            ))}
          </nav>

          <div className="mobile-menu__footer">
            <span>41.7151° N</span>
            <span>44.8271° E</span>
            <span>AZ / 2026</span>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

