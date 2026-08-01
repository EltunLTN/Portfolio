import type { Metadata } from "next";
import { PageContainer } from "@/components/layout/PageContainer";
import { PageHeader } from "@/components/layout/PageHeader";
import { SkillsExplorer } from "@/components/skills/SkillsExplorer";
import { SkillsVisual } from "@/components/skills/SkillsVisual";

export const metadata: Metadata = {
  title: "Skills",
  description:
    "An evidence-based machine-learning capability map spanning foundations, domains and deployment.",
};

export default function SkillsPage() {
  return (
    <main id="main-content">
      <PageHeader
        eyebrow="Skills"
        title="Machine learning, mapped honestly."
        description="Explore the foundations, model families, domains and production practices I have studied or applied. Levels show evidence—not invented percentages."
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
