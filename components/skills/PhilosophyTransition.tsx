import { PHILOSOPHY_HANDOFF } from "@/data/skills";

export function PhilosophyTransition({
  onEnter,
}: {
  onEnter: () => void;
}) {
  return (
    <footer className="philosophy-transition">
      <div className="philosophy-transition__geometry" aria-hidden="true">
        <i />
        <i />
        <i />
        <span />
      </div>
      <div className="philosophy-transition__content">
        <span>{PHILOSOPHY_HANDOFF.label}</span>
        <h3>
          {PHILOSOPHY_HANDOFF.title.map((line) => (
            <strong key={line}>{line}</strong>
          ))}
        </h3>
        <p>{PHILOSOPHY_HANDOFF.supporting}</p>
        <a
          href="#philosophy"
          data-cursor="inner-layer"
          onClick={onEnter}
        >
          {PHILOSOPHY_HANDOFF.action}
          <i aria-hidden="true">↗</i>
        </a>
      </div>
    </footer>
  );
}
