import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ImdbImportWizard } from "@/components/admin/imdb-import/ImdbImportWizard";

export default function ImportImdbPage() {
  return (
    <>
      <header className="admin-page-header admin-page-header--compact">
        <div>
          <Link href="/admin/films" className="admin-back-link">
            <ArrowLeft size={15} /> Films
          </Link>
          <p className="eyebrow">Cinema archive tools</p>
          <h1>Import from IMDb</h1>
          <p>
            Upload a Ratings, Watchlist, Check-ins, or list CSV. IMDb IDs are
            matched to TMDB on the server before anything is written.
          </p>
        </div>
      </header>
      <ImdbImportWizard />
    </>
  );
}
