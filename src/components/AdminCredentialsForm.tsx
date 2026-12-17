"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { updateAdminCredentialsAction } from "@/app/actions/admin-integrations";
import { CheckCircle2, KeyRound, Loader2, Lock, Mail, ShieldAlert, User } from "lucide-react";

export default function AdminCredentialsForm({
  currentName,
  currentEmail,
}: {
  currentName: string;
  currentEmail: string;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setStatus(null);
    const formData = new FormData(e.currentTarget);
    const res = await updateAdminCredentialsAction(formData);
    setLoading(false);

    if (!res.success) {
      setStatus({ type: "err", text: res.error || "Unable to update credentials." });
      return;
    }

    setStatus({ type: "ok", text: res.message || "Admin credentials saved!" });
    e.currentTarget.reset();
    router.refresh();
  }

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="bg-slate-900 px-6 py-4 flex items-center justify-between text-white">
        <div className="flex items-center gap-2.5">
          <KeyRound className="w-5 h-5 text-sky-400" />
          <div>
            <h2 className="font-bold text-sm sm:text-base">
              Owner Admin Login Credentials (Private Access)
            </h2>
            <p className="text-[11px] text-slate-300">
              Change the default admin email &amp; password so only YOU can sign into /admin/login.
            </p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="p-6 space-y-4">
        {status && (
          <div
            className={`p-3.5 rounded-lg border text-xs font-bold flex items-center gap-2 ${
              status.type === "ok"
                ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                : "bg-red-50 border-red-200 text-red-700"
            }`}
          >
            {status.type === "ok" ? (
              <CheckCircle2 className="w-4 h-4 shrink-0" />
            ) : (
              <ShieldAlert className="w-4 h-4 shrink-0" />
            )}
            <span>{status.text}</span>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Admin Display Name</label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                name="name"
                defaultValue={currentName}
                required
                className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Your Private Admin Email
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="email"
                name="email"
                defaultValue={currentEmail}
                required
                placeholder="youradmin@gmail.com"
                className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Current Password (Required)
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="password"
                name="currentPassword"
                required
                placeholder="Default: Admin@123456"
                className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                New Password (min 8 chars)
              </label>
              <input
                type="password"
                name="newPassword"
                minLength={8}
                placeholder="Leave blank to keep current"
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Confirm New Password
              </label>
              <input
                type="password"
                name="confirmPassword"
                minLength={8}
                placeholder="Repeat new password"
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
          </div>
        </div>

        <div className="flex justify-end pt-1">
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary-600 hover:bg-primary-700 text-white text-xs font-bold disabled:opacity-50"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
            Update My Admin Email &amp; Password
          </button>
        </div>
      </form>
    </div>
  );
}
