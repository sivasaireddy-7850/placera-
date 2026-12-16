import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { redirect } from "next/navigation";
import ClientPage from "./ClientPage";

export default async function EditPracticeServerPage({ params }: { params: { id: string } }) {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") redirect("/");

  const id = parseInt(params.id);
  const practice = await db.practice.findUnique({
    where: { id },
    include: { testCases: { orderBy: { order: "asc" } } }
  });

  if (!practice) redirect("/admin/practice");

  return <ClientPage practice={practice} />;
}
