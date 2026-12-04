import { prisma } from "@/lib/prisma";

export default async function DashboardProfile() {
  const country = await prisma.country.findUnique({where: {id:1}})
  return (
    <>
      <div>Profile</div>
      <div>{country?.name}</div>
    </>
  );
}