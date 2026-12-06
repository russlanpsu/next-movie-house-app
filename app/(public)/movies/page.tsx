import { getFavorites } from "@/app/favorites/actions";
import { useFavoritesStore } from "@/app/stores/favoritesStore";
import { MovieList } from "@/components/movie/MovieList";
import { tmdb } from "@/lib/tmdb/client";
import { notFound } from "next/navigation";

export default async function MoviesPage(){
  let result;
  // let favIds = [];
  
  try{
    result = await tmdb.genres.movies();    
    //favIds = await getFavorites();
  }catch{
    notFound();
  }
  return (
    <MovieList genres={result.genres} /* favIds={favorites} *//>
  )
}