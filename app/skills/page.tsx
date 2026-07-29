import type { Metadata } from "next";
import { PageContainer } from "@/components/layout/PageContainer";
import { PageHeader } from "@/components/layout/PageHeader";
import { SkillsExplorer } from "@/components/skills/SkillsExplorer";
import { SkillsVisual } from "@/components/skills/SkillsVisual";

export const metadata: Metadata = {
  title: "Skills",
  description:
    "A searchable capability system spanning AI engineering, machine learning, backend, frontend, data and delivery.",
};

export default function SkillsPage() {
  return (
    <main id="main-content">
      <PageHeader
        eyebrow="Skills"
        title="Capabilities work in systems."
        description="Explore the technical capabilities I use to connect models, services, data and interfaces. Search by tool, idea or project, then open any item for its practical context."
        aside={<SkillsVisual />}
      />
      <section className="section section--first">
        <PageContainer>
          <SkillsExplorer />
        </PageContainer>
      </section>
    </main>
  );
}
