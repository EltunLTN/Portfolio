"use client";

import Link from "next/link";
import { Check, CircleAlert, CloudDownload, LoaderCircle } from "lucide-react";
import { useMemo, useState } from "react";
import type { ChessProvider, ImportPreviewGame } from "@/lib/chess/import-providers";
import { parseApiResponse } from "@/lib/http/api-response";

type PreviewResponse = { provider: ChessProvider; username: string; games: ImportPreviewGame[]; resumableFrom: number | null };

export function ChessImportHub({ defaultProvider = "chess.com" }: { defaultProvider?: ChessProvider }) {
  const [provider, setProvider] = useState<ChessProvider>(defaultProvider);
  const [username, setUsername] = useState("");
  const [maximum, setMaximum] = useState(40);
  const [games, setGames] = useState<ImportPreviewGame[]>([]);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [phase, setPhase] = useState<"idle" | "loading" | "ready" | "importing" | "done" | "error">("idle");
  const [message, setMessage] = useState("");
  const selectable = useMemo(() => games.filter((game) => game.status === "new" || game.status === "unsupported"), [games]);

  const preview = async () => {
    setPhase("loading"); setMessage(""); setGames([]); setSelected(new Set());
    try {
      const response = await fetch("/api/admin/chess/import/preview", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ provider, username, maximum }) });
      const result = await parseApiResponse<PreviewResponse>(response);
      if (!result.ok) throw new Error(result.message);
      setGames(result.data.games);
      setSelected(new Set(result.data.games.filter((game) => game.status === "new").map((game) => game.key)));
      setPhase("ready"); setMessage(`${result.data.games.length} public games reviewed. Select drafts to import.`);
    } catch (error) { setPhase("error"); setMessage(error instanceof Error ? error.message : "Preview failed."); }
  };

  const commit = async () => {
    const chosen = games.filter((game) => selected.has(game.key));
    if (!chosen.length) return;
    setPhase("importing"); setMessage("Saving selected games as private drafts…");
    try {
      const response = await fetch("/api/admin/chess/import/commit", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ provider, username, games: chosen }) });
      const result = await parseApiResponse<{ imported: number; skipped: number; runId: string }>(response);
      if (!result.ok) throw new Error(result.message);
      setPhase("done"); setMessage(`${result.data.imported} games imported; ${result.data.skipped} duplicates or invalid games skipped.`);
    } catch (error) { setPhase("error"); setMessage(error instanceof Error ? error.message : "Import failed."); }
  };

  return (
    <div className="admin-import-hub">
      <section className="admin-form-section">
        <div className="admin-form-section__heading"><div><p className="eyebrow">Public provider connection</p><h2>Import by nickname</h2><p>No password, cookies or provider token is requested. Only official public game endpoints are used.</p></div><CloudDownload size={26} /></div>
        <div className="provider-tabs" role="tablist" aria-label="Chess provider">
          {(["chess.com", "lichess"] as ChessProvider[]).map((value) => <button key={value} type="button" role="tab" aria-selected={provider === value} onClick={() => { setProvider(value); setGames([]); setPhase("idle"); }}>{value === "chess.com" ? "Chess.com" : "Lichess"}</button>)}
        </div>
        <div className="admin-field-grid">
          <label className="admin-field"><span>Public nickname</span><input value={username} onChange={(event) => setUsername(event.target.value)} maxLength={40} autoComplete="off" placeholder={provider === "chess.com" ? "Chess.com username" : "Lichess username"} /></label>
          <label className="admin-field"><span>Latest games</span><input type="number" min={1} max={100} value={maximum} onChange={(event) => setMaximum(Number(event.target.value))} /></label>
        </div>
        <button type="button" onClick={preview} disabled={phase === "loading" || !username.trim()}>{phase === "loading" ? <LoaderCircle className="spin" size={17} /> : <CloudDownload size={17} />} Preview public games</button>
        <p className="provider-note">Chess.com archives are read incrementally by archive month. Lichess uses its official streamed game-export API and resumes after the last saved game when possible.</p>
      </section>
      {games.length ? <section className="admin-form-section"><div className="import-preview-heading"><div><p className="eyebrow">Import preview</p><h2>{selected.size} selected</h2></div><div><button type="button" onClick={() => setSelected(new Set(selectable.map((game) => game.key)))}>Select new</button><button type="button" onClick={() => setSelected(new Set())}>Clear</button></div></div>
        <div className="chess-import-preview-list">{games.map((game) => <label key={game.key} className={`chess-import-preview is-${game.status}`}><input type="checkbox" disabled={game.status === "duplicate" || game.status === "invalid"} checked={selected.has(game.key)} onChange={(event) => setSelected((current) => { const next = new Set(current); if (event.target.checked) next.add(game.key); else next.delete(game.key); return next; })} /><span><strong>{game.whiteName} <em>{game.result}</em> {game.blackName}</strong><small>{game.date ?? "Date unavailable"} · {game.timeControl ?? "Time control unavailable"} · {game.variant}</small></span><b>{game.status}</b><p>{game.statusReason}</p></label>)}</div>
        <button type="button" onClick={commit} disabled={!selected.size || phase === "importing"}>{phase === "importing" ? <LoaderCircle className="spin" size={17} /> : <Check size={17} />} Import selected drafts</button>
      </section> : null}
      <p className={`analysis-message${phase === "error" ? " analysis-error" : ""}`} role={phase === "error" ? "alert" : "status"}>{phase === "error" ? <CircleAlert size={17} /> : null}{message}</p>
      <section className="admin-form-section"><p className="eyebrow">Manual import</p><h2>Have a PGN file?</h2><p>Paste a complete PGN or upload it from the existing manual editor.</p><Link href="/admin/chess/new">OPEN PGN IMPORT</Link></section>
    </div>
  );
}

