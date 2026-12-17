"use server";

import { db } from "@/lib/db";
import {
  comparePassword,
  getCurrentUser,
  hashPassword,
  setSessionCookie,
} from "@/lib/auth";
import { revalidatePath } from "next/cache";

export async function updateIntegrationSettingsAction(formData: FormData) {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") throw new Error("Unauthorized");

  const existing = await db.integrationSettings.findUnique({ where: { id: 1 } });

  const googleClientId = String(formData.get("googleClientId") || "").trim();
  const rawGoogleSecret = String(formData.get("googleClientSecret") || "").trim();
  const rawResendKey = String(formData.get("resendApiKey") || "").trim();
  const smtpHost = String(formData.get("smtpHost") || "").trim();
  const smtpPort = Number(formData.get("smtpPort") || 587) || 587;
  const smtpUser = String(formData.get("smtpUser") || "").trim();
  const rawSmtpPass = String(formData.get("smtpPass") || "").trim();
  const emailFrom = String(formData.get("emailFrom") || "").trim();

  await db.integrationSettings.upsert({
    where: { id: 1 },
    update: {
      googleClientId,
      googleClientSecret: rawGoogleSecret || existing?.googleClientSecret || "",
      resendApiKey: rawResendKey || existing?.resendApiKey || "",
      smtpHost,
      smtpPort,
      smtpUser,
      smtpPass: rawSmtpPass || existing?.smtpPass || "",
      emailFrom,
    },
    create: {
      id: 1,
      googleClientId,
      googleClientSecret: rawGoogleSecret,
      resendApiKey: rawResendKey,
      smtpHost,
      smtpPort,
      smtpUser,
      smtpPass: rawSmtpPass,
      emailFrom,
    },
  });

  revalidatePath("/admin/settings");
}

export async function updateAdminCredentialsAction(formData: FormData) {
  const sessionUser = await getCurrentUser();
  if (!sessionUser || sessionUser.role !== "ADMIN") {
    return { success: false, error: "Unauthorized" };
  }

  const name = String(formData.get("name") || "").trim();
  const newEmail = String(formData.get("email") || "").trim().toLowerCase();
  const currentPassword = String(formData.get("currentPassword") || "");
  const newPassword = String(formData.get("newPassword") || "");
  const confirmPassword = String(formData.get("confirmPassword") || "");

  if (!newEmail || !newEmail.includes("@")) {
    return { success: false, error: "Please enter a valid admin email address." };
  }
  if (!currentPassword) {
    return { success: false, error: "Current password is required to verify your identity." };
  }

  const adminRecord = await db.user.findUnique({ where: { id: sessionUser.id } });
  if (!adminRecord || adminRecord.role !== "ADMIN") {
    return { success: false, error: "Admin account not found." };
  }

  const currentValid = await comparePassword(currentPassword, adminRecord.passwordHash);
  if (!currentValid) {
    return { success: false, error: "Current password is incorrect." };
  }

  if (newEmail !== adminRecord.email) {
    const conflict = await db.user.findUnique({ where: { email: newEmail } });
    if (conflict) {
      return {
        success: false,
        error: "That email is already used by a Student account. Use a dedicated email for Admin login.",
      };
    }
  }

  let updatedHash = adminRecord.passwordHash;
  if (newPassword) {
    if (newPassword.length < 8) {
      return { success: false, error: "New password must be at least 8 characters long." };
    }
    if (newPassword !== confirmPassword) {
      return { success: false, error: "New password and confirmation do not match." };
    }
    updatedHash = await hashPassword(newPassword);
  }

  const updatedAdmin = await db.user.update({
    where: { id: adminRecord.id },
    data: {
      name: name.length >= 2 ? name : adminRecord.name,
      email: newEmail,
      passwordHash: updatedHash,
    },
  });

  await setSessionCookie({
    userId: updatedAdmin.id,
    email: updatedAdmin.email,
    role: "ADMIN",
  });

  revalidatePath("/admin/settings");
  revalidatePath("/admin", "layout");
  return {
    success: true,
    message: `Admin login updated! Use "${updatedAdmin.email}" to sign in at /admin/login.`,
  };
}
