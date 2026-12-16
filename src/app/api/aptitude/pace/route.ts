import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getSession } from "@/lib/auth";

export async function POST(request: NextRequest) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: { paceMode?: string };
  try {
    body = (await request.json()) as { paceMode?: string };
  } catch {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }

  const paceMode = body.paceMode === "DAILY" ? "DAILY" : "MASTERY";

  await db.user.update({
    where: { id: session.userId },
    data: { aptitudePaceMode: paceMode },
  });

  return NextResponse.json({ ok: true, paceMode });
}
