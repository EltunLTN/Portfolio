import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";
import { FilmEditor } from "@/components/admin/FilmEditor";
import { getAdminFilm } from "@/lib/archive/queries";

export default async function EditFilmPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string }>;
}) {
  const { id } = await params;
  const { saved } = await searchParams;
  const film = await getAdminFilm(id);
  if (!film) notFound();
  return (
    <>
      <header className="admin-page-header admin-page-header--compact">
        <div>
          <Link href="/admin/films" className="admin-back-link"><ArrowLeft size={15} /> Films</Link>
          <p className="eyebrow">Edit film</p>
          <h1>{film.title}</h1>
          {saved ? <p className="admin-saved-message" role="status">Changes saved.</p> : null}
        </div>
      </header>
      <FilmEditor film={film} />
    </>
  );
}
