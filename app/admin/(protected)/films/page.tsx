import Link from "next/link";
import { Plus, Upload } from "lucide-react";
import { FilmsAdminTable } from "@/components/admin/FilmsAdminTable";
import { getAdminFilms } from "@/lib/archive/queries";

export default async function AdminFilmsPage() {
  const films = await getAdminFilms();
  return (
    <>
      <header className="admin-page-header">
        <div><p className="eyebrow">Content archive</p><h1>Films</h1><p>TMDB snapshots, personal viewing context and publication state.</p></div>
        <div className="admin-header-actions">
          <Link href="/admin/films/new"><Plus size={16} /> Add film</Link>
          <Link href="/admin/films/import-imdb"><Upload size={16} /> Import from IMDb</Link>
        </div>
      </header>
      <FilmsAdminTable films={films} />
    </>
  );
}
