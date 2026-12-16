import Link from "next/link";
import { getSession } from "@/lib/auth";
import PlaceraLogo from "@/components/PlaceraLogo";
import { Sparkles } from "lucide-react";

export default async function Navbar() {
  const session = await getSession();

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Brand */}
          <div className="flex items-center gap-4">
            <Link href="/" className="group">
              <PlaceraLogo size="md" darkText subtitle="Placement OS" />
            </Link>

            <nav className="hidden lg:flex items-center gap-1 ml-6 pl-6 border-l border-slate-200">
              <Link
                href="/roles"
                className="px-3 py-1.5 rounded-lg text-sm font-semibold text-slate-600 hover:text-primary-600 hover:bg-slate-50 transition-colors"
              >
                30 Roadmaps
              </Link>
              <Link
                href="/aptitude"
                className="px-3 py-1.5 rounded-lg text-sm font-semibold text-slate-600 hover:text-primary-600 hover:bg-slate-50 transition-colors"
              >
                MNC Aptitude
              </Link>
              <Link
                href="/ats-checker"
                className="px-3 py-1.5 rounded-lg text-sm font-semibold text-slate-600 hover:text-primary-600 hover:bg-slate-50 transition-colors"
              >
                Resume ATS
              </Link>
              <Link
                href="/mock-interviews"
                className="px-3 py-1.5 rounded-lg text-sm font-semibold text-slate-600 hover:text-primary-600 hover:bg-slate-50 transition-colors"
              >
                Mock Interviews
              </Link>
              <Link
                href="/events"
                className="px-3 py-1.5 rounded-lg text-sm font-semibold text-slate-600 hover:text-primary-600 hover:bg-slate-50 transition-colors"
              >
                Events &amp; Hackathons
              </Link>
            </nav>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2.5">
            <Link
              href="/roles"
              className="lg:hidden text-slate-600 hover:text-primary-600 font-semibold text-sm px-2.5 py-1.5"
            >
              Roles
            </Link>

            {session ? (
              <Link
                href={session.role === "ADMIN" ? "/admin/dashboard" : "/dashboard"}
                className="inline-flex items-center gap-1.5 bg-primary-600 text-white hover:bg-primary-700 px-4 py-2 rounded-xl text-sm font-bold transition-all shadow-sm"
              >
                <Sparkles className="h-4 w-4" />
                <span>{session.role === "ADMIN" ? "Admin Console" : "Dashboard"}</span>
              </Link>
            ) : (
              <>
                <Link
                  href="/login"
                  className="text-slate-700 hover:text-primary-600 font-semibold text-sm px-3.5 py-2 rounded-xl hover:bg-slate-100 transition-colors"
                >
                  Log In
                </Link>
                <Link
                  href="/register"
                  className="bg-slate-900 text-white hover:bg-slate-800 px-4 py-2 rounded-xl text-sm font-bold transition-all shadow-sm"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
