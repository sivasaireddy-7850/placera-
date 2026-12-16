import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { redirect } from "next/navigation";
import ClientPage from "./ClientPage";

export default async function AssignmentsServerPage() {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") redirect("/");

  const assignments = await db.assignment.findMany({
    include: {
      concept: true,
      _count: { select: { submissions: true } }
    },
    orderBy: { id: "desc" }
  });

  const concepts = await db.concept.findMany({
    orderBy: { id: "desc" }
  });

  return <ClientPage assignments={assignments} concepts={concepts} />;
}
