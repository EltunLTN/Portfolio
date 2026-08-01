import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Play,
} from "lucide-react";
import { ArchiveImage } from "@/components/archive/ArchiveImage";
import type { FilmRecord } from "@/lib/archive/types";

const statusLabels = {
  planned: "Planned",
  watching: "Watching",
  completed: "Completed",
} as const;

export function FilmDetail({
  film,
  previous,
  next,
}: {
  film: FilmRecord;
  previous: FilmRecord | null;
  next: FilmRecord | null;
}) {
  return (
    <main id="main-content" className="cinema-page film-detail-page">
      <div className="film-detail__backdrop" aria-hidden="true">
        <ArchiveImage
          src={film.backdropUrl}
          alt=""
          className="film-detail__backdrop-image"
          fallbackLabel={film.title}
          priority
          sizes="100vw"
        />
      </div>
      <div className="page-container film-detail">
        <Link href="/about/cinema" className="archive-return">
          <ArrowLeft size={16} aria-hidden="true" /> Return to the Cinema Archive
        </Link>
        <article className="film-detail__hero">
          <ArchiveImage
            src={film.posterUrl}
            alt={`Poster for ${film.title}`}
            className="film-detail__poster"
          fallbackLabel={film.title}
          priority
          sizes="(max-width: 720px) 70vw, 31vw"
          />
          <div className="film-detail__copy">
            <div className="film-detail__status">
              <span>{statusLabels[film.watchStatus]}</span>
              {film.releaseYear ? <span>{film.releaseYear}</span> : null}
            </div>
            <h1>{film.title}</h1>
            {film.originalTitle && film.originalTitle !== film.title ? (
              <p className="film-detail__original">{film.originalTitle}</p>
            ) : null}
            <ul className="film-detail__metadata">
              {film.runtime ? <li>{film.runtime} minutes</li> : null}
              {film.director ? <li>Directed by {film.director}</li> : null}
              {film.originalLanguage ? (
                <li>{film.originalLanguage.toUpperCase()}</li>
              ) : null}
            </ul>
            {film.genres.length ? (
              <div className="archive-tag-list">
                {film.genres.map((genre) => (
                  <span key={genre}>{genre}</span>
                ))}
              </div>
            ) : null}
            <div className="film-detail__ratings">
              {film.personalRating !== null ? (
                <div>
                  <span>{film.personalRating}/10</span>
                  <small>Personal rating</small>
                </div>
              ) : null}
              {film.tmdbRating !== null ? (
                <div>
                  <span>{film.tmdbRating.toFixed(1)}/10</span>
                  <small>TMDB community rating</small>
                </div>
              ) : null}
            </div>
            {film.overview ? (
              <section>
                <h2>Overview</h2>
                <p>{film.overview}</p>
              </section>
            ) : null}
            {film.personalNote ? (
              <section className="personal-note">
                <h2>Personal note</h2>
                <p>{film.personalNote}</p>
              </section>
            ) : null}
            {film.cast.length ? (
              <section>
                <h2>Selected cast</h2>
                <p>{film.cast.join(" · ")}</p>
              </section>
            ) : null}
            {film.countries.length ? (
              <p className="film-detail__countries">{film.countries.join(" / ")}</p>
            ) : null}
            <div className="detail-external-links">
              {film.trailerUrl ? (
                <a href={film.trailerUrl} target="_blank" rel="noreferrer">
                  <Play size={15} aria-hidden="true" /> Open trailer
                </a>
              ) : null}
              {film.externalUrl ? (
                <a href={film.externalUrl} target="_blank" rel="noreferrer">
                  TMDB information <ExternalLink size={15} aria-hidden="true" />
                </a>
              ) : null}
            </div>
          </div>
        </article>
        <nav className="archive-neighbour-nav" aria-label="Cinema navigation">
          {previous ? (
            <Link href={`/about/cinema/${previous.slug}`}>
              <ArrowLeft size={18} aria-hidden="true" />
              <span>
                <small>Previous film</small>
                {previous.title}
              </span>
            </Link>
          ) : <span />}
          {next ? (
            <Link href={`/about/cinema/${next.slug}`}>
              <span>
                <small>Next film</small>
                {next.title}
              </span>
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          ) : <span />}
        </nav>
        <p className="tmdb-attribution">
          This product uses the TMDB API but is not endorsed or certified by TMDB.
        </p>
      </div>
    </main>
  );
}
