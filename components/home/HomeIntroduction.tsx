import { PageContainer } from "@/components/layout/PageContainer";
import { Button } from "@/components/ui/Button";

export function HomeIntroduction() {
  return (
    <section className="home-manifesto" aria-labelledby="manifesto-title">
      <PageContainer className="home-manifesto__grid">
        <p className="home-section-index">02 / Position</p>
        <div className="home-manifesto__statement">
          <p className="home-kicker">A compact manifesto</p>
          <h2 id="manifesto-title">
            Intelligence is not an effect.
            <span>It is architecture.</span>
          </h2>
        </div>
        <div className="home-manifesto__body">
          <p>
            PROBABIL is an engineering practice for turning ambiguous ideas
            into legible, useful systems—through models, APIs, interfaces and
            the discipline to know what belongs together.
          </p>
          <dl>
            <div>
              <dt>Method</dt>
              <dd>Observe → structure → test → refine</dd>
            </div>
            <div>
              <dt>Focus</dt>
              <dd>AI / ML / backend / product</dd>
            </div>
          </dl>
          <Button href="/about" variant="text">
            Discover the perspective
          </Button>
        </div>
      </PageContainer>
    </section>
  );
}
