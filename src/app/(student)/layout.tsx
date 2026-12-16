import Link from "next/link";
import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { logoutAction } from "@/app/actions/auth";
import PlaceraLogo from "@/components/PlaceraLogo";
import StudentMainShell from "@/components/StudentMainShell";
import {
  Home,
  Map,
  Award,
  FileCode,
  LogOut,
  BrainCircuit,
  FileSearch,
  MessagesSquare,
  Megaphone,
  IndianRupee,
  BarChart3,
  NotebookPen,
  ChevronRight,
  ScanFace,
} from "lucide-react";
import { redirect } from "next/navigation";

export default async function StudentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getCurrentUser();
  if (!user || user.role !== "STUDENT") {
    redirect("/login");
  }

  const profile = await db.studentProfile.findUnique({
    where: { userId: user.id },
    select: { avatarData: true },
  });

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row">
      {/* Sidebar - Desktop */}
      <aside className="hidden md:flex flex-col w-64 bg-slate-900 text-white shrink-0 border-r border-slate-800 h-screen sticky top-0">
        <div className="h-16 flex items-center px-6 border-b border-slate-800 shrink-0">
          <Link href="/dashboard">
            <PlaceraLogo size="sm" darkText={false} />
          </Link>
        </div>

        <nav className="flex-grow p-4 space-y-5 overflow-y-auto">
          <div>
            <p className="px-4 text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-2">
              Learning Track
            </p>
            <div className="space-y-1">
              <Link
                href="/dashboard"
                className="flex items-center space-x-3 px-4 py-2 rounded-xl hover:bg-slate-800 text-sm font-medium transition-all text-slate-300 hover:text-white"
              >
                <Home className="h-4 w-4" />
                <span>Dashboard</span>
              </Link>
              <Link
                href="/progress"
                className="flex items-center space-x-3 px-4 py-2 rounded-xl hover:bg-slate-800 text-sm font-medium transition-all text-slate-300 hover:text-white"
              >
                <BarChart3 className="h-4 w-4 text-sky-400" />
                <span>My Progress &amp; XP</span>
              </Link>
              <Link
                href="/roles"
                className="flex items-center space-x-3 px-4 py-2 rounded-xl hover:bg-slate-800 text-sm font-medium transition-all text-slate-300 hover:text-white"
              >
                <Map className="h-4 w-4" />
                <span>All 30 Roadmaps</span>
              </Link>
              <Link
                href="/practice"
                className="flex items-center space-x-3 px-4 py-2 rounded-xl hover:bg-slate-800 text-sm font-medium transition-all text-slate-300 hover:text-white"
              >
                <FileCode className="h-4 w-4 text-emerald-400" />
                <span>Coding Practice</span>
              </Link>
              <Link
                href="/notebook"
                className="flex items-center space-x-3 px-4 py-2 rounded-xl hover:bg-slate-800 text-sm font-medium transition-all text-slate-300 hover:text-white"
              >
                <NotebookPen className="h-4 w-4 text-teal-400" />
                <span>My Notebook</span>
              </Link>
            </div>
          </div>

          <div>
            <p className="px-4 text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-2">
              Placement Readiness
            </p>
            <div className="space-y-1">
              <Link
                href="/aptitude"
                className="flex items-center space-x-3 px-4 py-2 rounded-xl hover:bg-slate-800 text-sm font-medium transition-all text-slate-300 hover:text-white"
              >
                <BrainCircuit className="h-4 w-4 text-violet-400" />
                <span>MNC Aptitude Prep</span>
              </Link>
              <Link
                href="/ats-checker"
                className="flex items-center space-x-3 px-4 py-2 rounded-xl hover:bg-slate-800 text-sm font-medium transition-all text-slate-300 hover:text-white"
              >
                <FileSearch className="h-4 w-4 text-emerald-400" />
                <span>Resume ATS Checker</span>
              </Link>
              <Link
                href="/mock-interviews"
                className="flex items-center space-x-3 px-4 py-2 rounded-xl hover:bg-slate-800 text-sm font-medium transition-all text-slate-300 hover:text-white"
              >
                <MessagesSquare className="h-4 w-4 text-amber-400" />
                <span>Mock Interviews</span>
              </Link>
              <Link
                href="/events"
                className="flex items-center space-x-3 px-4 py-2 rounded-xl hover:bg-slate-800 text-sm font-medium transition-all text-slate-300 hover:text-white"
              >
                <Megaphone className="h-4 w-4 text-rose-400" />
                <span>Events &amp; Hackathons</span>
              </Link>
            </div>
          </div>

          <div>
            <p className="px-4 text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-2">
              Credentials &amp; Billing
            </p>
            <div className="space-y-1">
              <Link
                href="/certificates"
                className="flex items-center space-x-3 px-4 py-2 rounded-xl hover:bg-slate-800 text-sm font-medium transition-all text-slate-300 hover:text-white"
              >
                <Award className="h-4 w-4" />
                <span>My Certificates</span>
              </Link>
              <Link
                href="/billing"
                className="flex items-center space-x-3 px-4 py-2 rounded-xl hover:bg-slate-800 text-sm font-medium transition-all text-slate-300 hover:text-white"
              >
                <IndianRupee className="h-4 w-4 text-emerald-400" />
                <span>Plans &amp; Billing</span>
              </Link>
            </div>
          </div>
        </nav>

        {/* Student Profile & Face Auth Card directly above Log Out */}
        <div className="p-3.5 border-t border-slate-800 bg-slate-950/50 space-y-2 shrink-0">
          <Link
            href="/profile"
            className="flex items-center justify-between gap-2.5 p-2.5 rounded-xl bg-slate-800/70 hover:bg-slate-800 border border-slate-700/70 hover:border-sky-500/50 transition-all group"
          >
            <div className="flex items-center gap-3 min-w-0">
              {profile?.avatarData ? (
                <img
                  src={profile.avatarData}
                  alt={user.name}
                  className="h-10 w-10 rounded-full object-cover shrink-0 border-2 border-sky-400/60"
                />
              ) : (
                <div className="bg-primary-600 text-white h-10 w-10 rounded-full flex items-center justify-center font-bold shrink-0">
                  {user.name.charAt(0).toUpperCase()}
                </div>
              )}
              <div className="min-w-0">
                <p className="text-sm font-bold text-white truncate">{user.name}</p>
                <p className="text-[11px] text-sky-400 font-semibold flex items-center gap-1 truncate">
                  <ScanFace className="w-3 h-3 shrink-0" />
                  Profile &amp; Face Auth
                </p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-white group-hover:translate-x-0.5 transition-all shrink-0" />
          </Link>

          <form action={logoutAction}>
            <button
              type="submit"
              className="w-full flex items-center space-x-3 px-4 py-2 rounded-xl text-red-400 hover:bg-red-950/80 hover:text-red-300 text-sm font-semibold transition-all"
            >
              <LogOut className="h-4 w-4" />
              <span>Log Out</span>
            </button>
          </form>
        </div>
      </aside>

      {/* Mobile Top Navigation */}
      <header className="md:hidden bg-slate-900 text-white h-14 flex items-center justify-between px-4 border-b border-slate-800 shrink-0">
        <Link href="/dashboard" className="inline-flex items-center">
          <PlaceraLogo size="sm" darkText={false} />
        </Link>
        <div className="flex items-center space-x-3">
          <Link
            href="/profile"
            className="inline-flex items-center gap-1.5 text-xs text-sky-300 hover:text-white font-semibold"
          >
            {profile?.avatarData ? (
              <img
                src={profile.avatarData}
                alt={user.name}
                className="h-6 w-6 rounded-full object-cover border border-sky-400"
              />
            ) : null}
            <span>Profile</span>
          </Link>
          <form action={logoutAction}>
            <button type="submit" className="text-red-400 hover:text-red-300">
              <LogOut className="h-4 w-4" />
            </button>
          </form>
        </div>
      </header>

      {/* Mobile navigation links */}
      <nav className="md:hidden bg-slate-800 text-white flex overflow-x-auto gap-4 px-4 py-2.5 border-b border-slate-700 text-[11px] font-semibold shrink-0">
        <Link href="/dashboard" className="flex flex-col items-center shrink-0 text-slate-300 hover:text-white">
          <Home className="h-4 w-4 mb-0.5" />
          <span>Home</span>
        </Link>
        <Link href="/roles" className="flex flex-col items-center shrink-0 text-slate-300 hover:text-white">
          <Map className="h-4 w-4 mb-0.5" />
          <span>Roles</span>
        </Link>
        <Link href="/practice" className="flex flex-col items-center shrink-0 text-slate-300 hover:text-white">
          <FileCode className="h-4 w-4 mb-0.5" />
          <span>Code</span>
        </Link>
        <Link href="/notebook" className="flex flex-col items-center shrink-0 text-slate-300 hover:text-white">
          <NotebookPen className="h-4 w-4 mb-0.5" />
          <span>Notebook</span>
        </Link>
        <Link href="/aptitude" className="flex flex-col items-center shrink-0 text-slate-300 hover:text-white">
          <BrainCircuit className="h-4 w-4 mb-0.5" />
          <span>Aptitude</span>
        </Link>
        <Link href="/ats-checker" className="flex flex-col items-center shrink-0 text-slate-300 hover:text-white">
          <FileSearch className="h-4 w-4 mb-0.5" />
          <span>ATS</span>
        </Link>
        <Link href="/mock-interviews" className="flex flex-col items-center shrink-0 text-slate-300 hover:text-white">
          <MessagesSquare className="h-4 w-4 mb-0.5" />
          <span>Mocks</span>
        </Link>
        <Link href="/events" className="flex flex-col items-center shrink-0 text-slate-300 hover:text-white">
          <Megaphone className="h-4 w-4 mb-0.5" />
          <span>Events</span>
        </Link>
        <Link href="/certificates" className="flex flex-col items-center shrink-0 text-slate-300 hover:text-white">
          <Award className="h-4 w-4 mb-0.5" />
          <span>Certs</span>
        </Link>
      </nav>

      {/* Main Content Area */}
      <StudentMainShell>{children}</StudentMainShell>
    </div>
  );
}
