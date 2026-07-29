import { headerKey } from "./header-normaliser";
import type { ImdbImportType } from "./types";

export function detectImdbImportType(
  headers: string[],
  fileName = "",
): ImdbImportType {
  const keys = new Set(headers.map(headerKey));
  const name = fileName.toLowerCase();
  if (keys.has("your rating") || keys.has("date rated")) return "ratings";
  if (name.includes("check") || keys.has("check ins")) return "checkins";
  if (name.includes("watchlist")) return "watchlist";
  if (keys.has("created") && !keys.has("your rating")) return "watchlist";
  if (
    keys.has("const") ||
    keys.has("imdb title id") ||
    keys.has("title id") ||
    keys.has("tconst")
  ) {
    return "list";
  }
  return "unknown";
}
