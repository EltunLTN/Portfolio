import Link from "next/link";
import { BrainCircuit, Boxes, Code2 } from "lucide-react";
import { PageContainer } from "@/components/layout/PageContainer";
import { SectionHeading } from "@/components/ui/SectionHeading";

const CAPABILITIES = [
  {
    title: "AI Engineering",
    description: "Connect models with reliable application behaviour.",
    icon: BrainCircuit,
  },
  {
    title: "Machine Learning",
    description: "Build and evaluate systems that learn from data.",
    icon: Boxes,
  },
  {
    title: "Software Development",
    description: "Turn technical ideas into functional products.",
    icon: Code2,
  },
] as const;

export function HomeIntroduction() {
  return (
    <section className="section">
      <PageContainer>
        <SectionHeading
          eyebrow="What I do"
          title="From data and logic to usable products."
          description="I explore machine learning, AI integrations and software systems with a focus on clear architecture, useful interaction and meaningful problem-solving."
        />
        <div className="capability-cards capability-cards--three">
          {CAPABILITIES.map(({ title, description, icon: Icon }) => (
            <Link key={title} className="capability-card" href="/skills">
              <Icon size={24} strokeWidth={1.6} aria-hidden="true" />
              <h3>{title}</h3>
              <p>{description}</p>
              <span>Explore capabilities</span>
            </Link>
          ))}
        </div>
      </PageContainer>
    </section>
  );
}
