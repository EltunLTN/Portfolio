"use client";

import Link from "next/link";
import { Edit3, Search, Trash2 } from "lucide-react";
import { useMemo, useState } from "react";
import {
  deleteChessGame,
  setChessPublished,
} from "@/app/admin/actions";
import type { ChessGameRecord } from "@/lib/archive/types";

export function ChessAdminTable({ games }: { games: ChessGameRecord[] }) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const filtered = useMemo(() => {
    const needle = query.toLowerCase().trim();
    return games.filter(
      (game) =>
        (!needle ||
          game.title.toLowerCase().includes(needle) ||
          game.whiteName.toLowerCase().includes(needle) ||
          game.blackName.toLowerCase().includes(needle)) &&
        (status === "all" || game.analysisStatus === status),
    );
  }, [games, query, status]);
  return (
    <>
      <div className="admin-table-toolbar">
        <label>
          <Search size={17} aria-hidden="true" />
          <span className="sr-only">Search games</span>
          <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search title or player" />
        </label>
        <select value={status} onChange={(event) => setStatus(event.target.value)} aria-label="Filter by analysis status">
          <option value="all">All analysis states</option>
          <option value="not-started">Not started</option>
          <option value="analysing">Analysing</option>
          <option value="completed">Completed</option>
          <option value="failed">Failed</option>
        </select>
        <span>{filtered.length} records</span>
      </div>
      <div className="admin-table-wrap">
        <table className="admin-table admin-table--chess">
          <thead><tr><th>Game</th><th>Result</th><th>Platform</th><th>Analysis</th><th>Critical</th><th>Published</th><th>Actions</th></tr></thead>
          <tbody>
            {filtered.map((game) => (
              <tr key={game.id}>
                <td><div className="admin-record-title admin-record-title--chess"><span aria-hidden="true">♞</span><span><strong>{game.title}</strong><small>{game.whiteName} vs {game.blackName}{game.gameDate ? ` · ${game.gameDate}` : ""}</small></span></div></td>
                <td>{game.result}</td>
                <td>{game.platform ?? "—"}</td>
                <td><span className={`admin-status admin-status--${game.analysisStatus}`}>{game.analysisStatus.replace("-", " ")}{game.analysisStatus === "analysing" ? ` · ${game.analysisProgress}%` : ""}</span></td>
                <td>{game.brilliantCount ? `◆ ${game.brilliantCount}` : ""}{game.brilliantCount && game.blunderCount ? " · " : ""}{game.blunderCount ? `! ${game.blunderCount}` : "—"}</td>
                <td>
                  <form action={setChessPublished}>
                    <input type="hidden" name="id" value={game.id} />
                    <input type="hidden" name="published" value={game.published ? "false" : "true"} />
                    <button className={`admin-publish-toggle${game.published ? " is-published" : ""}`} type="submit">{game.published ? "Published" : "Draft"}</button>
                  </form>
                </td>
                <td><div className="admin-row-actions"><Link href={`/admin/chess/${game.id}/edit`}><Edit3 size={15} /> {game.analysisStatus === "completed" ? "Edit / analyse again" : "Edit / analyse"}</Link><form action={deleteChessGame} onSubmit={(event) => { if (!window.confirm(`Delete “${game.title}” and all stored move analysis? This cannot be undone.`)) event.preventDefault(); }}><input type="hidden" name="id" value={game.id} /><button type="submit"><Trash2 size={15} /> Delete</button></form></div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {!filtered.length ? <p className="admin-table-empty">No games match the current filters.</p> : null}
    </>
  );
}
