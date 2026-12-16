import Link from "next/link";
import PlaceraLogo from "@/components/PlaceraLogo";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300 mt-auto border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-8 border-b border-slate-800">
          <div className="md:col-span-2 space-y-3">
            <Link href="/" className="inline-flex">
              <PlaceraLogo size="sm" darkText={false} subtitle="Placement OS" />
            </Link>
            <p className="text-sm text-slate-400 max-w-md leading-relaxed">
              Structured role roadmaps, 10–20 year MNC aptitude mastery, resume ATS scoring, mock interviews, and QR-verified skill credentials built to take learners from day one to placement ready.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
              Preparation Suite
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/roles" className="hover:text-white transition-colors">
                  30 Career Roadmaps
                </Link>
              </li>
              <li>
                <Link href="/aptitude" className="hover:text-white transition-colors">
                  MNC Aptitude Prep
                </Link>
              </li>
              <li>
                <Link href="/ats-checker" className="hover:text-white transition-colors">
                  Resume ATS Checker
                </Link>
              </li>
              <li>
                <Link href="/mock-interviews" className="hover:text-white transition-colors">
                  Mock Interview Simulator
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
              Access & Verification
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/login" className="hover:text-white transition-colors">
                  Student Sign In
                </Link>
              </li>
              <li>
                <Link href="/register" className="hover:text-white transition-colors">
                  Create Account
                </Link>
              </li>
              <li>
                <Link href="/forgot-password" className="hover:text-white transition-colors">
                  Reset Password
                </Link>
              </li>
              <li>
                <Link href="/admin/login" className="text-primary-400 hover:text-primary-300 transition-colors font-medium">
                  Admin Control Portal
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-slate-500">
          <span>&copy; {new Date().getFullYear()} PLACERA. Structured Placement Readiness Platform.</span>
          <span>Learn • Practice • Verify • Get Placed</span>
        </div>
      </div>
    </footer>
  );
}
