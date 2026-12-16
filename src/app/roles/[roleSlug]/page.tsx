import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { redirect } from "next/navigation";
import Link from "next/link";
import { getRolePriceInr } from "@/lib/pricing";
import {
  CheckCircle2,
  PlayCircle,
  Lock,
  BookOpen,
  ChevronRight,
  Award,
  BrainCircuit,
  Code2,
  FileEdit,
  ChevronDown,
} from "lucide-react";

export const dynamic = "force-dynamic";

export default async function RoleRoadmapPage({
  params,
}: {
  params: { roleSlug: string };
}) {
  const user = await getCurrentUser();
  const { roleSlug } = params;

  // Fetch the role, its stages, and concepts in order
  const role = await db.role.findUnique({
    where: { slug: roleSlug },
    include: {
      stages: {
        where: { isPublished: true },
        orderBy: { order: "asc" },
        include: {
          concepts: {
            where: { isPublished: true, moduleId: null },
            orderBy: { order: "asc" },
          },
          modules: {
            where: { isPublished: true },
            orderBy: { order: "asc" },
            include: {
              concepts: {
                where: { isPublished: true },
                orderBy: { order: "asc" },
              },
            },
          },
        },
      },
    },
  });

  if (!role) {
    return (
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <div className="flex-grow flex flex-col items-center justify-center py-20">
          <h2 className="text-2xl font-bold text-slate-800">Role Not Found</h2>
          <Link href="/roles" className="mt-4 text-primary-600 font-bold hover:underline">
            Back to Roadmaps
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  // Get student progress records for this role (empty in public preview mode)
  const progresses = user
    ? await db.userProgress.findMany({
        where: { userId: user.id, roleId: role.id },
      })
    : [];

  // Flatten all concepts of the role
  const allConcepts = role.stages.flatMap((s) => [
    ...s.concepts,
    ...s.modules.flatMap((m) => m.concepts),
  ]);

  // Helper to check concept status
  const getConceptStatus = (conceptId: number) => {
    if (!user) return "PREVIEW";
    const progress = progresses.find((p) => p.conceptId === conceptId);

    if (progress?.isCompleted) return "COMPLETED";

    const conceptIdx = allConcepts.findIndex((c) => c.id === conceptId);
    if (conceptIdx === 0) return "UNLOCKED";

    const predecessor = allConcepts[conceptIdx - 1];
    const predecessorProgress = progresses.find(
      (p) => p.conceptId === predecessor.id
    );

    if (predecessorProgress?.isCompleted) return "UNLOCKED";
    return "LOCKED";
  };

  // Calculate stats
  const completedCount = progresses.filter((p) => p.isCompleted).length;
  const progressPercent =
    allConcepts.length > 0
      ? Math.round((completedCount / allConcepts.length) * 100)
      : 0;

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-grow max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
        {/* Breadcrumbs */}
        <nav className="flex items-center space-x-2 text-xs font-semibold text-slate-400 mb-6 uppercase tracking-wider">
          <Link href="/dashboard" className="hover:text-primary-600">
            Dashboard
          </Link>
          <ChevronRight className="h-3 w-3" />
          <Link href="/roles" className="hover:text-primary-600">
            Roadmaps
          </Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-slate-600">{role.name}</span>
        </nav>

        {/* Header card */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 md:p-8 mb-10">
          <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
            <div>
              <span className="bg-primary-50 text-primary-700 text-xs font-bold px-2.5 py-1 rounded-full border border-primary-100 uppercase">
                {role.category}
              </span>
              <h1 className="text-3xl font-extrabold text-slate-900 mt-3">
                {role.name}
              </h1>
              <p className="text-slate-600 text-sm mt-2 max-w-3xl">
                {role.description}
              </p>
            </div>
            {!user ? (
              <Link
                href="/login"
                className="bg-primary-600 text-white hover:bg-primary-700 px-6 py-3 rounded-xl text-sm font-bold shadow-md transition-all whitespace-nowrap text-center"
              >
                Sign In to Start Learning
              </Link>
            ) : user.currentRoleId !== role.id ? (
              <form
                action={async () => {
                  "use server";
                  const { startRoleAction } = await import(
                    "@/app/actions/roles"
                  );
                  await startRoleAction(role.id);
                }}
              >
                <button
                  type="submit"
                  className="bg-primary-600 text-white hover:bg-primary-700 px-6 py-3 rounded-xl text-sm font-bold shadow-md transition-all whitespace-nowrap"
                >
                  Enroll in Roadmap
                </button>
              </form>
            ) : null}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-8 pt-6 border-t border-slate-100 text-center md:text-left">
            <div>
              <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
                Difficulty
              </span>
              <p className="text-sm font-bold text-slate-700 mt-1">
                {role.difficulty}
              </p>
            </div>
              <div>
              <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
                Plan &amp; Fee
              </span>
              <p className="text-sm font-bold text-emerald-700 mt-1">
                10 Days Free • ₹{getRolePriceInr(role).toLocaleString("en-IN")}
              </p>
            </div>
            <div>
              <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
                Duration
              </span>
              <p className="text-sm font-bold text-slate-700 mt-1">
                {role.estimatedTime}
              </p>
            </div>
            <div>
              <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
                Sections
              </span>
              <p className="text-sm font-bold text-slate-700 mt-1">
                {role.stages.length}
              </p>
            </div>
            <div>
              <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
                Topics
              </span>
              <p className="text-sm font-bold text-slate-700 mt-1">
                {allConcepts.length}
              </p>
            </div>
            <div>
              <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
                Progress
              </span>
              <div className="mt-1 flex items-center gap-2">
                <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary-500 rounded-full transition-all"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
                <span className="text-xs font-bold text-slate-600">
                  {progressPercent}%
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Roadmap Stages */}
        <div className="space-y-10">
          {role.stages.map((stage, sIdx) => {
            const stageConcepts = [
              ...stage.concepts,
              ...stage.modules.flatMap((m) => m.concepts),
            ];
            const stageCompleted = stageConcepts.filter((c) =>
              progresses.find(
                (p) => p.conceptId === c.id && p.isCompleted
              )
            ).length;
            const stagePercent =
              stageConcepts.length > 0
                ? Math.round((stageCompleted / stageConcepts.length) * 100)
                : 0;

            return (
              <div key={stage.id} className="relative">
                {/* Stage Header */}
                <div className="bg-slate-900 text-white px-6 py-4 rounded-xl shadow-sm mb-1">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
                    <div>
                      <span className="text-xs font-semibold text-primary-400">
                        Section {sIdx + 1}
                      </span>
                      <h3 className="font-bold text-base md:text-lg">
                        {stage.name}
                      </h3>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-slate-400">
                        {stageCompleted}/{stageConcepts.length} topics
                      </span>
                      <div className="w-20 h-1.5 bg-slate-700 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-primary-400 rounded-full transition-all"
                          style={{ width: `${stagePercent}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Concepts List */}
                <div className="space-y-3 pl-5 border-l-2 border-slate-200 ml-5 pt-4 pb-2 relative">
                  {stageConcepts.map((concept) => {
                    const status = getConceptStatus(concept.id);
                    const isCompleted = status === "COMPLETED";
                    const isUnlocked = status === "UNLOCKED";
                    const isLocked = status === "LOCKED";

                    return (
                      <div key={concept.id} className="relative group">
                        {/* Timeline dot */}
                        <div
                          className={`absolute -left-[25px] top-1/2 -translate-y-1/2 h-4 w-4 rounded-full border-2 z-10 ${
                            isCompleted
                              ? "bg-emerald-500 border-emerald-500"
                              : isUnlocked
                              ? "bg-white border-primary-500"
                              : "bg-slate-200 border-slate-200"
                          }`}
                        />

                        <div
                          className={`p-4 rounded-xl border transition-all ${
                            isCompleted
                              ? "bg-emerald-50/30 border-emerald-100 hover:border-emerald-200"
                              : isUnlocked
                              ? "bg-white border-primary-100 hover:border-primary-200 hover:shadow-sm"
                              : status === "PREVIEW"
                              ? "bg-white border-slate-200"
                              : "bg-slate-50 border-slate-100 opacity-60"
                          }`}
                        >
                          <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3">
                            <div className="flex items-center space-x-3">
                              {isCompleted ? (
                                <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />
                              ) : isUnlocked || status === "PREVIEW" ? (
                                <PlayCircle className="h-5 w-5 text-primary-600 shrink-0" />
                              ) : (
                                <Lock className="h-5 w-5 text-slate-400 shrink-0" />
                              )}
                              <div>
                                <h4 className="font-bold text-slate-800 text-sm md:text-base">
                                  {concept.name}
                                </h4>
                                {/* Requirement badges */}
                                <div className="flex items-center gap-1.5 mt-1">
                                  {concept.reqLesson && (
                                    <span className="inline-flex items-center gap-0.5 text-[10px] font-semibold text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded">
                                      <BookOpen className="h-2.5 w-2.5" />
                                      Lesson
                                    </span>
                                  )}
                                  {concept.reqMCQ && (
                                    <span className="inline-flex items-center gap-0.5 text-[10px] font-semibold text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded">
                                      <BrainCircuit className="h-2.5 w-2.5" />
                                      Quiz
                                    </span>
                                  )}
                                  {concept.reqPractice && (
                                    <span className="inline-flex items-center gap-0.5 text-[10px] font-semibold text-blue-400 bg-blue-50 px-1.5 py-0.5 rounded">
                                      <Code2 className="h-2.5 w-2.5" />
                                      Code
                                    </span>
                                  )}
                                  {concept.reqAssignment && (
                                    <span className="inline-flex items-center gap-0.5 text-[10px] font-semibold text-amber-400 bg-amber-50 px-1.5 py-0.5 rounded">
                                      <FileEdit className="h-2.5 w-2.5" />
                                      Assignment
                                    </span>
                                  )}
                                </div>
                              </div>
                            </div>

                            <div className="ml-8 sm:ml-0">
                              {status === "PREVIEW" ? (
                                <Link
                                  href="/login"
                                  className="text-xs font-semibold px-3 py-1.5 rounded-lg border border-slate-200 text-slate-600 bg-white hover:border-primary-300 hover:text-primary-600 transition-colors"
                                >
                                  Sign in to Start
                                </Link>
                              ) : isLocked ? (
                                <span className="text-xs text-slate-400 font-semibold flex items-center space-x-1">
                                  <Lock className="h-3 w-3" />
                                  <span>Locked</span>
                                </span>
                              ) : (
                                <Link
                                  href={`/learning/${role.slug}/${concept.slug}`}
                                  className={`text-xs font-bold px-4 py-2 rounded-lg border transition-all block text-center ${
                                    isCompleted
                                      ? "text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border-emerald-200"
                                      : "text-primary-700 bg-primary-50 hover:bg-primary-100 border-primary-200"
                                  }`}
                                >
                                  {isCompleted ? "Review" : "Start Learning"}
                                </Link>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}

                  {/* Module sections (if any modules exist) */}
                  {stage.modules.length > 0 &&
                    stage.modules.map((module) => (
                      <details
                        key={module.id}
                        className="rounded-xl border border-primary-100 bg-primary-50/30 p-4"
                      >
                        <summary className="cursor-pointer font-bold text-slate-800 flex items-center gap-2">
                          <ChevronDown className="h-4 w-4 text-primary-500" />
                          Module: {module.name}
                          <span className="ml-2 text-xs font-normal text-slate-500">
                            {module.concepts.length} topics
                          </span>
                        </summary>
                        {module.description && (
                          <p className="mt-2 text-sm text-slate-600">
                            {module.description}
                          </p>
                        )}
                      </details>
                    ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Final Capstone & Certificate trigger */}
        {allConcepts.length > 0 &&
          completedCount === allConcepts.length && (
            <div className="mt-16 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-2xl p-6 md:p-8 shadow-md text-center">
              <Award className="h-12 w-12 mx-auto mb-4" />
              <h2 className="text-2xl font-extrabold">
                Roadmap Fully Completed!
              </h2>
              <p className="mt-2 text-emerald-100 max-w-lg mx-auto text-sm">
                You have completed all curriculum topics. Pass the final readiness
                assessment to unlock and download your verified certificate.
              </p>
              <div className="mt-6 flex justify-center space-x-4 flex-wrap gap-y-2">
                <Link
                  href="/certificates"
                  className="bg-white text-emerald-700 hover:bg-slate-100 px-6 py-2.5 rounded-xl text-sm font-bold shadow-sm transition-all"
                >
                  Go to Certificate Portal
                </Link>
              </div>
            </div>
          )}
      </main>

      <Footer />
    </div>
  );
}
