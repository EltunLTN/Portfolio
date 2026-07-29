import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { CinemaExplorer } from "@/components/cinema/CinemaExplorer";
import { PageContainer } from "@/components/layout/PageContainer";
import {
  databaseErrorMessage,
  getPublicFilms,
} from "@/lib/archive/queries";
import type { FilmRecord } from "@/lib/archive/types";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "The Cinema Archive",
  description: "Films, visual ideas and stories that remained.",
};

export default async function CinemaPage() {
  let films: FilmRecord[] = [];
  let error: string | null = null;
  try {
    films = await getPublicFilms();
  } catch (caught) {
    error = databaseErrorMessage(caught);
  }
  return (
    <main id="main-content" className="cinema-page">
      <div className="cinema-projector" aria-hidden="true" />
      <PageContainer className="archive-page-header archive-page-header--cinema">
        <Link href="/about" className="archive-return">
          <ArrowLeft size={16} aria-hidden="true" /> About archives
        </Link>
        <div>
          <p className="eyebrow">The Cinema Archive</p>
          <h1>Films, visual ideas and stories that remained.</h1>
        </div>
        <p className="cinema-reel-count">
          <span>{films.length}</span> published frames
        </p>
      </PageContainer>
      <PageContainer className="archive-body">
        {error ? (
          <div className="archive-empty archive-empty--dark" role="status">
            <h2>The projector is temporarily off.</h2>
            <p>{error}</p>
          </div>
        ) : films.length ? (
          <CinemaExplorer films={films} />
        ) : (
          <div className="archive-empty archive-empty--dark">
            <h2>The first screening is waiting.</h2>
            <p>Published films will appear here after they are added by the owner.</p>
          </div>
        )}
        <p className="tmdb-attribution">
          Film metadata and images may be supplied by TMDB. This product uses
          the TMDB API but is not endorsed or certified by TMDB.
        </p>
      </PageContainer>
    </main>
  );
}
