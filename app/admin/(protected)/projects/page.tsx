import Link from "next/link";
import { asc, desc } from "drizzle-orm";
import { getDb } from "@/db";
import { projects, type ProjectRecord } from "@/db/schema";
import { syncAllProjectsFromGithub, syncProjectFromGithub } from "@/app/admin/project-actions";

export const dynamic = "force-dynamic";
export default async function ProjectsAdminPage() {
  let records: ProjectRecord[] = [];
  try { records = await getDb().select().from(projects).orderBy(desc(projects.featured), asc(projects.sortOrder)); } catch { records = []; }
  return <><header className="admin-page-header"><div><p className="eyebrow">Project archive</p><h1>Projects</h1><p>Editorial fields stay yours; GitHub sync refreshes repository metadata only.</p></div><div><form action={syncAllProjectsFromGithub}><button type="submit">SYNC ALL PROJECTS</button></form><Link href="/admin/projects/import-github">IMPORT GITHUB</Link><Link href="/admin/projects/new">NEW PROJECT</Link></div></header>
    <div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>Project</th><th>Repository</th><th>Live state</th><th>Visibility</th><th>Actions</th></tr></thead><tbody>{records.map((project) => <tr key={project.id}><td><strong>{project.title}</strong><small>{project.slug}</small></td><td>{project.githubOwner}/{project.githubRepo}<small>{project.lastSyncedAt ? `Synced ${project.lastSyncedAt.slice(0,10)}` : "Not synced"}</small></td><td>{project.liveUrlStatus === "live" ? "LIVE" : "DEPLOYMENT PENDING"}</td><td>{project.published ? "Published" : "Draft"}</td><td><Link href={`/admin/projects/${project.id}/edit`}>Edit</Link><form action={syncProjectFromGithub}><input type="hidden" name="id" value={project.id} /><button type="submit">Sync</button></form></td></tr>)}</tbody></table>{records.length ? null : <p className="admin-empty">Project migration has not been applied yet.</p>}</div>
  </>;
}
