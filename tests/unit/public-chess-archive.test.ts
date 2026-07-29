import assert from "node:assert/strict";
import test from "node:test";
import type { ChessGameRecord } from "../../lib/archive/types";
import {
  chessArchiveMetrics,
  isPublicChessGame,
  ownerOutcome,
} from "../../lib/chess/public-archive";

function game(
  ownerColour: "white" | "black" | null,
  result: ChessGameRecord["result"],
  analysisStatus: ChessGameRecord["analysisStatus"] = "not-started",
  published = true,
): ChessGameRecord {
  return {
    ownerColour,
    result,
    analysisStatus,
    published,
  } as ChessGameRecord;
}

test("derives the owner result without inventing one when colour is unknown", () => {
  assert.equal(ownerOutcome(game("white", "1-0")), "win");
  assert.equal(ownerOutcome(game("black", "1-0")), "loss");
  assert.equal(ownerOutcome(game("black", "0-1")), "win");
  assert.equal(ownerOutcome(game("white", "1/2-1/2")), "draw");
  assert.equal(ownerOutcome(game(null, "1-0")), null);
  assert.equal(ownerOutcome(game("white", "*")), null);
});

test("computes public archive metrics from the supplied published rows only", () => {
  const metrics = chessArchiveMetrics([
    game("white", "1-0", "completed"),
    game("black", "1-0", "failed"),
    game("white", "1/2-1/2", "not-started"),
    game(null, "0-1", "completed"),
    game("white", "1-0", "completed", false),
  ]);
  assert.deepEqual(metrics, {
    games: 4,
    wins: 1,
    draws: 1,
    losses: 1,
    analysed: 2,
  });
});

test("draft games never pass the public visibility boundary", () => {
  assert.equal(isPublicChessGame(game("white", "1-0", "completed", true)), true);
  assert.equal(
    isPublicChessGame(game("white", "1-0", "completed", false)),
    false,
  );
});
