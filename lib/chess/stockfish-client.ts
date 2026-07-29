export type StockfishScore = {
  depth: number;
  multiPv: number;
  cp: number | null;
  mate: number | null;
  pv: string[];
};

export type StockfishPositionResult = {
  bestMove: string | null;
  lines: StockfishScore[];
};

type PendingSearch = {
  resolve: (value: StockfishPositionResult) => void;
  reject: (reason: Error) => void;
  lines: Map<number, StockfishScore>;
};

export class StockfishClient {
  private worker: Worker | null = null;
  private readyPromise: Promise<void> | null = null;
  private pending: PendingSearch | null = null;
  private listeners = new Set<(line: string) => void>();

  async init(): Promise<void> {
    if (this.readyPromise) return this.readyPromise;
    this.readyPromise = new Promise((resolve, reject) => {
      try {
        this.worker = new Worker(
          "/stockfish/stockfish-18-lite-single.js",
          { name: "probabil-stockfish" },
        );
        const timeout = window.setTimeout(() => {
          reject(new Error("Stockfish did not become ready in time."));
        }, 30_000);
        this.worker.addEventListener("error", () => {
          window.clearTimeout(timeout);
          reject(new Error("The Stockfish worker failed to load."));
        });
        this.worker.addEventListener("message", (event: MessageEvent<string>) => {
          const line = String(event.data);
          this.listeners.forEach((listener) => listener(line));
          if (line === "uciok") this.worker?.postMessage("isready");
          if (line === "readyok") {
            window.clearTimeout(timeout);
            resolve();
          }
          this.consumeSearchLine(line);
        });
        this.worker.postMessage("uci");
      } catch {
        reject(new Error("This browser could not start the Stockfish worker."));
      }
    });
    return this.readyPromise;
  }

  onLine(listener: (line: string) => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  async analysePosition(
    fen: string,
    depth: number,
    multiPv: number,
  ): Promise<StockfishPositionResult> {
    await this.init();
    if (!this.worker) throw new Error("Stockfish is unavailable.");
    if (this.pending) throw new Error("Stockfish is already analysing.");
    return new Promise((resolve, reject) => {
      this.pending = { resolve, reject, lines: new Map() };
      this.worker!.postMessage(`setoption name MultiPV value ${multiPv}`);
      this.worker!.postMessage(`position fen ${fen}`);
      this.worker!.postMessage(`go depth ${depth}`);
    });
  }

  cancel(): void {
    if (this.worker) this.worker.postMessage("stop");
    if (this.pending) {
      this.pending.reject(new Error("Analysis cancelled."));
      this.pending = null;
    }
  }

  terminate(): void {
    this.cancel();
    this.worker?.postMessage("quit");
    this.worker?.terminate();
    this.worker = null;
    this.readyPromise = null;
  }

  private consumeSearchLine(line: string): void {
    if (!this.pending) return;
    if (line.startsWith("info ") && line.includes(" score ")) {
      const parsed = parseInfoLine(line);
      if (parsed) this.pending.lines.set(parsed.multiPv, parsed);
      return;
    }
    if (line.startsWith("bestmove ")) {
      const bestMove = line.split(/\s+/)[1];
      const result = {
        bestMove: bestMove && bestMove !== "(none)" ? bestMove : null,
        lines: [...this.pending.lines.values()].sort(
          (a, b) => a.multiPv - b.multiPv,
        ),
      };
      this.pending.resolve(result);
      this.pending = null;
    }
  }
}

export function parseInfoLine(line: string): StockfishScore | null {
  const depthMatch = line.match(/\bdepth\s+(\d+)/);
  const multiPvMatch = line.match(/\bmultipv\s+(\d+)/);
  const cpMatch = line.match(/\bscore\s+cp\s+(-?\d+)/);
  const mateMatch = line.match(/\bscore\s+mate\s+(-?\d+)/);
  const pvMatch = line.match(/\bpv\s+(.+)$/);
  if (!depthMatch || (!cpMatch && !mateMatch)) return null;
  return {
    depth: Number(depthMatch[1]),
    multiPv: Number(multiPvMatch?.[1] ?? 1),
    cp: cpMatch ? Number(cpMatch[1]) : null,
    mate: mateMatch ? Number(mateMatch[1]) : null,
    pv: pvMatch ? pvMatch[1].trim().split(/\s+/) : [],
  };
}
