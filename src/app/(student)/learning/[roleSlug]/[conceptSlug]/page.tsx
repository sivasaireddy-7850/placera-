import { db } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import ConceptLearningClient from "@/components/ConceptLearningClient";
import RoleCheckoutCard from "@/components/RoleCheckoutCard";
import {
  checkStudentRoleAccess,
  generateUpiQrDataUrl,
  getPaymentSettings,
  getRolePriceInr,
  getRoleTierLabel,
} from "@/lib/pricing";

export default async function ConceptLearningPage({
  params,
}: {
  params: { roleSlug: string; conceptSlug: string };
}) {
  const session = await getSession();
  if (!session) {
    redirect("/login");
  }
  const userId = session.userId;

  const role = await db.role.findUnique({
    where: { slug: params.roleSlug },
    include: {
      stages: {
        orderBy: { order: "asc" },
        include: {
          concepts: { orderBy: { order: "asc" } },
        },
      },
    },
  });

  if (!role) {
    return <div>Role not found</div>;
  }

  const access = await checkStudentRoleAccess(userId, role.id);
  if (!access.hasAccess) {
    const settings = await getPaymentSettings();
    const priceInr = getRolePriceInr(role);
    const dynamicQrDataUrl = await generateUpiQrDataUrl(
      settings.upiId,
      settings.payeeName,
      priceInr,
      `PLACERA ${role.name}`
    );
    return (
      <div className="p-4 md:p-8">
        <RoleCheckoutCard
          role={{
            id: role.id,
            name: role.name,
            slug: role.slug,
            difficulty: role.difficulty,
            priceInr,
            tierLabel: getRoleTierLabel(role),
          }}
          settings={settings}
          dynamicQrDataUrl={dynamicQrDataUrl}
          latestRequest={access.latestRequest}
          trialExpired
        />
      </div>
    );
  }

  let allConcepts: any[] = [];
  role.stages.forEach((stage) => {
    allConcepts = allConcepts.concat(stage.concepts);
  });

  const currentConceptIndex = allConcepts.findIndex(
    (c) => c.slug === params.conceptSlug
  );
  if (currentConceptIndex === -1) {
    return <div>Concept not found</div>;
  }

  const concept = allConcepts[currentConceptIndex];

  // Check UNLOCK STATUS
  let isUnlocked = false;
  let previousConceptName = null;
  if (currentConceptIndex === 0) {
    isUnlocked = true;
  } else {
    const previousConcept = allConcepts[currentConceptIndex - 1];
    previousConceptName = previousConcept.name;
    const previousProgress = await db.userProgress.findFirst({
      where: { userId, conceptId: previousConcept.id, roleId: role.id },
    });
    if (previousProgress?.isCompleted) {
      isUnlocked = true;
    }
  }

  if (!isUnlocked) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center p-6">
        <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 max-w-md">
          <span className="text-4xl mb-4 block">🔒</span>
          <h2 className="text-xl font-bold text-gray-900 mb-2">Concept Locked</h2>
          <p className="text-gray-600">
            This concept is locked. Complete "{previousConceptName}" to unlock.
          </p>
        </div>
      </div>
    );
  }

  // Fetch full concept details
  const fullConcept = await db.concept.findUnique({
    where: { id: concept.id },
    include: {
      lesson: true,
      mcqs: true,
      practice: { include: { supportedLanguages: { include: { languageVersion: { include: { language: true } } } }, testCases: { where: { isHidden: false }, orderBy: { order: "asc" } } } },
      assignments: true,
    },
  });

  if (!fullConcept) {
    return <div>Concept details not found</div>;
  }

  // SECURITY: Strip correct answers from MCQs before sending to client.
  // The server action submitMCQAttempt fetches answers server-side for grading.
  const safeMcqs = fullConcept.mcqs.map((mcq: any) => ({
    id: mcq.id,
    conceptId: mcq.conceptId,
    question: mcq.question,
    optionA: mcq.optionA,
    optionB: mcq.optionB,
    optionC: mcq.optionC,
    optionD: mcq.optionD,
    difficulty: mcq.difficulty,
    tags: mcq.tags,
    // correctAnswer, explanation, optionExplanations intentionally omitted
  }));
  const safeConcept = { ...fullConcept, mcqs: safeMcqs };

  // Fetch user progress for activities
  const lessonActivity = await db.dailyActivity.findFirst({
    where: { userId, conceptId: concept.id, type: "LESSON" },
  });
  
  const passedMCQ = await db.mCQAttempt.findFirst({
    where: { userId, conceptId: concept.id, passed: true },
  });

  const practiceSubmissions = await db.practiceSubmission.findMany({
    where: {
      userId,
      practiceId: { in: fullConcept.practice.map((p: any) => p.id) },
      passed: true,
    },
  });

  const assignmentSubmissions = await db.assignmentSubmission.findMany({
    where: {
      userId,
      assignmentId: { in: fullConcept.assignments.map((a: any) => a.id) },
      status: "APPROVED",
    },
  });

  const progress = {
    lessonCompleted: !!lessonActivity,
    mcqCompleted: !!passedMCQ,
    practiceCompleted:
      fullConcept.practice.length > 0 &&
      fullConcept.practice.every((p: any) =>
        practiceSubmissions.some((sub: any) => sub.practiceId === p.id)
      ),
    assignmentCompleted:
      fullConcept.assignments.length > 0 &&
      fullConcept.assignments.every((a: any) =>
        assignmentSubmissions.some((sub: any) => sub.assignmentId === a.id)
      ),
  };

  return (
    <div className="max-w-5xl mx-auto py-8 px-4">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">{fullConcept.name}</h1>
      
      <ConceptLearningClient
        concept={safeConcept}
        roleId={String(role.id)}
        roleSlug={params.roleSlug}
        progress={progress}
        nextConceptSlug={
          currentConceptIndex < allConcepts.length - 1
            ? allConcepts[currentConceptIndex + 1].slug
            : null
        }
      />
    </div>
  );
}
