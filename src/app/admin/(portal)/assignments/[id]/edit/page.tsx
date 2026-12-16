import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { redirect } from "next/navigation";
import ClientPage from "./ClientPage";

export default async function EditAssignmentServerPage({ params }: { params: { id: string } }) {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") redirect("/");

  const id = parseInt(params.id);
  const assignment = await db.assignment.findUnique({
    where: { id },
    include: { concept: true }
  });

  if (!assignment) redirect("/admin/assignments");

  const concepts = await db.concept.findMany();

  return <ClientPage assignment={assignment} concepts={concepts} />;
}
