import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ChessArchiveExplorer } from "@/components/chess/ChessArchiveExplorer";
import { PageContainer } from "@/components/layout/PageContainer";
import {
  databaseErrorMessage,
  getPublicChessGames,
} from "@/lib/archive/queries";
import type { ChessGameRecord } from "@/lib/archive/types";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "The Chess Archive",
  description: "Games, decisions, mistakes and decisive moves.",
};

export default async function ChessArchivePage() {
  let games: ChessGameRecord[] = [];
  let error: string | null = null;
  try {
    games = await getPublicChessGames();
  } catch (caught) {
    error = databaseErrorMessage(caught);
  }
  const completed = games.filter(
    (game) => game.analysisStatus === "completed",
  ).length;
  const critical = games.reduce(
    (sum, game) => sum + game.brilliantCount + game.blunderCount,
    0,
  );

  return (
    <main id="main-content" className="chess-archive-page">
      <PageContainer className="archive-page-header archive-page-header--chess">
        <Link href="/about" className="archive-return">
          <ArrowLeft size={16} aria-hidden="true" /> About archives
        </Link>
        <div>
          <p className="eyebrow">The Chess Archive</p>
          <h1>Games, decisions, mistakes and decisive moves.</h1>
        </div>
        <dl className="archive-metrics">
          <div>
            <dt>Published</dt>
            <dd>{games.length}</dd>
          </div>
          <div>
            <dt>Analysed</dt>
            <dd>{completed}</dd>
          </div>
          <div>
            <dt>Critical moves</dt>
            <dd>{critical}</dd>
          </div>
        </dl>
      </PageContainer>
      <PageContainer className="archive-body">
        {error ? (
          <div className="archive-empty archive-empty--chess" role="status">
            <h2>The board is temporarily unavailable.</h2>
            <p>{error}</p>
          </div>
        ) : games.length ? (
          <ChessArchiveExplorer games={games} />
        ) : (
          <div className="archive-empty archive-empty--chess">
            <h2>The first game is waiting.</h2>
            <p>Published PGN games will appear here after owner review.</p>
          </div>
        )}
      </PageContainer>
    </main>
  );
}
