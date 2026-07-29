"use client";

import { useState } from "react";
import {
  SKILL_DOMAINS,
  type SkillDomainId,
} from "@/data/skills";

export function SkillDirectory({
  activeDomainId,
  selectedSkillId,
  matchingSkillIds,
  searchActive,
  onFocusDomain,
  onSelectSkill,
}: {
  activeDomainId: SkillDomainId | null;
  selectedSkillId: string | null;
  matchingSkillIds: Set<string>;
  searchActive: boolean;
  onFocusDomain: (id: SkillDomainId) => void;
  onSelectSkill: (id: string) => void;
}) {
  const [expanded, setExpanded] = useState<Set<SkillDomainId>>(
    () => new Set(["ai-engineering"]),
  );

  return (
    <section
      className="skill-directory"
      aria-labelledby="skills-directory-title"
    >
      <div className="skill-directory__heading">
        <div>
          <span>ACCESSIBLE SYSTEM INDEX</span>
          <h3 id="skills-directory-title">TECHNICAL SKILLS DIRECTORY</h3>
        </div>
        <p>
          Every cube module is mirrored here as a semantic HTML control.
          Choose a domain or inspect an individual capability.
        </p>
      </div>

      <div className="skill-directory__domains">
        {SKILL_DOMAINS.map((domain) => {
          const matchCount = domain.skills.filter((skill) =>
            matchingSkillIds.has(skill.id),
          ).length;
          const isForcedOpen =
            activeDomainId === domain.id ||
            (searchActive && matchCount > 0);
          const isOpen = isForcedOpen || expanded.has(domain.id);
          return (
            <details
              key={domain.id}
              open={isOpen}
              className={
                activeDomainId === domain.id ? "is-domain-active" : ""
              }
              onToggle={(event) => {
                if (isForcedOpen) return;
                const open = event.currentTarget.open;
                setExpanded((current) => {
                  const next = new Set(current);
                  if (open) next.add(domain.id);
                  else next.delete(domain.id);
                  return next;
                });
              }}
            >
              <summary>
                <span>{domain.faceCode}</span>
                <strong>{domain.title}</strong>
                <i>
                  {matchCount} / {domain.skills.length}
                </i>
              </summary>
              <div className="skill-directory__domain-intro">
                <p>{domain.description}</p>
                <button
                  type="button"
                  onClick={() => onFocusDomain(domain.id)}
                >
                  FOCUS DOMAIN
                </button>
              </div>
              <ul>
                {domain.skills.map((skill, index) => {
                  const matches = matchingSkillIds.has(skill.id);
                  return (
                    <li
                      key={skill.id}
                      className={`${matches ? "" : "is-dimmed"}${
                        selectedSkillId === skill.id
                          ? " is-skill-active"
                          : ""
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => onSelectSkill(skill.id)}
                        aria-label={`Open ${skill.name} skill details`}
                        data-cursor="inspect-skill"
                      >
                        <span>{String(index + 1).padStart(2, "0")}</span>
                        <strong>{skill.name}</strong>
                        <i>{skill.experienceLabel}</i>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </details>
          );
        })}
      </div>
    </section>
  );
}
