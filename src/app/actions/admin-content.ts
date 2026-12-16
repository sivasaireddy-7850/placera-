"use server";

import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { revalidatePath } from "next/cache";

async function verifyAdmin() {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") {
    throw new Error("Unauthorized");
  }
}

// ----------------- ASSIGNMENT ----------------- //

export async function createAssignmentAction(formData: FormData) {
  await verifyAdmin();

  const conceptId = formData.get("conceptId") as string;
  const title = formData.get("title") as string;
  const description = formData.get("description") as string;
  const instructions = formData.get("instructions") as string;
  const requirements = formData.get("requirements") as string;
  const expectedResult = formData.get("expectedResult") as string;
  const difficulty = formData.get("difficulty") as string;
  const submissionType = formData.get("submissionType") as string;

  await db.assignment.create({
    data: {
      conceptId: parseInt(conceptId),
      title,
      description,
      instructions,
      requirements,
      expectedResult,
      difficulty,
      submissionType,
    },
  });

  revalidatePath("/admin/assignments");
}

export async function updateAssignmentAction(id: number, formData: FormData) {
  await verifyAdmin();

  const title = formData.get("title") as string;
  const description = formData.get("description") as string;
  const instructions = formData.get("instructions") as string;
  const requirements = formData.get("requirements") as string;
  const expectedResult = formData.get("expectedResult") as string;
  const difficulty = formData.get("difficulty") as string;
  const submissionType = formData.get("submissionType") as string;

  await db.assignment.update({
    where: { id },
    data: {
      title,
      description,
      instructions,
      requirements,
      expectedResult,
      difficulty,
      submissionType,
    },
  });

  revalidatePath("/admin/assignments");
  revalidatePath(`/admin/assignments/${id}/edit`);
}

export async function deleteAssignmentAction(id: number) {
  await verifyAdmin();
  await db.assignment.delete({ where: { id } });
  revalidatePath("/admin/assignments");
}

// ----------------- PRACTICE ----------------- //

export async function createPracticeAction(formData: FormData) {
  await verifyAdmin();

  const conceptId = formData.get("conceptId") as string;
  const title = formData.get("title") as string;
  const description = formData.get("description") as string;
  const difficulty = formData.get("difficulty") as string;
  const topic = formData.get("topic") as string;
  const input = formData.get("input") as string;
  const output = formData.get("output") as string;
  const examples = formData.get("examples") as string;
  const expectedBehavior = formData.get("expectedBehavior") as string;
  const constraints = formData.get("constraints") as string;
  const sourceType = formData.get("sourceType") as string;
  const externalUrl = formData.get("externalUrl") as string;
  const isLeetCode = formData.get("isLeetCode") === "true";
  const timeLimitMs = parseInt(formData.get("timeLimitMs") as string) || 2000;
  const memoryLimitMb = parseInt(formData.get("memoryLimitMb") as string) || 128;

  await db.practice.create({
    data: {
      conceptId: parseInt(conceptId),
      title,
      description,
      difficulty,
      topic,
      input,
      output,
      examples,
      expectedBehavior,
      constraints,
      sourceType,
      externalUrl: externalUrl || null,
      isLeetCode,
      timeLimitMs,
      memoryLimitMb,
    },
  });

  revalidatePath("/admin/practice");
}

export async function updatePracticeAction(id: number, formData: FormData) {
  await verifyAdmin();

  const title = formData.get("title") as string;
  const description = formData.get("description") as string;
  const difficulty = formData.get("difficulty") as string;
  const topic = formData.get("topic") as string;
  const input = formData.get("input") as string;
  const output = formData.get("output") as string;
  const examples = formData.get("examples") as string;
  const expectedBehavior = formData.get("expectedBehavior") as string;
  const constraints = formData.get("constraints") as string;
  const sourceType = formData.get("sourceType") as string;
  const externalUrl = formData.get("externalUrl") as string;
  const isLeetCode = formData.get("isLeetCode") === "true";
  const timeLimitMs = parseInt(formData.get("timeLimitMs") as string) || 2000;
  const memoryLimitMb = parseInt(formData.get("memoryLimitMb") as string) || 128;

  await db.practice.update({
    where: { id },
    data: {
      title,
      description,
      difficulty,
      topic,
      input,
      output,
      examples,
      expectedBehavior,
      constraints,
      sourceType,
      externalUrl: externalUrl || null,
      isLeetCode,
      timeLimitMs,
      memoryLimitMb,
    },
  });

  revalidatePath("/admin/practice");
  revalidatePath(`/admin/practice/${id}/edit`);
}

export async function deletePracticeAction(id: number) {
  await verifyAdmin();
  await db.practice.delete({ where: { id } });
  revalidatePath("/admin/practice");
}

// ----------------- TEST CASE ----------------- //

export async function createTestCaseAction(formData: FormData) {
  await verifyAdmin();

  const practiceId = formData.get("practiceId") as string;
  const input = formData.get("input") as string;
  const expectedOutput = formData.get("expectedOutput") as string;
  const isHidden = formData.get("isHidden") === "true";
  const order = parseInt(formData.get("order") as string) || 0;

  await db.testCase.create({
    data: {
      practiceId: parseInt(practiceId),
      input,
      expectedOutput,
      isHidden,
      order,
    },
  });

  revalidatePath(`/admin/practice/${practiceId}/edit`);
}

export async function updateTestCaseAction(id: number, formData: FormData) {
  await verifyAdmin();

  const practiceId = formData.get("practiceId") as string;
  const input = formData.get("input") as string;
  const expectedOutput = formData.get("expectedOutput") as string;
  const isHidden = formData.get("isHidden") === "true";
  const order = parseInt(formData.get("order") as string) || 0;

  await db.testCase.update({
    where: { id },
    data: {
      input,
      expectedOutput,
      isHidden,
      order,
    },
  });

  revalidatePath(`/admin/practice/${practiceId}/edit`);
}

export async function deleteTestCaseAction(id: number) {
  await verifyAdmin();
  const testCase = await db.testCase.findUnique({ where: { id } });
  if (testCase) {
    await db.testCase.delete({ where: { id } });
    revalidatePath(`/admin/practice/${testCase.practiceId}/edit`);
  }
}

// ----------------- PROJECT ----------------- //

export async function createProjectAction(formData: FormData) {
  await verifyAdmin();

  const roleId = formData.get("roleId") as string;
  const title = formData.get("title") as string;
  const problemStatement = formData.get("problemStatement") as string;
  const objectives = formData.get("objectives") as string;
  const requirements = formData.get("requirements") as string;
  const technologies = formData.get("technologies") as string;
  const tasks = formData.get("tasks") as string;
  const expectedOutput = formData.get("expectedOutput") as string;
  const submissionRequirements = formData.get("submissionRequirements") as string;
  const starterResources = formData.get("starterResources") as string;

  await db.project.create({
    data: {
      roleId: parseInt(roleId),
      title,
      problemStatement,
      objectives,
      requirements,
      technologies,
      tasks,
      expectedOutput,
      submissionRequirements,
      starterResources,
    },
  });

  revalidatePath("/admin/projects");
}

export async function updateProjectAction(id: number, formData: FormData) {
  await verifyAdmin();

  const title = formData.get("title") as string;
  const problemStatement = formData.get("problemStatement") as string;
  const objectives = formData.get("objectives") as string;
  const requirements = formData.get("requirements") as string;
  const technologies = formData.get("technologies") as string;
  const tasks = formData.get("tasks") as string;
  const expectedOutput = formData.get("expectedOutput") as string;
  const submissionRequirements = formData.get("submissionRequirements") as string;
  const starterResources = formData.get("starterResources") as string;

  await db.project.update({
    where: { id },
    data: {
      title,
      problemStatement,
      objectives,
      requirements,
      technologies,
      tasks,
      expectedOutput,
      submissionRequirements,
      starterResources,
    },
  });

  revalidatePath("/admin/projects");
  revalidatePath(`/admin/projects/${id}/edit`);
}

export async function deleteProjectAction(id: number) {
  await verifyAdmin();
  await db.project.delete({ where: { id } });
  revalidatePath("/admin/projects");
}

// ----------------- ASSESSMENT ----------------- //

export async function createAssessmentAction(formData: FormData) {
  await verifyAdmin();

  const roleId = formData.get("roleId") as string;
  const title = formData.get("title") as string;
  const description = formData.get("description") as string;
  const passingPercentage = parseInt(formData.get("passingPercentage") as string) || 70;

  await db.assessment.create({
    data: {
      roleId: parseInt(roleId),
      title,
      description,
      passingPercentage,
    },
  });

  revalidatePath("/admin/assessments");
}

export async function updateAssessmentAction(id: number, formData: FormData) {
  await verifyAdmin();

  const title = formData.get("title") as string;
  const description = formData.get("description") as string;
  const passingPercentage = parseInt(formData.get("passingPercentage") as string) || 70;

  await db.assessment.update({
    where: { id },
    data: {
      title,
      description,
      passingPercentage,
    },
  });

  revalidatePath("/admin/assessments");
  revalidatePath(`/admin/assessments/${id}/edit`);
}

export async function deleteAssessmentAction(id: number) {
  await verifyAdmin();
  await db.assessment.delete({ where: { id } });
  revalidatePath("/admin/assessments");
}

// ----------------- ASSESSMENT QUESTION ----------------- //

export async function createAssessmentQuestionAction(formData: FormData) {
  await verifyAdmin();

  const assessmentId = formData.get("assessmentId") as string;
  const question = formData.get("question") as string;
  const optionA = formData.get("optionA") as string;
  const optionB = formData.get("optionB") as string;
  const optionC = formData.get("optionC") as string;
  const optionD = formData.get("optionD") as string;
  const correctAnswer = formData.get("correctAnswer") as string;
  const explanation = formData.get("explanation") as string;

  await db.assessmentQuestion.create({
    data: {
      assessmentId: parseInt(assessmentId),
      question,
      optionA,
      optionB,
      optionC,
      optionD,
      correctAnswer,
      explanation,
    },
  });

  revalidatePath(`/admin/assessments/${assessmentId}/edit`);
}

export async function updateAssessmentQuestionAction(id: number, formData: FormData) {
  await verifyAdmin();

  const assessmentId = formData.get("assessmentId") as string;
  const question = formData.get("question") as string;
  const optionA = formData.get("optionA") as string;
  const optionB = formData.get("optionB") as string;
  const optionC = formData.get("optionC") as string;
  const optionD = formData.get("optionD") as string;
  const correctAnswer = formData.get("correctAnswer") as string;
  const explanation = formData.get("explanation") as string;

  await db.assessmentQuestion.update({
    where: { id },
    data: {
      question,
      optionA,
      optionB,
      optionC,
      optionD,
      correctAnswer,
      explanation,
    },
  });

  revalidatePath(`/admin/assessments/${assessmentId}/edit`);
}

export async function deleteAssessmentQuestionAction(id: number) {
  await verifyAdmin();
  const aq = await db.assessmentQuestion.findUnique({ where: { id } });
  if (aq) {
    await db.assessmentQuestion.delete({ where: { id } });
    revalidatePath(`/admin/assessments/${aq.assessmentId}/edit`);
  }
}
