import assert from "node:assert/strict";
import test from "node:test";
import { parseApiResponse } from "../../lib/http/api-response";

test("parseApiResponse returns structured JSON success bodies", async () => {
  const response = Response.json({ ok: true, value: 42 });
  const result = await parseApiResponse<{ ok: true; value: number }>(response);
  assert.equal(result.ok, true);
  if (result.ok) assert.equal(result.data.value, 42);
});

test("parseApiResponse preserves structured server error details", async () => {
  const response = Response.json(
    { ok: false, code: "SAVE_FAILED", message: "Could not save." },
    { status: 500 },
  );
  const result = await parseApiResponse(response);
  assert.deepEqual(result, {
    ok: false,
    status: 500,
    code: "SAVE_FAILED",
    message: "Could not save.",
  });
});

test("parseApiResponse handles empty, non-JSON, and invalid JSON bodies", async () => {
  const empty = await parseApiResponse(new Response("", { status: 500 }));
  assert.equal(empty.ok, false);
  if (!empty.ok) assert.equal(empty.code, "EMPTY_RESPONSE");

  const html = await parseApiResponse(
    new Response("<h1>Error</h1>", {
      status: 500,
      headers: { "Content-Type": "text/html" },
    }),
  );
  assert.equal(html.ok, false);
  if (!html.ok) assert.equal(html.code, "INVALID_RESPONSE_TYPE");

  const invalid = await parseApiResponse(
    new Response("{", {
      status: 500,
      headers: { "Content-Type": "application/json" },
    }),
  );
  assert.equal(invalid.ok, false);
  if (!invalid.ok) assert.equal(invalid.code, "INVALID_JSON");
});
