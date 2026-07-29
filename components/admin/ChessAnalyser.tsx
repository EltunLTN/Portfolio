"use client";

import {
  Ban,
  CircleAlert,
  Cpu,
  LoaderCircle,
  Play,
  RotateCcw,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ANALYSIS_PRESETS } from "@/config/chess-analysis";
import type {
  AnalysisPreset,
  ChessGameRecord,
  ParsedGame,
} from "@/lib/archive/types";
import {
  analyseParsedGame,
  type AnalysisProgress,
} from "@/lib/chess/analyse-game";
import { StockfishClient } from "@/lib/chess/stockfish-client";

export function ChessAnalyser({
  game,
  parsedGame,
}: {
  game: ChessGameRecord;
  parsedGame: ParsedGame;
}) {
  const router = useRouter();
  const clientRef = useRef<StockfishClient | null>(null);
  const lastPersistedRef = useRef(0);
  const progressWriteChainRef = useRef<Promise<void>>(Promise.resolve());
  const [preset, setPreset] = useState<AnalysisPreset>(
    game.analysisPreset ?? "standard",
  );
  const [running, setRunning] = useState(false);
  const [progress, setProgress] = useState<AnalysisProgress | null>(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!running) return;
    const preventLoss = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = "";
    };
    window.addEventListener("beforeunload", preventLoss);
    return () => window.removeEventListener("beforeunload", preventLoss);
  }, [running]);

  useEffect(
    () => () => {
      clientRef.current?.terminate();
    },
    [],
  );

  const updateStatus = async (
    status: "analysing" | "failed" | "not-started",
    extra: { progress?: number; error?: string } = {},
  ) => {
    const response = await fetch(`/api/admin/chess/${game.id}/analysis`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status, preset, ...extra }),
    });
    if (!response.ok) {
      throw new Error("Analysis status could not be saved.");
    }
  };

  const start = async () => {
    setRunning(true);
    setError("");
    setMessage("Initialising Stockfish WebAssembly…");
    setProgress(null);
    lastPersistedRef.current = 0;
    progressWriteChainRef.current = Promise.resolve();
    const client = new StockfishClient();
    clientRef.current = client;
    try {
      await updateStatus("analysing");
      await client.init();
      setMessage("Analysing stored positions on this device…");
      const moves = await analyseParsedGame(
        parsedGame,
        preset,
        client,
        (nextProgress) => {
          setProgress(nextProgress);
          if (
            nextProgress.percentage >= lastPersistedRef.current + 10 &&
            nextProgress.percentage < 100
          ) {
            lastPersistedRef.current = nextProgress.percentage;
            progressWriteChainRef.current = progressWriteChainRef.current
              .catch(() => undefined)
              .then(() =>
                updateStatus("analysing", {
                  progress: nextProgress.percentage,
                }),
              );
          }
        },
      );
      setMessage("Saving move analysis…");
      await progressWriteChainRef.current;
      const response = await fetch(`/api/admin/chess/${game.id}/analysis`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ preset, moves }),
      });
      const payload = (await response.json()) as { error?: string };
      if (!response.ok) throw new Error(payload.error || "Analysis could not be saved.");
      setMessage("Analysis complete and saved.");
      setRunning(false);
      client.terminate();
      clientRef.current = null;
      router.refresh();
    } catch (caught) {
      const detail = caught instanceof Error ? caught.message : "Analysis failed.";
      if (detail === "Analysis cancelled.") return;
      setError(detail);
      setMessage("");
      setRunning(false);
      client.terminate();
      clientRef.current = null;
      await progressWriteChainRef.current.catch(() => undefined);
      await updateStatus("failed", { error: detail }).catch(() => undefined);
      router.refresh();
    }
  };

  const cancel = async () => {
    clientRef.current?.cancel();
    clientRef.current?.terminate();
    clientRef.current = null;
    setRunning(false);
    setMessage("Analysis cancelled. The saved PGN is unchanged.");
    setError("");
    await progressWriteChainRef.current.catch(() => undefined);
    await updateStatus("not-started");
    router.refresh();
  };

  const elapsed = progress
    ? `${Math.round(progress.elapsedMs / 1000)}s elapsed`
    : "Waiting for first position";

  return (
    <section className="admin-form-section chess-analyser">
      <div className="admin-form-section__heading">
        <div>
          <p className="eyebrow">Local engine analysis</p>
          <h2>Stockfish 18 · WebAssembly worker</h2>
          <p>
            The engine runs only on this authenticated screen. Public visitors
            read the saved results and never launch Stockfish.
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
                disabled={running}
              />
              <strong>{settings.label}</strong>
              <span>Depth {settings.depth} · MultiPV {settings.multiPv}</span>
              <small>{settings.description}</small>
            </label>
          );
        })}
      </div>
      <div className="analysis-current-state">
        <div>
          <span>Stored status</span>
          <strong>{game.analysisStatus.replace("-", " ")}</strong>
        </div>
        <div>
          <span>Stored progress</span>
          <strong>{game.analysisProgress}%</strong>
        </div>
        {game.engineVersion ? (
          <div><span>Last engine</span><strong>{game.engineVersion}</strong></div>
        ) : null}
      </div>
      {running || progress ? (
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
      {message ? <p className="analysis-message"><LoaderCircle className={running ? "spin" : ""} size={17} /> {message}</p> : null}
      {error ? <p className="analysis-error" role="alert"><CircleAlert size={17} /> {error}</p> : null}
      {game.analysisError && !error ? (
        <p className="analysis-error"><CircleAlert size={17} /> Previous run: {game.analysisError}</p>
      ) : null}
      <div className="analysis-actions">
        {!running ? (
          <button type="button" onClick={start}>
            {game.analysisStatus === "completed" ? <RotateCcw size={17} /> : <Play size={17} />}
            {game.analysisStatus === "completed" ? "Analyse again" : "Analyse game"}
          </button>
        ) : (
          <button type="button" onClick={cancel} className="is-danger">
            <Ban size={17} /> Cancel analysis
          </button>
        )}
      </div>
      <p className="analysis-device-note">
        Results can vary across devices. Labels use the archive’s transparent
        custom thresholds and are not official Chess.com or Lichess labels.
      </p>
    </section>
  );
}
