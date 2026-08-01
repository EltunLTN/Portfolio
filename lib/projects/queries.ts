import { asc, desc, eq } from "drizzle-orm";
import { getDb } from "@/db";
import { projects, type ProjectRecord } from "@/db/schema";
import { PROJECTS, type Project, type ProjectCategory } from "@/data/projects";

function categories(record: ProjectRecord): ProjectCategory[] {
  const stack = [...record.technologies, ...record.topics].join(" ").toLowerCase();
  const values: ProjectCategory[] = [];
  if (/scikit|random forest|tensorflow|machine learning|model/.test(stack)) values.push("Machine Learning");
  if (/opencv|mediapipe|vision/.test(stack)) values.push("Computer Vision");
  if (/react|next|django|flask|fastapi/.test(stack)) values.push("Full-Stack");
  if (/fastapi|flask|django|sqlite|postgres/.test(stack)) values.push("Backend");
  if (/pandas|numpy|sql|data|matplotlib/.test(stack)) values.push("Data");
  return values.length ? [...new Set(values)] : ["AI Engineering"];
}

export function projectRecordToView(record: ProjectRecord): Project {
  const fallback = PROJECTS.find((project) => project.id === record.id || project.slug === record.slug);
  return {
    id: record.id, slug: record.slug, title: record.title, shortTitle: fallback?.shortTitle ?? record.title,
    featured: record.featured, coordinate: fallback?.coordinate ?? record.githubRepo.slice(0, 4).toUpperCase(),
    category: categories(record), status: fallback?.status ?? "In Development",
    summary: record.shortDescription ?? fallback?.summary ?? "Repository metadata is still being reviewed.",
    problem: record.problem ?? fallback?.problem ?? "Problem statement pending owner review.",
    solution: record.solution ?? fallback?.solution ?? "Approach pending owner review.",
    role: record.role ?? fallback?.role ?? "Owner review pending.",
    architecture: fallback?.architecture ?? [], technologies: record.technologies,
    machineLearning: fallback?.machineLearning ?? [], keyFeatures: record.keyFeatures,
    challenges: record.challenges, lessons: record.lessons, githubUrl: record.githubUrl,
    liveUrl: record.liveUrl ?? "", liveUrlStatus: record.liveUrlStatus,
    coverUrl: record.coverUrl ?? undefined, screenshots: record.screenshots, metadataComplete: record.metadataComplete,
  };
}

export async function getPublicProjects(): Promise<Project[]> {
  const records = await getDb().select().from(projects).where(eq(projects.published, true)).orderBy(desc(projects.featured), asc(projects.sortOrder));
  return records.map(projectRecordToView);
}

export async function getPublicProjectBySlug(slug: string): Promise<Project | null> {
  const [record] = await getDb().select().from(projects).where(eq(projects.slug, slug)).limit(1);
  return record?.published ? projectRecordToView(record) : null;
}
