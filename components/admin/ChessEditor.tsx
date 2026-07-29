import { updateChessGame } from "@/app/admin/actions";
import type { ChessGameRecord, ParsedGame } from "@/lib/archive/types";
import { ChessAnalyser } from "./ChessAnalyser";
import {
  Field,
  SelectField,
  TextAreaField,
  ToggleField,
} from "./FormFields";

export function ChessEditor({
  game,
  parsedGame,
}: {
  game: ChessGameRecord;
  parsedGame: ParsedGame;
}) {
  const action = updateChessGame.bind(null, game.id);
  return (
    <>
      <form action={action} className="admin-editor-form">
        <section className="admin-form-section">
          <div className="admin-form-section__heading">
            <div>
              <p className="eyebrow">Stored PGN</p>
              <h2>{game.whiteName} vs {game.blackName}</h2>
              <p>{parsedGame.moves.length} plies · {game.result}</p>
            </div>
          </div>
          <div className="admin-field-grid">
            <Field label="Public title" name="title" defaultValue={game.title} required />
            <Field label="Slug" name="slug" defaultValue={game.slug} required />
            <Field label="Personal title" name="personalTitle" defaultValue={game.personalTitle} />
            <SelectField label="Owner colour" name="ownerColour" defaultValue={game.ownerColour}>
              <option value="">Not specified</option>
              <option value="white">White</option>
              <option value="black">Black</option>
            </SelectField>
            <SelectField label="Platform" name="platform" defaultValue={game.platform}>
              <option value="">Not specified</option>
              <option value="chess.com">Chess.com</option>
              <option value="lichess">Lichess</option>
              <option value="other">Other</option>
            </SelectField>
            <Field label="Platform URL" name="platformGameUrl" type="url" defaultValue={game.platformGameUrl} />
            <Field label="ECO" name="eco" defaultValue={game.eco} />
            <Field label="Opening" name="opening" defaultValue={game.opening} />
            <Field label="Variation" name="variation" defaultValue={game.variation} />
            <Field label="Sort order" name="sortOrder" type="number" defaultValue={game.sortOrder} />
            <TextAreaField label="Personal note" name="personalNote" defaultValue={game.personalNote} />
          </div>
          <details className="admin-pgn-readonly">
            <summary>View stored PGN</summary>
            <pre>{game.pgn}</pre>
          </details>
          <div className="admin-toggle-row">
            <ToggleField label="Featured" name="featured" defaultChecked={game.featured} hint="Use in the archive’s featured selection." />
            <ToggleField label="Published" name="published" defaultChecked={game.published} hint="Visible publicly because the PGN is valid. Analysis is optional." />
          </div>
        </section>
        <div className="admin-form-submit">
          <p>Metadata saves do not change the PGN or stored engine results.</p>
          <button type="submit">Save metadata</button>
        </div>
      </form>
      <ChessAnalyser game={game} parsedGame={parsedGame} />
    </>
  );
}
