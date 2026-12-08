"use client"


import { tmdbProxy } from "@/lib/tmdb/proxyClient";
import { useEffect } from "react"

export default function TestProxyClientTmdb(){

  useEffect(() => {
    console.log('render TestProxyClientTmdb...');
    (async () => {
      const genres = await tmdbProxy.genres.movies();
      console.log({genres});
      const popMovies = await tmdbProxy.movies.popular({ page: 1 });
      console.log("popular movies: ", popMovies);
    })();
  }, [])

  return (
    <div>proxy</div>
  )
}