import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import MockInterviewClient from "@/components/MockInterviewClient";
import { MessagesSquare } from "lucide-react";

export default async function MockInterviewsPage() {
  const user = await getCurrentUser();
  if (!user) return null;

  const [roles, sessions] = await Promise.all([
    db.role.findMany({
      select: { slug: true, name: true, category: true },
      orderBy: { name: "asc" },
    }),
    db.mockInterviewSession.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "desc" },
      take: 15,
    }),
  ]);

  let activeRoleSlug: string | undefined;
  if (user.currentRoleId) {
    const activeRole = await db.role.findUnique({
      where: { id: user.currentRoleId },
      select: { slug: true },
    });
    activeRoleSlug = activeRole?.slug;
  }

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto space-y-6">
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex items-start gap-4">
        <div className="w-12 h-12 rounded-2xl bg-primary-600 text-white flex items-center justify-center shrink-0 shadow-sm">
          <MessagesSquare className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            Role-Specific Mock Interviews
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Rehearse live technical architecture questions drawn from your career track plus classic MNC HR STAR rounds.
          </p>
        </div>
      </div>

      <MockInterviewClient
        roles={roles}
        initialSessions={sessions}
        defaultRoleSlug={activeRoleSlug}
      />
    </div>
  );
}
