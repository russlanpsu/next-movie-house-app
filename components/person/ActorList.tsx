"use client";
import { useIntersectionObserver } from "@/app/hooks/useIntersectionObserver";
import { useInfiniteQuery } from "@tanstack/react-query";
import { Person } from "tmdb-ts";
import { PersonListCard } from "./PersonListCard";
import { tmdbProxy } from "@/lib/tmdb/proxyClient";

export function ActorList() {
  const {
    data,
    error,
    isFetchingNextPage,
    hasNextPage,
    fetchNextPage,
  } = useInfiniteQuery({
    queryKey: ["popularActors"],
    queryFn: ({ pageParam }) => tmdbProxy.people.popular({ page: pageParam }),
    initialPageParam: 1,
    getNextPageParam: (lastPage, allPages) => {
      const nextPage = allPages.length + 1;
      return nextPage <= lastPage.total_pages ? nextPage : undefined;
    },
    refetchOnWindowFocus: false,
  });

  const ref = useIntersectionObserver({
    onIntersect: () => {
      if (hasNextPage && !isFetchingNextPage) {
        fetchNextPage();
      }
    },
    enabled: hasNextPage && !isFetchingNextPage,
    rootMargin: "200px",
  });

  const actors: Person[] = data?.pages.flatMap((page) => page.results) ?? [];
  const uniqueActors = Array.from(
    new Map(actors.map((actor) => [actor.id, actor])).values()
  );

  return (
    <section>

      {error && <div className="error-message">{error.message}</div>}

      <div className="grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-[16px]">
        {uniqueActors.map((actor) => (
          <PersonListCard key={actor.id} actor={actor} />
        ))}
      </div>

      {/* 3. Элемент-триггер и индикатор загрузки */}
      <div ref={ref} style={{ height: "20px" }} />

      {isFetchingNextPage && <p>Загрузка...</p>}
    </section>
  );
}
