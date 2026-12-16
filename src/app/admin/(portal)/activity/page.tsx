import { db } from "@/lib/db";
import Link from "next/link";
import { Activity, ArrowLeft } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

export const metadata = {
  title: "Platform Activity - Admin - PLACERA",
};

export default async function AdminActivityPage() {
  const activities = await db.dailyActivity.findMany({
    take: 100,
    orderBy: { createdAt: "desc" },
    include: {
      user: { select: { name: true, email: true } },
    },
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <Activity className="h-6 w-6 text-primary-600" />
            Platform Activity Log
          </h1>
          <p className="text-slate-500 mt-1 text-sm">Latest 100 student learning, aptitude, and interview milestones</p>
        </div>
        <Link
          href="/admin/dashboard"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-600 hover:underline"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Dashboard
        </Link>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="divide-y divide-slate-100">
          {activities.length === 0 ? (
            <div className="p-8 text-center text-slate-500 text-sm">No platform activity recorded yet.</div>
          ) : (
            activities.map((act) => (
              <div key={act.id} className="p-4 flex items-center justify-between hover:bg-slate-50">
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    {act.user.name}{" "}
                    <span className="font-normal text-slate-500">({act.user.email})</span>
                  </p>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Activity: <span className="font-bold text-slate-800">{act.type}</span>
                    {act.conceptId ? ` • Concept #${act.conceptId}` : ""}
                  </p>
                </div>
                <span className="text-xs text-slate-400">
                  {formatDistanceToNow(new Date(act.createdAt), { addSuffix: true })}
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
