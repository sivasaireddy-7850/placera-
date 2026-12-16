import { db } from "@/lib/db";
import Link from "next/link";
import { Award, CheckCircle2, ShieldAlert, XCircle, ArrowLeft, Camera } from "lucide-react";

export default async function VerifyCertificatePage({ params }: { params: { id: string } }) {
  const cert = await db.certificate.findUnique({
    where: { id: params.id },
    include: { role: true },
  });

  const isTopic = cert?.certType === "TOPIC";

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center py-16 px-4">
      <div className="max-w-lg w-full bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-200">
        <div className="bg-slate-900 px-6 py-5 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <Award className="h-5 w-5 text-amber-400" />
            <span className="text-white font-black tracking-tight text-lg">PLACERA</span>
          </div>
          <span className="text-[11px] font-bold uppercase tracking-widest text-slate-400">
            Credential Registry
          </span>
        </div>

        <div className="p-8 text-center">
          {!cert ? (
            <div className="flex flex-col items-center py-6">
              <div className="h-16 w-16 rounded-full bg-slate-100 flex items-center justify-center mb-4">
                <XCircle className="w-9 h-9 text-slate-400" />
              </div>
              <h1 className="text-xl font-extrabold text-slate-900">Certificate Not Found</h1>
              <p className="text-sm text-slate-500 mt-2">
                No credential matches ID <span className="font-mono font-semibold">{params.id}</span>.
              </p>
            </div>
          ) : cert.isRevoked ? (
            <div className="flex flex-col items-center py-4">
              <div className="h-16 w-16 rounded-full bg-red-50 flex items-center justify-center mb-4">
                <ShieldAlert className="w-9 h-9 text-red-600" />
              </div>
              <span className="px-3 py-1 rounded-full bg-red-100 text-red-800 text-xs font-bold uppercase tracking-wider">
                Revoked Credential
              </span>
              <h1 className="text-xl font-extrabold text-slate-900 mt-3">Certificate Invalidated</h1>
              <p className="text-sm text-slate-600 mt-1 mb-6">
                This credential has been revoked by PLACERA administration.
              </p>
              <div className="w-full text-left bg-slate-50 p-4 rounded-xl border border-slate-200 text-sm space-y-2">
                <p><span className="font-semibold text-slate-500">ID:</span> <span className="font-mono font-bold text-slate-900">{cert.id}</span></p>
                <p><span className="font-semibold text-slate-500">Recipient:</span> {cert.studentName}</p>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center py-2">
              <div className="h-16 w-16 rounded-full bg-emerald-50 flex items-center justify-center mb-4">
                <CheckCircle2 className="w-10 h-10 text-emerald-600" />
              </div>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider">
                {isTopic ? "Topic Mastery Verified" : "Proctored Role Certification Verified"}
              </span>
              <h1 className="text-2xl font-extrabold text-slate-900 mt-3">Verified Credential</h1>
              <p className="text-sm text-slate-500 mt-1 mb-6">
                Confirmed issued by PLACERA Placement Readiness Platform.
              </p>

              <div className="w-full text-left bg-slate-50 p-5 rounded-xl border border-slate-200 text-sm space-y-3">
                <div>
                  <span className="text-[11px] uppercase tracking-wider font-bold text-slate-400 block">Recipient</span>
                  <span className="font-bold text-slate-900 text-base">{cert.studentName}</span>
                </div>
                {isTopic && cert.topicTitle ? (
                  <div>
                    <span className="text-[11px] uppercase tracking-wider font-bold text-slate-400 block">Certified Module / Topic</span>
                    <span className="font-bold text-primary-700">{cert.topicTitle}</span>
                    <span className="block text-xs text-slate-500 mt-0.5">Track: {cert.role.name}</span>
                  </div>
                ) : (
                  <div>
                    <span className="text-[11px] uppercase tracking-wider font-bold text-slate-400 block">Certified Career Role</span>
                    <span className="font-bold text-primary-700">{cert.role.name}</span>
                    {cert.proctored && (
                      <span className="mt-1 inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700">
                        <Camera className="w-3 h-3" /> 2-Hour Webcam Proctored Exam
                      </span>
                    )}
                  </div>
                )}
                <div className="grid grid-cols-2 gap-4 pt-2 border-t border-slate-200">
                  <div>
                    <span className="text-[11px] uppercase tracking-wider font-bold text-slate-400 block">Certificate ID</span>
                    <span className="font-mono font-bold text-slate-800 text-xs">{cert.id}</span>
                  </div>
                  <div>
                    <span className="text-[11px] uppercase tracking-wider font-bold text-slate-400 block">Issue Date</span>
                    <span className="font-semibold text-slate-800 text-xs">
                      {cert.issueDate.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="mt-8 pt-6 border-t border-slate-100">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-primary-600 hover:text-primary-700 font-semibold text-sm"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Return to PLACERA</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
