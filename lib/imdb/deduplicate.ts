import type { ImdbCsvRecord } from "./types";

export function deduplicateImdbRecords(records: ImdbCsvRecord[]) {
  const seen = new Set<string>();
  const unique: ImdbCsvRecord[] = [];
  const duplicates: ImdbCsvRecord[] = [];
  for (const record of records) {
    if (seen.has(record.imdbId)) duplicates.push(record);
    else {
      seen.add(record.imdbId);
      unique.push(record);
    }
  }
  return { unique, duplicates };
}
