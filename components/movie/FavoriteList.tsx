// app/favorites/FavoritesList.tsx
'use client'

import { AnimatePresence, motion } from "motion/react";
import { useFavoritesStore } from "@/app/stores/favoritesStore";
import { useQuery } from "@tanstack/react-query";
import { getFavorites } from "@/app/favorites/actions";
import { MovieCard } from "./MovieCard";
import { useFavoriteToast } from "@/components/ui/useFavoriteToast";

//import { useFavoriteMovies, useRemoveFavoriteMovie } from '@/lib/queries'

export default function FavoritesList() {
  // const { data: movies, isLoading, error } = useFavoriteMovies()
  // const removeMovie = useRemoveFavoriteMovie()
  const { toggleFavorite, isFavorite } = useFavoritesStore();
  const showFavoriteToast = useFavoriteToast();

  const { data: movies, isLoading, error } = useQuery({
    queryKey: ["favoriteMovies"],
    queryFn: () => getFavorites(),
  });

  if (isLoading) {
    return <div className="text-center py-12">Загрузка...</div>
  }

  if (error) {
    return <div className="text-center py-12 text-red-500">Ошибка загрузки</div>
  }

  if (!movies || movies.length === 0) {
    return <div className="text-center py-12 text-gray-500">Список пуст</div>
  }

  const handleRemove = (movieId: number) => {
    // Мгновенно удаляем из UI (оптимистичное обновление)
    toggleFavorite(movieId);
    showFavoriteToast(movieId, false, toggleFavorite);
  };

  return (
      <section>
  
        {/* {error && <div className="error-message">{error.message}</div>} */}
  
        {/* {(isLoading  )&& <p>Загрузка фильмов...</p>} */}
        <div className="grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-[16px]">
          <AnimatePresence>
            {movies.map(movie =>
              <motion.div
                key={movie.id}
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20, transition: { duration: 0.3 } }}
                className="movie-card-wrapper"
              >
                <MovieCard
                  key={movie.id}
                  movie={movie}
                  onToggleFavorite={() => handleRemove(movie.id)}
                  //isFavorite={favorites.includes(movie.id)}
                  isFavorite={isFavorite(movie.id)}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
  
         {/* 3. Элемент-триггер и индикатор загрузки */}
        {/* <div ref={ref} style={{ height: '20px' }} /> */}
  
        {/* {isFetchingNextPage && <p>Загрузка...</p>} */}
  
  
        {/* {hasNextPage && (
          <button onClick={() => fetchNextPage()} disabled={isFetchingNextPage}>
            {isFetchingNextPage ? "Загрузка…" : "Показать ещё"}
          </button>
        )} */}
      </section>
    )
}