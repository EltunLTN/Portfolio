import { and, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { getDb } from "@/db";
import { films } from "@/db/schema";
import { getFilmSlugs } from "@/lib/archive/queries";
import { filmSlug, uniqueSlug } from "@/lib/archive/slug";
import { ownerApiGuard } from "@/lib/auth/owner";
import { findTmdbMovieByImdbId } from "@/lib/films/tmdb";
import type {
  ExistingFilmPolicy,
  ImdbCommitItem,
  ImdbImportOutcome,
  ImdbImportType,
} from "@/lib/imdb/types";
import { importSourceFor } from "@/lib/imdb/validation";
import { safeUrl } from "@/lib/archive/form-values";
import type { FilmSearchResult } from "@/lib/archive/types";

export const dynamic = "force-dynamic";

const POLICIES = new Set<ExistingFilmPolicy>([
  "update-rating-status",
  "empty-only",
  "preserve",
  "skip",
]);
const IMPORT_TYPES = new Set<ImdbImportType>([
  "ratings",
  "watchlist",
  "checkins",
  "list",
  "unknown",
]);
const WATCH_STATUSES = new Set(["planned", "watching", "completed"]);

function isIsoDate(value: string | null): boolean {
  if (value === null) return true;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return (
    !Number.isNaN(date.getTime()) &&
    date.toISOString().slice(0, 10) === value
  );
}

function isCommitItem(item: ImdbCommitItem): boolean {
  const rating = item?.imdb?.personalRating;
  return (
    Boolean(item?.imdb?.title?.trim()) &&
    /^tt\d{7,10}$/.test(item?.imdb?.imdbId ?? "") &&
    /^\d+$/.test(item?.tmdbId ?? "") &&
    (rating === null ||
      (Number.isInteger(rating) && rating >= 1 && rating <= 10)) &&
    isIsoDate(item.imdb.dateRated) &&
    Boolean(item.proposedValues) &&
    WATCH_STATUSES.has(item.proposedValues.watchStatus) &&
    typeof item.proposedValues.published === "boolean" &&
    typeof item.proposedValues.featured === "boolean"
  );
}

export async function POST(request: Request) {
  const unauthorized = await ownerApiGuard();
  if (unauthorized) return unauthorized;
  try {
    const contentLength = Number(request.headers.get("content-length") ?? 0);
    if (contentLength > 1024 * 1024) {
      return Response.json(
        {
          ok: false,
          code: "IMPORT_PAYLOAD_TOO_LARGE",
          message: "The selected import batch is too large.",
        },
        { status: 413 },
      );
    }
    const body = (await request.json()) as {
      items?: ImdbCommitItem[];
      importType?: ImdbImportType;
      existingPolicy?: ExistingFilmPolicy;
      refreshMetadata?: boolean;
    };
    if (
      !Array.isArray(body.items) ||
      body.items.length < 1 ||
      body.items.length > 25 ||
      !POLICIES.has(body.existingPolicy ?? "skip") ||
      !IMPORT_TYPES.has(body.importType ?? "unknown") ||
      !body.items.every(isCommitItem)
    ) {
      return Response.json(
        {
          ok: false,
          code: "INVALID_IMPORT_PAYLOAD",
          message: "The selected import batch is invalid.",
        },
        { status: 400 },
      );
    }

    const db = getDb();
    const now = new Date().toISOString();
    const usedSlugs = await getFilmSlugs();
    const outcomes: ImdbImportOutcome[] = [];
    for (const item of body.items) {
      try {
        if (
          !/^tt\d{7,10}$/.test(item.imdb.imdbId) ||
          !/^\d+$/.test(item.tmdbId)
        ) {
          throw new Error("The external identifiers are invalid.");
        }
        const verified = await findTmdbMovieByImdbId(item.imdb.imdbId);
        if (
          verified.status !== "matched" ||
          verified.result.providerId !== item.tmdbId
        ) {
          throw new Error("TMDB no longer confirms this IMDb match.");
        }
        const [byImdb] = await db
          .select()
          .from(films)
          .where(eq(films.imdbId, item.imdb.imdbId))
          .limit(1);
        const [byTmdb] = byImdb
          ? [byImdb]
          : await db
              .select()
              .from(films)
              .where(
                and(
                  eq(films.provider, "tmdb"),
                  eq(films.providerId, item.tmdbId),
                ),
              )
              .limit(1);
        const existing = byImdb ?? byTmdb ?? null;
        if (existing && body.existingPolicy === "skip") {
          outcomes.push({
            imdbId: item.imdb.imdbId,
            title: item.imdb.title,
            status: "skipped",
            filmId: existing.id,
            slug: existing.slug,
            message: "Existing film preserved.",
          });
          continue;
        }

        const metadata = verified.result;
        if (existing) {
          const personal =
            body.existingPolicy === "update-rating-status"
              ? {
                  personalRating:
                    item.imdb.personalRating ?? existing.personalRating,
                  watchStatus: item.proposedValues.watchStatus,
                  dateRated: item.imdb.dateRated ?? existing.dateRated,
                  watchedAt: item.imdb.dateRated ?? existing.watchedAt,
                }
              : body.existingPolicy === "empty-only"
                ? {
                    personalRating:
                      existing.personalRating ?? item.imdb.personalRating,
                    dateRated: existing.dateRated ?? item.imdb.dateRated,
                    watchedAt: existing.watchedAt ?? item.imdb.dateRated,
                  }
                : {};
          const refreshed = body.refreshMetadata
            ? metadataValues(metadata)
            : {};
          await db
            .update(films)
            .set({
              ...refreshed,
              ...personal,
              imdbId: item.imdb.imdbId,
              importSource: importSourceFor(body.importType ?? "list"),
              imdbRatingSnapshot: item.imdb.imdbRating,
              imdbVoteCountSnapshot: item.imdb.imdbVoteCount,
              lastImportedAt: now,
              lastMetadataSyncAt: body.refreshMetadata
                ? now
                : existing.lastMetadataSyncAt,
              published: item.proposedValues.published || existing.published,
              updatedAt: now,
            })
            .where(eq(films.id, existing.id));
          outcomes.push({
            imdbId: item.imdb.imdbId,
            title: existing.title,
            status: "updated",
            filmId: existing.id,
            slug: existing.slug,
            message: "Existing film updated without replacing personal notes or manual presentation.",
          });
        } else {
          const id = crypto.randomUUID();
          const slug = uniqueSlug(
            filmSlug(metadata.title, metadata.releaseYear),
            usedSlugs,
          );
          usedSlugs.push(slug);
          await db.insert(films).values({
            id,
            slug,
            provider: "tmdb",
            providerId: metadata.providerId,
            imdbId: item.imdb.imdbId,
            importSource: importSourceFor(body.importType ?? "list"),
            ...metadataValues(metadata),
            watchStatus: item.proposedValues.watchStatus,
            personalRating: item.imdb.personalRating,
            watchedAt: item.imdb.dateRated,
            dateRated: item.imdb.dateRated,
            imdbRatingSnapshot: item.imdb.imdbRating,
            imdbVoteCountSnapshot: item.imdb.imdbVoteCount,
            lastImportedAt: now,
            lastMetadataSyncAt: now,
            featured: false,
            published: item.proposedValues.published,
            sortOrder: 0,
            createdAt: now,
            updatedAt: now,
          });
          outcomes.push({
            imdbId: item.imdb.imdbId,
            title: metadata.title,
            status: "added",
            filmId: id,
            slug,
            message: "Film added.",
          });
        }
      } catch (error) {
        outcomes.push({
          imdbId: item.imdb.imdbId,
          title: item.imdb.title,
          status: "failed",
          message:
            error instanceof Error
              ? error.message
              : "This film could not be imported.",
        });
      }
    }

    revalidatePath("/admin/films");
    revalidatePath("/about");
    revalidatePath("/about/cinema");
    for (const outcome of outcomes) {
      if (outcome.slug) revalidatePath(`/about/cinema/${outcome.slug}`);
    }
    return Response.json({ ok: true, outcomes });
  } catch {
    return Response.json(
      {
        ok: false,
        code: "IMPORT_FAILED",
        message: "The selected films could not be imported.",
      },
      { status: 500 },
    );
  }
}

function metadataValues(metadata: FilmSearchResult) {
  return {
    title: metadata.title,
    originalTitle: metadata.originalTitle ?? null,
    overview: metadata.overview ?? null,
    posterUrl: safeUrl(metadata.posterUrl ?? null),
    backdropUrl: safeUrl(metadata.backdropUrl ?? null),
    releaseDate: metadata.releaseDate ?? null,
    releaseYear: metadata.releaseYear ?? null,
    runtime: metadata.runtime ?? null,
    genres: metadata.genres,
    originalLanguage: metadata.originalLanguage ?? null,
    countries: metadata.countries,
    director: metadata.director ?? null,
    cast: metadata.cast,
    tmdbRating: metadata.tmdbRating ?? null,
    tmdbVoteCount: metadata.tmdbVoteCount ?? null,
    trailerUrl: safeUrl(metadata.trailerUrl ?? null),
    externalUrl: metadata.externalUrl,
  };
}
