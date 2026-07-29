"use client";

import { Clapperboard, LoaderCircle, Search, X } from "lucide-react";
import { useEffect, useState } from "react";
import { createFilm } from "@/app/admin/actions";
import { ArchiveImage } from "@/components/archive/ArchiveImage";
import type { FilmSearchResult } from "@/lib/archive/types";
import {
  Field,
  SelectField,
  TextAreaField,
  ToggleField,
} from "./FormFields";

export function FilmSearchForm({ initialQuery = "" }: { initialQuery?: string }) {
  const [query, setQuery] = useState(initialQuery);
  const [results, setResults] = useState<FilmSearchResult[]>([]);
  const [selected, setSelected] = useState<FilmSearchResult | null>(null);
  const [manual, setManual] = useState(false);
  const [state, setState] = useState<"idle" | "loading" | "details" | "error">("idle");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (manual || query.trim().length < 2) {
      return;
    }
    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      setState("loading");
      setMessage("");
      try {
        const response = await fetch(
          `/api/admin/films/search?q=${encodeURIComponent(query.trim())}`,
          { signal: controller.signal },
        );
        const payload = (await response.json()) as {
          results?: FilmSearchResult[];
          error?: string;
        };
        if (!response.ok) throw new Error(payload.error || "Search failed.");
        setResults(payload.results ?? []);
        setMessage(
          payload.results?.length
            ? ""
            : "No TMDB results found. Try manual entry.",
        );
        setState("idle");
      } catch (error) {
        if (controller.signal.aborted) return;
        setState("error");
        setMessage(error instanceof Error ? error.message : "Film search failed.");
      }
    }, 450);
    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [manual, query]);

  const selectFilm = async (result: FilmSearchResult) => {
    setState("details");
    setMessage("Loading full TMDB details, credits and videos…");
    try {
      const response = await fetch(`/api/admin/films/details/${result.providerId}`);
      const payload = (await response.json()) as {
        result?: FilmSearchResult;
        error?: string;
      };
      if (!response.ok || !payload.result) {
        throw new Error(payload.error || "Film details failed.");
      }
      setSelected(payload.result);
      setMessage("");
      setState("idle");
    } catch (error) {
      setSelected(null);
      setState("error");
      setMessage(error instanceof Error ? error.message : "Film details failed.");
    }
  };

  return (
    <form action={createFilm} className="admin-editor-form">
      <input type="hidden" name="manual" value={manual ? "true" : "false"} />
      <input
        type="hidden"
        name="selectedRecord"
        value={selected ? JSON.stringify(selected) : ""}
      />
      <section className="admin-form-section">
        <div className="admin-form-section__heading">
          <div>
            <p className="eyebrow">TMDB import</p>
            <h2>Search for a film</h2>
            <p>Select the exact film, then review its complete metadata.</p>
          </div>
          <button
            type="button"
            className="admin-mode-toggle"
            onClick={() => {
              setManual((value) => !value);
              setSelected(null);
              setResults([]);
              setMessage("");
              setState("idle");
            }}
          >
            {manual ? "Use TMDB search" : "Use manual fallback"}
          </button>
        </div>
        {!manual ? (
          <>
            <label className="admin-search-input">
              <Search size={18} aria-hidden="true" />
              <span className="sr-only">Search for a film</span>
              <input
                type="search"
                value={query}
                onChange={(event) => {
                  const value = event.target.value;
                  setQuery(value);
                  setSelected(null);
                  if (value.trim().length < 2) {
                    setResults([]);
                    setMessage("");
                    setState("idle");
                  }
                }}
                placeholder="Type a film title"
                autoComplete="off"
              />
              {state === "loading" || state === "details" ? (
                <LoaderCircle className="spin" size={18} aria-label="Loading" />
              ) : null}
            </label>
            <p className={`admin-form-message${state === "error" ? " is-error" : ""}`}>
              {message}
            </p>
            {results.length ? (
              <div className="provider-result-list provider-result-list--films" role="radiogroup" aria-label="Film search results">
                {results.map((film) => {
                  const active = selected?.providerId === film.providerId;
                  return (
                    <button
                      key={film.providerId}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      className={active ? "is-selected" : ""}
                      onClick={() => selectFilm(film)}
                      disabled={state === "details"}
                    >
                      <ArchiveImage
                        src={film.posterUrl ?? null}
                        alt=""
                        fallbackLabel={film.title}
                      />
                      <span>
                        <strong>{film.title}</strong>
                        {film.originalTitle && film.originalTitle !== film.title ? (
                          <small>{film.originalTitle}</small>
                        ) : null}
                        <small>
                          {[film.releaseYear, film.originalLanguage?.toUpperCase()]
                            .filter(Boolean)
                            .join(" · ")}
                        </small>
                        {film.overview ? <small>{film.overview.slice(0, 140)}</small> : null}
                      </span>
                      <i>TMDB</i>
                    </button>
                  );
                })}
              </div>
            ) : null}
            {selected ? (
              <div className="selected-provider-record" role="status">
                <Clapperboard size={18} aria-hidden="true" />
                <span>
                  Selected <strong>{selected.title}</strong>. Full details loaded
                  from TMDB.
                </span>
                <button type="button" onClick={() => setSelected(null)} aria-label="Clear selection">
                  <X size={17} aria-hidden="true" />
                </button>
              </div>
            ) : null}
          </>
        ) : (
          <div className="admin-field-grid">
            <Field label="Title" name="title" required />
            <Field label="Original title" name="originalTitle" />
            <Field label="Release date" name="releaseDate" type="date" />
            <Field label="Release year" name="releaseYear" type="number" min={1888} />
            <Field label="Runtime (minutes)" name="runtime" type="number" min={1} />
            <Field label="Director" name="director" />
            <Field label="Genres" name="genres" placeholder="Comma separated" />
            <Field label="Cast" name="cast" placeholder="Comma separated" />
            <Field label="Countries" name="countries" placeholder="Comma separated" />
            <Field label="Original language" name="originalLanguage" />
            <Field label="Poster URL" name="posterUrl" type="url" />
            <Field label="Backdrop URL" name="backdropUrl" type="url" />
            <Field label="Trailer URL" name="trailerUrl" type="url" />
            <Field label="External URL" name="externalUrl" type="url" />
            <TextAreaField label="Overview" name="overview" />
          </div>
        )}
      </section>
      <PersonalFilmFields />
      <div className="admin-form-submit">
        <p>New records save as drafts unless “Published” is enabled.</p>
        <button type="submit" disabled={!manual && !selected}>Save film</button>
      </div>
    </form>
  );
}

export function PersonalFilmFields() {
  return (
    <section className="admin-form-section">
      <div className="admin-form-section__heading">
        <div>
          <p className="eyebrow">Personal fields</p>
          <h2>Viewing record</h2>
          <p>Personal context remains distinct from TMDB metadata.</p>
        </div>
      </div>
      <div className="admin-field-grid">
        <SelectField label="Watch status" name="watchStatus" defaultValue="planned">
          <option value="planned">Planned</option>
          <option value="watching">Watching</option>
          <option value="completed">Completed</option>
        </SelectField>
        <Field label="Personal rating" name="personalRating" type="number" min={0} max={10} step={0.5} />
        <Field label="Watched" name="watchedAt" type="date" />
        <Field label="Sort order" name="sortOrder" type="number" defaultValue={0} />
        <TextAreaField label="Personal note" name="personalNote" />
      </div>
      <div className="admin-toggle-row">
        <ToggleField label="Featured" name="featured" hint="Use in the featured film composition." />
        <ToggleField label="Published" name="published" hint="Visible on the public Cinema route." />
      </div>
    </section>
  );
}
