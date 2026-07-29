// Intentionally empty by default.
// Add Drizzle tables here when the site actually needs a database.
// See examples/d1/db/schema.ts for an opt-in example.
export {};
import { sql } from "drizzle-orm";
import {
  index,
  integer,
  real,
  sqliteTable,
  text,
  uniqueIndex,
} from "drizzle-orm/sqlite-core";

const timestamps = {
  createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
  updatedAt: text("updated_at").notNull().default(sql`CURRENT_TIMESTAMP`),
};

export const books = sqliteTable(
  "books",
  {
    id: text("id").primaryKey(),
    slug: text("slug").notNull(),
    provider: text("provider", {
      enum: ["google-books", "open-library", "manual"],
    }).notNull(),
    providerId: text("provider_id"),
    title: text("title").notNull(),
    subtitle: text("subtitle"),
    authors: text("authors", { mode: "json" })
      .$type<string[]>()
      .notNull()
      .default(sql`'[]'`),
    description: text("description"),
    coverUrl: text("cover_url"),
    thumbnailUrl: text("thumbnail_url"),
    publisher: text("publisher"),
    publishedDate: text("published_date"),
    pageCount: integer("page_count"),
    language: text("language"),
    isbn10: text("isbn_10"),
    isbn13: text("isbn_13"),
    categories: text("categories", { mode: "json" })
      .$type<string[]>()
      .notNull()
      .default(sql`'[]'`),
    previewUrl: text("preview_url"),
    infoUrl: text("info_url"),
    readingStatus: text("reading_status", {
      enum: ["planned", "reading", "completed", "paused"],
    })
      .notNull()
      .default("planned"),
    personalRating: real("personal_rating"),
    personalNote: text("personal_note"),
    favouriteQuote: text("favourite_quote"),
    startedAt: text("started_at"),
    completedAt: text("completed_at"),
    featured: integer("featured", { mode: "boolean" }).notNull().default(false),
    published: integer("published", { mode: "boolean" }).notNull().default(false),
    sortOrder: integer("sort_order").notNull().default(0),
    ...timestamps,
  },
  (table) => [
    uniqueIndex("books_slug_unique").on(table.slug),
    uniqueIndex("books_provider_unique").on(table.provider, table.providerId),
    index("books_public_order").on(
      table.published,
      table.featured,
      table.sortOrder,
      table.createdAt,
    ),
    index("books_status").on(table.readingStatus),
  ],
);

export const films = sqliteTable(
  "films",
  {
    id: text("id").primaryKey(),
    slug: text("slug").notNull(),
    provider: text("provider", { enum: ["tmdb", "manual"] }).notNull(),
    providerId: text("provider_id"),
    imdbId: text("imdb_id"),
    importSource: text("import_source", {
      enum: [
        "manual",
        "tmdb-search",
        "imdb-ratings",
        "imdb-watchlist",
        "imdb-checkins",
        "imdb-list",
      ],
    }),
    title: text("title").notNull(),
    originalTitle: text("original_title"),
    overview: text("overview"),
    posterUrl: text("poster_url"),
    backdropUrl: text("backdrop_url"),
    releaseDate: text("release_date"),
    releaseYear: integer("release_year"),
    runtime: integer("runtime"),
    genres: text("genres", { mode: "json" })
      .$type<string[]>()
      .notNull()
      .default(sql`'[]'`),
    originalLanguage: text("original_language"),
    countries: text("countries", { mode: "json" })
      .$type<string[]>()
      .notNull()
      .default(sql`'[]'`),
    director: text("director"),
    cast: text("cast", { mode: "json" })
      .$type<string[]>()
      .notNull()
      .default(sql`'[]'`),
    tmdbRating: real("tmdb_rating"),
    tmdbVoteCount: integer("tmdb_vote_count"),
    trailerUrl: text("trailer_url"),
    externalUrl: text("external_url"),
    watchStatus: text("watch_status", {
      enum: ["planned", "watching", "completed"],
    })
      .notNull()
      .default("planned"),
    personalRating: real("personal_rating"),
    personalNote: text("personal_note"),
    watchedAt: text("watched_at"),
    dateRated: text("date_rated"),
    imdbRatingSnapshot: real("imdb_rating_snapshot"),
    imdbVoteCountSnapshot: integer("imdb_vote_count_snapshot"),
    lastImportedAt: text("last_imported_at"),
    lastMetadataSyncAt: text("last_metadata_sync_at"),
    featured: integer("featured", { mode: "boolean" }).notNull().default(false),
    published: integer("published", { mode: "boolean" }).notNull().default(false),
    sortOrder: integer("sort_order").notNull().default(0),
    ...timestamps,
  },
  (table) => [
    uniqueIndex("films_slug_unique").on(table.slug),
    uniqueIndex("films_provider_unique").on(table.provider, table.providerId),
    uniqueIndex("films_imdb_id_unique").on(table.imdbId),
    index("films_public_order").on(
      table.published,
      table.featured,
      table.sortOrder,
      table.createdAt,
    ),
    index("films_status").on(table.watchStatus),
  ],
);

export type ChessClassificationSummary = {
  brilliant: number;
  best: number;
  excellent: number;
  good: number;
  book: number;
  inaccuracy: number;
  mistake: number;
  blunder: number;
  forced: number;
};

export const chessGames = sqliteTable(
  "chess_games",
  {
    id: text("id").primaryKey(),
    slug: text("slug").notNull(),
    title: text("title").notNull(),
    pgn: text("pgn").notNull(),
    event: text("event"),
    site: text("site"),
    gameDate: text("game_date"),
    round: text("round"),
    whiteName: text("white_name").notNull(),
    blackName: text("black_name").notNull(),
    whiteRating: integer("white_rating"),
    blackRating: integer("black_rating"),
    result: text("result", { enum: ["1-0", "0-1", "1/2-1/2", "*"] })
      .notNull()
      .default("*"),
    ownerColour: text("owner_colour", { enum: ["white", "black"] }),
    platform: text("platform", {
      enum: ["chess.com", "lichess", "other"],
    }),
    platformGameUrl: text("platform_game_url"),
    timeControl: text("time_control"),
    eco: text("eco"),
    opening: text("opening"),
    variation: text("variation"),
    initialFen: text("initial_fen"),
    finalFen: text("final_fen"),
    analysisStatus: text("analysis_status", {
      enum: ["not-started", "queued", "analysing", "completed", "failed"],
    })
      .notNull()
      .default("not-started"),
    analysisProgress: integer("analysis_progress").notNull().default(0),
    analysisErrorCode: text("analysis_error_code"),
    analysisError: text("analysis_error"),
    engineName: text("engine_name"),
    engineVersion: text("engine_version"),
    analysisDepth: integer("analysis_depth"),
    analysisPreset: text("analysis_preset", {
      enum: ["quick", "standard", "deep"],
    }),
    analysedAt: text("analysed_at"),
    accuracyWhite: real("accuracy_white"),
    accuracyBlack: real("accuracy_black"),
    whiteSummary: text("white_summary", { mode: "json" }).$type<ChessClassificationSummary>(),
    blackSummary: text("black_summary", { mode: "json" }).$type<ChessClassificationSummary>(),
    brilliantCount: integer("brilliant_count").notNull().default(0),
    blunderCount: integer("blunder_count").notNull().default(0),
    personalTitle: text("personal_title"),
    personalNote: text("personal_note"),
    featured: integer("featured", { mode: "boolean" }).notNull().default(false),
    published: integer("published", { mode: "boolean" }).notNull().default(false),
    publishedAt: text("published_at"),
    sortOrder: integer("sort_order").notNull().default(0),
    ...timestamps,
  },
  (table) => [
    uniqueIndex("chess_games_slug_unique").on(table.slug),
    index("chess_games_public_order").on(
      table.published,
      table.featured,
      table.sortOrder,
      table.gameDate,
    ),
    index("chess_games_analysis").on(table.analysisStatus),
  ],
);

export const chessMoves = sqliteTable(
  "chess_moves",
  {
    id: text("id").primaryKey(),
    gameId: text("game_id")
      .notNull()
      .references(() => chessGames.id, { onDelete: "cascade" }),
    ply: integer("ply").notNull(),
    moveNumber: integer("move_number").notNull(),
    colour: text("colour", { enum: ["white", "black"] }).notNull(),
    san: text("san").notNull(),
    lan: text("lan").notNull(),
    uci: text("uci").notNull(),
    fenBefore: text("fen_before").notNull(),
    fenAfter: text("fen_after").notNull(),
    evaluationBefore: real("evaluation_before"),
    evaluationAfter: real("evaluation_after"),
    mateBefore: integer("mate_before"),
    mateAfter: integer("mate_after"),
    bestMoveUci: text("best_move_uci"),
    bestMoveSan: text("best_move_san"),
    principalVariation: text("principal_variation", { mode: "json" })
      .$type<string[]>()
      .notNull()
      .default(sql`'[]'`),
    centipawnLoss: real("centipawn_loss"),
    classification: text("classification", {
      enum: [
        "brilliant",
        "best",
        "excellent",
        "good",
        "book",
        "inaccuracy",
        "mistake",
        "blunder",
        "forced",
      ],
    }).notNull(),
    explanation: text("explanation"),
    isCapture: integer("is_capture", { mode: "boolean" }).notNull().default(false),
    isCheck: integer("is_check", { mode: "boolean" }).notNull().default(false),
    isCheckmate: integer("is_checkmate", { mode: "boolean" }).notNull().default(false),
    isPromotion: integer("is_promotion", { mode: "boolean" }).notNull().default(false),
    isCastling: integer("is_castling", { mode: "boolean" }).notNull().default(false),
    isSacrificeCandidate: integer("is_sacrifice_candidate", {
      mode: "boolean",
    })
      .notNull()
      .default(false),
    createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
  },
  (table) => [
    uniqueIndex("chess_moves_game_ply_unique").on(table.gameId, table.ply),
    index("chess_moves_public_lookup").on(table.gameId, table.ply),
    index("chess_moves_classification").on(table.classification),
  ],
);

export const adminProfiles = sqliteTable(
  "admin_profiles",
  {
    id: text("id").primaryKey(),
    email: text("email").notNull(),
    role: text("role", { enum: ["owner"] }).notNull().default("owner"),
    ...timestamps,
  },
  (table) => [uniqueIndex("admin_profiles_email_unique").on(table.email)],
);

export type BookRecord = typeof books.$inferSelect;
export type FilmRecord = typeof films.$inferSelect;
export type ChessGameRecord = typeof chessGames.$inferSelect;
export type ChessMoveRecord = typeof chessMoves.$inferSelect;
