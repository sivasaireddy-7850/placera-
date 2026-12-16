import { NextRequest, NextResponse } from "next/server";
import { generateRegistrationOptions } from "@simplewebauthn/server";
import { db } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { getWebAuthnConfig } from "@/lib/webauthn";

export async function POST(request: NextRequest) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const user = await db.user.findUnique({
    where: { id: session.userId },
    include: { webAuthnCredentials: true },
  });
  if (!user) {
    return NextResponse.json({ error: "User not found" }, { status: 404 });
  }

  const { rpName, rpID } = getWebAuthnConfig(request);
  const options = await generateRegistrationOptions({
    rpName,
    rpID,
    userName: user.email,
    userDisplayName: user.name,
    userID: new TextEncoder().encode(String(user.id)),
    attestationType: "none",
    excludeCredentials: user.webAuthnCredentials.map((c) => ({
      id: c.id,
      transports: c.transports ? (c.transports.split(",").filter(Boolean) as any) : undefined,
    })),
    authenticatorSelection: {
      residentKey: "preferred",
      userVerification: "preferred",
    },
  });

  await db.authChallenge.deleteMany({
    where: { userId: user.id, purpose: "WEBAUTHN_REG" },
  });

  await db.authChallenge.create({
    data: {
      userId: user.id,
      email: user.email,
      challenge: options.challenge,
      purpose: "WEBAUTHN_REG",
      expiresAt: new Date(Date.now() + 5 * 60_000),
    },
  });

  return NextResponse.json(options);
}
