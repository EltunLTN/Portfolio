import {
  PROJECTS,
  projectMatchesFilter,
  type ProjectFilter,
} from "@/data/projects";

interface ProjectSelectionProps {
  activeFilter: ProjectFilter;
  selectedId: string | null;
  onHover: (id: string | null) => void;
  onSelect: (id: string, trigger: HTMLButtonElement) => void;
}

export function ProjectSelection({
  activeFilter,
  selectedId,
  onHover,
  onSelect,
}: ProjectSelectionProps) {
  return (
    <ul className="project-selector" aria-label="Portfolio projects">
      {PROJECTS.map((project) => {
        const matches = projectMatchesFilter(project, activeFilter);
        return (
          <li
            key={project.id}
            className={`${matches ? "" : "is-filtered"}${
              selectedId === project.id ? " is-selected" : ""
            }`}
          >
            <button
              type="button"
              aria-label={`Open ${project.title} project`}
              aria-controls={`project-${project.id}-panel`}
              aria-expanded={selectedId === project.id}
              onPointerEnter={() => onHover(project.id)}
              onPointerLeave={() => onHover(null)}
              onFocus={() => onHover(project.id)}
              onBlur={() => onHover(null)}
              onClick={(event) =>
                onSelect(project.id, event.currentTarget)
              }
              data-cursor="inspect"
            >
              <span className="project-selector__piece">
                {project.piece.toUpperCase()} {"//"} {project.coordinate}
              </span>
              <h3>{project.title}</h3>
              <span className="project-selector__category">
                {project.category[0]}
              </span>
              <p className="project-selector__summary">{project.summary}</p>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
