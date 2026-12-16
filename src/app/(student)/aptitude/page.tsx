import { getCurrentUser } from "@/lib/auth";
import { getStudentAptitudeOverview } from "@/lib/aptitude";
import AptitudePaceToggle from "@/components/AptitudePaceToggle";
import AptitudeHubClient from "@/components/AptitudeHubClient";
import { Brain, Sparkles, Trophy } from "lucide-react";

export default async function AptitudeOverviewPage() {
  const user = await getCurrentUser();
  if (!user) return null;

  const { paceMode, topics, completedCount, totalCount } =
    await getStudentAptitudeOverview(user.id);

  const percentage =
    totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto space-y-8">
      <div className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-50 text-primary-700 text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              10–20 Year Top MNC Curriculum ({totalCount} Topics • {topics.reduce((a, t) => a + t.questionCount, 0)} MCQs)
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-3">
              <Brain className="w-7 h-7 text-primary-600 shrink-0" />
              MNC Aptitude &amp; Reasoning Prep
            </h1>
            <p className="text-sm text-slate-600 max-w-2xl">
              Step-by-step shortcuts, solved TCS NQT / Infosys / Wipro / Accenture / Cognizant / Amazon OA / Goldman Sachs examples, company filters, and timed practice quizzes.
            </p>
          </div>

          <div className="flex flex-col sm:items-end gap-2.5">
            <AptitudePaceToggle initialMode={paceMode} />
            <p className="text-xs text-slate-500">
              {paceMode === "MASTERY"
                ? "Mastery Unlock: Score 60%+ to immediately unlock the next topic."
                : "Daily Pace: 1 new topic unlocks per calendar day after passing today's topic."}
            </p>
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex-1">
            <div className="flex justify-between text-xs font-bold text-slate-700 mb-1.5">
              <span>Overall Aptitude Readiness</span>
              <span>
                {completedCount} / {totalCount} Topics Mastered ({percentage}%)
              </span>
            </div>
            <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-primary-600 rounded-full transition-all"
                style={{ width: `${percentage}%` }}
              />
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-600 bg-slate-50 px-3.5 py-2 rounded-xl border border-slate-200">
            <Trophy className="w-4 h-4 text-amber-500" />
            Pass cutoff: 60% per topic
          </div>
        </div>
      </div>

      <AptitudeHubClient topics={topics} />
    </div>
  );
}
