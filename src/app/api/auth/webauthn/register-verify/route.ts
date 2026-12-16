import { NextRequest, NextResponse } from "next/server";
import { verifyRegistrationResponse } from "@simplewebauthn/server";
import { db } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { getWebAuthnConfig } from "@/lib/webauthn";

export async function POST(request: NextRequest) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: { response?: any; deviceName?: string };
  try {
    body = (await request.json()) as { response?: any; deviceName?: string };
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  if (!body.response) {
    return NextResponse.json({ error: "Missing attestation response." }, { status: 400 });
  }

  const challengeRow = await db.authChallenge.findFirst({
    where: {
      userId: session.userId,
      purpose: "WEBAUTHN_REG",
      expiresAt: { gt: new Date() },
    },
    orderBy: { createdAt: "desc" },
  });

  if (!challengeRow) {
    return NextResponse.json(
      { error: "Passkey registration session expired. Please try again." },
      { status: 400 }
    );
  }

  const { rpID, origin } = getWebAuthnConfig(request);

  try {
    const verification = await verifyRegistrationResponse({
      response: body.response,
      expectedChallenge: challengeRow.challenge,
      expectedOrigin: origin,
      expectedRPID: rpID,
      requireUserVerification: false,
    });

    if (!verification.verified || !verification.registrationInfo) {
      return NextResponse.json({ error: "Passkey verification failed." }, { status: 400 });
    }

    const { credential } = verification.registrationInfo;
    const deviceName = (body.deviceName || "Windows Hello / Device Passkey").trim().slice(0, 60);

    await db.webAuthnCredential.upsert({
      where: { id: credential.id },
      update: {
        userId: session.userId,
        publicKey: Buffer.from(credential.publicKey).toString("base64"),
        counter: credential.counter,
        transports: (credential.transports || []).join(","),
        deviceName,
      },
      create: {
        id: credential.id,
        userId: session.userId,
        publicKey: Buffer.from(credential.publicKey).toString("base64"),
        counter: credential.counter,
        transports: (credential.transports || []).join(","),
        deviceName,
      },
    });

    await db.authChallenge.delete({ where: { id: challengeRow.id } });

    return NextResponse.json({ ok: true, id: credential.id, deviceName });
  } catch (error) {
    console.error("WebAuthn register error:", error);
    return NextResponse.json(
      { error: "Unable to verify device passkey on this browser." },
      { status: 400 }
    );
  }
}
