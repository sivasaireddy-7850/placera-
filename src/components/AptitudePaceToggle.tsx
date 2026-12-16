"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CalendarClock, Loader2, Zap } from "lucide-react";

export default function AptitudePaceToggle({
  initialMode,
}: {
  initialMode: "MASTERY" | "DAILY";
}) {
  const router = useRouter();
  const [mode, setMode] = useState<"MASTERY" | "DAILY">(initialMode);
  const [saving, setSaving] = useState(false);

  async function selectMode(nextMode: "MASTERY" | "DAILY") {
    if (nextMode === mode || saving) return;
    setSaving(true);
    const res = await fetch("/api/aptitude/pace", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ paceMode: nextMode }),
    });
    setSaving(false);
    if (res.ok) {
      setMode(nextMode);
      router.refresh();
    }
  }

  return (
    <div className="inline-flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl border border-slate-200">
      <button
        type="button"
        disabled={saving}
        onClick={() => selectMode("MASTERY")}
        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
          mode === "MASTERY"
            ? "bg-white text-primary-700 shadow-sm"
            : "text-slate-600 hover:text-slate-900"
        }`}
      >
        {saving && mode !== "MASTERY" ? (
          <Loader2 className="w-3.5 h-3.5 animate-spin" />
        ) : (
          <Zap className="w-3.5 h-3.5" />
        )}
        Mastery Unlock
      </button>
      <button
        type="button"
        disabled={saving}
        onClick={() => selectMode("DAILY")}
        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
          mode === "DAILY"
            ? "bg-white text-amber-700 shadow-sm"
            : "text-slate-600 hover:text-slate-900"
        }`}
      >
        {saving && mode !== "DAILY" ? (
          <Loader2 className="w-3.5 h-3.5 animate-spin" />
        ) : (
          <CalendarClock className="w-3.5 h-3.5" />
        )}
        1 Topic / Day Pace
      </button>
    </div>
  );
}
