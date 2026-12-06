// app/stores/favoritesStore.ts
"use client"

import { useSession } from "next-auth/react"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { getFavorites, toggleFavorite } from "@/app/favorites/actions"

export function useFavoritesStore() {
  const { data: session } = useSession()
  const userId = session?.user?.id
  const queryClient = useQueryClient()

  const query = useQuery({
    queryKey: ["favorites"],
    queryFn: async () => getFavorites(),
    enabled: !!userId,
  })

  const mutation = useMutation({
    mutationFn: async (movieId: number) => toggleFavorite(movieId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["favorites"] })
    },
  })

  const favorites: number[] = query.data ?? []

  return {
    favorites,
    isPending: query.isPending,
    isError: query.isError,
    error: query.error,
    toggleFavorite: mutation.mutateAsync,
    isToggling: mutation.isPending,
    isFavorite: (movieId: number) => favorites.includes(movieId),
  }
}
