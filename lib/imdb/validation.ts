import type {
  ImdbContentMode,
  ImdbCsvRecord,
  ImdbImportType,
} from "./types";

function typeKey(value: string | null): string {
  return (value ?? "").toLowerCase().replace(/[^a-z]/g, "");
}

export function isSupportedImdbType(
  record: Pick<ImdbCsvRecord, "titleType">,
  mode: ImdbContentMode,
): boolean {
  const key = typeKey(record.titleType);
  if (["videogame", "podcastepisode", "musicvideo", "tvepisode"].includes(key)) {
    return false;
  }
  if (key === "movie") return true;
  if (key === "documentary" || key === "tvmovie") {
    return mode !== "movies";
  }
  if (key === "short") {
    return ["include-shorts", "all"].includes(mode);
  }
  if (["tvseries", "tvminiseries"].includes(key)) {
    return false;
  }
  return false;
}

export function defaultWatchStatus(
  importType: ImdbImportType,
): "planned" | "watching" | "completed" {
  if (importType === "ratings" || importType === "checkins") return "completed";
  return "planned";
}

export function importSourceFor(importType: ImdbImportType) {
  return (
    {
      ratings: "imdb-ratings",
      watchlist: "imdb-watchlist",
      checkins: "imdb-checkins",
      list: "imdb-list",
      unknown: "imdb-list",
    } as const
  )[importType];
}
