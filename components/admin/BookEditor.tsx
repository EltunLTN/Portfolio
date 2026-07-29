import type { BookRecord } from "@/lib/archive/types";
import { refreshBookMetadata, updateBook } from "@/app/admin/actions";
import {
  Field,
  SelectField,
  TextAreaField,
  ToggleField,
} from "./FormFields";

export function BookEditor({ book }: { book: BookRecord }) {
  const action = updateBook.bind(null, book.id);
  return (
    <form action={action} className="admin-editor-form">
      <section className="admin-form-section">
        <div className="admin-form-section__heading">
          <div>
            <p className="eyebrow">Metadata snapshot</p>
            <h2>Book record</h2>
            <p>
              Provider: {book.provider}
              {book.providerId ? ` · ${book.providerId}` : ""}
            </p>
          </div>
        </div>
        <div className="admin-field-grid">
          <Field label="Title" name="title" defaultValue={book.title} required />
          <Field label="Slug" name="slug" defaultValue={book.slug} required />
          <Field label="Subtitle" name="subtitle" defaultValue={book.subtitle} />
          <Field label="Authors" name="authors" defaultValue={book.authors.join(", ")} />
          <Field label="Published date" name="publishedDate" defaultValue={book.publishedDate} />
          <Field label="Publisher" name="publisher" defaultValue={book.publisher} />
          <Field label="Page count" name="pageCount" type="number" min={1} defaultValue={book.pageCount} />
          <Field label="Language" name="language" defaultValue={book.language} />
          <Field label="ISBN-10" name="isbn10" defaultValue={book.isbn10} />
          <Field label="ISBN-13" name="isbn13" defaultValue={book.isbn13} />
          <Field label="Categories" name="categories" defaultValue={book.categories.join(", ")} />
          <Field label="Cover URL" name="coverUrl" type="url" defaultValue={book.coverUrl} />
          <Field label="Thumbnail URL" name="thumbnailUrl" type="url" defaultValue={book.thumbnailUrl} />
          <Field label="Preview URL" name="previewUrl" type="url" defaultValue={book.previewUrl} />
          <Field label="Information URL" name="infoUrl" type="url" defaultValue={book.infoUrl} />
          <TextAreaField label="Description" name="description" defaultValue={book.description} rows={8} />
        </div>
      </section>
      <section className="admin-form-section">
        <div className="admin-form-section__heading">
          <div>
            <p className="eyebrow">Personal fields</p>
            <h2>Reading record</h2>
          </div>
        </div>
        <div className="admin-field-grid">
          <SelectField label="Reading status" name="readingStatus" defaultValue={book.readingStatus}>
            <option value="planned">Planned</option>
            <option value="reading">Reading</option>
            <option value="completed">Completed</option>
            <option value="paused">Paused</option>
          </SelectField>
          <Field label="Personal rating" name="personalRating" type="number" min={0} max={10} step={0.5} defaultValue={book.personalRating} />
          <Field label="Started" name="startedAt" type="date" defaultValue={book.startedAt} />
          <Field label="Completed" name="completedAt" type="date" defaultValue={book.completedAt} />
          <Field label="Sort order" name="sortOrder" type="number" defaultValue={book.sortOrder} />
          <TextAreaField label="Personal note" name="personalNote" defaultValue={book.personalNote} />
          <TextAreaField label="Favourite quote" name="favouriteQuote" defaultValue={book.favouriteQuote} rows={3} />
        </div>
        <div className="admin-toggle-row">
          <ToggleField label="Featured" name="featured" defaultChecked={book.featured} hint="Show on the featured shelf." />
          <ToggleField label="Published" name="published" defaultChecked={book.published} hint="Visible on the public Library route." />
        </div>
      </section>
      <div className="admin-form-submit">
        <p>Saving preserves the provider identity and updates the archive snapshot.</p>
        <div>
          {book.provider !== "manual" ? (
            <button
              type="submit"
              className="is-secondary"
              formAction={refreshBookMetadata.bind(null, book.id)}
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
