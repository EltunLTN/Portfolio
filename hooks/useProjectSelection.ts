"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { PROJECTS } from "@/data/projects";

function selectedProjectFromUrl() {
  if (typeof window === "undefined") return null;
  const id = new URLSearchParams(window.location.search).get("project");
  return PROJECTS.some((project) => project.id === id) ? id : null;
}

function projectUrl(id: string | null) {
  const url = new URL(window.location.href);
  url.searchParams.delete("project");
  if (id) url.searchParams.set("project", id);
  url.hash = "projects";
  return `${url.pathname}${url.search}${url.hash}`;
}

export function useProjectSelection() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const sync = () => {
      const selected = selectedProjectFromUrl();
      const requested = new URLSearchParams(window.location.search).get(
        "project",
      );
      if (requested && !selected) {
        window.history.replaceState(null, "", projectUrl(null));
      }
      setSelectedId(selected);
    };
    sync();
    window.addEventListener("popstate", sync);
    window.addEventListener("hashchange", sync);
    return () => {
      window.removeEventListener("popstate", sync);
      window.removeEventListener("hashchange", sync);
    };
  }, []);

  const openProject = useCallback((id: string, trigger?: HTMLElement | null) => {
    if (!PROJECTS.some((project) => project.id === id)) return;
    returnFocusRef.current = trigger ?? document.activeElement as HTMLElement;
    window.history.pushState({ project: id }, "", projectUrl(id));
    setSelectedId(id);
  }, []);

  const closeProject = useCallback(
    (historyMode: "push" | "replace" = "push") => {
      if (historyMode === "replace") {
        window.history.replaceState(null, "", projectUrl(null));
      } else {
        window.history.pushState(null, "", projectUrl(null));
      }
      setSelectedId(null);
      const focusTarget = returnFocusRef.current;
      window.requestAnimationFrame(() => focusTarget?.focus());
    },
    [],
  );

  const navigateProject = useCallback(
    (direction: -1 | 1) => {
      const currentIndex = PROJECTS.findIndex(
        (project) => project.id === selectedId,
      );
      if (currentIndex < 0) return;
      const nextIndex =
        (currentIndex + direction + PROJECTS.length) % PROJECTS.length;
      const nextId = PROJECTS[nextIndex].id;
      window.history.pushState({ project: nextId }, "", projectUrl(nextId));
      setSelectedId(nextId);
    },
    [selectedId],
  );

  const selectedProject =
    PROJECTS.find((project) => project.id === selectedId) ?? null;

  return {
    selectedId,
    selectedProject,
    openProject,
    closeProject,
    navigateProject,
  };
}
