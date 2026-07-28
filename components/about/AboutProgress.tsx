import { JOURNEY_STAGES } from "@/data/about";

interface AboutProgressProps {
  activeIndex: number;
  onNavigate: (index: number) => void;
}

export function AboutProgress({
  activeIndex,
  onNavigate,
}: AboutProgressProps) {
  return (
    <nav className="about-progress" aria-label="About journey positions">
      <span className="about-progress__label">KNIGHT PATH</span>
      <ol>
        {JOURNEY_STAGES.map((stage, index) => (
          <li key={stage.coordinate}>
            <button
              type="button"
              className={index === activeIndex ? "is-active" : ""}
              aria-current={index === activeIndex ? "step" : undefined}
              aria-label={`Go to ${stage.coordinate}: ${stage.title}`}
              onClick={() => onNavigate(index)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  onNavigate(index);
                }
              }}
              data-cursor="position"
            >
              <span>{stage.coordinate}</span>
              <i aria-hidden="true" />
            </button>
          </li>
        ))}
      </ol>
    </nav>
  );
}
