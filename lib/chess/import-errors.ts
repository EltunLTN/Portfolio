export type ChessImportFailure = {
  code: "IMPORT_SCHEMA_NOT_READY" | "PROVIDER_NOT_FOUND" | "PROVIDER_RATE_LIMITED" | "PROVIDER_PREVIEW_FAILED" | "IMPORT_FAILED";
  message: string;
  status: number;
};

function errorText(error: unknown): string {
  return error instanceof Error ? error.message.toLowerCase() : String(error).toLowerCase();
}

export function classifyChessImportError(error: unknown, phase: "preview" | "commit"): ChessImportFailure {
  const message = errorText(error);
  const schemaMissing =
    message.includes("chess_connections") ||
    message.includes("chess_import_runs") ||
    message.includes("no such table") ||
    message.includes("no such column");

  if (schemaMissing) {
    return {
      code: "IMPORT_SCHEMA_NOT_READY",
      message: "The chess import database is being prepared. Please try again shortly.",
      status: 503,
    };
  }

  if (phase === "preview" && message.includes("username was not found")) {
    return { code: "PROVIDER_NOT_FOUND", message: "The public chess username was not found.", status: 404 };
  }

  if (phase === "preview" && message.includes("rate limit")) {
    return { code: "PROVIDER_RATE_LIMITED", message: "The chess provider is busy. Please try again later.", status: 429 };
  }

  return phase === "preview"
    ? { code: "PROVIDER_PREVIEW_FAILED", message: "The chess provider could not complete the preview.", status: 502 }
    : { code: "IMPORT_FAILED", message: "The selected games could not be imported.", status: 500 };
}
