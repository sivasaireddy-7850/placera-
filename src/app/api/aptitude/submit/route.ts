import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { getStudentAptitudeOverview, toDayKey } from "@/lib/aptitude";

export async function POST(request: NextRequest) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: { topicSlug?: string; answers?: Record<string, string> };
  try {
    body = (await request.json()) as { topicSlug?: string; answers?: Record<string, string> };
  } catch {
    return NextResponse.json({ error: "Invalid request payload" }, { status: 400 });
  }

  if (!body.topicSlug || !body.answers || typeof body.answers !== "object") {
    return NextResponse.json({ error: "Missing topicSlug or answers." }, { status: 400 });
  }

  const overview = await getStudentAptitudeOverview(session.userId);
  const topicMeta = overview.topics.find((t) => t.slug === body.topicSlug);

  if (!topicMeta) {
    return NextResponse.json({ error: "Aptitude topic not found." }, { status: 404 });
  }
  if (!topicMeta.unlocked) {
    return NextResponse.json(
      { error: topicMeta.lockedReason || "This topic is currently locked." },
      { status: 403 }
    );
  }

  const questions = await db.aptitudeQuestion.findMany({
    where: { topicId: topicMeta.id },
    orderBy: { id: "asc" },
  });

  if (questions.length === 0) {
    return NextResponse.json({ error: "No questions available for this topic." }, { status: 400 });
  }

  let correctCount = 0;
  const breakdown = questions.map((q) => {
    const selected = String(body.answers?.[String(q.id)] || "").toUpperCase();
    const isCorrect = selected === q.correctAnswer;
    if (isCorrect) correctCount++;
    return {
      questionId: q.id,
      selected,
      correctAnswer: q.correctAnswer,
      isCorrect,
      explanation: q.explanation,
    };
  });

  const percentage = Math.round((correctCount / questions.length) * 100);
  const passed = percentage >= topicMeta.passingPercentage;

  const existing = await db.aptitudeProgress.findUnique({
    where: { userId_topicId: { userId: session.userId, topicId: topicMeta.id } },
  });

  const bestScore = Math.max(existing?.bestScore ?? 0, percentage);
  const finalPassed = Boolean(existing?.passed || passed);
  const completedAt = existing?.completedAt ?? (passed ? new Date() : null);

  await db.aptitudeProgress.upsert({
    where: { userId_topicId: { userId: session.userId, topicId: topicMeta.id } },
    update: {
      bestScore,
      passed: finalPassed,
      completedAt,
    },
    create: {
      userId: session.userId,
      topicId: topicMeta.id,
      bestScore,
      passed: finalPassed,
      completedAt,
    },
  });

  if (passed) {
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);
    const existingActivity = await db.dailyActivity.findFirst({
      where: {
        userId: session.userId,
        type: "APTITUDE",
        activityDate: { gte: startOfDay },
      },
    });
    if (!existingActivity) {
      await db.dailyActivity.create({
        data: { userId: session.userId, type: "APTITUDE", activityDate: new Date() },
      });
    }
  }

  const nextTopic = overview.topics.find((t) => t.order === topicMeta.order + 1);
  let nextUnlockState: "UNLOCKED" | "TOMORROW_DAILY" | "COMPLETED_ALL" = "COMPLETED_ALL";
  if (nextTopic) {
    if (passed) {
      nextUnlockState = overview.paceMode === "DAILY" ? "TOMORROW_DAILY" : "UNLOCKED";
    }
  }

  return NextResponse.json({
    score: percentage,
    correctCount,
    totalCount: questions.length,
    passingPercentage: topicMeta.passingPercentage,
    passed,
    bestScore,
    paceMode: overview.paceMode,
    nextTopicSlug: nextTopic?.slug ?? null,
    nextTopicTitle: nextTopic?.title ?? null,
    nextUnlockState,
    breakdown,
  });
}
