import Link from "next/link";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import type { BookRecord } from "@/lib/archive/types";
import { BookCover } from "./BookCover";

const statusLabels = {
  planned: "Planned",
  reading: "Reading",
  completed: "Completed",
  paused: "Paused",
} as const;

export function BookDetail({
  book,
  previous,
  next,
}: {
  book: BookRecord;
  previous: BookRecord | null;
  next: BookRecord | null;
}) {
  const metadata = [
    book.publisher,
    book.publishedDate,
    book.pageCount ? `${book.pageCount} pages` : null,
    book.language?.toUpperCase(),
  ].filter(Boolean);

  return (
    <main id="main-content" className="library-page book-detail-page">
      <div className="page-container">
        <Link href="/about/library" className="archive-return">
          <ArrowLeft size={16} aria-hidden="true" /> Return to the Library
        </Link>
        <article className="book-detail">
          <div className="book-detail__cover-column">
            <BookCover
              title={book.title}
              url={book.coverUrl ?? book.thumbnailUrl}
              className="book-detail__cover"
            />
            <span className="book-detail__shelf" aria-hidden="true" />
          </div>
          <div className="book-detail__copy">
            <div className="book-detail__status-row">
              <span className={`status-chip status-chip--${book.readingStatus}`}>
                {statusLabels[book.readingStatus]}
              </span>
              {book.personalRating !== null ? (
                <span>Personal rating · {book.personalRating}/10</span>
              ) : null}
            </div>
            <h1>{book.title}</h1>
            {book.subtitle ? <p className="book-detail__subtitle">{book.subtitle}</p> : null}
            {book.authors.length ? (
              <p className="book-detail__authors">By {book.authors.join(", ")}</p>
            ) : null}
            {metadata.length ? (
              <ul className="book-detail__metadata">
                {metadata.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ) : null}
            {book.categories.length ? (
              <div className="archive-tag-list">
                {book.categories.map((category) => (
                  <span key={category}>{category}</span>
                ))}
              </div>
            ) : null}
            {book.description ? (
              <section>
                <h2>About the book</h2>
                <p>{book.description}</p>
              </section>
            ) : null}
            {book.personalNote ? (
              <section className="personal-note">
                <h2>Personal note</h2>
                <p>{book.personalNote}</p>
              </section>
            ) : null}
            {book.favouriteQuote ? (
              <blockquote>
                <p>{book.favouriteQuote}</p>
              </blockquote>
            ) : null}
            {book.startedAt || book.completedAt ? (
              <dl className="detail-facts">
                {book.startedAt ? (
                  <div>
                    <dt>Started</dt>
                    <dd>{book.startedAt}</dd>
                  </div>
                ) : null}
                {book.completedAt ? (
                  <div>
                    <dt>Completed</dt>
                    <dd>{book.completedAt}</dd>
                  </div>
                ) : null}
              </dl>
            ) : null}
            {book.previewUrl || book.infoUrl ? (
              <div className="detail-external-links">
                {book.previewUrl ? (
                  <a href={book.previewUrl} target="_blank" rel="noreferrer">
                    Preview <ExternalLink size={15} aria-hidden="true" />
                  </a>
                ) : null}
                {book.infoUrl ? (
                  <a href={book.infoUrl} target="_blank" rel="noreferrer">
                    Official information <ExternalLink size={15} aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            ) : null}
          </div>
        </article>
        <nav className="archive-neighbour-nav" aria-label="Library navigation">
          {previous ? (
            <Link href={`/about/library/${previous.slug}`}>
              <ArrowLeft size={18} aria-hidden="true" />
              <span>
                <small>Previous book</small>
                {previous.title}
              </span>
            </Link>
          ) : <span />}
          {next ? (
            <Link href={`/about/library/${next.slug}`}>
              <span>
                <small>Next book</small>
                {next.title}
              </span>
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          ) : <span />}
        </nav>
      </div>
    </main>
  );
}
