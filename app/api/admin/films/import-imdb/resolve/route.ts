import { ownerApiGuard } from "@/lib/auth/owner";
import { resolveImdbRecords } from "@/lib/imdb/resolve-imdb-title";
import type {
  ImdbContentMode,
  ImdbCsvRecord,
  ImdbImportType,
} from "@/lib/imdb/types";

export const dynamic = "force-dynamic";

const IMPORT_TYPES = new Set([
  "ratings",
  "watchlist",
  "checkins",
  "list",
  "unknown",
]);
const CONTENT_MODES = new Set([
  "movies",
  "movies-documentaries",
  "include-shorts",
  "include-series",
  "all",
]);
const WATCH_STATUSES = new Set(["planned", "watching", "completed"]);

function isPreviewRecord(record: ImdbCsvRecord): boolean {
  return (
    /^tt\d{7,10}$/.test(record?.imdbId ?? "") &&
    Boolean(record?.title?.trim()) &&
    record.title.length <= 500 &&
    Number.isInteger(record.rowNumber) &&
    record.rowNumber > 1 &&
    Array.isArray(record.genres) &&
    record.genres.length <= 50
  );
}

export async function POST(request: Request) {
  const unauthorized = await ownerApiGuard();
  if (unauthorized) return unauthorized;
  try {
    const contentLength = Number(request.headers.get("content-length") ?? 0);
    if (contentLength > 2 * 1024 * 1024) {
      return Response.json(
        {
          ok: false,
          code: "IMPORT_PREVIEW_TOO_LARGE",
          message: "The IMDb preview batch is too large.",
        },
        { status: 413 },
      );
    }
    const body = (await request.json()) as {
      records?: ImdbCsvRecord[];
      importType?: ImdbImportType;
      contentMode?: ImdbContentMode;
      publish?: boolean;
      defaultWatchStatus?: "planned" | "watching" | "completed";
    };
    if (
      !Array.isArray(body.records) ||
      body.records.length < 1 ||
      body.records.length > 2_000 ||
      !IMPORT_TYPES.has(body.importType ?? "") ||
      !CONTENT_MODES.has(body.contentMode ?? "") ||
      !WATCH_STATUSES.has(body.defaultWatchStatus ?? "planned") ||
      !body.records.every(isPreviewRecord)
    ) {
      return Response.json(
        {
          ok: false,
          code: "INVALID_IMPORT_PREVIEW",
          message: "The IMDb preview request is invalid or too large.",
        },
        { status: 400 },
      );
    }
    const items = await resolveImdbRecords({
      records: body.records,
      importType: body.importType!,
      contentMode: body.contentMode!,
      publish: body.publish === true,
      defaultWatchStatus: body.defaultWatchStatus,
    });
    const count = (status: string) =>
      items.filter((item) => item.status === status).length;
    return Response.json({
      ok: true,
      summary: {
        total: items.length,
        matched: count("new") + count("update"),
        new: count("new"),
        updates: count("update"),
        existing: count("already-exists"),
        unmatched: count("unmatched"),
        unsupported: count("unsupported"),
        errors: count("error"),
      },
      items,
    });
  } catch {
    return Response.json(
      {
        ok: false,
        code: "IMPORT_RESOLUTION_FAILED",
        message: "IMDb titles could not be resolved right now.",
      },
      { status: 500 },
    );
  }
}
