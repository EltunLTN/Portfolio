import assert from "node:assert/strict";
import test from "node:test";
import { ANALYSIS_PRESETS } from "../../config/chess-analysis";
import {
  ANALYSIS_INSERT_ROWS_PER_STATEMENT,
  STOCKFISH_ENGINE_NAME,
  STOCKFISH_ENGINE_VERSION,
  chunkAnalysisMoves,
  validateAnalysisSubmission,
} from "../../lib/chess/analysis-payload";
import { parsePgn } from "../../lib/chess/pgn-parser";

const parsed = parsePgn(`
[Event "Payload test"]
[Site "Local"]
[Date "2026.07.29"]
[Round "1"]
[White "Alpha"]
[Black "Beta"]
[Result "1-0"]

1. e4 e5 2. Nf3 Nc6 1-0
`);

function validPayload() {
  return {
    gameId: "game-1",
    preset: "quick",
    engineName: STOCKFISH_ENGINE_NAME,
    engineVersion: STOCKFISH_ENGINE_VERSION,
    depth: ANALYSIS_PRESETS.quick.depth,
    multiPv: ANALYSIS_PRESETS.quick.multiPv,
    totalPlyCount: parsed.moves.length,
    moves: parsed.moves.map((move) => ({
      ...move,
      evaluationBefore: 0,
      evaluationAfter: 15,
      mateBefore: null,
      mateAfter: null,
      bestMoveUci: move.uci,
      bestMoveSan: move.san,
      principalVariation: [move.uci],
      centipawnLoss: 0,
      classification: "best",
      explanation: "Best engine move.",
    })),
  };
}

test("validates a complete analysis against the stored PGN", () => {
  const result = validateAnalysisSubmission(validPayload(), "game-1", parsed);
  assert.equal(result.ok, true);
  if (result.ok) assert.equal(result.data.moves.length, parsed.moves.length);
});

test("rejects wrong game, missing ply, non-finite values, and PGN mismatches", () => {
  assert.equal(
    validateAnalysisSubmission(
      { ...validPayload(), gameId: "other" },
      "game-1",
      parsed,
    ).ok,
    false,
  );

  const missing = validPayload();
  missing.moves.pop();
  assert.equal(
    validateAnalysisSubmission(missing, "game-1", parsed).ok,
    false,
  );

  const nonFinite = validPayload();
  nonFinite.moves[0].evaluationAfter = Number.NaN;
  assert.equal(
    validateAnalysisSubmission(nonFinite, "game-1", parsed).ok,
    false,
  );

  const wrongFen = validPayload();
  wrongFen.moves[1].fenAfter = parsed.moves[0].fenAfter;
  assert.equal(
    validateAnalysisSubmission(wrongFen, "game-1", parsed).ok,
    false,
  );
});

test("chunks D1 inserts below the statement variable limit", () => {
  const values = Array.from({ length: 48 }, (_, index) => index);
  const chunks = chunkAnalysisMoves(values);
  assert.equal(ANALYSIS_INSERT_ROWS_PER_STATEMENT, 3);
  assert.equal(chunks.length, 16);
  assert.ok(chunks.every((chunk) => chunk.length <= 3));
  assert.deepEqual(chunks.flat(), values);
});
