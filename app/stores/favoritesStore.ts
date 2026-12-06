// app/stores/favoritesStore.ts
"use client"

import { useSession } from "next-auth/react"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { getFavoriteIds, toggleFavorite } from "@/app/favorites/actions"
//import { useRouter } from "next/navigation"


export function useFavoritesStore() {
  const { data: session } = useSession()
  const userId = session?.user?.id
  const queryClient = useQueryClient()
  //const router = useRouter()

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
      // Сохранить снимок для отката при ошибке
      const previous = queryClient.getQueryData<number[]>(["favorites"])

      // Оптимистично переключаем ID в кэше: добавляем, если нет, удаляем, если есть
      queryClient.setQueryData<number[]>(["favorites"], (old) =>
        old
          ? old.includes(movieId)
            ? old.filter((id) => id !== movieId)
            : [...old, movieId]
          : [movieId]
      )

      return { previous }
    },
    onError: (_err, _movieId, context) => {
      if (context?.previous) {
        queryClient.setQueryData(["favorites"], context.previous)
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
