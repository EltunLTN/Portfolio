import type { BookSearchResult } from "@/lib/archive/types";
import { serverFetchJson } from "@/lib/http/server-fetch";

export type OpenLibraryDocument = {
  key?: string;
  title?: string;
  subtitle?: string;
  author_name?: string[];
  cover_i?: number;
  first_publish_year?: number;
  publish_date?: string[];
  publisher?: string[];
  number_of_pages_median?: number;
  language?: string[];
  isbn?: string[];
  subject?: string[];
};

type OpenLibraryResponse = {
  docs?: OpenLibraryDocument[];
  numFound?: number;
};

function isbnByLength(values: string[], length: 10 | 13): string | undefined {
  return values.find(
    (value) =>
      value.replace(/[^0-9X]/gi, "").length === length,
  );
}

export function normalizeOpenLibraryBook(
  document: OpenLibraryDocument,
): BookSearchResult | null {
  if (!document.key || !document.title?.trim()) return null;
  const isbnValues = document.isbn ?? [];
  const coverUrl = document.cover_i
    ? `https://covers.openlibrary.org/b/id/${document.cover_i}-L.jpg`
    : undefined;
  const thumbnailUrl = document.cover_i
    ? `https://covers.openlibrary.org/b/id/${document.cover_i}-M.jpg`
    : undefined;
  const providerId = document.key.replace(/^\/works\//, "");
  return {
    provider: "open-library",
    providerId,
    title: document.title.trim(),
    subtitle: document.subtitle?.trim() || undefined,
    authors: (document.author_name ?? [])
      .slice(0, 8)
      .map((author) => author.trim())
      .filter(Boolean),
    coverUrl,
    thumbnailUrl,
    publishedDate:
      document.publish_date?.[0] ??
      (document.first_publish_year
        ? String(document.first_publish_year)
        : undefined),
    publisher: document.publisher?.[0]?.trim() || undefined,
    pageCount:
      typeof document.number_of_pages_median === "number"
        ? document.number_of_pages_median
        : undefined,
    language: document.language?.[0]?.toLowerCase(),
    isbn10: isbnByLength(isbnValues, 10),
    isbn13: isbnByLength(isbnValues, 13),
    categories: (document.subject ?? []).slice(0, 12),
    infoUrl: `https://openlibrary.org/works/${encodeURIComponent(providerId)}`,
  };
}

export async function searchOpenLibrary(
  query: string,
): Promise<BookSearchResult[]> {
  const params = new URLSearchParams({
    q: query,
    limit: "12",
    fields:
      "key,title,subtitle,author_name,cover_i,first_publish_year,publish_date,publisher,number_of_pages_median,language,isbn,subject",
  });
  const response = await serverFetchJson<OpenLibraryResponse>(
    `https://openlibrary.org/search.json?${params}`,
    {},
    { cacheKey: `open-library:${query.toLowerCase()}` },
  );
  return (response.docs ?? [])
    .map(normalizeOpenLibraryBook)
    .filter((item): item is BookSearchResult => Boolean(item));
}
