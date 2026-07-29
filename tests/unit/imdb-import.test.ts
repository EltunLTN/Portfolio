import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { parseImdbCsv } from "../../lib/imdb/csv-parser";
import { deduplicateImdbRecords } from "../../lib/imdb/deduplicate";
import { detectImdbImportType } from "../../lib/imdb/import-detector";
import {
  defaultWatchStatus,
  isSupportedImdbType,
} from "../../lib/imdb/validation";
import type { ImdbCsvRecord } from "../../lib/imdb/types";

const fixturePath = fileURLToPath(
  new URL("../fixtures/imdb-ratings-sanitized.csv", import.meta.url),
);

test("parses the uploaded Ratings export structure safely", async () => {
  const csv = await readFile(fixturePath, "utf8");
  const result = parseImdbCsv(csv, "imdbratings.csv");
  assert.equal(result.importType, "ratings");
  assert.equal(result.records.length, 2);
  assert.equal(result.invalidRows.length, 0);
  assert.equal(result.records[0].title, "Dreams, Within");
  assert.deepEqual(result.records[0].genres, ["Action", "Sci-Fi"]);
  assert.equal(result.records[1].title, 'A "Quoted" Film');
  assert.equal(result.records[1].personalRating, 8);
});

test("supports UTF-8 BOM, CRLF, empty values, and trailing blank rows", () => {
  const csv =
    '\uFEFFConst,Title,Title Type,Your Rating,Date Rated,Description\r\n' +
    'tt1375666,"Line one\r\nline two",Movie,10,,\r\n\r\n';
  const result = parseImdbCsv(csv, "ratings.csv");
  assert.equal(result.encoding, "UTF-8 with BOM");
  assert.equal(result.records.length, 1);
  assert.equal(result.records[0].title, "Line one\r\nline two");
  assert.equal(result.records[0].dateRated, null);
});

test("reports malformed IDs, ratings, years, dates, and duplicate rows", () => {
  const csv = [
    "Const,Title,Your Rating,Year,Date Rated",
    "bad,Missing ID,8,2020,2025-01-01",
    "tt0000001,Bad rating,11,2020,2025-01-01",
    "tt0000002,Bad year,8,20.5,2025-01-01",
    "tt0000003,Bad date,8,2020,2025-02-31",
    "tt0000004,Valid,,2020,2025-01-01",
    "tt0000004,Duplicate,9,2020,2025-01-02",
  ].join("\n");
  const result = parseImdbCsv(csv, "ratings.csv");
  assert.equal(result.records.length, 1);
  assert.equal(result.invalidRows.length, 4);
  assert.equal(result.duplicateRows.length, 1);
  assert.equal(result.records[0].personalRating, 9);
});

test("rejects empty files and files without an IMDb identifier", () => {
  assert.throws(() => parseImdbCsv(" \n "), /empty/i);
  assert.throws(
    () => parseImdbCsv("Title,Year\nA Film,2020"),
    /identifier/i,
  );
});

test("detects Ratings, Watchlist, Check-ins, list, and unknown exports", () => {
  assert.equal(detectImdbImportType(["Const", "Your Rating"]), "ratings");
  assert.equal(
    detectImdbImportType(["Const", "Created"], "watchlist.csv"),
    "watchlist",
  );
  assert.equal(
    detectImdbImportType(["Const", "Title"], "check-ins.csv"),
    "checkins",
  );
  assert.equal(detectImdbImportType(["Const", "Title"]), "list");
  assert.equal(detectImdbImportType(["Something else"]), "unknown");
});

test("maps default statuses and content-type filters", () => {
  assert.equal(defaultWatchStatus("ratings"), "completed");
  assert.equal(defaultWatchStatus("checkins"), "completed");
  assert.equal(defaultWatchStatus("watchlist"), "planned");
  assert.equal(isSupportedImdbType({ titleType: "Movie" }, "movies"), true);
  assert.equal(isSupportedImdbType({ titleType: "TV Movie" }, "movies"), false);
  assert.equal(
    isSupportedImdbType(
      { titleType: "TV Movie" },
      "movies-documentaries",
    ),
    true,
  );
  assert.equal(
    isSupportedImdbType({ titleType: "TV Episode" }, "include-series"),
    false,
  );
});

test("deduplicates repeated IMDb IDs without merging different films", () => {
  const makeRecord = (imdbId: string, year: number): ImdbCsvRecord => ({
    rowNumber: year,
    imdbId,
    title: "Same title",
    originalTitle: null,
    titleType: "Movie",
    year,
    runtimeMinutes: null,
    genres: [],
    imdbUrl: null,
    imdbRating: null,
    imdbVoteCount: null,
    personalRating: null,
    dateRated: null,
    createdAtSource: null,
    modifiedAtSource: null,
    description: null,
  });
  const result = deduplicateImdbRecords([
    makeRecord("tt0000001", 2020),
    makeRecord("tt0000001", 2020),
    makeRecord("tt0000002", 2021),
  ]);
  assert.equal(result.unique.length, 2);
  assert.equal(result.duplicates.length, 1);
});
