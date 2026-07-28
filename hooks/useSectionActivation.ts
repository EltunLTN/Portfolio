"use client";

import { useEffect, useRef, useState } from "react";

export type SectionRenderState =
  | "inactive"
  | "preparing"
  | "active"
  | "leaving"
  | "paused";

export function useSectionActivation(
  sectionRef: React.RefObject<HTMLElement | null>,
) {
  const [shouldMount, setShouldMount] = useState(false);
  const [renderState, setRenderState] =
    useState<SectionRenderState>("inactive");
  const wasActive = useRef(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prepareObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldMount(true);
          setRenderState((current) =>
            current === "inactive" ? "preparing" : current,
          );
        }
      },
      { rootMargin: "100% 0px 100% 0px", threshold: 0 },
    );
    const activeObserver = new IntersectionObserver(
      (entries) => {
        const visible = Boolean(entries[0]?.isIntersecting);
        if (visible) {
          wasActive.current = true;
          setRenderState("active");
        } else if (wasActive.current) {
          setRenderState((current) =>
            current === "active" ? "leaving" : "paused",
          );
        }
      },
      { rootMargin: "20% 0px 20% 0px", threshold: 0.01 },
    );

    prepareObserver.observe(section);
    activeObserver.observe(section);
    return () => {
      prepareObserver.disconnect();
      activeObserver.disconnect();
    };
  }, [sectionRef]);

  useEffect(() => {
    if (renderState !== "leaving") return;
    const timer = window.setTimeout(() => setRenderState("paused"), 500);
    return () => window.clearTimeout(timer);
  }, [renderState]);

  return { shouldMount, renderState };
}
