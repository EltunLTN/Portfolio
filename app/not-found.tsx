import { PageContainer } from "@/components/layout/PageContainer";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <main id="main-content" className="not-found">
      <PageContainer>
        <p className="eyebrow">404 // Unknown route</p>
        <h1>This path does not resolve.</h1>
        <p>
          The page may have moved, or the probability of it existing was always
          zero.
        </p>
        <div>
          <Button href="/">Return home</Button>
          <Button href="/projects" variant="secondary">
            Explore projects
          </Button>
        </div>
      </PageContainer>
    </main>
  );
}
