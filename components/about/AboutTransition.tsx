import { CHAOS_LOGIC } from "@/data/about";

export function AboutTransition() {
  return (
    <div className="about-transition" aria-hidden="true">
      <div className="about-transition__line" />
      <div className="about-transition__tiles">
        {Array.from({ length: 5 }, (_, index) => (
          <i key={index} />
        ))}
      </div>
      <p>
        <span>CHANCE CREATES THE POSITION.</span>
        <span>CHOICE DETERMINES THE MOVE.</span>
      </p>
      <div className="about-transition__signal">
        {CHAOS_LOGIC.sides.join(" / ")}
      </div>
    </div>
  );
}
