"use client";

import Link from "next/link";
import { Edit3, Search, Trash2 } from "lucide-react";
import { useMemo, useState } from "react";
import {
  deleteBook,
  setBookPublished,
} from "@/app/admin/actions";
import { ArchiveImage } from "@/components/archive/ArchiveImage";
import type { BookRecord } from "@/lib/archive/types";

export function BooksAdminTable({ books }: { books: BookRecord[] }) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const filtered = useMemo(() => {
    const needle = query.toLowerCase().trim();
    return books.filter(
      (book) =>
        (!needle ||
          book.title.toLowerCase().includes(needle) ||
          book.authors.some((author) => author.toLowerCase().includes(needle))) &&
        (status === "all" || book.readingStatus === status),
    );
  }, [books, query, status]);
  return (
    <>
      <div className="admin-table-toolbar">
        <label>
          <Search size={17} aria-hidden="true" />
          <span className="sr-only">Search books</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search title or author"
          />
        </label>
        <select value={status} onChange={(event) => setStatus(event.target.value)} aria-label="Filter by reading status">
          <option value="all">All statuses</option>
          <option value="planned">Planned</option>
          <option value="reading">Reading</option>
          <option value="completed">Completed</option>
          <option value="paused">Paused</option>
        </select>
        <span>{filtered.length} records</span>
      </div>
      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr><th>Book</th><th>Status</th><th>Published</th><th>Featured</th><th>Order</th><th>Added</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {filtered.map((book) => (
              <tr key={book.id}>
                <td>
                  <div className="admin-record-title">
                    <ArchiveImage src={book.thumbnailUrl ?? book.coverUrl} alt="" fallbackLabel={book.title} />
                    <span><strong>{book.title}</strong><small>{book.authors.join(", ") || "Author unavailable"}</small></span>
                  </div>
                </td>
                <td><span className="admin-status">{book.readingStatus}</span></td>
                <td>
                  <form action={setBookPublished}>
                    <input type="hidden" name="id" value={book.id} />
                    <input type="hidden" name="published" value={book.published ? "false" : "true"} />
                    <button className={`admin-publish-toggle${book.published ? " is-published" : ""}`} type="submit">
                      {book.published ? "Published" : "Draft"}
                    </button>
                  </form>
                </td>
                <td>{book.featured ? "Yes" : "—"}</td>
                <td>{book.sortOrder}</td>
                <td>{new Date(book.createdAt).toLocaleDateString("en-GB")}</td>
                <td>
                  <div className="admin-row-actions">
                    <Link href={`/admin/books/${book.id}/edit`}><Edit3 size={15} /> Edit</Link>
                    <form action={deleteBook} onSubmit={(event) => {
                      if (!window.confirm(`Delete “${book.title}”? This cannot be undone.`)) event.preventDefault();
                    }}>
                      <input type="hidden" name="id" value={book.id} />
                      <button type="submit"><Trash2 size={15} /> Delete</button>
                    </form>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {!filtered.length ? <p className="admin-table-empty">No books match the current filters.</p> : null}
    </>
  );
}
