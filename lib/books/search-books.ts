import type { BookSearchResult } from "@/lib/archive/types";
import { searchGoogleBooks } from "./google-books";
import { searchOpenLibrary } from "./open-library";

export function bookDedupeKey(book: BookSearchResult): string {
  if (book.isbn13) return `isbn13:${book.isbn13.replace(/[^0-9X]/gi, "")}`;
  if (book.isbn10) return `isbn10:${book.isbn10.replace(/[^0-9X]/gi, "")}`;
  const title = book.title.toLowerCase().replace(/[^a-z0-9]+/g, "");
  const author = book.authors[0]?.toLowerCase().replace(/[^a-z0-9]+/g, "") ?? "";
  const year = book.publishedDate?.slice(0, 4) ?? "";
  return `work:${title}:${author}:${year}`;
}

export function dedupeBooks(
  results: BookSearchResult[],
): BookSearchResult[] {
  const seen = new Set<string>();
  return results.filter((book) => {
    const key = bookDedupeKey(book);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

export async function searchBooks(query: string): Promise<{
  results: BookSearchResult[];
  warnings: string[];
}> {
  const cleanQuery = query.trim();
  if (cleanQuery.length < 2) return { results: [], warnings: [] };
  const warnings: string[] = [];
  let googleResults: BookSearchResult[] = [];
  try {
    googleResults = await searchGoogleBooks(cleanQuery);
  } catch {
    warnings.push("Google Books is temporarily unavailable.");
  }

  let openLibraryResults: BookSearchResult[] = [];
  if (googleResults.length < 4) {
    try {
      openLibraryResults = await searchOpenLibrary(cleanQuery);
    } catch {
      warnings.push("Open Library is temporarily unavailable.");
    }
  }

  const results = dedupeBooks([
    ...googleResults,
    ...openLibraryResults,
  ]).slice(0, 16);
  return { results, warnings };
}
