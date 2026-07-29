import Link from "next/link";
import { Plus } from "lucide-react";
import { BooksAdminTable } from "@/components/admin/BooksAdminTable";
import { getAdminBooks } from "@/lib/archive/queries";

export default async function AdminBooksPage() {
  const books = await getAdminBooks();
  return (
    <>
      <header className="admin-page-header">
        <div><p className="eyebrow">Content archive</p><h1>Books</h1><p>Provider metadata, personal reading context and publication state.</p></div>
        <div className="admin-header-actions"><Link href="/admin/books/new"><Plus size={16} /> Add book</Link></div>
      </header>
      <BooksAdminTable books={books} />
    </>
  );
}
