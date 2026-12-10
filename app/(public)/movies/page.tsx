import { getFavoriteIds } from "@/app/favorites/actions";
import { MovieList } from "@/components/movie/MovieList";
import { tmdb } from "@/lib/tmdb/client";
import { dehydrate, HydrationBoundary, QueryClient } from "@tanstack/react-query";
import { notFound } from "next/navigation";
import { Toaster } from "react-hot-toast";

export default async function MoviesPage() {
  const queryClient = new QueryClient();

  // Предзагружаем избранные ID на сервере (не зависят от остального)
  await queryClient.prefetchQuery({
    queryKey: ["favorites"],
    queryFn: () => getFavoriteIds(),
  });

  // Загружаем первую страницу фильмов на сервере, чтобы после первичной загрузки
  // не было задержки и пустого места. Последующие страницы подгружаются на клиенте.
  let genresResult;
  let firstPage;
  
  try {
    [genresResult, firstPage] = await Promise.all([
      tmdb.genres.movies(),
      tmdb.movies.popular({ page: 1 }),
    ]);
  } catch {
    notFound();
  }

  // Сохраняем первую страницу в кэш QueryClient для передачи клиенту через dehydrate
  queryClient.setQueryData(["popularMovies"], {
    pages: [firstPage],
    pageParams: [1],
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <MovieList genres={genresResult.genres} />
      {/* Snackbar уведомления при добавлении/удалении из избранного (снизу экрана) */}
      <Toaster position="bottom-center" />
    </HydrationBoundary>
  );
}