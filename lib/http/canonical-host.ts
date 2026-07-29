const CANONICAL_HOST = "probabil.dpdns.org";
const WWW_HOST = `www.${CANONICAL_HOST}`;

export function canonicalRedirectUrl(requestUrl: string): string | null {
  const url = new URL(requestUrl);
  if (url.hostname.toLowerCase() !== WWW_HOST) return null;
  url.protocol = "https:";
  url.hostname = CANONICAL_HOST;
  url.port = "";
  return url.toString();
}
