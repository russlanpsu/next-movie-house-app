//  app/(public)/favs/page.tsx
import type { MovieDetails } from "tmdb-ts"
import "./FavoritesPage.css"
import Link from "next/link"
import { FavoriteCard } from "@/components/movie/FavoriteCard"
import { getFavorites } from "@/app/favorites/actions"
import { auth } from "@/lib/auth/auth"
import { redirect } from "next/navigation"
import { tmdb } from "@/lib/tmdb/client"

export default async function FavoritesPage() {
  const session = await auth()
  const userId = session?.user?.id

  if (!userId) {
    redirect("/login")
  }

  const favorites = await getFavorites()

  if (favorites.length === 0) {
    return (
      <section className="favorites-page">
        <h1>Избранное</h1>
        <p className="favorites-page__empty">
          Пока ничего не добавлено. <Link href="/">Перейти к популярным фильмам</Link>
        </p>
      </section>
    )
  }

  // Запросы к TMDB выполняются на сервере
  const results = await Promise.allSettled(
    favorites.map((id) => tmdb.movies.details(id))
  )
  
  const movies: MovieDetails[] = results
    .filter((result) => result.status === "fulfilled")
    .map(
      (result) => (result as PromiseFulfilledResult<MovieDetails>).value
    )

  const moviesById = new Map(movies.map((m) => [m.id, m]))
  const orderedMovies = favorites
    .map((id) => moviesById.get(id))
    .filter((m): m is MovieDetails => !!m)

  if (orderedMovies.length === 0) {
    return (
      <section className="favorites-page">
        <h1>Избранное</h1>
        <p className="favorites-page__empty">
          Не удалось получить данные о сохранённых фильмах.
        </p>
      </section>
    )
  }

  return (
    <section className="favorites-page">
      <h1>Избранное</h1>
      <p className="favorites-page__count">
        {orderedMovies.length} {pluralizeMovies(orderedMovies.length)}
      </p>
      <div className="movie-list">
        {orderedMovies.map((movie) => (
          <FavoriteCard
            key={movie.id}
            movie={movie}
            // onToggleFavorite={() => toggleFavorite(movie.id)}
          />
        ))}
      </div>
    </section>
  )
}

function pluralizeMovies(count: number): string {
  const mod10 = count % 10
  const mod100 = count % 100
  if (mod10 === 1 && mod100 !== 11) return "фильм"
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) return "фильма"
  return "фильмов"
}
