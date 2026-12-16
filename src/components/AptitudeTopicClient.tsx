"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CalendarClock,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Compass,
  GitBranch,
  HelpCircle,
  Layers,
  Lightbulb,
  Loader2,
  Sigma,
  Sparkles,
  XCircle,
  Zap,
} from "lucide-react";

interface SolvedExample {
  company: string;
  yearEra: string;
  problem: string;
  steps: string[];
  answer: string;
}

interface DeepFormulaCard {
  name: string;
  formula: string;
  meaning: string;
  whenToUse: string;
  miniExample: string;
}

interface DeepSubtopic {
  title: string;
  explanation: string;
  keyRule: string;
}

interface QuestionVariationWay {
  typeTitle: string;
  howMncTwistsIt: string;
  sampleQuestion: string;
  method1Traditional: {
    label: string;
    steps: string[];
    finalAnswer: string;
  };
  method2Shortcut: {
    label: string;
    steps: string[];
    finalAnswer: string;
  };
  trapAlert: string;
}

export interface DeepAptitudeGuide {
  intuitionTitle: string;
  deepWalkthrough: string;
  subtopics: DeepSubtopic[];
  formulaCards: DeepFormulaCard[];
  questionTypesAndWays: QuestionVariationWay[];
}

interface PublicQuestion {
  id: number;
  companyTag: string;
  question: string;
  optionA: string;
  optionB: string;
  optionC: string;
  optionD: string;
  difficulty: string;
}

interface BreakdownItem {
  questionId: number;
  selected: string;
  correctAnswer: string;
  isCorrect: boolean;
  explanation: string;
}

export default function AptitudeTopicClient({
  slug,
  formulas,
  explanation,
  solvedExamples,
  deepGuide,
  questions,
  passingPercentage,
  initialPassed,
  initialBestScore,
}: {
  slug: string;
  formulas: string;
  explanation: string;
  solvedExamples: SolvedExample[];
  deepGuide: DeepAptitudeGuide | null;
  questions: PublicQuestion[];
  passingPercentage: number;
  initialPassed: boolean;
  initialBestScore: number;
}) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"concept" | "formulas" | "variations" | "quiz">("concept");
  const [openExample, setOpenExample] = useState<number | null>(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    score: number;
    correctCount: number;
    totalCount: number;
    passed: boolean;
    nextTopicSlug: string | null;
    nextTopicTitle: string | null;
    nextUnlockState: "UNLOCKED" | "TOMORROW_DAILY" | "COMPLETED_ALL";
    breakdown: BreakdownItem[];
  } | null>(null);

  useEffect(() => {
    if (result || activeTab !== "quiz") return;
    const t = setInterval(() => setElapsedSec((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [result, activeTab]);

  const targetSec = questions.length * 60;
  const formatClock = (sec: number) =>
    `${String(Math.floor(sec / 60)).padStart(2, "0")}:${String(sec % 60).padStart(2, "0")}`;

  const answeredCount = Object.keys(answers).length;

  async function handleSubmitQuiz() {
    if (answeredCount < questions.length) {
      setError(`Please answer all ${questions.length} questions before submitting.`);
      return;
    }

    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/aptitude/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topicSlug: slug, answers }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to grade quiz.");
      }
      setResult(data);
      router.refresh();
    } catch (err: any) {
      setError(err?.message || "Unable to submit answers.");
    } finally {
      setSubmitting(false);
    }
  }

  const breakdownMap = new Map((result?.breakdown || []).map((b) => [b.questionId, b]));

  return (
    <div className="space-y-6">
      {/* Spacious 4-Pillar Masterclass Tab Switcher */}
      <div className="bg-white rounded-2xl border border-slate-200 p-2 shadow-sm flex flex-wrap gap-2">
        {[
          { id: "concept", label: "1. Deep Concept & All Subtopics", icon: BookOpen },
          { id: "formulas", label: "2. Formulas & When to Use", icon: Sigma },
          { id: "variations", label: "3. Question Types & Multiple Ways", icon: GitBranch },
          { id: "quiz", label: `4. Timed Practice Quiz (${questions.length} MCQs)`, icon: HelpCircle },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex-1 min-w-[200px] inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                active
                  ? "bg-slate-900 text-white shadow-sm"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              }`}
            >
              <Icon className={`w-4 h-4 shrink-0 ${active ? "text-sky-400" : "text-slate-400"}`} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: DEEP CONCEPT & ALL SUBTOPICS */}
      {activeTab === "concept" && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-sm space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 text-sky-700 text-xs font-extrabold border border-sky-200">
              <Compass className="w-3.5 h-3.5" />
              Core Mental Model
            </div>
            <h2 className="text-xl md:text-2xl font-black text-slate-900 tracking-tight">
              {deepGuide?.intuitionTitle || "Conceptual Intuition & MNC Exam Foundation"}
            </h2>
            <div className="text-sm md:text-base text-slate-700 leading-relaxed whitespace-pre-line space-y-3">
              {deepGuide?.deepWalkthrough || explanation}
            </div>
          </div>

          {deepGuide?.subtopics?.length ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-sm space-y-5">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <h3 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
                  <Layers className="w-5 h-5 text-primary-600" />
                  All Subtopics &amp; Patterns Covered in This Chapter ({deepGuide.subtopics.length})
                </h3>
                <span className="text-xs font-semibold text-slate-500">
                  Master each subtopic before taking the timed test
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {deepGuide.subtopics.map((sub, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl border border-slate-200 bg-slate-50/60 p-5 flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-2">
                      <h4 className="text-sm font-extrabold text-slate-900">{sub.title}</h4>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {sub.explanation}
                      </p>
                    </div>
                    <div className="px-3.5 py-2.5 rounded-xl bg-white border border-sky-200 text-xs font-semibold text-sky-950 flex items-start gap-2">
                      <Lightbulb className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                      <span>
                        <strong>Golden Rule:</strong> {sub.keyRule}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setActiveTab("formulas")}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-sm font-bold shadow-sm"
            >
              Next: Formulas &amp; When to Use
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* TAB 2: FORMULAS & WHEN TO USE */}
      {activeTab === "formulas" && (
        <div className="space-y-6">
          {deepGuide?.formulaCards?.length ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {deepGuide.formulaCards.map((fc, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-base font-extrabold text-slate-900">{fc.name}</h3>
                      <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700">
                        Formula #{idx + 1}
                      </span>
                    </div>
                    <div className="p-3.5 rounded-xl bg-slate-950 text-sky-300 font-mono text-xs sm:text-sm whitespace-pre-wrap leading-relaxed">
                      {fc.formula}
                    </div>
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                      <strong>Meaning:</strong> {fc.meaning}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      <strong>When Companies Ask This:</strong> {fc.whenToUse}
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-950">
                    <strong>Mini Example:</strong> {fc.miniExample}
                  </div>
                </div>
              ))}
            </div>
          ) : null}

          <div className="bg-slate-900 text-slate-100 rounded-2xl p-6 shadow-sm space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-sky-300 flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              Complete Quick-Revision Formula Sheet
            </h3>
            <pre className="text-xs sm:text-sm font-mono whitespace-pre-wrap leading-relaxed text-slate-200">
              {formulas}
            </pre>
          </div>

          <div className="flex justify-between">
            <button
              type="button"
              onClick={() => setActiveTab("concept")}
              className="px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-700 text-xs font-bold hover:bg-slate-50"
            >
              &larr; Back to Subtopics
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("variations")}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-sm font-bold shadow-sm"
            >
              Next: All Question Variations &amp; Solving Ways
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* TAB 3: QUESTION VARIATIONS & MULTIPLE SOLVING WAYS */}
      {activeTab === "variations" && (
        <div className="space-y-6">
          {deepGuide?.questionTypesAndWays?.map((qvar, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl border border-slate-200 p-6 md:p-7 shadow-sm space-y-5"
            >
              <div className="space-y-2 border-b border-slate-100 pb-4">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-violet-100 text-violet-800 text-[11px] font-extrabold">
                  <GitBranch className="w-3.5 h-3.5" />
                  Variation {idx + 1}
                </span>
                <h3 className="text-lg font-extrabold text-slate-900">{qvar.typeTitle}</h3>
                <p className="text-xs sm:text-sm text-slate-600">
                  <strong>How MNCs Twist This:</strong> {qvar.howMncTwistsIt}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-sm font-bold text-slate-900">
                Sample Question: {qvar.sampleQuestion}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                {/* Method 1: Step-by-Step Foundation */}
                <div className="rounded-xl border border-slate-200 p-5 space-y-3 bg-white">
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-700 flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-primary-600" />
                    {qvar.method1Traditional.label}
                  </h4>
                  <ol className="list-decimal list-inside space-y-2 text-xs sm:text-sm text-slate-700 leading-relaxed">
                    {qvar.method1Traditional.steps.map((st, sIdx) => (
                      <li key={sIdx}>{st}</li>
                    ))}
                  </ol>
                  <div className="pt-2 border-t border-slate-100 text-xs font-extrabold text-primary-700">
                    Answer: {qvar.method1Traditional.finalAnswer}
                  </div>
                </div>

                {/* Method 2: Fast Shortcut / Alternative Angle */}
                <div className="rounded-xl border border-emerald-200 p-5 space-y-3 bg-emerald-50/40">
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-emerald-800 flex items-center gap-2">
                    <Zap className="w-4 h-4 text-emerald-600" />
                    {qvar.method2Shortcut.label}
                  </h4>
                  <ol className="list-decimal list-inside space-y-2 text-xs sm:text-sm text-slate-800 leading-relaxed">
                    {qvar.method2Shortcut.steps.map((st, sIdx) => (
                      <li key={sIdx}>{st}</li>
                    ))}
                  </ol>
                  <div className="pt-2 border-t border-emerald-200 text-xs font-extrabold text-emerald-800">
                    Answer: {qvar.method2Shortcut.finalAnswer}
                  </div>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs font-semibold text-amber-950 flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <span>
                  <strong>Exam Trap Alert:</strong> {qvar.trapAlert}
                </span>
              </div>
            </div>
          ))}

          {/* Past MNC Solved Examples */}
          <section className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
            <h2 className="text-lg font-extrabold text-slate-900">
              Solved Past MNC Questions (Step-by-Step Archive)
            </h2>
            <div className="space-y-3">
              {solvedExamples.map((ex, idx) => {
                const isOpen = openExample === idx;
                return (
                  <div
                    key={idx}
                    className="border border-slate-200 rounded-xl overflow-hidden bg-slate-50/50"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenExample(isOpen ? null : idx)}
                      className="w-full px-4 py-3.5 text-left flex items-start justify-between gap-4 hover:bg-slate-50"
                    >
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="px-2 py-0.5 rounded-md bg-primary-100 text-primary-800 text-[11px] font-bold">
                            {ex.company}
                          </span>
                          <span className="text-[11px] font-semibold text-slate-500">
                            {ex.yearEra}
                          </span>
                        </div>
                        <p className="text-sm font-semibold text-slate-900">{ex.problem}</p>
                      </div>
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4 text-slate-500 shrink-0 mt-1" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-slate-500 shrink-0 mt-1" />
                      )}
                    </button>
                    {isOpen && (
                      <div className="px-4 pb-4 pt-2 border-t border-slate-200 bg-white space-y-2">
                        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                          Step-by-step solution
                        </p>
                        <ol className="list-decimal list-inside space-y-1 text-sm text-slate-700">
                          {ex.steps.map((step, sIdx) => (
                            <li key={sIdx}>{step}</li>
                          ))}
                        </ol>
                        <div className="pt-1 text-sm font-bold text-emerald-700">
                          Answer: {ex.answer}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          <div className="flex justify-between">
            <button
              type="button"
              onClick={() => setActiveTab("formulas")}
              className="px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-700 text-xs font-bold hover:bg-slate-50"
            >
              &larr; Back to Formulas
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("quiz")}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold shadow-sm"
            >
              Start Timed Practice Quiz
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* TAB 4: TIMED PRACTICE QUIZ */}
      {activeTab === "quiz" && (
        <section className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-100">
            <div>
              <h2 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-primary-600" />
                Practice Test ({questions.length} MNC Questions)
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Score {passingPercentage}%+ to pass this topic and unlock the next one.
                {initialBestScore > 0
                  ? ` Best score so far: ${initialBestScore}%${initialPassed ? " (Passed)" : ""}.`
                  : ""}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span
                className={`text-xs font-mono font-bold px-3 py-1.5 rounded-lg inline-flex items-center gap-1.5 ${
                  elapsedSec > targetSec
                    ? "bg-amber-100 text-amber-800"
                    : "bg-slate-900 text-white"
                }`}
                title="Target MNC pace: ~1 min per question"
              >
                <Clock className="w-3.5 h-3.5" />
                {formatClock(elapsedSec)} / {formatClock(targetSec)}
              </span>
              <span className="text-xs font-bold text-slate-600 bg-slate-100 px-3 py-1.5 rounded-lg">
                Answered: {answeredCount} / {questions.length}
              </span>
            </div>
          </div>

          <div className="space-y-6">
            {questions.map((q, idx) => {
              const graded = breakdownMap.get(q.id);
              const selected = answers[String(q.id)] || "";
              const options: { key: "A" | "B" | "C" | "D"; text: string }[] = [
                { key: "A", text: q.optionA },
                { key: "B", text: q.optionB },
                { key: "C", text: q.optionC },
                { key: "D", text: q.optionD },
              ];

              return (
                <div
                  key={q.id}
                  className="rounded-xl border border-slate-200 p-5 space-y-3 bg-slate-50/40"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold text-slate-500">Question {idx + 1}</span>
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded-md bg-slate-200 text-slate-800 text-[11px] font-bold">
                        {q.companyTag}
                      </span>
                      <span className="px-2 py-0.5 rounded-md bg-primary-50 text-primary-700 text-[11px] font-bold">
                        {q.difficulty}
                      </span>
                    </div>
                  </div>
                  <p className="text-sm font-semibold text-slate-900">{q.question}</p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                    {options.map((opt) => {
                      const isPicked = selected === opt.key;
                      const isCorrectOpt = graded?.correctAnswer === opt.key;
                      const isWrongPick = graded && isPicked && !graded.isCorrect;

                      return (
                        <button
                          key={opt.key}
                          type="button"
                          disabled={Boolean(result)}
                          onClick={() =>
                            setAnswers((prev) => ({ ...prev, [String(q.id)]: opt.key }))
                          }
                          className={`text-left px-3.5 py-2.5 rounded-xl border text-sm flex items-center gap-2.5 transition-colors ${
                            graded
                              ? isCorrectOpt
                                ? "bg-emerald-50 border-emerald-400 text-emerald-900 font-semibold"
                                : isWrongPick
                                ? "bg-red-50 border-red-400 text-red-800"
                                : "bg-white border-slate-200 text-slate-600"
                              : isPicked
                              ? "bg-primary-50 border-primary-600 text-primary-900 font-semibold"
                              : "bg-white border-slate-200 text-slate-700 hover:border-slate-300"
                          }`}
                        >
                          <span className="w-6 h-6 rounded-full border border-current text-xs font-bold flex items-center justify-center shrink-0">
                            {opt.key}
                          </span>
                          <span className="flex-1">{opt.text}</span>
                        </button>
                      );
                    })}
                  </div>

                  {graded && (
                    <div
                      className={`mt-2 p-3 rounded-xl text-xs flex items-start gap-2 ${
                        graded.isCorrect
                          ? "bg-emerald-50 text-emerald-900 border border-emerald-200"
                          : "bg-amber-50 text-amber-900 border border-amber-200"
                      }`}
                    >
                      {graded.isCorrect ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      ) : (
                        <XCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                      )}
                      <div>
                        <span className="font-bold">
                          {graded.isCorrect
                            ? "Correct! "
                            : `Correct Answer: ${graded.correctAnswer}. `}
                        </span>
                        <span>{graded.explanation}</span>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {error && (
            <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
              {error}
            </div>
          )}

          {!result ? (
            <button
              type="button"
              disabled={submitting}
              onClick={handleSubmitQuiz}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-primary-600 hover:bg-primary-700 text-white font-bold text-sm inline-flex items-center justify-center gap-2 shadow-sm disabled:opacity-50"
            >
              {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
              {submitting ? "Grading Answers..." : "Submit Practice Quiz"}
            </button>
          ) : (
            <div
              className={`p-5 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                result.passed
                  ? "bg-emerald-50 border-emerald-200 text-emerald-900"
                  : "bg-amber-50 border-amber-200 text-amber-900"
              }`}
            >
              <div>
                <h3 className="font-extrabold text-base">
                  Score: {result.score}% ({result.correctCount}/{result.totalCount} correct) —{" "}
                  {result.passed ? "Topic Passed!" : `Need ${passingPercentage}% to Unlock Next`}
                </h3>
                <p className="text-xs mt-1">
                  {result.passed
                    ? result.nextUnlockState === "TOMORROW_DAILY"
                      ? `Great job! Daily Pace is active, so "${result.nextTopicTitle}" unlocks tomorrow (or switch to Mastery Unlock on the Aptitude overview).`
                      : result.nextTopicSlug
                      ? `"${result.nextTopicTitle}" is now unlocked!`
                      : "Congratulations — you mastered the entire 20-topic MNC Aptitude syllabus!"
                    : "Review the step-by-step explanations above and retry to unlock the next topic."}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {!result.passed ? (
                  <button
                    type="button"
                    onClick={() => {
                      setResult(null);
                      setAnswers({});
                      setElapsedSec(0);
                    }}
                    className="px-4 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800"
                  >
                    Retry Quiz
                  </button>
                ) : result.nextTopicSlug && result.nextUnlockState === "UNLOCKED" ? (
                  <Link
                    href={`/aptitude/${result.nextTopicSlug}`}
                    className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center gap-1.5"
                  >
                    Next Topic
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                ) : result.nextUnlockState === "TOMORROW_DAILY" ? (
                  <Link
                    href="/aptitude"
                    className="px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold inline-flex items-center gap-1.5"
                  >
                    <CalendarClock className="w-4 h-4" />
                    Back to Schedule
                  </Link>
                ) : (
                  <Link
                    href="/aptitude"
                    className="px-4 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold"
                  >
                    Back to All Topics
                  </Link>
                )}
              </div>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
