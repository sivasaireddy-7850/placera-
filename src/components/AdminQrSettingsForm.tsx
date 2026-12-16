"use client";

import { useState } from "react";
import { Upload, Save, CheckCircle2, QrCode, Loader2 } from "lucide-react";
import { updatePaymentSettingsAction } from "@/app/actions/admin-payments";

interface Props {
  settings: {
    trialDays: number;
    upiId: string;
    payeeName: string;
    qrImageData: string;
    adminEmail: string;
    instructions: string;
  };
  sampleDynamicQrUrl: string;
}

export default function AdminQrSettingsForm({ settings, sampleDynamicQrUrl }: Props) {
  const [preview, setPreview] = useState<string>(settings.qrImageData);
  const [saving, setSaving] = useState(false);
  const [savedBanner, setSavedBanner] = useState(false);

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setPreview(reader.result);
      }
    };
    reader.readAsDataURL(file);
  }

  async function handleSubmit(formData: FormData) {
    setSaving(true);
    setSavedBanner(false);
    try {
      await updatePaymentSettingsAction(formData);
      setSavedBanner(true);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form action={handleSubmit} className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
        <div>
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <QrCode className="w-5 h-5 text-primary-600" />
            Admin UPI ID, Scanned QR Code &amp; 10-Day Trial Configuration
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Students see this UPI ID, QR code, and contact email automatically after their free trial expires.
          </p>
        </div>
        {savedBanner && (
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
            <CheckCircle2 className="w-4 h-4" />
            Payment Settings Saved
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Admin UPI ID *</label>
            <input
              type="text"
              name="upiId"
              required
              defaultValue={settings.upiId}
              placeholder="yourname@okaxis / 9876543210@ybl"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Payee / Brand Name *</label>
            <input
              type="text"
              name="payeeName"
              required
              defaultValue={settings.payeeName}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Admin Notification / Contact Email</label>
            <input
              type="email"
              name="adminEmail"
              required
              defaultValue={settings.adminEmail}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Free Trial Period (Days)</label>
            <input
              type="number"
              name="trialDays"
              min={0}
              max={365}
              defaultValue={settings.trialDays}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
            <p className="text-[11px] text-slate-500 mt-1">
              Default: 10 days free, then ₹500 (Easy) / ₹1,000 (Medium) / ₹1,500 (Hard) per role.
            </p>
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-bold text-slate-700 mb-1">Checkout Instructions for Students</label>
            <textarea
              name="instructions"
              rows={3}
              defaultValue={settings.instructions}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
        </div>

        <div className="lg:col-span-4 rounded-xl border border-slate-200 bg-slate-50 p-4 flex flex-col items-center justify-between gap-3 text-center">
          <p className="text-xs font-bold text-slate-800">
            {preview ? "Uploaded Admin Scanned QR" : "Auto Dynamic UPI QR Preview"}
          </p>
          <img
            src={preview || sampleDynamicQrUrl}
            alt="UPI Payment QR"
            className="w-40 h-40 object-contain bg-white rounded-xl border border-slate-200 p-1.5 shadow-sm"
          />
          <div className="w-full space-y-2">
            <label className="w-full cursor-pointer inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-white border border-slate-300 hover:bg-slate-100 text-xs font-bold text-slate-700">
              <Upload className="w-3.5 h-3.5 text-primary-600" />
              Upload Scanned QR (PNG/JPG)
              <input type="file" name="qrFile" accept="image/*" onChange={handleFileChange} className="hidden" />
            </label>
            {preview && (
              <label className="inline-flex items-center gap-1.5 text-[11px] text-slate-600 cursor-pointer">
                <input type="checkbox" name="clearQr" onChange={(e) => e.target.checked && setPreview("")} />
                Clear uploaded image &amp; use dynamic UPI QR
              </label>
            )}
          </div>
        </div>
      </div>

      <div className="flex justify-end pt-2">
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary-600 hover:bg-primary-700 text-white text-sm font-bold disabled:opacity-50"
        >
          {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          Save Payment &amp; QR Settings
        </button>
      </div>
    </form>
  );
}
