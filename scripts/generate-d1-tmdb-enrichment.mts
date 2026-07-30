import { readFile, writeFile } from "node:fs/promises";
import { basename } from "node:path";
import { parseImdbCsv } from "../lib/imdb/csv-parser";

const [inputPath, outputPath] = process.argv.slice(2);
const apiKey = process.env.TMDB_API_KEY?.trim();

if (!inputPath || !outputPath || !apiKey) {
  throw new Error(
    "Usage: TMDB_API_KEY=... tsx scripts/generate-d1-tmdb-enrichment.mts <input.csv> <output.sql>",
  );
}
const configuredApiKey = apiKey;

type TmdbMovie = {
  id: number;
  title?: string;
  original_title?: string;
  overview?: string;
  poster_path?: string | null;
  backdrop_path?: string | null;
  release_date?: string;
  runtime?: number | null;
  original_language?: string;
  vote_average?: number;
  vote_count?: number;
  genres?: Array<{ name?: string }>;
  production_countries?: Array<{ name?: string; iso_3166_1?: string }>;
  credits?: {
    crew?: Array<{ job?: string; name?: string }>;
    cast?: Array<{ name?: string; order?: number }>;
  };
  videos?: {
    results?: Array<{
      site?: string;
      type?: string;
      key?: string;
      official?: boolean;
    }>;
  };
};

function sqlValue(value: string | number | null): string {
  if (value === null) return "NULL";
  if (typeof value === "number") {
    return Number.isFinite(value) ? String(value) : "NULL";
  }
  return `'${value.replaceAll("'", "''")}'`;
}

async function tmdbJson<T>(path: string): Promise<T> {
  const separator = path.includes("?") ? "&" : "?";
  const response = await fetch(
    `https://api.themoviedb.org/3${path}${separator}api_key=${encodeURIComponent(configuredApiKey)}`,
  );
  if (!response.ok) {
    throw new Error(`TMDB request failed with status ${response.status}.`);
  }
  return response.json() as Promise<T>;
}

function imageUrl(path: string | null | undefined, size: string): string | null {
  return path ? `https://image.tmdb.org/t/p/${size}${path}` : null;
}

const csv = await readFile(inputPath, "utf8");
const parsed = parseImdbCsv(csv, basename(inputPath));
const statements: string[] = [];
const unmatched: string[] = [];
const now = new Date().toISOString();

for (const [index, record] of parsed.records.entries()) {
  const found = await tmdbJson<{ movie_results?: TmdbMovie[] }>(
    `/find/${encodeURIComponent(record.imdbId)}?external_source=imdb_id&language=en-US`,
  );
  const candidate = found.movie_results?.[0];
  if (!candidate?.id) {
    unmatched.push(record.imdbId);
    continue;
  }

  const movie = await tmdbJson<TmdbMovie>(
    `/movie/${candidate.id}?append_to_response=credits,videos&language=en-US`,
  );
  const director =
    movie.credits?.crew?.find((member) => member.job === "Director")?.name ??
    null;
  const cast = (movie.credits?.cast ?? [])
    .slice()
    .sort((left, right) => (left.order ?? 999) - (right.order ?? 999))
    .map((member) => member.name?.trim())
    .filter((name): name is string => Boolean(name))
    .slice(0, 8);
  const trailer =
    movie.videos?.results?.find(
      (video) =>
        video.site === "YouTube" &&
        video.type === "Trailer" &&
        video.official,
    ) ??
    movie.videos?.results?.find(
      (video) => video.site === "YouTube" && video.type === "Trailer",
    );
  const releaseYear = movie.release_date?.match(/^\d{4}/)?.[0];

  const updates: Record<string, string | number | null> = {
    provider: "tmdb",
    provider_id: String(movie.id),
    title: movie.title?.trim() || record.title,
    original_title: movie.original_title?.trim() || null,
    overview: movie.overview?.trim() || null,
    poster_url: imageUrl(movie.poster_path, "w500"),
    backdrop_url: imageUrl(movie.backdrop_path, "w1280"),
    release_date: movie.release_date || null,
    release_year: releaseYear ? Number(releaseYear) : record.year,
    runtime:
      typeof movie.runtime === "number" && movie.runtime > 0
        ? movie.runtime
        : record.runtimeMinutes,
    genres: JSON.stringify(
      (movie.genres ?? [])
        .map((genre) => genre.name?.trim())
        .filter((name): name is string => Boolean(name)),
    ),
    original_language: movie.original_language || null,
    countries: JSON.stringify(
      (movie.production_countries ?? [])
        .map((country) => country.name?.trim() || country.iso_3166_1)
        .filter((name): name is string => Boolean(name)),
    ),
    director: director?.trim() || null,
    cast: JSON.stringify(cast),
    tmdb_rating:
      typeof movie.vote_average === "number" ? movie.vote_average : null,
    tmdb_vote_count:
      typeof movie.vote_count === "number" ? movie.vote_count : null,
    trailer_url: trailer?.key
      ? `https://www.youtube.com/watch?v=${encodeURIComponent(trailer.key)}`
      : null,
    external_url: `https://www.themoviedb.org/movie/${movie.id}`,
    last_metadata_sync_at: now,
    updated_at: now,
  };

  statements.push(
    `UPDATE films SET ${Object.entries(updates)
      .map(([column, value]) => `\`${column}\` = ${sqlValue(value)}`)
      .join(", ")} WHERE imdb_id = ${sqlValue(record.imdbId)};`,
  );

  if ((index + 1) % 10 === 0) {
    console.log(`Resolved ${index + 1}/${parsed.records.length} IMDb titles.`);
  }
  await new Promise((resolve) => setTimeout(resolve, 75));
}

await writeFile(
  outputPath,
  [
    "-- Generated TMDB enrichment for IMDb-backed film records.",
    "-- Updates metadata only; personal ratings and publication state are preserved.",
    ...statements,
    "",
  ].join("\n"),
  "utf8",
);

console.log(
  JSON.stringify({
    matched: statements.length,
    unmatched,
    invalid: parsed.invalidRows.length,
    outputPath,
  }),
);
