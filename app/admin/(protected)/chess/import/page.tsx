import { ChessImportHub } from "@/components/admin/ChessImportHub";

export default function ChessImportPage() {
  return <><header className="admin-page-header"><div><p className="eyebrow">Chess archive</p><h1>Import games</h1><p>Connect a public nickname, preview games, deduplicate them, then save selected records as private drafts.</p></div></header><ChessImportHub /></>;
}

