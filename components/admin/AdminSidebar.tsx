"use client";

import Link from "next/link";
import {
  BookOpen,
  Clapperboard,
  Crown,
  FolderKanban,
  ExternalLink,
  LayoutDashboard,
  LogOut,
} from "lucide-react";
import { usePathname } from "next/navigation";

const links = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/books", label: "Books", icon: BookOpen },
  { href: "/admin/films", label: "Films", icon: Clapperboard },
  { href: "/admin/chess", label: "Chess games", icon: Crown },
  { href: "/admin/projects", label: "Projects", icon: FolderKanban },
];

export function AdminSidebar({ email }: { email: string }) {
  const pathname = usePathname();
  return (
    <aside className="admin-sidebar">
      <div>
        <span>Content archive</span>
        <strong>PROBABIL / ADMIN</strong>
      </div>
      <nav aria-label="Admin navigation">
        {links.map((item) => {
          const Icon = item.icon;
          const active =
            item.href === "/admin"
              ? pathname === "/admin"
              : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
            >
              <Icon size={17} aria-hidden="true" />
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="admin-sidebar__account">
        <span>Signed in as</span>
        <strong>{email}</strong>
        <Link href="/about">
          <ExternalLink size={15} aria-hidden="true" /> View public archives
        </Link>
        <a href="/admin/logout">
          <LogOut size={15} aria-hidden="true" /> Sign out
        </a>
      </div>
    </aside>
  );
}
