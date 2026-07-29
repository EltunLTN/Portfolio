import type { FilmSearchResult } from "@/lib/archive/types";
import {
  ProviderRequestError,
  serverFetchJson,
} from "@/lib/http/server-fetch";

const TMDB_API_BASE = "https://api.themoviedb.org/3";
const TMDB_IMAGE_BASE = "https://image.tmdb.org/t/p";

type TmdbSearchMovie = {
  id?: number;
  title?: string;
  original_title?: string;
  overview?: string;
  poster_path?: string | null;
  backdrop_path?: string | null;
  release_date?: string;
  original_language?: string;
  vote_average?: number;
  vote_count?: number;
};

type TmdbSearchResponse = { results?: TmdbSearchMovie[] };
type TmdbFindResponse = {
  movie_results?: TmdbSearchMovie[];
  tv_results?: Array<{ id?: number; name?: string }>;
};

type TmdbMovieDetails = TmdbSearchMovie & {
  runtime?: number | null;
  genres?: Array<{ id?: number; name?: string }>;
  production_countries?: Array<{ iso_3166_1?: string; name?: string }>;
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

function imageUrl(
  path: string | null | undefined,
  size: "w500" | "w1280",
): string | undefined {
  return path ? `${TMDB_IMAGE_BASE}/${size}${path}` : undefined;
}

function releaseYear(date: string | undefined): number | undefined {
  if (!date || !/^\d{4}/.test(date)) return undefined;
  const year = Number.parseInt(date.slice(0, 4), 10);
  return Number.isFinite(year) ? year : undefined;
}

export function normalizeTmdbSearchResult(
  movie: TmdbSearchMovie,
): FilmSearchResult | null {
  if (!movie.id || !movie.title?.trim()) return null;
  return {
    provider: "tmdb",
    providerId: String(movie.id),
    title: movie.title.trim(),
    originalTitle: movie.original_title?.trim() || undefined,
    overview: movie.overview?.trim() || undefined,
    posterUrl: imageUrl(movie.poster_path, "w500"),
    backdropUrl: imageUrl(movie.backdrop_path, "w1280"),
    releaseDate: movie.release_date || undefined,
    releaseYear: releaseYear(movie.release_date),
    genres: [],
    originalLanguage: movie.original_language || undefined,
    countries: [],
    cast: [],
    tmdbRating:
      typeof movie.vote_average === "number" ? movie.vote_average : undefined,
    tmdbVoteCount:
      typeof movie.vote_count === "number" ? movie.vote_count : undefined,
    externalUrl: `https://www.themoviedb.org/movie/${movie.id}`,
  };
}

export function normalizeTmdbDetails(
  movie: TmdbMovieDetails,
): FilmSearchResult | null {
  const basic = normalizeTmdbSearchResult(movie);
  if (!basic) return null;
  const director = movie.credits?.crew?.find(
    (member) => member.job === "Director",
  )?.name;
  const cast = (movie.credits?.cast ?? [])
    .slice()
    .sort((a, b) => (a.order ?? 999) - (b.order ?? 999))
    .map((member) => member.name?.trim())
    .filter((name): name is string => Boolean(name))
    .slice(0, 8);
  const videos = movie.videos?.results ?? [];
  const trailer =
    videos.find(
      (video) =>
        video.site === "YouTube" &&
        video.type === "Trailer" &&
        video.official,
    ) ??
    videos.find(
      (video) => video.site === "YouTube" && video.type === "Trailer",
    );
  return {
    ...basic,
    runtime:
      typeof movie.runtime === "number" && movie.runtime > 0
        ? movie.runtime
        : undefined,
    genres: (movie.genres ?? [])
      .map((genre) => genre.name?.trim())
      .filter((name): name is string => Boolean(name)),
    countries: (movie.production_countries ?? [])
      .map((country) => country.name?.trim() || country.iso_3166_1)
      .filter((name): name is string => Boolean(name)),
    director: director?.trim() || undefined,
    cast,
    trailerUrl: trailer?.key
      ? `https://www.youtube.com/watch?v=${encodeURIComponent(trailer.key)}`
      : undefined,
  };
}

function tmdbAuth(): {
  headers: HeadersInit;
  apiKey: string | null;
} {
  const token = process.env.TMDB_API_TOKEN?.trim();
  const apiKey = process.env.TMDB_API_KEY?.trim() || null;
  if (!token && !apiKey) {
    throw new ProviderRequestError(
      "TMDB is not configured. Add TMDB_API_TOKEN or TMDB_API_KEY to the server environment.",
      503,
    );
  }
  return {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
    apiKey,
  };
}

function addTmdbAuthentication(params: URLSearchParams): HeadersInit {
  const auth = tmdbAuth();
  // Prefer the v3 query key when both credentials are configured. Some edge
  // runtimes rewrite outbound Authorization headers, while query auth is
  // stable for TMDB's server-to-server endpoints.
  if (auth.apiKey) {
    params.set("api_key", auth.apiKey);
    return {};
  }
  return auth.headers;
}

async function tmdbJson<T>(
  url: string,
  init: RequestInit,
  options: { cacheKey: string; ttlMs?: number },
): Promise<T> {
  try {
    return await serverFetchJson<T>(url, init, options);
  } catch (error) {
    if (
      error instanceof ProviderRequestError &&
      (error.status === 429 || (error.status !== undefined && error.status >= 500))
    ) {
      return serverFetchJson<T>(url, init, options);
    }
    throw error;
  }
}

export async function searchTmdbMovies(
  query: string,
): Promise<FilmSearchResult[]> {
  const params = new URLSearchParams({
    query,
    include_adult: "false",
    language: "en-US",
    page: "1",
  });
  const headers = addTmdbAuthentication(params);
  const response = await tmdbJson<TmdbSearchResponse>(
    `${TMDB_API_BASE}/search/movie?${params}`,
    { headers },
    { cacheKey: `tmdb-search:${query.toLowerCase()}` },
  );
  return (response.results ?? [])
    .map(normalizeTmdbSearchResult)
    .filter((item): item is FilmSearchResult => Boolean(item))
    .slice(0, 16);
}

export async function getTmdbMovieDetails(
  id: string,
): Promise<FilmSearchResult> {
  if (!/^\d+$/.test(id)) throw new ProviderRequestError("Invalid TMDB id.", 400);
  const params = new URLSearchParams({
    append_to_response: "credits,videos",
    language: "en-US",
  });
  const headers = addTmdbAuthentication(params);
  const response = await tmdbJson<TmdbMovieDetails>(
    `${TMDB_API_BASE}/movie/${id}?${params}`,
    { headers },
    { cacheKey: `tmdb-details:${id}`, ttlMs: 30 * 60_000 },
  );
  const normalized = normalizeTmdbDetails(response);
  if (!normalized) throw new ProviderRequestError("TMDB returned an invalid film.");
  return normalized;
}

export async function findTmdbMovieByImdbId(
  imdbId: string,
): Promise<
  | { status: "matched"; result: FilmSearchResult }
  | { status: "multiple"; results: FilmSearchResult[] }
  | { status: "unmatched" }
> {
  if (!/^tt\d{7,10}$/.test(imdbId)) {
    throw new ProviderRequestError("Invalid IMDb title ID.", 400);
  }
  const params = new URLSearchParams({
    external_source: "imdb_id",
    language: "en-US",
  });
  const headers = addTmdbAuthentication(params);
  const found = await tmdbJson<TmdbFindResponse>(
    `${TMDB_API_BASE}/find/${encodeURIComponent(imdbId)}?${params}`,
    { headers },
    { cacheKey: `tmdb-imdb:${imdbId}`, ttlMs: 60 * 60_000 },
  );
  const candidates = (found.movie_results ?? [])
    .map(normalizeTmdbSearchResult)
    .filter((item): item is FilmSearchResult => Boolean(item));
  if (!candidates.length) return { status: "unmatched" };
  if (candidates.length > 1) return { status: "multiple", results: candidates };
  return {
    status: "matched",
    result: await getTmdbMovieDetails(candidates[0].providerId),
  };
}
