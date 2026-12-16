import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { redirect } from "next/navigation";
import ClientPage from "./ClientPage";

export default async function PracticeServerPage() {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") redirect("/");

  const practices = await db.practice.findMany({
    include: {
      concept: true,
      testCases: true,
      _count: { select: { supportedLanguages: true } }
    },
    orderBy: { id: "desc" }
  });

  const concepts = await db.concept.findMany({
    orderBy: { id: "desc" }
  });

  return <ClientPage practices={practices} concepts={concepts} />;
}
