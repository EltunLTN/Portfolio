import {
  CLASSIFICATION_THRESHOLDS,
  MATE_EQUIVALENT_CP,
} from "@/config/chess-analysis";
import type { ChessMoveClassification } from "@/lib/archive/types";

export type MoveClassificationInput = {
  playedMoveUci: string;
  bestMoveUci: string | null;
  centipawnLoss: number | null;
  mateBefore: number | null;
  mateAfter: number | null;
  forced: boolean;
  book: boolean;
  sacrificeCandidate: boolean;
  moverEvaluationBefore: number | null;
  alternativeGap: number | null;
  isRecapture?: boolean;
  isQueenTrade?: boolean;
};

export function scoreToWhitePerspective(
  score: number,
  fen: string,
): number {
  const sideToMove = fen.split(/\s+/)[1];
  return sideToMove === "b" ? -score : score;
}

export function mateToWhitePerspective(
  mate: number,
  fen: string,
): number {
  const sideToMove = fen.split(/\s+/)[1];
  return sideToMove === "b" ? -mate : mate;
}

export function mateAsCentipawns(mate: number): number {
  const sign = mate < 0 ? -1 : 1;
  return sign * (MATE_EQUIVALENT_CP - Math.min(99, Math.abs(mate)) * 100);
}

export function evaluationForMover(
  whiteEvaluation: number,
  colour: "white" | "black",
): number {
  return colour === "white" ? whiteEvaluation : -whiteEvaluation;
}

export function centipawnLossForMover(
  evaluationBeforeWhite: number | null,
  evaluationAfterWhite: number | null,
  colour: "white" | "black",
): number | null {
  if (evaluationBeforeWhite === null || evaluationAfterWhite === null) {
    return null;
  }
  const before = evaluationForMover(evaluationBeforeWhite, colour);
  const after = evaluationForMover(evaluationAfterWhite, colour);
  return Math.max(0, Math.round(before - after));
}

export function isBrilliantMove(input: MoveClassificationInput): boolean {
  const loss = input.centipawnLoss;
  if (
    loss === null ||
    input.forced ||
    input.book ||
    input.isRecapture ||
    input.isQueenTrade ||
    !input.sacrificeCandidate ||
    !input.bestMoveUci ||
    input.playedMoveUci !== input.bestMoveUci ||
    loss > CLASSIFICATION_THRESHOLDS.brilliantMaximumLoss
  ) {
    return false;
  }
  if (
    input.moverEvaluationBefore !== null &&
    input.moverEvaluationBefore >
      CLASSIFICATION_THRESHOLDS.brilliantMaximumStartingAdvantage
  ) {
    return false;
  }
  return (
    input.alternativeGap !== null &&
    input.alternativeGap >=
      CLASSIFICATION_THRESHOLDS.brilliantMinimumAlternativeGap
  );
}

function missedOrAllowedMate(input: MoveClassificationInput): boolean {
  if (input.mateBefore !== null && input.mateBefore > 0) {
    return input.mateAfter === null || input.mateAfter <= 0;
  }
  return input.mateAfter !== null && input.mateAfter < 0;
}

export function classifyMove(
  input: MoveClassificationInput,
): ChessMoveClassification {
  if (input.forced) return "forced";
  if (input.book) return "book";
  if (isBrilliantMove(input)) return "brilliant";
  if (missedOrAllowedMate(input)) return "blunder";

  const loss = input.centipawnLoss;
  if (
    input.bestMoveUci &&
    input.playedMoveUci === input.bestMoveUci
  ) {
    return "best";
  }
  if (loss === null || loss <= CLASSIFICATION_THRESHOLDS.best) return "best";
  if (loss <= CLASSIFICATION_THRESHOLDS.excellent) return "excellent";
  if (loss <= CLASSIFICATION_THRESHOLDS.good) return "good";
  if (loss <= CLASSIFICATION_THRESHOLDS.inaccuracy) return "inaccuracy";
  if (loss <= CLASSIFICATION_THRESHOLDS.mistake) return "mistake";
  return "blunder";
}

export function explainClassification(
  classification: ChessMoveClassification,
  input: MoveClassificationInput,
): string {
  if (classification === "brilliant") {
    return "The move accepts material risk while preserving the engine’s strongest, sufficiently unique continuation.";
  }
  if (classification === "forced") {
    return "This was the only legal move in the position.";
  }
  if (classification === "book") {
    return "The move was matched against a trusted opening reference.";
  }
  if (classification === "best") {
    return input.bestMoveUci === input.playedMoveUci
      ? "The move matches the engine’s first choice."
      : "The move preserves the evaluation with negligible loss.";
  }
  if (classification === "excellent") {
    return "The move keeps the position’s quality with very little evaluation loss.";
  }
  if (classification === "good") {
    return "The move is sound, though the engine preferred a slightly more precise continuation.";
  }
  if (classification === "inaccuracy") {
    return "The move causes a noticeable but non-decisive evaluation change.";
  }
  if (classification === "mistake") {
    return "The move significantly worsens the position according to the engine.";
  }
  if (input.mateAfter !== null && input.mateAfter < 0) {
    return "The move allows a forced mate sequence according to the engine.";
  }
  return "This move caused a severe evaluation change according to the engine.";
}
