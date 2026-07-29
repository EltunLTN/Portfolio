import { Chess } from "chess.js";
import { ANALYSIS_PRESETS } from "@/config/chess-analysis";
import type {
  AnalysisPreset,
  ParsedGame,
  StoredMoveInput,
} from "@/lib/archive/types";
import { isKnownClassification } from "./accuracy";

export const STOCKFISH_ENGINE_NAME = "Stockfish";
export const STOCKFISH_ENGINE_VERSION = "18 lite single-threaded WASM";
export const ANALYSIS_INSERT_ROWS_PER_STATEMENT = 3;

export type AnalysisSubmission = {
  gameId: string;
  preset: AnalysisPreset;
  engineName: string;
  engineVersion: string;
  depth: number;
  multiPv: number;
  totalPlyCount: number;
  moves: StoredMoveInput[];
};

export type AnalysisValidationResult =
  | { ok: true; data: AnalysisSubmission }
  | { ok: false; code: "INVALID_ANALYSIS_PAYLOAD"; message: string };

const PRESETS = new Set<AnalysisPreset>(["quick", "standard", "deep"]);
const UCI_PATTERN = /^[a-h][1-8][a-h][1-8][qrbn]?$/;

function invalid(message: string): AnalysisValidationResult {
  return { ok: false, code: "INVALID_ANALYSIS_PAYLOAD", message };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function boundedString(
  value: unknown,
  maximum: number,
  allowEmpty = false,
): value is string {
  return (
    typeof value === "string" &&
    value.length <= maximum &&
    (allowEmpty || value.trim().length > 0)
  );
}

function nullableString(
  value: unknown,
  maximum: number,
): value is string | null {
  return value === null || boundedString(value, maximum, true);
}

function nullableFiniteNumber(
  value: unknown,
  maximumAbsoluteValue: number,
): value is number | null {
  return (
    value === null ||
    (typeof value === "number" &&
      Number.isFinite(value) &&
      Math.abs(value) <= maximumAbsoluteValue)
  );
}

function validFen(value: unknown): value is string {
  if (!boundedString(value, 180)) return false;
  try {
    new Chess(value);
    return true;
  } catch {
    return false;
  }
}

function normaliseMove(
  value: unknown,
  expected: ParsedGame["moves"][number],
): StoredMoveInput | null {
  if (!isRecord(value)) return null;
  if (
    value.ply !== expected.ply ||
    value.moveNumber !== expected.moveNumber ||
    value.colour !== expected.colour ||
    value.san !== expected.san ||
    value.lan !== expected.lan ||
    value.uci !== expected.uci ||
    value.fenBefore !== expected.fenBefore ||
    value.fenAfter !== expected.fenAfter ||
    value.isCapture !== expected.isCapture ||
    value.isCheck !== expected.isCheck ||
    value.isCheckmate !== expected.isCheckmate ||
    value.isPromotion !== expected.isPromotion ||
    value.isCastling !== expected.isCastling ||
    value.isSacrificeCandidate !== expected.isSacrificeCandidate
  ) {
    return null;
  }
  if (
    !Number.isInteger(value.ply) ||
    !Number.isInteger(value.moveNumber) ||
    !boundedString(value.san, 32) ||
    !boundedString(value.lan, 32) ||
    !boundedString(value.uci, 5) ||
    !UCI_PATTERN.test(value.uci) ||
    !validFen(value.fenBefore) ||
    !validFen(value.fenAfter) ||
    typeof value.classification !== "string" ||
    !isKnownClassification(value.classification) ||
    !nullableFiniteNumber(value.evaluationBefore, 100_000) ||
    !nullableFiniteNumber(value.evaluationAfter, 100_000) ||
    !nullableFiniteNumber(value.mateBefore, 1_000) ||
    !nullableFiniteNumber(value.mateAfter, 1_000) ||
    !nullableFiniteNumber(value.centipawnLoss, 200_000) ||
    !nullableString(value.bestMoveUci, 5) ||
    (value.bestMoveUci !== null && !UCI_PATTERN.test(value.bestMoveUci)) ||
    !nullableString(value.bestMoveSan, 32) ||
    !nullableString(value.explanation, 800) ||
    !Array.isArray(value.principalVariation) ||
    value.principalVariation.length > 40 ||
    !value.principalVariation.every(
      (move) => typeof move === "string" && UCI_PATTERN.test(move),
    ) ||
    typeof value.isCapture !== "boolean" ||
    typeof value.isCheck !== "boolean" ||
    typeof value.isCheckmate !== "boolean" ||
    typeof value.isPromotion !== "boolean" ||
    typeof value.isCastling !== "boolean" ||
    typeof value.isSacrificeCandidate !== "boolean"
  ) {
    return null;
  }

  return {
    ply: value.ply,
    moveNumber: value.moveNumber,
    colour: value.colour as "white" | "black",
    san: value.san,
    lan: value.lan,
    uci: value.uci,
    fenBefore: value.fenBefore,
    fenAfter: value.fenAfter,
    evaluationBefore: value.evaluationBefore,
    evaluationAfter: value.evaluationAfter,
    mateBefore: value.mateBefore,
    mateAfter: value.mateAfter,
    bestMoveUci: value.bestMoveUci,
    bestMoveSan: value.bestMoveSan,
    principalVariation: [...value.principalVariation],
    centipawnLoss: value.centipawnLoss,
    classification: value.classification,
    explanation: value.explanation,
    isCapture: value.isCapture,
    isCheck: value.isCheck,
    isCheckmate: value.isCheckmate,
    isPromotion: value.isPromotion,
    isCastling: value.isCastling,
    isSacrificeCandidate: value.isSacrificeCandidate,
  };
}

export function validateAnalysisSubmission(
  value: unknown,
  expectedGameId: string,
  parsedGame: ParsedGame,
): AnalysisValidationResult {
  if (!isRecord(value)) return invalid("The request body is not an object.");
  if (value.gameId !== expectedGameId) {
    return invalid("The analysis belongs to a different game.");
  }
  if (
    typeof value.preset !== "string" ||
    !PRESETS.has(value.preset as AnalysisPreset)
  ) {
    return invalid("The analysis preset is not supported.");
  }
  const preset = value.preset as AnalysisPreset;
  const settings = ANALYSIS_PRESETS[preset];
  if (
    value.engineName !== STOCKFISH_ENGINE_NAME ||
    value.engineVersion !== STOCKFISH_ENGINE_VERSION ||
    value.depth !== settings.depth ||
    value.multiPv !== settings.multiPv
  ) {
    return invalid("The engine metadata does not match the selected preset.");
  }
  if (
    value.totalPlyCount !== parsedGame.moves.length ||
    !Array.isArray(value.moves) ||
    value.moves.length !== parsedGame.moves.length ||
    value.moves.length < 1 ||
    value.moves.length > 600
  ) {
    return invalid("The analysed move count does not match the stored PGN.");
  }

  const moves: StoredMoveInput[] = [];
  const seenPly = new Set<number>();
  for (let index = 0; index < value.moves.length; index += 1) {
    const move = normaliseMove(value.moves[index], parsedGame.moves[index]);
    if (!move || seenPly.has(move.ply)) {
      return invalid(`Move ${index + 1} is invalid or duplicated.`);
    }
    seenPly.add(move.ply);
    moves.push(move);
  }

  return {
    ok: true,
    data: {
      gameId: expectedGameId,
      preset,
      engineName: STOCKFISH_ENGINE_NAME,
      engineVersion: STOCKFISH_ENGINE_VERSION,
      depth: settings.depth,
      multiPv: settings.multiPv,
      totalPlyCount: parsedGame.moves.length,
      moves,
    },
  };
}

export function chunkAnalysisMoves<T>(moves: T[]): T[][] {
  const chunks: T[][] = [];
  for (
    let offset = 0;
    offset < moves.length;
    offset += ANALYSIS_INSERT_ROWS_PER_STATEMENT
  ) {
    chunks.push(
      moves.slice(offset, offset + ANALYSIS_INSERT_ROWS_PER_STATEMENT),
    );
  }
  return chunks;
}
