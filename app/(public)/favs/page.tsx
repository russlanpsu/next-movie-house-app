// app/favorites/page.tsx
import { getFavoriteIds, getFavoritesPage } from "@/app/favorites/actions"
import { FAVORITES_PAGE_SIZE } from "@/app/favorites/constants"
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

  // Загружаем первую страницу избранного на сервере, чтобы после первичной загрузки
  // не было задержки и пустого места. Последующие страницы подгружаются на клиенте.
  const firstPage = await getFavoritesPage({
    page: 1,
    pageSize: FAVORITES_PAGE_SIZE,
  })

  // Сохраняем первую страницу в кэш QueryClient для передачи клиенту через dehydrate
  queryClient.setQueryData(["favoriteMovies"], {
    pages: [firstPage],
    pageParams: [1],
  })

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Любимые фильмы</h1>

      {/* HydrationBoundary передает предзагруженные данные клиенту */}
      <HydrationBoundary state={dehydrate(queryClient)}>
        <DynamicFavoritesList pageSize={FAVORITES_PAGE_SIZE} />
        <Toaster position="bottom-center" />
      </HydrationBoundary>
    </div>
  )
}