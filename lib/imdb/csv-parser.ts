import Papa from "papaparse";
import { buildHeaderMap } from "./header-normaliser";
import { detectImdbImportType } from "./import-detector";
import type {
  ImdbCsvParseResult,
  ImdbCsvRecord,
  ImdbInvalidRow,
} from "./types";

export const MAX_IMDB_CSV_BYTES = 5 * 1024 * 1024;
export const IMDB_ID_PATTERN = /^tt\d{7,10}$/;

function text(row: string[], index: number | undefined): string | null {
  if (index === undefined) return null;
  const value = row[index]?.trim();
  return value ? value : null;
}

function numberValue(
  value: string | null,
  minimum: number,
  maximum: number,
): number | null {
  if (!value) return null;
  const parsed = Number(value.replaceAll(",", ""));
  return Number.isFinite(parsed) && parsed >= minimum && parsed <= maximum
    ? parsed
    : null;
}

function integerValue(
  value: string | null,
  minimum: number,
  maximum: number,
): number | null {
  const parsed = numberValue(value, minimum, maximum);
  return parsed !== null && Number.isInteger(parsed) ? parsed : null;
}

function dateValue(value: string | null): string | null {
  if (!value) return null;
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    const parsed = new Date(`${value}T00:00:00Z`);
    return !Number.isNaN(parsed.getTime()) &&
      parsed.toISOString().slice(0, 10) === value
      ? value
      : null;
  }
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime())
    ? null
    : parsed.toISOString().slice(0, 10);
}

function richness(record: ImdbCsvRecord): number {
  return Object.values(record).filter(
    (value) =>
      value !== null &&
      value !== "" &&
      (!Array.isArray(value) || value.length > 0),
  ).length;
}

export function parseImdbCsv(
  input: string,
  fileName = "imdb.csv",
): ImdbCsvParseResult {
  if (!input.trim()) throw new Error("The CSV file is empty.");
  if (new TextEncoder().encode(input).byteLength > MAX_IMDB_CSV_BYTES) {
    throw new Error("The CSV is larger than the 5 MB import limit.");
  }

  const parsed = Papa.parse<string[]>(input.replace(/^\uFEFF/, ""), {
    skipEmptyLines: "greedy",
  });
  if (parsed.errors.length) {
    const first = parsed.errors[0];
    throw new Error(
      `CSV parsing failed near row ${(first.row ?? 0) + 1}: ${first.message}`,
    );
  }
  if (parsed.data.length < 2) throw new Error("The CSV contains no data rows.");

  const headers = parsed.data[0].map((header) => header.trim());
  const { map, duplicates: duplicateHeaders } = buildHeaderMap(headers);
  if (duplicateHeaders.length) {
    throw new Error(
      `The CSV contains duplicate usable headers: ${duplicateHeaders.join(", ")}.`,
    );
  }
  if (!map.has("imdbId")) {
    throw new Error("The CSV has no usable IMDb title identifier column.");
  }

  const invalidRows: ImdbInvalidRow[] = [];
  const duplicateRows: ImdbInvalidRow[] = [];
  const byId = new Map<string, ImdbCsvRecord>();
  for (let index = 1; index < parsed.data.length; index += 1) {
    const row = parsed.data[index];
    const rowNumber = index + 1;
    const imdbId = text(row, map.get("imdbId"));
    const title = text(row, map.get("title"));
    if (!imdbId || !IMDB_ID_PATTERN.test(imdbId)) {
      invalidRows.push({
        rowNumber,
        imdbId,
        title,
        reason: "Missing or malformed IMDb title ID.",
      });
      continue;
    }
    if (!title) {
      invalidRows.push({
        rowNumber,
        imdbId,
        title,
        reason: "The title is missing.",
      });
      continue;
    }
    const rawRating = text(row, map.get("personalRating"));
    const personalRating = integerValue(rawRating, 1, 10);
    if (rawRating && personalRating === null) {
      invalidRows.push({
        rowNumber,
        imdbId,
        title,
        reason: "Personal rating must be between 1 and 10.",
      });
      continue;
    }
    const rawYear = text(row, map.get("year"));
    const year = integerValue(rawYear, 1874, new Date().getUTCFullYear() + 5);
    if (rawYear && year === null) {
      invalidRows.push({ rowNumber, imdbId, title, reason: "Invalid release year." });
      continue;
    }
    const rawDate = text(row, map.get("dateRated"));
    const dateRated = dateValue(rawDate);
    if (rawDate && !dateRated) {
      invalidRows.push({ rowNumber, imdbId, title, reason: "Invalid rated date." });
      continue;
    }

    const record: ImdbCsvRecord = {
      rowNumber,
      imdbId,
      title,
      originalTitle: text(row, map.get("originalTitle")),
      titleType: text(row, map.get("titleType")),
      year,
      runtimeMinutes: integerValue(
        text(row, map.get("runtimeMinutes")),
        1,
        10_000,
      ),
      genres:
        text(row, map.get("genres"))
          ?.split(",")
          .map((genre) => genre.trim())
          .filter(Boolean) ?? [],
      imdbUrl: text(row, map.get("imdbUrl")),
      imdbRating: numberValue(text(row, map.get("imdbRating")), 0, 10),
      imdbVoteCount: integerValue(
        text(row, map.get("imdbVoteCount")),
        0,
        2_000_000_000,
      ),
      personalRating,
      dateRated,
      createdAtSource: dateValue(text(row, map.get("createdAtSource"))),
      modifiedAtSource: dateValue(text(row, map.get("modifiedAtSource"))),
      description: text(row, map.get("description")),
    };
    const previous = byId.get(imdbId);
    if (previous) {
      duplicateRows.push({
        rowNumber,
        imdbId,
        title,
        reason: `Duplicate of row ${previous.rowNumber}.`,
      });
      if (richness(record) > richness(previous)) byId.set(imdbId, record);
    } else {
      byId.set(imdbId, record);
    }
  }

  return {
    fileName,
    headers,
    encoding: input.charCodeAt(0) === 0xfeff ? "UTF-8 with BOM" : "UTF-8",
    importType: detectImdbImportType(headers, fileName),
    records: [...byId.values()],
    invalidRows,
    duplicateRows,
  };
}
