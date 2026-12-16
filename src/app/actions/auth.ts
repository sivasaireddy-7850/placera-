"use server";

import { db } from "@/lib/db";
import { hashPassword, comparePassword, setSessionCookie, clearSessionCookie } from "@/lib/auth";
import bcrypt from "bcryptjs";
import crypto from "crypto";
import { sendEmail, isEmailServiceConfigured } from "@/lib/email";
import { redirect } from "next/navigation";

export interface AuthResponse {
  success: boolean;
  error?: string;
  message?: string;
  emailConfigured?: boolean;
}

export async function registerStudentAction(formData: FormData): Promise<AuthResponse> {
  const name = String(formData.get("name") || "").trim();
  const email = String(formData.get("email") || "").trim().toLowerCase();
  const password = String(formData.get("password") || "");

  if (!name || !email || !password) {
    return { success: false, error: "All fields are required." };
  }

  try {
    // Check if user already exists
    const existingUser = await db.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return { success: false, error: "Email is already registered." };
    }

    // Create user
    const passwordHash = await hashPassword(password);
    const user = await db.user.create({
      data: {
        name,
        email,
        passwordHash,
        role: "STUDENT",
      },
    });

    // Set session cookie
    await setSessionCookie({
      userId: user.id,
      email: user.email,
      role: "STUDENT",
    });

    // We can't use redirect directly in try-catch if it throws redirect error, 
    // but in Next.js redirect() throws a special error that Next.js catches.
    // So we handle redirect after the try-catch block or let it throw.
  } catch (error) {
    console.error("Registration error:", error);
    return { success: false, error: "Something went wrong. Please try again." };
  }

  redirect("/dashboard");
}

export async function loginStudentAction(formData: FormData): Promise<AuthResponse> {
  const email = String(formData.get("email") || "").trim().toLowerCase();
  const password = String(formData.get("password") || "");

  if (!email || !password) {
    return { success: false, error: "Email and password are required." };
  }

  try {
    const user = await db.user.findUnique({
      where: { email },
    });

    if (!user || user.role !== "STUDENT") {
      return { success: false, error: "Invalid credentials." };
    }

    const isValid = await comparePassword(password, user.passwordHash);
    if (!isValid) {
      return { success: false, error: "Invalid credentials." };
    }

    await setSessionCookie({
      userId: user.id,
      email: user.email,
      role: "STUDENT",
    });
  } catch (error) {
    console.error("Login error:", error);
    return { success: false, error: "Something went wrong. Please try again." };
  }

  redirect("/dashboard");
}

export async function loginAdminAction(formData: FormData): Promise<AuthResponse> {
  const email = String(formData.get("email") || "").trim().toLowerCase();
  const password = String(formData.get("password") || "");

  if (!email || !password) {
    return { success: false, error: "Email and password are required." };
  }

  try {
    const user = await db.user.findUnique({
      where: { email },
    });

    if (!user || user.role !== "ADMIN") {
      return { success: false, error: "Invalid admin credentials." };
    }

    const isValid = await comparePassword(password, user.passwordHash);
    if (!isValid) {
      return { success: false, error: "Invalid admin credentials." };
    }

    await setSessionCookie({
      userId: user.id,
      email: user.email,
      role: "ADMIN",
    });
  } catch (error) {
    console.error("Admin login error:", error);
    return { success: false, error: "Something went wrong. Please try again." };
  }

  redirect("/admin/dashboard");
}

export async function logoutAction() {
  await clearSessionCookie();
  redirect("/");
}

export async function requestPasswordResetAction(formData: FormData): Promise<AuthResponse> {
  const email = String(formData.get("email") || "").trim().toLowerCase();
  const configured = await isEmailServiceConfigured();
  const generic: AuthResponse = {
    success: true,
    emailConfigured: configured,
    message: configured
      ? "If an account exists for that email, a 6-digit verification code has been sent."
      : "Reset request saved, but automated email delivery is not configured yet by the site Admin (Admin Settings -> Email / SMTP).",
  };
  if (!email) return { success: false, error: "Please enter a valid email address." };
  const user = await db.user.findUnique({ where: { email } });
  if (!user) return generic;
  const recent = await db.passwordResetOtp.count({ where: { userId: user.id, createdAt: { gte: new Date(Date.now() - 15 * 60_000) } } });
  if (recent >= 3) return generic;
  const code = crypto.randomInt(100000, 1000000).toString();
  await db.passwordResetOtp.create({ data: { userId: user.id, codeHash: await bcrypt.hash(code, 10), expiresAt: new Date(Date.now() + 10 * 60_000) } });
  try {
    await sendEmail({
      to: user.email,
      subject: "Your PLACERA password reset code",
      text: `Your PLACERA verification code is ${code}. It expires in 10 minutes.`,
    });
  } catch (err) {
    console.error("Password reset email error:", err);
  }
  return generic;
}

export async function resetPasswordAction(formData: FormData): Promise<AuthResponse> {
  const email = String(formData.get("email") || "").trim().toLowerCase();
  const code = String(formData.get("code") || "").trim();
  const password = String(formData.get("password") || "");
  const confirmPassword = String(formData.get("confirmPassword") || "");
  if (!email) return { success: false, error: "Email address is required." };
  if (!/^\d{6}$/.test(code)) return { success: false, error: "Enter the 6-digit verification code." };
  if (password.length < 8 || password !== confirmPassword) return { success: false, error: "Use matching passwords of at least 8 characters." };
  const user = await db.user.findUnique({ where: { email } });
  if (!user) return { success: false, error: "Invalid or expired verification code." };
  const otp = await db.passwordResetOtp.findFirst({ where: { userId: user.id, usedAt: null, expiresAt: { gt: new Date() }, attempts: { lt: 5 } }, orderBy: { createdAt: "desc" } });
  if (!otp || !(await bcrypt.compare(code, otp.codeHash))) {
    if (otp) await db.passwordResetOtp.update({ where: { id: otp.id }, data: { attempts: { increment: 1 } } });
    return { success: false, error: "Invalid or expired verification code." };
  }
  await db.$transaction([
    db.user.update({ where: { id: user.id }, data: { passwordHash: await hashPassword(password) } }),
    db.passwordResetOtp.update({ where: { id: otp.id }, data: { usedAt: new Date() } }),
  ]);
  return { success: true, message: "Your password has been updated. You can now sign in." };
}
