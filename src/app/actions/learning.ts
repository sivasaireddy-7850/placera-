"use server"

import { db } from "@/lib/db"
import { getSession } from "@/lib/auth"
import { queuePracticeExecution } from "@/lib/runner";

export async function updateStreak(userId: number) {
  const user = await db.user.findUnique({ where: { id: userId } });
  if (!user) return;

  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  const todayActivity = await db.dailyActivity.findFirst({
    where: {
      userId,
      createdAt: {
        gte: today,
      }
    }
  });

  if (!todayActivity) {
    const lastDate = user.lastActivityDate ? new Date(user.lastActivityDate) : null;
    let newStreak = user.currentStreak || 0;
    let bestStreak = user.bestStreak || 0;

    if (lastDate) {
      const last = new Date(lastDate.getFullYear(), lastDate.getMonth(), lastDate.getDate());
      const diffTime = Math.abs(today.getTime() - last.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 

      if (diffDays === 1) {
        newStreak += 1;
      } else if (diffDays > 1) {
        newStreak = 1;
      }
    } else {
      newStreak = 1;
    }

    if (newStreak > bestStreak) {
      bestStreak = newStreak;
    }

    await db.user.update({
      where: { id: userId },
      data: {
        currentStreak: newStreak,
        bestStreak,
        lastActivityDate: today,
      }
    });
  }
}

export async function completeLesson(conceptId: number) {
  const session = await getSession();
  if (!session) return { success: false, error: "Not logged in" };

  await db.dailyActivity.create({
    data: {
      userId: session.userId,
      type: "LESSON",
      conceptId,
      activityDate: new Date()
    }
  });

  await updateStreak(session.userId);
  return { success: true };
}

export async function submitMCQAttempt(conceptId: number, answers: Record<string, string>) {
  const session = await getSession();
  if (!session) return { success: false, error: "Not logged in" };

  const mcqs = await db.mCQ.findMany({ where: { conceptId } });
  let score = 0;
  const total = mcqs.length;
  const results = [];

  for (const mcq of mcqs) {
    const userAnswer = answers[String(mcq.id)];
    const isCorrect = userAnswer === mcq.correctAnswer;
    if (isCorrect) score++;
    results.push({
      questionId: mcq.id,
      correct: isCorrect,
      userAnswer,
      correctAnswer: mcq.correctAnswer,
      explanation: mcq.explanation
    });
  }

  const percentage = total > 0 ? (score / total) * 100 : 0;
  const passed = percentage >= 70;

  await db.mCQAttempt.create({
    data: {
      userId: session.userId,
      conceptId,
      score,
      totalQuestions: total,
      percentage,
      passed
    }
  });

  if (passed) {
    await db.dailyActivity.create({
      data: {
        userId: session.userId,
        type: "MCQ",
        conceptId,
        activityDate: new Date()
      }
    });
    await updateStreak(session.userId);
  }

  return { success: true, score, total, percentage, passed, results };
}

export async function submitPractice(practiceId: number, code: string, languageVersionId?: number) {
  const session = await getSession();
  if (!session) return { success: false, error: "Not logged in" };

  const practice = await db.practice.findUnique({
    where: { id: practiceId },
    include: { supportedLanguages: true, testCases: true },
  });
  if (!practice) return { success: false, error: "Practice problem not found" };
  if (!code.trim()) return { success: false, error: "Code is required" };
  if (practice.sourceType === "EXTERNAL_RESOURCE") return { success: false, error: "External resources cannot be submitted on PLACERA." };
  const chosenLanguageId = languageVersionId ?? practice.supportedLanguages[0]?.languageVersionId;
  if (!chosenLanguageId) return { success: false, error: "This problem has no configured language." };

  const submission = await db.practiceSubmission.create({
    data: {
      userId: session.userId,
      practiceId,
      code,
      languageVersionId: chosenLanguageId,
      status: "QUEUED",
    }
  });

  if (practice.conceptId) {
    await db.dailyActivity.create({
      data: {
        userId: session.userId,
        type: "PRACTICE",
        conceptId: practice.conceptId,
        activityDate: new Date()
      }
    });
  }
  
  const queued = await queuePracticeExecution(submission.id);
  if (!queued.queued) {
    return { success: false, submissionId: submission.id, error: queued.error };
  }
  await updateStreak(session.userId);
  return { success: true, submissionId: submission.id, jobId: queued.jobId };
}

export async function submitAssignment(assignmentId: number, submissionText: string) {
  const session = await getSession();
  if (!session) return { success: false, error: "Not logged in" };

  const existing = await db.assignmentSubmission.findFirst({
    where: { userId: session.userId, assignmentId }
  });

  if (existing) {
    await db.assignmentSubmission.update({
      where: { id: existing.id },
      data: { submissionText, status: "APPROVED" }
    });
  } else {
    await db.assignmentSubmission.create({
      data: {
        userId: session.userId,
        assignmentId,
        submissionText,
        status: "APPROVED"
      }
    });
  }

  const assignment = await db.assignment.findUnique({ where: { id: assignmentId } });

  if (assignment?.conceptId) {
    await db.dailyActivity.create({
      data: {
        userId: session.userId,
        type: "ASSIGNMENT",
        conceptId: assignment.conceptId,
        activityDate: new Date()
      }
    });
  }

  await updateStreak(session.userId);
  return { success: true };
}

export async function checkAndCompleteConceptAction(conceptId: number, roleId: number) {
  const session = await getSession();
  if (!session) return { success: false, error: "Not logged in" };
  const userId = session.userId;

  const concept = await db.concept.findUnique({
    where: { id: conceptId },
    include: { practice: true, assignments: true }
  });

  if (!concept) return { success: false, error: "Concept not found" };

  const missing = [];

  if (concept.reqLesson) {
    const lessonActivity = await db.dailyActivity.findFirst({
      where: { userId, conceptId, type: "LESSON" }
    });
    if (!lessonActivity) missing.push('lesson');
  }

  if (concept.reqMCQ) {
    const passedMCQ = await db.mCQAttempt.findFirst({
      where: { userId, conceptId, passed: true },
      orderBy: { createdAt: 'desc' }
    });
    if (!passedMCQ) missing.push('mcq');
  }

  if (concept.reqPractice) {
    if (concept.practice && concept.practice.length > 0) {
      for (const practice of concept.practice) {
        const psub = await db.practiceSubmission.findFirst({
          where: { userId, practiceId: practice.id, passed: true }
        });
        if (!psub) {
          missing.push('practice');
          break;
        }
      }
    }
  }

  if (concept.reqAssignment) {
    for (const assignment of concept.assignments) {
      const asub = await db.assignmentSubmission.findFirst({
        where: { userId, assignmentId: assignment.id, status: "APPROVED" }
      });
      if (!asub) {
        missing.push('assignment');
        break;
      }
    }
  }

  if (missing.length > 0) {
    return { completed: false, missing };
  }

  // Create or update progress
  const existingProgress = await db.userProgress.findFirst({
    where: { userId, conceptId }
  });

  if (existingProgress) {
    await db.userProgress.update({
      where: { id: existingProgress.id },
      data: { isCompleted: true, completedAt: new Date() }
    });
  } else {
    await db.userProgress.create({
      data: { userId, conceptId, roleId, isCompleted: true, isUnlocked: true, completedAt: new Date() }
    });
  }

  // find next concept
  const role = await db.role.findUnique({
    where: { id: roleId },
    include: {
      stages: {
        orderBy: { order: 'asc' },
        include: {
          concepts: { orderBy: { order: 'asc' } }
        }
      }
    }
  });

  let allConcepts: any[] = [];
  role?.stages.forEach(stage => {
    allConcepts = allConcepts.concat(stage.concepts);
  });

  const currentIndex = allConcepts.findIndex(c => c.id === conceptId);
  let nextConceptSlug = null;
  if (currentIndex >= 0 && currentIndex < allConcepts.length - 1) {
    const nextConcept = allConcepts[currentIndex + 1];
    nextConceptSlug = nextConcept.slug;
    
    const nextProgress = await db.userProgress.findFirst({
      where: { userId, conceptId: nextConcept.id }
    });

    if (nextProgress) {
      await db.userProgress.update({
        where: { id: nextProgress.id },
        data: { isUnlocked: true }
      });
    } else {
      await db.userProgress.create({
        data: { userId, conceptId: nextConcept.id, roleId, isUnlocked: true, isCompleted: false }
      });
    }
  }

  return { completed: true, nextConceptSlug };
}
