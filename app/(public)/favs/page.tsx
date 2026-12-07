// app/favorites/page.tsx
import { getFavoriteIds, getFavorites } from "@/app/favorites/actions"
import DynamicFavoritesList from "@/components/shared/DynamicFavoritesList"
import { dehydrate, HydrationBoundary, QueryClient } from "@tanstack/react-query"
import { Toaster } from "react-hot-toast";

export default async function FavoritesPage() {
  const queryClient = new QueryClient()

  // Предзагружаем ID любимых фильмов на сервере (для состояния кнопок)
  await queryClient.prefetchQuery({
    queryKey: ["favorites"],
    queryFn: () => getFavoriteIds(),
  })

  // Предзагружаем детали фильмов на сервере (для отображения карточек)
  await queryClient.prefetchQuery({
    queryKey: ["favoriteMovies"],
    queryFn: () => getFavorites(),
  })

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Любимые фильмы</h1>

      {/* HydrationBoundary передает предзагруженные данные клиенту */}
      <HydrationBoundary state={dehydrate(queryClient)}>
        <DynamicFavoritesList />
        <Toaster position="bottom-center" />
      </HydrationBoundary>
    </div>
  )
}