import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function POST(request: NextRequest) {
  const token = request.headers.get("authorization");
  if (!process.env.CODE_RUNNER_CALLBACK_TOKEN || token !== `Bearer ${process.env.CODE_RUNNER_CALLBACK_TOKEN}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const result = await request.json();
  if (!result?.jobId || typeof result.passed !== "boolean") return NextResponse.json({ error: "Invalid result" }, { status: 400 });
  const submission = await db.practiceSubmission.update({
    where: { runnerJobId: result.jobId },
    data: {
      status: result.passed ? "ACCEPTED" : "REJECTED",
      passed: result.passed,
      stdout: typeof result.stdout === "string" ? result.stdout.slice(0, 10000) : null,
      stderr: typeof result.stderr === "string" ? result.stderr.slice(0, 10000) : null,
      feedback: typeof result.message === "string" ? result.message.slice(0, 2000) : null,
      executionTimeMs: Number.isInteger(result.executionTimeMs) ? result.executionTimeMs : null,
      memoryUsedKb: Number.isInteger(result.memoryUsedKb) ? result.memoryUsedKb : null,
      visibleTestsPassed: Number.isInteger(result.visibleTestsPassed) ? result.visibleTestsPassed : 0,
      hiddenTestsPassed: Number.isInteger(result.hiddenTestsPassed) ? result.hiddenTestsPassed : 0,
      totalTests: Number.isInteger(result.totalTests) ? result.totalTests : 0,
      completedAt: new Date(),
    },
  });
  return NextResponse.json({ id: submission.id });
}
