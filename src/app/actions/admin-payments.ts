"use server";

import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { sendEmail, isEmailServiceConfigured } from "@/lib/email";
import { revalidatePath } from "next/cache";

async function requireAdmin() {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") throw new Error("Unauthorized");
  return user;
}

export async function updatePaymentSettingsAction(formData: FormData) {
  await requireAdmin();

  const existing = await db.paymentSettings.findUnique({ where: { id: 1 } });
  const upiId = String(formData.get("upiId") || "placera@upi").trim();
  const payeeName = String(formData.get("payeeName") || "PLACERA Education").trim();
  const adminEmail = String(formData.get("adminEmail") || "admin@placera.com").trim();
  const trialDays = Math.min(365, Math.max(0, Number(formData.get("trialDays") ?? 10)));
  const instructions = String(formData.get("instructions") || "").trim();
  const clearQr = formData.get("clearQr") === "on";

  let qrImageData = clearQr ? "" : existing?.qrImageData || "";

  const qrFile = formData.get("qrFile") as File | null;
  if (qrFile && qrFile.size > 0) {
    if (qrFile.size > 2 * 1024 * 1024) {
      throw new Error("QR image must be under 2 MB.");
    }
    const bytes = await qrFile.arrayBuffer();
    const mime = qrFile.type || "image/png";
    qrImageData = `data:${mime};base64,${Buffer.from(bytes).toString("base64")}`;
  }

  await db.paymentSettings.upsert({
    where: { id: 1 },
    update: { upiId, payeeName, adminEmail, trialDays, instructions, qrImageData },
    create: { id: 1, upiId, payeeName, adminEmail, trialDays, instructions, qrImageData },
  });

  revalidatePath("/admin/payments");
  revalidatePath("/billing");
  revalidatePath("/roles");
  revalidatePath("/dashboard");
}

export async function reviewPaymentRequestAction(
  requestId: number,
  decision: "APPROVED" | "REJECTED",
  formData: FormData
) {
  await requireAdmin();

  const reqRow = await db.paymentRequest.findUnique({
    where: { id: requestId },
    include: { user: true, role: true },
  });
  if (!reqRow) throw new Error("Payment request not found.");

  const adminNote = String(formData.get("adminNote") || "").trim();

  if (decision === "APPROVED") {
    await db.$transaction(async (tx) => {
      await tx.paymentRequest.update({
        where: { id: requestId },
        data: { status: "APPROVED", adminNote, reviewedAt: new Date() },
      });
      await tx.roleEnrollment.upsert({
        where: { userId_roleId: { userId: reqRow.userId, roleId: reqRow.roleId } },
        update: { source: "PAYMENT", amountPaid: reqRow.amountInr },
        create: {
          userId: reqRow.userId,
          roleId: reqRow.roleId,
          source: "PAYMENT",
          amountPaid: reqRow.amountInr,
        },
      });
    });

    // Unlock first concept & set currentRoleId if student doesn't have an active role
    const firstStage = await db.stage.findFirst({
      where: { roleId: reqRow.roleId, isPublished: true },
      orderBy: { order: "asc" },
      include: {
        concepts: { where: { isPublished: true }, orderBy: { order: "asc" }, take: 1 },
      },
    });
    const firstConcept = firstStage?.concepts[0];
    if (firstConcept) {
      await db.userProgress.upsert({
        where: { userId_conceptId: { userId: reqRow.userId, conceptId: firstConcept.id } },
        update: { isUnlocked: true },
        create: {
          userId: reqRow.userId,
          conceptId: firstConcept.id,
          roleId: reqRow.roleId,
          isUnlocked: true,
          isCompleted: false,
        },
      });
    }

    if (await isEmailServiceConfigured()) {
      try {
        await sendEmail({
          to: reqRow.user.email,
          subject: `PLACERA Access Unlocked: ${reqRow.role.name}`,
          text: `Hi ${reqRow.user.name},\n\nYour payment (UTR: ${reqRow.utrNumber}, ₹${reqRow.amountInr}) has been verified by Admin. Lifetime access to "${reqRow.role.name}" is now unlocked!\n\nStart learning at /roles/${reqRow.role.slug}.`,
        });
      } catch (e) {
        console.error("Approval email failed:", e);
      }
    }
  } else {
    await db.paymentRequest.update({
      where: { id: requestId },
      data: { status: "REJECTED", adminNote, reviewedAt: new Date() },
    });
  }

  revalidatePath("/admin/payments");
  revalidatePath("/billing");
  revalidatePath("/roles");
  revalidatePath("/learning", "layout");
  revalidatePath("/dashboard");
}

export async function adminManageStudentAccessAction(formData: FormData) {
  await requireAdmin();

  const userId = Number(formData.get("userId"));
  const mode = String(formData.get("mode") || "");
  const roleId = Number(formData.get("roleId") || 0);

  if (!userId) return;

  if (mode === "RESET_TRIAL") {
    const settings = await db.paymentSettings.findUnique({ where: { id: 1 } });
    const days = settings?.trialDays ?? 10;
    await db.user.update({
      where: { id: userId },
      data: { trialEndsAt: new Date(Date.now() + days * 24 * 60 * 60 * 1000) },
    });
  } else if (mode === "EXPIRE_TRIAL") {
    await db.user.update({
      where: { id: userId },
      data: { trialEndsAt: new Date(Date.now() - 60 * 1000) },
    });
  } else if (mode === "GRANT_ROLE" && roleId > 0) {
    await db.roleEnrollment.upsert({
      where: { userId_roleId: { userId, roleId } },
      update: { source: "ADMIN_GRANT" },
      create: { userId, roleId, source: "ADMIN_GRANT", amountPaid: 0 },
    });
  }

  revalidatePath("/admin/payments");
  revalidatePath("/billing");
  revalidatePath("/roles");
  revalidatePath("/dashboard");
}
