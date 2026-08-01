import { Chess, type Square } from "chess.js";
import { ANALYSIS_PRESETS } from "@/config/chess-analysis";
import type {
  AnalysisPreset,
  ParsedGame,
  StoredMoveInput,
} from "@/lib/archive/types";
import {
  centipawnLossForMover,
  classifyMove,
  evaluationForMover,
  explainClassification,
  mateAsCentipawns,
  mateToWhitePerspective,
  scoreToWhitePerspective,
} from "./classify-move";
import { StockfishClient, type StockfishPositionResult } from "./stockfish-client";

type AnalysedPosition = {
  bestMove: string | null;
  cpWhite: number | null;
  mateWhite: number | null;
  pv: string[];
  alternativeGap: number | null;
};

export type AnalysisProgress = {
  currentMove: number;
  totalMoves: number;
  percentage: number;
  depth: number;
  elapsedMs: number;
};

function positionResult(
  result: StockfishPositionResult,
  fen: string,
): AnalysedPosition {
  const best = result.lines[0];
  const second = result.lines[1];
  const bestCp =
    best?.cp !== null && best?.cp !== undefined
      ? scoreToWhitePerspective(best.cp, fen)
      : best?.mate !== null && best?.mate !== undefined
        ? mateAsCentipawns(mateToWhitePerspective(best.mate, fen))
        : null;
  const mateWhite =
    best?.mate !== null && best?.mate !== undefined
      ? mateToWhitePerspective(best.mate, fen)
      : null;
  let alternativeGap: number | null = null;
  if (best && second) {
    const bestRaw =
      best.cp ?? (best.mate !== null ? mateAsCentipawns(best.mate) : null);
    const secondRaw =
      second.cp ??
      (second.mate !== null ? mateAsCentipawns(second.mate) : null);
    if (bestRaw !== null && secondRaw !== null) {
      alternativeGap = Math.max(0, bestRaw - secondRaw);
    }
  }
  return {
    bestMove: result.bestMove,
    cpWhite: bestCp,
    mateWhite,
    pv: best?.pv ?? [],
    alternativeGap,
  };
}

function uciToSan(fen: string, uci: string | null): string | null {
  if (!uci || uci.length < 4) return null;
  try {
    const board = new Chess(fen);
    return board.move({
      from: uci.slice(0, 2),
      to: uci.slice(2, 4),
      promotion: uci.slice(4, 5) || undefined,
    }).san;
  } catch {
    return null;
  }
}

export async function analyseParsedGame(
  game: ParsedGame,
  preset: AnalysisPreset,
  client: StockfishClient,
  onProgress: (progress: AnalysisProgress) => void,
): Promise<StoredMoveInput[]> {
  const settings = ANALYSIS_PRESETS[preset];
  const started = performance.now();
  const positions: AnalysedPosition[] = [];
  const fens = [
    game.initialFen,
    ...game.moves.map((move) => move.fenAfter),
  ];

  for (let index = 0; index < fens.length; index += 1) {
    const result = await client.analysePosition(
      fens[index],
      settings.depth,
      settings.multiPv,
    );
    positions.push(positionResult(result, fens[index]));
    const currentMove = Math.min(index + 1, game.moves.length);
    onProgress({
      currentMove,
      totalMoves: game.moves.length,
      percentage: Math.round(((index + 1) / fens.length) * 100),
      depth: settings.depth,
      elapsedMs: performance.now() - started,
    });
  }

  return game.moves.map((move, index) => {
    const before = positions[index];
    const after = positions[index + 1];
    const evaluationBefore = before.cpWhite;
    const evaluationAfter = after.cpWhite;
    const loss = centipawnLossForMover(
      evaluationBefore,
      evaluationAfter,
      move.colour,
    );
    const moverMateBefore =
      before.mateWhite === null
        ? null
        : move.colour === "white"
          ? before.mateWhite
          : -before.mateWhite;
    const moverMateAfter =
      after.mateWhite === null
        ? null
        : move.colour === "white"
          ? after.mateWhite
          : -after.mateWhite;
    const previousMove = index > 0 ? game.moves[index - 1] : null;
    const beforeBoard = new Chess(move.fenBefore);
    const movedPiece = beforeBoard.get(move.uci.slice(0, 2) as Square);
    const capturedPiece = beforeBoard.get(move.uci.slice(2, 4) as Square);
    const isRecapture =
      Boolean(previousMove?.isCapture) &&
      move.isCapture &&
      previousMove?.uci.slice(2, 4) === move.uci.slice(2, 4);
    const input = {
      playedMoveUci: move.uci,
      bestMoveUci: before.bestMove,
      centipawnLoss: loss,
      mateBefore: moverMateBefore,
      mateAfter: moverMateAfter,
      forced: move.legalMoveCount === 1,
      book: false,
      sacrificeCandidate: move.isSacrificeCandidate,
      moverEvaluationBefore:
        evaluationBefore === null
          ? null
          : evaluationForMover(evaluationBefore, move.colour),
      alternativeGap: before.alternativeGap,
      isRecapture,
      isQueenTrade: movedPiece?.type === "q" && capturedPiece?.type === "q",
    };
    const classification = classifyMove(input);
    return {
      ply: move.ply,
      moveNumber: move.moveNumber,
      colour: move.colour,
      san: move.san,
      lan: move.lan,
      uci: move.uci,
      fenBefore: move.fenBefore,
      fenAfter: move.fenAfter,
      evaluationBefore,
      evaluationAfter,
      mateBefore: before.mateWhite,
      mateAfter: after.mateWhite,
      bestMoveUci: before.bestMove,
      bestMoveSan: uciToSan(move.fenBefore, before.bestMove),
      principalVariation: before.pv,
      centipawnLoss: loss,
      classification,
      explanation: explainClassification(classification, input),
      isCapture: move.isCapture,
      isCheck: move.isCheck,
      isCheckmate: move.isCheckmate,
      isPromotion: move.isPromotion,
      isCastling: move.isCastling,
      isSacrificeCandidate: move.isSacrificeCandidate,
    };
  });
}
