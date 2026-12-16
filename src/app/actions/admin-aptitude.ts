"use server";

import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

async function requireAdmin() {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") throw new Error("Unauthorized");
}

export async function updateAptitudeTopicAction(topicId: number, formData: FormData) {
  await requireAdmin();

  const title = String(formData.get("title") || "").trim();
  const category = String(formData.get("category") || "Quantitative Aptitude").trim();
  const mncTags = String(formData.get("mncTags") || "").trim();
  const summary = String(formData.get("summary") || "").trim();
  const formulas = String(formData.get("formulas") || "").trim();
  const explanation = String(formData.get("explanation") || "").trim();
  const passingPercentage = Math.min(100, Math.max(1, Number(formData.get("passingPercentage")) || 60));

  await db.aptitudeTopic.update({
    where: { id: topicId },
    data: {
      title,
      category,
      mncTags,
      summary,
      formulas,
      explanation,
      passingPercentage,
    },
  });

  revalidatePath("/admin/aptitude");
  revalidatePath(`/admin/aptitude/${topicId}/edit`);
  revalidatePath("/aptitude", "layout");
  redirect("/admin/aptitude");
}

export async function createAptitudeQuestionAction(topicId: number, formData: FormData) {
  await requireAdmin();

  await db.aptitudeQuestion.create({
    data: {
      topicId,
      companyTag: String(formData.get("companyTag") || "TCS NQT").trim(),
      question: String(formData.get("question") || "").trim(),
      optionA: String(formData.get("optionA") || "").trim(),
      optionB: String(formData.get("optionB") || "").trim(),
      optionC: String(formData.get("optionC") || "").trim(),
      optionD: String(formData.get("optionD") || "").trim(),
      correctAnswer: String(formData.get("correctAnswer") || "A").trim().toUpperCase(),
      explanation: String(formData.get("explanation") || "").trim(),
      difficulty: String(formData.get("difficulty") || "MEDIUM").trim().toUpperCase(),
    },
  });

  revalidatePath(`/admin/aptitude/${topicId}/edit`);
  revalidatePath("/aptitude", "layout");
}

export async function deleteAptitudeQuestionAction(questionId: number, topicId: number) {
  await requireAdmin();
  await db.aptitudeQuestion.delete({ where: { id: questionId } });
  revalidatePath(`/admin/aptitude/${topicId}/edit`);
  revalidatePath("/aptitude", "layout");
}
