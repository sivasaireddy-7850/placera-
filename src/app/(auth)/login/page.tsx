"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertCircle, ScanFace } from "lucide-react";
import { loginStudentAction } from "@/app/actions/auth";
import FaceAuthModal from "@/components/FaceAuthModal";
import PlaceraLogo from "@/components/PlaceraLogo";

export default function StudentLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [faceModalOpen, setFaceModalOpen] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const result = await loginStudentAction(formData);

    if (result && !result.success) {
      setError(result.error || "Login failed.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
        <Link href="/" className="inline-flex justify-center">
          <PlaceraLogo size="lg" darkText subtitle="Placement OS" />
        </Link>
        <h2 className="mt-6 text-center text-3xl font-extrabold text-slate-900 tracking-tight">
          Student Sign In
        </h2>
        <p className="mt-2 text-center text-sm text-slate-600">
          Or{" "}
          <Link href="/register" className="font-semibold text-primary-600 hover:text-primary-500">
            create a new student account
          </Link>
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow-sm sm:rounded-2xl sm:px-10 border border-slate-200">
          {error && (
            <div className="mb-5 bg-red-50 border border-red-200 p-3.5 rounded-xl flex items-start gap-2.5 text-sm text-red-700">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {/* Primary 1-Tap Face ID Sign In Card */}
          <button
            type="button"
            disabled={loading}
            onClick={() => {
              setError(null);
              setFaceModalOpen(true);
            }}
            className="w-full rounded-2xl border-2 border-primary-200 bg-gradient-to-r from-primary-50 to-sky-50 hover:border-primary-400 hover:from-primary-100 hover:to-sky-100 py-3.5 px-4 flex items-center justify-center gap-3 transition-all shadow-sm mb-6"
          >
            <div className="w-9 h-9 rounded-xl bg-primary-600 text-white flex items-center justify-center shrink-0">
              <ScanFace className="w-5 h-5" />
            </div>
            <div className="text-left">
              <p className="text-sm font-extrabold text-slate-900 leading-tight">
                Sign In with Face ID
              </p>
              <p className="text-[11px] text-slate-600">
                1-tap instant camera verification (enroll anytime in Profile)
              </p>
            </div>
          </button>

          <div className="mb-5 flex items-center gap-3 text-xs font-medium text-slate-400">
            <span className="h-px flex-1 bg-slate-200" />
            OR SIGN IN WITH EMAIL &amp; PASSWORD
            <span className="h-px flex-1 bg-slate-200" />
          </div>

          <form className="space-y-5" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-slate-700">
                Email Address
              </label>
              <div className="mt-1">
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="appearance-none block w-full px-3.5 py-2.5 border border-slate-300 rounded-xl shadow-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                  placeholder="name@example.com"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="password" className="block text-sm font-semibold text-slate-700">
                  Password
                </label>
                <Link href="/forgot-password" className="text-xs font-semibold text-primary-600 hover:underline">
                  Forgot password?
                </Link>
              </div>
              <div className="mt-1">
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  required
                  className="appearance-none block w-full px-3.5 py-2.5 border border-slate-300 rounded-xl shadow-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex justify-center py-2.5 px-4 border border-transparent rounded-xl shadow-sm text-sm font-bold text-white bg-slate-900 hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-900 disabled:opacity-50 transition-all"
            >
              {loading ? "Signing in..." : "Sign In with Password"}
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-slate-100 flex justify-between items-center text-xs">
            <Link href="/admin/login" className="text-slate-500 hover:text-slate-800 font-medium">
              Admin Login &rarr;
            </Link>
            <Link href="/register" className="text-primary-600 hover:text-primary-700 font-semibold">
              Create Free Account
            </Link>
          </div>
        </div>
      </div>

      <FaceAuthModal
        open={faceModalOpen}
        mode="verify"
        email={email.trim()}
        onClose={() => setFaceModalOpen(false)}
        onSuccess={(payload) => {
          router.push(payload?.redirectTo || "/dashboard");
          router.refresh();
        }}
      />
    </div>
  );
}
