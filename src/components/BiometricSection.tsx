"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AlertCircle, CheckCircle2, ScanFace, ShieldCheck, Trash2 } from "lucide-react";
import FaceAuthModal from "./FaceAuthModal";

interface BiometricSectionProps {
  initialFaceEnrolled: boolean;
  initialFaceLabel: string | null;
}

export default function BiometricSection({
  initialFaceEnrolled,
  initialFaceLabel,
}: BiometricSectionProps) {
  const router = useRouter();
  const [faceEnrolled, setFaceEnrolled] = useState(initialFaceEnrolled);
  const [faceLabel, setFaceLabel] = useState(initialFaceLabel);
  const [modalOpen, setModalOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  async function removeFace() {
    setBusy(true);
    setFeedback(null);
    const res = await fetch("/api/auth/face/enroll", { method: "DELETE" });
    setBusy(false);
    if (res.ok) {
      setFaceEnrolled(false);
      setFaceLabel(null);
      setFeedback({ type: "ok", text: "Face ID removed from your account." });
      router.refresh();
    } else {
      setFeedback({ type: "err", text: "Unable to remove Face ID." });
    }
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-primary-600" />
            PLACERA Face ID Authentication
          </h3>
          <p className="text-sm text-slate-500 mt-0.5">
            Sign in with a 1-tap webcam Face ID scan — raw photos or video are never stored.
          </p>
        </div>
        <span
          className={`px-3 py-1 rounded-full text-xs font-bold self-start ${
            faceEnrolled
              ? "bg-emerald-100 text-emerald-800"
              : "bg-slate-100 text-slate-600"
          }`}
        >
          {faceEnrolled ? "Face ID Active ✓" : "Not Enrolled"}
        </span>
      </div>

      {feedback && (
        <div
          className={`p-3.5 rounded-xl border text-sm flex items-center gap-2 ${
            feedback.type === "ok"
              ? "bg-emerald-50 border-emerald-200 text-emerald-800"
              : "bg-red-50 border-red-200 text-red-700"
          }`}
        >
          {feedback.type === "ok" ? (
            <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
          ) : (
            <AlertCircle className="w-4 h-4 shrink-0" />
          )}
          <span>{feedback.text}</span>
        </div>
      )}

      <div className="rounded-xl border border-slate-200 p-5 bg-slate-50/70 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-primary-100 text-primary-700 flex items-center justify-center shrink-0">
            <ScanFace className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-bold text-slate-900 text-sm">
              {faceEnrolled ? "Your Face ID is Enrolled" : "Enroll Your Face ID"}
            </h4>
            <p className="text-xs text-slate-600 mt-1 max-w-xl">
              Creates a secure 128-dimension mathematical signature directly from your camera so you can sign into your student account instantly from the Login screen.
              {faceLabel ? ` Status: ${faceLabel}.` : ""}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            disabled={busy}
            onClick={() => setModalOpen(true)}
            className="py-2.5 px-4 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-xs font-bold transition-colors shadow-sm"
          >
            {faceEnrolled ? "Update Face ID" : "Set Up Face ID"}
          </button>
          {faceEnrolled && (
            <button
              type="button"
              disabled={busy}
              onClick={removeFace}
              className="p-2.5 rounded-xl border border-red-200 text-red-600 hover:bg-red-50"
              title="Remove Face ID"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      <FaceAuthModal
        open={modalOpen}
        mode="enroll"
        onClose={() => setModalOpen(false)}
        onSuccess={() => {
          setFaceEnrolled(true);
          setFaceLabel("Face ID Enrolled");
          setFeedback({ type: "ok", text: "Face ID is now active! You can sign in directly with Face ID." });
          router.refresh();
        }}
      />
    </div>
  );
}
