"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getDb } from "@/db";
import { books, chessGames, chessMoves, films } from "@/db/schema";
import {
  booleanValue,
  clampRating,
  integerValue,
  numberValue,
  parseJsonField,
  requiredString,
  safeUrl,
  stringListValue,
  stringValue,
} from "@/lib/archive/form-values";
import {
  getBookSlugs,
  getChessSlugs,
  getFilmSlugs,
} from "@/lib/archive/queries";
import {
  chessSlug,
  filmSlug,
  slugify,
  uniqueSlug,
} from "@/lib/archive/slug";
import type {
  BookSearchResult,
  BookStatus,
  FilmSearchResult,
  WatchStatus,
} from "@/lib/archive/types";
import { parsePgn } from "@/lib/chess/pgn-parser";
import { requireOwnerMutation } from "@/lib/auth/owner";
import { getGoogleBook } from "@/lib/books/google-books";
import { searchOpenLibrary } from "@/lib/books/open-library";
import { getTmdbMovieDetails } from "@/lib/films/tmdb";

const BOOK_STATUSES = new Set<BookStatus>([
  "planned",
  "reading",
  "completed",
  "paused",
]);
const WATCH_STATUSES = new Set<WatchStatus>([
  "planned",
  "watching",
  "completed",
]);

function asBookStatus(value: string | null): BookStatus {
  return value && BOOK_STATUSES.has(value as BookStatus)
    ? (value as BookStatus)
    : "planned";
}

function asWatchStatus(value: string | null): WatchStatus {
  return value && WATCH_STATUSES.has(value as WatchStatus)
    ? (value as WatchStatus)
    : "planned";
}

export async function createBook(formData: FormData) {
  await requireOwnerMutation();
  const selected = parseJsonField<BookSearchResult>(formData, "selectedRecord");
  const manual = booleanValue(formData, "manual");
  const title = manual
    ? requiredString(formData, "title")
    : selected?.title.trim();
  if (!title) throw new Error("Select a book result or use manual entry.");

  const id = crypto.randomUUID();
  const slug = uniqueSlug(title, await getBookSlugs());
  const now = new Date().toISOString();
  await getDb().insert(books).values({
    id,
    slug,
    provider: manual ? "manual" : selected!.provider,
    providerId: manual ? null : selected!.providerId,
    title,
    subtitle: manual ? stringValue(formData, "subtitle") : selected!.subtitle,
    authors: manual
      ? stringListValue(formData, "authors")
      : selected!.authors,
    description: manual
      ? stringValue(formData, "description")
      : selected!.description,
    coverUrl: manual
      ? safeUrl(stringValue(formData, "coverUrl"))
      : safeUrl(selected!.coverUrl ?? null),
    thumbnailUrl: manual
      ? safeUrl(stringValue(formData, "thumbnailUrl"))
      : safeUrl(selected!.thumbnailUrl ?? null),
    publisher: manual
      ? stringValue(formData, "publisher")
      : selected!.publisher,
    publishedDate: manual
      ? stringValue(formData, "publishedDate")
      : selected!.publishedDate,
    pageCount: manual
      ? integerValue(formData, "pageCount")
      : selected!.pageCount,
    language: manual
      ? stringValue(formData, "language")
      : selected!.language,
    isbn10: manual ? stringValue(formData, "isbn10") : selected!.isbn10,
    isbn13: manual ? stringValue(formData, "isbn13") : selected!.isbn13,
    categories: manual
      ? stringListValue(formData, "categories")
      : selected!.categories,
    previewUrl: manual
      ? safeUrl(stringValue(formData, "previewUrl"))
      : safeUrl(selected!.previewUrl ?? null),
    infoUrl: manual
      ? safeUrl(stringValue(formData, "infoUrl"))
      : safeUrl(selected!.infoUrl ?? null),
    readingStatus: asBookStatus(stringValue(formData, "readingStatus")),
    personalRating: clampRating(numberValue(formData, "personalRating")),
    personalNote: stringValue(formData, "personalNote"),
    favouriteQuote: stringValue(formData, "favouriteQuote"),
    startedAt: stringValue(formData, "startedAt"),
    completedAt: stringValue(formData, "completedAt"),
    featured: booleanValue(formData, "featured"),
    published: booleanValue(formData, "published"),
    sortOrder: integerValue(formData, "sortOrder") ?? 0,
    createdAt: now,
    updatedAt: now,
  });
  revalidatePath("/about");
  revalidatePath("/about/library");
  redirect(`/admin/books/${id}/edit?saved=1`);
}

export async function updateBook(id: string, formData: FormData) {
  await requireOwnerMutation();
  const title = requiredString(formData, "title");
  await getDb()
    .update(books)
    .set({
      slug: slugify(requiredString(formData, "slug")),
      title,
      subtitle: stringValue(formData, "subtitle"),
      authors: stringListValue(formData, "authors"),
      description: stringValue(formData, "description"),
      coverUrl: safeUrl(stringValue(formData, "coverUrl")),
      thumbnailUrl: safeUrl(stringValue(formData, "thumbnailUrl")),
      publisher: stringValue(formData, "publisher"),
      publishedDate: stringValue(formData, "publishedDate"),
      pageCount: integerValue(formData, "pageCount"),
      language: stringValue(formData, "language"),
      isbn10: stringValue(formData, "isbn10"),
      isbn13: stringValue(formData, "isbn13"),
      categories: stringListValue(formData, "categories"),
      previewUrl: safeUrl(stringValue(formData, "previewUrl")),
      infoUrl: safeUrl(stringValue(formData, "infoUrl")),
      readingStatus: asBookStatus(stringValue(formData, "readingStatus")),
      personalRating: clampRating(numberValue(formData, "personalRating")),
      personalNote: stringValue(formData, "personalNote"),
      favouriteQuote: stringValue(formData, "favouriteQuote"),
      startedAt: stringValue(formData, "startedAt"),
      completedAt: stringValue(formData, "completedAt"),
      featured: booleanValue(formData, "featured"),
      published: booleanValue(formData, "published"),
      sortOrder: integerValue(formData, "sortOrder") ?? 0,
      updatedAt: new Date().toISOString(),
    })
    .where(eq(books.id, id));
  revalidatePath("/about");
  revalidatePath("/about/library");
  redirect(`/admin/books/${id}/edit?saved=1`);
}

export async function deleteBook(formData: FormData) {
  await requireOwnerMutation();
  const id = requiredString(formData, "id");
  await getDb().delete(books).where(eq(books.id, id));
  revalidatePath("/about");
  revalidatePath("/about/library");
}

export async function setBookPublished(formData: FormData) {
  await requireOwnerMutation();
  const id = requiredString(formData, "id");
  const published = stringValue(formData, "published") === "true";
  await getDb()
    .update(books)
    .set({ published, updatedAt: new Date().toISOString() })
    .where(eq(books.id, id));
  revalidatePath("/admin/books");
  revalidatePath("/about");
  revalidatePath("/about/library");
}

export async function refreshBookMetadata(id: string) {
  await requireOwnerMutation();
  const [book] = await getDb()
    .select()
    .from(books)
    .where(eq(books.id, id))
    .limit(1);
  if (!book || !book.providerId || book.provider === "manual") {
    throw new Error("This manual record has no provider metadata to refresh.");
  }
  const refreshed =
    book.provider === "google-books"
      ? await getGoogleBook(book.providerId)
      : (await searchOpenLibrary(book.title)).find(
          (result) => result.providerId === book.providerId,
        ) ?? null;
  if (!refreshed) {
    throw new Error("The exact provider record could not be refreshed.");
  }
  await getDb()
    .update(books)
    .set({
      title: refreshed.title,
      subtitle: refreshed.subtitle ?? null,
      authors: refreshed.authors,
      description: refreshed.description ?? null,
      coverUrl: safeUrl(refreshed.coverUrl ?? null),
      thumbnailUrl: safeUrl(refreshed.thumbnailUrl ?? null),
      publisher: refreshed.publisher ?? null,
      publishedDate: refreshed.publishedDate ?? null,
      pageCount: refreshed.pageCount ?? null,
      language: refreshed.language ?? null,
      isbn10: refreshed.isbn10 ?? null,
      isbn13: refreshed.isbn13 ?? null,
      categories: refreshed.categories,
      previewUrl: safeUrl(refreshed.previewUrl ?? null),
      infoUrl: safeUrl(refreshed.infoUrl ?? null),
      updatedAt: new Date().toISOString(),
    })
    .where(eq(books.id, id));
  revalidatePath(`/admin/books/${id}/edit`);
  revalidatePath("/about/library");
  redirect(`/admin/books/${id}/edit?saved=refreshed`);
}

export async function createFilm(formData: FormData) {
  await requireOwnerMutation();
  const selected = parseJsonField<FilmSearchResult>(formData, "selectedRecord");
  const manual = booleanValue(formData, "manual");
  const title = manual
    ? requiredString(formData, "title")
    : selected?.title.trim();
  if (!title) throw new Error("Select a film result or use manual entry.");

  const id = crypto.randomUUID();
  const year = manual
    ? integerValue(formData, "releaseYear")
    : selected!.releaseYear;
  const slug = uniqueSlug(filmSlug(title, year), await getFilmSlugs());
  const now = new Date().toISOString();
  await getDb().insert(films).values({
    id,
    slug,
    provider: manual ? "manual" : "tmdb",
    providerId: manual ? null : selected!.providerId,
    title,
    originalTitle: manual
      ? stringValue(formData, "originalTitle")
      : selected!.originalTitle,
    overview: manual
      ? stringValue(formData, "overview")
      : selected!.overview,
    posterUrl: manual
      ? safeUrl(stringValue(formData, "posterUrl"))
      : safeUrl(selected!.posterUrl ?? null),
    backdropUrl: manual
      ? safeUrl(stringValue(formData, "backdropUrl"))
      : safeUrl(selected!.backdropUrl ?? null),
    releaseDate: manual
      ? stringValue(formData, "releaseDate")
      : selected!.releaseDate,
    releaseYear: year,
    runtime: manual ? integerValue(formData, "runtime") : selected!.runtime,
    genres: manual
      ? stringListValue(formData, "genres")
      : selected!.genres,
    originalLanguage: manual
      ? stringValue(formData, "originalLanguage")
      : selected!.originalLanguage,
    countries: manual
      ? stringListValue(formData, "countries")
      : selected!.countries,
    director: manual
      ? stringValue(formData, "director")
      : selected!.director,
    cast: manual ? stringListValue(formData, "cast") : selected!.cast,
    tmdbRating: manual ? null : selected!.tmdbRating,
    tmdbVoteCount: manual ? null : selected!.tmdbVoteCount,
    trailerUrl: manual
      ? safeUrl(stringValue(formData, "trailerUrl"))
      : safeUrl(selected!.trailerUrl ?? null),
    externalUrl: manual
      ? safeUrl(stringValue(formData, "externalUrl"))
      : selected!.externalUrl,
    watchStatus: asWatchStatus(stringValue(formData, "watchStatus")),
    personalRating: clampRating(numberValue(formData, "personalRating")),
    personalNote: stringValue(formData, "personalNote"),
    watchedAt: stringValue(formData, "watchedAt"),
    featured: booleanValue(formData, "featured"),
    published: booleanValue(formData, "published"),
    sortOrder: integerValue(formData, "sortOrder") ?? 0,
    createdAt: now,
    updatedAt: now,
  });
  revalidatePath("/about");
  revalidatePath("/about/cinema");
  redirect(`/admin/films/${id}/edit?saved=1`);
}

export async function updateFilm(id: string, formData: FormData) {
  await requireOwnerMutation();
  await getDb()
    .update(films)
    .set({
      slug: slugify(requiredString(formData, "slug")),
      title: requiredString(formData, "title"),
      originalTitle: stringValue(formData, "originalTitle"),
      overview: stringValue(formData, "overview"),
      posterUrl: safeUrl(stringValue(formData, "posterUrl")),
      backdropUrl: safeUrl(stringValue(formData, "backdropUrl")),
      releaseDate: stringValue(formData, "releaseDate"),
      releaseYear: integerValue(formData, "releaseYear"),
      runtime: integerValue(formData, "runtime"),
      genres: stringListValue(formData, "genres"),
      originalLanguage: stringValue(formData, "originalLanguage"),
      countries: stringListValue(formData, "countries"),
      director: stringValue(formData, "director"),
      cast: stringListValue(formData, "cast"),
      trailerUrl: safeUrl(stringValue(formData, "trailerUrl")),
      externalUrl: safeUrl(stringValue(formData, "externalUrl")),
      watchStatus: asWatchStatus(stringValue(formData, "watchStatus")),
      personalRating: clampRating(numberValue(formData, "personalRating")),
      personalNote: stringValue(formData, "personalNote"),
      watchedAt: stringValue(formData, "watchedAt"),
      featured: booleanValue(formData, "featured"),
      published: booleanValue(formData, "published"),
      sortOrder: integerValue(formData, "sortOrder") ?? 0,
      updatedAt: new Date().toISOString(),
    })
    .where(eq(films.id, id));
  revalidatePath("/about");
  revalidatePath("/about/cinema");
  redirect(`/admin/films/${id}/edit?saved=1`);
}

export async function deleteFilm(formData: FormData) {
  await requireOwnerMutation();
  const id = requiredString(formData, "id");
  await getDb().delete(films).where(eq(films.id, id));
  revalidatePath("/about");
  revalidatePath("/about/cinema");
}

export async function setFilmPublished(formData: FormData) {
  await requireOwnerMutation();
  const id = requiredString(formData, "id");
  const published = stringValue(formData, "published") === "true";
  await getDb()
    .update(films)
    .set({ published, updatedAt: new Date().toISOString() })
    .where(eq(films.id, id));
  revalidatePath("/admin/films");
  revalidatePath("/about");
  revalidatePath("/about/cinema");
}

export async function refreshFilmMetadata(id: string) {
  await requireOwnerMutation();
  const [film] = await getDb()
    .select()
    .from(films)
    .where(eq(films.id, id))
    .limit(1);
  if (!film || !film.providerId || film.provider !== "tmdb") {
    throw new Error("This manual record has no TMDB metadata to refresh.");
  }
  const refreshed = await getTmdbMovieDetails(film.providerId);
  await getDb()
    .update(films)
    .set({
      title: refreshed.title,
      originalTitle: refreshed.originalTitle ?? null,
      overview: refreshed.overview ?? null,
      posterUrl: safeUrl(refreshed.posterUrl ?? null),
      backdropUrl: safeUrl(refreshed.backdropUrl ?? null),
      releaseDate: refreshed.releaseDate ?? null,
      releaseYear: refreshed.releaseYear ?? null,
      runtime: refreshed.runtime ?? null,
      genres: refreshed.genres,
      originalLanguage: refreshed.originalLanguage ?? null,
      countries: refreshed.countries,
      director: refreshed.director ?? null,
      cast: refreshed.cast,
      tmdbRating: refreshed.tmdbRating ?? null,
      tmdbVoteCount: refreshed.tmdbVoteCount ?? null,
      trailerUrl: safeUrl(refreshed.trailerUrl ?? null),
      externalUrl: refreshed.externalUrl,
      updatedAt: new Date().toISOString(),
    })
    .where(eq(films.id, id));
  revalidatePath(`/admin/films/${id}/edit`);
  revalidatePath("/about/cinema");
  redirect(`/admin/films/${id}/edit?saved=refreshed`);
}

export async function createChessGame(formData: FormData) {
  await requireOwnerMutation();
  const pgn = requiredString(formData, "pgn");
  const parsed = parsePgn(pgn);
  const id = crypto.randomUUID();
  const slug = uniqueSlug(
    chessSlug(parsed.whiteName, parsed.blackName, parsed.headers.Date),
    await getChessSlugs(),
  );
  const personalTitle = stringValue(formData, "personalTitle");
  const title =
    personalTitle || `${parsed.whiteName} vs ${parsed.blackName}`;
  const now = new Date().toISOString();
  const ownerColourValue = stringValue(formData, "ownerColour");
  const ownerColour =
    ownerColourValue === "white" || ownerColourValue === "black"
      ? ownerColourValue
      : null;
  const platformValue = stringValue(formData, "platform");
  const platform =
    platformValue === "chess.com" ||
    platformValue === "lichess" ||
    platformValue === "other"
      ? platformValue
      : null;
  const published = booleanValue(formData, "published");

  await getDb().insert(chessGames).values({
    id,
    slug,
    title,
    pgn,
    event: parsed.headers.Event || null,
    site: parsed.headers.Site || null,
    gameDate: parsed.headers.Date || null,
    round: parsed.headers.Round || null,
    whiteName: parsed.whiteName,
    blackName: parsed.blackName,
    whiteRating: toOptionalInteger(parsed.headers.WhiteElo),
    blackRating: toOptionalInteger(parsed.headers.BlackElo),
    result: parsed.result,
    ownerColour,
    platform,
    platformGameUrl: safeUrl(
      stringValue(formData, "platformGameUrl") ||
        parsed.headers.Link ||
        null,
    ),
    timeControl: parsed.headers.TimeControl || null,
    eco: parsed.headers.ECO || null,
    opening: parsed.headers.Opening || null,
    variation: parsed.headers.Variation || null,
    initialFen: parsed.initialFen,
    finalFen: parsed.finalFen,
    personalTitle,
    personalNote: stringValue(formData, "personalNote"),
    featured: booleanValue(formData, "featured"),
    published,
    publishedAt: published ? now : null,
    createdAt: now,
    updatedAt: now,
  });
  revalidatePath("/about");
  revalidatePath("/about/chess");
  revalidatePath(`/about/chess/${slug}`);
  redirect(`/admin/chess/${id}/edit?saved=1`);
}

export async function updateChessGame(id: string, formData: FormData) {
  await requireOwnerMutation();
  const [existing] = await getDb()
    .select({ slug: chessGames.slug })
    .from(chessGames)
    .where(eq(chessGames.id, id))
    .limit(1);
  if (!existing) throw new Error("Game not found.");
  const ownerColourValue = stringValue(formData, "ownerColour");
  const platformValue = stringValue(formData, "platform");
  const nextSlug = slugify(requiredString(formData, "slug"));
  await getDb()
    .update(chessGames)
    .set({
      slug: nextSlug,
      title: requiredString(formData, "title"),
      ownerColour:
        ownerColourValue === "white" || ownerColourValue === "black"
          ? ownerColourValue
          : null,
      platform:
        platformValue === "chess.com" ||
        platformValue === "lichess" ||
        platformValue === "other"
          ? platformValue
          : null,
      platformGameUrl: safeUrl(stringValue(formData, "platformGameUrl")),
      opening: stringValue(formData, "opening"),
      variation: stringValue(formData, "variation"),
      eco: stringValue(formData, "eco"),
      personalTitle: stringValue(formData, "personalTitle"),
      personalNote: stringValue(formData, "personalNote"),
      featured: booleanValue(formData, "featured"),
      sortOrder: integerValue(formData, "sortOrder") ?? 0,
      updatedAt: new Date().toISOString(),
    })
    .where(eq(chessGames.id, id));
  revalidatePath("/about");
  revalidatePath("/about/chess");
  revalidatePath(`/about/chess/${existing.slug}`);
  revalidatePath(`/about/chess/${nextSlug}`);
  revalidatePath(`/admin/chess/${id}/preview`);
  redirect(`/admin/chess/${id}/edit?saved=1`);
}

export async function deleteChessGame(formData: FormData) {
  await requireOwnerMutation();
  const id = requiredString(formData, "id");
  const [existing] = await getDb()
    .select({ slug: chessGames.slug })
    .from(chessGames)
    .where(eq(chessGames.id, id))
    .limit(1);
  await getDb().delete(chessMoves).where(eq(chessMoves.gameId, id));
  await getDb().delete(chessGames).where(eq(chessGames.id, id));
  revalidatePath("/admin/chess");
  revalidatePath("/about");
  revalidatePath("/about/chess");
  if (existing) revalidatePath(`/about/chess/${existing.slug}`);
}

export async function setChessPublished(formData: FormData) {
  await requireOwnerMutation();
  const id = requiredString(formData, "id");
  const published = stringValue(formData, "published") === "true";
  const [existing] = await getDb()
    .select({
      slug: chessGames.slug,
      pgn: chessGames.pgn,
      publishedAt: chessGames.publishedAt,
    })
    .from(chessGames)
    .where(eq(chessGames.id, id))
    .limit(1);
  if (!existing) throw new Error("Game not found.");
  if (published) parsePgn(existing.pgn);
  const now = new Date().toISOString();
  await getDb()
    .update(chessGames)
    .set({
      published,
      publishedAt: published ? existing.publishedAt ?? now : null,
      updatedAt: now,
    })
    .where(eq(chessGames.id, id));
  revalidatePath("/admin/chess");
  revalidatePath(`/admin/chess/${id}/edit`);
  revalidatePath(`/admin/chess/${id}/preview`);
  revalidatePath("/about");
  revalidatePath("/about/chess");
  revalidatePath(`/about/chess/${existing.slug}`);
}

function toOptionalInteger(value: string | undefined): number | null {
  if (!value) return null;
  const parsed = Number.parseInt(value, 10);
  return Number.isFinite(parsed) ? parsed : null;
}
