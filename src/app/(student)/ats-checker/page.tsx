import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import AtsCheckerClient from "@/components/AtsCheckerClient";
import { FileCheck2 } from "lucide-react";

export default async function AtsCheckerPage() {
  const user = await getCurrentUser();
  if (!user) return null;

  const [roles, scans] = await Promise.all([
    db.role.findMany({
      select: { slug: true, name: true, category: true },
      orderBy: { name: "asc" },
    }),
    db.atsScan.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "desc" },
      take: 15,
    }),
  ]);

  const currentRoleSlug = roles.find((r) => r.slug && user.currentRoleId)?.slug;

  let activeRoleSlug = currentRoleSlug;
  if (user.currentRoleId) {
    const activeRole = await db.role.findUnique({
      where: { id: user.currentRoleId },
      select: { slug: true },
    });
    if (activeRole) activeRoleSlug = activeRole.slug;
  }

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto space-y-6">
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-primary-600 text-white flex items-center justify-center shrink-0 shadow-sm">
            <FileCheck2 className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              Resume ATS Checker
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              Scan your PDF, DOCX, or TXT resume against any of PLACERA&apos;s 30 career tracks and real company JDs before applying.
            </p>
          </div>
        </div>
      </div>

      <AtsCheckerClient
        roles={roles}
        initialHistory={scans}
        defaultRoleSlug={activeRoleSlug}
      />
    </div>
  );
}
