"use client";

import dynamic from "next/dynamic";
import { Button } from "@/components/ui/Button";
import { PageContainer } from "@/components/layout/PageContainer";

const HomeDieCanvas = dynamic(() => import("./HomeDieCanvas"), {
  ssr: false,
  loading: () => <div className="home-die-fallback" aria-hidden="true" />,
});

export function HomeHero() {
  return (
    <section className="home-hero" aria-labelledby="home-title">
      <PageContainer className="home-hero__grid">
        <div className="home-hero__content">
          <p className="eyebrow">AI Engineer // Software Developer</p>
          <h1 id="home-title">PROBABIL</h1>
          <p className="home-hero__alias">AI // SYSTEMS // SOFTWARE</p>
          <p className="home-hero__statement">
            I build intelligent systems{" "}
            <br />
            from complex ideas.
          </p>
          <p className="home-hero__description">
            AI-focused software developer working across machine learning,
            backend systems and interactive digital products.
          </p>
          <div className="home-hero__actions">
            <Button href="/projects">View projects</Button>
            <Button href="/about" variant="secondary">
              About me
            </Button>
          </div>
        </div>
        <div className="home-hero__visual" aria-label="Probability die visual">
          <div className="home-hero__rings" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
          <HomeDieCanvas />
          <span>Probability // Logic // Creation</span>
        </div>
      </PageContainer>
    </section>
  );
}
