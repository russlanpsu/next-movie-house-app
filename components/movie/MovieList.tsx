"use client"
import { useIntersectionObserver } from "@/app/hooks/useIntersectionObserver";
import { useFavoritesStore } from "@/app/stores/favoritesStore";
//import { tmdb } from "@/lib/tmdb/client";
import { useInfiniteQuery } from "@tanstack/react-query";
import { useMemo } from "react";
import { Genre, Movie } from "tmdb-ts";
import { Genres } from "tmdb-ts/dist/endpoints/genre";
import { MovieCard } from "./MovieCard";
import { tmdb } from "@/lib/tmdb/client";
import { tmdbProxy } from "@/lib/tmdb/proxyClient";
import { useFavoriteToast } from "@/components/ui/useFavoriteToast";
//import "@/components/movie/MovieList"

type MovieListProps = {
  genres: {id: number, name: string}[];
  //favIds: number[];
}

export function MovieList({genres/* , favIds */}: MovieListProps){
  const {
    data,
    error,
    isLoading,
    isFetchingNextPage,
    hasNextPage,
    fetchNextPage,

  } = useInfiniteQuery({
    queryKey: ["popularMovies"],
    queryFn: ({ pageParam }) => tmdbProxy.movies.popular({ page: pageParam }),
    initialPageParam: 1,
    getNextPageParam: (lastPage, allPages) => {
      const nextPage = allPages.length + 1;
      return nextPage <= lastPage.total_pages ? nextPage : undefined;
    },
    //enabled: !!genresData,
    refetchOnWindowFocus: false,
    /* refetchOnMount: false,  */
    // staleTime: 5 * 60 * 1000,
    // refetchOnMount: false,       // отключает обновление при монтировании, если есть кэш
    // refetchOnReconnect: false,
  });

  const ref = useIntersectionObserver({
    onIntersect: () => {
      if (hasNextPage && !isFetchingNextPage) {
        fetchNextPage();
      }
    },
    enabled: hasNextPage && !isFetchingNextPage,
    rootMargin: "200px",
  });

  const {favorites, toggleFavorite, isFavorite} = useFavoritesStore();
  const showFavoriteToast = useFavoriteToast();

  const handleToggleFavorite = (movieId: number) => {
    // Определяем действие до оптимистичного переключения, чтобы toast отражал реальный результат
    const willAdd = !isFavorite(movieId);
    toggleFavorite(movieId);
    showFavoriteToast(movieId, willAdd, toggleFavorite);
  };

  /* useEffect(() => {
    // Проверяем, что триггер виден, есть следующая страница и загрузка не идет
    if (inView && hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [inView, hasNextPage, isFetchingNextPage, fetchNextPage]); */

  const popularMovies: Movie[] = data?.pages.flatMap((page) => page.results) ?? [];
  const uniqueMovies = Array.from(
    new Map(popularMovies.map((movie) => [movie.id, movie])).values()
  );

  // Создаем Map для быстрого поиска названия жанра по id
  const genresMap = useMemo(() => {
    if (!genres) return new Map<number, Genre>();
    return new Map(genres.map((g) => [g.id, g]));
  }, [genres]);  

  return (
    <section>

      {error && <div className="error-message">{error.message}</div>}

      {/* {(isLoading  )&& <p>Загрузка фильмов...</p>} */}
      <div className="grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-[16px]">
        {uniqueMovies.map(movie =>
          <MovieCard
            key={movie.id}
            movie={{
              ...movie,
              genres: movie.genre_ids.flatMap((id) => {
                const genre = genresMap.get(id);
                return genre ? [genre] : [];
              })
            }}
            onToggleFavorite={() => handleToggleFavorite(movie.id)}
            //isFavorite={favorites.includes(movie.id)}
            isFavorite={isFavorite(movie.id)}
          />
        )}
      </div>

       {/* 3. Элемент-триггер и индикатор загрузки */}
      <div ref={ref} style={{ height: '20px' }} />

      {isFetchingNextPage && <p>Загрузка...</p>}


      {/* {hasNextPage && (
        <button onClick={() => fetchNextPage()} disabled={isFetchingNextPage}>
          {isFetchingNextPage ? "Загрузка…" : "Показать ещё"}
        </button>
      )} */}
    </section>
  )
}