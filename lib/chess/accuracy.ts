import type {
  ChessClassificationSummary,
  ChessMoveClassification,
} from "@/lib/archive/types";

type AccuracyMove = {
  colour: "white" | "black";
  classification: ChessMoveClassification;
  centipawnLoss: number | null;
};

const CLASSIFICATIONS: ChessMoveClassification[] = [
  "brilliant",
  "best",
  "excellent",
  "good",
  "book",
  "inaccuracy",
  "mistake",
  "blunder",
  "forced",
];

export function emptyClassificationSummary(): ChessClassificationSummary {
  return {
    brilliant: 0,
    best: 0,
    excellent: 0,
    good: 0,
    book: 0,
    inaccuracy: 0,
    mistake: 0,
    blunder: 0,
    forced: 0,
  };
}

export function classificationSummary(
  moves: AccuracyMove[],
  colour: "white" | "black",
): ChessClassificationSummary {
  const summary = emptyClassificationSummary();
  for (const move of moves) {
    if (move.colour === colour) summary[move.classification] += 1;
  }
  return summary;
}

export function calculateEngineAccuracy(
  moves: AccuracyMove[],
  colour: "white" | "black",
): number | null {
  const relevant = moves.filter(
    (move) =>
      move.colour === colour &&
      move.centipawnLoss !== null &&
      move.classification !== "book" &&
      move.classification !== "forced",
  );
  if (!relevant.length) return null;

  const quality = relevant.map((move) => {
    const loss = Math.max(0, Math.min(1_000, move.centipawnLoss ?? 0));
    return 100 * Math.exp(-loss / 260);
  });
  const mean = quality.reduce((sum, value) => sum + value, 0) / quality.length;
  return Math.round(Math.max(0, Math.min(100, mean)) * 10) / 10;
}

export function countClassification(
  summary: ChessClassificationSummary | null,
  classification: ChessMoveClassification,
): number {
  return summary?.[classification] ?? 0;
}

export function isKnownClassification(
  value: string,
): value is ChessMoveClassification {
  return CLASSIFICATIONS.includes(value as ChessMoveClassification);
}
