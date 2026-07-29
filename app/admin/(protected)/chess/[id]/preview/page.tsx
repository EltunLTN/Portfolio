import { notFound } from "next/navigation";
import { GameAnalysis } from "@/components/chess/GameAnalysis";
import { getAdminGame } from "@/lib/archive/queries";
import { parsePgn } from "@/lib/chess/pgn-parser";

export const dynamic = "force-dynamic";

export default async function PreviewChessGamePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const record = await getAdminGame(id);
  if (!record) notFound();
  const parsedGame = parsePgn(record.game.pgn);

  return (
    <GameAnalysis
      game={record.game}
      moves={record.moves}
      parsedGame={parsedGame}
      preview
      returnHref={`/admin/chess/${id}/edit`}
      returnLabel="Return to game editor"
    />
  );
}
