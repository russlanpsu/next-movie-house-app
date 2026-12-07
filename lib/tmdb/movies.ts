import { cache } from "react";
import type { AppendToResponse, MovieDetails } from "tmdb-ts";
import { tmdb } from "./client";

type MovieDetailsWithCredits = AppendToResponse<MovieDetails, "credits"[], "movie">;

export const getMovieById = cache(
  async (id: number): Promise<MovieDetailsWithCredits> => {
    return tmdb.movies.details(id, ["credits"]);
  }
);