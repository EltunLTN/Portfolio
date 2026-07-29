import {
  SKILL_DOMAINS,
  type SkillDomainId,
} from "@/data/skills";
import type { CSSProperties } from "react";

export function SkillsFallback({
  activeDomainId,
  onFocusDomain,
}: {
  activeDomainId: SkillDomainId | null;
  onFocusDomain: (id: SkillDomainId) => void;
}) {
  return (
    <div className="skills-fallback">
      <div className="skills-fallback__cube" aria-hidden="true">
        {SKILL_DOMAINS.slice(0, 3).map((domain, faceIndex) => (
          <div
            className={`skills-fallback__face skills-fallback__face--${faceIndex + 1}`}
            key={domain.id}
            style={{ "--skill-accent": domain.accent } as CSSProperties}
          >
            {Array.from({ length: 9 }, (_, index) => (
              <i key={index} />
            ))}
          </div>
        ))}
        <span className="skills-fallback__core" />
      </div>
      <div className="skills-fallback__domains" aria-label="Cube domains">
        {SKILL_DOMAINS.map((domain) => (
          <button
            type="button"
            key={domain.id}
            className={activeDomainId === domain.id ? "is-active" : ""}
            onClick={() => onFocusDomain(domain.id)}
            style={{ "--skill-accent": domain.accent } as CSSProperties}
          >
            <span>{domain.faceCode}</span>
            {domain.title}
          </button>
        ))}
      </div>
    </div>
  );
}
