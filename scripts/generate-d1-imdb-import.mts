import { readFile, writeFile } from "node:fs/promises";
import { basename } from "node:path";
import { parseImdbCsv } from "../lib/imdb/csv-parser";
import { filmSlug, uniqueSlug } from "../lib/archive/slug";

const [inputPath, outputPath] = process.argv.slice(2);

if (!inputPath || !outputPath) {
  throw new Error(
    "Usage: tsx scripts/generate-d1-imdb-import.mts <input.csv> <output.sql>",
  );
}

function sqlValue(value: string | number | null): string {
  if (value === null) return "NULL";
  if (typeof value === "number") return Number.isFinite(value) ? String(value) : "NULL";
  return `'${value.replaceAll("'", "''")}'`;
}

const csv = await readFile(inputPath, "utf8");
const parsed = parseImdbCsv(csv, basename(inputPath));
const usedSlugs: string[] = [];
const now = new Date().toISOString();

const statements = parsed.records.map((record, index) => {
  const slug = uniqueSlug(filmSlug(record.title, record.year), usedSlugs);
  usedSlugs.push(slug);
  const id = `imdb-${record.imdbId}`;
  const createdAt = record.dateRated
    ? `${record.dateRated}T00:00:00.000Z`
    : now;

  const columns = [
    "id",
    "slug",
    "provider",
    "provider_id",
    "imdb_id",
    "import_source",
    "title",
    "original_title",
    "overview",
    "release_date",
    "release_year",
    "runtime",
    "genres",
    "director",
    "external_url",
    "watch_status",
    "personal_rating",
    "watched_at",
    "date_rated",
    "imdb_rating_snapshot",
    "imdb_vote_count_snapshot",
    "last_imported_at",
    "featured",
    "published",
    "sort_order",
    "created_at",
    "updated_at",
  ];
  const values = [
    id,
    slug,
    "manual",
    null,
    record.imdbId,
    "imdb-ratings",
    record.title,
    record.originalTitle,
    record.description,
    null,
    record.year,
    record.runtimeMinutes,
    JSON.stringify(record.genres),
    null,
    record.imdbUrl,
    "completed",
    record.personalRating,
    record.dateRated,
    record.dateRated,
    record.imdbRating,
    record.imdbVoteCount,
    now,
    index < 6 ? 1 : 0,
    1,
    index,
    createdAt,
    now,
  ];

  return `INSERT OR REPLACE INTO films (${columns
    .map((column) => `\`${column}\``)
    .join(", ")}) VALUES (${values.map(sqlValue).join(", ")});`;
});

const sql = [
  "-- Generated from the owner-provided IMDb ratings export.",
  "-- Re-running this import is idempotent because IDs are derived from IMDb IDs.",
  ...statements,
  "",
].join("\n");

await writeFile(outputPath, sql, "utf8");

console.log(
  JSON.stringify({
    imported: parsed.records.length,
    invalid: parsed.invalidRows.length,
    duplicates: parsed.duplicateRows.length,
    outputPath,
  }),
);
