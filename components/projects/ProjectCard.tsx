import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { CSSProperties } from "react";
import type { Project } from "@/data/projects";
import { Badge } from "@/components/ui/Badge";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link className="project-card" href={`/projects/${project.slug}`} aria-label={`View ${project.title} project`}>
      <div className="project-card__cover" aria-hidden="true" style={{ "--project-seed": project.coordinate } as CSSProperties}>
        <span>{project.shortTitle}</span>
      </div>
      <div className="project-card__meta"><span>{project.coordinate}</span><Badge>{project.status}</Badge></div>
      <div><p className="project-card__category">{project.category[0]}</p><h2>{project.title}</h2><p>{project.summary}</p></div>
      {project.technologies.length ? <ul className="tag-list" aria-label={`${project.title} technologies`}>{project.technologies.slice(0, 4).map((technology) => <li key={technology}>{technology}</li>)}</ul> : null}
      <span className="project-card__link">VIEW PROJECT <ArrowUpRight size={17} aria-hidden="true" /></span>
    </Link>
  );
}
