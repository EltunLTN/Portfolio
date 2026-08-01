import { PageContainer } from "@/components/layout/PageContainer";
import { Button } from "@/components/ui/Button";

export function PhilosophyPreview() {
  return (
    <section className="philosophy-preview" aria-labelledby="philosophy-title">
      <PageContainer className="philosophy-preview__grid">
        <p className="home-section-index">05 / Inner layer</p>
        <div className="philosophy-preview__orbit" aria-hidden="true">
          <i />
          <i />
          <span>?</span>
        </div>
        <div className="philosophy-preview__copy">
          <p className="home-kicker">A working philosophy</p>
          <h2 id="philosophy-title">
            A model estimates possibility.
            <span>A person chooses direction.</span>
          </h2>
          <p>
            The best systems make uncertainty visible, preserve human agency
            and begin with a reason to exist.
          </p>
          <Button href="/philosophy" variant="secondary">
            Enter the inner layer
          </Button>
        </div>
      </PageContainer>
    </section>
  );
}
