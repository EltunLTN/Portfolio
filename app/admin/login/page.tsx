import type { Metadata } from "next";
import Link from "next/link";
import { LockKeyhole } from "lucide-react";
import { getChatGPTUser } from "@/app/chatgpt-auth";
import { authorizeOwner } from "@/lib/auth/owner";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Archive Admin Login",
  robots: { index: false, follow: false },
};

function safeReturnTo(value: string | string[] | undefined): string {
  const candidate = Array.isArray(value) ? value[0] : value;
  return candidate?.startsWith("/admin") && !candidate.startsWith("//")
    ? candidate
    : "/admin";
}

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{
    error?: string | string[];
    return_to?: string | string[];
  }>;
}) {
  const params = await searchParams;
  const user = await getChatGPTUser();
  const authorization = authorizeOwner(user);
  if (authorization.ok) {
    return (
      <main id="main-content" className="admin-login-page">
        <section className="admin-login-card">
          <LockKeyhole size={24} aria-hidden="true" />
          <p className="eyebrow">Owner access</p>
          <h1>Archive admin is ready.</h1>
          <p>Identity verified for {authorization.user.email}.</p>
          <Link className="admin-primary-action" href="/admin">
            Open dashboard
          </Link>
        </section>
      </main>
    );
  }

  return (
    <main id="main-content" className="admin-login-page">
      <section className="admin-login-card">
        <LockKeyhole size={24} aria-hidden="true" />
        <p className="eyebrow">Owner-only archive</p>
        <h1>Sign in to manage the collection.</h1>
        <p>Use the private admin password configured for this portfolio.</p>
        {params.error === "invalid" ? (
          <p role="alert">That password was not accepted.</p>
        ) : params.error === "config" ? (
          <p role="alert">Admin access has not been configured yet.</p>
        ) : null}
        <form method="post" action="/admin/session" className="admin-login-form">
          <input
            type="hidden"
            name="return_to"
            value={safeReturnTo(params.return_to)}
          />
          <label>
            <span>Admin password</span>
            <input
              type="password"
              name="password"
              autoComplete="current-password"
              required
              autoFocus
            />
          </label>
          <button className="admin-primary-action" type="submit">
            Open dashboard
          </button>
        </form>
        <Link href="/about" className="admin-login-card__back">
          Return to the archives
        </Link>
      </section>
    </main>
  );
}
