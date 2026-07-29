"use client";

import Link from "next/link";
import { Edit3, Search, Trash2 } from "lucide-react";
import { useMemo, useState } from "react";
import { deleteFilm, setFilmPublished } from "@/app/admin/actions";
import { ArchiveImage } from "@/components/archive/ArchiveImage";
import type { FilmRecord } from "@/lib/archive/types";

export function FilmsAdminTable({ films }: { films: FilmRecord[] }) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const filtered = useMemo(() => {
    const needle = query.toLowerCase().trim();
    return films.filter(
      (film) =>
        (!needle ||
          film.title.toLowerCase().includes(needle) ||
          film.director?.toLowerCase().includes(needle)) &&
        (status === "all" || film.watchStatus === status),
    );
  }, [films, query, status]);
  return (
    <>
      <div className="admin-table-toolbar">
        <label>
          <Search size={17} aria-hidden="true" />
          <span className="sr-only">Search films</span>
          <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search title or director" />
        </label>
        <select value={status} onChange={(event) => setStatus(event.target.value)} aria-label="Filter by watch status">
          <option value="all">All statuses</option>
          <option value="planned">Planned</option>
          <option value="watching">Watching</option>
          <option value="completed">Completed</option>
        </select>
        <span>{filtered.length} records</span>
      </div>
      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead><tr><th>Film</th><th>Status</th><th>Rating</th><th>Published</th><th>Featured</th><th>Order</th><th>Actions</th></tr></thead>
          <tbody>
            {filtered.map((film) => (
              <tr key={film.id}>
                <td><div className="admin-record-title"><ArchiveImage src={film.posterUrl} alt="" fallbackLabel={film.title} /><span><strong>{film.title}</strong><small>{[film.releaseYear, film.director].filter(Boolean).join(" · ") || "Metadata unavailable"}</small></span></div></td>
                <td><span className="admin-status">{film.watchStatus}</span></td>
                <td>{film.personalRating !== null ? `${film.personalRating}/10` : "—"}</td>
                <td>
                  <form action={setFilmPublished}>
                    <input type="hidden" name="id" value={film.id} />
                    <input type="hidden" name="published" value={film.published ? "false" : "true"} />
                    <button className={`admin-publish-toggle${film.published ? " is-published" : ""}`} type="submit">{film.published ? "Published" : "Draft"}</button>
                  </form>
                </td>
                <td>{film.featured ? "Yes" : "—"}</td>
                <td>{film.sortOrder}</td>
                <td><div className="admin-row-actions"><Link href={`/admin/films/${film.id}/edit`}><Edit3 size={15} /> Edit</Link><form action={deleteFilm} onSubmit={(event) => { if (!window.confirm(`Delete “${film.title}”? This cannot be undone.`)) event.preventDefault(); }}><input type="hidden" name="id" value={film.id} /><button type="submit"><Trash2 size={15} /> Delete</button></form></div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {!filtered.length ? <p className="admin-table-empty">No films match the current filters.</p> : null}
    </>
  );
}
