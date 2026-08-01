import Link from "next/link";
import { PROJECTS } from "@/data/projects";
import { PageContainer } from "@/components/layout/PageContainer";
import { Button } from "@/components/ui/Button";

export function FeaturedProjects() {
  const featured = PROJECTS.filter((project) => project.featured).slice(0, 3);

  return (
    <section className="home-projects" aria-labelledby="featured-title">
      <PageContainer>
        <header className="home-section-heading home-section-heading--projects">
          <p className="home-section-index">04 / Selected systems</p>
          <div>
            <p className="home-kicker">Evidence, not decoration</p>
            <h2 id="featured-title">Ideas made testable.</h2>
          </div>
          <Button href="/projects" variant="text">
            View the complete archive
          </Button>
        </header>

        <div className="project-showcase">
          {featured.map((project, index) => (
            <Link
              className="project-exhibit"
              data-project={project.id}
              href={`/projects/${project.slug}`}
              key={project.slug}
            >
              <span className="project-exhibit__index">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="project-exhibit__visual" aria-hidden="true">
                <i />
                <i />
                <i />
                <strong>{project.coordinate}</strong>
              </div>
              <div className="project-exhibit__body">
                <div className="project-exhibit__meta">
                  <span>{project.category.slice(0, 2).join(" / ")}</span>
                  <span>{project.status ?? "Experiment"}</span>
                </div>
                <h3>{project.title}</h3>
                <p>{project.summary}</p>
                <span className="project-exhibit__action">View project ↗</span>
              </div>
            </Link>
          ))}
        </div>
      </PageContainer>
    </section>
  );
}
