import { SKILLS_TRANSITION } from "@/data/projects";

export function SkillsTransition({
  active,
  onPrepare,
}: {
  active: boolean;
  onPrepare: () => void;
}) {
  return (
    <footer
      className={`skills-transition${active ? " is-active" : ""}`}
    >
      <p>{SKILLS_TRANSITION.label}</p>
      <h3>
        {SKILLS_TRANSITION.statement.map((line) => (
          <span key={line}>{line}</span>
        ))}
      </h3>
      <div>{SKILLS_TRANSITION.supporting}</div>
      <a href="#skills" data-cursor="decode" onClick={onPrepare}>
        {SKILLS_TRANSITION.action}
        <i aria-hidden="true">↗</i>
      </a>
      <div className="skills-transition__modules" aria-hidden="true">
        {Array.from({ length: 9 }, (_, index) => (
          <i key={index} />
        ))}
      </div>
    </footer>
  );
}
