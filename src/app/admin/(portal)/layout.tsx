import { ReactNode } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { logoutAction } from "@/app/actions/auth";
import PlaceraLogo from "@/components/PlaceraLogo";
import { 
  LayoutDashboard, 
  Users, 
  GraduationCap, 
  Layers, 
  BookOpen, 
  Book, 
  HelpCircle, 
  ClipboardList, 
  Code, 
  Briefcase, 
  FileText, 
  Award,
  Settings,
  LogOut,
  Megaphone,
  BrainCircuit,
  IndianRupee,
  MessageCircleQuestion
} from "lucide-react";

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const user = await getCurrentUser();

  if (!user || user.role !== "ADMIN") {
    redirect("/admin/login");
  }

  const navItems = [
    { name: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
    { name: "Events & Prizes", href: "/admin/events", icon: Megaphone },
    { name: "Payments & UPI", href: "/admin/payments", icon: IndianRupee },
    { name: "MNC Aptitude", href: "/admin/aptitude", icon: BrainCircuit },
    { name: "Students", href: "/admin/students", icon: Users },
    { name: "Roles", href: "/admin/roles", icon: GraduationCap },
    { name: "Stages", href: "/admin/stages", icon: Layers },
    { name: "Modules", href: "/admin/modules", icon: BookOpen },
    { name: "Concepts", href: "/admin/concepts", icon: BookOpen },
    { name: "Lessons", href: "/admin/lessons", icon: Book },
    { name: "MCQs", href: "/admin/mcqs", icon: HelpCircle },
    { name: "Assignments", href: "/admin/assignments", icon: ClipboardList },
    { name: "Practice", href: "/admin/practice", icon: Code },
    { name: "Assessments", href: "/admin/assessments", icon: FileText },
    { name: "Certificates", href: "/admin/certificates", icon: Award },
    { name: "Settings", href: "/admin/settings", icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row">
      {/* Sidebar for Desktop */}
      <aside className="w-full md:w-64 bg-slate-900 text-slate-300 flex flex-col min-h-screen hidden md:flex">
        <div className="p-6 border-b border-slate-800">
          <Link href="/admin/dashboard" className="inline-flex items-center gap-2">
            <PlaceraLogo size="sm" darkText={false} subtitle="Admin Portal" />
          </Link>
        </div>
        
        <div className="flex-1 overflow-y-auto py-4">
          <nav className="space-y-1 px-3">
            {navItems.map((item) => (
              <Link 
                key={item.name} 
                href={item.href}
                className="flex items-center gap-3 px-3 py-2.5 rounded-md hover:bg-slate-800 hover:text-white transition-colors group"
              >
                <item.icon className="h-5 w-5 text-slate-400 group-hover:text-blue-400" />
                <span className="text-sm font-medium">{item.name}</span>
              </Link>
            ))}
          </nav>
        </div>

        <div className="p-4 border-t border-slate-800">
          <div className="mb-4 px-3 flex flex-col">
            <span className="text-sm font-medium text-white">{user.name}</span>
            <span className="text-xs text-slate-400 truncate">{user.email}</span>
          </div>
          <form action={logoutAction}>
            <button 
              type="submit" 
              className="w-full flex items-center justify-center gap-2 bg-slate-800 hover:bg-red-900/50 hover:text-red-300 text-slate-300 py-2 rounded-md transition-colors text-sm font-medium"
            >
              <LogOut className="h-4 w-4" />
              Sign Out
            </button>
          </form>
        </div>
      </aside>

      {/* Mobile Nav Top Bar */}
      <div className="md:hidden bg-slate-900 text-white p-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <span className="font-bold text-xl">PLACERA</span>
          <span className="text-[10px] bg-blue-600 px-1.5 py-0.5 rounded-sm">ADMIN</span>
        </div>
        <form action={logoutAction}>
          <button type="submit" className="p-2 bg-slate-800 rounded-md">
            <LogOut className="h-5 w-5 text-slate-300" />
          </button>
        </form>
      </div>

      {/* Mobile Scrollable Admin Nav */}
      <nav className="md:hidden bg-slate-800 text-slate-200 flex overflow-x-auto gap-3 px-4 py-2.5 border-b border-slate-700 text-xs font-semibold">
        {navItems.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className="shrink-0 px-2.5 py-1 rounded-md hover:bg-slate-700 text-slate-200"
          >
            {item.name}
          </Link>
        ))}
      </nav>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-4 md:p-8">
        {children}
      </main>
    </div>
  );
}
