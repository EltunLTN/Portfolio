import { SKILL_DOMAINS } from "@/data/skills";
import { PageContainer } from "@/components/layout/PageContainer";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

export function CapabilityPreview() {
  return (
    <section className="section">
      <PageContainer>
        <div className="section-heading-row">
          <SectionHeading
            eyebrow="Capabilities"
            title="Six domains, one connected practice."
            description="The tools change with the problem. The underlying work is understanding how they fit together."
          />
          <Button href="/skills" variant="text">
            Explore all skills
          </Button>
        </div>
        <div className="domain-preview-grid">
          {SKILL_DOMAINS.map((domain, index) => (
            <article key={domain.id}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{domain.title}</h3>
              <p>{domain.description}</p>
            </article>
          ))}
        </div>
      </PageContainer>
    </section>
  );
}
