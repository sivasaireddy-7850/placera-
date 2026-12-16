import { NextRequest, NextResponse } from "next/server";
import { createOAuthState } from "@/lib/auth";
import { getIntegrationConfig } from "@/lib/integrations";

export async function GET(request: NextRequest) {
  const cfg = await getIntegrationConfig();
  const origin = request.nextUrl.origin || "http://localhost:3000";
  const appUrl = (process.env.NEXT_PUBLIC_APP_URL || origin).replace(/\/$/, "");

  if (!cfg.googleConfigured) {
    return NextResponse.redirect(new URL("/login?error=google_not_configured", origin));
  }

  const callback = `${appUrl}/api/auth/google/callback`;
  const url = new URL("https://accounts.google.com/o/oauth2/v2/auth");
  url.search = new URLSearchParams({
    client_id: cfg.googleClientId,
    redirect_uri: callback,
    response_type: "code",
    scope: "openid email profile",
    state: createOAuthState(),
    prompt: "select_account",
  }).toString();
  return NextResponse.redirect(url);
}
