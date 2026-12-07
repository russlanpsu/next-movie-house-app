"use server"

import { auth } from "@/lib/auth/auth"
import { prisma } from "@/lib/prisma"
import { tmdb } from "@/lib/tmdb/client"
import { MovieDetails } from "tmdb-ts"
import { FAVORITES_PAGE_SIZE } from "@/app/favorites/constants"
import { tmdbProxy } from "@/lib/tmdb/proxyClient"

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

interface FavoritesPageOptions {
  page: number
  pageSize?: number
}

interface FavoritesIdsPageResult {
  ids: number[]
  total: number
  hasNextPage: boolean
}

export async function getFavoriteIdsPage({
  page,
  pageSize = FAVORITES_PAGE_SIZE,
}: {page: number, pageSize: number}): Promise<FavoritesIdsPageResult> {
  const session = await auth()
  const userId = session?.user?.id
  if (!userId) return { ids: [], total: 0, hasNextPage: false }

  const skip = (page - 1) * pageSize

  const [favorites, total] = await Promise.all([
    prisma.favorite.findMany({
      where: { userId },
      select: { movieId: true },
      orderBy: [{ createdAt: "desc" }, { movieId: "asc" }],
      skip,
      take: pageSize,
    }),
    prisma.favorite.count({ where: { userId } }),
  ])

  return {
    ids: favorites.map((f) => f.movieId),
    total,
    hasNextPage: skip + favorites.length < total,
  }
}

export interface FavoritesMoviesPageResult {
  movies: MovieDetails[]
  total: number
  page: number
  pageSize: number
  hasNextPage: boolean
}

export async function getFavoritesPage({
  page,
  pageSize = FAVORITES_PAGE_SIZE,
}: FavoritesPageOptions): Promise<FavoritesMoviesPageResult> {
  const session = await auth()
  const userId = session?.user?.id
  if (!userId)
    return { movies: [], total: 0, page: 1, pageSize, hasNextPage: false }

  const { ids, total, hasNextPage } = await getFavoriteIdsPage({
    page,
    pageSize,
  })

  if (ids.length === 0) {
    return { movies: [], total, page, pageSize, hasNextPage: false }
  }

  const results = await Promise.allSettled(
    ids.map((id) => tmdb.movies.details(id))
  )

  const movies: MovieDetails[] = results
    .filter((result) => result.status === "fulfilled")
    .map((result) => (result as PromiseFulfilledResult<MovieDetails>).value)

  return {
    movies,
    total,
    page,
    pageSize,
    hasNextPage: hasNextPage && movies.length > 0,
  }
}
