import { ChessImportHub } from "@/components/admin/ChessImportHub";
export default function LichessImportPage() { return <><header className="admin-page-header"><div><p className="eyebrow">Lichess public API</p><h1>Import Lichess games</h1></div></header><ChessImportHub defaultProvider="lichess" /></>; }
