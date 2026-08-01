import { PageContainer } from "@/components/layout/PageContainer";
import { Button } from "@/components/ui/Button";

export function HomeContactCTA() {
  return (
    <section className="contact-cta">
      <PageContainer className="contact-cta__content">
        <p className="home-section-index">06 / Invitation</p>
        <div className="contact-cta__statement">
          <p className="home-kicker">The exhibition ends. The work begins.</p>
          <h2>
            Bring the unresolved question.
            <span>We will give it structure.</span>
          </h2>
        </div>
        <div className="contact-cta__action">
          <p>For intelligent products, systems and serious experiments.</p>
          <Button href="/contact">Open a conversation</Button>
        </div>
      </PageContainer>
    </section>
  );
}
