import assert from "node:assert/strict";
import test from "node:test";
import {
  calculateEngineAccuracy,
  classificationSummary,
} from "../../lib/chess/accuracy";
import {
  centipawnLossForMover,
  classifyMove,
  isBrilliantMove,
  mateAsCentipawns,
  mateToWhitePerspective,
  scoreToWhitePerspective,
} from "../../lib/chess/classify-move";

const baseInput = {
  playedMoveUci: "e2e4",
  bestMoveUci: "e2e4",
  centipawnLoss: 0,
  mateBefore: null,
  mateAfter: null,
  forced: false,
  book: false,
  sacrificeCandidate: false,
  moverEvaluationBefore: 0,
  alternativeGap: 0,
};

test("normalizes centipawn and mate scores to White perspective", () => {
  assert.equal(scoreToWhitePerspective(35, "8/8/8/8/8/8/8/8 w - - 0 1"), 35);
  assert.equal(scoreToWhitePerspective(35, "8/8/8/8/8/8/8/8 b - - 0 1"), -35);
  assert.equal(mateToWhitePerspective(3, "8/8/8/8/8/8/8/8 b - - 0 1"), -3);
  assert.ok(mateAsCentipawns(3) > 90_000);
  assert.ok(mateAsCentipawns(-3) < -90_000);
});

test("calculates mover loss correctly for both colours", () => {
  assert.equal(centipawnLossForMover(100, 40, "white"), 60);
  assert.equal(centipawnLossForMover(-20, 80, "black"), 100);
});

test("classifies best, forced, blunder and missed mate", () => {
  assert.equal(classifyMove(baseInput), "best");
  assert.equal(classifyMove({ ...baseInput, forced: true }), "forced");
  assert.equal(
    classifyMove({
      ...baseInput,
      playedMoveUci: "e2e3",
      centipawnLoss: 500,
    }),
    "blunder",
  );
  assert.equal(
    classifyMove({
      ...baseInput,
      playedMoveUci: "e2e3",
      bestMoveUci: "d1h5",
      mateBefore: 3,
      mateAfter: null,
    }),
    "blunder",
  );
});

test("brilliant heuristic rejects false positives and accepts a unique sound sacrifice", () => {
  assert.equal(
    isBrilliantMove({ ...baseInput, sacrificeCandidate: true }),
    false,
  );
  const valid = {
    ...baseInput,
    sacrificeCandidate: true,
    alternativeGap: 140,
  };
  assert.equal(isBrilliantMove(valid), true);
  assert.equal(classifyMove(valid), "brilliant");
  assert.equal(isBrilliantMove({ ...valid, forced: true }), false);
  assert.equal(isBrilliantMove({ ...valid, isRecapture: true }), false);
  assert.equal(
    isBrilliantMove({ ...valid, moverEvaluationBefore: 900 }),
    false,
  );
});

test("calculates transparent one-decimal accuracy and classification totals", () => {
  const moves = [
    { colour: "white" as const, classification: "best" as const, centipawnLoss: 0 },
    { colour: "black" as const, classification: "forced" as const, centipawnLoss: 0 },
    { colour: "white" as const, classification: "inaccuracy" as const, centipawnLoss: 120 },
    { colour: "black" as const, classification: "blunder" as const, centipawnLoss: 500 },
  ];
  const accuracy = calculateEngineAccuracy(moves, "white");
  assert.equal(typeof accuracy, "number");
  assert.equal(Number(accuracy?.toFixed(1)), accuracy);
  const summary = classificationSummary(moves, "black");
  assert.equal(summary.forced, 1);
  assert.equal(summary.blunder, 1);
});
