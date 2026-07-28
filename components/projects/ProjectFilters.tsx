import {
  PROJECT_FILTERS,
  type ProjectFilter,
} from "@/data/projects";

interface ProjectFiltersProps {
  activeFilter: ProjectFilter;
  onChange: (filter: ProjectFilter) => void;
}

export function ProjectFilters({
  activeFilter,
  onChange,
}: ProjectFiltersProps) {
  return (
    <div className="project-filters" aria-label="Filter portfolio projects">
      <span>BOARD INDEX</span>
      <div role="group" aria-label="Project categories">
        {PROJECT_FILTERS.map((filter) => (
          <button
            key={filter}
            type="button"
            aria-pressed={filter === activeFilter}
            onClick={() => onChange(filter)}
            data-cursor="position"
          >
            {filter}
          </button>
        ))}
      </div>
    </div>
  );
}
