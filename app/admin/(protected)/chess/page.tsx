import Link from "next/link";
import { CloudDownload, Plus } from "lucide-react";
import { ChessAdminTable } from "@/components/admin/ChessAdminTable";
import { getAdminGames } from "@/lib/archive/queries";

export default async function AdminChessPage() {
  const games = await getAdminGames();
  return (
    <>
      <header className="admin-page-header">
        <div><p className="eyebrow">Content archive</p><h1>Chess games</h1><p>Validated PGNs, local Stockfish analysis and publication state.</p></div>
        <div className="admin-header-actions"><Link href="/admin/chess/import"><CloudDownload size={16} /> Import games</Link><Link href="/admin/chess/new"><Plus size={16} /> Add chess game</Link></div>
      </header>
      <ChessAdminTable games={games} />
    </>
  );
}
