"use client";

import { motion, useReducedMotion } from "framer-motion";

const PIECE_FILES: Record<string, string> = {
  K: "klt", Q: "qlt", R: "rlt", B: "blt", N: "nlt", P: "plt",
  k: "kdt", q: "qdt", r: "rdt", b: "bdt", n: "ndt", p: "pdt",
};

const PIECE_NAMES: Record<string, string> = {
  K: "white king", Q: "white queen", R: "white rook", B: "white bishop", N: "white knight", P: "white pawn",
  k: "black king", q: "black queen", r: "black rook", b: "black bishop", n: "black knight", p: "black pawn",
};

export function ChessPiece({
  piece,
  identity,
  animated = true,
}: {
  piece: string;
  identity: string;
  animated?: boolean;
}) {
  const reduceMotion = useReducedMotion();
  const file = PIECE_FILES[piece];
  if (!file) return null;
  return (
    <motion.span
      layoutId={animated ? `chess-piece-${identity}` : undefined}
      className="chess-piece"
      transition={reduceMotion ? { duration: 0 } : { duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
      aria-hidden="true"
    >
      {/* The bundled Cburnett SVGs avoid Unicode rendering differences. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/chess/pieces/cburnett/${file}.svg`} alt={PIECE_NAMES[piece]} draggable={false} />
    </motion.span>
  );
}

