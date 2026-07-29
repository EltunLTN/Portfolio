"use client";

import Link from "next/link";
import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import type { BookRecord, BookStatus } from "@/lib/archive/types";
import { BookCover } from "./BookCover";

type SortValue = "recent" | "title" | "rating";
const statusLabels: Record<BookStatus, string> = {
  planned: "Planned",
  reading: "Reading",
  completed: "Completed",
  paused: "Paused",
};

export function LibraryExplorer({ books }: { books: BookRecord[] }) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<"all" | BookStatus>("all");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState<SortValue>("recent");
  const categories = useMemo(
    () =>
      [...new Set(books.flatMap((book) => book.categories))]
        .filter(Boolean)
        .sort((a, b) => a.localeCompare(b)),
    [books],
  );
  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return books
      .filter(
        (book) =>
          (!needle ||
            book.title.toLowerCase().includes(needle) ||
            book.authors.some((author) =>
              author.toLowerCase().includes(needle),
            )) &&
          (status === "all" || book.readingStatus === status) &&
          (category === "all" || book.categories.includes(category)),
      )
      .sort((a, b) => {
        if (sort === "title") return a.title.localeCompare(b.title);
        if (sort === "rating")
          return (b.personalRating ?? -1) - (a.personalRating ?? -1);
        return b.createdAt.localeCompare(a.createdAt);
      });
  }, [books, category, query, sort, status]);
  const featured = filtered.filter((book) => book.featured);

  return (
    <>
      <div className="archive-toolbar archive-toolbar--library">
        <label className="archive-search">
          <Search size={18} aria-hidden="true" />
          <span className="sr-only">Search books</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search title or author"
          />
        </label>
        <label>
          <span>Status</span>
          <select
            value={status}
            onChange={(event) =>
              setStatus(event.target.value as "all" | BookStatus)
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
          <span>Category</span>
          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            <option value="all">All categories</option>
            {categories.map((value) => (
              <option key={value} value={value}>
                {value}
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
            <option value="title">Title</option>
            <option value="rating">Personal rating</option>
          </select>
        </label>
      </div>

      {featured.length ? (
        <section className="archive-collection archive-collection--featured">
          <div className="archive-section-heading">
            <p>Featured shelf</p>
            <span>{featured.length} selected</span>
          </div>
          <BookGrid books={featured} />
        </section>
      ) : null}

      <section className="archive-collection">
        <div className="archive-section-heading">
          <p>Complete collection</p>
          <span>{filtered.length} shown</span>
        </div>
        {filtered.length ? (
          <BookGrid books={filtered} />
        ) : (
          <div className="archive-empty">
            <h2>No books match this shelf.</h2>
            <p>Adjust the search or filters to see another part of the archive.</p>
          </div>
        )}
      </section>
    </>
  );
}

function BookGrid({ books }: { books: BookRecord[] }) {
  return (
    <div className="book-grid">
      {books.map((book) => (
        <article className="book-card" key={book.id}>
          <Link href={`/about/library/${book.slug}`}>
            <BookCover
              title={book.title}
              url={book.coverUrl ?? book.thumbnailUrl}
              className="book-card__cover"
            />
            <div className="book-card__spine" aria-hidden="true" />
          </Link>
          <div className="book-card__copy">
            <span className={`status-chip status-chip--${book.readingStatus}`}>
              {statusLabels[book.readingStatus]}
            </span>
            <h2>
              <Link href={`/about/library/${book.slug}`}>{book.title}</Link>
            </h2>
            {book.authors.length ? <p>{book.authors.join(", ")}</p> : null}
            {book.personalRating !== null ? (
              <span aria-label={`Personal rating ${book.personalRating} out of 10`}>
                ★ {book.personalRating}/10
              </span>
            ) : null}
          </div>
        </article>
      ))}
    </div>
  );
}
