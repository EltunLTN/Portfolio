import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { FilmSearchForm } from "@/components/admin/FilmSearchForm";

export default function NewFilmPage() {
  return (
    <>
      <header className="admin-page-header admin-page-header--compact">
        <div>
          <Link href="/admin/films" className="admin-back-link">
            <ArrowLeft size={15} aria-hidden="true" /> Films
          </Link>
          <p className="eyebrow">Add film</p>
          <h1>Import an exact film record.</h1>
        </div>
      </header>
      <FilmSearchForm />
    </>
  );
}
