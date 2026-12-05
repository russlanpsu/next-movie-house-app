import TestProxyClientTmdb from "@/components/shared/TestProxyClientTmdb";
import { tmdb } from "@/lib/tmdb/client";

export default async function Debug(){
  let result;
  try {
    const genres = await tmdb.genres.movies()
    result = JSON.stringify(genres, null, 2)
  } catch (error) {
    result = JSON.stringify(error);
  }
  return (
    <>
      <textarea defaultValue={result} rows={10} cols={40} />
      <TestProxyClientTmdb />
    </>
  )
}