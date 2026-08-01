import { parsePgn } from "./pgn-parser";

export type ChessProvider = "chess.com" | "lichess";
export type ImportPreviewGame = {
  key: string;
  provider: ChessProvider;
  providerGameId: string;
  providerUrl: string;
  providerArchive: string | null;
  endTime: number | null;
  pgn: string;
  pgnHash: string;
  whiteName: string;
  blackName: string;
  result: "1-0" | "0-1" | "1/2-1/2" | "*";
  date: string | null;
  timeControl: string | null;
  opening: string | null;
  variant: string;
  status: "new" | "duplicate" | "unsupported" | "invalid";
  statusReason: string;
};

const USERNAME = /^[A-Za-z0-9_-]{2,40}$/;
const MAX_PROVIDER_GAMES = 100;

export function normaliseChessUsername(value: unknown): string {
  const username = typeof value === "string" ? value.trim() : "";
  if (!USERNAME.test(username)) throw new Error("Enter a valid public chess username.");
  return username;
}

export async function pgnSha256(pgn: string): Promise<string> {
  const normalised = pgn.replace(/\r\n/g, "\n").trim();
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(normalised));
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

async function providerFetch(url: string, init?: RequestInit): Promise<Response> {
  const response = await fetch(url, { ...init, signal: AbortSignal.timeout(18_000) });
  if (response.status === 429) throw new Error("The provider rate limit was reached. Try again later.");
  if (!response.ok) throw new Error(response.status === 404 ? "The public username was not found." : "The chess provider could not complete the request.");
  return response;
}

async function previewFromPgn(input: Omit<ImportPreviewGame, "pgnHash" | "whiteName" | "blackName" | "result" | "date" | "opening" | "status" | "statusReason">): Promise<ImportPreviewGame> {
  try {
    const parsed = parsePgn(input.pgn);
    const standard = input.variant === "standard" || input.variant === "chess";
    return {
      ...input,
      pgnHash: await pgnSha256(input.pgn),
      whiteName: parsed.whiteName,
      blackName: parsed.blackName,
      result: parsed.result,
      date: parsed.headers.UTCDate ?? parsed.headers.Date ?? null,
      opening: parsed.headers.Opening ?? parsed.headers.ECO ?? null,
      variant: standard ? "standard" : input.variant,
      status: standard ? "new" : "unsupported",
      statusReason: standard ? "Ready to import" : `Stored as ${input.variant}; engine analysis is disabled for this variant.`,
    };
  } catch {
    return {
      ...input,
      pgnHash: await pgnSha256(input.pgn),
      whiteName: "Unknown",
      blackName: "Unknown",
      result: "*",
      date: null,
      opening: null,
      status: "invalid",
      statusReason: "The provider PGN could not be parsed.",
    };
  }
}

export async function fetchChessComGames(usernameInput: unknown, maximum = 40): Promise<ImportPreviewGame[]> {
  const username = normaliseChessUsername(usernameInput);
  await providerFetch(`https://api.chess.com/pub/player/${encodeURIComponent(username)}`);
  const archivesResponse = await providerFetch(`https://api.chess.com/pub/player/${encodeURIComponent(username)}/games/archives`);
  const archiveBody = await archivesResponse.json() as { archives?: unknown };
  const archives = Array.isArray(archiveBody.archives) ? archiveBody.archives.filter((value): value is string => typeof value === "string") : [];
  const selectedArchives = archives.slice(-4).reverse();
  const collected: ImportPreviewGame[] = [];
  for (const archiveUrl of selectedArchives) {
    if (collected.length >= maximum) break;
    const response = await providerFetch(archiveUrl);
    const body = await response.json() as { games?: Array<Record<string, unknown>> };
    for (const game of [...(body.games ?? [])].reverse()) {
      if (collected.length >= Math.min(MAX_PROVIDER_GAMES, maximum)) break;
      if (typeof game.pgn !== "string" || typeof game.url !== "string") continue;
      const providerGameId = typeof game.uuid === "string" ? game.uuid : game.url.split("/").filter(Boolean).pop() ?? "";
      collected.push(await previewFromPgn({
        key: `chess.com:${providerGameId}`,
        provider: "chess.com",
        providerGameId,
        providerUrl: game.url,
        providerArchive: archiveUrl.split("/").slice(-2).join("-"),
        endTime: typeof game.end_time === "number" ? game.end_time : null,
        pgn: game.pgn,
        timeControl: typeof game.time_control === "string" ? game.time_control : null,
        variant: typeof game.rules === "string" ? game.rules : "standard",
      }));
    }
  }
  return collected;
}

export async function fetchLichessGames(usernameInput: unknown, maximum = 40, since?: number): Promise<ImportPreviewGame[]> {
  const username = normaliseChessUsername(usernameInput);
  await providerFetch(`https://lichess.org/api/user/${encodeURIComponent(username)}`);
  const url = new URL(`https://lichess.org/api/games/user/${encodeURIComponent(username)}`);
  url.searchParams.set("max", String(Math.min(MAX_PROVIDER_GAMES, Math.max(1, maximum))));
  url.searchParams.set("pgnInJson", "true");
  url.searchParams.set("clocks", "true");
  url.searchParams.set("evals", "true");
  url.searchParams.set("opening", "true");
  if (since) url.searchParams.set("since", String(since));
  const response = await providerFetch(url.toString(), { headers: { Accept: "application/x-ndjson" } });
  const text = await response.text();
  const games: ImportPreviewGame[] = [];
  for (const line of text.split(/\r?\n/)) {
    if (!line.trim()) continue;
    const game = JSON.parse(line) as Record<string, unknown>;
    if (typeof game.id !== "string" || typeof game.pgn !== "string") continue;
    games.push(await previewFromPgn({
      key: `lichess:${game.id}`,
      provider: "lichess",
      providerGameId: game.id,
      providerUrl: `https://lichess.org/${game.id}`,
      providerArchive: null,
      endTime: typeof game.createdAt === "number" ? Math.floor(game.createdAt / 1000) : null,
      pgn: game.pgn,
      timeControl: typeof game.speed === "string" ? game.speed : null,
      variant: typeof game.variant === "string" ? game.variant : "standard",
    }));
  }
  return games;
}

