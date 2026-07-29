"use client";

import { PROJECT_FILTERS, type ProjectFilter } from "@/data/projects";

export function ProjectFilters({
  activeFilter,
  onChange,
}: {
  activeFilter: ProjectFilter;
  onChange: (filter: ProjectFilter) => void;
}) {
  return (
    <div className="project-filters" aria-label="Filter projects">
      {PROJECT_FILTERS.map((filter) => (
        <button
          key={filter}
          type="button"
          className={activeFilter === filter ? "is-active" : ""}
          aria-pressed={activeFilter === filter}
          onClick={() => onChange(filter)}
        >
          {filter}
        </button>
      ))}
    </div>
  );
}
