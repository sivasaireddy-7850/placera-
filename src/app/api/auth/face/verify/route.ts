import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { setSessionCookie } from "@/lib/auth";

const TARGETED_THRESHOLD = 0.48;
const QUICK_FACE_ID_THRESHOLD = 0.42;
const AMBIGUITY_MARGIN = 0.05;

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

function euclideanDistance(a: number[], b: number[]): number {
  let sum = 0;
  for (let i = 0; i < a.length; i++) {
    const diff = a[i] - b[i];
    sum += diff * diff;
  }
  return Math.sqrt(sum);
}

export async function POST(request: NextRequest) {
  let body: { email?: string; descriptor?: unknown };
  try {
    body = (await request.json()) as { email?: string; descriptor?: unknown };
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  const email = (body.email || "").trim().toLowerCase();
  const liveDescriptor = parseDescriptor(body.descriptor);
  if (!liveDescriptor) {
    return NextResponse.json(
      { error: "Face scan could not be captured clearly. Try again in good light." },
      { status: 400 }
    );
  }

  // Targeted verification when email is entered
  if (email) {
    const user = await db.user.findUnique({
      where: { email },
      include: { faceCredential: true },
    });

    if (!user || user.role !== "STUDENT" || !user.faceCredential) {
      return NextResponse.json(
        {
          error:
            "Face ID verification failed or Face ID is not enrolled for this student email yet.",
        },
        { status: 401 }
      );
    }

    let storedDescriptor: number[] | null = null;
    try {
      storedDescriptor = parseDescriptor(JSON.parse(user.faceCredential.descriptorJson));
    } catch {
      storedDescriptor = null;
    }

    if (!storedDescriptor) {
      return NextResponse.json(
        { error: "Stored Face ID profile is invalid. Please re-enroll in your Profile." },
        { status: 400 }
      );
    }

    const distance = euclideanDistance(liveDescriptor, storedDescriptor);
    if (distance > TARGETED_THRESHOLD) {
      return NextResponse.json(
        {
          error:
            "Face ID did not match this account. Face the camera straight in bright light and retry.",
        },
        { status: 401 }
      );
    }

    await setSessionCookie({
      userId: user.id,
      email: user.email,
      role: "STUDENT",
    });

    return NextResponse.json({
      ok: true,
      redirectTo: "/dashboard",
      studentName: user.name,
      confidence: Math.max(0, Math.round((1 - distance) * 100)),
    });
  }

  // Email-free 1-tap Face ID match across enrolled STUDENT accounts (strict threshold + separation margin)
  const enrolledStudents = await db.faceCredential.findMany({
    where: { user: { role: "STUDENT" } },
    include: { user: { select: { id: true, name: true, email: true, role: true } } },
  });

  if (enrolledStudents.length === 0) {
    return NextResponse.json(
      {
        error:
          "No Face ID profiles enrolled yet. Sign in with Password first and enroll Face ID in your Profile.",
      },
      { status: 401 }
    );
  }

  const candidates: { user: { id: number; name: string; email: string }; distance: number }[] = [];
  for (const cred of enrolledStudents) {
    try {
      const parsed = parseDescriptor(JSON.parse(cred.descriptorJson));
      if (!parsed) continue;
      candidates.push({
        user: { id: cred.user.id, name: cred.user.name, email: cred.user.email },
        distance: euclideanDistance(liveDescriptor, parsed),
      });
    } catch {
      continue;
    }
  }

  candidates.sort((a, b) => a.distance - b.distance);
  const best = candidates[0];
  const second = candidates[1];

  if (!best || best.distance > QUICK_FACE_ID_THRESHOLD) {
    return NextResponse.json(
      {
        error:
          "Face ID not recognized. Enter your email or sign in with password and re-enroll Face ID in Profile.",
      },
      { status: 401 }
    );
  }

  if (second && second.distance - best.distance < AMBIGUITY_MARGIN) {
    return NextResponse.json(
      {
        error:
          "Multiple similar Face ID profiles matched closely. Please enter your email address first to verify.",
      },
      { status: 401 }
    );
  }

  await setSessionCookie({
    userId: best.user.id,
    email: best.user.email,
    role: "STUDENT",
  });

  return NextResponse.json({
    ok: true,
    redirectTo: "/dashboard",
    studentName: best.user.name,
    confidence: Math.max(0, Math.round((1 - best.distance) * 100)),
  });
}
