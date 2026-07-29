import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BookSearchForm } from "@/components/admin/BookSearchForm";

export default function NewBookPage() {
  return (
    <>
      <header className="admin-page-header admin-page-header--compact">
        <div>
          <Link href="/admin/books" className="admin-back-link">
            <ArrowLeft size={15} aria-hidden="true" /> Books
          </Link>
          <p className="eyebrow">Add book</p>
          <h1>Import an exact book record.</h1>
        </div>
      </header>
      <BookSearchForm />
    </>
  );
}
