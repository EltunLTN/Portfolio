import { CORE_TRAITS, PRINCIPLES } from "@/data/about";

export function PrinciplesGrid({ active }: { active: boolean }) {
  return (
    <div className={`about-principles${active ? " is-active" : ""}`}>
      <p className="about-principles__label">OPERATING PRINCIPLES</p>
      <div className="principles-grid">
        {PRINCIPLES.map((principle) => (
          <article key={principle.coordinate}>
            <span>{principle.coordinate}</span>
            <h3>{principle.title}</h3>
            <p>{principle.description}</p>
          </article>
        ))}
      </div>
      <div className="core-traits">
        <span>CORE TRAITS</span>
        <ul>
          {CORE_TRAITS.map((trait, index) => (
            <li key={trait}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              {trait}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
