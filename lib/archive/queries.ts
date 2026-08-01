import { and, asc, desc, eq, sql } from "drizzle-orm";
import { getDb } from "@/db";
import {
  books,
  chessGames,
  chessMoves,
  films,
  type BookRecord,
  type ChessGameRecord,
  type ChessMoveRecord,
  type FilmRecord,
} from "@/db/schema";

export type ArchiveStats = {
  total: number;
  published: number;
  draft: number;
  lastUpdated: string | null;
};

export type ChessArchiveCardRecord = ChessGameRecord & {
  previewFen: string;
  previewPly: number | null;
  previewClassification: ChessMoveRecord["classification"] | null;
};

export async function getPublicBooks(): Promise<BookRecord[]> {
  return getDb()
    .select()
    .from(books)
    .where(eq(books.published, true))
    .orderBy(desc(books.featured), asc(books.sortOrder), desc(books.createdAt));
}

export async function getPublicFilms(): Promise<FilmRecord[]> {
  return getDb()
    .select()
    .from(films)
    .where(eq(films.published, true))
    .orderBy(desc(films.featured), asc(films.sortOrder), desc(films.createdAt));
}

export async function getPublicChessGames(): Promise<ChessArchiveCardRecord[]> {
  const db = getDb();
  const games = await db
    .select()
    .from(chessGames)
    .where(
      sql`exists (
        select 1 from public_chess_games as public_game
        where public_game.id = ${chessGames.id}
      )`,
    )
    .orderBy(
      desc(chessGames.featured),
      asc(chessGames.sortOrder),
      desc(chessGames.gameDate),
      desc(chessGames.createdAt),
    );
  return Promise.all(games.map(async (game) => {
    const [moment] = game.analysisStatus === "completed"
      ? await db.select({ fen: chessMoves.fenAfter, ply: chessMoves.ply, classification: chessMoves.classification })
          .from(chessMoves)
          .where(eq(chessMoves.gameId, game.id))
          .orderBy(sql`case ${chessMoves.classification} when 'brilliant' then 0 when 'blunder' then 1 when 'mistake' then 2 else 3 end`, desc(chessMoves.centipawnLoss), asc(chessMoves.ply))
          .limit(1)
      : [];
    return {
      ...game,
      previewFen: moment?.fen ?? game.finalFen ?? game.initialFen ?? "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
      previewPly: moment?.ply ?? null,
      previewClassification: moment?.classification ?? null,
    };
  }));
}

export async function getPublishedBookBySlug(
  slug: string,
): Promise<BookRecord | null> {
  const [record] = await getDb()
    .select()
    .from(books)
    .where(and(eq(books.slug, slug), eq(books.published, true)))
    .limit(1);
  return record ?? null;
}

export async function getPublishedFilmBySlug(
  slug: string,
): Promise<FilmRecord | null> {
  const [record] = await getDb()
    .select()
    .from(films)
    .where(and(eq(films.slug, slug), eq(films.published, true)))
    .limit(1);
  return record ?? null;
}

export async function getPublishedGameBySlug(
  slug: string,
): Promise<{ game: ChessGameRecord; moves: ChessMoveRecord[] } | null> {
  const [game] = await getDb()
    .select()
    .from(chessGames)
    .where(
      and(
        eq(chessGames.slug, slug),
        sql`exists (
          select 1 from public_chess_games as public_game
          where public_game.id = ${chessGames.id}
        )`,
      ),
    )
    .limit(1);
  if (!game) return null;

  const moves =
    game.analysisStatus === "completed"
      ? await getDb()
          .select()
          .from(chessMoves)
          .where(
            and(
              eq(chessMoves.gameId, game.id),
              sql`exists (
                select 1 from public_chess_moves as public_move
                where public_move.id = ${chessMoves.id}
              )`,
            ),
          )
          .orderBy(asc(chessMoves.ply))
      : [];

  return { game, moves };
}

export async function getPublishedCounts() {
  const db = getDb();
  const [[bookCount], [filmCount], [gameCount]] = await Promise.all([
    db
      .select({ value: sql<number>`count(*)` })
      .from(books)
      .where(eq(books.published, true)),
    db
      .select({ value: sql<number>`count(*)` })
      .from(films)
      .where(eq(films.published, true)),
    db
      .select({ value: sql<number>`count(*)` })
      .from(chessGames)
      .where(
        sql`exists (
          select 1 from public_chess_games as public_game
          where public_game.id = ${chessGames.id}
        )`,
      ),
  ]);
  return {
    books: Number(bookCount?.value ?? 0),
    films: Number(filmCount?.value ?? 0),
    chess: Number(gameCount?.value ?? 0),
  };
}

export async function getAdminBooks(): Promise<BookRecord[]> {
  return getDb()
    .select()
    .from(books)
    .orderBy(asc(books.sortOrder), desc(books.updatedAt));
}

export async function getAdminFilms(): Promise<FilmRecord[]> {
  return getDb()
    .select()
    .from(films)
    .orderBy(asc(films.sortOrder), desc(films.updatedAt));
}

export async function getAdminGames(): Promise<ChessGameRecord[]> {
  return getDb()
    .select()
    .from(chessGames)
    .orderBy(asc(chessGames.sortOrder), desc(chessGames.updatedAt));
}

export async function getAdminBook(id: string): Promise<BookRecord | null> {
  const [record] = await getDb()
    .select()
    .from(books)
    .where(eq(books.id, id))
    .limit(1);
  return record ?? null;
}

export async function getAdminFilm(id: string): Promise<FilmRecord | null> {
  const [record] = await getDb()
    .select()
    .from(films)
    .where(eq(films.id, id))
    .limit(1);
  return record ?? null;
}

export async function getAdminGame(
  id: string,
): Promise<{ game: ChessGameRecord; moves: ChessMoveRecord[] } | null> {
  const [game] = await getDb()
    .select()
    .from(chessGames)
    .where(eq(chessGames.id, id))
    .limit(1);
  if (!game) return null;
  const moves = await getDb()
    .select()
    .from(chessMoves)
    .where(eq(chessMoves.gameId, id))
    .orderBy(asc(chessMoves.ply));
  return { game, moves };
}

async function statsFor(
  table: typeof books | typeof films | typeof chessGames,
  publishedColumn:
    | typeof books.published
    | typeof films.published
    | typeof chessGames.published,
  updatedColumn:
    | typeof books.updatedAt
    | typeof films.updatedAt
    | typeof chessGames.updatedAt,
): Promise<ArchiveStats> {
  const [row] = await getDb()
    .select({
      total: sql<number>`count(*)`,
      published: sql<number>`sum(case when ${publishedColumn} = 1 then 1 else 0 end)`,
      lastUpdated: sql<string | null>`max(${updatedColumn})`,
    })
    .from(table);
  const total = Number(row?.total ?? 0);
  const published = Number(row?.published ?? 0);
  return {
    total,
    published,
    draft: total - published,
    lastUpdated: row?.lastUpdated ?? null,
  };
}

export async function getDashboardStats() {
  const [bookStats, filmStats, chessStats] = await Promise.all([
    statsFor(books, books.published, books.updatedAt),
    statsFor(films, films.published, films.updatedAt),
    statsFor(chessGames, chessGames.published, chessGames.updatedAt),
  ]);
  return { books: bookStats, films: filmStats, chess: chessStats };
}

export async function getBookSlugs(): Promise<string[]> {
  return (await getDb().select({ slug: books.slug }).from(books)).map(
    (row) => row.slug,
  );
}

export async function getFilmSlugs(): Promise<string[]> {
  return (await getDb().select({ slug: films.slug }).from(films)).map(
    (row) => row.slug,
  );
}

export async function getChessSlugs(): Promise<string[]> {
  return (await getDb().select({ slug: chessGames.slug }).from(chessGames)).map(
    (row) => row.slug,
  );
}

export function databaseErrorMessage(error: unknown): string {
  const message = error instanceof Error ? error.message : String(error);
  if (
    message.includes("no such table") ||
    message.includes("D1 binding") ||
    message.includes("DB is unavailable")
  ) {
    return "The archive database is being prepared. Please try again shortly.";
  }
  return "The archive could not be loaded right now.";
}
