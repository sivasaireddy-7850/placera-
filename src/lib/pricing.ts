import { db } from "@/lib/db";
import QRCode from "qrcode";

export function getRolePriceInr(role: { difficulty: string; priceInr?: number | null }): number {
  if (typeof role.priceInr === "number" && role.priceInr > 0) {
    return role.priceInr;
  }
  const diff = (role.difficulty || "MEDIUM").toUpperCase();
  if (diff === "EASY") return 500;
  if (diff === "HARD") return 1500;
  return 1000;
}

export function getRoleTierLabel(role: { difficulty: string; priceInr?: number | null }): string {
  const diff = (role.difficulty || "MEDIUM").toUpperCase();
  if (diff === "EASY") return "Foundation Track";
  if (diff === "HARD") return "Mastery Track";
  return "Pro Track";
}

export async function getPaymentSettings() {
  return db.paymentSettings.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      trialDays: 10,
      upiId: "placera@upi",
      payeeName: "PLACERA Education",
      qrImageData: "",
      adminEmail: "admin@placera.com",
      instructions:
        "Scan the Admin QR code or pay to the UPI ID below, then enter your 12-digit UTR / Transaction ID. Admin will verify and unlock the full role roadmap immediately.",
    },
  });
}

export async function getUserTrialInfo(userId: number) {
  const [user, settings] = await Promise.all([
    db.user.findUnique({
      where: { id: userId },
      select: { id: true, email: true, createdAt: true, trialEndsAt: true },
    }),
    getPaymentSettings(),
  ]);

  if (!user) {
    return {
      inTrial: false,
      daysRemaining: 0,
      trialEndsAt: new Date(),
      trialDays: settings.trialDays,
    };
  }

  const trialEnd =
    user.trialEndsAt ??
    new Date(user.createdAt.getTime() + settings.trialDays * 24 * 60 * 60 * 1000);

  const msLeft = trialEnd.getTime() - Date.now();
  const inTrial = msLeft > 0;
  const daysRemaining = inTrial ? Math.max(1, Math.ceil(msLeft / (24 * 60 * 60 * 1000))) : 0;

  return {
    inTrial,
    daysRemaining,
    trialEndsAt: trialEnd,
    trialDays: settings.trialDays,
  };
}

export async function checkStudentRoleAccess(userId: number, roleId: number) {
  const [trial, enrollment, latestRequest] = await Promise.all([
    getUserTrialInfo(userId),
    db.roleEnrollment.findUnique({
      where: { userId_roleId: { userId, roleId } },
    }),
    db.paymentRequest.findFirst({
      where: { userId, roleId },
      orderBy: { createdAt: "desc" },
    }),
  ]);

  const hasAccess = Boolean(trial.inTrial || enrollment);
  return {
    hasAccess,
    isPaid: Boolean(enrollment),
    trial,
    enrollment,
    latestRequest,
  };
}

export async function generateUpiQrDataUrl(upiId: string, payeeName: string, amountInr: number, note: string) {
  const cleanUpi = (upiId || "placera@upi").trim();
  const upiUri = `upi://pay?pa=${encodeURIComponent(cleanUpi)}&pn=${encodeURIComponent(
    payeeName || "PLACERA"
  )}&am=${amountInr}&cu=INR&tn=${encodeURIComponent(note.slice(0, 50))}`;
  return QRCode.toDataURL(upiUri, {
    width: 240,
    margin: 2,
    color: { dark: "#0f172a", light: "#ffffff" },
  });
}
