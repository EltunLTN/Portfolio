/** Cloudflare Worker entry point for the vinext-starter template. */
import { handleImageOptimization, DEFAULT_DEVICE_SIZES, DEFAULT_IMAGE_SIZES } from "vinext/server/image-optimization";
import handler from "vinext/server/app-router-entry";
import { canonicalRedirectUrl } from "../lib/http/canonical-host";

interface Env {
  ASSETS: Fetcher;
  DB: D1Database;
  ADMIN_PASSWORD?: string;
  ADMIN_OWNER_EMAIL?: string;
  RESEND_API_KEY?: string;
  CONTACT_TO_EMAIL?: string;
  CONTACT_FROM_EMAIL?: string;
  GITHUB_TOKEN?: string;
  IMAGES: {
    input(stream: ReadableStream): {
      transform(options: Record<string, unknown>): {
        output(options: { format: string; quality: number }): Promise<{ response(): Response }>;
      };
    };
  };
}

interface ExecutionContext {
  waitUntil(promise: Promise<unknown>): void;
  passThroughOnException(): void;
}

const ADMIN_COOKIE = "probabil_admin";
const ADMIN_SESSION_SECONDS = 7 * 24 * 60 * 60;

function isProtectedAdminPath(pathname: string): boolean {
  if (pathname.startsWith("/api/admin/")) return true;
  if (pathname === "/admin") return true;
  if (!pathname.startsWith("/admin/")) return false;
  return !["/admin/login", "/admin/session", "/admin/logout"].includes(pathname);
}

function safeAdminReturnPath(value: FormDataEntryValue | string | null): string {
  if (typeof value !== "string") return "/admin";
  if (!value.startsWith("/admin") || value.startsWith("//")) return "/admin";
  return value;
}

function cookieValue(request: Request, name: string): string | null {
  const cookie = request.headers.get("cookie") ?? "";
  for (const part of cookie.split(";")) {
    const [key, ...value] = part.trim().split("=");
    if (key === name) return value.join("=") || null;
  }
  return null;
}

function bytesToHex(bytes: ArrayBuffer): string {
  return Array.from(new Uint8Array(bytes), (byte) =>
    byte.toString(16).padStart(2, "0"),
  ).join("");
}

async function sha256(value: string): Promise<Uint8Array> {
  return new Uint8Array(
    await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value)),
  );
}

async function constantTimeEqual(left: string, right: string): Promise<boolean> {
  const [leftHash, rightHash] = await Promise.all([sha256(left), sha256(right)]);
  let difference = 0;
  for (let index = 0; index < leftHash.length; index += 1) {
    difference |= leftHash[index] ^ rightHash[index];
  }
  return difference === 0;
}

async function sessionSignature(
  password: string,
  expiresAt: string,
): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(password),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  return bytesToHex(
    await crypto.subtle.sign(
      "HMAC",
      key,
      new TextEncoder().encode(`probabil-admin:${expiresAt}`),
    ),
  );
}

async function createAdminSession(password: string): Promise<string> {
  const expiresAt = String(
    Math.floor(Date.now() / 1000) + ADMIN_SESSION_SECONDS,
  );
  return `${expiresAt}.${await sessionSignature(password, expiresAt)}`;
}

async function hasValidAdminSession(
  request: Request,
  password: string | undefined,
): Promise<boolean> {
  if (!password) return false;
  const token = cookieValue(request, ADMIN_COOKIE);
  if (!token) return false;
  const [expiresAt, signature, ...extra] = token.split(".");
  if (
    extra.length ||
    !/^\d+$/.test(expiresAt) ||
    !/^[a-f0-9]{64}$/.test(signature)
  ) {
    return false;
  }
  if (Number(expiresAt) <= Math.floor(Date.now() / 1000)) return false;
  return constantTimeEqual(
    signature,
    await sessionSignature(password, expiresAt),
  );
}

function adminCookie(value: string, maxAge: number): string {
  return `${ADMIN_COOKIE}=${value}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=${maxAge}`;
}

function withOwnerIdentity(request: Request, email: string): Request {
  const headers = new Headers(request.headers);
  headers.set("oai-authenticated-user-email", email);
  headers.set(
    "oai-authenticated-user-full-name",
    encodeURIComponent("Eltun Jalilli"),
  );
  headers.set(
    "oai-authenticated-user-full-name-encoding",
    "percent-encoded-utf-8",
  );
  return new Request(request, { headers });
}

// Image security config. SVG sources with .svg extension auto-skip the
// optimization endpoint on the client side (served directly, no proxy).
// To route SVGs through the optimizer (with security headers), set
// dangerouslyAllowSVG: true in next.config.js and uncomment below:
// const imageConfig: ImageConfig = { dangerouslyAllowSVG: true };

const worker = {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    (
      globalThis as typeof globalThis & {
        __PROBABIL_RUNTIME_ENV__?: Env;
      }
    ).__PROBABIL_RUNTIME_ENV__ = env;
    const url = new URL(request.url);
    const redirectUrl = canonicalRedirectUrl(request.url);

    if (redirectUrl) {
      return Response.redirect(redirectUrl, 308);
    }

    if (url.pathname === "/admin/session" && request.method === "POST") {
      if (!env.ADMIN_PASSWORD) {
        return Response.redirect(
          new URL("/admin/login?error=config", request.url),
          303,
        );
      }
      const formData = await request.formData();
      const suppliedPassword = String(formData.get("password") ?? "");
      const returnTo = safeAdminReturnPath(formData.get("return_to"));
      if (!(await constantTimeEqual(suppliedPassword, env.ADMIN_PASSWORD))) {
        const failureUrl = new URL("/admin/login", request.url);
        failureUrl.searchParams.set("error", "invalid");
        failureUrl.searchParams.set("return_to", returnTo);
        return Response.redirect(failureUrl, 303);
      }
      return new Response(null, {
        status: 303,
        headers: {
          Location: new URL(returnTo, request.url).toString(),
          "Set-Cookie": adminCookie(
            await createAdminSession(env.ADMIN_PASSWORD),
            ADMIN_SESSION_SECONDS,
          ),
        },
      });
    }

    if (url.pathname === "/admin/logout") {
      return new Response(null, {
        status: 303,
        headers: {
          Location: new URL("/admin/login", request.url).toString(),
          "Set-Cookie": adminCookie("", 0),
        },
      });
    }

    if (isProtectedAdminPath(url.pathname)) {
      if (!(await hasValidAdminSession(request, env.ADMIN_PASSWORD))) {
        if (url.pathname.startsWith("/api/admin/")) {
          return Response.json(
            {
              ok: false,
              code: "UNAUTHENTICATED",
              message: "Admin sign-in required.",
            },
            { status: 401 },
          );
        }
        const loginUrl = new URL("/admin/login", request.url);
        loginUrl.searchParams.set(
          "return_to",
          `${url.pathname}${url.search}`,
        );
        return Response.redirect(loginUrl, 303);
      }
      request = withOwnerIdentity(
        request,
        env.ADMIN_OWNER_EMAIL ?? "elton5celilli@gmail.com",
      );
    }

    if (url.pathname === "/_vinext/image") {
      const allowedWidths = [...DEFAULT_DEVICE_SIZES, ...DEFAULT_IMAGE_SIZES];
      return handleImageOptimization(request, {
        fetchAsset: (path) => env.ASSETS.fetch(new Request(new URL(path, request.url))),
        transformImage: async (body, { width, format, quality }) => {
          const result = await env.IMAGES.input(body).transform(width > 0 ? { width } : {}).output({ format, quality });
          return result.response();
        },
      }, allowedWidths);
    }

    return handler.fetch(request, env, ctx);
  },
};

export default worker;
