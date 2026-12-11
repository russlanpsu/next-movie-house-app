import Link from "next/link";
import Image from "next/image";
import { profileUrl, tmdbImageUrl } from "@/lib/tmdb/images";
import type { Person } from "tmdb-ts";

interface PersonListCardProps {
  actor: Person;
}

export function PersonListCard({ actor }: PersonListCardProps) {
  return (
    <Link
      href={`/persons/${actor.id}`}
      className="person-card flex flex-col border border-gray-200 rounded-xl p-3 hover:border-blue-400 hover:shadow-md transition-all duration-200"
    >
      {actor.profile_path ? (
        <Image          
          src={tmdbImageUrl(actor.profile_path, "h632")}
          alt={actor.name}
          //className="person-card__img w-full h-48 object-cover rounded-lg mb-2"
          className="person-card__img w-full aspect-[2/3] object-cover rounded-lg mb-2"
          sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 200px"
          width={421}
          height={632}
        />
      ) : (
        <div className="person-card__placeholder w-full h-48 bg-gray-200 flex items-center justify-center rounded-lg mb-2 text-gray-400 font-semibold">
          {actor.name.trim().charAt(0).toUpperCase()}
        </div>
      )}
      <div className="person-card__body flex-1">
        <h3 className="person-card__title font-semibold text-gray-900 mb-1 line-clamp-1">
          {actor.name}
        </h3>
        <p className="person-card__department text-sm text-gray-500 mb-1">
          {actor.known_for_department || "—"}
        </p>
        <p className="person-card__popularity text-xs text-gray-400">
          Популярность: {actor.popularity?.toFixed(1) || "—"}
        </p>
      </div>
    </Link>
  );
}
