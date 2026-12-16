import { NextRequest, NextResponse } from "next/server";
import { generateAuthenticationOptions } from "@simplewebauthn/server";
import { db } from "@/lib/db";
import { getWebAuthnConfig } from "@/lib/webauthn";

export async function POST(request: NextRequest) {
  let body: { email?: string } = {};
  try {
    body = (await request.json()) as { email?: string };
  } catch {
    body = {};
  }

  const email = (body.email || "").trim().toLowerCase();
  if (!email) {
    return NextResponse.json(
      { error: "Enter your student email first to sign in with Passkey." },
      { status: 400 }
    );
  }

  const user = await db.user.findUnique({
    where: { email },
    include: { webAuthnCredentials: true },
  });

  if (!user || user.role !== "STUDENT" || user.webAuthnCredentials.length === 0) {
    return NextResponse.json(
      { error: "No biometric passkey is registered for that student email yet." },
      { status: 404 }
    );
  }

  const { rpID } = getWebAuthnConfig(request);
  const options = await generateAuthenticationOptions({
    rpID,
    userVerification: "preferred",
    allowCredentials: user.webAuthnCredentials.map((c) => ({
      id: c.id,
      transports: c.transports ? (c.transports.split(",").filter(Boolean) as any) : undefined,
    })),
  });

  await db.authChallenge.deleteMany({
    where: { userId: user.id, purpose: "WEBAUTHN_AUTH" },
  });

  await db.authChallenge.create({
    data: {
      userId: user.id,
      email: user.email,
      challenge: options.challenge,
      purpose: "WEBAUTHN_AUTH",
      expiresAt: new Date(Date.now() + 5 * 60_000),
    },
  });

  return NextResponse.json(options);
}
