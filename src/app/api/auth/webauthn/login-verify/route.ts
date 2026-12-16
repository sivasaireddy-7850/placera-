import { NextRequest, NextResponse } from "next/server";
import { verifyAuthenticationResponse } from "@simplewebauthn/server";
import { db } from "@/lib/db";
import { setSessionCookie } from "@/lib/auth";
import { getWebAuthnConfig } from "@/lib/webauthn";

export async function POST(request: NextRequest) {
  let body: { email?: string; response?: any };
  try {
    body = (await request.json()) as { email?: string; response?: any };
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  const email = (body.email || "").trim().toLowerCase();
  if (!email || !body.response?.id) {
    return NextResponse.json({ error: "Missing passkey response." }, { status: 400 });
  }

  const user = await db.user.findUnique({
    where: { email },
    include: { webAuthnCredentials: true },
  });

  if (!user || user.role !== "STUDENT") {
    return NextResponse.json({ error: "Passkey login failed." }, { status: 401 });
  }

  const cred = user.webAuthnCredentials.find((c) => c.id === body.response.id);
  if (!cred) {
    return NextResponse.json({ error: "Passkey credential not recognized." }, { status: 401 });
  }

  const challengeRow = await db.authChallenge.findFirst({
    where: {
      userId: user.id,
      purpose: "WEBAUTHN_AUTH",
      expiresAt: { gt: new Date() },
    },
    orderBy: { createdAt: "desc" },
  });

  if (!challengeRow) {
    return NextResponse.json(
      { error: "Passkey login challenge expired. Try again." },
      { status: 400 }
    );
  }

  const { rpID, origin } = getWebAuthnConfig(request);

  try {
    const verification = await verifyAuthenticationResponse({
      response: body.response,
      expectedChallenge: challengeRow.challenge,
      expectedOrigin: origin,
      expectedRPID: rpID,
      requireUserVerification: false,
      credential: {
        id: cred.id,
        publicKey: new Uint8Array(Buffer.from(cred.publicKey, "base64")),
        counter: cred.counter,
        transports: cred.transports ? cred.transports.split(",").filter(Boolean) : undefined,
      },
    });

    if (!verification.verified) {
      return NextResponse.json({ error: "Biometric signature verification failed." }, { status: 401 });
    }

    await db.$transaction([
      db.webAuthnCredential.update({
        where: { id: cred.id },
        data: { counter: verification.authenticationInfo.newCounter },
      }),
      db.authChallenge.delete({ where: { id: challengeRow.id } }),
    ]);

    await setSessionCookie({
      userId: user.id,
      email: user.email,
      role: "STUDENT",
    });

    return NextResponse.json({ ok: true, redirectTo: "/dashboard" });
  } catch (error) {
    console.error("WebAuthn login error:", error);
    return NextResponse.json(
      { error: "Passkey verification failed. Try again or use password." },
      { status: 401 }
    );
  }
}
