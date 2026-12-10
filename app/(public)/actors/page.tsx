import { tmdb } from "@/lib/tmdb/client";
import { dehydrate, HydrationBoundary, QueryClient } from "@tanstack/react-query";
import { notFound } from "next/navigation";
import { Toaster } from "react-hot-toast";
import { ActorList } from "@/components/person/ActorList";

export default async function ActorsPage() {
  const queryClient = new QueryClient();

  // Загружаем первую страницу актеров на сервере, чтобы после первичной загрузки
  // не было задержки и пустого места. Последующие страницы подгружаются на клиенте.
  let firstPage;
  try {
    firstPage = await tmdb.people.popular({ page: 1 });
  } catch {
    notFound();
  }

  // Сохраняем первую страницу в кэш QueryClient для передачи клиенту через dehydrate
  queryClient.setQueryData(["popularActors"], {
    pages: [firstPage],
    pageParams: [1],
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <ActorList />
      {/* Snackbar уведомления (снизу экрана) */}
      <Toaster position="bottom-center" />
    </HydrationBoundary>
  );
}
