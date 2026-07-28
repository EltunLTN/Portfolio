"use client";

import { useEffect, useRef } from "react";
import type { Project } from "@/data/projects";

interface ProjectDetailPanelProps {
  project: Project;
  onClose: () => void;
  onPrevious: () => void;
  onNext: () => void;
}

function DetailList({
  label,
  items,
  open = false,
}: {
  label: string;
  items: string[];
  open?: boolean;
}) {
  if (!items.length) return null;
  return (
    <details className="project-detail__group" open={open}>
      <summary>{label}</summary>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </details>
  );
}

export function ProjectDetailPanel({
  project,
  onClose,
  onPrevious,
  onNext,
}: ProjectDetailPanelProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
  }, [project.id]);

  const links = [
    { label: "SOURCE", url: project.githubUrl },
    { label: "LIVE SYSTEM", url: project.liveUrl },
    { label: "CASE STUDY", url: project.caseStudyUrl },
  ].filter((link) => link.url);

  return (
    <aside
      id={`project-${project.id}-panel`}
      className="project-detail"
      aria-labelledby={`project-${project.id}-title`}
      aria-live="polite"
      tabIndex={-1}
    >
      <div className="project-detail__topbar">
        <span>
          {project.piece.toUpperCase()} {"//"} {project.coordinate}
        </span>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Return to project board"
          data-cursor="return"
        >
          RETURN TO BOARD
          <i aria-hidden="true">×</i>
        </button>
      </div>

      <header className="project-detail__header">
        <div>
          <p>THE POSITION</p>
          <h3 id={`project-${project.id}-title`}>{project.title}</h3>
        </div>
        {project.status ? (
          <span className="project-status">
            <i aria-hidden="true" />
            {project.status}
          </span>
        ) : null}
      </header>

      <p className="project-detail__categories">
        {project.category.join(" / ")}
      </p>
      <p className="project-detail__summary">{project.summary}</p>

      <div className="project-detail__narrative">
        <section>
          <p>THE PROBLEM</p>
          <span>{project.problem}</span>
        </section>
        <section>
          <p>THE RESPONSE</p>
          <span>{project.solution}</span>
        </section>
        <section>
          <p>MY ROLE</p>
          <span>{project.role}</span>
        </section>
      </div>

      <div className="project-detail__disclosure">
        <DetailList
          label="SYSTEM ARCHITECTURE"
          items={project.architecture}
          open
        />
        <DetailList label="TECHNOLOGY" items={project.technologies} />
        <DetailList
          label="INTELLIGENCE LAYER"
          items={project.machineLearning}
        />
        <DetailList
          label="KEY CAPABILITIES"
          items={project.keyFeatures}
        />
        <DetailList label="CHALLENGES" items={project.challenges} />
        <DetailList label="WHAT I LEARNED" items={project.lessons} />
      </div>

      {links.length ? (
        <div className="project-detail__links">
          <p>ACCESS</p>
          {links.map((link) => (
            <a
              key={link.label}
              href={link.url}
              target="_blank"
              rel="noreferrer"
              data-cursor="open-project"
            >
              {link.label}
              <span aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      ) : null}

      <nav className="project-detail__navigation" aria-label="Project detail">
        <button type="button" onClick={onPrevious}>
          ← PREVIOUS POSITION
        </button>
        <button type="button" onClick={onNext}>
          NEXT POSITION →
        </button>
      </nav>
    </aside>
  );
}
