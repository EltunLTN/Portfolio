import { SKILL_WORKFLOWS } from "@/data/skills";

export function SkillWorkflows() {
  return (
    <section
      className="skill-workflows"
      aria-labelledby="skill-workflows-title"
    >
      <div className="skill-workflows__heading">
        <span>SYSTEM COMBINATIONS</span>
        <h3 id="skill-workflows-title">
          REAL PRODUCTS ARE BUILT BETWEEN DOMAINS.
        </h3>
      </div>
      <div className="skill-workflows__list">
        {SKILL_WORKFLOWS.map((workflow) => (
          <article key={workflow.id}>
            <div className="skill-workflow__meta">
              <span>{workflow.index}</span>
              <h4>{workflow.title}</h4>
              <a href="#projects" data-cursor="view-connection">
                {workflow.relatedProject}
              </a>
            </div>
            <ol aria-label={`${workflow.title} technical path`}>
              {workflow.steps.map((step, index) => (
                <li key={step}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <strong>{step}</strong>
                  {index < workflow.steps.length - 1 ? (
                    <i aria-hidden="true">→</i>
                  ) : null}
                </li>
              ))}
            </ol>
            <p>{workflow.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
