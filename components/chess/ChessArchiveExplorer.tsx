"use client";

import Link from "next/link";
import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import type { ChessArchiveCardRecord } from "@/lib/archive/queries";
import { MiniBoard } from "./MiniBoard";

type SortValue = "newest" | "oldest" | "score";

export function ChessArchiveExplorer({
  games,
}: {
  games: ChessArchiveCardRecord[];
}) {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState("all");
  const [platform, setPlatform] = useState("all");
  const [colour, setColour] = useState("all");
  const [opening, setOpening] = useState("all");
  const [moment, setMoment] = useState("all");
  const [analysis, setAnalysis] = useState("all");
  const [sort, setSort] = useState<SortValue>("newest");
  const openings = useMemo(
    () =>
      [...new Set(games.map((game) => game.opening).filter(Boolean) as string[])]
        .sort((a, b) => a.localeCompare(b)),
    [games],
  );
  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return games
      .filter(
        (game) =>
          (!needle ||
            game.title.toLowerCase().includes(needle) ||
            game.whiteName.toLowerCase().includes(needle) ||
            game.blackName.toLowerCase().includes(needle)) &&
          (result === "all" || game.result === result) &&
          (platform === "all" || game.platform === platform) &&
          (colour === "all" || game.ownerColour === colour) &&
          (opening === "all" || game.opening === opening) &&
          (analysis === "all" ||
            (analysis === "completed" &&
              game.analysisStatus === "completed") ||
            (analysis === "unavailable" &&
              game.analysisStatus !== "completed")) &&
          (moment === "all" ||
            (moment === "brilliant" && game.brilliantCount > 0) ||
            (moment === "blunder" && game.blunderCount > 0)),
      )
      .sort((a, b) => {
        if (sort === "score") {
          const aScore =
            a.ownerColour === "black" ? a.accuracyBlack : a.accuracyWhite;
          const bScore =
            b.ownerColour === "black" ? b.accuracyBlack : b.accuracyWhite;
          return (bScore ?? -1) - (aScore ?? -1);
        }
        const comparison = (b.gameDate ?? b.createdAt).localeCompare(
          a.gameDate ?? a.createdAt,
        );
        return sort === "oldest" ? -comparison : comparison;
      });
  }, [
    analysis,
    colour,
    games,
    moment,
    opening,
    platform,
    query,
    result,
    sort,
  ]);
  const activeFilterCount = [query, result, platform, colour, opening, moment, analysis]
    .filter((value) => value && value !== "all").length;
  const clearFilters = () => {
    setQuery(""); setResult("all"); setPlatform("all"); setColour("all");
    setOpening("all"); setMoment("all"); setAnalysis("all"); setSort("newest");
  };

  return (
    <>
      <details className="chess-filter-drawer" open>
        <summary>Filter games <span>{activeFilterCount ? `${activeFilterCount} active` : "All games"}</span></summary>
      <div className="chess-filter-panel">
        <label className="archive-search">
          <Search size={18} aria-hidden="true" />
          <span className="sr-only">Search games by player</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search player or game"
          />
        </label>
        <Filter label="Result" value={result} onChange={setResult}>
          <option value="all">All results</option>
          <option value="1-0">1–0</option>
          <option value="0-1">0–1</option>
          <option value="1/2-1/2">Draw</option>
          <option value="*">Unfinished</option>
        </Filter>
        <Filter label="Platform" value={platform} onChange={setPlatform}>
          <option value="all">All platforms</option>
          <option value="chess.com">Chess.com</option>
          <option value="lichess">Lichess</option>
          <option value="other">Other</option>
        </Filter>
        <Filter label="Owner colour" value={colour} onChange={setColour}>
          <option value="all">Either colour</option>
          <option value="white">White</option>
          <option value="black">Black</option>
        </Filter>
        <Filter label="Opening" value={opening} onChange={setOpening}>
          <option value="all">All openings</option>
          {openings.map((value) => (
            <option key={value} value={value}>
              {value}
            </option>
          ))}
        </Filter>
        <Filter label="Analysis" value={analysis} onChange={setAnalysis}>
          <option value="all">Any status</option>
          <option value="completed">Saved analysis</option>
          <option value="unavailable">PGN only</option>
        </Filter>
        <Filter label="Critical moment" value={moment} onChange={setMoment}>
          <option value="all">Any game</option>
          <option value="brilliant">Contains brilliant</option>
          <option value="blunder">Contains blunder</option>
        </Filter>
        <Filter
          label="Sort"
          value={sort}
          onChange={(value) => setSort(value as SortValue)}
        >
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
          <option value="score">Engine accuracy</option>
        </Filter>
      </div>
      <div className="chess-quick-filters" aria-label="Quick filters">
        <button type="button" aria-pressed={platform === "chess.com"} onClick={() => setPlatform(platform === "chess.com" ? "all" : "chess.com")}>Chess.com</button>
        <button type="button" aria-pressed={platform === "lichess"} onClick={() => setPlatform(platform === "lichess" ? "all" : "lichess")}>Lichess</button>
        <button type="button" aria-pressed={moment === "brilliant"} onClick={() => setMoment(moment === "brilliant" ? "all" : "brilliant")}>Brilliant</button>
        <button type="button" aria-pressed={moment === "blunder"} onClick={() => setMoment(moment === "blunder" ? "all" : "blunder")}>Blunders</button>
        {activeFilterCount ? <button type="button" onClick={clearFilters}>Clear {activeFilterCount}</button> : null}
      </div>
      </details>
      <p className="chess-filter-count" aria-live="polite">
        {filtered.length} {filtered.length === 1 ? "game" : "games"}
      </p>
      {filtered.length ? (
        <div className="chess-game-grid">
          {filtered.map((game) => (
            <ChessGameCard key={game.id} game={game} />
          ))}
        </div>
      ) : (
        <div className="archive-empty archive-empty--chess">
          <h2>No games match these filters.</h2>
          <p>Adjust the filters to see another part of the archive.</p>
        </div>
      )}
    </>
  );
}

function Filter({
  label,
  value,
  onChange,
  children,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  children: React.ReactNode;
}) {
  return (
    <label>
      <span>{label}</span>
      <select value={value} onChange={(event) => onChange(event.target.value)}>
        {children}
      </select>
    </label>
  );
}

function ChessGameCard({ game }: { game: ChessArchiveCardRecord }) {
  const ownerScore =
    game.ownerColour === "black" ? game.accuracyBlack : game.accuracyWhite;
  const mistakes =
    (game.whiteSummary?.mistake ?? 0) + (game.blackSummary?.mistake ?? 0);
  const analysisAvailable = game.analysisStatus === "completed";
  return (
    <Link className="chess-game-card" href={`/about/chess/${game.slug}`} aria-label={`View analysis for ${game.title}`}>
      <MiniBoard fen={game.previewFen} flipped={game.ownerColour === "black"} label={`${game.title} position after ply ${game.previewPly ?? "final"}`} />
      {game.previewClassification ? <span className={`chess-game-card__moment is-${game.previewClassification}`}>{game.previewClassification}{game.previewPly ? ` · ply ${game.previewPly}` : ""}</span> : null}
      <div className="chess-game-card__meta">
        <span>{game.gameDate?.replace(/\./g, "/") ?? "Date unknown"}</span>
        <span>{game.platform ?? "Archive game"}</span>
        <span>{game.timeControl ?? "Time unknown"}</span>
      </div>
      <h2>{game.title}</h2>
      <p>
        {game.whiteName} <strong>{game.result}</strong> {game.blackName}
      </p>
      <dl>
        {game.opening ? (
          <div>
            <dt>Opening</dt>
            <dd>{game.opening}</dd>
          </div>
        ) : null}
        {game.ownerColour ? (
          <div>
            <dt>Owner colour</dt>
            <dd>{game.ownerColour}</dd>
          </div>
        ) : null}
        <div>
          <dt>Analysis</dt>
          <dd>{analysisAvailable ? "Saved" : "PGN only"}</dd>
        </div>
        {analysisAvailable && ownerScore !== null ? (
          <div title="Archive accuracy derived from saved Stockfish evaluations.">
            <dt>Engine accuracy</dt>
            <dd>{ownerScore.toFixed(1)}</dd>
          </div>
        ) : null}
      </dl>
      {analysisAvailable ? (
        <div className="chess-game-card__signals">
          {game.brilliantCount > 0 ? (
            <span>◆ {game.brilliantCount} brilliant</span>
          ) : null}
          {mistakes > 0 ? <span>?! {mistakes} mistake</span> : null}
          {game.blunderCount > 0 ? (
            <span>?? {game.blunderCount} blunder</span>
          ) : null}
        </div>
      ) : null}
      <span className="chess-game-card__action">VIEW ANALYSIS</span>
    </Link>
  );
}
