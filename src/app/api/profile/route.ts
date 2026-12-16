import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getSession } from "@/lib/auth";

export async function POST(request: NextRequest) {
  const session = await getSession();
  if (!session || session.role !== "STUDENT") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  const str = (key: string, max = 300) => {
    const val = body[key];
    return typeof val === "string" ? val.trim().slice(0, max) : undefined;
  };

  let avatarData = typeof body.avatarData === "string" ? body.avatarData : undefined;
  if (avatarData !== undefined && avatarData !== "") {
    if (!avatarData.startsWith("data:image/") || avatarData.length > 2_200_000) {
      return NextResponse.json(
        { error: "Profile photo must be a valid image under 1.5 MB." },
        { status: 400 }
      );
    }
  }

  let resumeData = typeof body.resumeData === "string" ? body.resumeData : undefined;
  if (resumeData !== undefined && resumeData !== "") {
    if (!resumeData.startsWith("data:") || resumeData.length > 2_500_000) {
      return NextResponse.json(
        { error: "Resume file must be PDF/DOC/DOCX under 1.8 MB." },
        { status: 400 }
      );
    }
  }

  // Safely sanitize structured JSON arrays if provided
  let projectsJson: string | undefined = undefined;
  if (typeof body.projectsJson === "string") {
    try {
      const parsed = JSON.parse(body.projectsJson);
      if (Array.isArray(parsed)) {
        projectsJson = JSON.stringify(parsed.slice(0, 12));
      }
    } catch {
      return NextResponse.json({ error: "Invalid projects payload." }, { status: 400 });
    }
  }

  let codingProfilesJson: string | undefined = undefined;
  if (typeof body.codingProfilesJson === "string") {
    try {
      const parsed = JSON.parse(body.codingProfilesJson);
      if (Array.isArray(parsed)) {
        codingProfilesJson = JSON.stringify(parsed.slice(0, 8));
      }
    } catch {
      return NextResponse.json({ error: "Invalid coding profiles payload." }, { status: 400 });
    }
  }

  const updateFields = {
    ...(avatarData !== undefined ? { avatarData } : {}),
    ...(resumeData !== undefined ? { resumeData } : {}),
    ...(projectsJson !== undefined ? { projectsJson } : {}),
    ...(codingProfilesJson !== undefined ? { codingProfilesJson } : {}),
    ...(str("firstName") !== undefined ? { firstName: str("firstName", 80) } : {}),
    ...(str("lastName") !== undefined ? { lastName: str("lastName", 80) } : {}),
    ...(str("certificateName") !== undefined ? { certificateName: str("certificateName", 120) } : {}),
    ...(str("gender") !== undefined ? { gender: str("gender", 30) } : {}),
    ...(str("phone") !== undefined ? { phone: str("phone", 30) } : {}),
    ...(str("whatsappNumber") !== undefined ? { whatsappNumber: str("whatsappNumber", 30) } : {}),
    ...(str("preferredLanguage") !== undefined ? { preferredLanguage: str("preferredLanguage", 40) } : {}),
    ...(str("dateOfBirth") !== undefined ? { dateOfBirth: str("dateOfBirth", 20) } : {}),
    ...(str("linkedinUrl") !== undefined ? { linkedinUrl: str("linkedinUrl", 250) } : {}),
    ...(str("githubUrl") !== undefined ? { githubUrl: str("githubUrl", 250) } : {}),
    ...(str("leetcodeUrl") !== undefined ? { leetcodeUrl: str("leetcodeUrl", 250) } : {}),
    ...(str("codechefUrl") !== undefined ? { codechefUrl: str("codechefUrl", 250) } : {}),
    ...(str("hackerrankUrl") !== undefined ? { hackerrankUrl: str("hackerrankUrl", 250) } : {}),
    ...(str("portfolioUrl") !== undefined ? { portfolioUrl: str("portfolioUrl", 250) } : {}),
    ...(str("tenthSchool") !== undefined ? { tenthSchool: str("tenthSchool", 160) } : {}),
    ...(str("tenthBoard") !== undefined ? { tenthBoard: str("tenthBoard", 60) } : {}),
    ...(str("tenthYear") !== undefined ? { tenthYear: str("tenthYear", 10) } : {}),
    ...(str("tenthPercentage") !== undefined ? { tenthPercentage: str("tenthPercentage", 20) } : {}),
    ...(str("interCollege") !== undefined ? { interCollege: str("interCollege", 160) } : {}),
    ...(str("interBoard") !== undefined ? { interBoard: str("interBoard", 80) } : {}),
    ...(str("interYear") !== undefined ? { interYear: str("interYear", 10) } : {}),
    ...(str("interPercentage") !== undefined ? { interPercentage: str("interPercentage", 20) } : {}),
    ...(str("collegeName") !== undefined ? { collegeName: str("collegeName", 160) } : {}),
    ...(str("degreeBranch") !== undefined ? { degreeBranch: str("degreeBranch", 120) } : {}),
    ...(str("graduationYear") !== undefined ? { graduationYear: str("graduationYear", 10) } : {}),
    ...(str("cgpa") !== undefined ? { cgpa: str("cgpa", 20) } : {}),
    ...(str("workExperience") !== undefined ? { workExperience: str("workExperience", 1500) } : {}),
    ...(str("achievements") !== undefined ? { achievements: str("achievements", 1500) } : {}),
    ...(str("guardianName") !== undefined ? { guardianName: str("guardianName", 120) } : {}),
    ...(str("guardianRelation") !== undefined ? { guardianRelation: str("guardianRelation", 40) } : {}),
    ...(str("guardianOccupation") !== undefined ? { guardianOccupation: str("guardianOccupation", 80) } : {}),
    ...(str("guardianPhone") !== undefined ? { guardianPhone: str("guardianPhone", 30) } : {}),
    ...(str("guardianEmail") !== undefined ? { guardianEmail: str("guardianEmail", 120) } : {}),
    ...(str("addressLine1") !== undefined ? { addressLine1: str("addressLine1", 200) } : {}),
    ...(str("addressLine2") !== undefined ? { addressLine2: str("addressLine2", 200) } : {}),
    ...(str("cityStatePin") !== undefined ? { cityStatePin: str("cityStatePin", 140) } : {}),
    ...(str("resumeFileName") !== undefined ? { resumeFileName: str("resumeFileName", 160) } : {}),
  };

  const saved = await db.studentProfile.upsert({
    where: { userId: session.userId },
    update: updateFields,
    create: {
      userId: session.userId,
      ...updateFields,
    },
  });

  if (saved.firstName || saved.lastName) {
    const combinedName = `${saved.firstName} ${saved.lastName}`.trim();
    if (combinedName.length >= 2) {
      await db.user.update({
        where: { id: session.userId },
        data: { name: combinedName },
      });
    }
  }

  return NextResponse.json({ ok: true, profile: saved });
}
