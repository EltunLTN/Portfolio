export function slugify(value: string): string {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80) || "item";
}

export function uniqueSlug(base: string, existing: Iterable<string>): string {
  const used = new Set(existing);
  const root = slugify(base);
  if (!used.has(root)) return root;

  let suffix = 2;
  while (used.has(`${root}-${suffix}`)) suffix += 1;
  return `${root}-${suffix}`;
}

export function filmSlug(title: string, releaseYear?: number | null): string {
  return slugify([title, releaseYear].filter(Boolean).join(" "));
}

export function chessSlug(
  whiteName: string,
  blackName: string,
  date?: string | null,
): string {
  const cleanDate = date?.replace(/\./g, "-").replace(/[?]/g, "") || "";
  return slugify(`${whiteName} vs ${blackName} ${cleanDate}`);
}
