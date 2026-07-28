import { PROJECTS_INTRO } from "@/data/projects";

export function ProjectsHeader({ active }: { active: boolean }) {
  return (
    <header className={`projects-header${active ? " is-active" : ""}`}>
      <p>{PROJECTS_INTRO.label}</p>
      <h2 id="projects-title">{PROJECTS_INTRO.title}</h2>
      <div className="projects-header__statement">
        {PROJECTS_INTRO.statement.map((line) => (
          <span key={line}>{line}</span>
        ))}
      </div>
      <div className="projects-header__supporting">
        {PROJECTS_INTRO.supporting}
      </div>
      <div className="projects-header__secondary">
        {PROJECTS_INTRO.secondary.map((line) => (
          <span key={line}>{line}</span>
        ))}
      </div>
    </header>
  );
}
