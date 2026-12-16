"use client";

import { useEffect, useRef, useState } from "react";
import {
  CheckCircle2,
  Clock,
  Eye,
  EyeOff,
  History,
  Loader2,
  MessageSquareCode,
  Mic,
  MicOff,
  Play,
  RotateCcw,
  Sparkles,
  Star,
} from "lucide-react";

interface RoleOption {
  slug: string;
  name: string;
  category: string;
}

interface QuestionPrompt {
  id: string;
  round: "Technical" | "Scenario & Design" | "HR & Behavioral";
  topicTag: string;
  question: string;
  followUpQuestion?: string;
  focusAreas: string[];
  modelAnswer: string;
}

interface SessionHistoryItem {
  id: number;
  roleSlug: string;
  roleName: string;
  roundType: string;
  overallScore: number;
  durationSec: number;
  createdAt: string | Date;
}

function analyzeDraftSignals(text: string) {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  const hasContext = /\b(when|while|project|system|production|team|situation|problem|goal|task)\b/i.test(text);
  const hasAction = /\b(built|designed|implemented|debugged|refactored|configured|wrote|used|analyzed|action)\b/i.test(text);
  const hasResult = /(\d+%|\d+x|\bms\b|\bseconds\b|\busers\b|reduced|improved|result|outcome|fixed)/i.test(text);
  return { words, hasContext, hasAction, hasResult };
}

export default function MockInterviewClient({
  roles,
  initialSessions,
  defaultRoleSlug,
}: {
  roles: RoleOption[];
  initialSessions: SessionHistoryItem[];
  defaultRoleSlug?: string;
}) {
  const [roleSlug, setRoleSlug] = useState(defaultRoleSlug || roles[0]?.slug || "software-engineer-sde");
  const [roundType, setRoundType] = useState<"FULL_MOCK" | "TECHNICAL" | "HR_BEHAVIORAL">("FULL_MOCK");
  const [companyStyle, setCompanyStyle] = useState<"PRODUCT" | "FAANG" | "MNC_CAMPUS">("PRODUCT");
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [activeRoleName, setActiveRoleName] = useState<string>("");
  const [questions, setQuestions] = useState<QuestionPrompt[] | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [ratings, setRatings] = useState<Record<string, number>>({});
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [elapsedSec, setElapsedSec] = useState(0);
  const [completedScore, setCompletedScore] = useState<number | null>(null);
  const [sessions, setSessions] = useState<SessionHistoryItem[]>(initialSessions);
  const [listening, setListening] = useState(false);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    if (!questions || completedScore !== null) return;
    const timer = setInterval(() => setElapsedSec((s) => s + 1), 1000);
    return () => clearInterval(timer);
  }, [questions, completedScore]);

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {}
      }
    };
  }, []);

  function toggleVoiceDictation(qId: string) {
    if (listening && recognitionRef.current) {
      recognitionRef.current.stop();
      setListening(false);
      return;
    }

    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Voice dictation works in Chrome/Edge. You can type your answer directly.");
      return;
    }

    const rec = new SpeechRecognition();
    rec.lang = "en-US";
    rec.interimResults = false;
    rec.continuous = true;
    rec.onresult = (event: any) => {
      let transcript = "";
      for (let i = event.resultIndex; i < event.results.length; i++) {
        transcript += event.results[i][0].transcript + " ";
      }
      setNotes((prev) => ({
        ...prev,
        [qId]: `${prev[qId] || ""}${prev[qId] ? " " : ""}${transcript.trim()}`,
      }));
    };
    rec.onerror = () => setListening(false);
    rec.onend = () => setListening(false);
    recognitionRef.current = rec;
    rec.start();
    setListening(true);
  }

  async function startInterview() {
    setLoading(true);
    setCompletedScore(null);
    setElapsedSec(0);
    setNotes({});
    setRatings({});
    setRevealed({});
    setCurrentIndex(0);

    try {
      const res = await fetch(
        `/api/mock-interviews?roleSlug=${encodeURIComponent(roleSlug)}&roundType=${encodeURIComponent(
          roundType
        )}&companyStyle=${encodeURIComponent(companyStyle)}`
      );
      const data = await res.json();
      if (res.ok && Array.isArray(data.questions)) {
        setQuestions(data.questions);
        setActiveRoleName(data.roleName);
      }
    } finally {
      setLoading(false);
    }
  }

  async function finishAndSave() {
    if (!questions) return;
    if (recognitionRef.current && listening) {
      recognitionRef.current.stop();
      setListening(false);
    }
    setSaving(true);
    const items = questions.map((q) => ({
      question: q.question,
      topicTag: q.topicTag,
      notes: notes[q.id] || "",
      selfScore: ratings[q.id] || 3,
    }));

    try {
      const res = await fetch("/api/mock-interviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          roleSlug,
          roleName: activeRoleName,
          roundType,
          items,
          durationSec: elapsedSec,
        }),
      });
      const data = await res.json();
      if (res.ok && data.session) {
        setCompletedScore(data.session.overallScore);
        setSessions((prev) => [data.session, ...prev].slice(0, 15));
      }
    } finally {
      setSaving(false);
    }
  }

  const formatDuration = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  };

  const currentQ = questions?.[currentIndex] ?? null;
  const draftSignals = currentQ ? analyzeDraftSignals(notes[currentQ.id] || "") : null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      <div className="lg:col-span-4 space-y-6">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
          <h2 className="text-base font-extrabold text-slate-900">Configure Mock Round</h2>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              Target Career Track
            </label>
            <select
              value={roleSlug}
              onChange={(e) => setRoleSlug(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              {roles.map((r) => (
                <option key={r.slug} value={r.slug}>
                  {r.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              Company Interview Standard
            </label>
            <select
              value={companyStyle}
              onChange={(e) => setCompanyStyle(e.target.value as any)}
              className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-xs font-semibold bg-white focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="PRODUCT">Product Tech / Engineering Standard</option>
              <option value="FAANG">FAANG / Amazon Scale &amp; Trade-off Bar</option>
              <option value="MNC_CAMPUS">Campus MNC Drive (TCS / Infosys / Accenture)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              Interview Round Type
            </label>
            <div className="grid grid-cols-1 gap-2">
              {[
                { id: "FULL_MOCK", label: "Full Placement Mock (Tech + HR STAR)" },
                { id: "TECHNICAL", label: "Deep Technical & Architecture Round" },
                { id: "HR_BEHAVIORAL", label: "HR & Behavioral STAR Round" },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setRoundType(opt.id as any)}
                  className={`text-left px-3.5 py-2.5 rounded-xl border text-xs font-bold transition-colors ${
                    roundType === opt.id
                      ? "bg-primary-50 border-primary-600 text-primary-900"
                      : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            disabled={loading}
            onClick={startInterview}
            className="w-full py-3 px-4 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-sm font-bold flex items-center justify-center gap-2 shadow-sm disabled:opacity-50"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
            {questions ? "Start Fresh Mock Session" : "Start Mock Interview"}
          </button>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2 mb-3">
            <History className="w-4 h-4 text-primary-600" />
            Completed Sessions
          </h3>
          {sessions.length === 0 ? (
            <p className="text-xs text-slate-500">
              Complete a mock round to log your readiness score history.
            </p>
          ) : (
            <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
              {sessions.map((sess) => (
                <div
                  key={sess.id}
                  className="p-3 rounded-xl border border-slate-200 bg-slate-50/70 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-slate-900 truncate">{sess.roleName}</p>
                    <p className="text-[11px] text-slate-500">
                      {sess.roundType.replace("_", " ")} • {formatDuration(sess.durationSec)}
                    </p>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-primary-100 text-primary-800 text-xs font-extrabold shrink-0">
                    {sess.overallScore}%
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="lg:col-span-8">
        {!questions ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center shadow-sm h-full flex flex-col items-center justify-center">
            <div className="w-16 h-16 rounded-2xl bg-primary-50 text-primary-600 flex items-center justify-center mb-4">
              <MessageSquareCode className="w-8 h-8" />
            </div>
            <h2 className="text-xl font-bold text-slate-900">
              Pramp &amp; Interviewing.io Style Role Mock Simulator
            </h2>
            <p className="text-sm text-slate-600 mt-2 max-w-md">
              Select your target role and company bar (FAANG, Product Startup, or Campus MNC), speak or type answers with live STAR signal checks, tackle follow-up interviewer probes, and track readiness.
            </p>
          </div>
        ) : completedScore !== null ? (
          <div className="bg-white rounded-2xl border border-emerald-200 p-8 text-center shadow-sm space-y-5">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                Mock Session Logged
              </span>
              <h2 className="text-2xl font-extrabold text-slate-900 mt-1">
                {activeRoleName} — {completedScore}% Interview Readiness
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Completed {questions.length} prompts in {formatDuration(elapsedSec)}.
              </p>
            </div>
            <button
              type="button"
              onClick={startInterview}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-sm font-bold"
            >
              <RotateCcw className="w-4 h-4" />
              Practice Another Round
            </button>
          </div>
        ) : currentQ ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-sm space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-lg bg-slate-900 text-white text-xs font-bold">
                  Question {currentIndex + 1} of {questions.length}
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-primary-50 text-primary-700 text-xs font-bold">
                  {currentQ.round}
                </span>
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-slate-600 bg-slate-100 px-3 py-1.5 rounded-lg">
                <Clock className="w-3.5 h-3.5 text-primary-600" />
                {formatDuration(elapsedSec)}
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
                {currentQ.topicTag}
              </p>
              <h3 className="text-lg md:text-xl font-extrabold text-slate-900 leading-snug">
                {currentQ.question}
              </h3>
              {currentQ.followUpQuestion && (
                <div className="mt-3 p-3 rounded-xl bg-indigo-50 border border-indigo-200 text-xs font-semibold text-indigo-900 flex items-start gap-2">
                  <Sparkles className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                  <span>{currentQ.followUpQuestion}</span>
                </div>
              )}
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-bold text-slate-700">
                  Draft Your Answer (Type or Speak Aloud)
                </label>
                <button
                  type="button"
                  onClick={() => toggleVoiceDictation(currentQ.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border transition-colors ${
                    listening
                      ? "bg-red-50 border-red-300 text-red-700 animate-pulse"
                      : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  {listening ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5 text-primary-600" />}
                  {listening ? "Stop Mic" : "Speak Answer"}
                </button>
              </div>
              <textarea
                rows={5}
                value={notes[currentQ.id] || ""}
                onChange={(e) =>
                  setNotes((prev) => ({ ...prev, [currentQ.id]: e.target.value }))
                }
                placeholder="Outline your explanation, system trade-offs, or STAR (Situation, Task, Action, Result) bullets..."
                className="w-full rounded-xl border border-slate-300 p-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
              />

              {draftSignals && (
                <div className="flex flex-wrap items-center gap-2 mt-2 text-[11px] font-bold">
                  <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                    {draftSignals.words} words
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded ${
                      draftSignals.hasContext
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-slate-100 text-slate-400"
                    }`}
                  >
                    {draftSignals.hasContext ? "✓" : "○"} Context / Problem
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded ${
                      draftSignals.hasAction
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-slate-100 text-slate-400"
                    }`}
                  >
                    {draftSignals.hasAction ? "✓" : "○"} Technical Action
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded ${
                      draftSignals.hasResult
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-slate-100 text-slate-400"
                    }`}
                  >
                    {draftSignals.hasResult ? "✓" : "○"} Quantified Outcome
                  </span>
                </div>
              )}
            </div>

            <div className="space-y-3">
              <button
                type="button"
                onClick={() =>
                  setRevealed((prev) => ({ ...prev, [currentQ.id]: !prev[currentQ.id] }))
                }
                className="inline-flex items-center gap-2 text-xs font-bold text-primary-700 bg-primary-50 hover:bg-primary-100 px-3.5 py-2 rounded-xl transition-colors"
              >
                {revealed[currentQ.id] ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                {revealed[currentQ.id]
                  ? "Hide Rubric & Model Answer"
                  : "Reveal Interview Rubric & Model Answer"}
              </button>

              {revealed[currentQ.id] && (
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                      What Interviewers Listen For
                    </p>
                    <ul className="list-disc list-inside space-y-1 text-xs text-slate-700">
                      {currentQ.focusAreas.map((fa, i) => (
                        <li key={i}>{fa}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="pt-2 border-t border-slate-200">
                    <p className="text-xs font-bold uppercase tracking-wider text-emerald-700 mb-1">
                      Strong Reference Response
                    </p>
                    <p className="text-sm text-slate-800 leading-relaxed">
                      {currentQ.modelAnswer}
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="pt-2 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-bold text-slate-700 mb-1.5">
                  Self-Rate Your Response Confidence (1–5)
                </p>
                <div className="flex items-center gap-1.5">
                  {[1, 2, 3, 4, 5].map((score) => {
                    const active = (ratings[currentQ.id] || 3) >= score;
                    return (
                      <button
                        key={score}
                        type="button"
                        onClick={() =>
                          setRatings((prev) => ({ ...prev, [currentQ.id]: score }))
                        }
                        className={`p-1.5 rounded-lg border transition-colors ${
                          active
                            ? "bg-amber-50 border-amber-300 text-amber-500"
                            : "bg-white border-slate-200 text-slate-300 hover:text-amber-400"
                        }`}
                        title={`Rate ${score}/5`}
                      >
                        <Star className="w-4 h-4 fill-current" />
                      </button>
                    );
                  })}
                  <span className="text-xs font-semibold text-slate-600 ml-1.5">
                    {ratings[currentQ.id] || 3}/5
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {currentIndex > 0 && (
                  <button
                    type="button"
                    onClick={() => setCurrentIndex((i) => i - 1)}
                    className="px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50"
                  >
                    Previous
                  </button>
                )}
                {currentIndex < questions.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => setCurrentIndex((i) => i + 1)}
                    className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold"
                  >
                    Next Question &rarr;
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled={saving}
                    onClick={finishAndSave}
                    className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center gap-1.5 disabled:opacity-50"
                  >
                    {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
                    Finish &amp; Save Session
                  </button>
                )}
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
