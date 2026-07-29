"use client";

import Link from "next/link";
import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { ArchiveImage } from "@/components/archive/ArchiveImage";
import type { FilmRecord, WatchStatus } from "@/lib/archive/types";

type SortValue = "recent" | "rating" | "year";
const statusLabels: Record<WatchStatus, string> = {
  planned: "Planned",
  watching: "Watching",
  completed: "Completed",
};

export function CinemaExplorer({ films }: { films: FilmRecord[] }) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<"all" | WatchStatus>("all");
  const [genre, setGenre] = useState("all");
  const [sort, setSort] = useState<SortValue>("recent");
  const genres = useMemo(
    () =>
      [...new Set(films.flatMap((film) => film.genres))]
        .filter(Boolean)
        .sort((a, b) => a.localeCompare(b)),
    [films],
  );
  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return films
      .filter(
        (film) =>
          (!needle ||
            film.title.toLowerCase().includes(needle) ||
            film.director?.toLowerCase().includes(needle)) &&
          (status === "all" || film.watchStatus === status) &&
          (genre === "all" || film.genres.includes(genre)),
      )
      .sort((a, b) => {
        if (sort === "rating")
          return (b.personalRating ?? -1) - (a.personalRating ?? -1);
        if (sort === "year") return (b.releaseYear ?? 0) - (a.releaseYear ?? 0);
        return b.createdAt.localeCompare(a.createdAt);
      });
  }, [films, genre, query, sort, status]);
  const featured = filtered.filter((film) => film.featured);

  return (
    <>
      <div className="archive-toolbar archive-toolbar--cinema">
        <label className="archive-search">
          <Search size={18} aria-hidden="true" />
          <span className="sr-only">Search films</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search title or director"
          />
        </label>
        <label>
          <span>Genre</span>
          <select value={genre} onChange={(event) => setGenre(event.target.value)}>
            <option value="all">All genres</option>
            {genres.map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span>Status</span>
          <select
            value={status}
            onChange={(event) =>
              setStatus(event.target.value as "all" | WatchStatus)
            }
          >
            <option value="all">All statuses</option>
            {Object.entries(statusLabels).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span>Sort</span>
          <select
            value={sort}
            onChange={(event) => setSort(event.target.value as SortValue)}
          >
            <option value="recent">Recently added</option>
            <option value="rating">Personal rating</option>
            <option value="year">Release year</option>
          </select>
        </label>
      </div>

      {featured.length ? (
        <section className="cinema-featured">
          <div className="archive-section-heading">
            <p>Featured films</p>
            <span>{featured.length} selected</span>
          </div>
          <FilmGrid films={featured} featured />
        </section>
      ) : null}
      <section className="archive-collection">
        <div className="archive-section-heading">
          <p>All films</p>
          <span>{filtered.length} shown</span>
        </div>
        {filtered.length ? (
          <FilmGrid films={filtered} />
        ) : (
          <div className="archive-empty archive-empty--dark">
            <h2>No films match this frame.</h2>
            <p>Adjust the search or filters to see another part of the archive.</p>
          </div>
        )}
      </section>
    </>
  );
}

function FilmGrid({
  films,
  featured = false,
}: {
  films: FilmRecord[];
  featured?: boolean;
}) {
  return (
    <div className={`film-grid${featured ? " film-grid--featured" : ""}`}>
      {films.map((film) => (
        <article className="film-card" key={film.id}>
          <Link href={`/about/cinema/${film.slug}`}>
            <ArchiveImage
              src={featured ? film.backdropUrl ?? film.posterUrl : film.posterUrl}
              alt={`${film.title} artwork`}
              className="film-card__image"
              fallbackLabel={film.title}
            />
            <span className="film-card__frame" aria-hidden="true" />
          </Link>
          <div className="film-card__copy">
            <div>
              <span>{film.releaseYear ?? "Year unknown"}</span>
              <span>{statusLabels[film.watchStatus]}</span>
            </div>
            <h2>{film.title}</h2>
            {film.genres.length ? <p>{film.genres.slice(0, 3).join(" / ")}</p> : null}
            <div>
              {film.personalRating !== null ? (
                <span>Personal · {film.personalRating}/10</span>
              ) : null}
              <Link href={`/about/cinema/${film.slug}`}>View film</Link>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
