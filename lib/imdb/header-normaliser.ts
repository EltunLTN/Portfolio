const ALIASES: Record<string, string> = {
  const: "imdbId",
  "imdb title id": "imdbId",
  "title id": "imdbId",
  tconst: "imdbId",
  title: "title",
  "original title": "originalTitle",
  url: "imdbUrl",
  "imdb url": "imdbUrl",
  "title type": "titleType",
  type: "titleType",
  year: "year",
  "release year": "year",
  "runtime mins": "runtimeMinutes",
  "runtime minutes": "runtimeMinutes",
  runtime: "runtimeMinutes",
  genres: "genres",
  "imdb rating": "imdbRating",
  "num votes": "imdbVoteCount",
  votes: "imdbVoteCount",
  "your rating": "personalRating",
  "my rating": "personalRating",
  "date rated": "dateRated",
  created: "createdAtSource",
  "date created": "createdAtSource",
  modified: "modifiedAtSource",
  description: "description",
};

export function headerKey(value: string): string {
  return value
    .replace(/^\uFEFF/, "")
    .trim()
    .toLowerCase()
    .replace(/[()[\]]/g, " ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

export function normaliseHeader(value: string): string | null {
  return ALIASES[headerKey(value)] ?? null;
}

export function buildHeaderMap(headers: string[]) {
  const map = new Map<string, number>();
  const duplicates: string[] = [];
  headers.forEach((header, index) => {
    const canonical = normaliseHeader(header);
    if (!canonical) return;
    if (map.has(canonical)) duplicates.push(header);
    else map.set(canonical, index);
  });
  return { map, duplicates };
}
