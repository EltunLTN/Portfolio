export type ApiResult<T> =
  | { ok: true; data: T }
  | {
      ok: false;
      status: number;
      code: string;
      message: string;
    };

type ApiErrorBody = {
  ok?: unknown;
  code?: unknown;
  message?: unknown;
  error?: unknown;
};

export async function parseApiResponse<T>(
  response: Response,
): Promise<ApiResult<T>> {
  const contentType = response.headers.get("content-type") ?? "";
  const rawBody = await response.text();

  if (!rawBody.trim()) {
    return {
      ok: false,
      status: response.status,
      code: "EMPTY_RESPONSE",
      message: "The server returned an empty response.",
    };
  }

  if (!contentType.toLowerCase().includes("application/json")) {
    return {
      ok: false,
      status: response.status,
      code: "INVALID_RESPONSE_TYPE",
      message: "The server returned an unexpected response format.",
    };
  }

  try {
    const parsed = JSON.parse(rawBody) as T & ApiErrorBody;
    if (!response.ok || parsed?.ok === false) {
      return {
        ok: false,
        status: response.status,
        code:
          typeof parsed?.code === "string"
            ? parsed.code
            : "REQUEST_FAILED",
        message:
          typeof parsed?.message === "string"
            ? parsed.message
            : typeof parsed?.error === "string"
              ? parsed.error
              : "The request failed.",
      };
    }
    const envelope = parsed as ApiErrorBody & { data?: unknown };
    return {
      ok: true,
      data: (envelope.ok === true && "data" in envelope
        ? envelope.data
        : parsed) as T,
    };
  } catch {
    return {
      ok: false,
      status: response.status,
      code: "INVALID_JSON",
      message: "The server returned invalid JSON.",
    };
  }
}
