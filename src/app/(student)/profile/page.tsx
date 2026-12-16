import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import Link from "next/link";
import { Award, Flame, History } from "lucide-react";
import BiometricSection from "@/components/BiometricSection";
import StudentProfileEditor from "@/components/StudentProfileEditor";

export default async function ProfilePage() {
  const user = await getCurrentUser();
  if (!user) return null;

  const fullUser = await db.user.findUnique({
    where: { id: user.id },
    include: {
      currentRole: true,
      faceCredential: { select: { id: true, label: true } },
      profile: true,
    },
  });

  if (!fullUser) return null;

  const certificates = await db.certificate.findMany({
    where: { userId: user.id },
    include: { role: true },
    orderBy: { issueDate: "desc" },
  });

  const activities = await db.dailyActivity.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
    take: 30,
  });

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Compact Streak & Track Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-white rounded-2xl border border-slate-200 px-6 py-4 shadow-sm">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <Flame className="text-orange-500" size={20} />
            <div>
              <p className="text-[11px] font-semibold text-slate-500">Current Streak</p>
              <p className="text-sm font-extrabold text-slate-900">{fullUser.currentStreak} days</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Flame className="text-slate-400" size={20} />
            <div>
              <p className="text-[11px] font-semibold text-slate-500">Best Streak</p>
              <p className="text-sm font-extrabold text-slate-900">{fullUser.bestStreak} days</p>
            </div>
          </div>
        </div>
        {fullUser.currentRole && (
          <Link
            href="/dashboard"
            className="bg-primary-50 text-primary-700 px-4 py-2 rounded-xl text-xs font-bold hover:bg-primary-100 transition-colors"
          >
            Current Track: {fullUser.currentRole.name} &rarr;
          </Link>
        )}
      </div>

      <StudentProfileEditor
        initialName={fullUser.name}
        initialEmail={fullUser.email}
        initialProfile={{
          avatarData: fullUser.profile?.avatarData ?? "",
          firstName: fullUser.profile?.firstName ?? "",
          lastName: fullUser.profile?.lastName ?? "",
          certificateName: fullUser.profile?.certificateName ?? fullUser.name,
          gender: fullUser.profile?.gender ?? "",
          phone: fullUser.profile?.phone ?? "",
          whatsappNumber: fullUser.profile?.whatsappNumber ?? "",
          preferredLanguage: fullUser.profile?.preferredLanguage ?? "English",
          dateOfBirth: fullUser.profile?.dateOfBirth ?? "",
          linkedinUrl: fullUser.profile?.linkedinUrl ?? "",
          githubUrl: fullUser.profile?.githubUrl ?? "",
          leetcodeUrl: fullUser.profile?.leetcodeUrl ?? "",
          codechefUrl: fullUser.profile?.codechefUrl ?? "",
          hackerrankUrl: fullUser.profile?.hackerrankUrl ?? "",
          portfolioUrl: fullUser.profile?.portfolioUrl ?? "",
          tenthSchool: fullUser.profile?.tenthSchool ?? "",
          tenthBoard: fullUser.profile?.tenthBoard ?? "",
          tenthYear: fullUser.profile?.tenthYear ?? "",
          tenthPercentage: fullUser.profile?.tenthPercentage ?? "",
          interCollege: fullUser.profile?.interCollege ?? "",
          interBoard: fullUser.profile?.interBoard ?? "",
          interYear: fullUser.profile?.interYear ?? "",
          interPercentage: fullUser.profile?.interPercentage ?? "",
          collegeName: fullUser.profile?.collegeName ?? "",
          degreeBranch: fullUser.profile?.degreeBranch ?? "",
          graduationYear: fullUser.profile?.graduationYear ?? "",
          cgpa: fullUser.profile?.cgpa ?? "",
          workExperience: fullUser.profile?.workExperience ?? "",
          achievements: fullUser.profile?.achievements ?? "",
          guardianName: fullUser.profile?.guardianName ?? "",
          guardianRelation: fullUser.profile?.guardianRelation ?? "",
          guardianOccupation: fullUser.profile?.guardianOccupation ?? "",
          guardianPhone: fullUser.profile?.guardianPhone ?? "",
          guardianEmail: fullUser.profile?.guardianEmail ?? "",
          addressLine1: fullUser.profile?.addressLine1 ?? "",
          addressLine2: fullUser.profile?.addressLine2 ?? "",
          cityStatePin: fullUser.profile?.cityStatePin ?? "",
          projectsJson: fullUser.profile?.projectsJson ?? "[]",
          codingProfilesJson: fullUser.profile?.codingProfilesJson ?? "[]",
          resumeFileName: fullUser.profile?.resumeFileName ?? "",
          resumeData: fullUser.profile?.resumeData ?? "",
        }}
        biometricNode={
          <BiometricSection
            initialFaceEnrolled={Boolean(fullUser.faceCredential)}
            initialFaceLabel={fullUser.faceCredential?.label ?? null}
          />
        }
      />

      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-center gap-2 mb-6">
            <Award className="text-primary-600" />
            <h2 className="text-xl font-bold text-slate-900">Certificates Earned</h2>
          </div>

          {certificates.length === 0 ? (
            <p className="text-slate-500 italic text-sm">No certificates earned yet.</p>
          ) : (
            <div className="space-y-4">
              {certificates.map((cert) => (
                <Link
                  key={cert.id}
                  href={`/certificates/${cert.id}`}
                  className="block border border-slate-200 rounded-xl p-4 hover:border-primary-600 transition-colors"
                >
                  <h3 className="font-bold text-base text-slate-900 mb-1">{cert.role.name}</h3>
                  <div className="flex justify-between text-xs text-slate-500">
                    <span>{cert.id}</span>
                    <span>{cert.issueDate.toLocaleDateString()}</span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-center gap-2 mb-6">
            <History className="text-primary-600" />
            <h2 className="text-xl font-bold text-slate-900">Recent Activity</h2>
          </div>

          {activities.length === 0 ? (
            <p className="text-slate-500 italic text-sm">No recent activity.</p>
          ) : (
            <div className="space-y-3">
              {activities.map((activity) => (
                <div key={activity.id} className="flex justify-between items-center py-2 border-b last:border-0 text-sm">
                  <span className="text-slate-600">{new Date(activity.createdAt).toLocaleDateString()}</span>
                  <span className="px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full text-xs font-bold">
                    Active
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
