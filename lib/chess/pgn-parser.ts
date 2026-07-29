import { Chess, DEFAULT_POSITION, type Color, type Square } from "chess.js";
import type { ParsedGame, ParsedPly } from "@/lib/archive/types";

const VALID_RESULTS = new Set(["1-0", "0-1", "1/2-1/2", "*"]);
const PIECE_VALUES: Record<string, number> = {
  p: 1,
  n: 3,
  b: 3,
  r: 5,
  q: 9,
  k: 100,
};

export class PgnParseError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "PgnParseError";
  }
}

function sacrificeCandidate(
  fenAfter: string,
  to: Square,
  mover: Color,
  movedPiece: string,
  capturedPiece?: string,
): boolean {
  const board = new Chess(fenAfter);
  const opponent: Color = mover === "w" ? "b" : "w";
  if (!board.isAttacked(to, opponent)) return false;
  const atRisk = PIECE_VALUES[movedPiece] ?? 0;
  const gained = capturedPiece ? PIECE_VALUES[capturedPiece] ?? 0 : 0;
  return atRisk - gained >= 2;
}

export function parsePgn(pgn: string): ParsedGame {
  const cleanPgn = pgn.trim();
  if (!cleanPgn) throw new PgnParseError("Paste a complete PGN game.");

  const loaded = new Chess();
  try {
    loaded.loadPgn(cleanPgn, { strict: false });
  } catch (error) {
    const detail = error instanceof Error ? error.message : "Unknown PGN error";
    throw new PgnParseError(`The PGN could not be parsed: ${detail}`);
  }

  const headers = Object.fromEntries(
    Object.entries(loaded.getHeaders()).filter(
      ([, value]) => value.trim() && value.trim() !== "?",
    ),
  );
  const history = loaded.history({ verbose: true });
  if (!history.length) {
    throw new PgnParseError("The PGN does not contain any legal moves.");
  }

  const initialFen =
    headers.SetUp === "1" && headers.FEN ? headers.FEN : DEFAULT_POSITION;
  try {
    new Chess(initialFen);
  } catch {
    throw new PgnParseError("The PGN contains an invalid starting FEN.");
  }

  const moves: ParsedPly[] = history.map((move, index) => {
    const before = new Chess(move.before);
    const after = new Chess(move.after);
    const uci = `${move.from}${move.to}${move.promotion ?? ""}`;
    return {
      ply: index + 1,
      moveNumber: Math.floor(index / 2) + 1,
      colour: move.color === "w" ? "white" : "black",
      san: move.san,
      lan: move.lan,
      uci,
      fenBefore: move.before,
      fenAfter: move.after,
      isCapture: move.isCapture(),
      isCheck: after.isCheck(),
      isCheckmate: after.isCheckmate(),
      isPromotion: move.isPromotion(),
      isCastling: move.isKingsideCastle() || move.isQueensideCastle(),
      isSacrificeCandidate: sacrificeCandidate(
        move.after,
        move.to,
        move.color,
        move.piece,
        move.captured,
      ),
      legalMoveCount: before.moves().length,
    };
  });

  const rawResult = headers.Result ?? "*";
  const result = VALID_RESULTS.has(rawResult)
    ? (rawResult as ParsedGame["result"])
    : "*";
  return {
    headers,
    whiteName: headers.White?.trim() || "White",
    blackName: headers.Black?.trim() || "Black",
    result,
    initialFen,
    finalFen: loaded.fen(),
    moves,
  };
}

export function validatePgn(pgn: string):
  | { ok: true; game: ParsedGame }
  | { ok: false; error: string } {
  try {
    return { ok: true, game: parsePgn(pgn) };
  } catch (error) {
    return {
      ok: false,
      error:
        error instanceof Error
          ? error.message
          : "The PGN could not be parsed.",
    };
  }
}
