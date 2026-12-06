import { getFavoriteIds } from "@/app/favorites/actions";
import { useFavoritesStore } from "@/app/stores/favoritesStore";
import { MovieList } from "@/components/movie/MovieList";
import { tmdb } from "@/lib/tmdb/client";
import { dehydrate, HydrationBoundary, QueryClient } from "@tanstack/react-query";
import { notFound } from "next/navigation";

export default async function MoviesPage(){
  const queryClient = new QueryClient();
  await queryClient.prefetchQuery({
    queryKey: ['favorites'],
    queryFn: () => getFavoriteIds(),
  })

  let result;
  // let favIds = [];
  
  try{
    result = await tmdb.genres.movies();    
    //favIds = await getFavorites();
  }catch{
    notFound();
  }
  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <MovieList genres={result.genres} /* favIds={favorites} *//>
    </HydrationBoundary>
  )
}