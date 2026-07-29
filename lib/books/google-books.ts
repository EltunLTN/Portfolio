import type { BookSearchResult } from "@/lib/archive/types";
import { serverFetchJson } from "@/lib/http/server-fetch";

type GoogleBooksIndustryIdentifier = {
  type?: string;
  identifier?: string;
};

export type GoogleBooksVolume = {
  id?: string;
  volumeInfo?: {
    title?: string;
    subtitle?: string;
    authors?: string[];
    publisher?: string;
    publishedDate?: string;
    description?: string;
    industryIdentifiers?: GoogleBooksIndustryIdentifier[];
    pageCount?: number;
    categories?: string[];
    imageLinks?: {
      thumbnail?: string;
      smallThumbnail?: string;
      medium?: string;
      large?: string;
    };
    language?: string;
    previewLink?: string;
    infoLink?: string;
  };
};

type GoogleBooksResponse = {
  items?: GoogleBooksVolume[];
  totalItems?: number;
};

function secureImageUrl(value: string | undefined): string | undefined {
  if (!value) return undefined;
  return value.replace(/^http:\/\//i, "https://");
}

function identifier(
  values: GoogleBooksIndustryIdentifier[] | undefined,
  type: "ISBN_10" | "ISBN_13",
): string | undefined {
  return values?.find((item) => item.type === type)?.identifier;
}

export function normalizeGoogleBook(
  volume: GoogleBooksVolume,
): BookSearchResult | null {
  const info = volume.volumeInfo;
  if (!volume.id || !info?.title?.trim()) return null;
  return {
    provider: "google-books",
    providerId: volume.id,
    title: info.title.trim(),
    subtitle: info.subtitle?.trim() || undefined,
    authors: (info.authors ?? []).map((author) => author.trim()).filter(Boolean),
    coverUrl: secureImageUrl(
      info.imageLinks?.large ??
        info.imageLinks?.medium ??
        info.imageLinks?.thumbnail,
    ),
    thumbnailUrl: secureImageUrl(
      info.imageLinks?.thumbnail ?? info.imageLinks?.smallThumbnail,
    ),
    publishedDate: info.publishedDate || undefined,
    publisher: info.publisher?.trim() || undefined,
    description: info.description?.trim() || undefined,
    pageCount:
      typeof info.pageCount === "number" && info.pageCount > 0
        ? info.pageCount
        : undefined,
    language: info.language?.toLowerCase() || undefined,
    isbn10: identifier(info.industryIdentifiers, "ISBN_10"),
    isbn13: identifier(info.industryIdentifiers, "ISBN_13"),
    categories: (info.categories ?? [])
      .map((category) => category.trim())
      .filter(Boolean),
    previewUrl: info.previewLink || undefined,
    infoUrl: info.infoLink || undefined,
  };
}

export async function searchGoogleBooks(
  query: string,
): Promise<BookSearchResult[]> {
  const params = new URLSearchParams({
    q: query,
    maxResults: "12",
    printType: "books",
  });
  const apiKey = process.env.GOOGLE_BOOKS_API_KEY?.trim();
  if (apiKey) params.set("key", apiKey);
  const response = await serverFetchJson<GoogleBooksResponse>(
    `https://www.googleapis.com/books/v1/volumes?${params}`,
    {},
    { cacheKey: `google-books:${query.toLowerCase()}` },
  );
  return (response.items ?? [])
    .map(normalizeGoogleBook)
    .filter((item): item is BookSearchResult => Boolean(item));
}

export async function getGoogleBook(
  id: string,
): Promise<BookSearchResult | null> {
  const apiKey = process.env.GOOGLE_BOOKS_API_KEY?.trim();
  const params = new URLSearchParams();
  if (apiKey) params.set("key", apiKey);
  const suffix = params.size ? `?${params}` : "";
  const response = await serverFetchJson<GoogleBooksVolume>(
    `https://www.googleapis.com/books/v1/volumes/${encodeURIComponent(id)}${suffix}`,
    {},
    { cacheKey: `google-book:${id}`, ttlMs: 30 * 60_000 },
  );
  return normalizeGoogleBook(response);
}
