"use server";

import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function createRoleAction(formData: FormData) {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") {
    throw new Error("Unauthorized");
  }

  const name = String(formData.get("name") || "").trim();
  const slug = String(formData.get("slug") || "").trim().toLowerCase();
  if (!name || !slug) {
    throw new Error("Role name and slug are required.");
  }

  await db.role.create({
    data: {
      name,
      slug,
      category: String(formData.get("category") || "Software Development"),
      description: String(formData.get("description") || ""),
      difficulty: String(formData.get("difficulty") || "MEDIUM"),
      estimatedTime: String(formData.get("estimatedTime") || "8 Weeks"),
      skills: String(formData.get("skills") || ""),
      isPublished: formData.get("isPublished") === "on",
    },
  });

  revalidatePath("/admin/roles");
  revalidatePath("/roles");
  revalidatePath("/");
  redirect("/admin/roles");
}

export async function updateRoleAction(roleId: number, formData: FormData) {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") {
    throw new Error("Unauthorized");
  }

  const rawPrice = String(formData.get("priceInr") ?? "").trim();
  const parsedPrice = rawPrice ? Number(rawPrice) : null;

  await db.role.update({
    where: { id: roleId },
    data: {
      name: String(formData.get("name") ?? ""),
      slug: String(formData.get("slug") ?? ""),
      category: String(formData.get("category") ?? ""),
      description: String(formData.get("description") ?? ""),
      difficulty: String(formData.get("difficulty") ?? "MEDIUM"),
      estimatedTime: String(formData.get("estimatedTime") ?? ""),
      skills: String(formData.get("skills") ?? ""),
      priceInr: parsedPrice && parsedPrice > 0 ? parsedPrice : null,
      isPublished: formData.get("isPublished") === "on",
    },
  });

  revalidatePath("/admin/roles");
  revalidatePath(`/admin/roles/${roleId}/edit`);
  revalidatePath("/roles");
  revalidatePath("/");
  redirect("/admin/roles");
}

export async function togglePublishRoleAction(roleId: number) {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") {
    throw new Error("Unauthorized");
  }

  const role = await db.role.findUnique({ where: { id: roleId } });
  if (!role) {
    throw new Error("Role not found");
  }

  await db.role.update({
    where: { id: roleId },
    data: { isPublished: !role.isPublished },
  });

  revalidatePath("/admin/roles");
  revalidatePath("/roles");
  revalidatePath("/");
}

export async function revokeCertificateAction(certId: string) {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") {
    throw new Error("Unauthorized");
  }

  await db.certificate.update({
    where: { id: certId },
    data: { isRevoked: true },
  });

  revalidatePath("/admin/certificates");
}

export async function restoreCertificateAction(certId: string) {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") {
    throw new Error("Unauthorized");
  }

  await db.certificate.update({
    where: { id: certId },
    data: { isRevoked: false },
  });

  revalidatePath("/admin/certificates");
}

export async function createModuleAction(formData: FormData) {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") throw new Error("Unauthorized");
  const stageId = Number(formData.get("stageId"));
  const name = String(formData.get("name") || "").trim();
  const slug = String(formData.get("slug") || "").trim().toLowerCase();
  if (!stageId || !name || !slug) throw new Error("Stage, name, and slug are required.");
  const last = await db.module.findFirst({ where: { stageId }, orderBy: { order: "desc" } });
  await db.module.create({ data: { stageId, name, slug, description: String(formData.get("description") || ""), order: (last?.order ?? 0) + 1, isPublished: formData.get("isPublished") === "on" } });
  revalidatePath("/admin/modules");
}

export async function createStageAction(formData: FormData) {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") throw new Error("Unauthorized");
  
  const roleId = Number(formData.get("roleId"));
  const name = formData.get("name") as string;
  const order = Number(formData.get("order"));
  const isPublished = formData.get("isPublished") === "on";

  await db.stage.create({
    data: { roleId, name, order, isPublished }
  });

  revalidatePath("/admin/stages");
}

export async function updateStageAction(stageId: number, formData: FormData) {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") throw new Error("Unauthorized");

  const name = formData.get("name") as string;
  const order = Number(formData.get("order"));
  const isPublished = formData.get("isPublished") === "on";

  await db.stage.update({
    where: { id: stageId },
    data: { name, order, isPublished }
  });

  revalidatePath("/admin/stages");
  redirect("/admin/stages");
}

export async function deleteStageAction(stageId: number) {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") throw new Error("Unauthorized");

  await db.stage.delete({ where: { id: stageId } });
  revalidatePath("/admin/stages");
}

export async function createConceptAction(formData: FormData) {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") throw new Error("Unauthorized");

  const stageId = Number(formData.get("stageId"));
  const moduleIdStr = formData.get("moduleId") as string;
  const moduleId = moduleIdStr ? Number(moduleIdStr) : null;
  const name = formData.get("name") as string;
  const slug = formData.get("slug") as string;
  const order = Number(formData.get("order"));
  const isPublished = formData.get("isPublished") === "on";
  
  const reqLesson = formData.get("reqLesson") === "on";
  const reqMCQ = formData.get("reqMCQ") === "on";
  const reqPractice = formData.get("reqPractice") === "on";
  const reqAssignment = formData.get("reqAssignment") === "on";
  const shortDescription = formData.get("shortDescription") as string;
  const tags = formData.get("tags") as string;

  await db.concept.create({
    data: {
      stageId,
      moduleId,
      name,
      slug,
      order,
      isPublished,
      reqLesson,
      reqMCQ,
      reqPractice,
      reqAssignment,
      shortDescription,
      tags
    }
  });

  revalidatePath("/admin/concepts");
}

export async function updateConceptAction(conceptId: number, formData: FormData) {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") throw new Error("Unauthorized");

  const stageId = Number(formData.get("stageId"));
  const moduleIdStr = formData.get("moduleId") as string;
  const moduleId = moduleIdStr ? Number(moduleIdStr) : null;
  const name = formData.get("name") as string;
  const slug = formData.get("slug") as string;
  const order = Number(formData.get("order"));
  const isPublished = formData.get("isPublished") === "on";
  
  const reqLesson = formData.get("reqLesson") === "on";
  const reqMCQ = formData.get("reqMCQ") === "on";
  const reqPractice = formData.get("reqPractice") === "on";
  const reqAssignment = formData.get("reqAssignment") === "on";
  const shortDescription = formData.get("shortDescription") as string;
  const tags = formData.get("tags") as string;

  await db.concept.update({
    where: { id: conceptId },
    data: {
      stageId,
      moduleId,
      name,
      slug,
      order,
      isPublished,
      reqLesson,
      reqMCQ,
      reqPractice,
      reqAssignment,
      shortDescription,
      tags
    }
  });

  revalidatePath("/admin/concepts");
  redirect("/admin/concepts");
}

export async function deleteConceptAction(conceptId: number) {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") throw new Error("Unauthorized");

  await db.concept.delete({ where: { id: conceptId } });
  revalidatePath("/admin/concepts");
}

export async function createLessonAction(formData: FormData) {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") throw new Error("Unauthorized");

  await db.lesson.create({
    data: {
      conceptId: Number(formData.get("conceptId")),
      title: String(formData.get("title") ?? ""),
      introduction: String(formData.get("introduction") ?? ""),
      explanation: String(formData.get("explanation") ?? ""),
      keyConcepts: String(formData.get("keyConcepts") ?? ""),
      examples: String(formData.get("examples") ?? ""),
      codeExamples: String(formData.get("codeExamples") ?? ""),
      notes: String(formData.get("notes") ?? ""),
      commonMistakes: String(formData.get("commonMistakes") ?? ""),
      summary: String(formData.get("summary") ?? ""),
      resources: String(formData.get("resources") ?? ""),
      simpleExplanation: String(formData.get("simpleExplanation") ?? ""),
      realWorldAnalogy: String(formData.get("realWorldAnalogy") ?? ""),
      whyItIsUsed: String(formData.get("whyItIsUsed") ?? ""),
      syntax: String(formData.get("syntax") ?? ""),
      output: String(formData.get("output") ?? ""),
      stepByStep: String(formData.get("stepByStep") ?? ""),
      memoryTrick: String(formData.get("memoryTrick") ?? ""),
      interviewPoints: String(formData.get("interviewPoints") ?? ""),
      examPoints: String(formData.get("examPoints") ?? ""),
      quickCheckQuestion: String(formData.get("quickCheckQuestion") ?? ""),
    }
  });

  revalidatePath("/admin/lessons");
}

export async function updateLessonAction(lessonId: number, formData: FormData) {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") throw new Error("Unauthorized");

  const existing = await db.lesson.findUnique({ where: { id: lessonId } });
  if (!existing) throw new Error("Lesson not found");

  const fieldOrExisting = (key: keyof typeof existing) => {
    const val = formData.get(String(key));
    return val === null ? String(existing[key] ?? "") : String(val);
  };

  await db.lesson.update({
    where: { id: lessonId },
    data: {
      title: fieldOrExisting("title"),
      introduction: fieldOrExisting("introduction"),
      explanation: fieldOrExisting("explanation"),
      keyConcepts: fieldOrExisting("keyConcepts"),
      examples: fieldOrExisting("examples"),
      codeExamples: fieldOrExisting("codeExamples"),
      notes: fieldOrExisting("notes"),
      commonMistakes: fieldOrExisting("commonMistakes"),
      summary: fieldOrExisting("summary"),
      resources: fieldOrExisting("resources"),
      simpleExplanation: fieldOrExisting("simpleExplanation"),
      realWorldAnalogy: fieldOrExisting("realWorldAnalogy"),
      whyItIsUsed: fieldOrExisting("whyItIsUsed"),
      syntax: fieldOrExisting("syntax"),
      output: fieldOrExisting("output"),
      stepByStep: fieldOrExisting("stepByStep"),
      memoryTrick: fieldOrExisting("memoryTrick"),
      interviewPoints: fieldOrExisting("interviewPoints"),
      examPoints: fieldOrExisting("examPoints"),
      quickCheckQuestion: fieldOrExisting("quickCheckQuestion"),
    }
  });

  revalidatePath("/admin/lessons");
  revalidatePath(`/admin/lessons/${lessonId}/edit`);
  revalidatePath("/learning", "layout");
  redirect("/admin/lessons");
}

export async function deleteLessonAction(lessonId: number) {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") throw new Error("Unauthorized");

  await db.lesson.delete({ where: { id: lessonId } });
  revalidatePath("/admin/lessons");
}

export async function createMCQAction(formData: FormData) {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") throw new Error("Unauthorized");

  await db.mCQ.create({
    data: {
      conceptId: Number(formData.get("conceptId")),
      question: String(formData.get("question") ?? ""),
      optionA: String(formData.get("optionA") ?? ""),
      optionB: String(formData.get("optionB") ?? ""),
      optionC: String(formData.get("optionC") ?? ""),
      optionD: String(formData.get("optionD") ?? ""),
      correctAnswer: String(formData.get("correctAnswer") ?? "A"),
      explanation: String(formData.get("explanation") ?? ""),
      difficulty: String(formData.get("difficulty") ?? "MEDIUM"),
      tags: String(formData.get("tags") ?? ""),
    }
  });

  revalidatePath("/admin/mcqs");
}

export async function updateMCQAction(mcqId: number, formData: FormData) {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") throw new Error("Unauthorized");

  const existing = await db.mCQ.findUnique({ where: { id: mcqId } });
  if (!existing) throw new Error("MCQ not found");

  await db.mCQ.update({
    where: { id: mcqId },
    data: {
      question: String(formData.get("question") ?? existing.question),
      optionA: String(formData.get("optionA") ?? existing.optionA),
      optionB: String(formData.get("optionB") ?? existing.optionB),
      optionC: String(formData.get("optionC") ?? existing.optionC),
      optionD: String(formData.get("optionD") ?? existing.optionD),
      correctAnswer: String(formData.get("correctAnswer") ?? existing.correctAnswer),
      explanation: String(formData.get("explanation") ?? existing.explanation),
      difficulty: String(formData.get("difficulty") ?? existing.difficulty),
      tags: formData.get("tags") === null ? existing.tags : String(formData.get("tags")),
    }
  });

  revalidatePath("/admin/mcqs");
  revalidatePath(`/admin/mcqs/${mcqId}/edit`);
  redirect("/admin/mcqs");
}

export async function deleteMCQAction(mcqId: number) {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") throw new Error("Unauthorized");

  await db.mCQ.delete({ where: { id: mcqId } });
  revalidatePath("/admin/mcqs");
}

