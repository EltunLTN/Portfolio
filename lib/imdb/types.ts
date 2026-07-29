import type { FilmSearchResult, WatchStatus } from "@/lib/archive/types";

export type ImdbImportType =
  | "ratings"
  | "watchlist"
  | "checkins"
  | "list"
  | "unknown";

export type ImdbContentMode =
  | "movies"
  | "movies-documentaries"
  | "include-shorts"
  | "include-series"
  | "all";

export type ImdbCsvRecord = {
  rowNumber: number;
  imdbId: string;
  title: string;
  originalTitle: string | null;
  titleType: string | null;
  year: number | null;
  runtimeMinutes: number | null;
  genres: string[];
  imdbUrl: string | null;
  imdbRating: number | null;
  imdbVoteCount: number | null;
  personalRating: number | null;
  dateRated: string | null;
  createdAtSource: string | null;
  modifiedAtSource: string | null;
  description: string | null;
};

export type ImdbInvalidRow = {
  rowNumber: number;
  imdbId: string | null;
  title: string | null;
  reason: string;
};

export type ImdbCsvParseResult = {
  fileName: string;
  headers: string[];
  encoding: "UTF-8" | "UTF-8 with BOM";
  importType: ImdbImportType;
  records: ImdbCsvRecord[];
  invalidRows: ImdbInvalidRow[];
  duplicateRows: ImdbInvalidRow[];
};

export type ImdbPreviewStatus =
  | "new"
  | "update"
  | "already-exists"
  | "unmatched"
  | "unsupported"
  | "invalid"
  | "error";

export type ImdbImportPreviewItem = {
  rowNumber: number;
  selected: boolean;
  status: ImdbPreviewStatus;
  reason: string | null;
  imdb: ImdbCsvRecord;
  tmdb: FilmSearchResult | null;
  existingFilmId: string | null;
  existingFilmSlug: string | null;
  proposedValues: {
    watchStatus: WatchStatus;
    personalRating: number | null;
    dateRated: string | null;
    published: boolean;
    featured: boolean;
  };
};

export type ExistingFilmPolicy =
  | "update-rating-status"
  | "empty-only"
  | "preserve"
  | "skip";

export type ImdbCommitItem = {
  imdb: ImdbCsvRecord;
  tmdbId: string;
  proposedValues: ImdbImportPreviewItem["proposedValues"];
};

export type ImdbImportOutcome = {
  imdbId: string;
  title: string;
  status: "added" | "updated" | "skipped" | "failed";
  filmId?: string;
  slug?: string;
  message: string;
};
