import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";
import { db } from "./db";

const JWT_SECRET = process.env.JWT_SECRET || "placera-secure-session-jwt-secret-key-2026";
const COOKIE_NAME = "placera_session";

export interface UserSession {
  userId: number;
  email: string;
  role: "STUDENT" | "ADMIN";
}

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10);
}

export async function comparePassword(password: string, hash: string | null): Promise<boolean> {
  if (!hash) return false;
  return bcrypt.compare(password, hash);
}

export function createOAuthState() {
  return jwt.sign({ purpose: "google-oauth", nonce: crypto.randomUUID() }, JWT_SECRET, { expiresIn: "10m" });
}

export function verifyOAuthState(state: string) {
  try {
    const payload = jwt.verify(state, JWT_SECRET) as { purpose?: string };
    return payload.purpose === "google-oauth";
  } catch { return false; }
}

export function signToken(payload: UserSession): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: "7d" });
}

export function verifyToken(token: string): UserSession | null {
  try {
    return jwt.verify(token, JWT_SECRET) as UserSession;
  } catch (error) {
    return null;
  }
}

export async function getSession(): Promise<UserSession | null> {
  const cookieStore = cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  if (!token) return null;
  return verifyToken(token);
}

export async function setSessionCookie(session: UserSession) {
  const token = signToken(session);
  const cookieStore = cookies();
  const isHttps = (process.env.NEXT_PUBLIC_APP_URL || "").startsWith("https://");
  cookieStore.set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production" && isHttps,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7, // 7 days
  });
}

export async function clearSessionCookie() {
  const cookieStore = cookies();
  cookieStore.delete(COOKIE_NAME);
}

export async function getCurrentUser() {
  const session = await getSession();
  if (!session) return null;

  try {
    const user = await db.user.findUnique({
      where: { id: session.userId },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        currentRoleId: true,
        currentStreak: true,
        bestStreak: true,
        lastActivityDate: true,
      },
    });
    return user;
  } catch (error) {
    return null;
  }
}
