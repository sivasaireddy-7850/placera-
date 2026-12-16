import { db } from "@/lib/db";

export type PaceMode = "MASTERY" | "DAILY";

export function toDayKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export interface AptitudeTopicWithStatus {
  id: number;
  order: number;
  slug: string;
  title: string;
  category: string;
  mncTags: string;
  summary: string;
  passingPercentage: number;
  questionCount: number;
  unlocked: boolean;
  lockedReason: string | null;
  passed: boolean;
  bestScore: number;
  completedAt: Date | null;
}

export async function getStudentAptitudeOverview(userId: number) {
  const [user, topics, progresses] = await Promise.all([
    db.user.findUnique({
      where: { id: userId },
      select: { aptitudePaceMode: true },
    }),
    db.aptitudeTopic.findMany({
      orderBy: { order: "asc" },
      include: {
        _count: { select: { questions: true } },
      },
    }),
    db.aptitudeProgress.findMany({
      where: { userId },
    }),
  ]);

  const paceMode: PaceMode =
    user?.aptitudePaceMode === "DAILY" ? "DAILY" : "MASTERY";

  const progressMap = new Map(progresses.map((p) => [p.topicId, p]));
  const todayKey = toDayKey(new Date());

  const items: AptitudeTopicWithStatus[] = [];

  for (let i = 0; i < topics.length; i++) {
    const t = topics[i];
    const prog = progressMap.get(t.id);
    const prevTopic = i > 0 ? topics[i - 1] : null;
    const prevProg = prevTopic ? progressMap.get(prevTopic.id) : null;

    let unlocked = false;
    let lockedReason: string | null = null;

    if (t.order === 1) {
      unlocked = true;
    } else if (prog?.passed || (prog && paceMode === "MASTERY")) {
      unlocked = true;
    } else if (prevProg?.passed) {
      if (paceMode === "MASTERY") {
        unlocked = true;
      } else {
        const completedSameDay =
          prevProg.completedAt && toDayKey(prevProg.completedAt) === todayKey;
        if (completedSameDay && !prog?.passed) {
          unlocked = false;
          lockedReason =
            "Daily Pace active: you already mastered today's topic. This unlocks tomorrow (or switch to Mastery Unlock mode to continue immediately).";
        } else {
          unlocked = true;
        }
      }
    } else {
      unlocked = false;
      lockedReason = `Pass Topic ${t.order - 1} (${prevTopic?.title || "previous topic"}) with ${prevTopic?.passingPercentage ?? 60}%+ to unlock.`;
    }

    items.push({
      id: t.id,
      order: t.order,
      slug: t.slug,
      title: t.title,
      category: t.category,
      mncTags: t.mncTags,
      summary: t.summary,
      passingPercentage: t.passingPercentage,
      questionCount: t._count.questions,
      unlocked,
      lockedReason,
      passed: Boolean(prog?.passed),
      bestScore: prog?.bestScore ?? 0,
      completedAt: prog?.completedAt ?? null,
    });
  }

  return {
    paceMode,
    topics: items,
    completedCount: items.filter((t) => t.passed).length,
    totalCount: items.length,
  };
}
