import { count, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { ANALYSIS_PRESETS } from "@/config/chess-analysis";
import { getDb } from "@/db";
import { chessGames, chessMoves } from "@/db/schema";
import type {
  AnalysisPreset,
  ChessMoveClassification,
} from "@/lib/archive/types";
import { ownerApiGuard } from "@/lib/auth/owner";
import {
  calculateEngineAccuracy,
  classificationSummary,
} from "@/lib/chess/accuracy";
import {
  chunkAnalysisMoves,
  validateAnalysisSubmission,
} from "@/lib/chess/analysis-payload";
import { parsePgn } from "@/lib/chess/pgn-parser";

export const dynamic = "force-dynamic";

const PRESETS = new Set<AnalysisPreset>(["quick", "standard", "deep"]);

type ApiErrorCode =
  | "INVALID_JSON"
  | "INVALID_ANALYSIS_STATUS"
  | "INVALID_ANALYSIS_PAYLOAD"
  | "GAME_NOT_FOUND"
  | "PGN_PARSE_FAILED"
  | "ANALYSIS_STATUS_WRITE_FAILED"
  | "ANALYSIS_PERSISTENCE_FAILED"
  | "ANALYSIS_COUNT_MISMATCH";

function errorResponse(
  status: number,
  code: ApiErrorCode,
  message: string,
) {
  return Response.json({ ok: false, code, message }, { status });
}

async function readJson(request: Request): Promise<
  | { ok: true; value: unknown }
  | { ok: false; response: Response }
> {
  try {
    return { ok: true, value: await request.json() };
  } catch {
    return {
      ok: false,
      response: errorResponse(
        400,
        "INVALID_JSON",
        "The request body must be valid JSON.",
      ),
    };
  }
}

function asPreset(value: unknown): AnalysisPreset {
  return typeof value === "string" && PRESETS.has(value as AnalysisPreset)
    ? (value as AnalysisPreset)
    : "standard";
}

function revalidateChessGame(id: string, slug: string) {
  revalidatePath("/admin/chess");
  revalidatePath(`/admin/chess/${id}/edit`);
  revalidatePath(`/admin/chess/${id}/preview`);
  revalidatePath("/about");
  revalidatePath("/about/chess");
  revalidatePath(`/about/chess/${slug}`);
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const unauthorized = await ownerApiGuard();
  if (unauthorized) return unauthorized;

  const body = await readJson(request);
  if (!body.ok) return body.response;
  const payload =
    body.value && typeof body.value === "object"
      ? (body.value as Record<string, unknown>)
      : {};
  const status =
    payload.status === "analysing" ||
    payload.status === "failed" ||
    payload.status === "not-started"
      ? payload.status
      : null;
  if (!status) {
    return errorResponse(
      400,
      "INVALID_ANALYSIS_STATUS",
      "The requested analysis status is invalid.",
    );
  }

  const { id } = await params;
  const preset = asPreset(payload.preset);
  const now = new Date().toISOString();
  const errorCode =
    status === "failed" && typeof payload.errorCode === "string"
      ? payload.errorCode.slice(0, 80)
      : null;
  const errorMessage =
    status === "failed" && typeof payload.error === "string"
      ? payload.error.slice(0, 500)
      : status === "failed"
        ? "Analysis failed."
        : null;

  try {
    const db = getDb();
    const [game] = await db
      .select({ id: chessGames.id, slug: chessGames.slug })
      .from(chessGames)
      .where(eq(chessGames.id, id))
      .limit(1);
    if (!game) {
      return errorResponse(404, "GAME_NOT_FOUND", "Game not found.");
    }

    await db
      .update(chessGames)
      .set({
        analysisStatus: status,
        analysisProgress:
          status === "analysing"
            ? 0
            : Math.max(
                0,
                Math.min(
                  100,
                  Math.round(
                    typeof payload.progress === "number"
                      ? payload.progress
                      : 0,
                  ),
                ),
              ),
        analysisPreset: preset,
        analysisDepth: ANALYSIS_PRESETS[preset].depth,
        analysisMultiPv: ANALYSIS_PRESETS[preset].multiPv,
        analysisErrorCode: errorCode,
        analysisError: errorMessage,
        updatedAt: now,
      })
      .where(eq(chessGames.id, id));
    revalidateChessGame(id, game.slug);
    return Response.json({
      ok: true,
      data: {
        gameId: id,
        analysisStatus: status,
        analysisProgress: 0,
      },
    });
  } catch {
    return errorResponse(
      500,
      "ANALYSIS_STATUS_WRITE_FAILED",
      "The analysis status could not be saved.",
    );
  }
}

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const unauthorized = await ownerApiGuard();
  if (unauthorized) return unauthorized;

  const body = await readJson(request);
  if (!body.ok) return body.response;
  const { id } = await params;
  const db = getDb();
  const [game] = await db
    .select({
      id: chessGames.id,
      slug: chessGames.slug,
      pgn: chessGames.pgn,
    })
    .from(chessGames)
    .where(eq(chessGames.id, id))
    .limit(1);
  if (!game) {
    return errorResponse(404, "GAME_NOT_FOUND", "Game not found.");
  }

  let parsedGame;
  try {
    parsedGame = parsePgn(game.pgn);
  } catch {
    return errorResponse(
      422,
      "PGN_PARSE_FAILED",
      "The stored PGN is no longer valid.",
    );
  }
  const validation = validateAnalysisSubmission(body.value, id, parsedGame);
  if (!validation.ok) {
    return errorResponse(400, validation.code, validation.message);
  }

  const { moves, preset, engineName, engineVersion } = validation.data;
  const accuracyInput = moves.map((move) => ({
    colour: move.colour,
    classification: move.classification as ChessMoveClassification,
    centipawnLoss: move.centipawnLoss,
  }));
  const whiteSummary = classificationSummary(accuracyInput, "white");
  const blackSummary = classificationSummary(accuracyInput, "black");
  const accuracyWhite = calculateEngineAccuracy(accuracyInput, "white");
  const accuracyBlack = calculateEngineAccuracy(accuracyInput, "black");
  const now = new Date().toISOString();
  const moveInsertQueries = chunkAnalysisMoves(moves).map((chunk) =>
    db.insert(chessMoves).values(
      chunk.map((move) => ({
        ...move,
        id: crypto.randomUUID(),
        gameId: id,
        createdAt: now,
      })),
    ),
  );
  const completionQuery = db
    .update(chessGames)
    .set({
      analysisStatus: "completed",
      analysisProgress: 100,
      analysisErrorCode: null,
      analysisError: null,
      engineName,
      engineVersion,
      analysisDepth: ANALYSIS_PRESETS[preset].depth,
      analysisMultiPv: ANALYSIS_PRESETS[preset].multiPv,
      analysisPreset: preset,
      analysedAt: now,
      accuracyWhite,
      accuracyBlack,
      whiteSummary,
      blackSummary,
      brilliantCount: whiteSummary.brilliant + blackSummary.brilliant,
      blunderCount: whiteSummary.blunder + blackSummary.blunder,
      updatedAt: now,
    })
    .where(eq(chessGames.id, id));

  try {
    // D1 executes a batch transactionally. Keeping each insert to three rows
    // also stays safely under D1's per-statement bind-variable limit.
    await db.batch([
      db.delete(chessMoves).where(eq(chessMoves.gameId, id)),
      ...moveInsertQueries,
      completionQuery,
    ]);

    const [saved] = await db
      .select({ value: count() })
      .from(chessMoves)
      .where(eq(chessMoves.gameId, id));
    const movesSaved = Number(saved?.value ?? 0);
    if (movesSaved !== moves.length) {
      await db
        .update(chessGames)
        .set({
          analysisStatus: "failed",
          analysisProgress: 0,
          analysisErrorCode: "ANALYSIS_COUNT_MISMATCH",
          analysisError:
            "The saved move count did not match the completed analysis.",
          updatedAt: new Date().toISOString(),
        })
        .where(eq(chessGames.id, id));
      return errorResponse(
        500,
        "ANALYSIS_COUNT_MISMATCH",
        "The saved move count did not match the completed analysis.",
      );
    }

    revalidateChessGame(id, game.slug);
    return Response.json({
      ok: true,
      data: {
        gameId: id,
        slug: game.slug,
        analysisStatus: "completed",
        analysisProgress: 100,
        movesAnalysed: moves.length,
        movesSaved,
        accuracyWhite,
        accuracyBlack,
      },
    });
  } catch {
    await db
      .update(chessGames)
      .set({
        analysisStatus: "failed",
        analysisProgress: 0,
        analysisErrorCode: "ANALYSIS_PERSISTENCE_FAILED",
        analysisError:
          "The engine finished, but the analysed moves could not be saved.",
        updatedAt: new Date().toISOString(),
      })
      .where(eq(chessGames.id, id))
      .catch(() => undefined);
    revalidateChessGame(id, game.slug);
    return errorResponse(
      500,
      "ANALYSIS_PERSISTENCE_FAILED",
      "The engine finished, but the analysed moves could not be saved. Retry saving the completed results.",
    );
  }
}
