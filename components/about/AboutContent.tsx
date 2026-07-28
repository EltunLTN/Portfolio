import {
  ABOUT_INTRO,
  ABOUT_OUTRO,
  JOURNEY_STAGES,
  type AboutPhase,
} from "@/data/about";
import { AboutProgress } from "./AboutProgress";
import { DecisionPaths } from "./DecisionPaths";
import { JourneyMilestone } from "./JourneyMilestone";
import { MindsetPanel } from "./MindsetPanel";
import { PrinciplesGrid } from "./PrinciplesGrid";

interface AboutContentProps {
  activeIndex: number;
  phase: AboutPhase;
  reducedMotion: boolean;
  onNavigate: (index: number) => void;
}

export function AboutContent({
  activeIndex,
  phase,
  reducedMotion,
  onNavigate,
}: AboutContentProps) {
  const openProjects = () => {
    document.getElementById("about")?.classList.add("is-opening-projects");
  };

  return (
    <div
      className={`about-content${reducedMotion ? " is-reduced-motion" : ""}`}
    >
      <header
        className={`about-intro${phase === "intro" ? " is-active" : ""}`}
      >
        <p className="about-eyebrow">{ABOUT_INTRO.label}</p>
        <h2 id="about-title">{ABOUT_INTRO.title}</h2>
        <p className="about-intro__statement">
          {ABOUT_INTRO.statement.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </p>
        <p className="about-intro__supporting">{ABOUT_INTRO.supporting}</p>
        <p className="about-intro__identity">{ABOUT_INTRO.identity}</p>
        <MindsetPanel />
      </header>

      <div
        className={`journey-milestones${
          phase === "journey" ? " is-active" : ""
        }`}
      >
        {JOURNEY_STAGES.map((stage, index) => (
          <JourneyMilestone
            key={stage.id}
            stage={stage}
            index={index}
            active={phase === "journey" && index === activeIndex}
          />
        ))}
      </div>

      <DecisionPaths active={phase === "chaos"} />
      <PrinciplesGrid active={phase === "principles"} />

      <footer
        className={`about-outro${phase === "outro" ? " is-active" : ""}`}
      >
        <p>{ABOUT_OUTRO.label}</p>
        <h3>{ABOUT_OUTRO.title}</h3>
        <span>{ABOUT_OUTRO.supporting}</span>
        <a
          href="#projects"
          onClick={openProjects}
          data-cursor="projects"
        >
          {ABOUT_OUTRO.action}
          <i aria-hidden="true">↗</i>
        </a>
      </footer>

      <AboutProgress
        activeIndex={activeIndex}
        onNavigate={onNavigate}
      />
    </div>
  );
}
