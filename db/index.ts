import { drizzle } from "drizzle-orm/d1";
import * as schema from "./schema";

type ArchiveRuntime = typeof globalThis & {
  __PROBABIL_RUNTIME_ENV__?: { DB?: D1Database };
};

export function getD1Binding(): D1Database {
  const binding = (globalThis as ArchiveRuntime).__PROBABIL_RUNTIME_ENV__?.DB;
  if (!binding) {
    throw new Error("Cloudflare D1 binding `DB` is unavailable.");
  }
  return binding;
}

export function getDb() {
  return drizzle(getD1Binding(), { schema });
}
