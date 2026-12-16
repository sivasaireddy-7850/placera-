"use client";

import { useState } from "react";
import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  Edit3,
  FileText,
  FileUp,
  History,
  Loader2,
  Sparkles,
  Target,
  XCircle,
} from "lucide-react";

interface RoleOption {
  slug: string;
  name: string;
  category: string;
}

interface ScanHistoryItem {
  id: number;
  roleSlug: string | null;
  roleName: string;
  fileName: string;
  overallScore: number;
  keywordScore: number;
  sectionScore: number;
  impactScore: number;
  matchedKeywords: string;
  missingKeywords: string;
  suggestions: string;
  createdAt: string | Date;
}

interface BulletDiagnostic {
  line: string;
  issue: string;
  rewriteHint: string;
}

interface AnalysisView {
  overallScore: number;
  keywordScore: number;
  sectionScore: number;
  impactScore: number;
  wordCount?: number;
  metricCount?: number;
  actionVerbCount?: number;
  matchedKeywords: string[];
  missingKeywords: string[];
  softSkillsMatched?: string[];
  softSkillsMissing?: string[];
  suggestions: string[];
  sectionsDetected?: { name: string; found: boolean }[];
  formattingChecks?: { label: string; passed: boolean; detail: string }[];
  bulletDiagnostics?: BulletDiagnostic[];
  roleName: string;
  fileName: string;
  extractedText?: string;
}

export default function AtsCheckerClient({
  roles,
  initialHistory,
  defaultRoleSlug,
}: {
  roles: RoleOption[];
  initialHistory: ScanHistoryItem[];
  defaultRoleSlug?: string;
}) {
  const [inputMode, setInputMode] = useState<"file" | "paste">("file");
  const [file, setFile] = useState<File | null>(null);
  const [resumeText, setResumeText] = useState("");
  const [roleSlug, setRoleSlug] = useState(defaultRoleSlug || roles[0]?.slug || "");
  const [jobDescription, setJobDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<ScanHistoryItem[]>(initialHistory);
  const [result, setResult] = useState<AnalysisView | null>(() => {
    if (initialHistory.length === 0) return null;
    const latest = initialHistory[0];
    return {
      overallScore: latest.overallScore,
      keywordScore: latest.keywordScore,
      sectionScore: latest.sectionScore,
      impactScore: latest.impactScore,
      matchedKeywords: JSON.parse(latest.matchedKeywords || "[]"),
      missingKeywords: JSON.parse(latest.missingKeywords || "[]"),
      suggestions: JSON.parse(latest.suggestions || "[]"),
      roleName: latest.roleName,
      fileName: latest.fileName,
    };
  });

  async function handleAnalyze(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (inputMode === "file" && !file) {
      setError("Please select a .pdf, .docx, or .txt resume file to analyze.");
      return;
    }
    if (inputMode === "paste" && resumeText.trim().length < 40) {
      setError("Paste at least 40 characters of your resume text.");
      return;
    }

    setLoading(true);
    try {
      const formData = new FormData();
      if (inputMode === "file" && file) {
        formData.append("file", file);
      } else {
        formData.append("resumeText", resumeText);
      }
      if (roleSlug) formData.append("roleSlug", roleSlug);
      if (jobDescription.trim()) formData.append("jobDescription", jobDescription.trim());

      const res = await fetch("/api/ats/analyze", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Unable to analyze resume.");
      }

      const view: AnalysisView = {
        overallScore: data.analysis.overallScore,
        keywordScore: data.analysis.keywordScore,
        sectionScore: data.analysis.sectionScore,
        impactScore: data.analysis.impactScore,
        wordCount: data.analysis.wordCount,
        metricCount: data.analysis.metricCount,
        actionVerbCount: data.analysis.actionVerbCount,
        matchedKeywords: data.analysis.matchedKeywords,
        missingKeywords: data.analysis.missingKeywords,
        softSkillsMatched: data.analysis.softSkillsMatched,
        softSkillsMissing: data.analysis.softSkillsMissing,
        suggestions: data.analysis.suggestions,
        sectionsDetected: data.analysis.sectionsDetected,
        formattingChecks: data.analysis.formattingChecks,
        bulletDiagnostics: data.analysis.bulletDiagnostics,
        roleName: data.roleName,
        fileName: data.scan.fileName,
        extractedText: data.extractedText,
      };
      setResult(view);
      setHistory((prev) => [data.scan, ...prev].slice(0, 15));
    } catch (err: any) {
      setError(err?.message || "ATS scan failed.");
    } finally {
      setLoading(false);
    }
  }

  function enablePowerEdit() {
    if (result?.extractedText) {
      setResumeText(result.extractedText);
      setInputMode("paste");
    }
  }

  function loadHistoryScan(item: ScanHistoryItem) {
    setResult({
      overallScore: item.overallScore,
      keywordScore: item.keywordScore,
      sectionScore: item.sectionScore,
      impactScore: item.impactScore,
      matchedKeywords: JSON.parse(item.matchedKeywords || "[]"),
      missingKeywords: JSON.parse(item.missingKeywords || "[]"),
      suggestions: JSON.parse(item.suggestions || "[]"),
      roleName: item.roleName,
      fileName: item.fileName,
    });
  }

  const scoreTone =
    !result
      ? "text-slate-700"
      : result.overallScore >= 75
      ? "text-emerald-600"
      : result.overallScore >= 50
      ? "text-amber-600"
      : "text-red-600";

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      <div className="lg:col-span-5 space-y-6">
        <form
          onSubmit={handleAnalyze}
          className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-5"
        >
          <div className="flex rounded-xl bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => setInputMode("file")}
              className={`flex-1 py-2 text-xs font-bold rounded-lg transition-colors ${
                inputMode === "file"
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Upload PDF / DOCX / TXT
            </button>
            <button
              type="button"
              onClick={() => setInputMode("paste")}
              className={`flex-1 py-2 text-xs font-bold rounded-lg transition-colors ${
                inputMode === "paste"
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Power Edit / Paste Text
            </button>
          </div>

          {inputMode === "file" ? (
            <div>
              <label className="block text-sm font-semibold text-slate-800 mb-2">
                Resume Document (.pdf, .docx, .txt)
              </label>
              <label className="flex flex-col items-center justify-center border-2 border-dashed border-slate-300 hover:border-primary-500 rounded-xl p-6 cursor-pointer bg-slate-50/70 transition-colors text-center">
                <FileUp className="w-8 h-8 text-primary-600 mb-2" />
                <span className="text-sm font-semibold text-slate-800">
                  {file ? file.name : "Click to select your resume file"}
                </span>
                <span className="text-xs text-slate-500 mt-1">
                  Max 5 MB • Text-selectable PDF, DOCX, or TXT
                </span>
                <input
                  type="file"
                  accept=".pdf,.docx,.txt,.md"
                  className="hidden"
                  onChange={(e) => setFile(e.target.files?.[0] || null)}
                />
              </label>
            </div>
          ) : (
            <div>
              <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                Resume Power Editor (Edit &amp; Re-Scan Live)
              </label>
              <textarea
                rows={9}
                value={resumeText}
                onChange={(e) => setResumeText(e.target.value)}
                placeholder="Paste your full resume summary, skills, projects, internships, and education..."
                className="w-full rounded-xl border border-slate-300 p-3 text-xs leading-relaxed font-mono focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-semibold text-slate-800 mb-1.5">
              Target PLACERA Career Role
            </label>
            <select
              value={roleSlug}
              onChange={(e) => setRoleSlug(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              {roles.map((r) => (
                <option key={r.slug} value={r.slug}>
                  {r.name} ({r.category})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-800 mb-1.5">
              Optional Company Job Description (JD)
            </label>
            <textarea
              rows={4}
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="Paste a company JD (e.g., TCS Prime, Amazon SDE, Infosys SP) to score exact hard + soft skill overlap..."
              className="w-full rounded-xl border border-slate-300 p-3 text-xs focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>

          {error && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 px-4 rounded-xl bg-primary-600 hover:bg-primary-700 disabled:opacity-50 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-sm transition-colors"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
            {loading ? "Running Deep ATS Audit..." : "Analyze Resume (Jobscan + Impact Audit)"}
          </button>
        </form>

        {history.length > 0 && (
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2 mb-3">
              <History className="w-4 h-4 text-primary-600" />
              Recent ATS Scans
            </h3>
            <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
              {history.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => loadHistoryScan(item)}
                  className="w-full text-left p-3 rounded-xl border border-slate-200 hover:border-primary-300 hover:bg-slate-50 transition-colors flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-slate-900 truncate">{item.fileName}</p>
                    <p className="text-[11px] text-slate-500 truncate">{item.roleName}</p>
                  </div>
                  <span
                    className={`px-2.5 py-1 rounded-full text-xs font-extrabold shrink-0 ${
                      item.overallScore >= 75
                        ? "bg-emerald-100 text-emerald-800"
                        : item.overallScore >= 50
                        ? "bg-amber-100 text-amber-800"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {item.overallScore}%
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="lg:col-span-7">
        {!result ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center shadow-sm h-full flex flex-col items-center justify-center">
            <div className="w-16 h-16 rounded-2xl bg-primary-50 text-primary-600 flex items-center justify-center mb-4">
              <Target className="w-8 h-8" />
            </div>
            <h2 className="text-xl font-bold text-slate-900">Ready for Deep ATS &amp; Recruiter Audit</h2>
            <p className="text-sm text-slate-600 mt-2 max-w-md">
              Combines Jobscan-style Hard/Soft Skill Gap matching with Resume Worded line-by-line bullet impact checks and Power Edit live re-scoring.
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-100">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary-700 bg-primary-50 px-2.5 py-1 rounded-full">
                      <FileText className="w-3.5 h-3.5" />
                      {result.fileName}
                    </span>
                    {result.extractedText && (
                      <button
                        type="button"
                        onClick={enablePowerEdit}
                        className="inline-flex items-center gap-1 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 px-2.5 py-1 rounded-full"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        Power Edit Live
                      </button>
                    )}
                  </div>
                  <h2 className="text-xl font-extrabold text-slate-900">
                    ATS Report: {result.roleName}
                  </h2>
                </div>
                <div className="text-left sm:text-right">
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Overall Match Score
                  </span>
                  <div className={`text-4xl font-black ${scoreTone}`}>
                    {result.overallScore}
                    <span className="text-lg font-semibold text-slate-400">/100</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-5">
                <div className="rounded-xl bg-slate-50 p-4 border border-slate-100">
                  <p className="text-xs font-semibold text-slate-500">Hard Keywords (50%)</p>
                  <p className="text-2xl font-extrabold text-slate-900 mt-1">{result.keywordScore}%</p>
                </div>
                <div className="rounded-xl bg-slate-50 p-4 border border-slate-100">
                  <p className="text-xs font-semibold text-slate-500">ATS Sections (25%)</p>
                  <p className="text-2xl font-extrabold text-slate-900 mt-1">{result.sectionScore}%</p>
                </div>
                <div className="rounded-xl bg-slate-50 p-4 border border-slate-100">
                  <p className="text-xs font-semibold text-slate-500">Impact &amp; Metrics (25%)</p>
                  <p className="text-2xl font-extrabold text-slate-900 mt-1">{result.impactScore}%</p>
                </div>
              </div>
            </div>

            {result.formattingChecks && (
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-3">
                  Recruiter &amp; ATS Parser Diagnostics
                </h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  {result.formattingChecks.map((chk) => (
                    <div
                      key={chk.label}
                      className={`p-3 rounded-xl border text-xs ${
                        chk.passed
                          ? "bg-emerald-50/60 border-emerald-200 text-emerald-900"
                          : "bg-amber-50/70 border-amber-200 text-amber-900"
                      }`}
                    >
                      <div className="flex items-center gap-2 font-bold">
                        {chk.passed ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        ) : (
                          <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                        )}
                        <span>{chk.label}</span>
                      </div>
                      <p className="mt-1 opacity-85">{chk.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {result.sectionsDetected && (
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-3">
                  Standard ATS Section Check
                </h3>
                <div className="grid sm:grid-cols-2 gap-2.5">
                  {result.sectionsDetected.map((sec) => (
                    <div
                      key={sec.name}
                      className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border text-xs font-semibold ${
                        sec.found
                          ? "bg-emerald-50/70 border-emerald-200 text-emerald-800"
                          : "bg-red-50/70 border-red-200 text-red-700"
                      }`}
                    >
                      {sec.found ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      ) : (
                        <XCircle className="w-4 h-4 text-red-500 shrink-0" />
                      )}
                      <span>{sec.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="grid sm:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
                <h3 className="text-sm font-bold text-emerald-800 mb-3">
                  Matched Hard Skills ({result.matchedKeywords.length})
                </h3>
                {result.matchedKeywords.length === 0 ? (
                  <p className="text-xs text-slate-500">No target keywords matched yet.</p>
                ) : (
                  <div className="flex flex-wrap gap-1.5">
                    {result.matchedKeywords.map((kw) => (
                      <span
                        key={kw}
                        className="px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold"
                      >
                        {kw}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
                <h3 className="text-sm font-bold text-amber-800 mb-3">
                  Missing Hard Skills ({result.missingKeywords.length})
                </h3>
                {result.missingKeywords.length === 0 ? (
                  <p className="text-xs text-emerald-700 font-medium">
                    Excellent! All tracked role skills were found.
                  </p>
                ) : (
                  <div className="flex flex-wrap gap-1.5">
                    {result.missingKeywords.map((kw) => (
                      <span
                        key={kw}
                        className="px-2.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-semibold"
                      >
                        {kw}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {(result.softSkillsMatched || result.softSkillsMissing) && (
              <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
                <h3 className="text-sm font-bold text-slate-900 mb-2">
                  Soft Skills &amp; Collaboration Keywords
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {result.softSkillsMatched?.map((sk) => (
                    <span
                      key={sk}
                      className="px-2.5 py-1 rounded-full bg-sky-50 border border-sky-200 text-sky-800 text-xs font-semibold capitalize"
                    >
                      ✓ {sk}
                    </span>
                  ))}
                  {result.softSkillsMissing?.map((sk) => (
                    <span
                      key={sk}
                      className="px-2.5 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-600 text-xs font-medium capitalize"
                    >
                      + Consider adding: {sk}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {result.bulletDiagnostics && result.bulletDiagnostics.length > 0 && (
              <div className="bg-white rounded-2xl border border-amber-200 p-6 shadow-sm space-y-3">
                <h3 className="text-sm font-bold text-amber-900 uppercase tracking-wider">
                  Line-by-Line Bullet Weakness Audit (Resume Worded Style)
                </h3>
                <div className="space-y-3">
                  {result.bulletDiagnostics.map((b, idx) => (
                    <div key={idx} className="p-3.5 rounded-xl bg-amber-50/50 border border-amber-200 space-y-1">
                      <p className="text-xs font-mono text-slate-800 line-clamp-2">&ldquo;{b.line}&rdquo;</p>
                      <p className="text-xs font-bold text-red-700">{b.issue}</p>
                      <p className="text-xs text-emerald-800 font-medium">{b.rewriteHint}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-3">
                Priority Fixes to Improve Your Shortlist Rate
              </h3>
              <ul className="space-y-2.5">
                {result.suggestions.map((tip, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <span className="w-5 h-5 rounded-full bg-primary-100 text-primary-700 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                      {i + 1}
                    </span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
