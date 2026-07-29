import type { ChessGameRecord } from "@/lib/archive/types";

export type OwnerOutcome = "win" | "draw" | "loss" | null;

export function isPublicChessGame(
  game: Pick<ChessGameRecord, "published">,
): boolean {
  return game.published === true;
}

export function ownerOutcome(
  game: Pick<ChessGameRecord, "ownerColour" | "result">,
): OwnerOutcome {
  if (!game.ownerColour || game.result === "*") return null;
  if (game.result === "1/2-1/2") return "draw";
  const ownerWon =
    (game.ownerColour === "white" && game.result === "1-0") ||
    (game.ownerColour === "black" && game.result === "0-1");
  return ownerWon ? "win" : "loss";
}

export function chessArchiveMetrics(games: ChessGameRecord[]) {
  return games.reduce(
    (metrics, game) => {
      if (!isPublicChessGame(game)) return metrics;
      metrics.games += 1;
      if (game.analysisStatus === "completed") metrics.analysed += 1;
      const outcome = ownerOutcome(game);
      if (outcome === "win") metrics.wins += 1;
      if (outcome === "draw") metrics.draws += 1;
      if (outcome === "loss") metrics.losses += 1;
      return metrics;
    },
    { games: 0, wins: 0, draws: 0, losses: 0, analysed: 0 },
  );
}
