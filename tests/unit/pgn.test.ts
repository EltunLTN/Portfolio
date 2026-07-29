import assert from "node:assert/strict";
import test from "node:test";
import { Chess } from "chess.js";
import {
  PgnParseError,
  parsePgn,
  validatePgn,
} from "../../lib/chess/pgn-parser";

function pgnFromMoves(moves: string[], headers: Record<string, string> = {}) {
  const game = new Chess();
  Object.entries(headers).forEach(([key, value]) => game.setHeader(key, value));
  moves.forEach((move) => game.move(move));
  return game.pgn();
}

test("parses a valid PGN with headers, FEN reconstruction and castling", () => {
  const pgn = pgnFromMoves(
    ["e4", "e5", "Nf3", "Nc6", "Bc4", "Nf6", "O-O"],
    { White: "Owner", Black: "Opponent", Result: "*" },
  );
  const result = parsePgn(pgn);
  assert.equal(result.whiteName, "Owner");
  assert.equal(result.blackName, "Opponent");
  assert.equal(result.moves.length, 7);
  assert.equal(result.moves.at(-1)?.isCastling, true);
  assert.match(result.finalFen, /^r1bqkb1r\//);
});

test("rejects invalid or empty PGN without silently saving", () => {
  assert.throws(() => parsePgn(""), PgnParseError);
  const result = validatePgn("1. e4 e5 2. Qh5 Nc6 3. Qxe9");
  assert.equal(result.ok, false);
});

test("handles missing headers gracefully", () => {
  const result = parsePgn("1. e4 e5 2. Nf3 Nc6 *");
  assert.equal(result.whiteName, "White");
  assert.equal(result.blackName, "Black");
  assert.equal(result.result, "*");
});

test("supports a custom starting FEN and promotion", () => {
  const pgn = [
    '[SetUp "1"]',
    '[FEN "7k/P7/8/8/8/8/8/7K w - - 0 1"]',
    '[Result "*"]',
    "",
    "1. a8=Q+ *",
  ].join("\n");
  const result = parsePgn(pgn);
  assert.equal(result.initialFen, "7k/P7/8/8/8/8/8/7K w - - 0 1");
  assert.equal(result.moves[0].isPromotion, true);
  assert.equal(result.moves[0].isCheck, true);
});

test("recognizes checkmate", () => {
  const result = parsePgn(
    pgnFromMoves(["f3", "e5", "g4", "Qh4#"], { Result: "0-1" }),
  );
  assert.equal(result.result, "0-1");
  assert.equal(result.moves.at(-1)?.isCheckmate, true);
});

test("accepts draw results, comments and side variations", () => {
  const pgn = [
    '[Result "1/2-1/2"]',
    "",
    "1. e4 {central push} e5 (1... c5) 2. Nf3 Nc6 1/2-1/2",
  ].join("\n");
  const result = parsePgn(pgn);
  assert.equal(result.result, "1/2-1/2");
  assert.equal(result.moves.length, 4);
});
