"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, KeyRound, Mail, CheckCircle2, AlertTriangle, Loader2 } from "lucide-react";
import { requestPasswordResetAction } from "@/app/actions/auth";
import PlaceraLogo from "@/components/PlaceraLogo";

export default function ForgotPasswordPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "warn" | "error";
    text: string;
  } | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setStatus(null);
    const formData = new FormData(e.currentTarget);
    const res = await requestPasswordResetAction(formData);
    setLoading(false);

    if (!res.success) {
      setStatus({ type: "error", text: res.error || "Unable to request reset code." });
      return;
    }

    if (res.emailConfigured === false) {
      setStatus({
        type: "warn",
        text:
          res.message ||
          "Reset request saved, but automated email delivery is not configured yet in Admin Settings (/admin/settings).",
      });
      return;
    }

    setStatus({
      type: "success",
      text:
        res.message ||
        "If an account exists for that email, a 6-digit verification code has been sent.",
    });
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
        <Link href="/" className="inline-flex justify-center">
          <PlaceraLogo size="lg" darkText subtitle="Placement OS" />
        </Link>
        <h1 className="mt-6 text-3xl font-extrabold text-slate-900 tracking-tight">
          Forgot your password?
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Enter your registered student email and we&apos;ll send a 6-digit one-time reset code.
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-6 shadow-sm border border-slate-200 rounded-2xl sm:px-10">
          {status && (
            <div
              className={`mb-5 p-4 rounded-xl border text-sm flex items-start gap-3 ${
                status.type === "success"
                  ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                  : status.type === "warn"
                  ? "bg-amber-50 border-amber-200 text-amber-800"
                  : "bg-red-50 border-red-200 text-red-700"
              }`}
            >
              {status.type === "success" ? (
                <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-emerald-600" />
              ) : (
                <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
              )}
              <div className="space-y-2">
                <p>{status.text}</p>
                {status.type !== "error" && (
                  <button
                    type="button"
                    onClick={() =>
                      router.push(`/reset-password?email=${encodeURIComponent(email.trim())}`)
                    }
                    className="inline-flex items-center gap-1.5 font-semibold underline hover:opacity-80"
                  >
                    Enter 6-digit reset code &rarr;
                  </button>
                )}
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-slate-700 mb-1.5">
                Student Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full pl-10 pr-3.5 py-2.5 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex justify-center items-center gap-2 py-3 px-4 rounded-xl text-sm font-semibold text-white bg-primary-600 hover:bg-primary-700 disabled:opacity-50 transition-colors shadow-sm"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <KeyRound className="w-4 h-4" />}
              {loading ? "Sending Verification Code..." : "Send 6-Digit Reset Code"}
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between text-xs font-medium">
            <Link href="/login" className="inline-flex items-center gap-1 text-slate-600 hover:text-slate-900">
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Sign In
            </Link>
            <Link
              href={email ? `/reset-password?email=${encodeURIComponent(email)}` : "/reset-password"}
              className="text-primary-600 hover:text-primary-700 font-semibold"
            >
              Already have a code?
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
