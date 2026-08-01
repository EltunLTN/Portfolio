import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ChessArchiveExplorer } from "@/components/chess/ChessArchiveExplorer";
import { PageContainer } from "@/components/layout/PageContainer";
import {
  databaseErrorMessage,
  getPublicChessGames,
} from "@/lib/archive/queries";
import type { ChessArchiveCardRecord } from "@/lib/archive/queries";
import { chessArchiveMetrics } from "@/lib/chess/public-archive";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "The Chess Archive",
  description: "Games, decisions, mistakes and decisive moves.",
};

export default async function ChessArchivePage() {
  let games: ChessArchiveCardRecord[] = [];
  let error: string | null = null;
  try {
    games = await getPublicChessGames();
  } catch (caught) {
    error = databaseErrorMessage(caught);
  }
  const metrics = chessArchiveMetrics(games);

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
            <dt>Games</dt>
            <dd>{metrics.games}</dd>
          </div>
          <div>
            <dt>Wins</dt>
            <dd>{metrics.wins}</dd>
          </div>
          <div>
            <dt>Draws</dt>
            <dd>{metrics.draws}</dd>
          </div>
          <div>
            <dt>Losses</dt>
            <dd>{metrics.losses}</dd>
          </div>
          <div>
            <dt>Analysed</dt>
            <dd>{metrics.analysed}</dd>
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
            <h2>No games have been published yet.</h2>
            <p>The archive will appear here after the first owner-reviewed PGN is published.</p>
          </div>
        )}
      </PageContainer>
    </main>
  );
}
