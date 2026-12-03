import { MovieList } from "@/components/movie/MovieList";
import { tmdb } from "@/lib/tmdb/client";
import { notFound } from "next/navigation";

export default async function MoviesPage(){
  let result;
  try{
    result = await tmdb.genres.movies();    
  }catch{
    notFound();
  }
  return (
    <MovieList genres={result.genres}/>
  )
}