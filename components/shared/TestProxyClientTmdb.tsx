"use client"


import { tmdbProxy } from "@/lib/tmdb/proxyClient";
import { useEffect } from "react"

export default function TestProxyClientTmdb(){

  useEffect(() => {
    console.log('render TestProxyClientTmdb...');
    (async () => {
      const genres = await tmdbProxy.genres.movies();
      console.log({genres});
    })();
  }, [])

  return (
    <div>proxy</div>
  )
}