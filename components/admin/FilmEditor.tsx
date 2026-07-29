import type { FilmRecord } from "@/lib/archive/types";
import { refreshFilmMetadata, updateFilm } from "@/app/admin/actions";
import {
  Field,
  SelectField,
  TextAreaField,
  ToggleField,
} from "./FormFields";

export function FilmEditor({ film }: { film: FilmRecord }) {
  const action = updateFilm.bind(null, film.id);
  return (
    <form action={action} className="admin-editor-form">
      <section className="admin-form-section">
        <div className="admin-form-section__heading">
          <div>
            <p className="eyebrow">Metadata snapshot</p>
            <h2>Film record</h2>
            <p>
              Provider: {film.provider}
              {film.providerId ? ` · ${film.providerId}` : ""}
            </p>
          </div>
        </div>
        <div className="admin-field-grid">
          <Field label="Title" name="title" defaultValue={film.title} required />
          <Field label="Slug" name="slug" defaultValue={film.slug} required />
          <Field label="Original title" name="originalTitle" defaultValue={film.originalTitle} />
          <Field label="Release date" name="releaseDate" type="date" defaultValue={film.releaseDate} />
          <Field label="Release year" name="releaseYear" type="number" min={1888} defaultValue={film.releaseYear} />
          <Field label="Runtime (minutes)" name="runtime" type="number" min={1} defaultValue={film.runtime} />
          <Field label="Director" name="director" defaultValue={film.director} />
          <Field label="Genres" name="genres" defaultValue={film.genres.join(", ")} />
          <Field label="Cast" name="cast" defaultValue={film.cast.join(", ")} />
          <Field label="Countries" name="countries" defaultValue={film.countries.join(", ")} />
          <Field label="Original language" name="originalLanguage" defaultValue={film.originalLanguage} />
          <Field label="Poster URL" name="posterUrl" type="url" defaultValue={film.posterUrl} />
          <Field label="Backdrop URL" name="backdropUrl" type="url" defaultValue={film.backdropUrl} />
          <Field label="Trailer URL" name="trailerUrl" type="url" defaultValue={film.trailerUrl} />
          <Field label="External URL" name="externalUrl" type="url" defaultValue={film.externalUrl} />
          <TextAreaField label="Overview" name="overview" defaultValue={film.overview} rows={8} />
        </div>
        {film.tmdbRating !== null ? (
          <p className="admin-readonly-meta">
            TMDB community rating · {film.tmdbRating.toFixed(1)}/10 from{" "}
            {film.tmdbVoteCount ?? 0} votes.
          </p>
        ) : null}
      </section>
      <section className="admin-form-section">
        <div className="admin-form-section__heading">
          <div>
            <p className="eyebrow">Personal fields</p>
            <h2>Viewing record</h2>
          </div>
        </div>
        <div className="admin-field-grid">
          <SelectField label="Watch status" name="watchStatus" defaultValue={film.watchStatus}>
            <option value="planned">Planned</option>
            <option value="watching">Watching</option>
            <option value="completed">Completed</option>
          </SelectField>
          <Field label="Personal rating" name="personalRating" type="number" min={0} max={10} step={0.5} defaultValue={film.personalRating} />
          <Field label="Watched" name="watchedAt" type="date" defaultValue={film.watchedAt} />
          <Field label="Sort order" name="sortOrder" type="number" defaultValue={film.sortOrder} />
          <TextAreaField label="Personal note" name="personalNote" defaultValue={film.personalNote} />
        </div>
        <div className="admin-toggle-row">
          <ToggleField label="Featured" name="featured" defaultChecked={film.featured} hint="Use in the featured film composition." />
          <ToggleField label="Published" name="published" defaultChecked={film.published} hint="Visible on the public Cinema route." />
        </div>
      </section>
      <div className="admin-form-submit">
        <p>Personal fields remain separate from TMDB community metadata.</p>
        <div>
          {film.provider === "tmdb" ? (
            <button
              type="submit"
              className="is-secondary"
              formAction={refreshFilmMetadata.bind(null, film.id)}
            >
              Refresh metadata
            </button>
          ) : null}
          <button type="submit">Save changes</button>
        </div>
      </div>
    </form>
  );
}
