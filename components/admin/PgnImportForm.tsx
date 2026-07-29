"use client";

import { CheckCircle2, CircleAlert } from "lucide-react";
import { useMemo, useState } from "react";
import { createChessGame } from "@/app/admin/actions";
import type { ParsedGame } from "@/lib/archive/types";
import { validatePgn } from "@/lib/chess/pgn-parser";
import {
  Field,
  SelectField,
  TextAreaField,
  ToggleField,
} from "./FormFields";

const PIECES: Record<string, string> = {
  P: "♙", N: "♘", B: "♗", R: "♖", Q: "♕", K: "♔",
  p: "♟", n: "♞", b: "♝", r: "♜", q: "♛", k: "♚",
};

export function PgnImportForm() {
  const [pgn, setPgn] = useState("");
  const [validation, setValidation] = useState<
    | { state: "idle" }
    | { state: "valid"; game: ParsedGame }
    | { state: "invalid"; error: string }
  >({ state: "idle" });

  const validate = () => {
    const result = validatePgn(pgn);
    setValidation(
      result.ok
        ? { state: "valid", game: result.game }
        : { state: "invalid", error: result.error },
    );
  };

  return (
    <form action={createChessGame} className="admin-editor-form">
      <section className="admin-form-section">
        <div className="admin-form-section__heading">
          <div>
            <p className="eyebrow">PGN import</p>
            <h2>Paste PGN</h2>
            <p>Legal moves and headers are validated with chess.js before save.</p>
          </div>
        </div>
        <label className="admin-field admin-field--wide pgn-import-field">
          <span>Paste PGN</span>
          <textarea
            name="pgn"
            rows={18}
            value={pgn}
            onChange={(event) => {
              setPgn(event.target.value);
              setValidation({ state: "idle" });
            }}
            placeholder="Paste a complete PGN game here"
            required
            spellCheck={false}
          />
        </label>
        <button type="button" className="admin-validate-button" onClick={validate}>
          Validate PGN
        </button>
        {validation.state === "invalid" ? (
          <div className="pgn-validation is-invalid" role="alert">
            <CircleAlert size={18} aria-hidden="true" />
            <span>{validation.error}</span>
          </div>
        ) : null}
        {validation.state === "valid" ? (
          <PgnPreview game={validation.game} />
        ) : null}
      </section>
      <section className="admin-form-section">
        <div className="admin-form-section__heading">
          <div>
            <p className="eyebrow">Archive context</p>
            <h2>Game record</h2>
            <p>Opening data is used only when it exists in the PGN.</p>
          </div>
        </div>
        <div className="admin-field-grid">
          <Field label="Personal title" name="personalTitle" />
          <SelectField label="Owner colour" name="ownerColour">
            <option value="">Not specified</option>
            <option value="white">White</option>
            <option value="black">Black</option>
          </SelectField>
          <SelectField label="Platform" name="platform">
            <option value="">Not specified</option>
            <option value="chess.com">Chess.com</option>
            <option value="lichess">Lichess</option>
            <option value="other">Other</option>
          </SelectField>
          <Field label="Platform game URL" name="platformGameUrl" type="url" />
          <TextAreaField label="Personal note" name="personalNote" />
        </div>
        <div className="admin-toggle-row">
          <ToggleField label="Featured" name="featured" hint="Use in the archive’s featured selection." />
          <ToggleField label="Published" name="published" hint="Publish the valid PGN without fake analysis. Draft is recommended until review." />
        </div>
      </section>
      <div className="admin-form-submit">
        <p>The PGN is preserved even before engine analysis begins.</p>
        <button type="submit" disabled={validation.state !== "valid"}>
          Save game
        </button>
      </div>
    </form>
  );
}

function PgnPreview({ game }: { game: ParsedGame }) {
  return (
    <div className="pgn-preview">
      <div className="pgn-validation is-valid">
        <CheckCircle2 size={18} aria-hidden="true" />
        <span>Valid PGN · {game.moves.length} plies</span>
      </div>
      <div className="pgn-preview__grid">
        <dl>
          <Fact label="White" value={game.whiteName} />
          <Fact label="Black" value={game.blackName} />
          <Fact label="Result" value={game.result} />
          <Fact label="Date" value={game.headers.Date} />
          <Fact label="Event" value={game.headers.Event} />
          <Fact label="ECO" value={game.headers.ECO} />
          <Fact label="Opening" value={game.headers.Opening} />
          <Fact label="Time control" value={game.headers.TimeControl} />
        </dl>
        <MiniBoard fen={game.finalFen} />
      </div>
    </div>
  );
}

function MiniBoard({ fen }: { fen: string }) {
  const squares = useMemo(() => {
    const rows = fen.split(" ")[0].split("/");
    return rows.flatMap((row) => {
      const result: Array<string | null> = [];
      for (const char of row) {
        if (/\d/.test(char)) {
          result.push(...Array.from({ length: Number(char) }, () => null));
        } else result.push(char);
      }
      return result;
    });
  }, [fen]);
  return (
    <div className="pgn-mini-board" role="img" aria-label="Final position preview">
      {squares.map((piece, index) => (
        <i key={index} className={(Math.floor(index / 8) + (index % 8)) % 2 ? "is-dark" : "is-light"}>
          {piece ? PIECES[piece] : null}
        </i>
      ))}
    </div>
  );
}

function Fact({ label, value }: { label: string; value?: string }) {
  if (!value) return null;
  return <div><dt>{label}</dt><dd>{value}</dd></div>;
}
