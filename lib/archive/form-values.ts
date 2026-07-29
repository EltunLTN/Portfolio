export function stringValue(
  formData: FormData,
  key: string,
): string | null {
  const value = formData.get(key);
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed || null;
}

export function requiredString(formData: FormData, key: string): string {
  const value = stringValue(formData, key);
  if (!value) throw new Error(`${key} is required.`);
  return value;
}

export function numberValue(
  formData: FormData,
  key: string,
): number | null {
  const raw = stringValue(formData, key);
  if (!raw) return null;
  const value = Number(raw);
  return Number.isFinite(value) ? value : null;
}

export function integerValue(
  formData: FormData,
  key: string,
): number | null {
  const value = numberValue(formData, key);
  return value === null ? null : Math.trunc(value);
}

export function booleanValue(formData: FormData, key: string): boolean {
  return formData.get(key) === "on" || formData.get(key) === "true";
}

export function stringListValue(formData: FormData, key: string): string[] {
  const value = stringValue(formData, key);
  if (!value) return [];
  return [...new Set(value.split(/[,;\n]/).map((item) => item.trim()).filter(Boolean))];
}

export function safeUrl(value: string | null): string | null {
  if (!value) return null;
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" && url.protocol !== "http:") return null;
    if (url.protocol === "http:") url.protocol = "https:";
    return url.toString();
  } catch {
    return null;
  }
}

export function parseJsonField<T>(formData: FormData, key: string): T | null {
  const value = stringValue(formData, key);
  if (!value) return null;
  try {
    return JSON.parse(value) as T;
  } catch {
    return null;
  }
}

export function clampRating(value: number | null): number | null {
  if (value === null) return null;
  return Math.min(10, Math.max(0, Math.round(value * 2) / 2));
}
