import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FilmDetail } from "@/components/cinema/FilmDetail";
import {
  getPublicFilms,
  getPublishedFilmBySlug,
} from "@/lib/archive/queries";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const film = await getPublishedFilmBySlug(slug).catch(() => null);
  return film
    ? {
        title: `${film.title} · Cinema Archive`,
        description:
          film.overview?.slice(0, 155) ??
          `${film.title} in the personal Cinema archive.`,
      }
    : { title: "Film not found" };
}

export default async function FilmDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [film, allFilms] = await Promise.all([
    getPublishedFilmBySlug(slug).catch(() => null),
    getPublicFilms().catch(() => []),
  ]);
  if (!film) notFound();
  const index = allFilms.findIndex((item) => item.id === film.id);
  return (
    <FilmDetail
      film={film}
      previous={index > 0 ? allFilms[index - 1] : null}
      next={index >= 0 && index < allFilms.length - 1 ? allFilms[index + 1] : null}
    />
  );
}
