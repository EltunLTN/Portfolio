import type {
  BookRecord,
  ChessClassificationSummary,
  ChessGameRecord,
  ChessMoveRecord,
  FilmRecord,
} from "@/db/schema";

export type BookStatus = "planned" | "reading" | "completed" | "paused";
export type WatchStatus = "planned" | "watching" | "completed";
export type ContentProvider =
  | "google-books"
  | "open-library"
  | "tmdb"
  | "manual";
export type ChessMoveClassification =
  | "brilliant"
  | "best"
  | "excellent"
  | "good"
  | "book"
  | "inaccuracy"
  | "mistake"
  | "blunder"
  | "forced";
export type AnalysisPreset = "quick" | "standard" | "deep";

export type BookSearchResult = {
  provider: "google-books" | "open-library";
  providerId: string;
  title: string;
  subtitle?: string;
  authors: string[];
  coverUrl?: string;
  thumbnailUrl?: string;
  publishedDate?: string;
  publisher?: string;
  description?: string;
  pageCount?: number;
  language?: string;
  isbn10?: string;
  isbn13?: string;
  categories: string[];
  previewUrl?: string;
  infoUrl?: string;
};

export type FilmSearchResult = {
  provider: "tmdb";
  providerId: string;
  title: string;
  originalTitle?: string;
  overview?: string;
  posterUrl?: string;
  backdropUrl?: string;
  releaseDate?: string;
  releaseYear?: number;
  runtime?: number;
  genres: string[];
  originalLanguage?: string;
  countries: string[];
  director?: string;
  cast: string[];
  tmdbRating?: number;
  tmdbVoteCount?: number;
  trailerUrl?: string;
  externalUrl: string;
};

export type ParsedPly = {
  ply: number;
  moveNumber: number;
  colour: "white" | "black";
  san: string;
  lan: string;
  uci: string;
  fenBefore: string;
  fenAfter: string;
  isCapture: boolean;
  isCheck: boolean;
  isCheckmate: boolean;
  isPromotion: boolean;
  isCastling: boolean;
  isSacrificeCandidate: boolean;
  legalMoveCount: number;
};

export type ParsedGame = {
  headers: Record<string, string>;
  whiteName: string;
  blackName: string;
  result: "1-0" | "0-1" | "1/2-1/2" | "*";
  initialFen: string;
  finalFen: string;
  moves: ParsedPly[];
};

export type StoredMoveInput = Omit<
  ChessMoveRecord,
  "id" | "gameId" | "createdAt"
>;

export type {
  BookRecord,
  ChessClassificationSummary,
  ChessGameRecord,
  ChessMoveRecord,
  FilmRecord,
};
