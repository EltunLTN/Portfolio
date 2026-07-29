import type { Metadata } from "next";
import { PageContainer } from "@/components/layout/PageContainer";
import { PageHeader } from "@/components/layout/PageHeader";
import { ProjectsExplorer } from "@/components/projects/ProjectsExplorer";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected AI engineering, machine-learning and software projects by Eltun Jalilli.",
};

export default function ProjectsPage() {
  return (
    <main id="main-content">
      <PageHeader
        eyebrow="Projects"
        title="Ideas made testable."
        description="A readable archive of intelligent products, machine-learning experiments and software systems. Each project explains the problem, the architecture and what the work revealed."
      />
      <section className="section section--first">
        <PageContainer>
          <ProjectsExplorer />
        </PageContainer>
      </section>
    </main>
  );
}
