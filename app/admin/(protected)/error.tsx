"use client";

export default function AdminError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="admin-error" role="alert">
      <p className="eyebrow">Admin error</p>
      <h1>The archive data could not be loaded.</h1>
      <p>
        Check the database migration and runtime configuration, then try again.
        No changes were written by this failed view.
      </p>
      <button type="button" onClick={reset}>Try again</button>
    </section>
  );
}
