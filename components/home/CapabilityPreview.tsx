import Link from "next/link";
import { SKILL_DOMAINS } from "@/data/skills";
import { PageContainer } from "@/components/layout/PageContainer";
import { Button } from "@/components/ui/Button";

export function CapabilityPreview() {
  return (
    <section className="home-capabilities" aria-labelledby="capability-title">
      <PageContainer>
        <header className="home-section-heading">
          <p className="home-section-index">03 / System field</p>
          <div>
            <p className="home-kicker">Capabilities in relation</p>
            <h2 id="capability-title">No isolated tools.</h2>
            <p>
              Six disciplines arranged as one working field. Every node gains
              meaning from what it connects to.
            </p>
          </div>
          <Button href="/skills" variant="text">
            Inspect the full system
          </Button>
        </header>

        <div className="capability-field">
          <div className="capability-field__axis" aria-hidden="true">
            <span>Signal</span>
            <i />
            <span>System</span>
          </div>
          <div className="capability-field__core" aria-hidden="true">
            <span>PROBABIL</span>
            <strong>01</strong>
            <small>Working intelligence</small>
          </div>
          {SKILL_DOMAINS.map((domain, index) => (
            <Link
              className={`capability-node capability-node--${index + 1}`}
              href={`/skills#domain-${domain.id}`}
              key={domain.id}
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
              <div>
                <h3>{domain.title}</h3>
                <p>{domain.description}</p>
              </div>
              <i aria-hidden="true" />
            </Link>
          ))}
        </div>
      </PageContainer>
    </section>
  );
}
