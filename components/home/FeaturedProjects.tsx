import { PROJECTS } from "@/data/projects";
import { PageContainer } from "@/components/layout/PageContainer";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { ProjectCard } from "@/components/projects/ProjectCard";

export function FeaturedProjects() {
  const featured = PROJECTS.filter((project) => project.featured).slice(0, 3);
  return (
    <section className="section section--surface">
      <PageContainer>
        <div className="section-heading-row">
          <SectionHeading
            eyebrow="Selected work"
            title="Systems shaped around real problems."
            description="Three projects that connect product thinking, machine learning and software architecture."
          />
          <Button href="/projects" variant="text">
            View all projects
          </Button>
        </div>
        <div className="project-grid project-grid--featured">
          {featured.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </PageContainer>
    </section>
  );
}
