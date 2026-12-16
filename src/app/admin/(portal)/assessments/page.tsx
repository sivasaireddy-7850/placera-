import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { redirect } from "next/navigation";
import ClientPage from "./ClientPage";

export default async function AssessmentsServerPage() {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") redirect("/");

  const assessments = await db.assessment.findMany({
    include: {
      role: true,
      _count: { select: { questions: true, attempts: true } }
    },
    orderBy: { id: "desc" }
  });

  const roles = await db.role.findMany();
  const rolesWithoutAssessment = roles.filter(
    (role) => !assessments.some((a) => a.roleId === role.id)
  );

  return <ClientPage assessments={assessments} rolesWithoutAssessment={rolesWithoutAssessment} />;
}
