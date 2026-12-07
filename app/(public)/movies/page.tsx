import { getFavoriteIds } from "@/app/favorites/actions";
import { MovieList } from "@/components/movie/MovieList";
import { tmdb } from "@/lib/tmdb/client";
import { dehydrate, HydrationBoundary, QueryClient } from "@tanstack/react-query";
import { notFound } from "next/navigation";
import { Toaster } from "react-hot-toast";

export default async function MoviesPage() {
  const queryClient = new QueryClient();

  // Запускаем независимые запросы параллельно (async-parallel):
  // получение жанров TMDB и предзагрузка избранных ID не зависят друг от друга.
  let genresResult;
  try {
    [genresResult] = await Promise.all([
      tmdb.genres.movies(),
      queryClient.prefetchQuery({
        queryKey: ["favorites"],
        queryFn: () => getFavoriteIds(),
      }),
    ]);
  } catch {
    notFound();
  }

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <MovieList genres={genresResult.genres} />
      {/* Snackbar уведомления при добавлении/удалении из избранного (снизу экрана) */}
      <Toaster position="bottom-center" />
    </HydrationBoundary>
  );
}