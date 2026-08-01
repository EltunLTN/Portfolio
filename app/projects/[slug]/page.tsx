import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProjectBySlug, PROJECTS } from "@/data/projects";
import { ProjectDetail } from "@/components/projects/ProjectDetail";
import { getPublicProjectBySlug } from "@/lib/projects/queries";

export const dynamic = "force-dynamic";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  let project = getProjectBySlug(slug);
  try { project = (await getPublicProjectBySlug(slug)) ?? project; } catch { /* Migration-safe verified fallback. */ }
  if (!project) return { title: "Project not found" };
  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  let project = getProjectBySlug(slug);
  try { project = (await getPublicProjectBySlug(slug)) ?? project; } catch { /* Migration-safe verified fallback. */ }
  if (!project) notFound();
  return <ProjectDetail project={project} />;
}
