import { db } from "@/lib/db";
import { getPaymentSettings, generateUpiQrDataUrl, getRolePriceInr } from "@/lib/pricing";
import AdminQrSettingsForm from "@/components/AdminQrSettingsForm";
import {
  adminManageStudentAccessAction,
  reviewPaymentRequestAction,
} from "@/app/actions/admin-payments";
import {
  CheckCircle2,
  Clock,
  IndianRupee,
  ShieldCheck,
  XCircle,
} from "lucide-react";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Payments, UPI QR & Trial Controls - Admin - PLACERA",
};

export default async function AdminPaymentsPage() {
  const [settings, requests, students, roles] = await Promise.all([
    getPaymentSettings(),
    db.paymentRequest.findMany({
      include: {
        user: { select: { name: true, email: true } },
        role: { select: { name: true, slug: true, difficulty: true } },
      },
      orderBy: [{ status: "asc" }, { createdAt: "desc" }],
    }),
    db.user.findMany({
      where: { role: "STUDENT" },
      select: { id: true, name: true, email: true, createdAt: true, trialEndsAt: true },
      orderBy: { createdAt: "desc" },
      take: 30,
    }),
    db.role.findMany({
      select: { id: true, name: true, difficulty: true, priceInr: true },
      orderBy: { name: "asc" },
    }),
  ]);

  const sampleDynamicQrUrl = await generateUpiQrDataUrl(
    settings.upiId,
    settings.payeeName,
    1000,
    "PLACERA Role Unlock"
  );

  const pendingCount = requests.filter((r) => r.status === "PENDING").length;
  const approvedTotal = requests
    .filter((r) => r.status === "APPROVED")
    .reduce((sum, r) => sum + r.amountInr, 0);

  return (
    <div className="space-y-8 max-w-6xl">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2.5">
          <IndianRupee className="h-6 w-6 text-primary-600" />
          Payments, UPI QR &amp; Trial Management
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Configure your 10-day free trial, UPI ID &amp; scanned QR code, verify student UTR receipts, and unlock role access (₹500 / ₹1,000 / ₹1,500).
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
          <p className="text-xs font-semibold text-slate-500">Pending Payment Approvals</p>
          <p className="text-2xl font-bold text-amber-600 mt-1">{pendingCount}</p>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
          <p className="text-xs font-semibold text-slate-500">Verified Revenue (INR)</p>
          <p className="text-2xl font-bold text-emerald-600 mt-1">₹{approvedTotal.toLocaleString("en-IN")}</p>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
          <p className="text-xs font-semibold text-slate-500">Default Role Pricing</p>
          <p className="text-sm font-bold text-slate-900 mt-2">
            Easy ₹500 • Medium ₹1,000 • Hard ₹1,500
          </p>
        </div>
      </div>

      {/* Admin UPI ID & QR Config */}
      <AdminQrSettingsForm settings={settings} sampleDynamicQrUrl={sampleDynamicQrUrl} />

      {/* Student Payment Verification Queue */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Clock className="w-5 h-5 text-amber-500" />
            Student Payment Requests ({requests.length})
          </h2>
        </div>

        {requests.length === 0 ? (
          <div className="p-8 text-center text-sm text-slate-500">
            No student UPI payment submissions yet. Once a student submits their UTR ID after the 10-day trial, it appears here for one-click approval.
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {requests.map((req) => (
              <div key={req.id} className="p-5 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                          req.status === "APPROVED"
                            ? "bg-emerald-100 text-emerald-800"
                            : req.status === "REJECTED"
                            ? "bg-red-100 text-red-700"
                            : "bg-amber-100 text-amber-800"
                        }`}
                      >
                        {req.status}
                      </span>
                      <span className="font-bold text-slate-900 text-sm">
                        {req.user.name} ({req.studentEmail})
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 mt-1">
                      Role: <strong className="text-slate-900">{req.role.name}</strong> • Amount:{" "}
                      <strong className="text-emerald-700">₹{req.amountInr}</strong> • UTR / Ref:{" "}
                      <code className="bg-slate-100 px-1.5 py-0.5 rounded font-mono text-slate-900">
                        {req.utrNumber}
                      </code>
                      {req.payerUpi ? ` • From UPI: ${req.payerUpi}` : ""}
                    </p>
                    {req.note && (
                      <p className="text-xs text-slate-500 mt-0.5">Student note: {req.note}</p>
                    )}
                  </div>
                  <span className="text-xs text-slate-400">
                    {new Date(req.createdAt).toLocaleString()}
                  </span>
                </div>

                {req.status === "PENDING" ? (
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <form
                      action={reviewPaymentRequestAction.bind(null, req.id, "APPROVED")}
                      className="flex flex-wrap items-center gap-2"
                    >
                      <input
                        type="text"
                        name="adminNote"
                        placeholder="Optional verification note..."
                        className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs"
                      />
                      <button
                        type="submit"
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Approve &amp; Unlock Role
                      </button>
                    </form>
                    <form action={reviewPaymentRequestAction.bind(null, req.id, "REJECTED")}>
                      <input type="hidden" name="adminNote" value="UTR could not be matched. Please verify and re-submit." />
                      <button
                        type="submit"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 text-xs font-bold"
                      >
                        <XCircle className="w-3.5 h-3.5" />
                        Reject
                      </button>
                    </form>
                  </div>
                ) : req.adminNote ? (
                  <p className="text-xs text-slate-500">Admin note: {req.adminNote}</p>
                ) : null}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Student Trial & Direct Role Grant Tool */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-4">
        <div>
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-primary-600" />
            Student Trial &amp; Direct Role Access Controls
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Reset a student&apos;s 10-day free trial, simulate post-trial paywall for testing, or grant direct role access manually.
          </p>
        </div>

        <form action={adminManageStudentAccessAction} className="grid grid-cols-1 md:grid-cols-4 gap-3 items-end">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Student</label>
            <select name="userId" required className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs bg-white">
              {students.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} ({s.email})
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Action</label>
            <select name="mode" className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs bg-white">
              <option value="RESET_TRIAL">Reset / Give 10-Day Free Trial</option>
              <option value="EXPIRE_TRIAL">Expire Trial (Test Paywall)</option>
              <option value="GRANT_ROLE">Grant Permanent Role Access</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Role (for Direct Grant)</label>
            <select name="roleId" className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs bg-white">
              <option value="0">-- Select Role --</option>
              {roles.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.name} (₹{getRolePriceInr(r)})
                </option>
              ))}
            </select>
          </div>
          <button
            type="submit"
            className="px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold"
          >
            Apply Access Change
          </button>
        </form>
      </div>
    </div>
  );
}
