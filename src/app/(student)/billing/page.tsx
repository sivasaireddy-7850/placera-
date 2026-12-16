import Link from "next/link";
import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import {
  generateUpiQrDataUrl,
  getPaymentSettings,
  getRolePriceInr,
  getRoleTierLabel,
  getUserTrialInfo,
} from "@/lib/pricing";
import RoleCheckoutCard from "@/components/RoleCheckoutCard";
import { CheckCircle2, Clock, IndianRupee, Sparkles } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function StudentBillingPage({
  searchParams,
}: {
  searchParams?: { role?: string };
}) {
  const user = await getCurrentUser();
  if (!user) return null;

  const [trial, settings, roles, enrollments, requests] = await Promise.all([
    getUserTrialInfo(user.id),
    getPaymentSettings(),
    db.role.findMany({
      where: { isPublished: true },
      orderBy: [{ difficulty: "asc" }, { name: "asc" }],
    }),
    db.roleEnrollment.findMany({
      where: { userId: user.id },
      include: { role: { select: { id: true, name: true, slug: true } } },
    }),
    db.paymentRequest.findMany({
      where: { userId: user.id },
      include: { role: { select: { name: true, slug: true } } },
      orderBy: { createdAt: "desc" },
    }),
  ]);

  const unlockedRoleIds = new Set(enrollments.map((e) => e.roleId));
  const selectedRole =
    roles.find((r) => r.slug === searchParams?.role) ||
    roles.find((r) => !unlockedRoleIds.has(r.id)) ||
    roles[0];

  const selectedPrice = selectedRole ? getRolePriceInr(selectedRole) : 500;
  const dynamicQrDataUrl = await generateUpiQrDataUrl(
    settings.upiId,
    settings.payeeName,
    selectedPrice,
    selectedRole ? `PLACERA ${selectedRole.name}` : "PLACERA Role"
  );

  const latestReqForSelected = selectedRole
    ? requests.find((r) => r.roleId === selectedRole.id) || null
    : null;

  return (
    <div className="p-4 md:p-8 max-w-6xl mx-auto space-y-8">
      {/* Plan Status Banner */}
      <div
        className={`rounded-2xl border p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4 ${
          trial.inTrial
            ? "bg-gradient-to-r from-emerald-50 to-sky-50 border-emerald-200"
            : "bg-gradient-to-r from-amber-50 to-orange-50 border-amber-200"
        }`}
      >
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-700">
            <Sparkles className="w-4 h-4 text-primary-600" />
            {trial.inTrial
              ? `${trial.trialDays}-Day Free Trial Active`
              : "Free Trial Period Ended"}
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900">
            {trial.inTrial
              ? `${trial.daysRemaining} Day${trial.daysRemaining === 1 ? "" : "s"} Left in Your Free Trial`
              : "Unlock Your Chosen Career Role via UPI"}
          </h1>
          <p className="text-sm text-slate-600">
            First {trial.trialDays} days are completely free across all 30 tracks. Afterwards, unlock permanent lifetime access per role: Easy ₹500 • Medium ₹1,000 • Hard ₹1,500.
          </p>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 px-4 py-3 text-xs shrink-0">
          <p className="text-slate-500 font-semibold">Unlocked Paid Roles</p>
          <p className="text-xl font-black text-slate-900 mt-0.5">{enrollments.length}</p>
        </div>
      </div>

      {/* Pricing Tier Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          {
            tier: "Easy / Foundation Role",
            price: "₹500",
            desc: "First 10 days free, then ₹500 one-time per Easy role.",
            tone: "border-emerald-200 bg-emerald-50/40",
          },
          {
            tier: "Medium / Pro Role",
            price: "₹1,000",
            desc: "First 10 days free, then ₹1,000 one-time per Medium role.",
            tone: "border-sky-200 bg-sky-50/40",
          },
          {
            tier: "Hard / Mastery Role",
            price: "₹1,500",
            desc: "First 10 days free, then ₹1,500 one-time per Hard role.",
            tone: "border-purple-200 bg-purple-50/40",
          },
        ].map((card) => (
          <div key={card.tier} className={`rounded-2xl border p-5 ${card.tone}`}>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-600">
              {card.tier}
            </p>
            <p className="text-2xl font-black text-slate-900 mt-1">{card.price}</p>
            <p className="text-xs text-slate-600 mt-1">{card.desc}</p>
          </div>
        ))}
      </div>

      {/* Choose Role to Unlock */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
        <label className="block text-sm font-bold text-slate-800 mb-2">
          Select Career Role to Unlock / Pay
        </label>
        <div className="flex flex-wrap gap-2">
          {roles.map((r) => {
            const isSelected = selectedRole?.id === r.id;
            const isPaid = unlockedRoleIds.has(r.id);
            const price = getRolePriceInr(r);
            return (
              <Link
                key={r.id}
                href={`/billing?role=${r.slug}`}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all inline-flex items-center gap-1.5 ${
                  isSelected
                    ? "bg-slate-900 text-white border-slate-900"
                    : isPaid
                    ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                    : "bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300"
                }`}
              >
                {isPaid && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />}
                <span>{r.name}</span>
                <span className="opacity-75">• ₹{price}</span>
              </Link>
            );
          })}
        </div>
      </div>

      {selectedRole && (
        unlockedRoleIds.has(selectedRole.id) ? (
          <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 flex items-center justify-between">
            <div>
              <h3 className="font-extrabold text-emerald-900 text-lg">
                {selectedRole.name} is Already Unlocked!
              </h3>
              <p className="text-xs text-emerald-800 mt-1">
                You have permanent access to this roadmap, practice problems, assessments, and certificate.
              </p>
            </div>
            <Link
              href={`/roles/${selectedRole.slug}`}
              className="px-4 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700"
            >
              Open Roadmap &rarr;
            </Link>
          </div>
        ) : (
          <RoleCheckoutCard
            role={{
              id: selectedRole.id,
              name: selectedRole.name,
              slug: selectedRole.slug,
              difficulty: selectedRole.difficulty,
              priceInr: selectedPrice,
              tierLabel: getRoleTierLabel(selectedRole),
            }}
            settings={settings}
            dynamicQrDataUrl={dynamicQrDataUrl}
            latestRequest={latestReqForSelected}
            trialExpired={!trial.inTrial}
          />
        )
      )}

      {/* Payment History */}
      {requests.length > 0 && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <IndianRupee className="w-4 h-4 text-primary-600" />
            Your Payment Verification History
          </h2>
          <div className="divide-y divide-slate-100">
            {requests.map((req) => (
              <div key={req.id} className="py-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                <div>
                  <p className="font-bold text-slate-900">
                    {req.role.name} — ₹{req.amountInr}
                  </p>
                  <p className="text-slate-500">
                    UTR: <code className="font-mono">{req.utrNumber}</code> • Submitted{" "}
                    {new Date(req.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <span
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-bold ${
                    req.status === "APPROVED"
                      ? "bg-emerald-100 text-emerald-800"
                      : req.status === "REJECTED"
                      ? "bg-red-100 text-red-700"
                      : "bg-amber-100 text-amber-800"
                  }`}
                >
                  {req.status === "PENDING" && <Clock className="w-3 h-3" />}
                  {req.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
