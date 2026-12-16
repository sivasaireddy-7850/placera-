import { db } from "@/lib/db";

export interface MockInterviewQuestion {
  id: string;
  round: "Technical" | "Scenario & Design" | "HR & Behavioral";
  topicTag: string;
  question: string;
  followUpQuestion: string;
  focusAreas: string[];
  modelAnswer: string;
}

const HR_STAR_QUESTIONS: MockInterviewQuestion[] = [
  {
    id: "hr-1",
    round: "HR & Behavioral",
    topicTag: "Introduction & Career Pitch",
    question:
      "Walk me through your background, strongest project, and why you are targeting this role.",
    followUpQuestion:
      "Follow-up Probe: If you had 2 more weeks on that flagship project, what bottleneck would you redesign first?",
    focusAreas: [
      "Keep under 90 seconds: Education -> Core Tech Stack -> Top Project Outcome -> Target Role alignment",
      "Mention at least 1 quantified engineering metric or real bug/tradeoff you solved",
      "Avoid reading your resume line-by-line",
    ],
    modelAnswer:
      "I am a final-year engineering graduate specializing in full-stack systems and problem solving. My strongest project is an end-to-end placement & analytics platform where I designed normalized database schemas, protected APIs with JWT auth, and reduced query overhead using indexed lookups. I am targeting this role because it blends production engineering rigor with measurable user impact.",
  },
  {
    id: "hr-2",
    round: "HR & Behavioral",
    topicTag: "Debugging Under Pressure (STAR)",
    question:
      "Tell me about a time a critical feature or deployment broke close to a deadline. How did you diagnose and fix it?",
    followUpQuestion:
      "Follow-up Probe: What automated guardrail or test did you add afterward so that failure class never recurred?",
    focusAreas: [
      "Situation & Task: state the exact deadline and failure symptom",
      "Action: explain how you reproduced logs, isolated root cause, and prevented regression",
      "Result: share what stabilized and what process check you added afterward",
    ],
    modelAnswer:
      "Situation: Two hours before our project demo, authenticated routes failed with intermittent 500 errors. Action: I isolated recent middleware changes, checked server logs, reproduced the missing environment guard locally, and added automated verification checks before pushing the fix. Result: The system ran reliably across all demo flows with zero downtime.",
  },
  {
    id: "hr-3",
    round: "HR & Behavioral",
    topicTag: "Ownership & Teamwork (STAR)",
    question:
      "Describe a disagreement you had with a teammate on a technical approach or priority. How did you resolve it?",
    followUpQuestion:
      "Follow-up Probe: What would you have done differently if the benchmark showed your preferred option was slower?",
    focusAreas: [
      "Focus on objective trade-offs (latency, maintainability, delivery risk) rather than ego",
      "Show how you listened, prototyped or benchmarked options, and aligned on a decision",
    ],
    modelAnswer:
      "On a team project, a teammate wanted to store unstructured blobs while I preferred normalized relational tables for integrity checks. Instead of debating abstractly, I mapped out the query patterns and foreign-key requirements side-by-side. Seeing how relational constraints eliminated duplicate validation code, we agreed on the normalized schema and finished integration a day early.",
  },
  {
    id: "hr-4",
    round: "HR & Behavioral",
    topicTag: "Learning Agility",
    question:
      "What is a complex technical concept you learned recently on your own, and how did you apply it?",
    followUpQuestion:
      "Follow-up Probe: Where did you hit a wall while learning it, and how did you verify your mental model?",
    focusAreas: [
      "Name the specific concept, documentation/practice strategy, and concrete artifact you built",
      "Explain why it matters in production beyond toy tutorials",
    ],
    modelAnswer:
      "I recently taught myself WebAuthn biometric passkeys and ATS parsing pipelines. After reading the protocol specifications, I built server-side challenge storage with replay protection and verified end-to-end registration/authentication in a live web app.",
  },
];

export async function generateRoleMockQuestions(
  roleSlug: string,
  roundType: "TECHNICAL" | "HR_BEHAVIORAL" | "FULL_MOCK",
  companyStyle: "FAANG" | "PRODUCT" | "MNC_CAMPUS" = "PRODUCT"
): Promise<{ roleName: string; roleSlug: string; questions: MockInterviewQuestion[] }> {
  const role = await db.role.findUnique({
    where: { slug: roleSlug },
    include: {
      stages: {
        orderBy: { order: "asc" },
        include: {
          concepts: {
            orderBy: { order: "asc" },
            include: {
              lesson: {
                select: {
                  whyItIsUsed: true,
                  explanation: true,
                  summary: true,
                  interviewPoints: true,
                },
              },
            },
          },
        },
      },
    },
  });

  if (!role) {
    return {
      roleName: "Software Engineer (SDE)",
      roleSlug: "software-engineer-sde",
      questions: HR_STAR_QUESTIONS,
    };
  }

  const allConcepts = role.stages.flatMap((st) =>
    st.concepts.map((c) => ({ ...c, stageTitle: st.name }))
  );

  // Sample evenly across Beginner, Intermediate, and Advanced stages
  const pickedConcepts: typeof allConcepts = [];
  if (allConcepts.length > 0) {
    const indices = [
      0,
      Math.floor(allConcepts.length / 3),
      Math.floor((allConcepts.length * 2) / 3),
      allConcepts.length - 1,
    ];
    const used = new Set<number>();
    for (const idx of indices) {
      if (!used.has(idx) && allConcepts[idx]) {
        used.add(idx);
        pickedConcepts.push(allConcepts[idx]);
      }
    }
  }

  const technicalQuestions: MockInterviewQuestion[] = pickedConcepts.map((c, idx) => {
    const lesson = c.lesson;
    const rawInterview = lesson?.interviewPoints?.trim();
    const rawImportant = lesson?.summary?.trim();
    const hintLines = [rawInterview, rawImportant, lesson?.whyItIsUsed]
      .filter(Boolean)
      .join("\n")
      .split("\n")
      .map((l) => l.replace(/^[-•*\d.)\s]+/, "").trim())
      .filter((l) => l.length > 10)
      .slice(0, 3);

    const modelText = [
      lesson?.whyItIsUsed ? `Why it matters: ${lesson.whyItIsUsed.split("\n")[0]}` : "",
      lesson?.explanation ? `Core mechanism: ${lesson.explanation.split("\n")[0]}` : "",
      rawInterview ? `Interview edge: ${rawInterview.split("\n")[0]}` : "",
    ]
      .filter(Boolean)
      .join(" ");

    return {
      id: `tech-${c.id}-${idx}`,
      round: idx >= 2 ? "Scenario & Design" : "Technical",
      topicTag: `${c.stageTitle} • ${c.name}`,
      question:
        companyStyle === "FAANG"
          ? `[FAANG Bar] At 10M+ requests/day for a ${role.name} system, how would you design "${c.name}", quantify latency/memory trade-offs, and mitigate failure modes?`
          : companyStyle === "MNC_CAMPUS"
          ? `[Campus MNC Drive] Explain "${c.name}" clearly with a practical example and common interview mistakes as expected for a ${role.name}.`
          : idx >= 2
          ? `In a production ${role.name} system, how would you design or troubleshoot "${c.name}" while avoiding common edge-case pitfalls?`
          : `Explain "${c.name}" clearly as you would to a senior ${role.name} interviewer: why is it used, how does it work internally, and when would you avoid it?`,
      followUpQuestion: `Follow-up Probe: What monitoring metric or test case proves "${c.name}" is working reliably under load or invalid inputs?`,
      focusAreas:
        hintLines.length > 0
          ? hintLines
          : [
              `Define ${c.name} clearly in under 30 seconds`,
              "Explain real-world engineering trade-offs and edge cases",
              `Give a concrete example from a ${role.name} project`,
            ],
      modelAnswer:
        modelText ||
        `${c.name} is an essential building block in ${role.name} workflows (${c.stageTitle}). A strong answer explains the underlying mechanism, cites concrete failure modes or complexity trade-offs, and connects it to a real implementation.`,
    };
  });

  if (roundType === "HR_BEHAVIORAL") {
    return {
      roleName: role.name,
      roleSlug: role.slug,
      questions: HR_STAR_QUESTIONS,
    };
  }

  if (roundType === "TECHNICAL") {
    return {
      roleName: role.name,
      roleSlug: role.slug,
      questions: technicalQuestions.length > 0 ? technicalQuestions : HR_STAR_QUESTIONS.slice(0, 3),
    };
  }

  // FULL_MOCK: blend 4 technical + 2 HR STAR questions
  return {
    roleName: role.name,
    roleSlug: role.slug,
    questions: [...technicalQuestions.slice(0, 4), ...HR_STAR_QUESTIONS.slice(0, 2)],
  };
}
