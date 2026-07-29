import type { Metadata } from "next";
import Link from "next/link";
import { LockKeyhole } from "lucide-react";
import {
  chatGPTSignInPath,
  chatGPTSignOutPath,
  getChatGPTUser,
} from "@/app/chatgpt-auth";
import { authorizeOwner } from "@/lib/auth/owner";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Archive Admin Login",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage() {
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
        <p>{authorization.reason}</p>
        {authorization.status === 401 ? (
          <a
            className="admin-primary-action"
            href={chatGPTSignInPath("/admin")}
          >
            Sign in with ChatGPT
          </a>
        ) : user ? (
          <a
            className="admin-secondary-action"
            href={chatGPTSignOutPath("/admin/login")}
          >
            Sign out and use the owner account
          </a>
        ) : null}
        <Link href="/about" className="admin-login-card__back">
          Return to the archives
        </Link>
      </section>
    </main>
  );
}
