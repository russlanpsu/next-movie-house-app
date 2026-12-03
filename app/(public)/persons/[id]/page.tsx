import { MovieDetails } from "@/components/movie/MovieDetails";
import PersonCard from "@/components/person/PersonCard";
import { getPeopleDetails } from "@/lib/tmdb/persons";
import { notFound } from "next/navigation";

type PersonPageProps = {
  params: Promise<{ id: string }>;
};
export default async function PersonPage({ params }: PersonPageProps) {
const { id } = await params;
  const personId = Number(id);

  
  if (Number.isNaN(personId)) {
    notFound();
  }

  let person;
  try {
    person = await getPeopleDetails(personId);
  } catch {
    // TMDB возвращает 404 — показываем страницу not-found
    notFound();
  }

  return (
    <PersonCard person={person} />
  );
}