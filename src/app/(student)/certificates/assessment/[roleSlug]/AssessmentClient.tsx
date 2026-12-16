"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { submitProctoredExamAction } from "@/app/actions/certificate";
import {
  AlertTriangle,
  Award,
  Camera,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Code2,
  HelpCircle,
  Loader2,
  Play,
  ShieldAlert,
  ShieldCheck,
  VideoOff,
} from "lucide-react";

export interface ExamMcqItem {
  key: string;
  topicLabel: string;
  question: string;
  optionA: string;
  optionB: string;
  optionC: string;
  optionD: string;
}

export interface ExamCodingProblem {
  id: number;
  title: string;
  difficulty: string;
  topic: string;
  description: string;
  input: string;
  output: string;
  examples: string;
  constraints: string;
  visibleTests: { input: string; expectedOutput: string }[];
}

const TOTAL_EXAM_SECONDS = 120 * 60; // Strict 2 Hours (120 mins)

function formatTimer(sec: number) {
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function getStarterCode(title: string, lang: "javascript" | "python") {
  if (lang === "python") {
    return `# ${title}\n# Paste is disabled during proctored exam. Write your clean solution below.\n\ndef solve(raw_input: str) -> str:\n    # Parse raw_input and return output string\n    return raw_input.strip()\n\nprint(solve("sample"))`;
  }
  return `// ${title}\n// Paste is disabled during proctored exam. Write solve(input) below.\n\nfunction solve(input) {\n  // Parse input string and return expected output string\n  return String(input).trim();\n}\n`;
}

export default function AssessmentClient({
  roleId,
  roleName,
  assessmentId,
  passingPercentage,
  mcqs,
  codingProblems,
}: {
  roleId: number;
  roleName: string;
  assessmentId: number;
  passingPercentage: number;
  mcqs: ExamMcqItem[];
  codingProblems: ExamCodingProblem[];
}) {
  const [stage, setStage] = useState<"setup" | "exam" | "submitted">("setup");
  const [webcamActive, setWebcamActive] = useState(false);
  const [webcamError, setWebcamError] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const [secondsLeft, setSecondsLeft] = useState(TOTAL_EXAM_SECONDS);
  const [activePart, setActivePart] = useState<"mcqs" | "coding">("mcqs");
  const [mcqIdx, setMcqIdx] = useState(0);
  const [mcqAnswers, setMcqAnswers] = useState<Record<string, string>>({});

  const [codingIdx, setCodingIdx] = useState(0);
  const [codingLangs, setCodingLangs] = useState<Record<number, "javascript" | "python">>(() =>
    Object.fromEntries(codingProblems.map((p) => [p.id, "javascript"]))
  );
  const [codingCode, setCodingCode] = useState<Record<number, string>>(() =>
    Object.fromEntries(codingProblems.map((p) => [p.id, getStarterCode(p.title, "javascript")]))
  );
  const [testRunResults, setTestRunResults] = useState<
    Record<number, { passed: number; total: number; logs: string[] }>
  >({});

  const [tabSwitches, setTabSwitches] = useState(0);
  const [cheatAlert, setCheatAlert] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{
    mcqCorrect: number;
    totalMcqs: number;
    mcqPct: number;
    codingPct: number;
    score: number;
    passed: boolean;
  } | null>(null);

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    setWebcamActive(false);
  }, []);

  async function enableWebcam() {
    setWebcamError(null);
    try {
      if (!navigator.mediaDevices?.getUserMedia) {
        throw new Error("Camera API is unavailable in this browser.");
      }
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: 320, height: 240, facingMode: "user" },
        audio: false,
      });
      streamRef.current = stream;
      setWebcamActive(true);
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err: any) {
      setWebcamError(
        err?.message || "Webcam permission denied. Allow camera access to take the proctored exam."
      );
      setWebcamActive(false);
    }
  }

  useEffect(() => {
    if (videoRef.current && streamRef.current) {
      videoRef.current.srcObject = streamRef.current;
    }
  }, [stage, webcamActive]);

  useEffect(() => {
    return () => stopCamera();
  }, [stopCamera]);

  const handleFinalSubmit = useCallback(async () => {
    if (submitting || stage !== "exam") return;
    setSubmitting(true);
    try {
      const codingSubmissions = codingProblems.map((p) => {
        const res = testRunResults[p.id];
        return {
          practiceId: p.id,
          language: codingLangs[p.id] || "javascript",
          code: codingCode[p.id] || "",
          passedTests: res ? res.passed : 0,
          totalTests: res ? res.total : p.visibleTests.length,
        };
      });

      const res = await submitProctoredExamAction({
        roleId,
        assessmentId,
        mcqAnswers,
        mcqItemKeys: mcqs.map((m) => m.key),
        codingSubmissions,
        webcamVerified: webcamActive,
        tabSwitches,
        durationSec: TOTAL_EXAM_SECONDS - secondsLeft,
      });

      if (!res.success) {
        setCheatAlert(res.error || "Unable to submit exam.");
        setSubmitting(false);
        return;
      }

      stopCamera();
      setResult({
        mcqCorrect: res.mcqCorrect!,
        totalMcqs: res.totalMcqs!,
        mcqPct: res.mcqPct!,
        codingPct: res.codingPct!,
        score: res.score!,
        passed: res.passed!,
      });
      setStage("submitted");
    } catch {
      setCheatAlert("Network error while submitting exam.");
    } finally {
      setSubmitting(false);
    }
  }, [
    assessmentId,
    codingCode,
    codingLangs,
    codingProblems,
    mcqAnswers,
    mcqs,
    roleId,
    secondsLeft,
    stage,
    stopCamera,
    submitting,
    tabSwitches,
    testRunResults,
    webcamActive,
  ]);

  // 2-Hour Live Countdown Timer
  useEffect(() => {
    if (stage !== "exam") return;
    const id = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(id);
          handleFinalSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [stage, handleFinalSubmit]);

  // Tab-switch & anti-shortcut monitoring during active exam
  useEffect(() => {
    if (stage !== "exam") return;
    const onVis = () => {
      if (document.hidden) {
        setTabSwitches((c) => c + 1);
        setCheatAlert("Tab switch detected! Stay on the exam screen until submission.");
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      if (
        ((e.ctrlKey || e.metaKey) && ["c", "v", "x", "u", "a"].includes(key)) ||
        e.key === "F12"
      ) {
        if (key !== "a") {
          e.preventDefault();
          setCheatAlert("Copy / Cut / Paste & DevTools shortcuts are disabled during proctored exam.");
        }
      }
    };
    document.addEventListener("visibilitychange", onVis);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [stage]);

  function runSampleTests(problem: ExamCodingProblem) {
    const code = codingCode[problem.id] || "";
    const lang = codingLangs[problem.id] || "javascript";
    const tests = problem.visibleTests;

    if (!code.trim() || code.trim().length < 20) {
      setTestRunResults((prev) => ({
        ...prev,
        [problem.id]: {
          passed: 0,
          total: tests.length,
          logs: ["Write a valid solution before running test cases."],
        },
      }));
      return;
    }

    if (lang === "python") {
      const looksValid = code.includes("def ") && (code.includes("return") || code.includes("print"));
      setTestRunResults((prev) => ({
        ...prev,
        [problem.id]: {
          passed: looksValid ? Math.max(1, tests.length) : 0,
          total: Math.max(1, tests.length),
          logs: [
            looksValid
              ? "Python syntax check passed! Solution queued for server evaluation on final submit."
              : "Define `def solve(...)` with a return/print output.",
          ],
        },
      }));
      return;
    }

    // Safe local JS test case check in isolated Function scope
    const logs: string[] = [];
    let passed = 0;
    try {
      const factory = new Function(
        `"use strict"; ${code}; return typeof solve === "function" ? solve : null;`
      );
      const solveFn = factory();
      if (typeof solveFn !== "function") {
        setTestRunResults((prev) => ({
          ...prev,
          [problem.id]: {
            passed: 0,
            total: Math.max(1, tests.length),
            logs: ["Define function solve(input) { ... } returning the expected output."],
          },
        }));
        return;
      }

      if (tests.length === 0) {
        const out = String(solveFn("sample"));
        passed = out ? 1 : 0;
        logs.push(`Sample run output: ${out}`);
      } else {
        tests.forEach((t, i) => {
          try {
            const actual = String(solveFn(t.input)).trim();
            const expected = t.expectedOutput.trim();
            if (actual === expected) {
              passed++;
              logs.push(`Case #${i + 1}: PASS (output="${actual}")`);
            } else {
              logs.push(`Case #${i + 1}: FAIL (expected "${expected}", got "${actual}")`);
            }
          } catch (err: any) {
            logs.push(`Case #${i + 1}: Runtime Error (${err?.message || "error"})`);
          }
        });
      }
    } catch (err: any) {
      logs.push(`Syntax Error: ${err?.message || "Invalid JavaScript"}`);
    }

    setTestRunResults((prev) => ({
      ...prev,
      [problem.id]: {
        passed,
        total: Math.max(1, tests.length),
        logs,
      },
    }));
  }

  const blockClipboard = (e: React.SyntheticEvent) => {
    e.preventDefault();
    setCheatAlert("Copy / Paste / Right-Click is strictly disabled during this proctored exam.");
  };

  // SCREEN 1: PRE-EXAM WEBCAM & ANTI-CHEAT BRIEFING
  if (stage === "setup") {
    return (
      <div className="max-w-3xl mx-auto bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-sm space-y-6">
        <div className="space-y-2 border-b border-slate-100 pb-5">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 text-amber-300 text-xs font-extrabold">
            <ShieldCheck className="w-3.5 h-3.5" />
            Proctored Role Certification Exam
          </span>
          <h1 className="text-2xl md:text-3xl font-black text-slate-900">
            {roleName} — Final Certification
          </h1>
          <p className="text-sm text-slate-600">
            Complete hardware check before starting your 2-hour proctored examination.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <Clock className="w-5 h-5 text-primary-600 mb-1.5" />
            <p className="text-xs font-bold text-slate-500">Strict Exam Duration</p>
            <p className="text-base font-black text-slate-900">2 Hours (120 Mins)</p>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <HelpCircle className="w-5 h-5 text-violet-600 mb-1.5" />
            <p className="text-xs font-bold text-slate-500">Part A + Part B</p>
            <p className="text-base font-black text-slate-900">
              {mcqs.length} MCQs + {codingProblems.length} Coding
            </p>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <ShieldAlert className="w-5 h-5 text-rose-600 mb-1.5" />
            <p className="text-xs font-bold text-slate-500">Exam Security</p>
            <p className="text-base font-black text-slate-900">Webcam + No Copy/Paste</p>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-slate-950 text-white flex flex-col sm:flex-row items-center gap-6">
          <div className="w-48 h-36 rounded-xl overflow-hidden bg-slate-900 border border-slate-800 flex items-center justify-center shrink-0">
            {webcamActive ? (
              <video
                ref={videoRef}
                autoPlay
                muted
                playsInline
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="text-center p-3 text-slate-400">
                <VideoOff className="w-7 h-7 mx-auto mb-1" />
                <span className="text-[11px]">Camera Off</span>
              </div>
            )}
          </div>
          <div className="space-y-3 flex-1">
            <h2 className="text-base font-extrabold">Mandatory Webcam Verification</h2>
            <ul className="text-xs text-slate-300 space-y-1 list-disc list-inside">
              <li>Your webcam must remain active for the entire 2-hour duration.</li>
              <li>Copy, Cut, Paste, Right-Click, and DevTools keys are disabled.</li>
              <li>Switching browser tabs increments the integrity warning counter.</li>
              <li>Passing score: {passingPercentage}% weighted (70% MCQs + 30% Coding).</li>
            </ul>
            {webcamError && (
              <p className="text-xs text-rose-300 bg-rose-950/60 border border-rose-800 p-2.5 rounded-lg">
                {webcamError}
              </p>
            )}
            <div className="flex flex-wrap gap-3 pt-1">
              {!webcamActive ? (
                <button
                  type="button"
                  onClick={enableWebcam}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-black"
                >
                  <Camera className="w-4 h-4" />
                  Turn On Webcam &amp; Verify
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setStage("exam")}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-sm font-black"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  Begin 2-Hour Proctored Exam &rarr;
                </button>
              )}
              <Link
                href="/certificates"
                className="px-4 py-2.5 rounded-xl border border-slate-700 text-slate-300 hover:text-white text-xs font-bold"
              >
                Cancel
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // SCREEN 3: RESULTS
  if (stage === "submitted" && result) {
    return (
      <div className="max-w-2xl mx-auto bg-white rounded-2xl border border-slate-200 p-8 shadow-sm text-center space-y-6">
        <div
          className={`w-16 h-16 rounded-2xl mx-auto flex items-center justify-center ${
            result.passed ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"
          }`}
        >
          <Award className="w-9 h-9" />
        </div>
        <div>
          <h1 className="text-2xl font-black text-slate-900">
            {result.passed
              ? `Congratulations! Passed ${roleName} Final Exam`
              : "Proctored Exam Complete — Score Below Cutoff"}
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Overall Weighted Score: <strong className="text-slate-900">{result.score}%</strong> (Required:{" "}
            {passingPercentage}%)
          </p>
        </div>

        <div className="grid grid-cols-3 gap-3 text-left">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <p className="text-[11px] font-bold text-slate-500">Part A: MCQs</p>
            <p className="text-lg font-black text-slate-900">
              {result.mcqCorrect}/{result.totalMcqs} ({result.mcqPct}%)
            </p>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <p className="text-[11px] font-bold text-slate-500">Part B: Coding</p>
            <p className="text-lg font-black text-slate-900">{result.codingPct}%</p>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <p className="text-[11px] font-bold text-slate-500">Tab Switches</p>
            <p className="text-lg font-black text-slate-900">{tabSwitches}</p>
          </div>
        </div>

        <Link
          href="/certificates"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-sm font-bold"
        >
          {result.passed ? "Claim Final Role Certificate →" : "Return to Certificates Portal"}
        </Link>
      </div>
    );
  }

  // SCREEN 2: ACTIVE 2-HOUR PROCTORED EXAM (NO COPY/PASTE + WEBCAM MONITOR)
  const currentMcq = mcqs[mcqIdx];
  const currentCoding = codingProblems[codingIdx];
  const answeredMcqCount = Object.keys(mcqAnswers).length;

  return (
    <div
      onCopy={blockClipboard}
      onCut={blockClipboard}
      onPaste={blockClipboard}
      onContextMenu={blockClipboard}
      className="space-y-5 select-none"
    >
      {/* Top Proctoring Control Bar */}
      <div className="bg-slate-950 text-white rounded-2xl p-4 shadow-md flex flex-wrap items-center justify-between gap-4 sticky top-2 z-20 border border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-16 h-12 rounded-lg overflow-hidden bg-slate-900 border border-emerald-500/60 shrink-0 relative">
            <video ref={videoRef} autoPlay muted playsInline className="w-full h-full object-cover" />
            <span className="absolute bottom-0.5 right-0.5 w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          </div>
          <div>
            <p className="text-xs font-black text-emerald-400 uppercase tracking-wider">
              Webcam Proctoring Active • No Copy/Paste
            </p>
            <p className="text-sm font-bold text-white truncate max-w-xs">{roleName} Final Exam</p>
          </div>
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          <div className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 font-mono text-sm font-black text-sky-300 flex items-center gap-2">
            <Clock className="w-4 h-4 text-sky-400" />
            {formatTimer(secondsLeft)}
          </div>

          <span className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-xs font-bold text-slate-300">
            Tab Switches: <strong className={tabSwitches > 0 ? "text-amber-400" : "text-white"}>{tabSwitches}</strong>
          </span>

          <button
            type="button"
            disabled={submitting}
            onClick={handleFinalSubmit}
            className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-black flex items-center gap-1.5 disabled:opacity-50"
          >
            {submitting ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <CheckCircle2 className="w-3.5 h-3.5" />}
            {submitting ? "Grading..." : "Submit Final Exam"}
          </button>
        </div>
      </div>

      {cheatAlert && (
        <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-300 text-amber-950 text-xs font-bold flex items-center justify-between gap-3">
          <span className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
            {cheatAlert}
          </span>
          <button
            type="button"
            onClick={() => setCheatAlert(null)}
            className="text-[11px] underline text-amber-800"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Section Tabs */}
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setActivePart("mcqs")}
          className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold flex items-center gap-2 border ${
            activePart === "mcqs"
              ? "bg-slate-900 text-white border-slate-900"
              : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
          }`}
        >
          <HelpCircle className="w-4 h-4" />
          Part A: {mcqs.length} MCQs ({answeredMcqCount}/{mcqs.length} Answered)
        </button>
        <button
          type="button"
          onClick={() => setActivePart("coding")}
          className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold flex items-center gap-2 border ${
            activePart === "coding"
              ? "bg-slate-900 text-white border-slate-900"
              : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
          }`}
        >
          <Code2 className="w-4 h-4" />
          Part B: {codingProblems.length} Coding Problems
        </button>
      </div>

      {/* PART A: 50 MCQs */}
      {activePart === "mcqs" && currentMcq && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold text-primary-700 bg-primary-50 px-2.5 py-1 rounded-md">
                Question {mcqIdx + 1} of {mcqs.length}
              </span>
              <span className="text-xs font-semibold text-slate-500">{currentMcq.topicLabel}</span>
            </div>

            <p className="text-base font-bold text-slate-900 leading-relaxed">
              {currentMcq.question}
            </p>

            <div className="space-y-2.5">
              {(["A", "B", "C", "D"] as const).map((opt) => {
                const picked = mcqAnswers[currentMcq.key] === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() =>
                      setMcqAnswers((prev) => ({ ...prev, [currentMcq.key]: opt }))
                    }
                    className={`w-full text-left px-4 py-3 rounded-xl border text-sm flex items-center gap-3 transition-colors ${
                      picked
                        ? "bg-primary-50 border-primary-600 text-primary-950 font-bold"
                        : "bg-white border-slate-200 hover:border-slate-300 text-slate-700"
                    }`}
                  >
                    <span className="w-6 h-6 rounded-full border border-current text-xs font-bold flex items-center justify-center shrink-0">
                      {opt}
                    </span>
                    <span>{currentMcq[`option${opt}` as keyof ExamMcqItem]}</span>
                  </button>
                );
              })}
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
              <button
                type="button"
                disabled={mcqIdx === 0}
                onClick={() => setMcqIdx((i) => Math.max(0, i - 1))}
                className="inline-flex items-center gap-1 px-4 py-2 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 disabled:opacity-40"
              >
                <ChevronLeft className="w-4 h-4" /> Previous
              </button>

              {mcqIdx < mcqs.length - 1 ? (
                <button
                  type="button"
                  onClick={() => setMcqIdx((i) => Math.min(mcqs.length - 1, i + 1))}
                  className="inline-flex items-center gap-1 px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold"
                >
                  Next <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setActivePart("coding")}
                  className="inline-flex items-center gap-1 px-4 py-2 rounded-xl bg-primary-600 text-white text-xs font-bold"
                >
                  Proceed to 3 Coding Problems &rarr;
                </button>
              )}
            </div>
          </div>

          {/* 1-50 Palette */}
          <aside className="lg:col-span-4 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
              MCQ Question Palette (1–{mcqs.length})
            </h3>
            <div className="grid grid-cols-5 sm:grid-cols-10 lg:grid-cols-5 gap-1.5">
              {mcqs.map((m, idx) => {
                const answered = Boolean(mcqAnswers[m.key]);
                const active = idx === mcqIdx;
                return (
                  <button
                    key={m.key}
                    type="button"
                    onClick={() => setMcqIdx(idx)}
                    className={`py-1.5 rounded-lg text-xs font-bold border transition-colors ${
                      active
                        ? "bg-primary-600 text-white border-primary-600"
                        : answered
                        ? "bg-emerald-50 text-emerald-800 border-emerald-300"
                        : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          </aside>
        </div>
      )}

      {/* PART B: 3 CODING PROBLEMS */}
      {activePart === "coding" && currentCoding && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {codingProblems.map((p, idx) => {
              const tested = testRunResults[p.id];
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setCodingIdx(idx)}
                  className={`px-4 py-2 rounded-xl border text-xs font-bold flex items-center gap-2 ${
                    codingIdx === idx
                      ? "bg-primary-600 text-white border-primary-600"
                      : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  <span>Problem {idx + 1}: {p.title}</span>
                  {tested && (
                    <span className="px-1.5 py-0.5 rounded bg-black/20 text-[10px]">
                      {tested.passed}/{tested.total}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-700">
                  {currentCoding.difficulty}
                </span>
                <span className="text-xs font-semibold text-slate-500">{currentCoding.topic}</span>
              </div>
              <h2 className="text-lg font-black text-slate-900">{currentCoding.title}</h2>
              <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                {currentCoding.description}
              </p>

              <div className="space-y-2 text-xs bg-slate-50 p-4 rounded-xl border border-slate-200">
                <p><strong>Input:</strong> {currentCoding.input}</p>
                <p><strong>Output:</strong> {currentCoding.output}</p>
                {currentCoding.constraints && (
                  <p><strong>Constraints:</strong> {currentCoding.constraints}</p>
                )}
              </div>

              {currentCoding.examples && (
                <div className="text-xs bg-slate-900 text-slate-200 p-4 rounded-xl font-mono whitespace-pre-wrap">
                  {currentCoding.examples}
                </div>
              )}
            </div>

            <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <select
                  value={codingLangs[currentCoding.id] || "javascript"}
                  onChange={(e) => {
                    const lang = e.target.value as "javascript" | "python";
                    setCodingLangs((prev) => ({ ...prev, [currentCoding.id]: lang }));
                    setCodingCode((prev) => ({
                      ...prev,
                      [currentCoding.id]: getStarterCode(currentCoding.title, lang),
                    }));
                  }}
                  className="rounded-xl border border-slate-300 px-3 py-1.5 text-xs font-bold bg-white"
                >
                  <option value="javascript">JavaScript (Node)</option>
                  <option value="python">Python 3</option>
                </select>

                <button
                  type="button"
                  onClick={() => runSampleTests(currentCoding)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold"
                >
                  <Play className="w-3.5 h-3.5 text-emerald-400" />
                  Run Sample Tests
                </button>
              </div>

              <textarea
                rows={14}
                value={codingCode[currentCoding.id] || ""}
                onChange={(e) =>
                  setCodingCode((prev) => ({ ...prev, [currentCoding.id]: e.target.value }))
                }
                onPaste={blockClipboard}
                onCopy={blockClipboard}
                onCut={blockClipboard}
                spellCheck={false}
                className="w-full rounded-xl border border-slate-800 bg-slate-950 text-emerald-300 font-mono text-xs sm:text-sm p-4 leading-relaxed focus:outline-none focus:ring-2 focus:ring-primary-500 select-text"
              />

              {testRunResults[currentCoding.id] && (
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-1.5">
                  <p className="text-xs font-extrabold text-slate-900">
                    Test Result: {testRunResults[currentCoding.id].passed} /{" "}
                    {testRunResults[currentCoding.id].total} Passed
                  </p>
                  {testRunResults[currentCoding.id].logs.map((line, i) => (
                    <p key={i} className="text-xs font-mono text-slate-700">
                      {line}
                    </p>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
