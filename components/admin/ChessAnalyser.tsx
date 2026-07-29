"use client";

import {
  Ban,
  Check,
  CircleAlert,
  Clipboard,
  Cpu,
  Database,
  ExternalLink,
  LoaderCircle,
  Play,
  RefreshCw,
  RotateCcw,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { setChessPublished } from "@/app/admin/actions";
import { ANALYSIS_PRESETS } from "@/config/chess-analysis";
import type {
  AnalysisPreset,
  ChessGameRecord,
  ParsedGame,
  StoredMoveInput,
} from "@/lib/archive/types";
import {
  analyseParsedGame,
  type AnalysisProgress,
} from "@/lib/chess/analyse-game";
import {
  STOCKFISH_ENGINE_NAME,
  STOCKFISH_ENGINE_VERSION,
} from "@/lib/chess/analysis-payload";
import { StockfishClient } from "@/lib/chess/stockfish-client";
import { parseApiResponse } from "@/lib/http/api-response";

type EnginePhase =
  | "idle"
  | "initialising"
  | "analysing"
  | "completed"
  | "cancelled"
  | "failed";
type PersistencePhase = "idle" | "saving" | "saved" | "failed";

type AnalysisWriteResponse = {
  ok: true;
  gameId: string;
  slug: string;
  analysisStatus: "completed";
  analysisProgress: 100;
  movesAnalysed: number;
  movesSaved: number;
  accuracyWhite: number | null;
  accuracyBlack: number | null;
};

function phaseLabel(value: string) {
  return value.replaceAll("-", " ");
}

export function ChessAnalyser({
  game,
  parsedGame,
}: {
  game: ChessGameRecord;
  parsedGame: ParsedGame;
}) {
  const router = useRouter();
  const clientRef = useRef<StockfishClient | null>(null);
  const cancelRequestedRef = useRef(false);
  const [preset, setPreset] = useState<AnalysisPreset>(
    game.analysisPreset ?? "standard",
  );
  const [enginePhase, setEnginePhase] = useState<EnginePhase>(
    game.analysisStatus === "completed" ? "completed" : "idle",
  );
  const [persistencePhase, setPersistencePhase] = useState<PersistencePhase>(
    game.analysisStatus === "completed" ? "saved" : "idle",
  );
  const [localMoves, setLocalMoves] = useState<StoredMoveInput[] | null>(null);
  const [progress, setProgress] = useState<AnalysisProgress | null>(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [technicalCode, setTechnicalCode] = useState(
    game.analysisErrorCode ?? "",
  );
  const [copied, setCopied] = useState(false);

  const engineRunning =
    enginePhase === "initialising" || enginePhase === "analysing";
  const busy = engineRunning || persistencePhase === "saving";

  useEffect(() => {
    if (!busy) return;
    const preventLoss = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = "";
    };
    window.addEventListener("beforeunload", preventLoss);
    return () => window.removeEventListener("beforeunload", preventLoss);
  }, [busy]);

  useEffect(
    () => () => {
      clientRef.current?.terminate();
    },
    [],
  );

  const updateStatus = async (
    status: "analysing" | "failed" | "not-started",
    extra: { progress?: number; error?: string; errorCode?: string } = {},
  ) => {
    const response = await fetch(`/api/admin/chess/${game.id}/analysis`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status, preset, ...extra }),
    });
    const result = await parseApiResponse<{ ok: true }>(response);
    if (!result.ok) {
      const failure = new Error(result.message);
      failure.name = result.code;
      throw failure;
    }
  };

  const saveResults = async (moves: StoredMoveInput[]) => {
    setPersistencePhase("saving");
    setMessage("Engine complete. Saving all analysed moves atomically…");
    setError("");
    setTechnicalCode("");
    try {
      const settings = ANALYSIS_PRESETS[preset];
      const response = await fetch(`/api/admin/chess/${game.id}/analysis`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          gameId: game.id,
          preset,
          engineName: STOCKFISH_ENGINE_NAME,
          engineVersion: STOCKFISH_ENGINE_VERSION,
          depth: settings.depth,
          multiPv: settings.multiPv,
          totalPlyCount: parsedGame.moves.length,
          moves,
        }),
      });
      const result = await parseApiResponse<AnalysisWriteResponse>(response);
      if (!result.ok) {
        setPersistencePhase("failed");
        setError(result.message);
        setMessage(
          "The engine completed successfully, but the database save failed.",
        );
        setTechnicalCode(result.code);
        return;
      }
      setPersistencePhase("saved");
      setMessage(
        `Analysis saved: ${result.data.movesSaved} of ${result.data.movesAnalysed} moves.`,
      );
      setError("");
      setTechnicalCode("");
      router.refresh();
    } catch {
      setPersistencePhase("failed");
      setError(
        "The engine finished, but the save request could not reach the server.",
      );
      setMessage(
        "The completed results remain on this screen and can be saved again.",
      );
      setTechnicalCode("ANALYSIS_SAVE_NETWORK_ERROR");
    }
  };

  const start = async () => {
    cancelRequestedRef.current = false;
    setEnginePhase("initialising");
    setPersistencePhase("idle");
    setLocalMoves(null);
    setError("");
    setTechnicalCode("");
    setMessage("Initialising Stockfish WebAssembly…");
    setProgress(null);
    const client = new StockfishClient();
    clientRef.current = client;

    try {
      await updateStatus("analysing");
      await client.init();
      if (cancelRequestedRef.current) return;
      setEnginePhase("analysing");
      setMessage("Analysing the stored PGN on this device…");
      const moves = await analyseParsedGame(
        parsedGame,
        preset,
        client,
        setProgress,
      );
      if (cancelRequestedRef.current) return;
      setLocalMoves(moves);
      setEnginePhase("completed");
      client.terminate();
      clientRef.current = null;
      await saveResults(moves);
    } catch (caught) {
      client.terminate();
      clientRef.current = null;
      if (
        cancelRequestedRef.current ||
        (caught instanceof Error && caught.message === "Analysis cancelled.")
      ) {
        return;
      }
      const detail =
        caught instanceof Error ? caught.message : "Local analysis failed.";
      const code =
        caught instanceof Error && caught.name !== "Error"
          ? caught.name
          : "ENGINE_ANALYSIS_FAILED";
      setEnginePhase("failed");
      setPersistencePhase("idle");
      setError(detail);
      setMessage("Stockfish did not complete this run.");
      setTechnicalCode(code);
      await updateStatus("failed", {
        error: detail,
        errorCode: code,
      }).catch(() => undefined);
      router.refresh();
    }
  };

  const cancel = async () => {
    cancelRequestedRef.current = true;
    clientRef.current?.cancel();
    clientRef.current?.terminate();
    clientRef.current = null;
    setEnginePhase("cancelled");
    setPersistencePhase("idle");
    setMessage("Analysis cancelled. The stored PGN and prior results are unchanged.");
    setError("");
    setTechnicalCode("");
    await updateStatus("not-started").catch(() => undefined);
    router.refresh();
  };

  const copyPublicUrl = async () => {
    await navigator.clipboard.writeText(
      `${window.location.origin}/about/chess/${game.slug}`,
    );
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const elapsed = progress
    ? `${Math.round(progress.elapsedMs / 1000)}s elapsed`
    : "Waiting for the first position";

  return (
    <>
      <section className="admin-form-section chess-analyser">
        <div className="admin-form-section__heading">
          <div>
            <p className="eyebrow">Local engine analysis</p>
            <h2>Stockfish 18 · WebAssembly worker</h2>
            <p>
              The engine runs only on this authenticated screen. Public visitors
              read saved results and never launch Stockfish.
            </p>
          </div>
          <Cpu size={26} aria-hidden="true" />
        </div>

        <div className="analysis-preset-grid">
          {(Object.keys(ANALYSIS_PRESETS) as AnalysisPreset[]).map((value) => {
            const settings = ANALYSIS_PRESETS[value];
            return (
              <label key={value} className={preset === value ? "is-selected" : ""}>
                <input
                  type="radio"
                  name="analysisPreset"
                  value={value}
                  checked={preset === value}
                  onChange={() => setPreset(value)}
                  disabled={busy}
                />
                <strong>{settings.label}</strong>
                <span>Depth {settings.depth} · MultiPV {settings.multiPv}</span>
                <small>{settings.description}</small>
              </label>
            );
          })}
        </div>

        <div className="analysis-current-state analysis-state-grid">
          <div>
            <span>Engine</span>
            <strong>{phaseLabel(enginePhase)}</strong>
          </div>
          <div>
            <span>Moves</span>
            <strong>
              {localMoves?.length ??
                (game.analysisStatus === "completed"
                  ? parsedGame.moves.length
                  : 0)}{" "}
              / {parsedGame.moves.length}
            </strong>
          </div>
          <div>
            <span>Database</span>
            <strong>{phaseLabel(persistencePhase)}</strong>
          </div>
          <div>
            <span>Publication</span>
            <strong>{game.published ? "published" : "draft"}</strong>
          </div>
        </div>

        {engineRunning || progress ? (
          <div className="analysis-progress" role="status" aria-live="polite">
            <div>
              <span>
                {progress
                  ? `Analysing move ${progress.currentMove} of ${progress.totalMoves}`
                  : "Initialising engine"}
              </span>
              <strong>{progress?.percentage ?? 0}%</strong>
            </div>
            <progress value={progress?.percentage ?? 0} max={100} />
            <p>
              {progress ? `Depth ${progress.depth} · ${elapsed}` : elapsed}
            </p>
          </div>
        ) : null}

        {message ? (
          <p className="analysis-message" aria-live="polite">
            {busy ? (
              <LoaderCircle className="spin" size={17} />
            ) : persistencePhase === "saved" ? (
              <Check size={17} />
            ) : (
              <Database size={17} />
            )}{" "}
            {message}
          </p>
        ) : null}
        {error ? (
          <p className="analysis-error" role="alert">
            <CircleAlert size={17} /> {error}
          </p>
        ) : null}
        {game.analysisError && !error ? (
          <p className="analysis-error">
            <CircleAlert size={17} /> Previous run: {game.analysisError}
          </p>
        ) : null}
        {technicalCode ? (
          <details className="analysis-technical-details">
            <summary>Technical details</summary>
            <code>{technicalCode}</code>
          </details>
        ) : null}

        <div className="analysis-actions">
          {engineRunning ? (
            <button type="button" onClick={cancel} className="is-danger">
              <Ban size={17} /> Cancel analysis
            </button>
          ) : persistencePhase === "failed" && localMoves ? (
            <>
              <button type="button" onClick={() => saveResults(localMoves)}>
                <RefreshCw size={17} /> Retry saving results
              </button>
              <button type="button" onClick={start} className="is-secondary">
                <RotateCcw size={17} /> Run engine again
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={start}
              disabled={persistencePhase === "saving"}
            >
              {game.analysisStatus === "completed" ? (
                <RotateCcw size={17} />
              ) : (
                <Play size={17} />
              )}
              {game.analysisStatus === "completed"
                ? "Analyse again"
                : "Analyse game"}
            </button>
          )}
        </div>
        <p className="analysis-device-note">
          Results can vary across devices. Labels use the archive’s transparent
          custom thresholds and are not official Chess.com or Lichess labels.
        </p>
      </section>

      <section className="admin-form-section chess-publication-panel">
        <div className="admin-form-section__heading">
          <div>
            <p className="eyebrow">Publication</p>
            <h2>{game.published ? "Public archive entry" : "Private draft"}</h2>
            <p>
              {game.published
                ? "This game is listed in the public chess archive."
                : "This game is visible only in authenticated admin pages and preview."}
            </p>
          </div>
          <ExternalLink size={25} aria-hidden="true" />
        </div>
        {!game.published && game.analysisStatus !== "completed" ? (
          <p className="analysis-publication-warning">
            Publishing now will show the full board, move list, and PGN with an
            honest notice that saved engine analysis is unavailable.
          </p>
        ) : null}
        <div className="analysis-actions">
          <form action={setChessPublished}>
            <input type="hidden" name="id" value={game.id} />
            <input
              type="hidden"
              name="published"
              value={game.published ? "false" : "true"}
            />
            <button type="submit">
              {game.published ? "Unpublish game" : "Publish game"}
            </button>
          </form>
          <Link href={`/admin/chess/${game.id}/preview`}>
            Preview draft
          </Link>
          {game.published ? (
            <>
              <Link href={`/about/chess/${game.slug}`}>
                Open public game <ExternalLink size={15} />
              </Link>
              <button type="button" className="is-secondary" onClick={copyPublicUrl}>
                {copied ? <Check size={16} /> : <Clipboard size={16} />}
                {copied ? "Copied" : "Copy public URL"}
              </button>
            </>
          ) : null}
        </div>
      </section>
    </>
  );
}
