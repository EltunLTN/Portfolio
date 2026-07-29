"use client";

import {
  Check,
  CircleAlert,
  FileUp,
  Film,
  LoaderCircle,
  RotateCcw,
  Search,
} from "lucide-react";
import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import type { Dispatch, SetStateAction } from "react";
import { ArchiveImage } from "@/components/archive/ArchiveImage";
import { parseApiResponse } from "@/lib/http/api-response";
import { MAX_IMDB_CSV_BYTES, parseImdbCsv } from "@/lib/imdb/csv-parser";
import type {
  ExistingFilmPolicy,
  ImdbContentMode,
  ImdbCsvParseResult,
  ImdbImportOutcome,
  ImdbImportPreviewItem,
  ImdbImportType,
} from "@/lib/imdb/types";

type ResolveResponse = {
  ok: true;
  summary: Record<string, number>;
  items: ImdbImportPreviewItem[];
};
type CommitResponse = { ok: true; outcomes: ImdbImportOutcome[] };
type Stage = "upload" | "review" | "import" | "results";

const IMPORTABLE = new Set(["new", "update"]);

export function ImdbImportWizard() {
  const [stage, setStage] = useState<Stage>("upload");
  const [parsed, setParsed] = useState<ImdbCsvParseResult | null>(null);
  const [fileSize, setFileSize] = useState<number | null>(null);
  const [importType, setImportType] = useState<ImdbImportType>("unknown");
  const [contentMode, setContentMode] =
    useState<ImdbContentMode>("movies");
  const [publish, setPublish] = useState(true);
  const [existingPolicy, setExistingPolicy] =
    useState<ExistingFilmPolicy>("update-rating-status");
  const [refreshMetadata, setRefreshMetadata] = useState(false);
  const [listWatchStatus, setListWatchStatus] =
    useState<"planned" | "watching" | "completed">("planned");
  const [items, setItems] = useState<ImdbImportPreviewItem[]>([]);
  const [outcomes, setOutcomes] = useState<ImdbImportOutcome[]>([]);
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState({ current: 0, total: 0 });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const resolutionController = useRef<AbortController | null>(null);

  const selected = items.filter(
    (item) => item.selected && IMPORTABLE.has(item.status),
  );
  const visibleItems = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return items.filter(
      (item) =>
        (!needle ||
          item.imdb.title.toLowerCase().includes(needle) ||
          item.imdb.imdbId.toLowerCase().includes(needle)) &&
        (filter === "all" ||
          (filter === "selected" && item.selected) ||
          item.status === filter),
    );
  }, [filter, items, query]);

  const readFile = async (file: File | null) => {
    setError("");
    setMessage("");
    setParsed(null);
    setFileSize(file?.size ?? null);
    if (!file) return;
    if (!file.name.toLowerCase().endsWith(".csv")) {
      setError("Select an IMDb .csv export.");
      return;
    }
    if (!file.size || file.size > MAX_IMDB_CSV_BYTES) {
      setError("The CSV must be non-empty and no larger than 5 MB.");
      return;
    }
    try {
      const result = parseImdbCsv(await file.text(), file.name);
      setParsed(result);
      setImportType(result.importType);
      const shouldPublish =
        result.importType === "ratings" || result.importType === "checkins";
      setPublish(shouldPublish);
      setMessage(
        `CSV parsed. ${result.records.length} valid titles found.`,
      );
    } catch (caught) {
      setError(
        caught instanceof Error ? caught.message : "The CSV could not be parsed.",
      );
    }
  };

  const resolveTitles = async () => {
    if (!parsed) return;
    const controller = new AbortController();
    resolutionController.current = controller;
    setBusy(true);
    setError("");
    setItems([]);
    setProgress({ current: 0, total: parsed.records.length });
    const resolved: ImdbImportPreviewItem[] = [];
    try {
      for (let offset = 0; offset < parsed.records.length; offset += 8) {
        const batch = parsed.records.slice(offset, offset + 8);
        setMessage(
          `Matching ${offset + 1}-${Math.min(
            offset + batch.length,
            parsed.records.length,
          )} of ${parsed.records.length} titles with TMDB...`,
        );
        try {
          const response = await fetch("/api/admin/films/import-imdb/resolve", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            signal: controller.signal,
            body: JSON.stringify({
              records: batch,
              importType,
              contentMode,
              publish,
              defaultWatchStatus: listWatchStatus,
            }),
          });
          const result = await parseApiResponse<ResolveResponse>(response);
          if (!result.ok) throw new Error(result.message);
          resolved.push(...result.data.items);
        } catch (caught) {
          if (controller.signal.aborted) throw caught;
          const reason =
            caught instanceof Error
              ? caught.message
              : "This matching batch failed.";
          resolved.push(
            ...batch.map((record) => ({
              rowNumber: record.rowNumber,
              selected: false,
              status: "error" as const,
              reason,
              imdb: record,
              tmdb: null,
              existingFilmId: null,
              existingFilmSlug: null,
              proposedValues: {
                watchStatus: proposedWatchStatus(importType, listWatchStatus),
                personalRating: record.personalRating,
                dateRated: record.dateRated,
                published: publish,
                featured: false,
              },
            })),
          );
        }
        setItems([...resolved]);
        setProgress({
          current: Math.min(offset + batch.length, parsed.records.length),
          total: parsed.records.length,
        });
      }
      setStage("review");
      setMessage("Metadata matching completed.");
    } catch (caught) {
      setError(
        controller.signal.aborted
          ? "Metadata matching was cancelled. The parsed CSV is still available."
          : caught instanceof Error
          ? caught.message
          : "TMDB matching could not be completed.",
      );
      setMessage("");
    } finally {
      setBusy(false);
      resolutionController.current = null;
    }
  };

  const setSelection = (predicate: (item: ImdbImportPreviewItem) => boolean) => {
    setItems((current) =>
      current.map((item) => ({
        ...item,
        selected: IMPORTABLE.has(item.status) && predicate(item),
      })),
    );
  };

  const importSelected = async () => {
    if (!selected.length) return;
    if (
      !window.confirm(
        `You are about to import ${selected.length} films. Continue?`,
      )
    ) {
      return;
    }
    setStage("import");
    setBusy(true);
    setError("");
    setOutcomes([]);
    setProgress({ current: 0, total: selected.length });
    const collected: ImdbImportOutcome[] = [];
    for (let offset = 0; offset < selected.length; offset += 10) {
      const batch = selected.slice(offset, offset + 10);
      setMessage(
        `Importing ${Math.min(offset + 1, selected.length)}–${Math.min(
          offset + batch.length,
          selected.length,
        )} of ${selected.length} films…`,
      );
      try {
        const response = await fetch("/api/admin/films/import-imdb/commit", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            items: batch.map((item) => ({
              imdb: item.imdb,
              tmdbId: item.tmdb!.providerId,
              proposedValues: { ...item.proposedValues, published: publish },
            })),
            importType,
            existingPolicy,
            refreshMetadata,
          }),
        });
        const result = await parseApiResponse<CommitResponse>(response);
        if (!result.ok) {
          collected.push(
            ...batch.map((item) => ({
              imdbId: item.imdb.imdbId,
              title: item.imdb.title,
              status: "failed" as const,
              message: result.message,
            })),
          );
        } else {
          collected.push(...result.data.outcomes);
        }
      } catch {
        collected.push(
          ...batch.map((item) => ({
            imdbId: item.imdb.imdbId,
            title: item.imdb.title,
            status: "failed" as const,
            message: "The import batch could not reach the server.",
          })),
        );
      }
      setProgress({
        current: Math.min(offset + batch.length, selected.length),
        total: selected.length,
      });
      setOutcomes([...collected]);
    }
    setBusy(false);
    setStage("results");
    setMessage("IMDb import completed.");
  };

  const reset = () => {
    setStage("upload");
    setParsed(null);
    setFileSize(null);
    setItems([]);
    setOutcomes([]);
    setError("");
    setMessage("");
    setProgress({ current: 0, total: 0 });
  };

  return (
    <div className="imdb-importer">
      <ol className="imdb-stage-nav" aria-label="Import progress">
        {(["upload", "review", "import", "results"] as Stage[]).map(
          (value, index) => (
            <li
              key={value}
              className={
                stage === value
                  ? "is-current"
                  : stageIndex(stage) > index
                    ? "is-complete"
                    : ""
              }
            >
              <span>{index + 1}</span>
              {value}
            </li>
          ),
        )}
      </ol>

      {message ? (
        <p className="imdb-import-message" role="status" aria-live="polite">
          {busy ? <LoaderCircle className="spin" size={18} /> : <Check size={18} />}
          {message}
        </p>
      ) : null}
      {error ? (
        <p className="imdb-import-error" role="alert">
          <CircleAlert size={18} /> {error}
        </p>
      ) : null}

      {stage === "upload" ? (
        <section className="imdb-step-card">
          <div className="admin-form-section__heading">
            <div>
              <p className="eyebrow">Stage 1 · Upload</p>
              <h2>Drop IMDb CSV here</h2>
              <p>
                The file is parsed temporarily in this browser and is not stored.
              </p>
            </div>
            <FileUp size={28} />
          </div>
          <label className="imdb-drop-zone">
            <FileUp size={32} aria-hidden="true" />
            <strong>Select CSV file</strong>
            <span>IMDb export · maximum 5 MB</span>
            <input
              type="file"
              accept=".csv,text/csv"
              onChange={(event) => readFile(event.target.files?.[0] ?? null)}
            />
          </label>
          {parsed ? (
            <>
              <dl className="imdb-file-facts">
                <Fact label="File" value={parsed.fileName} />
                <Fact
                  label="File size"
                  value={formatFileSize(fileSize ?? 0)}
                />
                <Fact label="Encoding" value={parsed.encoding} />
                <Fact label="Valid rows" value={String(parsed.records.length)} />
                <Fact
                  label="Invalid rows"
                  value={String(parsed.invalidRows.length)}
                />
                <Fact
                  label="Duplicate rows"
                  value={String(parsed.duplicateRows.length)}
                />
              </dl>
              <div className="imdb-option-grid">
                <label>
                  <span>Detected import type</span>
                  <select
                    value={importType}
                    onChange={(event) =>
                      setImportType(event.target.value as ImdbImportType)
                    }
                  >
                    <option value="ratings">Ratings</option>
                    <option value="watchlist">Watchlist</option>
                    <option value="checkins">Check-ins</option>
                    <option value="list">Custom list</option>
                  </select>
                </label>
                <label>
                  <span>Content types</span>
                  <select
                    value={contentMode}
                    onChange={(event) =>
                      setContentMode(event.target.value as ImdbContentMode)
                    }
                  >
                    <option value="movies">Movies only</option>
                    <option value="movies-documentaries">
                      Movies and documentaries / TV movies
                    </option>
                    <option value="include-shorts">Include shorts</option>
                    <option value="include-series" disabled>
                      Include TV series (not supported yet)
                    </option>
                    <option value="all">All supported screen titles</option>
                  </select>
                </label>
                {importType === "list" || importType === "unknown" ? (
                  <label>
                    <span>Default watch status</span>
                    <select
                      value={listWatchStatus}
                      onChange={(event) =>
                        setListWatchStatus(
                          event.target.value as
                            | "planned"
                            | "watching"
                            | "completed",
                        )
                      }
                    >
                      <option value="planned">Planned</option>
                      <option value="watching">Watching</option>
                      <option value="completed">Completed</option>
                    </select>
                  </label>
                ) : null}
              </div>
              <ParseIssues parsed={parsed} />
              <div className="imdb-upload-actions">
                <Link href="/admin/films">Cancel</Link>
                {busy ? (
                  <button
                    type="button"
                    onClick={() => resolutionController.current?.abort()}
                  >
                    Cancel matching
                  </button>
                ) : (
                  <button
                    type="button"
                    className="imdb-primary-action"
                    onClick={resolveTitles}
                  >
                    Continue to review
                  </button>
                )}
              </div>
            </>
          ) : null}
        </section>
      ) : null}

      {stage === "review" ? (
        <section className="imdb-step-card">
          <div className="admin-form-section__heading">
            <div>
              <p className="eyebrow">Stage 2 · Review</p>
              <h2>Review IMDb import</h2>
              <p>Nothing is written until the selected films are confirmed.</p>
            </div>
            <Film size={28} />
          </div>
          <ImportSummary
            items={items}
            selectedCount={selected.length}
            parsed={parsed}
          />
          <div className="imdb-review-toolbar">
            <label>
              <Search size={17} />
              <span className="sr-only">Search import preview</span>
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search title or IMDb ID"
              />
            </label>
            <select
              value={filter}
              onChange={(event) => setFilter(event.target.value)}
              aria-label="Filter preview status"
            >
              <option value="all">All rows</option>
              <option value="new">New</option>
              <option value="update">Updates</option>
              <option value="already-exists">Existing</option>
              <option value="unmatched">Unmatched</option>
              <option value="unsupported">Unsupported</option>
              <option value="error">Errors</option>
              <option value="selected">Selected only</option>
            </select>
          </div>
          <div className="imdb-selection-actions">
            <button type="button" onClick={() => setSelection(() => true)}>
              Select all importable
            </button>
            <button type="button" onClick={() => setSelection(() => false)}>
              Deselect all
            </button>
            <button
              type="button"
              onClick={() => setSelection((item) => item.status === "new")}
            >
              Select new only
            </button>
            <button
              type="button"
              onClick={() =>
                setSelection((item) =>
                  ["new", "update"].includes(item.status),
                )
              }
            >
              Select new and updates
            </button>
          </div>
          <Preview items={visibleItems} setItems={setItems} />
          {parsed ? <ParseIssues parsed={parsed} /> : null}
          <div className="imdb-import-options">
            <h3>Import options</h3>
            <label className="imdb-check-option">
              <input
                type="checkbox"
                checked={publish}
                onChange={(event) => setPublish(event.target.checked)}
              />
              <span>
                <strong>Publish imported films immediately</strong>
                <small>Drafts remain owner-only when disabled.</small>
              </span>
            </label>
            <label>
              <span>Existing films</span>
              <select
                value={existingPolicy}
                onChange={(event) =>
                  setExistingPolicy(
                    event.target.value as ExistingFilmPolicy,
                  )
                }
              >
                <option value="update-rating-status">
                  Update rating and status; preserve personal fields
                </option>
                <option value="empty-only">Update only empty fields</option>
                <option value="preserve">Preserve all personal fields</option>
                <option value="skip">Skip existing films</option>
              </select>
            </label>
            <label className="imdb-check-option">
              <input
                type="checkbox"
                checked={refreshMetadata}
                onChange={(event) => setRefreshMetadata(event.target.checked)}
              />
              <span>
                <strong>Refresh TMDB metadata for existing films</strong>
                <small>Personal notes, featured state, and slugs remain unchanged.</small>
              </span>
            </label>
          </div>
          <div className="imdb-final-actions">
            <button type="button" onClick={() => setStage("upload")}>
              Back
            </button>
            <button
              type="button"
              className="imdb-primary-action"
              onClick={importSelected}
              disabled={!selected.length}
            >
              Import selected films ({selected.length})
            </button>
          </div>
        </section>
      ) : null}

      {stage === "import" ? (
        <section className="imdb-step-card imdb-progress-card">
          <LoaderCircle className="spin" size={34} />
          <p className="eyebrow">Stage 3 · Import</p>
          <h2>
            Importing {progress.current} of {progress.total} films
          </h2>
          <progress value={progress.current} max={progress.total || 1} />
          <p>Creating records, updating existing matches, and revalidating the archive.</p>
        </section>
      ) : null}

      {stage === "results" ? (
        <section className="imdb-step-card">
          <div className="admin-form-section__heading">
            <div>
              <p className="eyebrow">Stage 4 · Results</p>
              <h2>IMDb import complete</h2>
            </div>
            <Check size={28} />
          </div>
          <ResultSummary outcomes={outcomes} />
          <div className="imdb-result-list">
            {outcomes
              .filter((outcome) => outcome.status === "failed")
              .map((outcome) => (
                <article key={outcome.imdbId}>
                  <strong>{outcome.title}</strong>
                  <span>{outcome.imdbId}</span>
                  <p>{outcome.message}</p>
                  <Link
                    href={`/admin/films/new?q=${encodeURIComponent(
                      outcome.title,
                    )}`}
                  >
                    Search TMDB manually
                  </Link>
                </article>
              ))}
          </div>
          <div className="imdb-final-actions">
            <Link href="/about/cinema">View Cinema Archive</Link>
            <button type="button" onClick={reset}>
              <RotateCcw size={16} /> Import another file
            </button>
            <Link href="/admin/films">Return to films</Link>
          </div>
        </section>
      ) : null}
    </div>
  );
}

function stageIndex(stage: Stage) {
  return ["upload", "review", "import", "results"].indexOf(stage);
}

function proposedWatchStatus(
  importType: ImdbImportType,
  listWatchStatus: "planned" | "watching" | "completed",
) {
  if (importType === "ratings" || importType === "checkins") return "completed";
  if (importType === "watchlist") return "planned";
  return listWatchStatus;
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt>{label}</dt>
      <dd>{value}</dd>
    </div>
  );
}

function formatFileSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function ParseIssues({ parsed }: { parsed: ImdbCsvParseResult }) {
  const issues = [...parsed.invalidRows, ...parsed.duplicateRows];
  if (!issues.length) return null;
  return (
    <details className="imdb-parse-issues">
      <summary>
        Review {issues.length} invalid or duplicate{" "}
        {issues.length === 1 ? "row" : "rows"}
      </summary>
      <ul>
        {issues.slice(0, 100).map((issue, index) => (
          <li key={`${issue.rowNumber}-${issue.imdbId ?? "missing"}-${index}`}>
            <strong>Row {issue.rowNumber}</strong>
            <span>{issue.title ?? issue.imdbId ?? "Untitled row"}</span>
            <small>{issue.reason}</small>
          </li>
        ))}
      </ul>
      {issues.length > 100 ? (
        <p>Only the first 100 issues are shown.</p>
      ) : null}
    </details>
  );
}

function ImportSummary({
  items,
  selectedCount,
  parsed,
}: {
  items: ImdbImportPreviewItem[];
  selectedCount: number;
  parsed: ImdbCsvParseResult | null;
}) {
  const count = (status: string) =>
    items.filter((item) => item.status === status).length;
  return (
    <dl className="imdb-summary-grid">
      <Fact
        label="Total rows"
        value={String(
          items.length +
            (parsed?.invalidRows.length ?? 0) +
            (parsed?.duplicateRows.length ?? 0),
        )}
      />
      <Fact
        label="Matched"
        value={String(count("new") + count("update"))}
      />
      <Fact label="New" value={String(count("new"))} />
      <Fact label="Updates" value={String(count("update"))} />
      <Fact label="Existing" value={String(count("already-exists"))} />
      <Fact label="Unmatched" value={String(count("unmatched"))} />
      <Fact label="Skipped" value={String(count("unsupported"))} />
      <Fact
        label="Errors"
        value={String(count("error") + (parsed?.invalidRows.length ?? 0))}
      />
      <Fact label="Selected" value={String(selectedCount)} />
    </dl>
  );
}

function Preview({
  items,
  setItems,
}: {
  items: ImdbImportPreviewItem[];
  setItems: Dispatch<SetStateAction<ImdbImportPreviewItem[]>>;
}) {
  const toggle = (rowNumber: number, checked: boolean) =>
    setItems((current) =>
      current.map((item) =>
        item.rowNumber === rowNumber ? { ...item, selected: checked } : item,
      ),
    );
  return (
    <>
      <div className="imdb-preview-table-wrap">
        <table className="imdb-preview-table">
          <thead>
            <tr>
              <th>Select</th>
              <th>Film</th>
              <th>IMDb record</th>
              <th>My rating</th>
              <th>TMDB match</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.rowNumber}>
                <td>
                  <input
                    type="checkbox"
                    checked={item.selected}
                    disabled={!IMPORTABLE.has(item.status)}
                    onChange={(event) =>
                      toggle(item.rowNumber, event.target.checked)
                    }
                    aria-label={`Select ${item.imdb.title}`}
                  />
                </td>
                <td>
                  <div className="imdb-film-cell">
                    <ArchiveImage
                      src={item.tmdb?.posterUrl ?? null}
                      alt=""
                      fallbackLabel={item.imdb.title}
                    />
                    <span>
                      <strong>{item.tmdb?.title ?? item.imdb.title}</strong>
                      {item.imdb.originalTitle &&
                      item.imdb.originalTitle !== item.imdb.title ? (
                        <small>{item.imdb.originalTitle}</small>
                      ) : null}
                      <small>
                        {[item.imdb.year, item.imdb.titleType]
                          .filter(Boolean)
                          .join(" · ")}
                      </small>
                    </span>
                  </div>
                </td>
                <td>
                  <code>{item.imdb.imdbId}</code>
                  <small>{item.imdb.dateRated ?? "No rated date"}</small>
                  <small>
                    IMDb rating: {item.imdb.imdbRating ?? "Not supplied"}
                  </small>
                </td>
                <td>
                  {item.imdb.personalRating !== null
                    ? `${item.imdb.personalRating}/10`
                    : "—"}
                </td>
                <td>
                  {item.tmdb
                    ? `${item.tmdb.title} (${item.tmdb.releaseYear ?? "—"})`
                    : item.reason}
                </td>
                <td>
                  <span className={`imdb-status imdb-status--${item.status}`}>
                    {statusLabel(item.status)}
                  </span>
                  {item.status === "unmatched" ? (
                    <Link
                      href={`/admin/films/new?q=${encodeURIComponent(
                        item.imdb.title,
                      )}`}
                    >
                      Search manually
                    </Link>
                  ) : null}
                  <small>
                    {item.proposedValues.watchStatus} /{" "}
                    {item.proposedValues.published ? "publish" : "draft"}
                  </small>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="imdb-preview-cards">
        {items.map((item) => (
          <article key={item.rowNumber}>
            <input
              type="checkbox"
              checked={item.selected}
              disabled={!IMPORTABLE.has(item.status)}
              onChange={(event) =>
                toggle(item.rowNumber, event.target.checked)
              }
              aria-label={`Select ${item.imdb.title}`}
            />
            <ArchiveImage
              src={item.tmdb?.posterUrl ?? null}
              alt=""
              fallbackLabel={item.imdb.title}
            />
            <div>
              <span className={`imdb-status imdb-status--${item.status}`}>
                {statusLabel(item.status)}
              </span>
              <h3>{item.tmdb?.title ?? item.imdb.title}</h3>
              <p>
                {item.imdb.imdbId} · {item.imdb.year ?? "Year unknown"} ·{" "}
                {item.imdb.personalRating ?? "—"}/10
              </p>
              <p>
                {item.proposedValues.watchStatus} ·{" "}
                {item.proposedValues.published ? "publish" : "draft"}
              </p>
              {item.reason ? <small>{item.reason}</small> : null}
            </div>
          </article>
        ))}
      </div>
    </>
  );
}

function ResultSummary({ outcomes }: { outcomes: ImdbImportOutcome[] }) {
  const count = (status: string) =>
    outcomes.filter((outcome) => outcome.status === status).length;
  return (
    <dl className="imdb-summary-grid">
      <Fact label="Added" value={String(count("added"))} />
      <Fact label="Updated" value={String(count("updated"))} />
      <Fact label="Skipped" value={String(count("skipped"))} />
      <Fact label="Failed" value={String(count("failed"))} />
    </dl>
  );
}

function statusLabel(status: ImdbImportPreviewItem["status"]) {
  return (
    {
      new: "New",
      update: "Update",
      "already-exists": "Already exists",
      unmatched: "Not found",
      unsupported: "Unsupported type",
      invalid: "Invalid row",
      error: "Error",
    } as const
  )[status];
}
