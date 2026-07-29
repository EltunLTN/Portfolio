import { SKILLS_INTRO } from "@/data/skills";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function SkillsIntroduction() {
  return (
    <header className="skills-introduction">
      <SectionLabel index="03">SKILLS</SectionLabel>
      <h2 id="skills-title">{SKILLS_INTRO.title}</h2>
      <p className="skills-introduction__statement">
        {SKILLS_INTRO.statement}
      </p>
      <p className="skills-introduction__supporting">
        {SKILLS_INTRO.supporting}
      </p>
      <div className="skills-introduction__secondary">
        {SKILLS_INTRO.secondary.map((line) => (
          <span key={line}>{line}</span>
        ))}
      </div>
    </header>
  );
}
