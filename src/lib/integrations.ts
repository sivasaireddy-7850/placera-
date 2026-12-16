import { db } from "@/lib/db";

export async function getIntegrationConfig() {
  let dbCfg = null;
  try {
    dbCfg = await db.integrationSettings.findUnique({ where: { id: 1 } });
  } catch {
    dbCfg = null;
  }

  const googleClientId = (process.env.GOOGLE_CLIENT_ID || dbCfg?.googleClientId || "").trim();
  const googleClientSecret = (process.env.GOOGLE_CLIENT_SECRET || dbCfg?.googleClientSecret || "").trim();
  const resendApiKey = (process.env.RESEND_API_KEY || dbCfg?.resendApiKey || "").trim();
  const smtpHost = (process.env.SMTP_HOST || dbCfg?.smtpHost || "").trim();
  const smtpPort = Number(process.env.SMTP_PORT || dbCfg?.smtpPort || 587);
  const smtpUser = (process.env.SMTP_USER || dbCfg?.smtpUser || "").trim();
  const smtpPass = (process.env.SMTP_PASS || dbCfg?.smtpPass || "").trim();
  const emailFrom = (process.env.EMAIL_FROM || dbCfg?.emailFrom || smtpUser || "").trim();

  return {
    googleClientId,
    googleClientSecret,
    googleConfigured: Boolean(googleClientId && googleClientSecret),
    resendApiKey,
    smtpHost,
    smtpPort,
    smtpUser,
    smtpPass,
    emailFrom,
    emailConfigured: Boolean((resendApiKey && emailFrom) || (smtpHost && smtpUser && smtpPass && emailFrom)),
  };
}
