// app/stores/favoritesStore.ts
"use client"

import { useSession } from "next-auth/react"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { getFavoriteIds, toggleFavorite } from "@/app/favorites/actions"
import { MovieDetails } from "tmdb-ts"


export function useFavoritesStore() {
  const { data: session } = useSession()
  const userId = session?.user?.id
  const queryClient = useQueryClient()  

  // Кэш хранит только ID любимых фильмов — оптимистичные обновления работают корректно и мгновенно
  const query = useQuery({
    queryKey: ["favorites"],
    queryFn: () => getFavoriteIds(),
    enabled: !!userId,
  })

  /* const mutation = useMutation({
    mutationFn: async (movieId: number) => toggleFavorite(movieId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["favorites"] });
      router.refresh();
    },
  }) */
  const mutation = useMutation({
    mutationFn: (movieId: number) => toggleFavorite(movieId),
    onMutate: (movieId) => {
      // Сохранить снимки для отката при ошибке
      const previousFavorites = queryClient.getQueryData<number[]>(["favorites"])
      const previousFavoriteMovies = queryClient.getQueryData<MovieDetails[]>([
        "favoriteMovies",
      ])

      // Оптимистично переключаем ID в кэше: добавляем, если нет, удаляем, если есть
      queryClient.setQueryData<number[]>(["favorites"], (old) =>
        old
          ? old.includes(movieId)
            ? old.filter((id) => id !== movieId)
            : [...old, movieId]
          : [movieId]
      )

      // Оптимистично удаляем фильм из кэша деталей фильмов — карточка исчезает мгновенно
      queryClient.setQueryData<MovieDetails[]>(["favoriteMovies"], (old) =>
        old ? old.filter((movie) => movie.id !== movieId) : old
      )

      return { previousFavorites, previousFavoriteMovies }
    },
    onError: (_err, _movieId, context) => {
      if (context?.previousFavorites) {
        queryClient.setQueryData(["favorites"], context.previousFavorites)
      }
      if (context?.previousFavoriteMovies) {
        queryClient.setQueryData(
          ["favoriteMovies"],
          context.previousFavoriteMovies
        )
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["favorites"] })
      queryClient.invalidateQueries({ queryKey: ["favoriteMovies"] })
    },
  })

  const favoriteIds: number[] = query.data ?? []

  return {
    favorites: favoriteIds,
    isPending: query.isPending,
    isError: query.isError,
    error: query.error,
    isLoading: query.isLoading,
    toggleFavorite: mutation.mutate,
    isToggling: mutation.isPending,
    isFavorite: (movieId: number) => favoriteIds.includes(movieId),
  }
}
