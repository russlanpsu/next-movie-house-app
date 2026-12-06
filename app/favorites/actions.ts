"use server"

import { auth } from "@/lib/auth/auth"
import { prisma } from "@/lib/prisma"
import { tmdb } from "@/lib/tmdb/client"
import { MovieDetails } from "tmdb-ts"

export async function getFavoriteIds(): Promise<number[]> {
  const session = await auth()
  const userId = session?.user?.id
  if (!userId) return []
  const favorites = await prisma.favorite.findMany({
    where: { userId },
    select: { movieId: true },
  });
  return favorites.map((f) => f.movieId)
}

export async function getFavorites(): Promise<MovieDetails[]> {
  const session = await auth()
  const userId = session?.user?.id
  if (!userId) return []

  const favorites = await getFavoriteIds();

  const results = await Promise.allSettled(
    favorites.map((id) => tmdb.movies.details(id))
  )
  
  const movies: MovieDetails[] = results
    .filter((result) => result.status === "fulfilled")
    .map(
      (result) => (result as PromiseFulfilledResult<MovieDetails>).value
    );
  //return favorites.map((f) => f.movieId)
  return movies;
}

export async function toggleFavorite(movieId: number): Promise<{
  added: boolean
  favorites: number[]
}> {
  const session = await auth()
  const userId = session?.user?.id
  if (!userId) {
    throw new Error("Пользователь не авторизован")
  }

  const existing = await prisma.favorite.findUnique({
    where: {
      userId_movieId: {
        userId,
        movieId,
      },
    },
  })

  if (existing) {
    await prisma.favorite.delete({
      where: {
        userId_movieId: {
          userId,
          movieId,
        },
      },
    })
  } else {
    await prisma.favorite.create({
      data: {
        userId,
        movieId,
      },
    })
  }

  const updated = await getFavoriteIds()
  const added = !existing

  return { added, favorites: updated }
}

export async function isFavorite(movieId: number): Promise<boolean> {
  const session = await auth()
  const userId = session?.user?.id
  if (!userId) return false

  const favorite = await prisma.favorite.findUnique({
    where: {
      userId_movieId: {
        userId,
        movieId,
      },
    },
    select: { id: true },
  })

  return !!favorite
}
