"use client";

import { BookOpen, LoaderCircle, Search, X } from "lucide-react";
import { useEffect, useState } from "react";
import { createBook } from "@/app/admin/actions";
import { ArchiveImage } from "@/components/archive/ArchiveImage";
import type { BookSearchResult } from "@/lib/archive/types";
import {
  Field,
  SelectField,
  TextAreaField,
  ToggleField,
} from "./FormFields";

export function BookSearchForm() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<BookSearchResult[]>([]);
  const [selected, setSelected] = useState<BookSearchResult | null>(null);
  const [manual, setManual] = useState(false);
  const [state, setState] = useState<"idle" | "loading" | "error">("idle");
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
          `/api/admin/books/search?q=${encodeURIComponent(query.trim())}`,
          { signal: controller.signal },
        );
        const payload = (await response.json()) as {
          results?: BookSearchResult[];
          warnings?: string[];
          error?: string;
        };
        if (!response.ok) throw new Error(payload.error || "Search failed.");
        setResults(payload.results ?? []);
        setMessage(
          payload.warnings?.join(" ") ||
            (payload.results?.length ? "" : "No provider results found. Try manual entry."),
        );
        setState("idle");
      } catch (error) {
        if (controller.signal.aborted) return;
        setState("error");
        setMessage(error instanceof Error ? error.message : "Book search failed.");
      }
    }, 450);
    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [manual, query]);

  return (
    <form action={createBook} className="admin-editor-form">
      <input type="hidden" name="manual" value={manual ? "true" : "false"} />
      <input
        type="hidden"
        name="selectedRecord"
        value={selected ? JSON.stringify(selected) : ""}
      />
      <section className="admin-form-section">
        <div className="admin-form-section__heading">
          <div>
            <p className="eyebrow">Provider import</p>
            <h2>Search for a book</h2>
            <p>Select the exact edition or work before saving.</p>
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
            {manual ? "Use provider search" : "Use manual fallback"}
          </button>
        </div>
        {!manual ? (
          <>
            <label className="admin-search-input">
              <Search size={18} aria-hidden="true" />
              <span className="sr-only">Search for a book</span>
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
                placeholder="Type a title, author or ISBN"
                autoComplete="off"
              />
              {state === "loading" ? (
                <LoaderCircle className="spin" size={18} aria-label="Searching" />
              ) : null}
            </label>
            <p className={`admin-form-message${state === "error" ? " is-error" : ""}`}>
              {message}
            </p>
            {results.length ? (
              <div className="provider-result-list" role="radiogroup" aria-label="Book search results">
                {results.map((book) => {
                  const active =
                    selected?.provider === book.provider &&
                    selected.providerId === book.providerId;
                  return (
                    <button
                      key={`${book.provider}:${book.providerId}`}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      className={active ? "is-selected" : ""}
                      onClick={() => setSelected(book)}
                    >
                      <ArchiveImage
                        src={book.thumbnailUrl ?? book.coverUrl ?? null}
                        alt=""
                        fallbackLabel={book.title}
                      />
                      <span>
                        <strong>{book.title}</strong>
                        {book.subtitle ? <small>{book.subtitle}</small> : null}
                        <small>
                          {book.authors.join(", ") || "Author unavailable"}
                        </small>
                        <small>
                          {[book.publishedDate?.slice(0, 4), book.language?.toUpperCase(), book.isbn13 ?? book.isbn10]
                            .filter(Boolean)
                            .join(" · ")}
                        </small>
                      </span>
                      <i>{book.provider === "google-books" ? "Google Books" : "Open Library"}</i>
                    </button>
                  );
                })}
              </div>
            ) : null}
            {selected ? (
              <div className="selected-provider-record" role="status">
                <BookOpen size={18} aria-hidden="true" />
                <span>
                  Selected <strong>{selected.title}</strong> from{" "}
                  {selected.provider === "google-books" ? "Google Books" : "Open Library"}.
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
            <Field label="Subtitle" name="subtitle" />
            <Field label="Authors" name="authors" placeholder="Comma separated" />
            <Field label="Published date" name="publishedDate" />
            <Field label="Publisher" name="publisher" />
            <Field label="Page count" name="pageCount" type="number" min={1} />
            <Field label="Language" name="language" />
            <Field label="ISBN-10" name="isbn10" />
            <Field label="ISBN-13" name="isbn13" />
            <Field label="Categories" name="categories" placeholder="Comma separated" />
            <Field label="Cover URL" name="coverUrl" type="url" />
            <Field label="Thumbnail URL" name="thumbnailUrl" type="url" />
            <Field label="Preview URL" name="previewUrl" type="url" />
            <Field label="Information URL" name="infoUrl" type="url" />
            <TextAreaField label="Description" name="description" />
          </div>
        )}
      </section>
      <PersonalBookFields />
      <div className="admin-form-submit">
        <p>New records save as drafts unless “Published” is enabled.</p>
        <button type="submit" disabled={!manual && !selected}>
          Save book
        </button>
      </div>
    </form>
  );
}

export function PersonalBookFields() {
  return (
    <section className="admin-form-section">
      <div className="admin-form-section__heading">
        <div>
          <p className="eyebrow">Personal fields</p>
          <h2>Reading record</h2>
          <p>All personal context is optional.</p>
        </div>
      </div>
      <div className="admin-field-grid">
        <SelectField label="Reading status" name="readingStatus" defaultValue="planned">
          <option value="planned">Planned</option>
          <option value="reading">Reading</option>
          <option value="completed">Completed</option>
          <option value="paused">Paused</option>
        </SelectField>
        <Field label="Personal rating" name="personalRating" type="number" min={0} max={10} step={0.5} />
        <Field label="Started" name="startedAt" type="date" />
        <Field label="Completed" name="completedAt" type="date" />
        <Field label="Sort order" name="sortOrder" type="number" defaultValue={0} />
        <TextAreaField label="Personal note" name="personalNote" />
        <TextAreaField label="Favourite quote" name="favouriteQuote" rows={3} />
      </div>
      <div className="admin-toggle-row">
        <ToggleField label="Featured" name="featured" hint="Show on the featured shelf." />
        <ToggleField label="Published" name="published" hint="Visible on the public Library route." />
      </div>
    </section>
  );
}
