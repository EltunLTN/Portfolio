import Link from "next/link";
import { ArrowRight, BookOpen, Clapperboard, Crown, Plus } from "lucide-react";
import { getDashboardStats } from "@/lib/archive/queries";

export const dynamic = "force-dynamic";

const cards = [
  {
    key: "books" as const,
    title: "Books",
    manage: "/admin/books",
    add: "/admin/books/new",
    icon: BookOpen,
  },
  {
    key: "films" as const,
    title: "Films",
    manage: "/admin/films",
    add: "/admin/films/new",
    icon: Clapperboard,
  },
  {
    key: "chess" as const,
    title: "Chess games",
    manage: "/admin/chess",
    add: "/admin/chess/new",
    icon: Crown,
  },
];

export default async function AdminDashboardPage() {
  const stats = await getDashboardStats();
  return (
    <>
      <header className="admin-page-header">
        <div>
          <p className="eyebrow">Content archive</p>
          <h1>Dashboard</h1>
          <p>Published records and private drafts, from one owner workspace.</p>
        </div>
        <div className="admin-header-actions">
          <Link href="/admin/books/new"><Plus size={16} /> Add book</Link>
          <Link href="/admin/films/new"><Plus size={16} /> Add film</Link>
          <Link href="/admin/chess/new"><Plus size={16} /> Add chess game</Link>
        </div>
      </header>
      <section className="admin-dashboard-grid">
        {cards.map((card) => {
          const Icon = card.icon;
          const values = stats[card.key];
          return (
            <article key={card.key}>
              <Icon size={22} aria-hidden="true" />
              <h2>{card.title}</h2>
              <dl>
                <div><dt>Total</dt><dd>{values.total}</dd></div>
                <div><dt>Published</dt><dd>{values.published}</dd></div>
                <div><dt>Draft</dt><dd>{values.draft}</dd></div>
              </dl>
              <p>
                Last updated ·{" "}
                {values.lastUpdated
                  ? new Date(values.lastUpdated).toLocaleDateString("en-GB")
                  : "No records yet"}
              </p>
              <div>
                <Link href={card.add}>Add new</Link>
                <Link href={card.manage}>
                  Manage <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </article>
          );
        })}
      </section>
    </>
  );
}
