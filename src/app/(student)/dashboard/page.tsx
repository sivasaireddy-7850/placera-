import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { getUserTrialInfo } from "@/lib/pricing";
import { redirect } from "next/navigation";
import Link from "next/link";
import { 
  BookOpen, 
  Award, 
  Flame, 
  CheckCircle, 
  FileCode, 
  TrendingUp, 
  Calendar,
  Brain,
  FileCheck2,
  MessagesSquare,
  ArrowRight,
  Megaphone,
  Trophy,
  NotebookPen
} from "lucide-react";

export const dynamic = "force-dynamic";

export default async function StudentDashboardPage() {
  const user = await getCurrentUser();
  if (!user || user.role !== "STUDENT") {
    redirect("/login");
  }

  // 1. Fetch Current Role Details
  let currentRole = null;
  let overallProgress = 0;
  let activeConcept = null;
  let isAllCompleted = false;

  if (user.currentRoleId) {
    currentRole = await db.role.findUnique({
      where: { id: user.currentRoleId },
      include: {
        stages: {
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
    });

    if (currentRole) {
      const allStages = currentRole.stages;
      const allConcepts = allStages.flatMap((s) => s.concepts);
      const totalConcepts = allConcepts.length;

      // Get user progress records
      const progresses = await db.userProgress.findMany({
        where: { userId: user.id, roleId: user.currentRoleId },
      });

      const completedConcepts = progresses.filter((p) => p.isCompleted).length;
      overallProgress = totalConcepts > 0 ? Math.round((completedConcepts / totalConcepts) * 100) : 0;

      // Find the active concept (first unlocked but not completed)
      const activeProgress = progresses.find((p) => p.isUnlocked && !p.isCompleted);
      
      if (activeProgress) {
        activeConcept = allConcepts.find((c) => c.id === activeProgress.conceptId);
      } else {
        // Self-healing check: find the first uncompleted concept in order
        let foundUncompleted = null;
        for (const stage of allStages) {
          for (const concept of stage.concepts) {
            const prog = progresses.find((p) => p.conceptId === concept.id);
            if (!prog || !prog.isCompleted) {
              foundUncompleted = concept;
              break;
            }
          }
          if (foundUncompleted) break;
        }

        if (foundUncompleted) {
          activeConcept = foundUncompleted;
          // Dynamically unlock it
          await db.userProgress.upsert({
            where: {
              userId_conceptId: {
                userId: user.id,
                conceptId: foundUncompleted.id,
              },
            },
            update: { isUnlocked: true },
            create: {
              userId: user.id,
              conceptId: foundUncompleted.id,
              roleId: user.currentRoleId,
              isUnlocked: true,
              isCompleted: false,
            },
          });
        } else if (totalConcepts > 0 && completedConcepts === totalConcepts) {
          isAllCompleted = true;
        }
      }
    }
  }

  // 2. Fetch User Stats
  const conceptsCompleted = await db.userProgress.count({
    where: { userId: user.id, isCompleted: true },
  });

  const mcqCompleted = await db.mCQAttempt.count({
    where: { userId: user.id, passed: true },
  });

  const practiceCompleted = await db.practiceSubmission.count({
    where: { userId: user.id, passed: true },
  });

  const assignmentsCompleted = await db.assignmentSubmission.count({
    where: { userId: user.id, status: "APPROVED" },
  });

  const notesCount = await db.studyNote.count({
    where: { userId: user.id },
  });

  const certificatesIssued = await db.certificate.count({
    where: { userId: user.id, isRevoked: false },
  });

  const [aptitudePassedCount, aptitudeTotalCount, latestAtsScan, latestMock, spotlightEvents, trialInfo] = await Promise.all([
    db.aptitudeProgress.count({ where: { userId: user.id, passed: true } }),
    db.aptitudeTopic.count(),
    db.atsScan.findFirst({ where: { userId: user.id }, orderBy: { createdAt: "desc" }, select: { overallScore: true, roleName: true } }),
    db.mockInterviewSession.findFirst({ where: { userId: user.id }, orderBy: { createdAt: "desc" }, select: { overallScore: true, roleName: true } }),
    db.campusEvent.findMany({
      where: { isPublished: true },
      orderBy: [{ isPinned: "desc" }, { createdAt: "desc" }],
      take: 2,
    }),
    getUserTrialInfo(user.id),
  ]);

  return (
    <div className="space-y-8">
      {/* Welcome banner */}
      <div className="bg-gradient-to-r from-primary-600 to-sky-600 rounded-2xl p-6 md:p-8 text-white shadow-md relative overflow-hidden">
        <div className="relative z-10 max-w-2xl">
          <h1 className="text-3xl font-extrabold tracking-tight">Welcome, {user.name}!</h1>
          <p className="mt-2 text-primary-100 text-sm font-medium">
            Learn consistently, practice coding &amp; aptitude, and earn your verified credentials.
          </p>
        </div>
        <div className="absolute right-0 bottom-0 top-0 opacity-10 flex items-center justify-center pr-8 pointer-events-none">
          <TrendingUp className="h-48 w-48 text-white" />
        </div>
      </div>

      {/* 10-Day Free Trial / Plan Bar */}
      <div
        className={`rounded-2xl border px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
          trialInfo.inTrial
            ? "bg-emerald-50/70 border-emerald-200 text-emerald-950"
            : "bg-amber-50 border-amber-200 text-amber-950"
        }`}
      >
        <div className="text-xs sm:text-sm font-medium">
          {trialInfo.inTrial ? (
            <span>
              <strong>{trialInfo.daysRemaining}-Day Free Trial Active</strong> — Full access unlocked across all 30 career tracks. Post-trial pricing: Easy ₹500 • Medium ₹1,000 • Hard ₹1,500 per role.
            </span>
          ) : (
            <span>
              <strong>Your {trialInfo.trialDays}-day free trial has ended.</strong> Unlock any career role via Admin UPI QR verification starting at ₹500.
            </span>
          )}
        </div>
        <Link
          href="/billing"
          className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold shrink-0 text-center"
        >
          {trialInfo.inTrial ? "View Plans & UPI" : "Unlock Role via UPI ->"}
        </Link>
      </div>

      {/* Live Announcements, Hackathons, Podcasts & Prizes */}
      {spotlightEvents.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {spotlightEvents.map((ev) => (
            <Link
              key={ev.id}
              href="/events"
              className="bg-white rounded-2xl border border-amber-200 bg-gradient-to-r from-amber-50/50 to-white p-5 shadow-sm hover:border-amber-400 transition-all flex items-start justify-between gap-4"
            >
              <div className="space-y-1.5 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded-full bg-slate-900 text-white text-[10px] font-bold">
                    {ev.type}
                  </span>
                  {ev.prizePool && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-800">
                      <Trophy className="w-3.5 h-3.5 text-amber-600" /> {ev.prizePool}
                    </span>
                  )}
                </div>
                <h3 className="font-bold text-slate-900 text-sm truncate">{ev.title}</h3>
                <p className="text-xs text-slate-600 line-clamp-1">{ev.summary}</p>
              </div>
              <Megaphone className="w-5 h-5 text-amber-600 shrink-0 mt-1" />
            </Link>
          ))}
        </div>
      )}

      {/* active Roadmap tracking card */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 md:col-span-2 flex flex-col justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-800 border-b border-slate-100 pb-3">Active Roadmap</h2>
            
            {currentRole ? (
              <div className="mt-4">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-lg font-bold text-slate-900">{currentRole.name}</span>
                  <span className="bg-primary-50 text-primary-700 text-xs font-semibold px-2 py-0.5 rounded-full">
                    {overallProgress}% Done
                  </span>
                </div>
                <p className="text-slate-500 text-xs mt-1">{currentRole.category} • {currentRole.difficulty}</p>

                {/* Progress bar */}
                <div className="w-full bg-slate-100 rounded-full h-3 mt-4 overflow-hidden border border-slate-200">
                  <div 
                    className="bg-primary-600 h-3 rounded-full transition-all duration-500" 
                    style={{ width: `${overallProgress}%` }}
                  />
                </div>

                {/* Next Concept Card */}
                {activeConcept ? (
                  <div className="mt-6 bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-col md:flex-row justify-between items-start md:items-center">
                    <div>
                      <span className="text-xs uppercase font-bold tracking-wider text-slate-400">Current Concept:</span>
                      <h4 className="font-bold text-slate-800 text-base mt-0.5">{activeConcept.name}</h4>
                    </div>
                    <Link
                      href={`/learning/${currentRole.slug}/${activeConcept.slug}`}
                      className="mt-4 md:mt-0 bg-primary-600 text-white hover:bg-primary-700 px-5 py-2.5 rounded-xl text-sm font-bold shadow-sm transition-all text-center"
                    >
                      Continue Learning
                    </Link>
                  </div>
                ) : isAllCompleted ? (
                  <div className="mt-6 bg-emerald-50 border border-emerald-200 rounded-xl p-4 flex flex-col md:flex-row justify-between items-start md:items-center">
                    <div>
                      <span className="text-xs uppercase font-bold tracking-wider text-emerald-600">Roadmap Complete:</span>
                      <h4 className="font-bold text-emerald-800 text-base mt-0.5">Final Assessment Eligible!</h4>
                    </div>
                    <Link
                      href="/certificates"
                      className="mt-4 md:mt-0 bg-emerald-600 text-white hover:bg-emerald-700 px-5 py-2.5 rounded-xl text-sm font-bold shadow-sm transition-all text-center"
                    >
                      Get Certificate
                    </Link>
                  </div>
                ) : null}
              </div>
            ) : (
              <div className="mt-6 text-center py-8">
                <BookOpen className="h-10 w-10 text-slate-300 mx-auto mb-3" />
                <h3 className="font-bold text-slate-700">No Active Roadmap</h3>
                <p className="text-slate-500 text-xs mt-1">Choose a career roadmap to begin tracking your progress.</p>
                <Link
                  href="/roles"
                  className="inline-block mt-4 bg-primary-600 text-white hover:bg-primary-700 px-5 py-2.5 rounded-xl text-xs font-bold transition-all shadow-sm"
                >
                  Browse Roadmaps
                </Link>
              </div>
            )}
          </div>
          
          {currentRole && (
            <div className="mt-6 pt-4 border-t border-slate-100 flex justify-between items-center text-xs">
              <Link href={`/roles/${currentRole.slug}`} className="text-primary-600 hover:text-primary-700 font-bold transition-colors">
                View full roadmap details &rarr;
              </Link>
            </div>
          )}
        </div>

        {/* Streak card */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 flex flex-col justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-800 border-b border-slate-100 pb-3 flex items-center space-x-2">
              <Flame className="h-6 w-6 text-amber-500 fill-amber-500" />
              <span>Daily Streak</span>
            </h2>
            <div className="mt-6 text-center">
              <span className="text-5xl font-extrabold text-slate-900 tracking-tight">
                {user.currentStreak}
              </span>
              <span className="text-xl font-semibold text-slate-400 ml-1">Days</span>
            </div>
            <p className="text-center text-slate-500 text-xs mt-2">
              Complete at least one learning activity daily to maintain your streak!
            </p>
          </div>
          <div className="mt-6 pt-4 border-t border-slate-100 flex justify-between text-xs text-slate-500">
            <span>Best Streak: <strong>{user.bestStreak} days</strong></span>
            <Link href="/profile" className="text-primary-600 hover:text-primary-700 font-bold">
              Activity History
            </Link>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div>
        <h2 className="text-xl font-bold text-slate-800 mb-4">Placement Preparation Stats</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <CheckCircle className="h-6 w-6 text-primary-600 mb-2" />
            <span className="text-2xl font-bold text-slate-900 block">{conceptsCompleted}</span>
            <span className="text-slate-500 text-xs font-medium">Concepts Completed</span>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <FileCode className="h-6 w-6 text-emerald-600 mb-2" />
            <span className="text-2xl font-bold text-slate-900 block">{practiceCompleted}</span>
            <span className="text-slate-500 text-xs font-medium">Practice Exercises</span>
          </div>

          <Link href="/notebook" className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:border-teal-400 transition-colors block">
            <NotebookPen className="h-6 w-6 text-teal-600 mb-2" />
            <span className="text-2xl font-bold text-slate-900 block">{notesCount}</span>
            <span className="text-slate-500 text-xs font-medium">Saved Study Notes</span>
          </Link>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <Award className="h-6 w-6 text-purple-600 mb-2" />
            <span className="text-2xl font-bold text-slate-900 block">{certificatesIssued}</span>
            <span className="text-slate-500 text-xs font-medium">Certificates Earned</span>
          </div>
        </div>
      </div>

      {/* Placement Readiness Suite */}
      <div>
        <h2 className="text-xl font-bold text-slate-800 mb-4">Placement Readiness Toolkit</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <Link
            href="/aptitude"
            className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:border-primary-400 transition-all group flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center">
                  <Brain className="w-5 h-5" />
                </div>
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-slate-100 text-slate-700">
                  {aptitudePassedCount}/{aptitudeTotalCount} Mastered
                </span>
              </div>
              <h3 className="font-bold text-slate-900 mt-4">MNC Aptitude Prep</h3>
              <p className="text-xs text-slate-500 mt-1">
                10–20 year TCS, Infosys, Wipro, Accenture &amp; Amazon OA topics with Mastery or Daily unlock.
              </p>
            </div>
            <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-primary-600 group-hover:translate-x-0.5 transition-transform">
              Open Aptitude Hub <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </Link>

          <Link
            href="/ats-checker"
            className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:border-primary-400 transition-all group flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <FileCheck2 className="w-5 h-5" />
                </div>
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-slate-100 text-slate-700">
                  {latestAtsScan ? `Last: ${latestAtsScan.overallScore}%` : "Scan Resume"}
                </span>
              </div>
              <h3 className="font-bold text-slate-900 mt-4">Resume ATS Checker</h3>
              <p className="text-xs text-slate-500 mt-1">
                Upload PDF/DOCX or paste resume text to check keyword match and section impact against your role.
              </p>
            </div>
            <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-primary-600 group-hover:translate-x-0.5 transition-transform">
              Check Resume Score <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </Link>

          <Link
            href="/mock-interviews"
            className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:border-primary-400 transition-all group flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                  <MessagesSquare className="w-5 h-5" />
                </div>
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-slate-100 text-slate-700">
                  {latestMock ? `Last: ${latestMock.overallScore}%` : "Ready to Practice"}
                </span>
              </div>
              <h3 className="font-bold text-slate-900 mt-4">Role Mock Interviews</h3>
              <p className="text-xs text-slate-500 mt-1">
                Timed technical architecture + HR STAR mock rounds tailored to all 30 PLACERA career tracks.
              </p>
            </div>
            <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-primary-600 group-hover:translate-x-0.5 transition-transform">
              Launch Mock Round <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
}
