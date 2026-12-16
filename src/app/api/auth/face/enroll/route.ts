import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getSession } from "@/lib/auth";

function parseDescriptor(raw: unknown): number[] | null {
  if (!Array.isArray(raw) || raw.length !== 128) return null;
  const nums: number[] = [];
  let sumSq = 0;
  for (const val of raw) {
    if (typeof val !== "number" || !Number.isFinite(val)) return null;
    nums.push(val);
    sumSq += val * val;
  }
  if (sumSq < 0.05) return null;
  return nums;
}

export async function GET() {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const existing = await db.faceCredential.findUnique({
    where: { userId: session.userId },
    select: { id: true, label: true, updatedAt: true },
  });
  return NextResponse.json({
    enrolled: Boolean(existing),
    label: existing?.label ?? null,
    updatedAt: existing?.updatedAt ?? null,
  });
}

export async function POST(request: NextRequest) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: { descriptor?: unknown; label?: string };
  try {
    body = (await request.json()) as { descriptor?: unknown; label?: string };
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  const descriptor = parseDescriptor(body.descriptor);
  if (!descriptor) {
    return NextResponse.json(
      { error: "Invalid face descriptor. Ensure clear lighting and re-scan your face." },
      { status: 400 }
    );
  }

  const label = (body.label || "Primary Face").trim().slice(0, 50) || "Primary Face";

  const saved = await db.faceCredential.upsert({
    where: { userId: session.userId },
    update: {
      descriptorJson: JSON.stringify(descriptor),
      label,
    },
    create: {
      userId: session.userId,
      descriptorJson: JSON.stringify(descriptor),
      label,
    },
    select: { id: true, label: true, updatedAt: true },
  });

  return NextResponse.json({
    ok: true,
    enrolled: true,
    label: saved.label,
    updatedAt: saved.updatedAt,
  });
}

export async function DELETE() {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  await db.faceCredential.deleteMany({
    where: { userId: session.userId },
  });

  return NextResponse.json({ ok: true, enrolled: false });
}
