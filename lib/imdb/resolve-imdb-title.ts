import { and, eq, inArray } from "drizzle-orm";
import { getDb } from "@/db";
import { films } from "@/db/schema";
import { findTmdbMovieByImdbId } from "@/lib/films/tmdb";
import type {
  ImdbContentMode,
  ImdbCsvRecord,
  ImdbImportPreviewItem,
  ImdbImportType,
} from "./types";
import { defaultWatchStatus, isSupportedImdbType } from "./validation";

export async function mapWithConcurrency<T, R>(
  values: T[],
  limit: number,
  worker: (value: T, index: number) => Promise<R>,
): Promise<R[]> {
  const results = new Array<R>(values.length);
  let cursor = 0;
  async function run() {
    while (cursor < values.length) {
      const index = cursor;
      cursor += 1;
      results[index] = await worker(values[index], index);
    }
  }
  await Promise.all(
    Array.from({ length: Math.min(limit, values.length) }, () => run()),
  );
  return results;
}

export async function resolveImdbRecords(options: {
  records: ImdbCsvRecord[];
  importType: ImdbImportType;
  contentMode: ImdbContentMode;
  publish: boolean;
  defaultWatchStatus?: "planned" | "watching" | "completed";
}): Promise<ImdbImportPreviewItem[]> {
  const {
    records,
    importType,
    contentMode,
    publish,
    defaultWatchStatus: selectedWatchStatus,
  } = options;
  const db = getDb();
  const imdbIds = records.map((record) => record.imdbId);
  const existing = imdbIds.length
    ? await db
        .select()
        .from(films)
        .where(inArray(films.imdbId, imdbIds))
    : [];
  const existingByImdb = new Map(
    existing.filter((film) => film.imdbId).map((film) => [film.imdbId!, film]),
  );

  return mapWithConcurrency(records, 4, async (record) => {
    const proposedValues = {
      watchStatus:
        importType === "list" || importType === "unknown"
          ? (selectedWatchStatus ?? defaultWatchStatus(importType))
          : defaultWatchStatus(importType),
      personalRating: record.personalRating,
      dateRated: record.dateRated,
      published: publish,
      featured: false,
    };
    if (!isSupportedImdbType(record, contentMode)) {
      return {
        rowNumber: record.rowNumber,
        selected: false,
        status: "unsupported",
        reason: `Unsupported title type: ${record.titleType ?? "unknown"}.`,
        imdb: record,
        tmdb: null,
        existingFilmId: null,
        existingFilmSlug: null,
        proposedValues,
      };
    }
    try {
      const found = await findTmdbMovieByImdbId(record.imdbId);
      if (found.status === "unmatched") {
        return {
          rowNumber: record.rowNumber,
          selected: false,
          status: "unmatched",
          reason: "TMDB returned no movie for this IMDb ID.",
          imdb: record,
          tmdb: null,
          existingFilmId: null,
          existingFilmSlug: null,
          proposedValues,
        };
      }
      if (found.status === "multiple") {
        return {
          rowNumber: record.rowNumber,
          selected: false,
          status: "unmatched",
          reason: "TMDB returned multiple candidates; owner review is required.",
          imdb: record,
          tmdb: null,
          existingFilmId: null,
          existingFilmSlug: null,
          proposedValues,
        };
      }
      const exactImdb = existingByImdb.get(record.imdbId);
      const [exactTmdb] = exactImdb
        ? [exactImdb]
        : await db
            .select()
            .from(films)
            .where(
              and(
                eq(films.provider, "tmdb"),
                eq(films.providerId, found.result.providerId),
              ),
            )
            .limit(1);
      const current = exactImdb ?? exactTmdb ?? null;
      return {
        rowNumber: record.rowNumber,
        selected: true,
        status: current ? "update" : "new",
        reason: current
          ? "An existing archive record matches this IMDb or TMDB ID."
          : null,
        imdb: record,
        tmdb: found.result,
        existingFilmId: current?.id ?? null,
        existingFilmSlug: current?.slug ?? null,
        proposedValues: {
          ...proposedValues,
          published: current?.published ?? publish,
          featured: current?.featured ?? false,
        },
      };
    } catch (error) {
      return {
        rowNumber: record.rowNumber,
        selected: false,
        status: "error",
        reason:
          error instanceof Error
            ? error.message
            : "TMDB resolution failed for this row.",
        imdb: record,
        tmdb: null,
        existingFilmId: null,
        existingFilmSlug: null,
        proposedValues,
      };
    }
  });
}
