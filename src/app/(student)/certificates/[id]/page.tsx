import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import QRCode from "qrcode";
import Link from "next/link";
import PrintButton from "./PrintButton";
import { Award, ShieldCheck, ArrowLeft, ExternalLink, Camera } from "lucide-react";

export default async function CertificateViewPage({ params }: { params: { id: string } }) {
  const user = await getCurrentUser();
  if (!user) return null;

  const cert = await db.certificate.findUnique({
    where: { id: params.id },
    include: { role: true },
  });

  if (!cert || cert.userId !== user.id) {
    return (
      <div className="max-w-xl mx-auto py-16 text-center bg-white rounded-2xl border border-slate-200 p-8">
        <h2 className="text-xl font-bold text-slate-800">Certificate not found</h2>
        <Link href="/certificates" className="mt-4 inline-block text-primary-600 font-semibold hover:underline">
          Back to My Certificates
        </Link>
      </div>
    );
  }

  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
  const verifyUrl = `${baseUrl.replace(/\/$/, "")}/verify/certificate/${cert.id}`;
  const qrDataUrl = await QRCode.toDataURL(verifyUrl, {
    width: 180,
    margin: 1,
    color: { dark: "#0f172a", light: "#ffffff" },
  });

  const isTopicCert = cert.certType === "TOPIC";
  const skills = cert.role.skills
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, 6);

  return (
    <div className="p-4 sm:p-8 max-w-6xl mx-auto flex flex-col items-center">
      {/* Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6 w-full max-w-4xl print:hidden">
        <Link
          href="/certificates"
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-900"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Credentials</span>
        </Link>
        <div className="flex items-center gap-3">
          <Link
            href={`/verify/certificate/${cert.id}`}
            target="_blank"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 text-sm font-semibold transition-colors"
          >
            <ExternalLink className="h-4 w-4" />
            <span>Public Verification Page</span>
          </Link>
          <PrintButton />
        </div>
      </div>

      {/* Executive Certificate Frame */}
      <div
        id="certificate-print-area"
        className="w-full max-w-4xl bg-white relative overflow-hidden shadow-2xl rounded-sm border-[12px] border-slate-900"
      >
        <div className="m-2.5 border-2 border-amber-500/70 p-8 sm:p-12 relative bg-[radial-gradient(circle_at_top,_#f8fafc_0%,_#ffffff_65%)]">
          <div className="absolute top-3 left-3 w-8 h-8 border-t-2 border-l-2 border-amber-600" />
          <div className="absolute top-3 right-3 w-8 h-8 border-t-2 border-r-2 border-amber-600" />
          <div className="absolute bottom-3 left-3 w-8 h-8 border-b-2 border-l-2 border-amber-600" />
          <div className="absolute bottom-3 right-3 w-8 h-8 border-b-2 border-r-2 border-amber-600" />

          <div className="flex flex-col items-center text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-slate-900 text-amber-300 text-[11px] font-bold uppercase tracking-[0.22em] mb-4">
              <ShieldCheck className="h-3.5 w-3.5 text-amber-400" />
              <span>PLACERA Career Readiness Academy</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-serif font-bold text-slate-900 tracking-wide uppercase">
              {isTopicCert ? "Certificate of Topic Mastery" : "Master Role Certification"}
            </h1>
            <div className="w-24 h-1 bg-gradient-to-r from-amber-500 via-primary-600 to-amber-500 rounded-full mt-3 mb-6" />

            <p className="text-sm uppercase tracking-[0.2em] text-slate-500 font-semibold">
              This is proudly presented to
            </p>

            <h2 className="mt-4 text-4xl sm:text-5xl font-serif font-bold text-slate-900 tracking-tight border-b-2 border-slate-200 pb-3 px-8 inline-block">
              {cert.studentName}
            </h2>

            {isTopicCert ? (
              <>
                <p className="mt-6 text-sm sm:text-base text-slate-600 max-w-xl leading-relaxed">
                  for demonstrating practical proficiency and completing all structured lessons, evaluations, and exercises in the specialization module
                </p>
                <div className="mt-5 px-6 py-2.5 rounded-xl bg-sky-50 border border-sky-200 inline-block">
                  <h3 className="text-xl sm:text-2xl font-extrabold text-sky-800 tracking-tight">
                    {cert.topicTitle}
                  </h3>
                  <p className="text-xs font-bold text-slate-500 mt-0.5">
                    Part of the {cert.role.name} Career Track
                  </p>
                </div>
              </>
            ) : (
              <>
                <p className="mt-6 text-sm sm:text-base text-slate-600 max-w-xl leading-relaxed">
                  for completing the full career curriculum and passing the <strong>2-Hour Webcam-Proctored Final Certification Exam</strong> (50 MCQs &amp; 3 Coding Challenges) for the role of
                </p>
                <div className="mt-5 px-6 py-2.5 rounded-xl bg-primary-50 border border-primary-200 inline-block">
                  <h3 className="text-xl sm:text-2xl font-extrabold text-primary-700 tracking-tight">
                    {cert.role.name}
                  </h3>
                </div>
                {cert.proctored && (
                  <div className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-bold">
                    <Camera className="w-3.5 h-3.5" />
                    Webcam Proctored Exam Verified
                    {typeof cert.examScore === "number" ? ` • Score: ${cert.examScore}%` : ""}
                  </div>
                )}
              </>
            )}

            {skills.length > 0 && (
              <div className="mt-5 flex flex-wrap justify-center gap-1.5 max-w-2xl">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="mt-12 pt-8 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-6 items-end">
            <div className="text-left space-y-1.5 text-xs text-slate-600">
              <div>
                <span className="uppercase tracking-wider text-[10px] font-bold text-slate-400 block">
                  Certificate ID
                </span>
                <span className="font-mono font-bold text-slate-900">{cert.id}</span>
              </div>
              <div>
                <span className="uppercase tracking-wider text-[10px] font-bold text-slate-400 block">
                  Issued On
                </span>
                <span className="font-semibold text-slate-800">
                  {cert.issueDate.toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </span>
              </div>
              <div>
                <span className="uppercase tracking-wider text-[10px] font-bold text-slate-400 block">
                  Status
                </span>
                <span className="font-bold text-emerald-700">
                  {cert.isRevoked ? "REVOKED" : "VERIFIED & ACTIVE"}
                </span>
              </div>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="h-16 w-16 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 p-1 shadow-md flex items-center justify-center mb-2">
                <div className="h-full w-full rounded-full border-2 border-dashed border-amber-100 flex items-center justify-center bg-slate-900 text-amber-300">
                  <Award className="h-7 w-7" />
                </div>
              </div>
              <div className="w-40 border-b border-slate-400 pb-1 mb-1">
                <span className="font-serif italic text-slate-800 text-sm">PLACERA Academic Board</span>
              </div>
              <span className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">
                Director of Curriculum &amp; Assessment
              </span>
            </div>

            <div className="flex flex-col items-center sm:items-end text-center sm:text-right">
              <div className="p-1.5 bg-white border border-slate-200 rounded-lg shadow-sm inline-block">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={qrDataUrl} alt="Verification QR Code" className="w-20 h-20" />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mt-1.5">
                Scan QR to Verify Authenticity
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
