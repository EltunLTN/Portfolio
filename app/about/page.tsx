import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import {
  ABOUT_INTRO,
  ABOUT_JOURNEY,
  CORE_TRAITS,
  PRINCIPLES,
  PROFESSIONAL_TIMELINE,
} from "@/data/about";
import { PageContainer } from "@/components/layout/PageContainer";
import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "About",
  description:
    "The curiosity, systems thinking and principles behind Eltun Jalilli’s work.",
};

export default function AboutPage() {
  return (
    <main id="main-content">
      <PageHeader
        eyebrow="About"
        title="Curiosity shaped by systems."
        description={ABOUT_INTRO.identity}
        aside={
          <div className="trait-cloud" aria-label="Core traits">
            {CORE_TRAITS.map((trait) => (
              <span key={trait}>{trait}</span>
            ))}
          </div>
        }
      />

      <section className="section about-introduction">
        <PageContainer className="editorial-split">
          <p className="editorial-kicker">How I approach the work</p>
          <p className="editorial-copy">{ABOUT_INTRO.focus}</p>
        </PageContainer>
      </section>

      <section className="section section--surface">
        <PageContainer>
          <SectionHeading
            eyebrow="Journey"
            title="A direction built through questions."
            description="Not a timeline of titles, but a progression in how I think about problems and products."
          />
          <ol className="journey-list">
            {ABOUT_JOURNEY.map((item, index) => (
              <li key={item.id}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <p>{item.label}</p>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </PageContainer>
      </section>

      {PROFESSIONAL_TIMELINE.length ? (
        <section className="section">
          <PageContainer>
            <SectionHeading eyebrow="Experience" title="Professional timeline" />
            <div className="timeline">
              {PROFESSIONAL_TIMELINE.map((item) => (
                <article key={`${item.period}-${item.title}`}>
                  <small>{item.period}</small>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </PageContainer>
        </section>
      ) : null}

      <section className="section">
        <PageContainer>
          <SectionHeading
            eyebrow="Principles"
            title="Four rules for useful work."
          />
          <div className="principles-grid">
            {PRINCIPLES.map((principle, index) => (
              <article key={principle.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{principle.title}</h3>
                <p>{principle.description}</p>
              </article>
            ))}
          </div>
          <div className="inline-cta">
            <p>See how these ideas become working systems.</p>
            <Button href="/projects" variant="text">
              Explore projects <ArrowRight size={17} aria-hidden="true" />
            </Button>
          </div>
        </PageContainer>
      </section>
    </main>
  );
}
