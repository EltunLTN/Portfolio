"use client";

import Link from "next/link";
import {
  ArrowDownToLine,
  ArrowLeft,
  Clipboard,
  FlipHorizontal2,
  SkipBack,
  SkipForward,
  StepBack,
  StepForward,
} from "lucide-react";
import { useMemo, useRef, useState } from "react";
import type {
  ChessGameRecord,
  ChessMoveRecord,
} from "@/lib/archive/types";

const PIECES: Record<string, string> = {
  P: "♙",
  N: "♘",
  B: "♗",
  R: "♖",
  Q: "♕",
  K: "♔",
  p: "♟",
  n: "♞",
  b: "♝",
  r: "♜",
  q: "♛",
  k: "♚",
};

const CLASSIFICATION_LABELS = {
  brilliant: "Brilliant",
  best: "Best",
  excellent: "Excellent",
  good: "Good",
  book: "Book",
  inaccuracy: "Inaccuracy",
  mistake: "Mistake",
  blunder: "Blunder",
  forced: "Forced",
} as const;

export function GameAnalysis({
  game,
  moves,
}: {
  game: ChessGameRecord;
  moves: ChessMoveRecord[];
}) {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(game.ownerColour === "black");
  const [clipboardStatus, setClipboardStatus] = useState("");
  const boardRef = useRef<HTMLDivElement>(null);
  const selectedMove = index > 0 ? moves[index - 1] : null;
  const fen = selectedMove?.fenAfter ?? game.initialFen ?? STARTING_FEN;
  const evaluation =
    selectedMove?.evaluationAfter ?? moves[0]?.evaluationBefore ?? null;
  const mate = selectedMove?.mateAfter ?? moves[0]?.mateBefore ?? null;
  const criticalMoves = useMemo(() => {
    const selected = moves.filter((move) =>
      ["brilliant", "blunder"].includes(move.classification),
    );
    const largest = moves
      .filter((move) => move.centipawnLoss !== null)
      .sort(
        (a, b) => (b.centipawnLoss ?? 0) - (a.centipawnLoss ?? 0),
      )[0];
    if (largest && !selected.some((move) => move.id === largest.id)) {
      selected.push(largest);
    }
    return selected.sort((a, b) => a.ply - b.ply);
  }, [moves]);

  const updateIndex = (value: number) =>
    setIndex(Math.max(0, Math.min(moves.length, value)));

  const handleKeys = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      updateIndex(index - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      updateIndex(index + 1);
    } else if (event.key === "Home") {
      event.preventDefault();
      updateIndex(0);
    } else if (event.key === "End") {
      event.preventDefault();
      updateIndex(moves.length);
    }
  };

  const copyPgn = async () => {
    try {
      await navigator.clipboard.writeText(game.pgn);
      setClipboardStatus("PGN copied.");
    } catch {
      setClipboardStatus("Clipboard access failed. Select the PGN text manually.");
    }
  };

  const downloadPgn = () => {
    const blob = new Blob([game.pgn], {
      type: "application/x-chess-pgn;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `${game.slug}.pgn`;
    anchor.click();
    URL.revokeObjectURL(url);
  };

  return (
    <main id="main-content" className="chess-analysis-page">
      <div className="page-container">
        <Link href="/about/chess" className="archive-return">
          <ArrowLeft size={16} aria-hidden="true" /> Return to the Chess Archive
        </Link>
        <header className="game-analysis-header">
          <div>
            <p className="eyebrow">Game analysis</p>
            <h1>{game.title}</h1>
            <p>
              {game.whiteName} <strong>{game.result}</strong> {game.blackName}
            </p>
          </div>
          <div>
            <span>{game.analysisStatus.replace("-", " ")}</span>
            {game.gameDate ? <span>{game.gameDate.replace(/\./g, "/")}</span> : null}
          </div>
        </header>

        {moves.length ? (
          <>
            <div className="game-analysis-layout">
              <section className="analysis-board-column" aria-label="Chessboard analysis">
                <div className="analysis-board-and-eval">
                  <EvaluationBar
                    evaluation={evaluation}
                    mate={mate}
                    flipped={flipped}
                  />
                  <div
                    ref={boardRef}
                    className="analysis-board-shell"
                    tabIndex={0}
                    onKeyDown={handleKeys}
                    aria-label={`Chessboard after ${index} of ${moves.length} moves. Use Left and Right Arrow, Home and End to navigate.`}
                  >
                    <ChessBoard
                      fen={fen}
                      flipped={flipped}
                      currentMove={selectedMove}
                    />
                  </div>
                </div>
                <div className="board-controls" aria-label="Move controls">
                  <button onClick={() => updateIndex(0)} aria-label="First position">
                    <SkipBack size={18} aria-hidden="true" /> <span>First</span>
                  </button>
                  <button onClick={() => updateIndex(index - 1)} aria-label="Previous move">
                    <StepBack size={18} aria-hidden="true" /> <span>Previous</span>
                  </button>
                  <span aria-live="polite">
                    {index} / {moves.length}
                  </span>
                  <button onClick={() => updateIndex(index + 1)} aria-label="Next move">
                    <StepForward size={18} aria-hidden="true" /> <span>Next</span>
                  </button>
                  <button onClick={() => updateIndex(moves.length)} aria-label="Last position">
                    <SkipForward size={18} aria-hidden="true" /> <span>Last</span>
                  </button>
                  <button onClick={() => setFlipped((value) => !value)}>
                    <FlipHorizontal2 size={18} aria-hidden="true" /> <span>Flip board</span>
                  </button>
                </div>
              </section>
              <section className="analysis-notation-column">
                <MoveList moves={moves} index={index} onSelect={updateIndex} />
                <MoveDetail move={selectedMove} />
              </section>
            </div>

            <section className="analysis-disclosure">
              <p>
                Move labels are generated by this portfolio’s Stockfish-based
                analysis rules and may differ from other platforms.
              </p>
              <p>
                Engine accuracy is calculated from this archive’s Stockfish
                evaluations. It is not an official Chess.com or Lichess score.
              </p>
            </section>
          </>
        ) : (
          <section className="archive-empty archive-empty--chess">
            <h2>Stored analysis is not available yet.</h2>
            <p>
              The PGN is published, but no engine classifications are shown until
              owner analysis is completed and saved.
            </p>
          </section>
        )}

        <section className="game-summary">
          <div className="archive-section-heading">
            <p>Game summary</p>
            <span>Archive record</span>
          </div>
          <dl className="game-summary__facts">
            <Fact label="Result" value={game.result} />
            <Fact label="White" value={ratingLabel(game.whiteName, game.whiteRating)} />
            <Fact label="Black" value={ratingLabel(game.blackName, game.blackRating)} />
            <Fact label="Date" value={game.gameDate} />
            <Fact label="Platform" value={game.platform} />
            <Fact label="Time control" value={game.timeControl} />
            <Fact label="Opening" value={game.opening} />
            <Fact label="Variation" value={game.variation} />
            <Fact label="Owner colour" value={game.ownerColour} />
            <Fact
              label="Engine"
              value={
                game.engineName
                  ? `${game.engineName} ${game.engineVersion ?? ""}`.trim()
                  : null
              }
            />
            <Fact
              label="Analysis"
              value={
                game.analysisDepth
                  ? `Depth ${game.analysisDepth} · ${game.analysisPreset ?? "custom"}`
                  : null
              }
            />
            <Fact
              label="White engine accuracy"
              value={
                game.accuracyWhite !== null
                  ? `${game.accuracyWhite.toFixed(1)}`
                  : null
              }
            />
            <Fact
              label="Black engine accuracy"
              value={
                game.accuracyBlack !== null
                  ? `${game.accuracyBlack.toFixed(1)}`
                  : null
              }
            />
          </dl>
          {game.whiteSummary || game.blackSummary ? (
            <div className="classification-summary">
              <SummaryTable
                title="White"
                summary={game.whiteSummary}
              />
              <SummaryTable
                title="Black"
                summary={game.blackSummary}
              />
            </div>
          ) : null}
        </section>

        {criticalMoves.length ? (
          <section className="critical-moments">
            <div className="archive-section-heading">
              <p>Critical moments</p>
              <span>Move the board to a turning point</span>
            </div>
            <div>
              {criticalMoves.map((move) => (
                <button
                  key={move.id}
                  onClick={() => {
                    updateIndex(move.ply);
                    boardRef.current?.focus();
                  }}
                >
                  <span>{move.moveNumber}{move.colour === "black" ? "…" : "."} {move.san}</span>
                  <strong>{CLASSIFICATION_LABELS[move.classification]}</strong>
                  <small>{move.explanation}</small>
                </button>
              ))}
            </div>
          </section>
        ) : null}

        {game.personalNote ? (
          <section className="game-personal-note">
            <p className="eyebrow">Personal note</p>
            <p>{game.personalNote}</p>
          </section>
        ) : null}

        <details className="pgn-panel">
          <summary>View PGN</summary>
          <pre>{game.pgn}</pre>
          <div>
            <button type="button" onClick={copyPgn}>
              <Clipboard size={16} aria-hidden="true" /> Copy PGN
            </button>
            <button type="button" onClick={downloadPgn}>
              <ArrowDownToLine size={16} aria-hidden="true" /> Download PGN
            </button>
          </div>
          <p role="status" aria-live="polite">{clipboardStatus}</p>
        </details>
      </div>
    </main>
  );
}

const STARTING_FEN = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";

function parseFen(fen: string): Array<{ square: string; piece: string }> {
  const [placement] = fen.split(" ");
  const rows = placement.split("/");
  const result: Array<{ square: string; piece: string }> = [];
  rows.forEach((row, rowIndex) => {
    let file = 0;
    for (const char of row) {
      if (/\d/.test(char)) {
        file += Number(char);
      } else {
        result.push({
          square: `${String.fromCharCode(97 + file)}${8 - rowIndex}`,
          piece: char,
        });
        file += 1;
      }
    }
  });
  return result;
}

function squareOrder(flipped: boolean): string[] {
  const files = flipped ? "hgfedcba" : "abcdefgh";
  const ranks = flipped ? "12345678" : "87654321";
  return [...ranks].flatMap((rank) =>
    [...files].map((file) => `${file}${rank}`),
  );
}

function ChessBoard({
  fen,
  flipped,
  currentMove,
}: {
  fen: string;
  flipped: boolean;
  currentMove: ChessMoveRecord | null;
}) {
  const pieces = new Map(parseFen(fen).map((item) => [item.square, item.piece]));
  const order = squareOrder(flipped);
  const lastSquares = currentMove
    ? [currentMove.uci.slice(0, 2), currentMove.uci.slice(2, 4)]
    : [];
  return (
    <div className="chessboard" role="img" aria-label="Current chess position">
      {order.map((square, index) => {
        const file = square.charCodeAt(0) - 97;
        const rank = Number(square[1]);
        const dark = (file + rank) % 2 === 1;
        return (
          <div
            key={square}
            className={`chess-square ${dark ? "is-dark" : "is-light"}${
              lastSquares.includes(square) ? " is-last" : ""
            }`}
          >
            {pieces.has(square) ? (
              <span aria-hidden="true">{PIECES[pieces.get(square)!]}</span>
            ) : null}
            {index % 8 === 0 ? <small>{square[1]}</small> : null}
            {index >= 56 ? <i>{square[0]}</i> : null}
          </div>
        );
      })}
      {currentMove ? (
        <MoveArrows
          played={currentMove.uci}
          best={currentMove.bestMoveUci}
          flipped={flipped}
        />
      ) : null}
    </div>
  );
}

function MoveArrows({
  played,
  best,
  flipped,
}: {
  played: string;
  best: string | null;
  flipped: boolean;
}) {
  const points = (uci: string) => {
    const coords = (square: string) => {
      let file = square.charCodeAt(0) - 97;
      let rank = 8 - Number(square[1]);
      if (flipped) {
        file = 7 - file;
        rank = 7 - rank;
      }
      return { x: file * 12.5 + 6.25, y: rank * 12.5 + 6.25 };
    };
    return [coords(uci.slice(0, 2)), coords(uci.slice(2, 4))];
  };
  const [playedFrom, playedTo] = points(played);
  const bestPoints = best ? points(best) : null;
  return (
    <svg className="move-arrows" viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <marker id="played-head" markerWidth="4" markerHeight="4" refX="3" refY="2" orient="auto">
          <path d="M0,0 L4,2 L0,4 Z" />
        </marker>
        <marker id="best-head" markerWidth="4" markerHeight="4" refX="3" refY="2" orient="auto">
          <path d="M0,0 L4,2 L0,4 Z" />
        </marker>
      </defs>
      <line
        className="played-arrow"
        x1={playedFrom.x}
        y1={playedFrom.y}
        x2={playedTo.x}
        y2={playedTo.y}
        markerEnd="url(#played-head)"
      />
      {bestPoints && best !== played ? (
        <line
          className="best-arrow"
          x1={bestPoints[0].x}
          y1={bestPoints[0].y}
          x2={bestPoints[1].x}
          y2={bestPoints[1].y}
          markerEnd="url(#best-head)"
        />
      ) : null}
    </svg>
  );
}

function EvaluationBar({
  evaluation,
  mate,
  flipped,
}: {
  evaluation: number | null;
  mate: number | null;
  flipped: boolean;
}) {
  const whitePercent =
    mate !== null
      ? mate > 0
        ? 96
        : 4
      : evaluation === null
        ? 50
        : 50 + Math.tanh(evaluation / 400) * 44;
  const display =
    mate !== null
      ? `${mate > 0 ? "M" : "-M"}${Math.abs(mate)}`
      : evaluation === null
        ? "—"
        : `${evaluation >= 0 ? "+" : ""}${(evaluation / 100).toFixed(1)}`;
  const accessible =
    mate !== null
      ? `${mate > 0 ? "White" : "Black"} has an estimated forced mate in ${Math.abs(mate)}.`
      : evaluation === null
        ? "No engine evaluation is stored for this position."
        : `${evaluation >= 0 ? "White" : "Black"} has an estimated advantage of ${Math.abs(evaluation / 100).toFixed(1)} pawns.`;
  const visiblePercent = flipped ? 100 - whitePercent : whitePercent;
  return (
    <div className={`evaluation-bar${flipped ? " is-flipped" : ""}`}>
      <div style={{ height: `${visiblePercent}%` }} />
      <span aria-hidden="true">{display}</span>
      <span className="sr-only">{accessible}</span>
    </div>
  );
}

function MoveList({
  moves,
  index,
  onSelect,
}: {
  moves: ChessMoveRecord[];
  index: number;
  onSelect: (index: number) => void;
}) {
  const rows = Array.from({ length: Math.ceil(moves.length / 2) }, (_, row) => ({
    number: row + 1,
    white: moves[row * 2],
    black: moves[row * 2 + 1],
  }));
  return (
    <div className="move-list">
      <div className="move-list__heading">
        <span>Move</span><span>White</span><span>Black</span>
      </div>
      <div className="move-list__rows">
        {rows.map((row) => (
          <div key={row.number}>
            <span>{row.number}.</span>
            <MoveButton move={row.white} active={index === row.white?.ply} onSelect={onSelect} />
            <MoveButton move={row.black} active={index === row.black?.ply} onSelect={onSelect} />
          </div>
        ))}
      </div>
    </div>
  );
}

function MoveButton({
  move,
  active,
  onSelect,
}: {
  move?: ChessMoveRecord;
  active: boolean;
  onSelect: (index: number) => void;
}) {
  if (!move) return <span />;
  return (
    <button
      className={`move-token move-token--${move.classification}${active ? " is-active" : ""}`}
      onClick={() => onSelect(move.ply)}
      aria-label={`${move.san}, ${CLASSIFICATION_LABELS[move.classification]}`}
      aria-pressed={active}
    >
      <i aria-hidden="true" />
      {move.san}
      <small>{CLASSIFICATION_LABELS[move.classification]}</small>
    </button>
  );
}

function MoveDetail({ move }: { move: ChessMoveRecord | null }) {
  if (!move) {
    return (
      <div className="move-detail">
        <p className="eyebrow">Starting position</p>
        <h2>Select a move</h2>
        <p>Choose any move in the notation to inspect the stored evaluation.</p>
      </div>
    );
  }
  return (
    <div className={`move-detail move-detail--${move.classification}`}>
      <p className="eyebrow">Move {move.moveNumber}{move.colour === "black" ? "…" : "."}</p>
      <h2>{move.san}</h2>
      <strong>{CLASSIFICATION_LABELS[move.classification]}</strong>
      <p>{move.explanation}</p>
      <dl>
        <Fact label="Evaluation before" value={formatEvaluation(move.evaluationBefore, move.mateBefore)} />
        <Fact label="Evaluation after" value={formatEvaluation(move.evaluationAfter, move.mateAfter)} />
        <Fact label="Best move" value={move.bestMoveSan ?? move.bestMoveUci} />
        <Fact
          label="Centipawn loss"
          value={move.centipawnLoss !== null ? String(Math.round(move.centipawnLoss)) : null}
        />
      </dl>
      {move.principalVariation.length ? (
        <div className="engine-line">
          <span>Engine line</span>
          <code>{move.principalVariation.join(" ")}</code>
        </div>
      ) : null}
    </div>
  );
}

function Fact({ label, value }: { label: string; value: string | null | undefined }) {
  if (!value) return null;
  return (
    <div>
      <dt>{label}</dt>
      <dd>{value}</dd>
    </div>
  );
}

function SummaryTable({
  title,
  summary,
}: {
  title: string;
  summary: ChessGameRecord["whiteSummary"];
}) {
  if (!summary) return null;
  return (
    <div>
      <h3>{title}</h3>
      <dl>
        {Object.entries(summary).map(([label, value]) => (
          value ? (
            <div key={label}>
              <dt>{CLASSIFICATION_LABELS[label as keyof typeof CLASSIFICATION_LABELS]}</dt>
              <dd>{value}</dd>
            </div>
          ) : null
        ))}
      </dl>
    </div>
  );
}

function formatEvaluation(
  value: number | null,
  mate: number | null,
): string | null {
  if (mate !== null) return `${mate > 0 ? "M" : "-M"}${Math.abs(mate)}`;
  if (value === null) return null;
  return `${value >= 0 ? "+" : ""}${(value / 100).toFixed(1)}`;
}

function ratingLabel(name: string, rating: number | null): string {
  return rating ? `${name} · ${rating}` : name;
}
