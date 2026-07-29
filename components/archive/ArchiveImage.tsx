"use client";

import { useState } from "react";

export function ArchiveImage({
  src,
  alt,
  className,
  fallbackLabel,
}: {
  src: string | null;
  alt: string;
  className?: string;
  fallbackLabel: string;
}) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) {
    return (
      <div
        className={`${className ?? ""} archive-image-fallback`}
        role="img"
        aria-label={`${alt}; image unavailable`}
      >
        <span aria-hidden="true">{fallbackLabel.slice(0, 2).toUpperCase()}</span>
      </div>
    );
  }
  return (
    // Provider image snapshots are selected by the owner and constrained to
    // https URLs before storage; onError restores the local visual fallback.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className={className}
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}
