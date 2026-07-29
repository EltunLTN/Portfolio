import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PageContainer } from "@/components/layout/PageContainer";
import { LibraryExplorer } from "@/components/library/LibraryExplorer";
import {
  databaseErrorMessage,
  getPublicBooks,
} from "@/lib/archive/queries";
import type { BookRecord } from "@/lib/archive/types";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "The Library",
  description: "Books, ideas and unfinished questions.",
};

export default async function LibraryPage() {
  let books: BookRecord[] = [];
  let error: string | null = null;
  try {
    books = await getPublicBooks();
  } catch (caught) {
    error = databaseErrorMessage(caught);
  }
  const counts = {
    completed: books.filter((book) => book.readingStatus === "completed").length,
    reading: books.filter((book) => book.readingStatus === "reading").length,
    planned: books.filter((book) => book.readingStatus === "planned").length,
  };

  return (
    <main id="main-content" className="library-page">
      <PageContainer className="archive-page-header archive-page-header--library">
        <Link href="/about" className="archive-return">
          <ArrowLeft size={16} aria-hidden="true" /> About archives
        </Link>
        <div>
          <p className="eyebrow">The Library</p>
          <h1>Books, ideas and unfinished questions.</h1>
        </div>
        <dl className="archive-metrics">
          <div>
            <dt>Completed</dt>
            <dd>{counts.completed}</dd>
          </div>
          <div>
            <dt>Reading</dt>
            <dd>{counts.reading}</dd>
          </div>
          <div>
            <dt>Planned</dt>
            <dd>{counts.planned}</dd>
          </div>
        </dl>
      </PageContainer>
      <PageContainer className="archive-body">
        {error ? (
          <div className="archive-empty" role="status">
            <h2>The shelves are temporarily unavailable.</h2>
            <p>{error}</p>
          </div>
        ) : books.length ? (
          <LibraryExplorer books={books} />
        ) : (
          <div className="archive-empty">
            <h2>The first shelf is waiting.</h2>
            <p>Published books will appear here after they are added by the owner.</p>
          </div>
        )}
      </PageContainer>
    </main>
  );
}
