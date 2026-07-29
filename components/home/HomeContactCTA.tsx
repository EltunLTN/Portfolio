import { PageContainer } from "@/components/layout/PageContainer";
import { Button } from "@/components/ui/Button";

export function HomeContactCTA() {
  return (
    <section className="contact-cta">
      <PageContainer className="contact-cta__content">
        <div>
          <p className="eyebrow">Start with the question</p>
          <h2>Have a problem worth solving?</h2>
          <p>Let us begin with the idea, challenge or question behind it.</p>
        </div>
        <Button href="/contact">Start a conversation</Button>
      </PageContainer>
    </section>
  );
}
