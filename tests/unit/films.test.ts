import assert from "node:assert/strict";
import test from "node:test";
import {
  normalizeTmdbDetails,
  normalizeTmdbSearchResult,
} from "../../lib/films/tmdb";

test("normalizes a TMDB search result with year and missing poster", () => {
  const result = normalizeTmdbSearchResult({
    id: 42,
    title: "A Film",
    original_title: "Un Film",
    release_date: "2024-03-10",
    poster_path: null,
    original_language: "fr",
  });
  assert.ok(result);
  assert.equal(result.providerId, "42");
  assert.equal(result.releaseYear, 2024);
  assert.equal(result.posterUrl, undefined);
  assert.equal(result.externalUrl, "https://www.themoviedb.org/movie/42");
});

test("extracts director, ordered cast, genres and official trailer", () => {
  const result = normalizeTmdbDetails({
    id: 7,
    title: "Details",
    release_date: "",
    genres: [{ name: "Drama" }, { name: "Mystery" }],
    credits: {
      crew: [
        { job: "Writer", name: "Writer" },
        { job: "Director", name: "Director Name" },
      ],
      cast: [
        { name: "Second", order: 2 },
        { name: "First", order: 1 },
      ],
    },
    videos: {
      results: [
        {
          site: "YouTube",
          type: "Trailer",
          key: "official-key",
          official: true,
        },
      ],
    },
  });
  assert.ok(result);
  assert.equal(result.director, "Director Name");
  assert.deepEqual(result.cast, ["First", "Second"]);
  assert.deepEqual(result.genres, ["Drama", "Mystery"]);
  assert.equal(
    result.trailerUrl,
    "https://www.youtube.com/watch?v=official-key",
  );
});

test("rejects a provider result without a stable id", () => {
  assert.equal(normalizeTmdbSearchResult({ title: "No id" }), null);
});
