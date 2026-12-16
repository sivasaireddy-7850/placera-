import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { setSessionCookie, verifyOAuthState } from "@/lib/auth";
import { getIntegrationConfig } from "@/lib/integrations";

export async function GET(request: NextRequest) {
  const origin = request.nextUrl.origin || "http://localhost:3000";
  const appUrl = (process.env.NEXT_PUBLIC_APP_URL || origin).replace(/\/$/, "");
  const code = request.nextUrl.searchParams.get("code");
  const state = request.nextUrl.searchParams.get("state");
  if (!code || !state || !verifyOAuthState(state)) {
    return NextResponse.redirect(new URL("/login?error=google", origin));
  }

  const cfg = await getIntegrationConfig();
  if (!cfg.googleConfigured) {
    return NextResponse.redirect(new URL("/login?error=google_not_configured", origin));
  }

  const callback = `${appUrl}/api/auth/google/callback`;
  const tokenResponse = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      code,
      client_id: cfg.googleClientId,
      client_secret: cfg.googleClientSecret,
      redirect_uri: callback,
      grant_type: "authorization_code",
    }),
  });
  if (!tokenResponse.ok) return NextResponse.redirect(new URL("/login?error=google", origin));
  const token = (await tokenResponse.json()) as { access_token?: string };
  const profileResponse = await fetch("https://openidconnect.googleapis.com/v1/userinfo", {
    headers: { Authorization: `Bearer ${token.access_token}` },
  });
  const profile = (await profileResponse.json()) as {
    sub?: string;
    email?: string;
    email_verified?: boolean;
    name?: string;
  };
  if (!profileResponse.ok || !profile.sub || !profile.email || !profile.email_verified) {
    return NextResponse.redirect(new URL("/login?error=google", origin));
  }
  const email = profile.email.toLowerCase();
  let user = await db.user.findUnique({ where: { email } });
  if (!user) {
    user = await db.user.create({
      data: { name: profile.name || email.split("@")[0], email, role: "STUDENT" },
    });
  }
  await db.oAuthAccount.upsert({
    where: { provider_providerAccountId: { provider: "google", providerAccountId: profile.sub } },
    update: { userId: user.id },
    create: { provider: "google", providerAccountId: profile.sub, userId: user.id },
  });
  await setSessionCookie({ userId: user.id, email: user.email, role: user.role as "STUDENT" | "ADMIN" });
  return NextResponse.redirect(new URL(user.role === "ADMIN" ? "/admin/dashboard" : "/dashboard", origin));
}
