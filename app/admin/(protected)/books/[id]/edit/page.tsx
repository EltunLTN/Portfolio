import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";
import { BookEditor } from "@/components/admin/BookEditor";
import { getAdminBook } from "@/lib/archive/queries";

export default async function EditBookPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string }>;
}) {
  const { id } = await params;
  const { saved } = await searchParams;
  const book = await getAdminBook(id);
  if (!book) notFound();
  return (
    <>
      <header className="admin-page-header admin-page-header--compact">
        <div>
          <Link href="/admin/books" className="admin-back-link"><ArrowLeft size={15} /> Books</Link>
          <p className="eyebrow">Edit book</p>
          <h1>{book.title}</h1>
          {saved ? <p className="admin-saved-message" role="status">Changes saved.</p> : null}
        </div>
      </header>
      <BookEditor book={book} />
    </>
  );
}
