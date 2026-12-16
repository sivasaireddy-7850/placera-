import type { NextRequest } from "next/server";

export function getWebAuthnConfig(request: NextRequest) {
  const configuredUrl = process.env.NEXT_PUBLIC_APP_URL;
  const origin = configuredUrl
    ? configuredUrl.replace(/\/$/, "")
    : request.nextUrl.origin;

  const parsed = new URL(origin);
  const rpID = parsed.hostname;
  return {
    rpName: "PLACERA Placement Platform",
    rpID,
    origin,
  };
}
