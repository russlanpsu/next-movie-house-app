export const dynamic = 'force-dynamic';
import TestProxyClientTmdb from "@/components/shared/TestProxyClientTmdb";
import { tmdb } from "@/lib/tmdb/client";
import { getFavoritesPage } from "../favorites/actions";

export default async function Debug(){
  let result;
  try {
    const genres = await tmdb.genres.movies()
    result = JSON.stringify(genres, null, 2)
    const favs = getFavoritesPage({page:1});
    console.log('favs: ', favs);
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