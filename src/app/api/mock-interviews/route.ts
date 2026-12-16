import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { generateRoleMockQuestions } from "@/lib/mock-interviews";

export async function GET(request: NextRequest) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const roleSlug = request.nextUrl.searchParams.get("roleSlug");
  const roundType = request.nextUrl.searchParams.get("roundType");
  const companyStyleRaw = request.nextUrl.searchParams.get("companyStyle");

  if (roleSlug) {
    const rt =
      roundType === "HR_BEHAVIORAL" || roundType === "TECHNICAL"
        ? roundType
        : "FULL_MOCK";
    const style =
      companyStyleRaw === "FAANG" || companyStyleRaw === "MNC_CAMPUS"
        ? companyStyleRaw
        : "PRODUCT";
    const generated = await generateRoleMockQuestions(roleSlug, rt, style);
    return NextResponse.json(generated);
  }

  const sessions = await db.mockInterviewSession.findMany({
    where: { userId: session.userId },
    orderBy: { createdAt: "desc" },
    take: 15,
  });

  return NextResponse.json({ sessions });
}

export async function POST(request: NextRequest) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: {
    roleSlug?: string;
    roleName?: string;
    roundType?: string;
    items?: { question: string; notes: string; selfScore: number; topicTag: string }[];
    durationSec?: number;
  };

  try {
    body = (await request.json()) as typeof body;
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  const items = Array.isArray(body.items) ? body.items : [];
  if (!body.roleSlug || !body.roleName || items.length === 0) {
    return NextResponse.json({ error: "Incomplete interview session data." }, { status: 400 });
  }

  const avgFive =
    items.reduce((acc, item) => acc + Math.min(5, Math.max(1, Number(item.selfScore) || 3)), 0) /
    items.length;
  const overallScore = Math.round((avgFive / 5) * 100);

  const saved = await db.mockInterviewSession.create({
    data: {
      userId: session.userId,
      roleSlug: body.roleSlug,
      roleName: body.roleName,
      roundType: body.roundType || "FULL_MOCK",
      questionsJson: JSON.stringify(items),
      overallScore,
      durationSec: Math.max(0, Math.round(Number(body.durationSec) || 0)),
    },
  });

  const startOfDay = new Date();
  startOfDay.setHours(0, 0, 0, 0);
  const existingActivity = await db.dailyActivity.findFirst({
    where: {
      userId: session.userId,
      type: "MOCK_INTERVIEW",
      activityDate: { gte: startOfDay },
    },
  });
  if (!existingActivity) {
    await db.dailyActivity.create({
      data: { userId: session.userId, type: "MOCK_INTERVIEW", activityDate: new Date() },
    });
  }

  return NextResponse.json({ ok: true, session: saved });
}
