import nodemailer from "nodemailer";
import { getIntegrationConfig } from "./integrations";

export interface EmailSendResult {
  sent: boolean;
  provider: "resend" | "smtp" | "none";
  reason?: string;
}

export async function isEmailServiceConfigured(): Promise<boolean> {
  const cfg = await getIntegrationConfig();
  return cfg.emailConfigured;
}

/**
 * Sends transactional mail via Resend HTTPS API or Nodemailer SMTP.
 * Credentials come from .env or Admin IntegrationSettings.
 */
export async function sendEmail({
  to,
  subject,
  text,
  html,
}: {
  to: string;
  subject: string;
  text: string;
  html?: string;
}): Promise<EmailSendResult> {
  const cfg = await getIntegrationConfig();

  if (cfg.resendApiKey && cfg.emailFrom) {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${cfg.resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: cfg.emailFrom,
        to: [to],
        subject,
        text,
        ...(html ? { html } : {}),
      }),
    });
    if (!response.ok) {
      throw new Error("Resend email service rejected the message.");
    }
    return { sent: true, provider: "resend" };
  }

  if (cfg.smtpHost && cfg.smtpUser && cfg.smtpPass && cfg.emailFrom) {
    const transporter = nodemailer.createTransport({
      host: cfg.smtpHost,
      port: cfg.smtpPort,
      secure: cfg.smtpPort === 465,
      auth: { user: cfg.smtpUser, pass: cfg.smtpPass },
    });
    await transporter.sendMail({
      from: cfg.emailFrom,
      to,
      subject,
      text,
      ...(html ? { html } : {}),
    });
    return { sent: true, provider: "smtp" };
  }

  console.warn(
    `[PLACERA Email] Email delivery skipped for ${to}: configure Resend or SMTP in Admin Settings or .env.`
  );
  return {
    sent: false,
    provider: "none",
    reason: "Email provider is not configured on this server.",
  };
}
