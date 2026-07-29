import assert from "node:assert/strict";
import test from "node:test";
import { canonicalRedirectUrl } from "../../lib/http/canonical-host";
import { DEFAULT_SITE_URL, getSiteUrl } from "../../lib/site-url";

test("www redirects permanently to the HTTPS canonical host with path and query", () => {
  assert.equal(
    canonicalRedirectUrl(
      "http://www.probabil.dpdns.org/projects/example?ref=test",
    ),
    "https://probabil.dpdns.org/projects/example?ref=test",
  );
});

test("canonical and legacy production hosts do not redirect", () => {
  assert.equal(
    canonicalRedirectUrl("https://probabil.dpdns.org/about/chess"),
    null,
  );
  assert.equal(
    canonicalRedirectUrl(
      "https://probabil-eltun-jalilli.elton5celilli.chatgpt.site/about",
    ),
    null,
  );
});

test("site URL falls back safely when configuration is absent", () => {
  const previous = process.env.NEXT_PUBLIC_SITE_URL;
  delete process.env.NEXT_PUBLIC_SITE_URL;
  assert.equal(getSiteUrl(), DEFAULT_SITE_URL);
  if (previous === undefined) delete process.env.NEXT_PUBLIC_SITE_URL;
  else process.env.NEXT_PUBLIC_SITE_URL = previous;
});
