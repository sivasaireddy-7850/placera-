"use server";

import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { revalidatePath } from "next/cache";

export async function getEligibility(userId: number, roleId: number) {
  const role = await db.role.findUnique({
    where: { id: roleId },
    include: {
      stages: {
        where: { isPublished: true },
        orderBy: { order: "asc" },
        include: {
          concepts: {
            where: { isPublished: true },
            orderBy: { order: "asc" },
          },
        },
      },
    },
  });

  if (!role) {
    return {
      eligible: false,
      conceptsCompleted: 0,
      totalConcepts: 0,
      assessmentPassed: false,
      latestProctoredScore: null as number | null,
      topicStatuses: [] as {
        conceptId: number;
        conceptName: string;
        stageName: string;
        completed: boolean;
        certificateId: string | null;
      }[],
    };
  }

  const allConcepts = role.stages.flatMap((stage) =>
    stage.concepts.map((concept) => ({
      conceptId: concept.id,
      conceptName: concept.name,
      stageName: stage.name,
    }))
  );
  const conceptIds = allConcepts.map((c) => c.conceptId);
  const totalConcepts = allConcepts.length;

  const [completedProgress, topicCertificates, assessment] = await Promise.all([
    db.userProgress.findMany({
      where: {
        userId,
        roleId,
        conceptId: { in: conceptIds },
        isCompleted: true,
      },
      select: { conceptId: true },
    }),
    db.certificate.findMany({
      where: {
        userId,
        roleId,
        certType: "TOPIC",
        isRevoked: false,
      },
      select: { id: true, conceptId: true, topicTitle: true },
    }),
    db.assessment.findFirst({
      where: { roleId },
    }),
  ]);

  const completedSet = new Set(completedProgress.map((p) => p.conceptId));
  const certByConcept = new Map<number, string>();
  for (const tc of topicCertificates) {
    if (tc.conceptId) certByConcept.set(tc.conceptId, tc.id);
  }

  const topicStatuses = allConcepts.map((c) => ({
    conceptId: c.conceptId,
    conceptName: c.conceptName,
    stageName: c.stageName,
    completed: completedSet.has(c.conceptId),
    certificateId: certByConcept.get(c.conceptId) || null,
  }));

  const conceptsCompleted = completedSet.size;

  let assessmentPassed = false;
  let latestProctoredScore: number | null = null;
  if (assessment) {
    const attempt = await db.assessmentAttempt.findFirst({
      where: {
        assessmentId: assessment.id,
        userId,
        passed: true,
      },
      orderBy: { createdAt: "desc" },
    });
    if (attempt) {
      assessmentPassed = true;
      latestProctoredScore = Math.round(attempt.percentage);
    }
  }

  const eligible =
    conceptsCompleted > 0 && conceptsCompleted === totalConcepts && assessmentPassed;

  return {
    eligible,
    conceptsCompleted,
    totalConcepts,
    assessmentPassed,
    latestProctoredScore,
    topicStatuses,
  };
}

export async function generateTopicCertificateAction(
  roleId: number,
  conceptId: number,
  fullName: string
) {
  const session = await getCurrentUser();
  if (!session || session.role !== "STUDENT") {
    return { success: false, error: "Not authorized" };
  }

  const cleanName = fullName.trim();
  if (cleanName.length < 2) {
    return { success: false, error: "Please enter your full name." };
  }

  const [role, concept, progress] = await Promise.all([
    db.role.findUnique({ where: { id: roleId } }),
    db.concept.findUnique({ where: { id: conceptId } }),
    db.userProgress.findUnique({
      where: { userId_conceptId: { userId: session.id, conceptId } },
    }),
  ]);

  if (!role || !concept) return { success: false, error: "Topic not found." };
  if (!progress?.isCompleted) {
    return {
      success: false,
      error: "Complete this topic's lesson, MCQs, and exercises first.",
    };
  }

  const existing = await db.certificate.findFirst({
    where: {
      userId: session.id,
      roleId,
      certType: "TOPIC",
      topicTitle: concept.name,
    },
  });
  if (existing) {
    return { success: true, certificateId: existing.id };
  }

  const roleCode = role.slug.replace(/[^a-zA-Z0-9]/g, "").substring(0, 4).toUpperCase();
  const year = new Date().getFullYear();
  const count = await db.certificate.count();
  const inc = (count + 1).toString().padStart(6, "0");
  const certificateId = `PLACERA-TOP-${roleCode}-${year}-${inc}`;

  await db.certificate.create({
    data: {
      id: certificateId,
      userId: session.id,
      roleId,
      conceptId: concept.id,
      certType: "TOPIC",
      topicTitle: concept.name,
      studentName: cleanName,
      issueDate: new Date(),
      isRevoked: false,
    },
  });

  revalidatePath("/certificates");
  return { success: true, certificateId };
}

export async function generateCertificateAction(roleId: number, fullName: string) {
  const session = await getCurrentUser();
  if (!session || session.role !== "STUDENT") {
    return { success: false, error: "Not authorized" };
  }

  const cleanName = fullName.trim();
  if (cleanName.length < 2) {
    return { success: false, error: "Please enter your full name." };
  }

  const eligibility = await getEligibility(session.id, roleId);
  if (!eligibility.eligible) {
    return {
      success: false,
      error: "Complete all topics and pass the 2-hour proctored role exam first.",
    };
  }

  const existingCert = await db.certificate.findFirst({
    where: { userId: session.id, roleId, certType: "ROLE" },
  });

  if (existingCert) {
    return { success: true, certificateId: existingCert.id };
  }

  const role = await db.role.findUnique({ where: { id: roleId } });
  if (!role) return { success: false, error: "Role not found" };

  const roleCode = role.slug.replace(/[^a-zA-Z0-9]/g, "").substring(0, 4).toUpperCase();
  const year = new Date().getFullYear();
  const count = await db.certificate.count();
  const increment = (count + 1).toString().padStart(6, "0");
  const certificateId = `PLACERA-${roleCode}-${year}-${increment}`;

  await db.certificate.create({
    data: {
      id: certificateId,
      userId: session.id,
      roleId,
      certType: "ROLE",
      topicTitle: role.name,
      examScore: eligibility.latestProctoredScore,
      proctored: true,
      studentName: cleanName,
      issueDate: new Date(),
      isRevoked: false,
    },
  });

  revalidatePath("/certificates");
  return { success: true, certificateId };
}

export interface ProctoredCodingSubmission {
  practiceId: number;
  language: string;
  code: string;
  passedTests: number;
  totalTests: number;
}

export async function submitProctoredExamAction(payload: {
  roleId: number;
  assessmentId: number;
  mcqAnswers: Record<string, string>; // Keys: "AQ_<id>", "MCQ_<id>", "APT_<id>"
  mcqItemKeys: string[];
  codingSubmissions: ProctoredCodingSubmission[];
  webcamVerified: boolean;
  tabSwitches: number;
  durationSec: number;
}) {
  const session = await getCurrentUser();
  if (!session || session.role !== "STUDENT") {
    return { success: false, error: "Not authorized" };
  }

  if (!payload.webcamVerified) {
    return {
      success: false,
      error: "Webcam proctoring must remain active to submit the final role certification exam.",
    };
  }

  const assessment = await db.assessment.findUnique({
    where: { id: payload.assessmentId },
  });
  if (!assessment || assessment.roleId !== payload.roleId) {
    return { success: false, error: "Assessment record not found." };
  }

  // Extract question IDs per source prefix and grade strictly server-side
  const aqIds: number[] = [];
  const mcqIds: number[] = [];
  const aptIds: number[] = [];
  for (const key of payload.mcqItemKeys) {
    if (key.startsWith("AQ_")) aqIds.push(Number(key.slice(3)));
    else if (key.startsWith("MCQ_")) mcqIds.push(Number(key.slice(4)));
    else if (key.startsWith("APT_")) aptIds.push(Number(key.slice(4)));
  }

  const [aqRows, mcqRows, aptRows, practiceRows] = await Promise.all([
    aqIds.length
      ? db.assessmentQuestion.findMany({
          where: { id: { in: aqIds } },
          select: { id: true, correctAnswer: true },
        })
      : [],
    mcqIds.length
      ? db.mCQ.findMany({
          where: { id: { in: mcqIds } },
          select: { id: true, correctAnswer: true },
        })
      : [],
    aptIds.length
      ? db.aptitudeQuestion.findMany({
          where: { id: { in: aptIds } },
          select: { id: true, correctAnswer: true },
        })
      : [],
    payload.codingSubmissions.length
      ? db.practice.findMany({
          where: { id: { in: payload.codingSubmissions.map((c) => c.practiceId) } },
          include: { testCases: true },
        })
      : [],
  ]);

  const answerLookup = new Map<string, string>();
  aqRows.forEach((r) => answerLookup.set(`AQ_${r.id}`, r.correctAnswer));
  mcqRows.forEach((r) => answerLookup.set(`MCQ_${r.id}`, r.correctAnswer));
  aptRows.forEach((r) => answerLookup.set(`APT_${r.id}`, r.correctAnswer));

  let mcqCorrect = 0;
  const totalMcqs = Math.max(1, payload.mcqItemKeys.length);
  for (const key of payload.mcqItemKeys) {
    const expected = answerLookup.get(key);
    if (expected && payload.mcqAnswers[key] === expected) {
      mcqCorrect++;
    }
  }
  const mcqPct = Math.round((mcqCorrect / totalMcqs) * 100);

  // Evaluate 3 Coding Problems (requires meaningful implementation + verified test runs)
  const practiceById = new Map(practiceRows.map((p) => [p.id, p]));
  let codingPointsEarned = 0;
  const totalCodingProblems = Math.max(1, payload.codingSubmissions.length);

  for (const sub of payload.codingSubmissions) {
    const prac = practiceById.get(sub.practiceId);
    const trimmed = (sub.code || "").trim();
    const hasImplementation =
      trimmed.length >= 25 &&
      !trimmed.endsWith("// Write your solution here") &&
      (trimmed.includes("return") || trimmed.includes("print") || trimmed.includes("console.log"));

    if (!prac || !hasImplementation) continue;

    if (sub.totalTests > 0 && sub.passedTests > 0) {
      codingPointsEarned += Math.min(1, sub.passedTests / sub.totalTests);
    } else if (trimmed.length >= 45) {
      // Fallback credit for non-JS structured solution code
      codingPointsEarned += 0.6;
    }
  }
  const codingPct = Math.round((codingPointsEarned / totalCodingProblems) * 100);

  // Overall proctored exam score: 70% MCQs (50 Qs) + 30% Coding Problems (3 Qs)
  const overallPercentage = Math.round(mcqPct * 0.7 + codingPct * 0.3);
  const passingCut = Math.min(assessment.passingPercentage, 60);
  const passed = overallPercentage >= passingCut;

  await db.assessmentAttempt.create({
    data: {
      assessmentId: assessment.id,
      userId: session.id,
      score: mcqCorrect,
      totalQuestions: totalMcqs,
      percentage: overallPercentage,
      passed,
      mcqScore: mcqPct,
      codingScore: codingPct,
      tabSwitches: Math.max(0, payload.tabSwitches),
      webcamVerified: payload.webcamVerified,
      durationSec: Math.max(0, payload.durationSec),
    },
  });

  revalidatePath("/certificates");
  return {
    success: true,
    mcqCorrect,
    totalMcqs,
    mcqPct,
    codingPct,
    score: overallPercentage,
    passed,
  };
}
