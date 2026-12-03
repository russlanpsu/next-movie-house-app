import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";

import { getMovieById } from "@/lib/tmdb/movies";
import { MovieDetails } from "@/components/movie/MovieDetails";
// import { MovieHero } from "@/components/movie/MovieHero";
// import { MovieCast } from "@/components/movie/MovieCast";

type MoviePageProps = {
  params: Promise<{ id: string }>;
};

/**
 * Генерация метаданных для SEO.
 * Next.js дедуплицирует fetch-запросы в рамках одного рендера,
 * поэтому повторный вызов getMovieById не приведёт к лишнему запросу к TMDB.
 */
/* export async function generateMetadata({
  params,
}: MoviePageProps): Promise<Metadata> {
  const { id } = await params;
  const movieId = Number(id);

  if (Number.isNaN(movieId)) {
    return { title: "Фильм не найден" };
  }

  try {
    const movie = await getMovieById(movieId);
    return {
      title: `${movie.title} (${movie.release_date?.slice(0, 4) ?? "—"})`,
      description: movie.overview || undefined,
      openGraph: {
        title: movie.title,
        description: movie.overview || undefined,
        images: movie.poster_path
          ? [`https://image.tmdb.org/t/p/w500${movie.poster_path}`]
          : undefined,
      },
    };
  } catch {
    return { title: "Фильм не найден" };
  }
} */

export default async function MoviePage({ params }: MoviePageProps) {
  const { id } = await params;
  const movieId = Number(id);

  // Защита от нечислового id в URL (например, /movies/abc)
  if (Number.isNaN(movieId)) {
    notFound();
  }

  let movie;
  try {
    movie = await getMovieById(movieId);
  } catch {
    // TMDB возвращает 404 — показываем страницу not-found
    notFound();
  }

  const releaseYear = movie.release_date?.slice(0, 4) ?? "—";
  const runtime = movie.runtime
    ? `${Math.floor(movie.runtime / 60)} ч ${movie.runtime % 60} мин`
    : null;

  return (
    <MovieDetails movie={movie}/>
  );
}