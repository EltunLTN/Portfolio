"use client";

import Link from "next/link";
import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import type { ChessGameRecord } from "@/lib/archive/types";

type SortValue = "date" | "score";

export function ChessArchiveExplorer({
  games,
}: {
  games: ChessGameRecord[];
}) {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState("all");
  const [platform, setPlatform] = useState("all");
  const [colour, setColour] = useState("all");
  const [opening, setOpening] = useState("all");
  const [moment, setMoment] = useState("all");
  const [sort, setSort] = useState<SortValue>("date");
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
        return (b.gameDate ?? b.createdAt).localeCompare(
          a.gameDate ?? a.createdAt,
        );
      });
  }, [colour, games, moment, opening, platform, query, result, sort]);

  return (
    <>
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
          <option value="date">Game date</option>
          <option value="score">Engine accuracy</option>
        </Filter>
      </div>
      {filtered.length ? (
        <div className="chess-game-grid">
          {filtered.map((game) => (
            <ChessGameCard key={game.id} game={game} />
          ))}
        </div>
      ) : (
        <div className="archive-empty archive-empty--chess">
          <h2>No games match this position.</h2>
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

function ChessGameCard({ game }: { game: ChessGameRecord }) {
  const ownerScore =
    game.ownerColour === "black" ? game.accuracyBlack : game.accuracyWhite;
  return (
    <article className="chess-game-card">
      <div className="chess-game-card__board" aria-hidden="true">
        {Array.from({ length: 16 }, (_, index) => (
          <i key={index} />
        ))}
        <span>♞</span>
      </div>
      <div className="chess-game-card__meta">
        <span>{game.platform ?? "Archive game"}</span>
        <span>{game.gameDate?.replace(/\./g, "/") ?? "Date unknown"}</span>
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
        {game.timeControl ? (
          <div>
            <dt>Time</dt>
            <dd>{game.timeControl}</dd>
          </div>
        ) : null}
        {ownerScore !== null ? (
          <div>
            <dt>Local score</dt>
            <dd>{ownerScore.toFixed(1)}</dd>
          </div>
        ) : null}
      </dl>
      <div className="chess-game-card__signals">
        {game.brilliantCount > 0 ? (
          <span>◆ {game.brilliantCount} brilliant</span>
        ) : null}
        {game.blunderCount > 0 ? (
          <span>! {game.blunderCount} blunder</span>
        ) : null}
        <span>{game.analysisStatus.replace("-", " ")}</span>
      </div>
      <Link href={`/about/chess/${game.slug}`}>Analyse the game</Link>
    </article>
  );
}
