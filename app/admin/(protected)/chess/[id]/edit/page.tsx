import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";
import { ChessEditor } from "@/components/admin/ChessEditor";
import { getAdminGame } from "@/lib/archive/queries";
import { parsePgn } from "@/lib/chess/pgn-parser";

export default async function EditChessGamePage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string }>;
}) {
  const { id } = await params;
  const { saved } = await searchParams;
  const record = await getAdminGame(id);
  if (!record) notFound();
  const parsedGame = parsePgn(record.game.pgn);
  return (
    <>
      <header className="admin-page-header admin-page-header--compact">
        <div>
          <Link href="/admin/chess" className="admin-back-link"><ArrowLeft size={15} /> Chess games</Link>
          <p className="eyebrow">Edit chess game</p>
          <h1>{record.game.title}</h1>
          {saved ? <p className="admin-saved-message" role="status">Changes saved.</p> : null}
        </div>
      </header>
      <ChessEditor game={record.game} parsedGame={parsedGame} />
    </>
  );
}
