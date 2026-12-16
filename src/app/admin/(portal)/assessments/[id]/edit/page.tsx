import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { redirect } from "next/navigation";
import ClientPage from "./ClientPage";

export default async function EditAssessmentServerPage({ params }: { params: { id: string } }) {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") redirect("/");

  const id = parseInt(params.id);
  const assessment = await db.assessment.findUnique({
    where: { id },
    include: { questions: true }
  });

  if (!assessment) redirect("/admin/assessments");

  return <ClientPage assessment={assessment} />;
}
