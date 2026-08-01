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
      <PageContainer className="home-hero__stage">
        <div className="home-hero__identity">
          <p className="home-kicker">AI engineering / systems practice</p>
          <span aria-hidden="true">Est. at the edge of certainty</span>
        </div>

        <div className="home-hero__wordmark" aria-hidden="true">
          <span>PROBA</span>
          <span>BIL</span>
        </div>

        <div
          className="home-hero__visual"
          role="img"
          aria-label="A sculptural probability engine: a die held in precise orbital frames, turning uncertainty into an ordered system"
        >
          <HomeDieCanvas />
          <div className="home-hero__reticle" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
          <span className="home-hero__object-label">
            Object 01 / Controlled uncertainty
          </span>
        </div>

        <div className="home-hero__thesis">
          <h1 className="home-hero__statement" id="home-title">
            Building order
            <span>from uncertainty.</span>
          </h1>
          <p className="home-hero__description">
            I design intelligent products where machine learning, backend
            architecture and human judgment move as one system.
          </p>
        </div>

        <div className="home-hero__actions">
          <Button href="/projects">Enter the work</Button>
          <Button href="/about" variant="secondary">
            Read the signal
          </Button>
        </div>

        <div className="home-hero__coordinates" aria-hidden="true">
          <span>01 / 06</span>
          <span>40.4093° N</span>
          <span>49.8671° E</span>
        </div>
      </PageContainer>
    </section>
  );
}
