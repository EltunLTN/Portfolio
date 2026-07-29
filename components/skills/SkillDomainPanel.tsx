import type { CSSProperties } from "react";
import type { SkillDomain } from "@/data/skills";

export function SkillDomainPanel({
  domain,
  onSelectSkill,
  onReturnToCube,
}: {
  domain: SkillDomain;
  onSelectSkill: (id: string) => void;
  onReturnToCube: () => void;
}) {
  const relatedProjects = Array.from(
    new Set(domain.skills.flatMap((skill) => skill.relatedProjects)),
  ).slice(0, 5);

  return (
    <article
      className="skill-domain-panel"
      style={{ "--skill-accent": domain.accent } as CSSProperties}
    >
      <div className="skill-domain-panel__coordinate">
        <span>{domain.faceCode}</span>
        <span>{domain.skills.length} CONNECTED CAPABILITIES</span>
      </div>
      <h3>{domain.title}</h3>
      <p>{domain.description}</p>
      <div className="skill-domain-panel__modules">
        <span>SELECT A SYSTEM MODULE</span>
        <ul>
          {domain.skills.map((skill, index) => (
            <li key={skill.id}>
              <button
                type="button"
                onClick={() => onSelectSkill(skill.id)}
                data-cursor="inspect-skill"
              >
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{skill.name}</strong>
                <i>{skill.experienceLabel}</i>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div className="skill-domain-panel__projects">
        <span>CONNECTED PROJECTS</span>
        <div>
          {relatedProjects.map((project) => (
            <a key={project} href="#projects" data-cursor="view-connection">
              {project}
            </a>
          ))}
        </div>
      </div>
      <button
        type="button"
        className="skill-return-control"
        onClick={onReturnToCube}
      >
        RETURN TO CUBE
      </button>
    </article>
  );
}
