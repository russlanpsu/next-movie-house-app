import { tmdb } from "./client";

export async function getMovieById(id: number) {
  return tmdb.movies.details(id, ['credits']);
}