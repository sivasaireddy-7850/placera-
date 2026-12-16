import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { getStudentAptitudeOverview } from "@/lib/aptitude";
import AptitudeTopicClient from "@/components/AptitudeTopicClient";
import { ArrowLeft, Lock } from "lucide-react";

export default async function AptitudeTopicPage({
  params,
}: {
  params: { slug: string };
}) {
  const user = await getCurrentUser();
  if (!user) return null;

  const overview = await getStudentAptitudeOverview(user.id);
  const topicMeta = overview.topics.find((t) => t.slug === params.slug);
  if (!topicMeta) notFound();

  if (!topicMeta.unlocked) {
    return (
      <div className="p-8 max-w-3xl mx-auto">
        <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center space-y-4 shadow-sm">
          <div className="w-14 h-14 rounded-2xl bg-slate-100 text-slate-600 flex items-center justify-center mx-auto">
            <Lock className="w-7 h-7" />
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900">{topicMeta.title}</h1>
          <p className="text-sm text-slate-600 max-w-md mx-auto">
            {topicMeta.lockedReason}
          </p>
          <Link
            href="/aptitude"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary-600 text-white text-sm font-bold hover:bg-primary-700"
          >
            <ArrowLeft className="w-4 h-4" />
            Return to Aptitude Topics
          </Link>
        </div>
      </div>
    );
  }

  const fullTopic = await db.aptitudeTopic.findUnique({
    where: { id: topicMeta.id },
    include: {
      questions: {
        orderBy: { id: "asc" },
        select: {
          id: true,
          companyTag: true,
          question: true,
          optionA: true,
          optionB: true,
          optionC: true,
          optionD: true,
          difficulty: true,
        },
      },
    },
  });

  if (!fullTopic) notFound();

  const solvedExamples = JSON.parse(fullTopic.solvedExamples || "[]");
  let deepGuide = null;
  try {
    deepGuide = fullTopic.deepGuideJson ? JSON.parse(fullTopic.deepGuideJson) : null;
  } catch {
    deepGuide = null;
  }

  return (
    <div className="p-4 md:p-8 max-w-6xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <Link
            href="/aptitude"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-primary-600 hover:underline mb-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            All {overview.totalCount} Aptitude Topics
          </Link>
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-md bg-slate-900 text-white text-xs font-bold">
              Topic {fullTopic.order} &bull; {fullTopic.category}
            </span>
            <span className="text-xs font-semibold text-slate-500">
              Asked by: {fullTopic.mncTags}
            </span>
          </div>
          <h1 className="text-2xl md:text-3xl font-black text-slate-900 mt-1.5 tracking-tight">
            {fullTopic.title}
          </h1>
        </div>
      </div>

      <AptitudeTopicClient
        slug={fullTopic.slug}
        formulas={fullTopic.formulas}
        explanation={fullTopic.explanation}
        solvedExamples={solvedExamples}
        deepGuide={deepGuide}
        questions={fullTopic.questions}
        passingPercentage={fullTopic.passingPercentage}
        initialPassed={topicMeta.passed}
        initialBestScore={topicMeta.bestScore}
      />
    </div>
  );
}
