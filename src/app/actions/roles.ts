"use server";

import { db } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { checkStudentRoleAccess } from "@/lib/pricing";
import { redirect } from "next/navigation";

export async function startRoleAction(roleId: number) {
  const session = await getSession();
  if (!session || session.role !== "STUDENT") {
    redirect("/login");
  }

  const userId = session.userId;

  const role = await db.role.findUnique({
    where: { id: roleId },
    select: { id: true, slug: true },
  });
  if (!role) {
    return { success: false, error: "Role not found." };
  }

  const access = await checkStudentRoleAccess(userId, roleId);
  if (!access.hasAccess) {
    redirect(`/billing?role=${role.slug}`);
  }

  try {
    // 1. Set the current role ID for the user
    await db.user.update({
      where: { id: userId },
      data: { currentRoleId: roleId },
    });

    // 2. Fetch the first concept of this role to unlock it
    const firstStage = await db.stage.findFirst({
      where: { roleId, isPublished: true },
      orderBy: { order: "asc" },
      include: {
        concepts: {
          where: { isPublished: true },
          orderBy: { order: "asc" },
          take: 1,
        },
      },
    });

    const firstConcept = firstStage?.concepts[0];

    if (firstConcept) {
      // 3. Upsert UserProgress for this first concept
      await db.userProgress.upsert({
        where: {
          userId_conceptId: {
            userId,
            conceptId: firstConcept.id,
          },
        },
        update: {
          isUnlocked: true,
        },
        create: {
          userId,
          conceptId: firstConcept.id,
          roleId,
          isUnlocked: true,
          isCompleted: false,
        },
      });
    }
  } catch (error) {
    console.error("Error starting role:", error);
    return { success: false, error: "Failed to start roadmap." };
  }

  redirect("/dashboard");
}
