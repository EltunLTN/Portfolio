import type { JourneyStage } from "@/data/about";

interface JourneyMilestoneProps {
  stage: JourneyStage;
  index: number;
  active: boolean;
}

export function JourneyMilestone({
  stage,
  index,
  active,
}: JourneyMilestoneProps) {
  return (
    <article
      className={`journey-milestone${active ? " is-active" : ""}`}
      data-stage={stage.id}
    >
      <div className="journey-milestone__meta">
        <span>{stage.coordinate}</span>
        <span>MOVE 0{index + 1}</span>
      </div>
      <p className="journey-milestone__label">{stage.label}</p>
      <h3>{stage.title}</h3>
      <p className="journey-milestone__description">{stage.description}</p>
    </article>
  );
}
