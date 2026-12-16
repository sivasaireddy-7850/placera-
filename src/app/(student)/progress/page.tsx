import Link from "next/link";
import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { getStudentProgressDashboard } from "@/lib/xp";
import {
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  Code2,
  Flame,
  Lock,
  Sparkles,
  Trophy,
  Zap,
} from "lucide-react";

export const dynamic = "force-dynamic";

export default async function StudentProgressPage() {
  const user = await getCurrentUser();
  if (!user) return null;

  const data = await getStudentProgressDashboard(user.id);

  // Fetch active role stage & concept completion breakdown for the clean bottom section
  const activeRole = data.user?.currentRoleId
    ? await db.role.findUnique({
        where: { id: data.user.currentRoleId },
        include: {
          stages: {
            where: { isPublished: true },
            orderBy: { order: "asc" },
            include: {
              concepts: {
                where: { isPublished: true },
                orderBy: { order: "asc" },
                select: { id: true, name: true, slug: true },
              },
            },
          },
        },
      })
    : null;

  const completedConceptIds = new Set(
    (
      await db.userProgress.findMany({
        where: { userId: user.id, isCompleted: true },
        select: { conceptId: true },
      })
    ).map((p) => p.conceptId)
  );

  const circleRadius = 52;
  const circumference = 2 * Math.PI * circleRadius;
  const strokeDashoffset = circumference - (data.completionPct / 100) * circumference;

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">
            My Learning Progress
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Track completed roadmap units, coding practice, MNC aptitude mastery, and earned certificates.
          </p>
        </div>
        <Link
          href="/certificates"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-xs font-bold shadow-sm self-start"
        >
          <Sparkles className="w-4 h-4" />
          Placement Readiness: {data.readinessScore}% &bull; Certificates &rarr;
        </Link>
      </div>

      {/* Key Metrics Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex items-center gap-4">
          <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Units Completed</p>
            <p className="text-xl font-black text-slate-900">
              {data.unitsCompleted}/{data.roleConceptsTotal}
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex items-center gap-4">
          <div className="w-11 h-11 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
            <Code2 className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Problems Solved</p>
            <p className="text-xl font-black text-slate-900">{data.problemsSolved}</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex items-center gap-4">
          <div className="w-11 h-11 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center shrink-0">
            <Zap className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Aptitude Mastered</p>
            <p className="text-xl font-black text-slate-900">{data.aptitudePassedCount}/20</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex items-center gap-4">
          <div className="w-11 h-11 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Certificates Earned</p>
            <p className="text-xl font-black text-slate-900">{data.certificatesEarned}</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex items-center gap-4">
          <div className="w-11 h-11 rounded-xl bg-yellow-50 text-yellow-600 flex items-center justify-center shrink-0">
            <Trophy className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Total Study Points</p>
            <p className="text-xl font-black text-slate-900">{data.totalXp.toLocaleString()}</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex items-center gap-4">
          <div className="w-11 h-11 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center shrink-0">
            <Flame className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Longest Streak</p>
            <p className="text-xl font-black text-slate-900">{data.longestStreak} days</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex items-center gap-4 lg:col-span-2">
          <div className="w-11 h-11 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center shrink-0">
            <Calendar className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Events &amp; Hackathons Joined</p>
            <p className="text-xl font-black text-slate-900">{data.eventsAttended}</p>
          </div>
        </div>
      </div>

      {/* Completion Ring + Active Role Topic Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col justify-between">
          <h2 className="text-base font-extrabold text-slate-900">Completion Status</h2>
          <div className="flex items-center justify-center gap-6 py-6">
            <div className="relative w-32 h-32 flex items-center justify-center">
              <svg className="w-32 h-32 -rotate-90" viewBox="0 0 120 120">
                <circle
                  cx="60"
                  cy="60"
                  r={circleRadius}
                  stroke="#e2e8f0"
                  strokeWidth="10"
                  fill="none"
                />
                <circle
                  cx="60"
                  cy="60"
                  r={circleRadius}
                  stroke="#0284c7"
                  strokeWidth="10"
                  strokeLinecap="round"
                  fill="none"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                />
              </svg>
              <span className="absolute text-2xl font-black text-slate-900">
                {data.completionPct}%
              </span>
            </div>

            <div className="space-y-2 text-xs">
              <div>
                <p className="text-slate-500">Units Completed</p>
                <p className="text-lg font-extrabold text-primary-600">{data.unitsCompleted}</p>
              </div>
              <div>
                <p className="text-slate-500">Active Role Total</p>
                <p className="text-lg font-extrabold text-slate-800">{data.roleConceptsTotal}</p>
              </div>
            </div>
          </div>
          <p className="text-xs text-slate-500 text-center">
            Placement Readiness Index: <strong className="text-slate-900">{data.readinessScore}%</strong>
          </p>
        </div>

        <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-extrabold text-slate-900">
                {activeRole ? `${activeRole.name} — Topic Certificate Readiness` : "Active Career Track Progress"}
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Complete any topic to unlock its Topic Certificate, or finish all topics for the 2-Hour Final Role Exam.
              </p>
            </div>
            <Link
              href="/certificates"
              className="inline-flex items-center gap-1 text-xs font-bold text-primary-600 hover:underline shrink-0"
            >
              Certificates Portal <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {!activeRole ? (
            <div className="py-8 text-center">
              <p className="text-sm text-slate-500">No active career role selected yet.</p>
              <Link
                href="/roles"
                className="inline-block mt-3 px-4 py-2 rounded-xl bg-primary-600 text-white text-xs font-bold"
              >
                Explore 30 Career Roadmaps
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {activeRole.stages.map((st) => {
                const doneCount = st.concepts.filter((c) => completedConceptIds.has(c.id)).length;
                return (
                  <div key={st.id} className="rounded-xl border border-slate-200 p-4 bg-slate-50/50 space-y-2.5">
                    <div className="flex items-center justify-between text-xs font-extrabold text-slate-800">
                      <span>{st.name}</span>
                      <span className="text-primary-700">
                        {doneCount}/{st.concepts.length} Topics Done
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {st.concepts.map((c) => {
                        const done = completedConceptIds.has(c.id);
                        return (
                          <Link
                            key={c.id}
                            href={`/learning/${activeRole.slug}/${c.slug}`}
                            className={`px-3 py-2 rounded-lg border text-xs font-semibold flex items-center justify-between gap-2 transition-colors ${
                              done
                                ? "bg-emerald-50 border-emerald-200 text-emerald-900"
                                : "bg-white border-slate-200 text-slate-700 hover:border-primary-400"
                            }`}
                          >
                            <span className="truncate">{c.name}</span>
                            {done ? (
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                            ) : (
                              <Lock className="w-3.5 h-3.5 text-slate-300 shrink-0" />
                            )}
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
