// app/favorites/FavoritesList.tsx
'use client'

import { useIntersectionObserver } from "@/app/hooks/useIntersectionObserver";
import { AnimatePresence, motion } from "motion/react";
import { useFavoritesStore } from "@/app/stores/favoritesStore";
import { useInfiniteQuery } from "@tanstack/react-query";
import { useMemo } from "react";
import type { MovieDetails } from "tmdb-ts";
import { getFavoritesPage } from "@/app/favorites/actions";
import { FAVORITES_PAGE_SIZE } from "@/app/favorites/constants";
import { MovieCard } from "./MovieCard";
import { useFavoriteToast } from "@/components/ui/useFavoriteToast";

//import { useFavoriteMovies, useRemoveFavoriteMovie } from '@/lib/queries'

interface FavoritesListProps {
  pageSize?: number;
}

export default function FavoritesList({ pageSize = FAVORITES_PAGE_SIZE }: FavoritesListProps) {
  const { toggleFavorite, isFavorite } = useFavoritesStore();
  const showFavoriteToast = useFavoriteToast();

  const {
    data,
    error,
    isLoading,
    isFetchingNextPage,
    hasNextPage,
    fetchNextPage,
  } = useInfiniteQuery({
    queryKey: ["favoriteMovies"],
    queryFn: ({ pageParam }) => {
      console.log("favoriteMovies", pageParam);
      return getFavoritesPage({ page: pageParam as number, pageSize })
    },
    initialPageParam: 1,
    getNextPageParam: (lastPage, allPages) => {
      const nextPage = allPages.length + 1;
      const result = nextPage <= Math.ceil(lastPage.total / lastPage.pageSize) ? nextPage : undefined;
      console.log("favoriteMovies: getNextPageParam", lastPage, allPages, result)
      return result;
    },
    refetchOnWindowFocus: false,
  });

  const ref = useIntersectionObserver({
    onIntersect: () => {
      if (hasNextPage && !isFetchingNextPage) {
        fetchNextPage();
      }
    },
    enabled: hasNextPage && !isFetchingNextPage,
    rootMargin: "500px",
  }); 

  const movies: MovieDetails[] = data?.pages
    .flatMap((page) => page.movies ?? [])
    /* .filter((movie): movie is MovieDetails => movie !== undefined) */ ?? [];

  if (isLoading && !data) {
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
        <div ref={ref} style={{ height: '20px' }} /> 
  
        {isFetchingNextPage && <p className="text-center py-4">Загрузка...</p>}

        {/* {(
          <button
            onClick={() => fetchNextPage()}
            disabled={isFetchingNextPage}
            className="mt-6 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            {isFetchingNextPage ? "Загрузка…" : "Показать ещё"}
          </button>
        )} */}
  
  
        {/* {hasNextPage && (
          <button onClick={() => fetchNextPage()} disabled={isFetchingNextPage}>
            {isFetchingNextPage ? "Загрузка…" : "Показать ещё"}
          </button>
        )} */}
      </section>
    )
}