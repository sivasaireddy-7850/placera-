import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { sendEmail, isEmailServiceConfigured } from "@/lib/email";
import { getPaymentSettings, getRolePriceInr, getUserTrialInfo } from "@/lib/pricing";

export async function GET() {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const [trial, settings, enrollments, requests] = await Promise.all([
    getUserTrialInfo(session.userId),
    getPaymentSettings(),
    db.roleEnrollment.findMany({
      where: { userId: session.userId },
      select: { roleId: true, source: true, amountPaid: true, unlockedAt: true },
    }),
    db.paymentRequest.findMany({
      where: { userId: session.userId },
      include: { role: { select: { name: true, slug: true } } },
      orderBy: { createdAt: "desc" },
    }),
  ]);

  return NextResponse.json({ trial, settings, enrollments, requests });
}

export async function POST(request: NextRequest) {
  const session = await getSession();
  if (!session || session.role !== "STUDENT") {
    return NextResponse.json({ error: "Please sign in as a student first." }, { status: 401 });
  }

  let body: {
    roleId?: number;
    utrNumber?: string;
    payerUpi?: string;
    note?: string;
  };
  try {
    body = (await request.json()) as typeof body;
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  const roleId = Number(body.roleId);
  const utrNumber = String(body.utrNumber || "").trim();
  const payerUpi = String(body.payerUpi || "").trim();
  const note = String(body.note || "").trim();

  if (!roleId || utrNumber.length < 6) {
    return NextResponse.json(
      { error: "Select a valid career role and enter your UTR / Transaction Reference ID (at least 6 characters)." },
      { status: 400 }
    );
  }

  const [user, role, settings] = await Promise.all([
    db.user.findUnique({ where: { id: session.userId }, select: { id: true, name: true, email: true } }),
    db.role.findUnique({ where: { id: roleId }, select: { id: true, name: true, difficulty: true, priceInr: true } }),
    getPaymentSettings(),
  ]);

  if (!user || !role) {
    return NextResponse.json({ error: "Role or student account not found." }, { status: 404 });
  }

  const amountInr = getRolePriceInr(role);

  const created = await db.paymentRequest.create({
    data: {
      userId: user.id,
      roleId: role.id,
      amountInr,
      utrNumber,
      payerUpi,
      studentEmail: user.email,
      note,
      status: "PENDING",
    },
    include: { role: { select: { name: true, slug: true } } },
  });

  if ((await isEmailServiceConfigured()) && settings.adminEmail) {
    try {
      await sendEmail({
        to: settings.adminEmail,
        subject: `PLACERA Payment Submitted: ₹${amountInr} for ${role.name}`,
        text: `Student: ${user.name} (${user.email})\nRole: ${role.name}\nAmount: ₹${amountInr}\nUTR / Ref: ${utrNumber}\nPayer UPI: ${payerUpi || "N/A"}\nNote: ${note || "-"}\n\nVerify and unlock at /admin/payments.`,
      });
    } catch (e) {
      console.error("Admin payment notification email skipped:", e);
    }
  }

  return NextResponse.json({ ok: true, request: created });
}
