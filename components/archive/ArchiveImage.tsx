"use client";

import { useState } from "react";

export function ArchiveImage({
  src,
  alt,
  className,
  fallbackLabel,
  priority = false,
  sizes,
}: {
  src: string | null;
  alt: string;
  className?: string;
  fallbackLabel: string;
  priority?: boolean;
  sizes?: string;
}) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  if (!src || failed) {
    return (
      <div
        className={`${className ?? ""} archive-image-fallback`}
        data-image-state="fallback"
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
      className={`${className ?? ""} ${loaded ? "is-loaded" : "is-loading"}`}
      src={src}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      sizes={sizes}
      decoding="async"
      onError={() => setFailed(true)}
      onLoad={() => setLoaded(true)}
    />
  );
}
