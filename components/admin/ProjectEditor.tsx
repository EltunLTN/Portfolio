import type { ProjectRecord } from "@/db/schema";
import { saveProject } from "@/app/admin/project-actions";

export function ProjectEditor({ project }: { project?: ProjectRecord }) {
  const lines = (values?: string[]) => values?.join("\n") ?? "";
  return <form action={saveProject} className="admin-editor-form"><input type="hidden" name="id" value={project?.id ?? ""} />
    <section className="admin-form-section"><div className="admin-form-section__heading"><div><p className="eyebrow">Editorial record</p><h2>Project identity</h2></div></div><div className="admin-field-grid">
      <label className="admin-field"><span>Title</span><input name="title" defaultValue={project?.title ?? ""} required maxLength={120} /></label>
      <label className="admin-field"><span>Slug</span><input name="slug" defaultValue={project?.slug ?? ""} /></label>
      <label className="admin-field"><span>GitHub owner</span><input name="githubOwner" defaultValue={project?.githubOwner ?? "EltunLTN"} required /></label>
      <label className="admin-field"><span>GitHub repository</span><input name="githubRepo" defaultValue={project?.githubRepo ?? ""} required /></label>
      <label className="admin-field admin-field--wide"><span>One-sentence summary</span><textarea name="shortDescription" rows={3} defaultValue={project?.shortDescription ?? ""} /></label>
      <label className="admin-field admin-field--wide"><span>The problem</span><textarea name="problem" rows={5} defaultValue={project?.problem ?? ""} /></label>
      <label className="admin-field admin-field--wide"><span>The approach</span><textarea name="solution" rows={5} defaultValue={project?.solution ?? ""} /></label>
      <label className="admin-field admin-field--wide"><span>My role</span><textarea name="role" rows={4} defaultValue={project?.role ?? ""} /></label>
      {(["keyFeatures","technologies","challenges","lessons"] as const).map((name) => <label key={name} className="admin-field"><span>{name.replace(/([A-Z])/g," $1")}</span><textarea name={name} rows={6} defaultValue={lines(project?.[name])} placeholder="One item per line" /></label>)}
      <label className="admin-field"><span>Proposed live URL (admin only)</span><input name="proposedLiveUrl" type="url" defaultValue={project?.proposedLiveUrl ?? ""} /></label>
      <label className="admin-field"><span>Confirmed live HTTPS URL</span><input name="liveUrl" type="url" defaultValue={project?.liveUrl ?? ""} /></label>
      <label className="admin-field"><span>Sort order</span><input name="sortOrder" type="number" defaultValue={project?.sortOrder ?? 0} /></label>
    </div><div className="admin-toggle-row"><label><input name="featured" type="checkbox" defaultChecked={project?.featured ?? false} /> Featured</label><label><input name="published" type="checkbox" defaultChecked={project?.published ?? false} /> Published</label></div></section>
    <div className="admin-form-submit"><p>Public live action stays disabled until a confirmed HTTPS URL is saved.</p><button type="submit">SAVE PROJECT</button></div>
  </form>;
}
