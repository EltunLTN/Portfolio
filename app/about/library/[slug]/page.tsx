import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BookDetail } from "@/components/library/BookDetail";
import {
  getPublicBooks,
  getPublishedBookBySlug,
} from "@/lib/archive/queries";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const book = await getPublishedBookBySlug(slug).catch(() => null);
  return book
    ? {
        title: `${book.title} · The Library`,
        description:
          book.description?.slice(0, 155) ??
          `${book.title} in the personal Library archive.`,
      }
    : { title: "Book not found" };
}

export default async function BookDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [book, allBooks] = await Promise.all([
    getPublishedBookBySlug(slug).catch(() => null),
    getPublicBooks().catch(() => []),
  ]);
  if (!book) notFound();
  const index = allBooks.findIndex((item) => item.id === book.id);
  return (
    <BookDetail
      book={book}
      previous={index > 0 ? allBooks[index - 1] : null}
      next={index >= 0 && index < allBooks.length - 1 ? allBooks[index + 1] : null}
    />
  );
}
