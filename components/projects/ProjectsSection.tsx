"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { PROJECTS, type ProjectFilter } from "@/data/projects";
import { useProjectSelection } from "@/hooks/useProjectSelection";
import { useProjectsProgress } from "@/hooks/useProjectsProgress";
import { useSectionActivation } from "@/hooks/useSectionActivation";
import { useWebGLSupport } from "@/hooks/useWebGLSupport";
import { useAudio } from "@/components/audio/AudioProvider";
import { WebGLErrorBoundary } from "@/components/hero/WebGLErrorBoundary";
import { ProjectDetailPanel } from "./ProjectDetailPanel";
import { ProjectFilters } from "./ProjectFilters";
import { ProjectSelection } from "./ProjectSelection";
import { ProjectsFallback } from "./ProjectsFallback";
import { ProjectsHeader } from "./ProjectsHeader";
import { ProjectsTransition } from "./ProjectsTransition";
import { SkillsTransition } from "./SkillsTransition";

const ProjectsCanvas = dynamic(() => import("./ProjectsCanvas"), {
  ssr: false,
  loading: () => <ProjectsFallback />,
});

export function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeFilter, setActiveFilter] =
    useState<ProjectFilter>("ALL");
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const {
    selectedId,
    selectedProject,
    openProject,
    closeProject,
    navigateProject,
  } = useProjectSelection();
  const { phase, assemblyStep, reducedMotion } =
    useProjectsProgress(sectionRef);
  const { shouldMount, renderState } = useSectionActivation(sectionRef);
  const webglAvailable = useWebGLSupport();
  const { playCue } = useAudio();
  const canvasActive =
    renderState === "active" || renderState === "preparing";

  const selectProject = useCallback(
    (id: string, trigger?: HTMLElement | null) => {
      openProject(id, trigger);
      playCue("projectSelect");
    },
    [openProject, playCue],
  );

  const closeSelected = useCallback(() => {
    playCue("projectClose");
    closeProject();
  }, [closeProject, playCue]);

  useEffect(() => {
    if (!selectedId) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeSelected();
        return;
      }
      const target = event.target as HTMLElement | null;
      if (
        target?.closest(
          "input, textarea, select, .project-filters, .project-selector",
        )
      ) {
        return;
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        navigateProject(-1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        navigateProject(1);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [closeSelected, navigateProject, selectedId]);

  const fallback = <ProjectsFallback />;
  const boardAvailable =
    phase === "assembly" || phase === "board" || Boolean(selectedId);
  const hoveredProject =
    PROJECTS.find((project) => project.id === hoveredId) ?? null;

  return (
    <section
      id="projects"
      ref={sectionRef}
      className={`projects-section projects-section--${phase}${
        selectedId ? " has-selection" : ""
      }${reducedMotion ? " is-reduced-motion" : ""}`}
      aria-labelledby="projects-title"
      data-render-state={renderState}
    >
      <p className="sr-only">
        A monumental symbolic chessboard presents six portfolio positions:
        five major systems and one grouped archive of technical experiments.
      </p>
      <ProjectsTransition />
      <div className="projects-stage">
        <div
          className="projects-visual"
          aria-hidden="true"
          data-cursor="inspect"
        >
          {shouldMount && webglAvailable ? (
            <WebGLErrorBoundary fallback={fallback}>
              <ProjectsCanvas
                selectedId={selectedId}
                hoveredId={hoveredId}
                filter={activeFilter}
                assemblyStep={reducedMotion ? 5 : assemblyStep}
                active={canvasActive}
                onHover={setHoveredId}
                onSelect={(id) => selectProject(id)}
              />
            </WebGLErrorBoundary>
          ) : (
            fallback
          )}
          <div className="projects-visual__veil" />
        </div>

        <ProjectsHeader active={phase === "intro"} />

        <div
          className={`project-board-interface${
            boardAvailable ? " is-active" : ""
          }`}
        >
          <ProjectFilters
            activeFilter={activeFilter}
            onChange={setActiveFilter}
          />
          <ProjectSelection
            activeFilter={activeFilter}
            selectedId={selectedId}
            onHover={setHoveredId}
            onSelect={(id, trigger) => selectProject(id, trigger)}
          />
          {hoveredProject && !selectedId ? (
            <div className="project-hover-label" aria-hidden="true">
              <span>{hoveredProject.shortTitle}</span>
              <strong>
                {hoveredProject.piece.toUpperCase()} {"//"}{" "}
                {hoveredProject.coordinate}
              </strong>
              <i>{hoveredProject.category[0]}</i>
            </div>
          ) : null}
        </div>

        {selectedProject ? (
          <ProjectDetailPanel
            project={selectedProject}
            onClose={closeSelected}
            onPrevious={() => navigateProject(-1)}
            onNext={() => navigateProject(1)}
          />
        ) : null}

        <SkillsTransition
          active={phase === "skills" && !selectedId}
          onPrepare={() => {
            if (selectedId) closeProject("replace");
            playCue("skillsTransition");
          }}
        />

        <div className="projects-coordinate" aria-hidden="true">
          <span>ARCHIVE / 02.006</span>
          <i />
          <span>IDEA — IMPLEMENTATION</span>
        </div>
      </div>
    </section>
  );
}
