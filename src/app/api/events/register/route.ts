import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getSession } from "@/lib/auth";

export async function POST(request: NextRequest) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json(
      { error: "Please sign in as a student to register or submit." },
      { status: 401 }
    );
  }

  let body: {
    eventId?: number;
    teamOrProjectName?: string;
    submissionUrl?: string;
    notes?: string;
  };
  try {
    body = (await request.json()) as typeof body;
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  const eventId = Number(body.eventId);
  if (!eventId) {
    return NextResponse.json({ error: "Invalid eventId." }, { status: 400 });
  }

  const event = await db.campusEvent.findUnique({
    where: { id: eventId },
    select: { id: true, isPublished: true },
  });
  if (!event || !event.isPublished) {
    return NextResponse.json({ error: "Event not found or unpublished." }, { status: 404 });
  }

  const submissionUrl = (body.submissionUrl || "").trim();
  const teamOrProjectName = (body.teamOrProjectName || "").trim();
  const notes = (body.notes || "").trim();
  const status = submissionUrl ? "SUBMITTED" : "REGISTERED";

  const registration = await db.eventRegistration.upsert({
    where: { eventId_userId: { eventId, userId: session.userId } },
    update: {
      teamOrProjectName,
      submissionUrl,
      notes,
      status,
    },
    create: {
      eventId,
      userId: session.userId,
      teamOrProjectName,
      submissionUrl,
      notes,
      status,
    },
  });

  return NextResponse.json({ ok: true, registration });
}
