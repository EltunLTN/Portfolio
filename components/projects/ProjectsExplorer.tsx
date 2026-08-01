"use client";

import { useMemo, useState } from "react";
import {
  PROJECTS,
  projectMatchesFilter,
  type ProjectFilter,
} from "@/data/projects";
import { ProjectCard } from "./ProjectCard";
import { ProjectFilters } from "./ProjectFilters";

export function ProjectsExplorer({ sourceProjects = PROJECTS }: { sourceProjects?: typeof PROJECTS }) {
  const [filter, setFilter] = useState<ProjectFilter>("All");
  const projects = useMemo(
    () => sourceProjects.filter((project) => projectMatchesFilter(project, filter)),
    [filter, sourceProjects],
  );

  return (
    <>
      <ProjectFilters activeFilter={filter} onChange={setFilter} />
      <p className="filter-result" aria-live="polite">
        {projects.length} {projects.length === 1 ? "project" : "projects"}
      </p>
      <div className="project-grid">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </>
  );
}
