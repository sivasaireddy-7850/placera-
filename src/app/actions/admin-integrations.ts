"use server";

import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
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
