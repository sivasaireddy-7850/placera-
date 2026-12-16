"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Award,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  IndianRupee,
  Loader2,
  Lock,
  Mail,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

interface Props {
  role: {
    id: number;
    name: string;
    slug: string;
    difficulty: string;
    priceInr: number;
    tierLabel: string;
  };
  settings: {
    upiId: string;
    payeeName: string;
    qrImageData: string;
    adminEmail: string;
    instructions: string;
  };
  dynamicQrDataUrl: string;
  latestRequest?: {
    id: number;
    status: string;
    utrNumber: string;
    adminNote: string;
    createdAt: string | Date;
  } | null;
  trialExpired?: boolean;
}

export default function RoleCheckoutCard({
  role,
  settings,
  dynamicQrDataUrl,
  latestRequest,
  trialExpired = false,
}: Props) {
  const router = useRouter();
  const [copied, setCopied] = useState(false);
  const [utrNumber, setUtrNumber] = useState("");
  const [payerUpi, setPayerUpi] = useState("");
  const [note, setNote] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedReq, setSubmittedReq] = useState(latestRequest || null);

  const qrSrc = settings.qrImageData || dynamicQrDataUrl;

  function copyUpi() {
    navigator.clipboard.writeText(settings.upiId);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (utrNumber.trim().length < 6) {
      setError("Please enter your valid 12-digit UTR / UPI Transaction ID.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/payments/request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          roleId: role.id,
          utrNumber: utrNumber.trim(),
          payerUpi: payerUpi.trim(),
          note: note.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Unable to submit payment verification.");
      }
      setSubmittedReq(data.request);
      router.refresh();
    } catch (err: any) {
      setError(err?.message || "Payment submission failed.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-lg overflow-hidden max-w-4xl mx-auto">
      <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-primary-950 text-white p-6 md:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 text-xs font-bold border border-amber-400/30">
            {trialExpired ? <Lock className="w-3.5 h-3.5" /> : <Sparkles className="w-3.5 h-3.5" />}
            {trialExpired
              ? "10-Day Free Trial Ended • Unlock Lifetime Access"
              : "Lifetime Role Access Unlock"}
          </div>
          <h2 className="text-2xl font-black tracking-tight">{role.name}</h2>
          <p className="text-xs text-slate-300">
            {role.tierLabel} ({role.difficulty}) • One-time fee after 10-day free trial
          </p>
        </div>

        <div className="bg-white/10 border border-white/15 rounded-2xl px-5 py-3 text-left sm:text-right shrink-0">
          <span className="text-[11px] uppercase tracking-wider text-slate-300 font-bold">
            One-Time Unlock
          </span>
          <div className="text-3xl font-black text-white flex items-center sm:justify-end">
            <IndianRupee className="w-6 h-6" />
            {role.priceInr.toLocaleString("en-IN")}
          </div>
        </div>
      </div>

      <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* Left: Scanned Admin QR & UPI ID */}
        <div className="md:col-span-5 space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 text-center space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-600">
              Step 1: Scan &amp; Pay ₹{role.priceInr}
            </p>
            <img
              src={qrSrc}
              alt="Admin UPI Payment QR Code"
              className="w-48 h-48 mx-auto bg-white rounded-2xl border border-slate-200 p-2 object-contain shadow-sm"
            />
            <p className="text-xs font-semibold text-slate-700">
              Payee: <span className="font-bold text-slate-900">{settings.payeeName}</span>
            </p>

            <div className="flex items-center justify-between gap-2 bg-white border border-slate-300 rounded-xl px-3 py-2">
              <span className="text-xs font-mono font-bold text-slate-900 truncate">
                {settings.upiId}
              </span>
              <button
                type="button"
                onClick={copyUpi}
                className="inline-flex items-center gap-1 text-xs font-bold text-primary-600 hover:text-primary-700 shrink-0"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? "Copied" : "Copy"}
              </button>
            </div>

            <div className="text-[11px] text-slate-500 flex items-center justify-center gap-1.5 pt-1">
              <Mail className="w-3.5 h-3.5 text-primary-600" />
              Admin Support: <span className="font-semibold text-slate-700">{settings.adminEmail}</span>
            </div>
          </div>

          <div className="rounded-xl bg-sky-50 border border-sky-200 p-4 space-y-2 text-xs text-sky-900">
            <p className="font-bold flex items-center gap-1.5">
              <Award className="w-4 h-4 text-sky-700" />
              Included With Lifetime Unlock
            </p>
            <ul className="space-y-1 text-sky-800">
              <li>• Complete Stage-by-Stage Curriculum &amp; Lessons</li>
              <li>• Coding Sandbox, Assignments &amp; Capstone Review</li>
              <li>• Role-Specific Mock Interviews &amp; Verified Certificate</li>
            </ul>
          </div>
        </div>

        {/* Right: Payment Verification Submission */}
        <div className="md:col-span-7 space-y-5">
          <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 text-xs text-slate-700 leading-relaxed">
            <strong className="text-slate-900 block mb-1">Step 2: Notify Admin for Instant Unlock</strong>
            {settings.instructions}
          </div>

          {submittedReq?.status === "PENDING" ? (
            <div className="rounded-2xl border border-amber-300 bg-amber-50 p-6 space-y-3">
              <div className="flex items-center gap-2 text-amber-800 font-extrabold text-base">
                <Clock className="w-5 h-5" />
                Payment Submitted — Verification Pending
              </div>
              <p className="text-xs text-amber-900 leading-relaxed">
                Your payment request for <strong>{role.name}</strong> (UTR:{" "}
                <code className="bg-white px-1.5 py-0.5 rounded font-mono font-bold">
                  {submittedReq.utrNumber}
                </code>
                ) has been sent to Admin ({settings.adminEmail}). Once Admin verifies your UTR, this roadmap unlocks permanently.
              </p>
              <a
                href={`mailto:${settings.adminEmail}?subject=${encodeURIComponent(
                  `PLACERA Payment Verification - ${role.name} (UTR: ${submittedReq.utrNumber})`
                )}`}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-amber-300 text-xs font-bold text-amber-900 hover:bg-amber-100"
              >
                <Mail className="w-3.5 h-3.5" />
                Email Admin Directly (Optional)
              </a>
            </div>
          ) : submittedReq?.status === "APPROVED" ? (
            <div className="rounded-2xl border border-emerald-300 bg-emerald-50 p-6 space-y-2">
              <div className="flex items-center gap-2 text-emerald-800 font-extrabold text-base">
                <CheckCircle2 className="w-5 h-5" />
                Role Unlocked!
              </div>
              <p className="text-xs text-emerald-900">
                Your payment was approved. Refresh or visit the roadmap to continue learning.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {submittedReq?.status === "REJECTED" && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700">
                  Previous request (UTR {submittedReq.utrNumber}) was rejected:{" "}
                  {submittedReq.adminNote || "UTR did not match"}. Please submit a valid UTR below.
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1.5">
                  UPI UTR / Transaction Reference ID *
                </label>
                <input
                  type="text"
                  required
                  value={utrNumber}
                  onChange={(e) => setUtrNumber(e.target.value)}
                  placeholder="e.g. 435198204112 (12-digit UTR from GPay/PhonePe/Paytm)"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1.5">
                  Your UPI ID / Name (Optional)
                </label>
                <input
                  type="text"
                  value={payerUpi}
                  onChange={(e) => setPayerUpi(e.target.value)}
                  placeholder="e.g. studentname@okicici"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1.5">
                  Message to Admin (Optional)
                </label>
                <textarea
                  rows={2}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Paid via PhonePe for Software Engineer track — please unlock."
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>

              {error && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3 px-4 rounded-xl bg-primary-600 hover:bg-primary-700 disabled:opacity-50 text-white text-sm font-bold flex items-center justify-center gap-2 shadow-sm"
              >
                {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <ShieldCheck className="w-4 h-4" />}
                {submitting ? "Sending Payment Reference..." : `I Have Paid ₹${role.priceInr} — Notify Admin to Unlock`}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
