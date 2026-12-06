//  components/movie/FavoriteCard.tsx
"use client"

import { MovieCard } from "./MovieCard"
import type { MovieDetails } from "tmdb-ts"
import { useFavoritesStore } from "@/app/stores/favoritesStore"

export function FavoriteCard({ movie }: { movie: MovieDetails }) {
  const {favorites, toggleFavorite} = useFavoritesStore();

  return (
    <MovieCard
      movie={movie}
      isFavorite={favorites.includes(movie.id)}
      onToggleFavorite={() => toggleFavorite(movie.id)}
    />
  )
}
