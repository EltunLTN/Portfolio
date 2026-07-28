import { CHAOS_LOGIC } from "@/data/about";

export function DecisionPaths({ active }: { active: boolean }) {
  return (
    <div className={`decision-paths${active ? " is-active" : ""}`}>
      <div className="decision-paths__directions" aria-hidden="true">
        <div className="decision-paths__chaos">
          <span>CHAOS</span>
          {Array.from({ length: 5 }, (_, index) => (
            <i key={index} />
          ))}
        </div>
        <div className="decision-paths__logic">
          <span>LOGIC</span>
          {Array.from({ length: 5 }, (_, index) => (
            <i key={index} />
          ))}
        </div>
      </div>
      <p>
        {CHAOS_LOGIC.statement.map((line) => (
          <span key={line}>{line}</span>
        ))}
      </p>
    </div>
  );
}
