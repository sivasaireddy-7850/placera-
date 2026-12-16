import { db } from "@/lib/db";
import { Users, GraduationCap, Award, BookOpen, Activity, ArrowUpRight, Megaphone } from "lucide-react";
import Link from "next/link";
import { formatDistanceToNow } from "date-fns";

export const metadata = {
  title: "Admin Dashboard - PLACERA",
};

export default async function AdminDashboardPage() {
  const [
    totalStudents,
    totalRoles,
    activeStudentsObj,
    certificatesIssued,
    completedConcepts,
    recentActivities
  ] = await Promise.all([
    db.user.count({ where: { role: "STUDENT" } }),
    db.role.count(),
    // Active students: distinct users in UserProgress
    db.userProgress.findMany({
      select: { userId: true },
      distinct: ['userId']
    }),
    db.certificate.count({ where: { isRevoked: false } }),
    db.userProgress.count({ where: { isCompleted: true } }),
    db.dailyActivity.findMany({
      take: 10,
      orderBy: { createdAt: 'desc' },
      include: {
        user: { select: { name: true, email: true } },
      }
    })
  ]);

  const activeStudents = activeStudentsObj.length;

  const stats = [
    { name: "Total Students", value: totalStudents, icon: Users, color: "bg-blue-500" },
    { name: "Active Students", value: activeStudents, icon: Activity, color: "bg-emerald-500" },
    { name: "Total Roles", value: totalRoles, icon: GraduationCap, color: "bg-purple-500" },
    { name: "Certificates Issued", value: certificatesIssued, icon: Award, color: "bg-amber-500" },
    { name: "Completed Concepts", value: completedConcepts, icon: BookOpen, color: "bg-indigo-500" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
        <p className="text-slate-500 mt-1">Overview of PLACERA platform metrics</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
        {stats.map((stat) => (
          <div key={stat.name} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-2 rounded-lg ${stat.color} bg-opacity-10`}>
                <stat.icon className={`h-6 w-6 ${stat.color.replace('bg-', 'text-')}`} />
              </div>
            </div>
            <div className="mt-auto">
              <p className="text-sm font-medium text-slate-500">{stat.name}</p>
              <h3 className="text-2xl font-bold text-slate-900 mt-1">{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activity List */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex justify-between items-center">
            <h2 className="text-lg font-semibold text-slate-900">Recent Activity</h2>
            <Link href="/admin/activity" className="text-sm text-blue-600 hover:text-blue-800 font-medium flex items-center gap-1">
              View all <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="divide-y divide-slate-100">
            {recentActivities.length > 0 ? (
              recentActivities.map((activity) => (
                <div key={activity.id} className="p-4 hover:bg-slate-50 transition-colors flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center flex-shrink-0">
                      <span className="text-slate-600 font-medium text-sm">
                        {activity.user.name.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-900">{activity.user.name}</p>
                      <p className="text-xs text-slate-500">
                        Completed <span className="font-medium text-slate-700">{activity.type}</span>
                        {activity.conceptId && ` for Concept #${activity.conceptId}`}
                      </p>
                    </div>
                  </div>
                  <div className="text-xs text-slate-400 whitespace-nowrap">
                    {formatDistanceToNow(new Date(activity.createdAt), { addSuffix: true })}
                  </div>
                </div>
              ))
            ) : (
              <div className="p-8 text-center text-slate-500 text-sm">
                No recent activity found.
              </div>
            )}
          </div>
        </div>

        {/* Quick Links / Actions */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm">
          <div className="p-6 border-b border-slate-100">
            <h2 className="text-lg font-semibold text-slate-900">Quick Actions</h2>
          </div>
          <div className="p-4 space-y-2">
            <Link
              href="/admin/events"
              className="flex items-center gap-3 p-3 rounded-lg border border-purple-200 bg-purple-50/50 hover:bg-purple-50 transition-all group"
            >
              <div className="bg-purple-100 p-2 rounded-md text-purple-700">
                <Megaphone className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900">Events, Hackathons &amp; Podcasts</p>
                <p className="text-xs text-slate-600">Post messages, challenges &amp; prize pools</p>
              </div>
            </Link>

            <Link 
              href="/admin/roles"
              className="flex items-center gap-3 p-3 rounded-lg border border-slate-100 hover:bg-slate-50 hover:border-slate-200 transition-all group"
            >
              <div className="bg-purple-100 p-2 rounded-md text-purple-600 group-hover:bg-purple-200">
                <GraduationCap className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-900">Manage Roles</p>
                <p className="text-xs text-slate-500">Add or edit learning paths</p>
              </div>
            </Link>
            
            <Link 
              href="/admin/students"
              className="flex items-center gap-3 p-3 rounded-lg border border-slate-100 hover:bg-slate-50 hover:border-slate-200 transition-all group"
            >
              <div className="bg-blue-100 p-2 rounded-md text-blue-600 group-hover:bg-blue-200">
                <Users className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-900">View Students</p>
                <p className="text-xs text-slate-500">Check progress and streaks</p>
              </div>
            </Link>

            <Link 
              href="/admin/certificates"
              className="flex items-center gap-3 p-3 rounded-lg border border-slate-100 hover:bg-slate-50 hover:border-slate-200 transition-all group"
            >
              <div className="bg-amber-100 p-2 rounded-md text-amber-600 group-hover:bg-amber-200">
                <Award className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-900">Certificates</p>
                <p className="text-xs text-slate-500">Review or revoke certificates</p>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
