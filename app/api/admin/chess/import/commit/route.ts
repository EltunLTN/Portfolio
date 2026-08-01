import { revalidatePath } from "next/cache";
import { getDb } from "@/db";
import { chessConnections, chessGames, chessImportRuns } from "@/db/schema";
import { ownerApiGuard } from "@/lib/auth/owner";
import { classifyChessImportError } from "@/lib/chess/import-errors";
import { pgnSha256, type ChessProvider } from "@/lib/chess/import-providers";
import { parsePgn } from "@/lib/chess/pgn-parser";
import { chessSlug, slugify } from "@/lib/archive/slug";

export const dynamic = "force-dynamic";

type CommitGame = { providerGameId: string; providerUrl: string; providerArchive?: string | null; endTime?: number | null; pgn: string; variant?: string; timeControl?: string | null };

export async function POST(request: Request) {
  const unauthorized = await ownerApiGuard();
  if (unauthorized) return unauthorized;
  const runId = crypto.randomUUID();
  try {
    const raw = await request.text();
    if (raw.length > 2_000_000) return Response.json({ ok: false, code: "BODY_TOO_LARGE", message: "Select a smaller import batch." }, { status: 413 });
    const body = JSON.parse(raw) as { provider?: ChessProvider; username?: string; games?: CommitGame[] };
    if ((body.provider !== "chess.com" && body.provider !== "lichess") || !Array.isArray(body.games) || !body.games.length || body.games.length > 100) {
      return Response.json({ ok: false, code: "INVALID_IMPORT", message: "The selected import is invalid." }, { status: 400 });
    }
    const username = String(body.username ?? "").trim();
    const db = getDb();
    const now = new Date().toISOString();
    await db.insert(chessImportRuns).values({ id: runId, provider: body.provider, username, status: "running", discovered: body.games.length, createdAt: now, updatedAt: now });
    let imported = 0;
    let skipped = 0;
    let latestEnd = 0;
    for (const source of body.games) {
      try {
        if (!source.pgn || !source.providerGameId || !source.providerUrl) { skipped += 1; continue; }
        const parsed = parsePgn(source.pgn);
        const pgnHash = await pgnSha256(source.pgn);
        const ownerColour = parsed.whiteName.toLowerCase() === username.toLowerCase() ? "white" : parsed.blackName.toLowerCase() === username.toLowerCase() ? "black" : null;
        const title = `${parsed.whiteName} vs ${parsed.blackName}`;
        const slug = `${chessSlug(parsed.whiteName, parsed.blackName, parsed.headers.UTCDate ?? parsed.headers.Date)}-${slugify(source.providerGameId).slice(-12)}`;
        const result = await db.insert(chessGames).values({
          id: crypto.randomUUID(), slug, title, pgn: source.pgn.trim(), event: parsed.headers.Event ?? null, site: parsed.headers.Site ?? null,
          gameDate: parsed.headers.UTCDate ?? parsed.headers.Date ?? null, round: parsed.headers.Round ?? null,
          whiteName: parsed.whiteName, blackName: parsed.blackName,
          whiteRating: Number(parsed.headers.WhiteElo) || null, blackRating: Number(parsed.headers.BlackElo) || null,
          result: parsed.result, ownerColour, platform: body.provider, platformGameUrl: source.providerUrl,
          providerGameId: source.providerGameId, providerArchive: source.providerArchive ?? null,
          providerWhiteUsername: parsed.whiteName, providerBlackUsername: parsed.blackName,
          providerEndTime: source.endTime ?? null, providerSyncedAt: now, pgnHash,
          variant: source.variant ?? "standard", timeControl: source.timeControl ?? parsed.headers.TimeControl ?? null,
          eco: parsed.headers.ECO ?? null, opening: parsed.headers.Opening ?? null, variation: parsed.headers.Variation ?? null,
          initialFen: parsed.initialFen, finalFen: parsed.finalFen, analysisStatus: "not-started", published: false,
          createdAt: now, updatedAt: now,
        }).onConflictDoNothing();
        if (result.meta.changes) imported += 1; else skipped += 1;
        latestEnd = Math.max(latestEnd, source.endTime ?? 0);
      } catch { skipped += 1; }
    }
    await db.insert(chessConnections).values({ id: crypto.randomUUID(), provider: body.provider, username, lastGameAt: latestEnd || null, lastSyncedAt: now, createdAt: now, updatedAt: now })
      .onConflictDoUpdate({ target: chessConnections.provider, set: { username, lastGameAt: latestEnd || null, lastSyncedAt: now, updatedAt: now } });
    await db.update(chessImportRuns).set({ status: "completed", imported, skipped, completedAt: now, updatedAt: now }).where((await import("drizzle-orm")).eq(chessImportRuns.id, runId));
    for (const path of ["/admin/chess", "/admin/chess/import", "/about/chess"]) revalidatePath(path);
    return Response.json({ ok: true, data: { imported, skipped, runId } });
  } catch (error) {
    const failure = classifyChessImportError(error, "commit");
    console.error("CHESS_IMPORT_COMMIT_FAILED", failure.code);
    return Response.json({ ok: false, code: failure.code, message: failure.message }, { status: failure.status });
  }
}
