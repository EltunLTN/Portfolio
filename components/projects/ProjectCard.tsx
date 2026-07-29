import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project, ProjectPiece } from "@/data/projects";
import { Badge } from "@/components/ui/Badge";

const PIECES: Record<ProjectPiece, string> = {
  king: "♔",
  queen: "♕",
  rook: "♖",
  bishop: "♗",
  knight: "♘",
  pawn: "♙",
};

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card">
      <div className="project-card__meta">
        <span aria-hidden="true">{PIECES[project.piece]}</span>
        <span>{project.coordinate}</span>
        {project.status ? <Badge>{project.status}</Badge> : null}
      </div>
      <div>
        <p className="project-card__category">{project.category[0]}</p>
        <h2>{project.title}</h2>
        <p>{project.summary}</p>
      </div>
      {project.technologies.length ? (
        <ul className="tag-list" aria-label={`${project.title} technologies`}>
          {project.technologies.slice(0, 4).map((technology) => (
            <li key={technology}>{technology}</li>
          ))}
        </ul>
      ) : null}
      <Link
        className="project-card__link"
        href={`/projects/${project.slug}`}
        aria-label={`View ${project.title} case study`}
      >
        View case study
        <ArrowUpRight size={17} aria-hidden="true" />
      </Link>
    </article>
  );
}
