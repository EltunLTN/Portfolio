"use client";

import { useEffect, useRef } from "react";
import {
  getDomainById,
  getSkillById,
  type Skill,
} from "@/data/skills";

export function SkillDetailPanel({
  skill,
  onSelectSkill,
  onPrevious,
  onNext,
  onReturnToDomain,
  onReturnToCube,
}: {
  skill: Skill;
  onSelectSkill: (id: string) => void;
  onPrevious: () => void;
  onNext: () => void;
  onReturnToDomain: () => void;
  onReturnToCube: () => void;
}) {
  const panelRef = useRef<HTMLElement>(null);
  const domain = getDomainById(skill.domain);
  const relatedSkills = skill.relatedSkills
    .map((id) => getSkillById(id))
    .filter((related): related is Skill => Boolean(related));

  useEffect(() => {
    panelRef.current?.focus({ preventScroll: true });
  }, [skill.id]);

  return (
    <article
      ref={panelRef}
      className="skill-detail-panel"
      tabIndex={-1}
      aria-labelledby={`skill-detail-${skill.id}`}
    >
      <div className="skill-detail-panel__topbar">
        <span>SYSTEM MODULE</span>
        <button type="button" onClick={onReturnToDomain}>
          RETURN TO DOMAIN
        </button>
      </div>
      <div className="skill-detail-panel__identity">
        <span>{domain?.faceCode}</span>
        <span>{skill.experienceLabel.toUpperCase()}</span>
      </div>
      <h3 id={`skill-detail-${skill.id}`}>{skill.name}</h3>
      <p>{skill.summary}</p>

      <section>
        <h4>ROLE IN THE SYSTEM</h4>
        <p>{domain?.description}</p>
      </section>

      <section>
        <h4>USED FOR</h4>
        <ul>
          {skill.usedFor.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section>
        <h4>CONNECTED PROJECTS</h4>
        <div className="skill-detail-panel__links">
          {skill.relatedProjects.map((project) => (
            <a key={project} href="#projects" data-cursor="view-connection">
              {project}
            </a>
          ))}
        </div>
      </section>

      <section>
        <h4>RELATED MODULES</h4>
        <div className="skill-detail-panel__links">
          {relatedSkills.map((related) => (
            <button
              type="button"
              key={related.id}
              onClick={() => onSelectSkill(related.id)}
            >
              {related.name}
            </button>
          ))}
        </div>
      </section>

      {skill.documentationUrl ? (
        <section>
          <h4>REFERENCE</h4>
          <a
            className="skill-detail-panel__reference"
            href={skill.documentationUrl}
            target="_blank"
            rel="noreferrer"
          >
            OPEN OFFICIAL DOCUMENTATION
          </a>
        </section>
      ) : null}

      <nav
        className="skill-detail-panel__navigation"
        aria-label="Skill module navigation"
      >
        <button type="button" onClick={onPrevious}>
          PREVIOUS MODULE
        </button>
        <button type="button" onClick={onNext}>
          NEXT MODULE
        </button>
        <button type="button" onClick={onReturnToCube}>
          RETURN TO CUBE
        </button>
      </nav>
    </article>
  );
}
