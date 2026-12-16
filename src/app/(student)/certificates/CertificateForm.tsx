"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  generateCertificateAction,
  generateTopicCertificateAction,
} from "@/app/actions/certificate";

export function CertificateForm({
  roleId,
  conceptId,
  defaultName = "",
  label = "Generate Certificate",
}: {
  roleId: number;
  conceptId?: number;
  defaultName?: string;
  label?: string;
}) {
  const [name, setName] = useState(defaultName);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleGenerate = async () => {
    const clean = name.trim();
    if (!clean) return alert("Please enter your full name for the certificate.");
    setLoading(true);
    const res = conceptId
      ? await generateTopicCertificateAction(roleId, conceptId, clean)
      : await generateCertificateAction(roleId, clean);

    if (res.success && res.certificateId) {
      router.push(`/certificates/${res.certificateId}`);
    } else {
      alert(res.error || "Unable to generate certificate.");
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <input
        type="text"
        placeholder="Full Name on Certificate"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="border border-slate-300 px-3 py-1.5 rounded-lg text-xs font-medium bg-white"
      />
      <button
        type="button"
        onClick={handleGenerate}
        disabled={loading}
        className="bg-primary-600 text-white px-3.5 py-1.5 rounded-lg text-xs font-bold hover:bg-primary-700 disabled:opacity-50"
      >
        {loading ? "Generating..." : label}
      </button>
    </div>
  );
}
