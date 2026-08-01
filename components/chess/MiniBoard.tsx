import { ChessPiece } from "./ChessPiece";

export function fenSquares(fen: string): Array<string | null> {
  const rows = fen.split(" ")[0]?.split("/") ?? [];
  if (rows.length !== 8) return Array.from({ length: 64 }, () => null);
  return rows.flatMap((row) => {
    const result: Array<string | null> = [];
    for (const char of row) {
      if (/\d/.test(char)) result.push(...Array.from({ length: Number(char) }, () => null));
      else result.push(char);
    }
    return result;
  }).slice(0, 64);
}

export function MiniBoard({ fen, flipped = false, label = "Chess position preview" }: { fen: string; flipped?: boolean; label?: string }) {
  const pieces = fenSquares(fen);
  const order = Array.from({ length: 64 }, (_, index) => flipped ? 63 - index : index);
  const ordinals = new Map<string, number>();
  return (
    <div className="chess-mini-board" role="img" aria-label={label}>
      {order.map((sourceIndex, displayIndex) => {
        const piece = pieces[sourceIndex];
        const ordinal = piece ? (ordinals.set(piece, (ordinals.get(piece) ?? 0) + 1), ordinals.get(piece)!) : 0;
        const row = Math.floor(displayIndex / 8);
        const column = displayIndex % 8;
        return (
          <span key={sourceIndex} className={(row + column) % 2 ? "is-dark" : "is-light"}>
            {piece ? <ChessPiece piece={piece} identity={`mini-${piece}-${ordinal}`} animated={false} /> : null}
          </span>
        );
      })}
    </div>
  );
}
