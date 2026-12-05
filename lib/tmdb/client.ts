import { TMDB } from "tmdb-ts";

const token = process.env.TMDB_ACCESS_TOKEN;

if (!token) {
  throw new Error('TMDB_ACCESS_TOKEN is not defined in environment variables');
}

export const tmdb = new TMDB(token);