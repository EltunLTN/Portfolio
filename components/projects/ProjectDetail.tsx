import Link from "next/link";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import type { Project } from "@/data/projects";
import { getAdjacentProjects } from "@/data/projects";
import { Badge } from "@/components/ui/Badge";
import { PageContainer } from "@/components/layout/PageContainer";

function DetailList({
  title,
  items,
}: {
  title: string;
  items: readonly string[];
}) {
  if (!items.length) return null;
  return (
    <section className="project-detail__section">
      <h2>{title}</h2>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}

export function ProjectDetail({ project }: { project: Project }) {
  const { previous, next } = getAdjacentProjects(project.slug);
  const links = [
    { label: "VIEW SOURCE", href: project.githubUrl },
    { label: "OPEN LIVE PROJECT", href: project.liveUrlStatus === "live" ? project.liveUrl : "" },
  ].filter((link): link is { label: string; href: string } =>
    Boolean(link.href),
  );

  return (
    <main id="main-content" className="project-detail">
      <PageContainer>
        <Link className="back-link" href="/projects">
          <ArrowLeft size={17} aria-hidden="true" />
          All projects
        </Link>
        <header className="project-detail__header">
          <div>
            <p className="eyebrow">{project.category.join(" // ")}</p>
            <h1>{project.title}</h1>
            <p>{project.summary}</p>
          </div>
          <div className="project-detail__status">
            {project.status ? <Badge>{project.status}</Badge> : null}
            <span>{project.coordinate}</span>
          </div>
        </header>

        <div className="project-detail__narrative">
          <section>
            <p className="eyebrow">The problem</p>
            <h2>What needed to change</h2>
            <p>{project.problem}</p>
          </section>
          <section>
            <p className="eyebrow">The solution</p>
            <h2>How the system responds</h2>
            <p>{project.solution}</p>
          </section>
          <section>
            <p className="eyebrow">My role</p>
            <h2>Where I contributed</h2>
            <p>{project.role}</p>
          </section>
        </div>

        <div className="project-detail__grid">
          <DetailList title="Architecture" items={project.architecture} />
          <DetailList title="Technologies" items={project.technologies} />
          <DetailList
            title="AI / ML approach"
            items={project.machineLearning}
          />
          <DetailList title="Key features" items={project.keyFeatures} />
          <DetailList title="Challenges" items={project.challenges} />
          <DetailList title="Lessons" items={project.lessons} />
        </div>

        {links.length ? (
          <div className="project-detail__links">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
              >
                {link.label}
                <ExternalLink size={16} aria-hidden="true" />
              </a>
            ))}
          </div>
        ) : null}
        {project.liveUrlStatus !== "live" ? <p className="project-deployment-pending">DEPLOYMENT PENDING</p> : null}

        <nav className="project-navigation" aria-label="Project navigation">
          {previous ? (
            <Link href={`/projects/${previous.slug}`}>
              <ArrowLeft size={19} aria-hidden="true" />
              <span>
                <small>Previous project</small>
                {previous.title}
              </span>
            </Link>
          ) : null}
          {next ? (
            <Link href={`/projects/${next.slug}`}>
              <span>
                <small>Next project</small>
                {next.title}
              </span>
              <ArrowRight size={19} aria-hidden="true" />
            </Link>
          ) : null}
        </nav>
      </PageContainer>
    </main>
  );
}
