"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getDb } from "@/db";
import { projects } from "@/db/schema";
import { requireOwnerMutation } from "@/lib/auth/owner";
import { slugify } from "@/lib/archive/slug";

const text = (data: FormData, name: string) => String(data.get(name) ?? "").replace(/\0/g, "").trim();
const list = (data: FormData, name: string) => text(data, name).split(/\r?\n|,/).map((value) => value.trim()).filter(Boolean).slice(0, 30);
function httpsUrl(value: string): string | null { if (!value) return null; try { const url = new URL(value); return url.protocol === "https:" ? url.toString() : null; } catch { return null; } }
function revalidateProject(slug: string) { for (const path of ["/projects", `/projects/${slug}`, "/admin/projects"]) revalidatePath(path); }

export async function saveProject(formData: FormData) {
  await requireOwnerMutation();
  const id = text(formData, "id") || crypto.randomUUID();
  const title = text(formData, "title").slice(0, 120);
  const owner = text(formData, "githubOwner") || "EltunLTN";
  const repo = text(formData, "githubRepo");
  if (!title || !repo) throw new Error("Title and GitHub repository are required.");
  const slug = slugify(text(formData, "slug") || title);
  const liveUrl = httpsUrl(text(formData, "liveUrl"));
  const now = new Date().toISOString();
  await getDb().insert(projects).values({
    id, slug, title, shortDescription: text(formData, "shortDescription").slice(0, 320) || null,
    problem: text(formData, "problem").slice(0, 3000) || null, solution: text(formData, "solution").slice(0, 3000) || null,
    role: text(formData, "role").slice(0, 1200) || null, keyFeatures: list(formData, "keyFeatures"), technologies: list(formData, "technologies"),
    challenges: list(formData, "challenges"), lessons: list(formData, "lessons"), githubOwner: owner, githubRepo: repo,
    githubUrl: `https://github.com/${owner}/${repo}`, liveUrl, proposedLiveUrl: httpsUrl(text(formData, "proposedLiveUrl")),
    liveUrlStatus: liveUrl ? "live" : "pending", featured: formData.get("featured") === "on", published: formData.get("published") === "on",
    sortOrder: Number(text(formData, "sortOrder")) || 0, createdAt: now, updatedAt: now,
  }).onConflictDoUpdate({ target: projects.id, set: {
    slug, title, shortDescription: text(formData, "shortDescription").slice(0, 320) || null,
    problem: text(formData, "problem").slice(0, 3000) || null, solution: text(formData, "solution").slice(0, 3000) || null,
    role: text(formData, "role").slice(0, 1200) || null, keyFeatures: list(formData, "keyFeatures"), technologies: list(formData, "technologies"),
    challenges: list(formData, "challenges"), lessons: list(formData, "lessons"), githubOwner: owner, githubRepo: repo,
    githubUrl: `https://github.com/${owner}/${repo}`, liveUrl, proposedLiveUrl: httpsUrl(text(formData, "proposedLiveUrl")),
    liveUrlStatus: liveUrl ? "live" : "pending", featured: formData.get("featured") === "on", published: formData.get("published") === "on",
    sortOrder: Number(text(formData, "sortOrder")) || 0, updatedAt: now,
  }});
  revalidateProject(slug);
  redirect(`/admin/projects/${id}/edit`);
}

async function githubJson(path: string) {
  const headers: HeadersInit = { Accept: "application/vnd.github+json", "User-Agent": "PROBABIL-portfolio" };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const response = await fetch(`https://api.github.com${path}`, { headers, signal: AbortSignal.timeout(15_000) });
  if (!response.ok) throw new Error(`GitHub metadata request failed (${response.status}).`);
  return response.json() as Promise<Record<string, unknown>>;
}

export async function importGithubProject(formData: FormData) {
  await requireOwnerMutation();
  const owner = text(formData, "githubOwner") || "EltunLTN";
  const repo = text(formData, "githubRepo");
  if (!/^[A-Za-z0-9_.-]+$/.test(owner) || !/^[A-Za-z0-9_.-]+$/.test(repo)) throw new Error("Invalid GitHub repository.");
  const metadata = await githubJson(`/repos/${owner}/${repo}`);
  const id = `github-${String(metadata.id)}`;
  const title = String(metadata.name ?? repo);
  const now = new Date().toISOString();
  await getDb().insert(projects).values({ id, slug: slugify(title), title, shortDescription: typeof metadata.description === "string" ? metadata.description : null,
    githubOwner: owner, githubRepo: repo, githubRepoId: String(metadata.id), githubUrl: String(metadata.html_url ?? `https://github.com/${owner}/${repo}`),
    defaultBranch: String(metadata.default_branch ?? "main"), licence: typeof (metadata.license as Record<string, unknown> | null)?.spdx_id === "string" ? String((metadata.license as Record<string, unknown>).spdx_id) : null,
    stars: Number(metadata.stargazers_count) || 0, forks: Number(metadata.forks_count) || 0, metadataComplete: true, published: false, createdAt: now, updatedAt: now, lastSyncedAt: now,
  }).onConflictDoNothing();
  revalidateProject(slugify(title));
  redirect(`/admin/projects/${id}/edit`);
}

export async function syncProjectFromGithub(formData: FormData) {
  await requireOwnerMutation();
  const id = text(formData, "id");
  const [project] = await getDb().select().from(projects).where(eq(projects.id, id)).limit(1);
  if (!project) throw new Error("Project not found.");
  const metadata = await githubJson(`/repos/${project.githubOwner}/${project.githubRepo}`);
  const languages = await githubJson(`/repos/${project.githubOwner}/${project.githubRepo}/languages`);
  const now = new Date().toISOString();
  await getDb().update(projects).set({ githubRepoId: String(metadata.id), githubUrl: String(metadata.html_url ?? project.githubUrl),
    languages: Object.keys(languages), topics: Array.isArray(metadata.topics) ? metadata.topics.filter((value): value is string => typeof value === "string") : project.topics,
    defaultBranch: String(metadata.default_branch ?? project.defaultBranch ?? "main"), licence: typeof (metadata.license as Record<string, unknown> | null)?.spdx_id === "string" ? String((metadata.license as Record<string, unknown>).spdx_id) : project.licence,
    stars: Number(metadata.stargazers_count) || 0, forks: Number(metadata.forks_count) || 0, githubUpdatedAt: typeof metadata.updated_at === "string" ? metadata.updated_at : null,
    lastSyncedAt: now, metadataComplete: true, updatedAt: now,
  }).where(eq(projects.id, id));
  revalidateProject(project.slug);
}

export async function syncAllProjectsFromGithub() {
  await requireOwnerMutation();
  const records = await getDb().select().from(projects);
  const now = new Date().toISOString();
  for (const project of records) {
    try {
      const [metadata, languages] = await Promise.all([
        githubJson(`/repos/${project.githubOwner}/${project.githubRepo}`),
        githubJson(`/repos/${project.githubOwner}/${project.githubRepo}/languages`),
      ]);
      await getDb().update(projects).set({
        githubRepoId: String(metadata.id),
        githubUrl: String(metadata.html_url ?? project.githubUrl),
        languages: Object.keys(languages),
        topics: Array.isArray(metadata.topics) ? metadata.topics.filter((value): value is string => typeof value === "string") : project.topics,
        defaultBranch: String(metadata.default_branch ?? project.defaultBranch ?? "main"),
        licence: typeof (metadata.license as Record<string, unknown> | null)?.spdx_id === "string" ? String((metadata.license as Record<string, unknown>).spdx_id) : project.licence,
        stars: Number(metadata.stargazers_count) || 0,
        forks: Number(metadata.forks_count) || 0,
        githubUpdatedAt: typeof metadata.updated_at === "string" ? metadata.updated_at : null,
        lastSyncedAt: now,
        metadataComplete: true,
        updatedAt: now,
      }).where(eq(projects.id, project.id));
    } catch (error) {
      console.error("PROJECT_SYNC_FAILED", project.id, error instanceof Error ? error.message : "unknown");
    }
  }
  revalidatePath("/projects");
  revalidatePath("/admin/projects");
}
