import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GameAnalysis } from "@/components/chess/GameAnalysis";
import { getPublishedGameBySlug } from "@/lib/archive/queries";
import { parsePgn } from "@/lib/chess/pgn-parser";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const record = await getPublishedGameBySlug(slug).catch(() => null);
  return record
    ? {
        title: `${record.game.title} · Chess Archive`,
        description: `${record.game.whiteName} versus ${record.game.blackName}, ${record.game.result}.`,
      }
    : { title: "Game not found" };
}

export default async function ChessGamePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const record = await getPublishedGameBySlug(slug).catch(() => null);
  if (!record) notFound();
  const parsedGame = parsePgn(record.game.pgn);
  return (
    <GameAnalysis
      game={record.game}
      moves={record.moves}
      parsedGame={parsedGame}
    />
  );
}
