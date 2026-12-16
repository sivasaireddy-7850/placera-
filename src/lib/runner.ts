import { db } from "@/lib/db";

/**
 * The web application never executes learner code. A separately deployed,
 * isolated runner receives a signed internal request and returns a job id.
 */
export async function queuePracticeExecution(submissionId: number) {
  const runnerUrl = process.env.CODE_RUNNER_URL;
  const runnerToken = process.env.CODE_RUNNER_TOKEN;
  if (!runnerUrl || !runnerToken) {
    return { queued: false, error: "Code execution is not configured yet." };
  }

  const submission = await db.practiceSubmission.findUnique({
    where: { id: submissionId },
    include: {
      practice: { include: { testCases: true } },
      languageVersion: { include: { language: true } },
    },
  });
  if (!submission?.languageVersion) return { queued: false, error: "Choose a supported language." };

  const response = await fetch(`${runnerUrl.replace(/\/$/, "")}/jobs`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${runnerToken}` },
    body: JSON.stringify({
      submissionId,
      code: submission.code,
      language: submission.languageVersion.language.slug,
      version: submission.languageVersion.runnerKey,
      timeLimitMs: submission.practice.timeLimitMs,
      memoryLimitMb: submission.practice.memoryLimitMb,
      // This internal service must be deployed separately and must never echo
      // hidden expected outputs in its callback/result.
      testCases: submission.practice.testCases.map((testCase) => ({
        input: testCase.input,
        expectedOutput: testCase.expectedOutput,
        hidden: testCase.isHidden,
      })),
    }),
  });

  if (!response.ok) return { queued: false, error: "Execution service rejected the submission." };
  const payload = (await response.json()) as { jobId?: string };
  if (!payload.jobId) return { queued: false, error: "Execution service returned no job id." };
  await db.practiceSubmission.update({ where: { id: submissionId }, data: { runnerJobId: payload.jobId } });
  return { queued: true, jobId: payload.jobId };
}
