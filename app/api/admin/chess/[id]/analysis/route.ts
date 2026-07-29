import { eq } from "drizzle-orm";
import { ANALYSIS_PRESETS } from "@/config/chess-analysis";
import { getDb } from "@/db";
import { chessGames, chessMoves } from "@/db/schema";
import type {
  AnalysisPreset,
  ChessMoveClassification,
  StoredMoveInput,
} from "@/lib/archive/types";
import { ownerApiGuard } from "@/lib/auth/owner";
import {
  calculateEngineAccuracy,
  classificationSummary,
  isKnownClassification,
} from "@/lib/chess/accuracy";

export const dynamic = "force-dynamic";

const PRESETS = new Set<AnalysisPreset>(["quick", "standard", "deep"]);

function asPreset(value: unknown): AnalysisPreset {
  return typeof value === "string" && PRESETS.has(value as AnalysisPreset)
    ? (value as AnalysisPreset)
    : "standard";
}

function validMove(
  value: unknown,
  expectedPly: number,
): value is StoredMoveInput {
  if (!value || typeof value !== "object") return false;
  const move = value as Record<string, unknown>;
  return (
    move.ply === expectedPly &&
    typeof move.moveNumber === "number" &&
    (move.colour === "white" || move.colour === "black") &&
    typeof move.san === "string" &&
    typeof move.lan === "string" &&
    typeof move.uci === "string" &&
    typeof move.fenBefore === "string" &&
    typeof move.fenAfter === "string" &&
    typeof move.classification === "string" &&
    isKnownClassification(move.classification)
  );
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const unauthorized = await ownerApiGuard();
  if (unauthorized) return unauthorized;
  const { id } = await params;
  const payload = (await request.json()) as {
    status?: string;
    preset?: string;
    progress?: number;
    error?: string;
  };
  const status =
    payload.status === "analysing" ||
    payload.status === "failed" ||
    payload.status === "not-started"
      ? payload.status
      : null;
  if (!status) {
    return Response.json({ error: "Invalid analysis status." }, { status: 400 });
  }
  const preset = asPreset(payload.preset);
  await getDb()
    .update(chessGames)
    .set({
      analysisStatus: status,
      analysisProgress: Math.max(
        0,
        Math.min(100, Math.round(payload.progress ?? 0)),
      ),
      analysisPreset: preset,
      analysisDepth: ANALYSIS_PRESETS[preset].depth,
      analysisError:
        status === "failed" ? payload.error?.slice(0, 500) || "Analysis failed." : null,
      updatedAt: new Date().toISOString(),
    })
    .where(eq(chessGames.id, id));
  return Response.json({ ok: true });
}

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const unauthorized = await ownerApiGuard();
  if (unauthorized) return unauthorized;
  const { id } = await params;
  const payload = (await request.json()) as {
    preset?: string;
    moves?: unknown[];
  };
  const preset = asPreset(payload.preset);
  const rawMoves = payload.moves ?? [];
  if (
    !rawMoves.length ||
    rawMoves.length > 600 ||
    !rawMoves.every((move, index) => validMove(move, index + 1))
  ) {
    return Response.json(
      { error: "The analysis payload is invalid or incomplete." },
      { status: 400 },
    );
  }

  const moves = rawMoves as StoredMoveInput[];
  const db = getDb();
  const [game] = await db
    .select({ id: chessGames.id })
    .from(chessGames)
    .where(eq(chessGames.id, id))
    .limit(1);
  if (!game) return Response.json({ error: "Game not found." }, { status: 404 });

  await db.delete(chessMoves).where(eq(chessMoves.gameId, id));
  for (let offset = 0; offset < moves.length; offset += 20) {
    const chunk = moves.slice(offset, offset + 20).map((move) => ({
      ...move,
      id: crypto.randomUUID(),
      gameId: id,
      createdAt: new Date().toISOString(),
    }));
    await db.insert(chessMoves).values(chunk);
  }

  const accuracyInput = moves.map((move) => ({
    colour: move.colour,
    classification: move.classification as ChessMoveClassification,
    centipawnLoss: move.centipawnLoss,
  }));
  const whiteSummary = classificationSummary(accuracyInput, "white");
  const blackSummary = classificationSummary(accuracyInput, "black");
  await db
    .update(chessGames)
    .set({
      analysisStatus: "completed",
      analysisProgress: 100,
      analysisError: null,
      engineName: "Stockfish",
      engineVersion: "18 lite single-threaded WASM",
      analysisDepth: ANALYSIS_PRESETS[preset].depth,
      analysisPreset: preset,
      analysedAt: new Date().toISOString(),
      accuracyWhite: calculateEngineAccuracy(accuracyInput, "white"),
      accuracyBlack: calculateEngineAccuracy(accuracyInput, "black"),
      whiteSummary,
      blackSummary,
      brilliantCount: whiteSummary.brilliant + blackSummary.brilliant,
      blunderCount: whiteSummary.blunder + blackSummary.blunder,
      updatedAt: new Date().toISOString(),
    })
    .where(eq(chessGames.id, id));

  return Response.json({
    ok: true,
    moveCount: moves.length,
    whiteSummary,
    blackSummary,
  });
}
