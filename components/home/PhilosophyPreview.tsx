import { PageContainer } from "@/components/layout/PageContainer";
import { Button } from "@/components/ui/Button";

export function PhilosophyPreview() {
  return (
    <section className="philosophy-preview">
      <PageContainer>
        <p className="eyebrow">A working philosophy</p>
        <h2>
          Technology explains how.
          <br />
          Philosophy asks why.
        </h2>
        <p>
          Good systems require more than technical capability. They require
          clarity, responsibility and a reason to exist.
        </p>
        <Button href="/philosophy" variant="secondary">
          Read my philosophy
        </Button>
      </PageContainer>
    </section>
  );
}
