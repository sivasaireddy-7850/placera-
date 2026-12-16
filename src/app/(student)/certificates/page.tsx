import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import Link from "next/link";
import { getEligibility } from "@/app/actions/certificate";
import { CertificateForm } from "./CertificateForm";
import {
  Award,
  Camera,
  CheckCircle2,
  Clock,
  Code2,
  Lock,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";

export const dynamic = "force-dynamic";

export default async function CertificatesPage() {
  const user = await getCurrentUser();
  if (!user) return null;

  const [fullUser, roles] = await Promise.all([
    db.user.findUnique({
      where: { id: user.id },
      include: { profile: { select: { certificateName: true } } },
    }),
    db.role.findMany({
      where: { isPublished: true },
      orderBy: { id: "asc" },
    }),
  ]);

  const defaultCertName = fullUser?.profile?.certificateName || user.name;

  const progressList = await Promise.all(
    roles.map(async (role) => {
      const eligibility = await getEligibility(user.id, role.id);
      const roleCert = await db.certificate.findFirst({
        where: { userId: user.id, roleId: role.id, certType: "ROLE" },
      });
      return { role, eligibility, roleCert };
    })
  );

  // Show user's active role or any role where user has progress/certificates
  const activeRoles = progressList
    .filter(
      (p) =>
        p.role.id === user.currentRoleId ||
        p.eligibility.conceptsCompleted > 0 ||
        Boolean(p.roleCert)
    )
    .sort((a, b) =>
      a.role.id === user.currentRoleId ? -1 : b.role.id === user.currentRoleId ? 1 : 0
    );

  return (
    <div className="p-4 md:p-8 max-w-6xl mx-auto space-y-8">
      <div className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200 text-xs font-extrabold">
            <Award className="w-3.5 h-3.5 text-amber-600" />
            Multi-Level PLACERA Credentials
          </span>
          <h1 className="text-2xl md:text-3xl font-black text-slate-900 mt-2 tracking-tight">
            Topic Certificates &amp; Final Proctored Role Exams
          </h1>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl">
            Earn an individual <strong>Topic Mastery Certificate</strong> as you complete each major subject in your roadmap, then clear the <strong>2-Hour Webcam-Proctored Final Exam (50 MCQs + 3 Coding Problems)</strong> to earn your Master Role Certificate.
          </p>
        </div>
      </div>

      {activeRoles.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center space-y-3 shadow-sm">
          <Award className="w-10 h-10 text-slate-300 mx-auto" />
          <h2 className="text-lg font-extrabold text-slate-800">No Active Career Roadmap Yet</h2>
          <p className="text-sm text-slate-500">
            Start any of the 30 career tracks and complete your first topic to unlock your first Topic Certificate.
          </p>
          <Link
            href="/roles"
            className="inline-block mt-2 px-5 py-2.5 rounded-xl bg-primary-600 text-white text-sm font-bold hover:bg-primary-700"
          >
            Browse 30 Career Roadmaps
          </Link>
        </div>
      ) : (
        <div className="space-y-8">
          {activeRoles.map(({ role, eligibility, roleCert }) => {
            const pct =
              eligibility.totalConcepts > 0
                ? Math.round((eligibility.conceptsCompleted / eligibility.totalConcepts) * 100)
                : 0;
            const allTopicsDone =
              eligibility.totalConcepts > 0 &&
              eligibility.conceptsCompleted === eligibility.totalConcepts;

            return (
              <div
                key={role.id}
                className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden"
              >
                {/* Role Header */}
                <div className="p-6 border-b border-slate-100 bg-slate-50/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-slate-900 text-white">
                        {role.category}
                      </span>
                      <span className="text-xs font-bold text-primary-700">
                        {eligibility.conceptsCompleted} / {eligibility.totalConcepts} Main Topics Completed ({pct}%)
                      </span>
                    </div>
                    <h2 className="text-xl md:text-2xl font-black text-slate-900 mt-1.5">
                      {role.name}
                    </h2>
                  </div>

                  {roleCert && (
                    <Link
                      href={`/certificates/${roleCert.id}`}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm shrink-0"
                    >
                      <ShieldCheck className="w-4 h-4" />
                      View Master Role Certificate
                    </Link>
                  )}
                </div>

                {/* Part 1: Individual Topic / Subject Certificates */}
                <div className="p-6 space-y-4 border-b border-slate-100">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-700">
                      1. Individual Topic Mastery Certificates
                    </h3>
                    <span className="text-xs text-slate-500">
                      Unlocks immediately after each topic
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    {eligibility.topicStatuses.map((t) => (
                      <div
                        key={t.conceptId}
                        className={`p-4 rounded-xl border flex flex-col justify-between gap-3 ${
                          t.certificateId
                            ? "bg-emerald-50/50 border-emerald-200"
                            : t.completed
                            ? "bg-sky-50/40 border-sky-200"
                            : "bg-slate-50 border-slate-200 opacity-85"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                              {t.stageName}
                            </p>
                            <h4 className="text-sm font-extrabold text-slate-900 mt-0.5">
                              {t.conceptName}
                            </h4>
                          </div>
                          {t.certificateId ? (
                            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                          ) : t.completed ? (
                            <Award className="w-5 h-5 text-primary-600 shrink-0" />
                          ) : (
                            <Lock className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                          )}
                        </div>

                        {t.certificateId ? (
                          <div className="flex items-center justify-between pt-1">
                            <span className="text-[11px] font-mono font-bold text-emerald-800">
                              {t.certificateId}
                            </span>
                            <Link
                              href={`/certificates/${t.certificateId}`}
                              className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold"
                            >
                              View &amp; Print
                            </Link>
                          </div>
                        ) : t.completed ? (
                          <CertificateForm
                            roleId={role.id}
                            conceptId={t.conceptId}
                            defaultName={defaultCertName}
                            label="Claim Topic Certificate"
                          />
                        ) : (
                          <p className="text-xs text-slate-500">
                            Complete this topic in your roadmap to unlock its certificate.
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Part 2: Final Overall Role Proctored Certification Exam */}
                <div className="p-6 bg-slate-950 text-white">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                    <div className="space-y-2 max-w-2xl">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-[11px] font-extrabold uppercase tracking-wider">
                        Final Overall Role Certification
                      </span>
                      <h3 className="text-lg md:text-xl font-black">
                        {role.name} — 2-Hour Proctored Master Exam
                      </h3>
                      <div className="flex flex-wrap gap-3 text-xs text-slate-300 pt-1">
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-sky-400" />
                          120 Minutes Strict Timer
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                          50 Comprehensive MCQs
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Code2 className="w-3.5 h-3.5 text-violet-400" />
                          3 Coding Problems
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Camera className="w-3.5 h-3.5 text-rose-400" />
                          Live Webcam + Anti-Copy/Paste
                        </span>
                      </div>
                    </div>

                    <div className="shrink-0">
                      {roleCert ? (
                        <Link
                          href={`/certificates/${roleCert.id}`}
                          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-sm"
                        >
                          <Award className="w-4 h-4" />
                          View Overall {role.name} Certificate
                        </Link>
                      ) : eligibility.assessmentPassed ? (
                        <div className="bg-slate-900 border border-emerald-500/40 rounded-xl p-4 space-y-2">
                          <p className="text-xs font-bold text-emerald-400">
                            Proctored Exam Passed ({eligibility.latestProctoredScore ?? 70}%)! Claim your Overall Role Certificate:
                          </p>
                          <div className="text-slate-900">
                            <CertificateForm
                              roleId={role.id}
                              defaultName={defaultCertName}
                              label="Mint Final Role Certificate"
                            />
                          </div>
                        </div>
                      ) : allTopicsDone ? (
                        <Link
                          href={`/certificates/assessment/${role.slug}`}
                          className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-primary-600 hover:bg-primary-500 text-white font-extrabold text-sm shadow-lg"
                        >
                          <Camera className="w-4 h-4" />
                          Launch 2-Hour Proctored Exam &rarr;
                        </Link>
                      ) : (
                        <div className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 text-xs font-semibold">
                          <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0" />
                          Complete all {eligibility.totalConcepts} topics ({pct}%) to unlock Final Exam
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
