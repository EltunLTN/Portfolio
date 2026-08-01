import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import { getDb } from "@/db";
import { projects } from "@/db/schema";
import { ProjectEditor } from "@/components/admin/ProjectEditor";
import { syncProjectFromGithub } from "@/app/admin/project-actions";

export const dynamic = "force-dynamic";
export default async function EditProjectPage({ params }: { params: Promise<{ id: string }> }) { const { id } = await params; const [project] = await getDb().select().from(projects).where(eq(projects.id,id)).limit(1); if (!project) notFound(); return <><header className="admin-page-header"><div><p className="eyebrow">Project archive</p><h1>Edit {project.title}</h1></div><form action={syncProjectFromGithub}><input type="hidden" name="id" value={project.id} /><button type="submit">SYNC FROM GITHUB</button></form></header><ProjectEditor project={project} /></>; }

