import { or, eq, inArray } from "drizzle-orm";
import { getDb } from "@/db";
import { chessConnections, chessGames } from "@/db/schema";
import { ownerApiGuard } from "@/lib/auth/owner";
import { classifyChessImportError } from "@/lib/chess/import-errors";
import { fetchChessComGames, fetchLichessGames, type ChessProvider } from "@/lib/chess/import-providers";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const unauthorized = await ownerApiGuard();
  if (unauthorized) return unauthorized;
  try {
    const raw = await request.text();
    if (raw.length > 20_000) return Response.json({ ok: false, code: "BODY_TOO_LARGE", message: "The request is too large." }, { status: 413 });
    const body = JSON.parse(raw) as { provider?: ChessProvider; username?: string; maximum?: number };
    if (body.provider !== "chess.com" && body.provider !== "lichess") return Response.json({ ok: false, code: "INVALID_PROVIDER", message: "Choose Chess.com or Lichess." }, { status: 400 });
    const maximum = Math.min(100, Math.max(1, Number(body.maximum) || 40));
    const db = getDb();
    const [connection] = await db.select().from(chessConnections).where(eq(chessConnections.provider, body.provider)).limit(1);
    const games = body.provider === "chess.com"
      ? await fetchChessComGames(body.username, maximum)
      : await fetchLichessGames(body.username, maximum, connection?.lastGameAt ? connection.lastGameAt * 1000 : undefined);
    const ids = games.map((game) => game.providerGameId).filter(Boolean);
    const hashes = games.map((game) => game.pgnHash);
    const existing = ids.length || hashes.length
      ? await db.select({ providerGameId: chessGames.providerGameId, pgnHash: chessGames.pgnHash, platformGameUrl: chessGames.platformGameUrl }).from(chessGames)
          .where(or(inArray(chessGames.providerGameId, ids.length ? ids : ["__none__"]), inArray(chessGames.pgnHash, hashes.length ? hashes : ["__none__"])))
      : [];
    const existingIds = new Set(existing.map((row) => row.providerGameId));
    const existingHashes = new Set(existing.map((row) => row.pgnHash));
    const preview = games.map((game) => existingIds.has(game.providerGameId) || existingHashes.has(game.pgnHash)
      ? { ...game, status: "duplicate" as const, statusReason: "Already stored in the archive." }
      : game);
    return Response.json({ ok: true, data: { provider: body.provider, username: body.username, games: preview, resumableFrom: connection?.lastGameAt ?? null } });
  } catch (error) {
    const failure = classifyChessImportError(error, "preview");
    console.error("CHESS_IMPORT_PREVIEW_FAILED", failure.code);
    return Response.json({ ok: false, code: failure.code, message: failure.message }, { status: failure.status });
  }
}
