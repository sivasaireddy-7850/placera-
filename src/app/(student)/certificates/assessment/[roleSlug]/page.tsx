import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import AssessmentClient, {
  ExamCodingProblem,
  ExamMcqItem,
} from "./AssessmentClient";

export const dynamic = "force-dynamic";

export default async function AssessmentPage({
  params,
}: {
  params: { roleSlug: string };
}) {
  const user = await getCurrentUser();
  if (!user) return null;

  const role = await db.role.findUnique({
    where: { slug: params.roleSlug },
    include: {
      stages: {
        orderBy: { order: "asc" },
        include: {
          concepts: {
            orderBy: { order: "asc" },
            include: {
              mcqs: { orderBy: { id: "asc" } },
              practice: {
                include: {
                  testCases: {
                    where: { isHidden: false },
                    orderBy: { order: "asc" },
                  },
                },
              },
            },
          },
        },
      },
    },
  });

  if (!role) {
    return (
      <div className="p-8 max-w-3xl mx-auto text-center">
        <h1 className="text-2xl font-bold text-slate-900">Role not found</h1>
      </div>
    );
  }

  let assessment = await db.assessment.findFirst({
    where: { roleId: role.id },
    include: { questions: { orderBy: { id: "asc" } } },
  });

  if (!assessment) {
    assessment = await db.assessment.create({
      data: {
        roleId: role.id,
        title: `${role.name} — Final Proctored Certification Exam`,
        description:
          "2-hour webcam-proctored certification exam with 50 MCQs and 3 coding problems.",
        passingPercentage: 60,
      },
      include: { questions: true },
    });
  }

  // Build up to 50 safe MCQs (correctAnswer & explanation stripped!)
  const mcqList: ExamMcqItem[] = [];
  const seenText = new Set<string>();

  const pushSafeMcq = (item: ExamMcqItem) => {
    if (mcqList.length >= 50) return;
    const norm = item.question.trim().toLowerCase();
    if (seenText.has(norm)) return;
    seenText.add(norm);
    mcqList.push(item);
  };

  for (const q of assessment.questions) {
    pushSafeMcq({
      key: `AQ_${q.id}`,
      topicLabel: "Core Assessment",
      question: q.question,
      optionA: q.optionA,
      optionB: q.optionB,
      optionC: q.optionC,
      optionD: q.optionD,
    });
  }

  for (const st of role.stages) {
    for (const c of st.concepts) {
      for (const m of c.mcqs) {
        pushSafeMcq({
          key: `MCQ_${m.id}`,
          topicLabel: c.name,
          question: m.question,
          optionA: m.optionA,
          optionB: m.optionB,
          optionC: m.optionC,
          optionD: m.optionD,
        });
      }
    }
  }

  if (mcqList.length < 50) {
    const extraAptitude = await db.aptitudeQuestion.findMany({
      take: 30,
      orderBy: { id: "asc" },
      include: { topic: { select: { title: true } } },
    });
    for (const a of extraAptitude) {
      pushSafeMcq({
        key: `APT_${a.id}`,
        topicLabel: `Analytical • ${a.topic.title}`,
        question: a.question,
        optionA: a.optionA,
        optionB: a.optionB,
        optionC: a.optionC,
        optionD: a.optionD,
      });
    }
  }

  if (mcqList.length < 50) {
    const extraRoleMcqs = await db.mCQ.findMany({
      take: 40,
      orderBy: { id: "asc" },
      include: { concept: { select: { name: true } } },
    });
    for (const m of extraRoleMcqs) {
      pushSafeMcq({
        key: `MCQ_${m.id}`,
        topicLabel: `Technical • ${m.concept.name}`,
        question: m.question,
        optionA: m.optionA,
        optionB: m.optionB,
        optionC: m.optionC,
        optionD: m.optionD,
      });
    }
  }

  // Build 3 Coding Problems (role-specific first, topped up from foundational coding bank)
  const codingList: ExamCodingProblem[] = [];
  const seenPracIds = new Set<number>();

  const pushPractice = (p: any) => {
    if (codingList.length >= 3 || seenPracIds.has(p.id)) return;
    seenPracIds.add(p.id);
    codingList.push({
      id: p.id,
      title: p.title,
      difficulty: p.difficulty,
      topic: p.topic,
      description: p.description,
      input: p.input,
      output: p.output,
      examples: p.examples,
      constraints: p.constraints,
      visibleTests: (p.testCases || []).map((tc: any) => ({
        input: tc.input,
        expectedOutput: tc.expectedOutput,
      })),
    });
  };

  for (const st of role.stages) {
    for (const c of st.concepts) {
      for (const p of c.practice) {
        pushPractice(p);
      }
    }
  }

  if (codingList.length < 3) {
    const fallbackPractice = await db.practice.findMany({
      where: { sourceType: { not: "EXTERNAL_RESOURCE" } },
      take: 6,
      orderBy: { id: "asc" },
      include: {
        testCases: {
          where: { isHidden: false },
          orderBy: { order: "asc" },
        },
      },
    });
    for (const p of fallbackPractice) {
      pushPractice(p);
    }
  }

  return (
    <div className="p-4 md:p-6 max-w-7xl mx-auto">
      <AssessmentClient
        roleId={role.id}
        roleName={role.name}
        assessmentId={assessment.id}
        passingPercentage={Math.min(assessment.passingPercentage, 60)}
        mcqs={mcqList}
        codingProblems={codingList}
      />
    </div>
  );
}
