import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { analyzeResumeAts, extractTextFromUpload } from "@/lib/ats-analyzer";

export async function GET() {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const scans = await db.atsScan.findMany({
    where: { userId: session.userId },
    orderBy: { createdAt: "desc" },
    take: 15,
  });

  return NextResponse.json({ scans });
}

export async function POST(request: NextRequest) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file") as File | null;
    const pastedText = String(formData.get("resumeText") || "").trim();
    const roleSlug = String(formData.get("roleSlug") || "").trim();
    const jobDescription = String(formData.get("jobDescription") || "").trim();

    let resumeText = pastedText;
    let fileName = "Pasted Resume Text";

    if (file && file.size > 0) {
      if (file.size > 5 * 1024 * 1024) {
        return NextResponse.json(
          { error: "File exceeds 5 MB limit. Please upload a smaller resume." },
          { status: 400 }
        );
      }
      fileName = file.name;
      resumeText = await extractTextFromUpload(file);
    }

    if (!resumeText || resumeText.trim().length < 40) {
      return NextResponse.json(
        {
          error:
            "Could not extract readable text (minimum 40 characters). If using a scanned image PDF, export as text-based PDF or paste your resume text directly.",
        },
        { status: 400 }
      );
    }

    let roleName = "General Software & Placement";
    let roleSkills = "JavaScript, TypeScript, Python, Java, SQL, Git, Data Structures, Algorithms, REST API";
    let validRoleSlug: string | null = null;

    if (roleSlug) {
      const role = await db.role.findUnique({
        where: { slug: roleSlug },
        select: { slug: true, name: true, skills: true },
      });
      if (role) {
        validRoleSlug = role.slug;
        roleName = role.name;
        roleSkills = role.skills;
      }
    }

    const analysis = analyzeResumeAts(resumeText, roleName, roleSkills, jobDescription);

    const saved = await db.atsScan.create({
      data: {
        userId: session.userId,
        roleSlug: validRoleSlug,
        roleName,
        fileName,
        overallScore: analysis.overallScore,
        keywordScore: analysis.keywordScore,
        sectionScore: analysis.sectionScore,
        impactScore: analysis.impactScore,
        matchedKeywords: JSON.stringify(analysis.matchedKeywords),
        missingKeywords: JSON.stringify(analysis.missingKeywords),
        suggestions: JSON.stringify(analysis.suggestions),
      },
    });

    return NextResponse.json({
      scan: saved,
      analysis,
      roleName,
      extractedText: resumeText,
    });
  } catch (err: any) {
    console.error("ATS analyze error:", err);
    return NextResponse.json(
      { error: err?.message || "Failed to analyze resume." },
      { status: 400 }
    );
  }
}
