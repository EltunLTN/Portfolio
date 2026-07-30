"use client";

import Link from "next/link";
import {
  ArrowDownToLine,
  ArrowLeft,
  Clipboard,
  FlipHorizontal2,
  Route,
  SkipBack,
  SkipForward,
  StepBack,
  StepForward,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import type {
  ChessGameRecord,
  ChessMoveClassification,
  ChessMoveRecord,
  ParsedGame,
} from "@/lib/archive/types";

const PIECES: Record<string, string> = {
  P: "\u2659",
  N: "\u2658",
  B: "\u2657",
  R: "\u2656",
  Q: "\u2655",
  K: "\u2654",
  p: "\u265f",
  n: "\u265e",
  b: "\u265d",
  r: "\u265c",
  q: "\u265b",
  k: "\u265a",
};

const CLASSIFICATION_LABELS: Record<ChessMoveClassification, string> = {
  brilliant: "Brilliant",
  best: "Best",
  excellent: "Excellent",
  good: "Good",
  book: "Book",
  inaccuracy: "Inaccuracy",
  mistake: "Mistake",
  blunder: "Blunder",
  forced: "Forced",
};

const CLASSIFICATION_SYMBOLS: Record<ChessMoveClassification, string> = {
  brilliant: "!!",
  best: "★",
  excellent: "!",
  good: "✓",
  book: "♟",
  inaccuracy: "?!",
  mistake: "?",
  blunder: "??",
  forced: "□",
};

type ViewerMove = ParsedGame["moves"][number] & {
  id: string;
  classification: ChessMoveClassification | null;
  evaluationBefore: number | null;
  evaluationAfter: number | null;
  mateBefore: number | null;
  mateAfter: number | null;
  bestMoveUci: string | null;
  bestMoveSan: string | null;
  principalVariation: string[];
  centipawnLoss: number | null;
  explanation: string | null;
};

function buildViewerMoves(
  parsedGame: ParsedGame,
  storedMoves: ChessMoveRecord[],
  analysisAvailable: boolean,
): ViewerMove[] {
  const storedByPly = new Map(storedMoves.map((move) => [move.ply, move]));
  return parsedGame.moves.map((parsed) => {
    const stored = analysisAvailable ? storedByPly.get(parsed.ply) : null;
    return {
      ...parsed,
      id: stored?.id ?? `pgn-${parsed.ply}`,
      classification: stored?.classification ?? null,
      evaluationBefore: stored?.evaluationBefore ?? null,
      evaluationAfter: stored?.evaluationAfter ?? null,
      mateBefore: stored?.mateBefore ?? null,
      mateAfter: stored?.mateAfter ?? null,
      bestMoveUci: stored?.bestMoveUci ?? null,
      bestMoveSan: stored?.bestMoveSan ?? null,
      principalVariation: stored?.principalVariation ?? [],
      centipawnLoss: stored?.centipawnLoss ?? null,
      explanation: stored?.explanation ?? null,
    };
  });
}

export function GameAnalysis({
  game,
  moves,
  parsedGame,
  preview = false,
  returnHref = "/about/chess",
  returnLabel = "Return to the Chess Archive",
}: {
  game: ChessGameRecord;
  moves: ChessMoveRecord[];
  parsedGame: ParsedGame;
  preview?: boolean;
  returnHref?: string;
  returnLabel?: string;
}) {
  const analysisAvailable =
    game.analysisStatus === "completed" &&
    moves.length === parsedGame.moves.length &&
    moves.length > 0;
  const viewerMoves = useMemo(
    () => buildViewerMoves(parsedGame, moves, analysisAvailable),
    [analysisAvailable, moves, parsedGame],
  );
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(game.ownerColour === "black");
  const [showPvArrows, setShowPvArrows] = useState(false);
  const [clipboardStatus, setClipboardStatus] = useState("");
  const boardRef = useRef<HTMLDivElement>(null);
  const selectedMove = index > 0 ? viewerMoves[index - 1] : null;
  const fen = selectedMove?.fenAfter ?? parsedGame.initialFen ?? STARTING_FEN;
  const evaluation =
    selectedMove?.evaluationAfter ??
    viewerMoves[0]?.evaluationBefore ??
    null;
  const mate =
    selectedMove?.mateAfter ?? viewerMoves[0]?.mateBefore ?? null;

  const criticalMoves = useMemo(() => {
    if (!analysisAvailable) return [];
    const selected = viewerMoves.filter(
      (move) =>
        move.classification === "brilliant" ||
        move.classification === "blunder",
    );
    const firstMistake = viewerMoves.find(
      (move) => move.classification === "mistake",
    );
    const largestLoss = [...viewerMoves]
      .filter((move) => move.centipawnLoss !== null)
      .sort(
        (a, b) => (b.centipawnLoss ?? 0) - (a.centipawnLoss ?? 0),
      )[0];
    for (const candidate of [firstMistake, largestLoss]) {
      if (candidate && !selected.some((move) => move.id === candidate.id)) {
        selected.push(candidate);
      }
    }
    return selected.sort((a, b) => a.ply - b.ply).slice(0, 10);
  }, [analysisAvailable, viewerMoves]);

  const summaryCounts = useMemo(() => {
    const count = (classification: ChessMoveClassification) =>
      viewerMoves.filter((move) => move.classification === classification)
        .length;
    return {
      brilliant: count("brilliant"),
      inaccuracies: count("inaccuracy"),
      mistakes: count("mistake"),
      blunders: count("blunder"),
    };
  }, [viewerMoves]);

  const updateIndex = (value: number) =>
    setIndex(Math.max(0, Math.min(viewerMoves.length, value)));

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
      updateIndex(viewerMoves.length);
    } else if (event.key.toLowerCase() === "f") {
      event.preventDefault();
      setFlipped((value) => !value);
    }
  };

  const copyPgn = async () => {
    try {
      await navigator.clipboard.writeText(game.pgn);
      setClipboardStatus("PGN copied.");
    } catch {
      setClipboardStatus(
        "Clipboard access failed. Select the PGN text manually.",
      );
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
        <Link href={returnHref} className="archive-return">
          <ArrowLeft size={16} aria-hidden="true" /> {returnLabel}
        </Link>
        {preview ? (
          <div className="chess-preview-banner" role="status">
            Authenticated preview ·{" "}
            {game.published
              ? "This version is currently public."
              : "This draft is not visible in the public archive."}
          </div>
        ) : null}
        <header className="game-analysis-header">
          <div>
            <p className="eyebrow">Game analysis</p>
            <h1>{game.title}</h1>
            <p>
              {ratingLabel(game.whiteName, game.whiteRating)}{" "}
              <strong>{game.result}</strong>{" "}
              {ratingLabel(game.blackName, game.blackRating)}
            </p>
          </div>
          <div>
            <span>
              {analysisAvailable ? "saved analysis" : "PGN viewer"}
            </span>
            {game.gameDate ? (
              <span>{game.gameDate.replace(/\./g, "/")}</span>
            ) : null}
            {game.platform ? <span>{game.platform}</span> : null}
          </div>
        </header>

        {!analysisAvailable ? (
          <section className="analysis-unavailable-notice" role="status">
            <strong>
              {game.analysisStatus === "failed"
                ? "Saved engine analysis is currently unavailable."
                : "Engine analysis is not available for this game."}
            </strong>
            <p>
              The interactive board, complete move list, and original PGN remain
              available. No engine labels or evaluations are being inferred.
            </p>
          </section>
        ) : null}

        <div className="game-analysis-layout">
          <section
            className="analysis-board-column"
            aria-label="Chessboard analysis"
          >
            <div className="board-player board-player--top">
              <span>{flipped ? game.whiteName : game.blackName}</span>
              <strong>
                {flipped ? game.whiteRating ?? "—" : game.blackRating ?? "—"}
              </strong>
            </div>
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
                aria-label={`Chessboard after ${index} of ${viewerMoves.length} moves. Use Left and Right Arrow, Home, End, or F to navigate and flip.`}
              >
                <ChessBoard
                  fen={fen}
                  flipped={flipped}
                  currentMove={selectedMove}
                  showPvArrows={showPvArrows}
                />
              </div>
            </div>
            <div className="board-player board-player--bottom">
              <span>{flipped ? game.blackName : game.whiteName}</span>
              <strong>
                {flipped ? game.blackRating ?? "—" : game.whiteRating ?? "—"}
              </strong>
            </div>
            <div className="board-controls" aria-label="Move controls">
              <button
                type="button"
                onClick={() => updateIndex(0)}
                aria-label="First position"
                disabled={index === 0}
              >
                <SkipBack size={18} aria-hidden="true" /> <span>First</span>
              </button>
              <button
                type="button"
                onClick={() => updateIndex(index - 1)}
                aria-label="Previous move"
                disabled={index === 0}
              >
                <StepBack size={18} aria-hidden="true" /> <span>Previous</span>
              </button>
              <span aria-live="polite">
                {index} / {viewerMoves.length}
              </span>
              <button
                type="button"
                onClick={() => updateIndex(index + 1)}
                aria-label="Next move"
                disabled={index === viewerMoves.length}
              >
                <StepForward size={18} aria-hidden="true" /> <span>Next</span>
              </button>
              <button
                type="button"
                onClick={() => updateIndex(viewerMoves.length)}
                aria-label="Last position"
                disabled={index === viewerMoves.length}
              >
                <SkipForward size={18} aria-hidden="true" /> <span>Last</span>
              </button>
              <button
                type="button"
                onClick={() => setFlipped((value) => !value)}
              >
                <FlipHorizontal2 size={18} aria-hidden="true" />{" "}
                <span>Flip</span>
              </button>
            </div>
            {selectedMove?.principalVariation.length ? (
              <button
                type="button"
                className={`pv-arrow-toggle${
                  showPvArrows ? " is-active" : ""
                }`}
                onClick={() => setShowPvArrows((value) => !value)}
                aria-pressed={showPvArrows}
              >
                <Route size={17} aria-hidden="true" />
                {showPvArrows ? "Hide engine line arrows" : "Show engine line arrows"}
              </button>
            ) : null}
          </section>
          <section className="analysis-notation-column">
            <MoveList
              moves={viewerMoves}
              index={index}
              onSelect={updateIndex}
            />
            <MoveDetail move={selectedMove} />
          </section>
        </div>

        {analysisAvailable ? (
          <section className="analysis-disclosure">
            <p>
              Move labels are generated by this portfolio’s Stockfish-based
              analysis rules and may differ from other platforms.
            </p>
            <p>
              Engine accuracy is derived from saved Stockfish evaluations. It is
              not an official Chess.com or Lichess score.
            </p>
          </section>
        ) : null}

        <section className="game-summary">
          <div className="archive-section-heading">
            <p>Game summary</p>
            <span>Archive record</span>
          </div>
          <dl className="game-summary__facts">
            <Fact label="Result" value={game.result} />
            <Fact
              label="White"
              value={ratingLabel(game.whiteName, game.whiteRating)}
            />
            <Fact
              label="Black"
              value={ratingLabel(game.blackName, game.blackRating)}
            />
            <Fact label="Date" value={game.gameDate} />
            <Fact label="Platform" value={game.platform} />
            <Fact label="Time control" value={game.timeControl} />
            <Fact label="Opening" value={game.opening} />
            <Fact label="Variation" value={game.variation} />
            <Fact label="Owner colour" value={game.ownerColour} />
            <Fact label="Moves" value={String(viewerMoves.length)} />
            {analysisAvailable ? (
              <>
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
                      ? `Depth ${game.analysisDepth} · ${
                          game.analysisPreset ?? "custom"
                        }`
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
                  title="Archive accuracy derived from saved Stockfish evaluations."
                />
                <Fact
                  label="Black engine accuracy"
                  value={
                    game.accuracyBlack !== null
                      ? `${game.accuracyBlack.toFixed(1)}`
                      : null
                  }
                  title="Archive accuracy derived from saved Stockfish evaluations."
                />
                <Fact
                  label="Brilliant moves"
                  value={String(summaryCounts.brilliant)}
                />
                <Fact
                  label="Inaccuracies"
                  value={String(summaryCounts.inaccuracies)}
                />
                <Fact
                  label="Mistakes"
                  value={String(summaryCounts.mistakes)}
                />
                <Fact
                  label="Blunders"
                  value={String(summaryCounts.blunders)}
                />
              </>
            ) : null}
          </dl>
          {analysisAvailable && (game.whiteSummary || game.blackSummary) ? (
            <div className="classification-summary">
              <SummaryTable title="White" summary={game.whiteSummary} />
              <SummaryTable title="Black" summary={game.blackSummary} />
            </div>
          ) : null}
        </section>

        {criticalMoves.length ? (
          <section className="critical-moments">
            <div className="archive-section-heading">
              <p>Critical moments</p>
              <span>Jump directly to a turning point</span>
            </div>
            <div>
              {criticalMoves.map((move) => (
                <article
                  key={move.id}
                  className={`critical-moment-card critical-moment-card--${
                    move.classification ?? "neutral"
                  }`}
                >
                  <div>
                    <span>
                      {move.moveNumber}
                      {move.colour === "black" ? "…" : "."} {move.san}
                    </span>
                    <strong>
                      {move.classification
                        ? CLASSIFICATION_LABELS[move.classification]
                        : "Critical move"}
                    </strong>
                  </div>
                  <p>{move.explanation ?? "A major evaluation change."}</p>
                  <dl>
                    <Fact
                      label="Before"
                      value={formatEvaluation(
                        move.evaluationBefore,
                        move.mateBefore,
                      )}
                    />
                    <Fact
                      label="After"
                      value={formatEvaluation(
                        move.evaluationAfter,
                        move.mateAfter,
                      )}
                    />
                  </dl>
                  <button
                    type="button"
                    onClick={() => {
                      updateIndex(move.ply);
                      boardRef.current?.focus();
                    }}
                  >
                    View position
                  </button>
                </article>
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
          <p role="status" aria-live="polite">
            {clipboardStatus}
          </p>
        </details>
      </div>
    </main>
  );
}

const STARTING_FEN =
  "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";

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
  showPvArrows,
}: {
  fen: string;
  flipped: boolean;
  currentMove: ViewerMove | null;
  showPvArrows: boolean;
}) {
  const pieces = new Map(parseFen(fen).map((item) => [item.square, item.piece]));
  const order = squareOrder(flipped);
  const lastSquares = currentMove
    ? [currentMove.uci.slice(0, 2), currentMove.uci.slice(2, 4)]
    : [];
  const destinationSquare = lastSquares[1] ?? null;
  const sideToMove = fen.split(" ")[1];
  const checkedPiece = sideToMove === "w" ? "K" : "k";
  const checkedKing = currentMove?.isCheck
    ? [...pieces.entries()].find(([, piece]) => piece === checkedPiece)?.[0]
    : null;

  return (
    <div
      className="chessboard"
      role="img"
      aria-label={
        currentMove?.classification
          ? `Current chess position. ${currentMove.san} is classified as ${CLASSIFICATION_LABELS[currentMove.classification]}.`
          : "Current chess position"
      }
    >
      {order.map((square, index) => {
        const file = square.charCodeAt(0) - 97;
        const rank = Number(square[1]);
        const dark = (file + rank) % 2 === 1;
        const piece = pieces.get(square);
        const classification =
          square === destinationSquare ? currentMove?.classification : null;
        return (
          <div
            key={square}
            className={`chess-square ${dark ? "is-dark" : "is-light"}${
              lastSquares[0] === square ? " is-last-from" : ""
            }${
              lastSquares[1] === square ? " is-last-to" : ""
            }${checkedKing === square ? " is-check" : ""}${
              checkedKing === square && currentMove?.isCheckmate
                ? " is-checkmate"
                : ""
            }${classification ? " has-classification" : ""
            }`}
          >
            {piece ? (
              <span
                className={`chess-piece ${
                  piece === piece.toUpperCase()
                    ? "chess-piece--white"
                    : "chess-piece--black"
                }`}
                aria-hidden="true"
              >
                {PIECES[piece]}
              </span>
            ) : null}
            {index % 8 === 0 ? (
              <small className="board-coordinate board-coordinate--rank">
                {square[1]}
              </small>
            ) : null}
            {index >= 56 ? (
              <i className="board-coordinate board-coordinate--file">
                {square[0]}
              </i>
            ) : null}
            {classification ? (
              <b
                className={`square-classification square-classification--${classification}`}
                title={CLASSIFICATION_LABELS[classification]}
                aria-hidden="true"
              >
                {CLASSIFICATION_SYMBOLS[classification]}
              </b>
            ) : null}
          </div>
        );
      })}
      {currentMove ? (
        <MoveArrows
          played={currentMove.uci}
          best={currentMove.bestMoveUci}
          principalVariation={
            showPvArrows ? currentMove.principalVariation : []
          }
          flipped={flipped}
        />
      ) : null}
    </div>
  );
}

function MoveArrows({
  played,
  best,
  principalVariation,
  flipped,
}: {
  played: string;
  best: string | null;
  principalVariation: string[];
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
  const pv = principalVariation.slice(0, 3).map(points);
  const markerSuffix = `${played}-${flipped ? "f" : "n"}`.replaceAll(
    /[^a-z0-9-]/gi,
    "",
  );

  return (
    <svg className="move-arrows" viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <marker
          id={`played-head-${markerSuffix}`}
          markerWidth="4"
          markerHeight="4"
          refX="3"
          refY="2"
          orient="auto"
        >
          <path d="M0,0 L4,2 L0,4 Z" />
        </marker>
        <marker
          id={`best-head-${markerSuffix}`}
          markerWidth="4"
          markerHeight="4"
          refX="3"
          refY="2"
          orient="auto"
        >
          <path d="M0,0 L4,2 L0,4 Z" />
        </marker>
      </defs>
      <line
        className="played-arrow"
        x1={playedFrom.x}
        y1={playedFrom.y}
        x2={playedTo.x}
        y2={playedTo.y}
        markerEnd={`url(#played-head-${markerSuffix})`}
      />
      {bestPoints && best !== played ? (
        <line
          className="best-arrow"
          x1={bestPoints[0].x}
          y1={bestPoints[0].y}
          x2={bestPoints[1].x}
          y2={bestPoints[1].y}
          markerEnd={`url(#best-head-${markerSuffix})`}
        />
      ) : null}
      {pv.map(([from, to], pvIndex) => (
        <line
          key={pvIndex}
          className="pv-arrow"
          style={{ opacity: 0.8 - pvIndex * 0.18 }}
          x1={from.x}
          y1={from.y}
          x2={to.x}
          y2={to.y}
          markerEnd={`url(#best-head-${markerSuffix})`}
        />
      ))}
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
      ? `${mate > 0 ? "White" : "Black"} has an estimated forced mate in ${Math.abs(
          mate,
        )}.`
      : evaluation === null
        ? "No engine evaluation is stored for this position."
        : `${evaluation >= 0 ? "White" : "Black"} has an estimated advantage of ${Math.abs(
            evaluation / 100,
          ).toFixed(1)} pawns.`;
  const visiblePercent = flipped ? 100 - whitePercent : whitePercent;
  return (
    <div
      className={`evaluation-bar${flipped ? " is-flipped" : ""}`}
      style={{ "--white-percent": `${visiblePercent}%` } as React.CSSProperties}
    >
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
  moves: ViewerMove[];
  index: number;
  onSelect: (index: number) => void;
}) {
  const rowsRef = useRef<HTMLDivElement>(null);
  const rows = Array.from({ length: Math.ceil(moves.length / 2) }, (_, row) => ({
    number: row + 1,
    white: moves[row * 2],
    black: moves[row * 2 + 1],
  }));

  useEffect(() => {
    rowsRef.current
      ?.querySelector<HTMLElement>(".move-token.is-active")
      ?.scrollIntoView({ block: "nearest" });
  }, [index]);

  return (
    <div className="move-list">
      <div className="move-list__heading">
        <span>Move</span>
        <span>White</span>
        <span>Black</span>
      </div>
      <div className="move-list__rows" ref={rowsRef}>
        {rows.map((row) => (
          <div key={row.number}>
            <span>{row.number}.</span>
            <MoveButton
              move={row.white}
              active={index === row.white?.ply}
              onSelect={onSelect}
            />
            <MoveButton
              move={row.black}
              active={index === row.black?.ply}
              onSelect={onSelect}
            />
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
  move?: ViewerMove;
  active: boolean;
  onSelect: (index: number) => void;
}) {
  if (!move) return <span />;
  const classification = move.classification;
  return (
    <button
      type="button"
      className={`move-token${
        classification ? ` move-token--${classification}` : ""
      }${active ? " is-active" : ""}`}
      onClick={() => onSelect(move.ply)}
      aria-label={
        classification
          ? `${move.san}, ${CLASSIFICATION_LABELS[classification]}`
          : move.san
      }
      aria-pressed={active}
      title={
        classification
          ? CLASSIFICATION_LABELS[classification]
          : "No saved engine label"
      }
    >
      {classification ? (
        <i
          className={`move-classification-symbol move-classification-symbol--${classification}`}
          aria-hidden="true"
        >
          {CLASSIFICATION_SYMBOLS[classification]}
        </i>
      ) : null}
      <span>{move.san}</span>
      {classification ? (
        <small>{CLASSIFICATION_LABELS[classification]}</small>
      ) : null}
    </button>
  );
}

function MoveDetail({ move }: { move: ViewerMove | null }) {
  if (!move) {
    return (
      <div className="move-detail">
        <p className="eyebrow">Starting position</p>
        <h2>Select a move</h2>
        <p>Choose a move in the notation to inspect its board position.</p>
      </div>
    );
  }
  return (
    <div
      className={`move-detail${
        move.classification ? ` move-detail--${move.classification}` : ""
      }`}
    >
      <p className="eyebrow">
        Move {move.moveNumber}
        {move.colour === "black" ? "…" : "."}
      </p>
      <h2>{move.san}</h2>
      <strong>
        {move.classification
          ? `${CLASSIFICATION_SYMBOLS[move.classification]} ${
              CLASSIFICATION_LABELS[move.classification]
            }`
          : "No saved engine label"}
      </strong>
      <p>
        {move.explanation ??
          (move.isCheckmate
            ? "This move delivers checkmate."
            : move.isCheck
              ? "This move gives check."
              : "The position comes directly from the stored PGN.")}
      </p>
      {move.classification ? (
        <dl>
          <Fact
            label="Evaluation before"
            value={formatEvaluation(move.evaluationBefore, move.mateBefore)}
          />
          <Fact
            label="Evaluation after"
            value={formatEvaluation(move.evaluationAfter, move.mateAfter)}
          />
          <Fact
            label="Best move"
            value={move.bestMoveSan ?? move.bestMoveUci}
          />
          <Fact
            label="Centipawn loss"
            value={
              move.centipawnLoss !== null
                ? String(Math.round(move.centipawnLoss))
                : null
            }
          />
        </dl>
      ) : null}
      {move.principalVariation.length ? (
        <div className="engine-line">
          <span>Engine line</span>
          <code>{move.principalVariation.join(" ")}</code>
        </div>
      ) : null}
    </div>
  );
}

function Fact({
  label,
  value,
  title,
}: {
  label: string;
  value: string | null | undefined;
  title?: string;
}) {
  if (value === null || value === undefined || value === "") return null;
  return (
    <div title={title}>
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
        {Object.entries(summary).map(([label, value]) =>
          value ? (
            <div key={label}>
              <dt>
                {
                  CLASSIFICATION_LABELS[
                    label as ChessMoveClassification
                  ]
                }
              </dt>
              <dd>{value}</dd>
            </div>
          ) : null,
        )}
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
