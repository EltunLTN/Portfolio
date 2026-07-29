type CacheEntry<T> = {
  expiresAt: number;
  value: T;
};

const responseCache = new Map<string, CacheEntry<unknown>>();
const DEFAULT_TIMEOUT_MS = 7_000;
const DEFAULT_TTL_MS = 5 * 60_000;

export class ProviderRequestError extends Error {
  constructor(
    message: string,
    readonly status?: number,
  ) {
    super(message);
    this.name = "ProviderRequestError";
  }
}

export async function serverFetchJson<T>(
  url: string,
  init: RequestInit = {},
  options: { cacheKey?: string; ttlMs?: number; timeoutMs?: number } = {},
): Promise<T> {
  const cacheKey = options.cacheKey;
  if (cacheKey) {
    const cached = responseCache.get(cacheKey) as CacheEntry<T> | undefined;
    if (cached && cached.expiresAt > Date.now()) return cached.value;
    if (cached) responseCache.delete(cacheKey);
  }

  const controller = new AbortController();
  const timer = setTimeout(
    () => controller.abort(),
    options.timeoutMs ?? DEFAULT_TIMEOUT_MS,
  );
  try {
    const response = await fetch(url, {
      ...init,
      signal: controller.signal,
      headers: {
        Accept: "application/json",
        ...init.headers,
      },
    });
    if (!response.ok) {
      const suffix =
        response.status === 429
          ? " The provider rate limit was reached."
          : "";
      throw new ProviderRequestError(
        `Provider request failed with status ${response.status}.${suffix}`,
        response.status,
      );
    }
    const value = (await response.json()) as T;
    if (cacheKey) {
      responseCache.set(cacheKey, {
        expiresAt: Date.now() + (options.ttlMs ?? DEFAULT_TTL_MS),
        value,
      });
    }
    return value;
  } catch (error) {
    if (error instanceof ProviderRequestError) throw error;
    if (error instanceof Error && error.name === "AbortError") {
      throw new ProviderRequestError("The provider request timed out.");
    }
    throw new ProviderRequestError("The provider could not be reached.");
  } finally {
    clearTimeout(timer);
  }
}

export function clearProviderCache(): void {
  responseCache.clear();
}
