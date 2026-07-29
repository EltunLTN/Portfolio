import assert from "node:assert/strict";
import test from "node:test";
import {
  normalizeGoogleBook,
  type GoogleBooksVolume,
} from "../../lib/books/google-books";
import {
  normalizeOpenLibraryBook,
  type OpenLibraryDocument,
} from "../../lib/books/open-library";
import {
  bookDedupeKey,
  dedupeBooks,
} from "../../lib/books/search-books";
import { uniqueSlug } from "../../lib/archive/slug";

test("normalizes a Google Books result and upgrades an HTTP cover", () => {
  const input: GoogleBooksVolume = {
    id: "volume-1",
    volumeInfo: {
      title: "The Example",
      authors: ["A. Writer"],
      imageLinks: { thumbnail: "http://images.example.test/cover.jpg" },
      industryIdentifiers: [
        { type: "ISBN_10", identifier: "123456789X" },
        { type: "ISBN_13", identifier: "9781234567890" },
      ],
      categories: ["Essays"],
      pageCount: 240,
    },
  };
  const result = normalizeGoogleBook(input);
  assert.ok(result);
  assert.equal(result.provider, "google-books");
  assert.equal(result.coverUrl, "https://images.example.test/cover.jpg");
  assert.equal(result.isbn13, "9781234567890");
  assert.deepEqual(result.authors, ["A. Writer"]);
});

test("normalizes Open Library with missing cover and author", () => {
  const input: OpenLibraryDocument = {
    key: "/works/OL123W",
    title: "Untitled Questions",
    first_publish_year: 1999,
  };
  const result = normalizeOpenLibraryBook(input);
  assert.ok(result);
  assert.equal(result.providerId, "OL123W");
  assert.equal(result.coverUrl, undefined);
  assert.deepEqual(result.authors, []);
  assert.equal(result.publishedDate, "1999");
});

test("deduplicates editions by ISBN and preserves the first provider result", () => {
  const google = normalizeGoogleBook({
    id: "g",
    volumeInfo: {
      title: "Same Work",
      industryIdentifiers: [
        { type: "ISBN_13", identifier: "9780000000001" },
      ],
    },
  });
  const open = normalizeOpenLibraryBook({
    key: "/works/o",
    title: "Same Work",
    isbn: ["9780000000001"],
  });
  assert.ok(google && open);
  assert.equal(bookDedupeKey(google), bookDedupeKey(open));
  assert.deepEqual(dedupeBooks([google, open]), [google]);
});

test("creates a readable collision-safe slug", () => {
  assert.equal(
    uniqueSlug("The Stranger", ["the-stranger", "the-stranger-2"]),
    "the-stranger-3",
  );
});
