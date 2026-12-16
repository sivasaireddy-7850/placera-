import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getSession } from "@/lib/auth";

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const notes = await db.studyNote.findMany({
    where: { userId: session.userId },
    orderBy: [{ isPinned: "desc" }, { updatedAt: "desc" }],
  });
  return NextResponse.json({ notes });
}

export async function POST(request: NextRequest) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = (await request.json()) as {
    title?: string;
    category?: string;
    topicTag?: string;
    language?: string;
    content?: string;
    isPinned?: boolean;
    isStarred?: boolean;
    colorLabel?: string;
  };

  const title = (body.title || "").trim() || "Untitled Note";
  const content = (body.content || "").trim();
  if (!content) {
    return NextResponse.json({ error: "Note content is required." }, { status: 400 });
  }

  const category =
    body.category === "SNIPPET" || body.category === "BOOKMARK" ? body.category : "NOTE";

  const note = await db.studyNote.create({
    data: {
      userId: session.userId,
      title: title.slice(0, 140),
      category,
      topicTag: (body.topicTag || "").trim().slice(0, 60),
      language: (body.language || "text").trim().slice(0, 30),
      content,
      isPinned: Boolean(body.isPinned),
      isStarred: Boolean(body.isStarred),
      colorLabel: (body.colorLabel || "sky").trim().slice(0, 20),
    },
  });

  return NextResponse.json({ ok: true, note });
}

export async function PATCH(request: NextRequest) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = (await request.json()) as {
    id?: number;
    title?: string;
    category?: string;
    topicTag?: string;
    language?: string;
    content?: string;
    isPinned?: boolean;
    isStarred?: boolean;
    colorLabel?: string;
  };

  const id = Number(body.id);
  if (!id) {
    return NextResponse.json({ error: "Missing note id" }, { status: 400 });
  }

  const existing = await db.studyNote.findFirst({
    where: { id, userId: session.userId },
  });
  if (!existing) {
    return NextResponse.json({ error: "Note not found" }, { status: 404 });
  }

  const category =
    body.category === "SNIPPET" || body.category === "BOOKMARK" || body.category === "NOTE"
      ? body.category
      : existing.category;

  const updated = await db.studyNote.update({
    where: { id },
    data: {
      ...(typeof body.title === "string" ? { title: body.title.trim().slice(0, 140) || "Untitled Note" } : {}),
      ...(body.category ? { category } : {}),
      ...(typeof body.topicTag === "string" ? { topicTag: body.topicTag.trim().slice(0, 60) } : {}),
      ...(typeof body.language === "string" ? { language: body.language.trim().slice(0, 30) } : {}),
      ...(typeof body.content === "string" ? { content: body.content } : {}),
      ...(typeof body.isPinned === "boolean" ? { isPinned: body.isPinned } : {}),
      ...(typeof body.isStarred === "boolean" ? { isStarred: body.isStarred } : {}),
      ...(typeof body.colorLabel === "string" ? { colorLabel: body.colorLabel.trim().slice(0, 20) } : {}),
    },
  });

  return NextResponse.json({ ok: true, note: updated });
}

export async function DELETE(request: NextRequest) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const id = Number(request.nextUrl.searchParams.get("id"));
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });

  await db.studyNote.deleteMany({
    where: { id, userId: session.userId },
  });
  return NextResponse.json({ ok: true });
}
