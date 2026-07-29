import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PgnImportForm } from "@/components/admin/PgnImportForm";

export default function NewChessGamePage() {
  return (
    <>
      <header className="admin-page-header admin-page-header--compact">
        <div>
          <Link href="/admin/chess" className="admin-back-link">
            <ArrowLeft size={15} aria-hidden="true" /> Chess games
          </Link>
          <p className="eyebrow">Add chess game</p>
          <h1>Import and validate a PGN.</h1>
        </div>
      </header>
      <PgnImportForm />
    </>
  );
}
