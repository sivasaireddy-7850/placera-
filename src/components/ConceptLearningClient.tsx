"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { 
  BookOpen, 
  BrainCircuit, 
  Code2, 
  FileEdit, 
  CheckCircle2, 
  ChevronRight,
  ArrowRight,
  Lightbulb,
  Target,
  Globe2,
  Terminal,
  ListChecks,
  Brain,
  AlertTriangle,
  GraduationCap,
  Bookmark,
  Hash,
  FileCode2,
  ExternalLink
} from "lucide-react";
import { 
  completeLesson, 
  submitMCQAttempt, 
  submitPractice, 
  submitAssignment, 
  checkAndCompleteConceptAction 
} from "@/app/actions/learning";

interface ConceptLearningClientProps {
  concept: any;
  roleId: string;
  roleSlug: string;
  progress: {
    lessonCompleted: boolean;
    mcqCompleted: boolean;
    practiceCompleted: boolean;
    assignmentCompleted: boolean;
  };
  nextConceptSlug: string | null;
}

/* ── Styled lesson section ───────────────────────── */
function LessonSection({ icon: Icon, title, children, variant = "default" }: {
  icon: any; title: string; children: React.ReactNode; variant?: string;
}) {
  const styles: Record<string, string> = {
    default:  "bg-white border-slate-200",
    info:     "bg-blue-50 border-blue-200",
    success:  "bg-emerald-50 border-emerald-200",
    analogy:  "bg-amber-50 border-amber-200",
    code:     "bg-slate-900 border-slate-700 text-slate-100",
    output:   "bg-slate-800 border-slate-600 text-green-400",
    memory:   "bg-purple-50 border-purple-200",
    warning:  "bg-red-50 border-red-200",
    interview:"bg-orange-50 border-orange-200",
    summary:  "bg-primary-50 border-primary-200",
    steps:    "bg-slate-50 border-slate-200",
    points:   "bg-indigo-50 border-indigo-200",
  };
  const iconColors: Record<string, string> = {
    default:  "text-slate-500",
    info:     "text-blue-600",
    success:  "text-emerald-600",
    analogy:  "text-amber-600",
    code:     "text-sky-400",
    output:   "text-green-400",
    memory:   "text-purple-600",
    warning:  "text-red-600",
    interview:"text-orange-600",
    summary:  "text-primary-600",
    steps:    "text-slate-600",
    points:   "text-indigo-600",
  };
  return (
    <div className={`rounded-xl border p-5 ${styles[variant] || styles.default}`}>
      <h3 className={`flex items-center gap-2 font-bold text-sm uppercase tracking-wide mb-3 ${iconColors[variant] || iconColors.default}`}>
        <Icon className="h-4 w-4 shrink-0" />
        {title}
      </h3>
      <div className="text-sm leading-relaxed whitespace-pre-line">{children}</div>
    </div>
  );
}

/* ── Code block renderer ─────────────────────────── */
function CodeBlock({ code, label }: { code: string; label?: string }) {
  return (
    <div className="rounded-xl overflow-hidden border border-slate-700">
      {label && (
        <div className="bg-slate-800 text-slate-400 text-xs font-semibold px-4 py-2 border-b border-slate-700 flex items-center gap-2">
          <FileCode2 className="h-3.5 w-3.5" />
          {label}
        </div>
      )}
      <pre className="bg-slate-900 text-slate-100 p-4 overflow-x-auto text-sm font-mono leading-relaxed">
        {code}
      </pre>
    </div>
  );
}

/* ── Check if field has meaningful content ────────── */
function hasContent(val: string | undefined | null): boolean {
  if (!val) return false;
  const trimmed = val.trim();
  if (trimmed.length < 3) return false;
  // Filter out placeholder patterns
  const placeholders = ["N/A", "n/a", "N/A - Non-coding concept", "none", ""];
  return !placeholders.includes(trimmed);
}

export default function ConceptLearningClient({
  concept,
  roleId,
  roleSlug,
  progress: initialProgress,
  nextConceptSlug,
}: ConceptLearningClientProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("lesson");
  const [progress, setProgress] = useState(initialProgress);
  const [loading, setLoading] = useState(false);
  const [completionResult, setCompletionResult] = useState<any>(null);

  // MCQ State
  const [mcqAnswers, setMcqAnswers] = useState<Record<string, string>>({});
  const [mcqResult, setMcqResult] = useState<any>(null);

  // Practice State
  const [practiceCode, setPracticeCode] = useState<Record<string, string>>({});
  const [languageVersion, setLanguageVersion] = useState<Record<string, string>>({});

  // Assignment State
  const [assignmentText, setAssignmentText] = useState<Record<string, string>>({});

  const handleCompleteLesson = async () => {
    setLoading(true);
    const res = await completeLesson(concept.id);
    if (res.success) {
      setProgress((p) => ({ ...p, lessonCompleted: true }));
      setActiveTab("mcq");
    }
    setLoading(false);
  };

  const handleMCQSubmit = async () => {
    setLoading(true);
    const res = await submitMCQAttempt(concept.id, mcqAnswers);
    if (res.success) {
      setMcqResult(res);
      if (res.passed) {
        setProgress((p) => ({ ...p, mcqCompleted: true }));
      }
    }
    setLoading(false);
  };

  const handlePracticeSubmit = async (practiceId: string) => {
    setLoading(true);
    const selectedLanguage = languageVersion[practiceId] ? Number(languageVersion[practiceId]) : undefined;
    const res = await submitPractice(Number(practiceId), practiceCode[practiceId] || "", selectedLanguage);
    if (res.success) {
      alert("Practice submitted successfully!");
      router.refresh();
    }
    setLoading(false);
  };

  const handleAssignmentSubmit = async (assignmentId: string) => {
    setLoading(true);
    const res = await submitAssignment(Number(assignmentId), assignmentText[assignmentId] || "");
    if (res.success) {
      alert("Assignment submitted successfully!");
      router.refresh();
    }
    setLoading(false);
  };

  const handleCheckCompletion = async () => {
    setLoading(true);
    const res = await checkAndCompleteConceptAction(concept.id, Number(roleId));
    setCompletionResult(res);
    setLoading(false);
  };

  const tabs = [
    { id: "lesson", label: "Lesson", icon: BookOpen, req: concept.reqLesson, completed: progress.lessonCompleted },
    { id: "mcq", label: "Quiz", icon: BrainCircuit, req: concept.reqMCQ, completed: progress.mcqCompleted },
    { id: "practice", label: "Practice", icon: Code2, req: concept.reqPractice, completed: progress.practiceCompleted },
    { id: "assignment", label: "Assignment", icon: FileEdit, req: concept.reqAssignment, completed: progress.assignmentCompleted },
  ].filter((t) => t.req);

  const lesson = concept.lesson;

  return (
    <div>
      {/* Tabs */}
      <div className="flex space-x-1 border-b border-gray-200 mb-6 overflow-x-auto">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center px-4 py-3 text-sm font-medium border-b-2 whitespace-nowrap ${
              activeTab === tab.id
                ? "border-primary-600 text-primary-600"
                : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
            }`}
          >
            <tab.icon className="w-4 h-4 mr-2" />
            {tab.label}
            {tab.completed && <CheckCircle2 className="w-4 h-4 ml-2 text-green-500" />}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 min-h-[400px] mb-6">
        {/* ═══════════ LESSON TAB ═══════════ */}
        {activeTab === "lesson" && lesson && (
          <div className="space-y-5">
            <h2 className="text-2xl font-extrabold text-slate-900 mb-2">{lesson.title}</h2>

            {/* What is it? / Introduction */}
            {(hasContent(lesson.simpleExplanation) || hasContent(lesson.introduction)) && (
              <LessonSection icon={Lightbulb} title="What is it?" variant="info">
                {hasContent(lesson.simpleExplanation) ? lesson.simpleExplanation : lesson.introduction}
              </LessonSection>
            )}

            {/* Why is it used? */}
            {hasContent(lesson.whyItIsUsed) && (
              <LessonSection icon={Target} title="Why is it used?" variant="success">
                {lesson.whyItIsUsed}
              </LessonSection>
            )}

            {/* Real-world analogy */}
            {hasContent(lesson.realWorldAnalogy) && (
              <LessonSection icon={Globe2} title="Real-world analogy" variant="analogy">
                {lesson.realWorldAnalogy}
              </LessonSection>
            )}

            {/* How it works — detailed explanation */}
            {hasContent(lesson.explanation) && (
              <LessonSection icon={BookOpen} title="How it works" variant="default">
                {lesson.explanation}
              </LessonSection>
            )}

            {/* Syntax */}
            {hasContent(lesson.syntax) && (
              <div>
                <h3 className="flex items-center gap-2 font-bold text-sm uppercase tracking-wide mb-3 text-slate-600">
                  <Hash className="h-4 w-4 shrink-0" />
                  Syntax / Structure
                </h3>
                <CodeBlock code={lesson.syntax} label="Syntax" />
              </div>
            )}

            {/* Examples */}
            {hasContent(lesson.examples) && (
              <LessonSection icon={ListChecks} title="Examples" variant="default">
                {lesson.examples}
              </LessonSection>
            )}

            {/* Code examples */}
            {hasContent(lesson.codeExamples) && (
              <div>
                <h3 className="flex items-center gap-2 font-bold text-sm uppercase tracking-wide mb-3 text-sky-600">
                  <FileCode2 className="h-4 w-4 shrink-0" />
                  Code Example
                </h3>
                <CodeBlock code={lesson.codeExamples} label="Code" />
              </div>
            )}

            {/* Output */}
            {hasContent(lesson.output) && (
              <div>
                <h3 className="flex items-center gap-2 font-bold text-sm uppercase tracking-wide mb-3 text-green-600">
                  <Terminal className="h-4 w-4 shrink-0" />
                  Output
                </h3>
                <div className="rounded-xl overflow-hidden border border-slate-600">
                  <pre className="bg-slate-800 text-green-400 p-4 overflow-x-auto text-sm font-mono leading-relaxed">
                    {lesson.output}
                  </pre>
                </div>
              </div>
            )}

            {/* Step by step */}
            {hasContent(lesson.stepByStep) && (
              <LessonSection icon={ChevronRight} title="Step-by-step breakdown" variant="steps">
                {lesson.stepByStep}
              </LessonSection>
            )}

            {/* Key concepts / Important points */}
            {hasContent(lesson.keyConcepts) && (
              <LessonSection icon={Bookmark} title="Important points" variant="points">
                {lesson.keyConcepts}
              </LessonSection>
            )}

            {/* Memory trick */}
            {hasContent(lesson.memoryTrick) && (
              <LessonSection icon={Brain} title="Memory trick" variant="memory">
                {lesson.memoryTrick}
              </LessonSection>
            )}

            {/* Common mistakes */}
            {hasContent(lesson.commonMistakes) && (
              <LessonSection icon={AlertTriangle} title="Common mistakes" variant="warning">
                {lesson.commonMistakes}
              </LessonSection>
            )}

            {/* Interview points */}
            {hasContent(lesson.interviewPoints) && (
              <LessonSection icon={GraduationCap} title="Interview & exam points" variant="interview">
                {lesson.interviewPoints}
              </LessonSection>
            )}

            {/* Quick revision / Summary */}
            {hasContent(lesson.summary) && (
              <LessonSection icon={ListChecks} title="Quick revision" variant="summary">
                {lesson.summary}
              </LessonSection>
            )}

            {/* Resources */}
            {hasContent(lesson.resources) && (
              <div className="text-sm text-slate-500 border-t border-slate-100 pt-4 mt-2">
                <p className="font-semibold text-slate-600 mb-1 flex items-center gap-1">
                  <ExternalLink className="h-3.5 w-3.5" /> Resources
                </p>
                <div className="whitespace-pre-line">{lesson.resources}</div>
              </div>
            )}

            {/* Mark complete button */}
            <div className="mt-8 flex justify-end pt-4 border-t border-slate-100">
              <button
                onClick={handleCompleteLesson}
                disabled={loading || progress.lessonCompleted}
                className="px-6 py-2.5 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 disabled:opacity-50 flex items-center transition-colors"
              >
                {progress.lessonCompleted ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 mr-2" />
                    Completed
                  </>
                ) : (
                  "Mark as Complete"
                )}
              </button>
            </div>
          </div>
        )}

        {/* ═══════════ MCQ TAB ═══════════ */}
        {activeTab === "mcq" && concept.mcqs && (
          <div>
            <h2 className="text-xl font-bold mb-2">Concept Quiz</h2>
            <p className="text-sm text-slate-500 mb-6">Answer all questions, then submit to see your results. You need 70% to pass.</p>
            {mcqResult ? (
              <div className="text-center p-8 bg-gray-50 rounded-xl">
                <h3 className="text-2xl font-bold mb-2">
                  {mcqResult.passed ? "🎉 Passed!" : "❌ Try Again"}
                </h3>
                <p className="text-gray-600 mb-6">
                  You scored {mcqResult.score} out of {mcqResult.total} ({mcqResult.percentage.toFixed(0)}%)
                </p>
                {!mcqResult.passed && (
                  <button
                    onClick={() => {
                      setMcqResult(null);
                      setMcqAnswers({});
                    }}
                    className="px-6 py-2 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700"
                  >
                    Retake Quiz
                  </button>
                )}
                
                <div className="mt-8 text-left space-y-4">
                  {mcqResult.results.map((r: any, idx: number) => (
                    <div key={r.questionId} className={`p-4 rounded-lg border ${r.correct ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'}`}>
                      <p className="font-medium mb-2">Q{idx + 1}. {concept.mcqs[idx]?.question}</p>
                      <p className="text-sm mb-1">Your answer: <strong>{r.userAnswer}</strong></p>
                      {!r.correct && <p className="text-sm text-green-700">Correct answer: <strong>{r.correctAnswer}</strong></p>}
                      {r.explanation && <p className="text-sm mt-2 text-gray-600 italic border-t border-gray-200 pt-2 mt-2">{r.explanation}</p>}
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                {concept.mcqs.map((mcq: any, idx: number) => (
                  <div key={mcq.id} className="bg-gray-50 p-5 rounded-xl border border-gray-100">
                    <div className="flex items-start gap-3 mb-4">
                      <span className="shrink-0 w-7 h-7 flex items-center justify-center rounded-full bg-primary-100 text-primary-700 text-xs font-bold">{idx + 1}</span>
                      <p className="font-medium text-gray-900">{mcq.question}</p>
                    </div>
                    {mcq.difficulty && (
                      <span className={`inline-block text-xs font-semibold px-2 py-0.5 rounded-full mb-3 ml-10 ${
                        mcq.difficulty === 'EASY' ? 'bg-green-100 text-green-700' :
                        mcq.difficulty === 'MEDIUM' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-red-100 text-red-700'
                      }`}>{mcq.difficulty}</span>
                    )}
                    <div className="space-y-2 ml-10">
                      {["A", "B", "C", "D"].map((opt) => (
                        <label key={opt} className={`flex items-center p-3 border rounded-lg cursor-pointer transition-all ${
                          mcqAnswers[mcq.id] === opt
                            ? "bg-primary-50 border-primary-300 ring-1 ring-primary-300"
                            : "bg-white border-gray-200 hover:bg-gray-50"
                        }`}>
                          <input
                            type="radio"
                            name={`mcq-${mcq.id}`}
                            value={opt}
                            checked={mcqAnswers[mcq.id] === opt}
                            onChange={(e) => setMcqAnswers({ ...mcqAnswers, [mcq.id]: e.target.value })}
                            className="w-4 h-4 text-primary-600"
                          />
                          <span className="ml-3 text-gray-700 text-sm"><strong className="text-gray-400 mr-1">{opt}.</strong> {mcq[`option${opt}`]}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                ))}
                <div className="flex justify-end pt-2">
                  <button
                    onClick={handleMCQSubmit}
                    disabled={loading || Object.keys(mcqAnswers).length !== concept.mcqs.length}
                    className="px-6 py-2.5 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 disabled:opacity-50 transition-colors"
                  >
                    Submit Quiz ({Object.keys(mcqAnswers).length}/{concept.mcqs.length} answered)
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ═══════════ PRACTICE TAB ═══════════ */}
        {activeTab === "practice" && concept.practice && (
          <div className="space-y-8">
            <h2 className="text-xl font-bold mb-2">Coding Practice</h2>
            <p className="text-sm text-slate-500 mb-4">Write and submit your solution for each problem.</p>
            {concept.practice.map((practice: any) => (
              <div key={practice.id} className="border border-gray-200 rounded-xl overflow-hidden">
                <div className="bg-slate-50 px-6 py-4 border-b border-gray-200">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-lg">{practice.title}</h3>
                    {practice.difficulty && (
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                        practice.difficulty === 'EASY' ? 'bg-green-100 text-green-700' :
                        practice.difficulty === 'MEDIUM' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-red-100 text-red-700'
                      }`}>{practice.difficulty}</span>
                    )}
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-gray-700 mb-4 whitespace-pre-line">{practice.description}</p>
                
                  {practice.sourceType === "EXTERNAL_RESOURCE" && practice.externalUrl ? (
                    <a
                      href={practice.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center px-4 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 text-sm font-medium"
                    >
                      Practice on External Platform <ExternalLink className="w-4 h-4 ml-2" />
                    </a>
                  ) : (
                    <div>
                      {practice.supportedLanguages?.length > 0 && (
                        <select
                          className="mb-3 rounded-lg border border-gray-300 p-2 text-sm"
                          value={languageVersion[practice.id] || practice.supportedLanguages[0]?.languageVersionId || ""}
                          onChange={(e) => {
                            const id = e.target.value;
                            const entry = practice.supportedLanguages.find((item: any) => String(item.languageVersionId) === id);
                            setLanguageVersion({ ...languageVersion, [practice.id]: id });
                            if (entry) setPracticeCode({ ...practiceCode, [practice.id]: entry.starterCode });
                          }}
                        >
                          <option value="">Choose language</option>
                          {practice.supportedLanguages.map((item: any) => (
                            <option key={item.id} value={item.languageVersionId}>
                              {item.languageVersion.language.name} — {item.languageVersion.name}
                            </option>
                          ))}
                        </select>
                      )}
                      
                      {practice.testCases?.length > 0 && (
                        <div className="mb-4 rounded-lg bg-slate-50 border border-slate-200 p-4">
                          <p className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-2">Sample Test Cases</p>
                          {practice.testCases.map((test: any) => (
                            <div key={test.id} className="bg-white rounded border border-slate-200 p-3 mb-2 last:mb-0 font-mono text-xs">
                              <div><span className="text-slate-400">Input:</span> {test.input}</div>
                              <div><span className="text-slate-400">Expected:</span> {test.expectedOutput}</div>
                            </div>
                          ))}
                        </div>
                      )}
                      
                      <textarea
                        rows={10}
                        className="w-full p-4 border border-gray-300 rounded-lg font-mono text-sm mb-4 bg-slate-900 text-slate-100 focus:outline-none focus:ring-2 focus:ring-primary-500"
                        placeholder="Write your code here..."
                        value={practiceCode[practice.id] || ""}
                        onChange={(e) => setPracticeCode({ ...practiceCode, [practice.id]: e.target.value })}
                      />
                      <button
                        onClick={() => handlePracticeSubmit(practice.id)}
                        disabled={loading || !practiceCode[practice.id]}
                        className="px-6 py-2.5 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 disabled:opacity-50 transition-colors"
                      >
                        Submit Code
                      </button>
                    </div>
                  )}
                  
                  {/* Optional LeetCode link */}
                  {practice.isLeetCode && practice.externalUrl && practice.sourceType !== "EXTERNAL_RESOURCE" && (
                    <div className="mt-4 pt-4 border-t border-gray-100">
                      <a
                        href={practice.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center text-sm text-slate-500 hover:text-primary-600 transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5 mr-1.5" />
                        Also practice this on LeetCode
                      </a>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ═══════════ ASSIGNMENT TAB ═══════════ */}
        {activeTab === "assignment" && concept.assignments && (
          <div className="space-y-8">
            <h2 className="text-xl font-bold mb-2">Assignments</h2>
            <p className="text-sm text-slate-500 mb-4">Complete the assignment and submit your work for review.</p>
            {concept.assignments.map((assignment: any) => (
              <div key={assignment.id} className="border border-gray-200 rounded-xl overflow-hidden">
                <div className="bg-slate-50 px-6 py-4 border-b border-gray-200">
                  <h3 className="font-bold text-lg">{assignment.title}</h3>
                  {assignment.difficulty && (
                    <span className={`inline-block text-xs font-semibold px-2 py-0.5 rounded-full mt-1 ${
                      assignment.difficulty === 'EASY' ? 'bg-green-100 text-green-700' :
                      assignment.difficulty === 'MEDIUM' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-red-100 text-red-700'
                    }`}>{assignment.difficulty}</span>
                  )}
                </div>
                <div className="p-6 space-y-4">
                  <div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wide mb-1">Description</p>
                    <p className="text-gray-700 whitespace-pre-line">{assignment.description}</p>
                  </div>
                  {assignment.instructions && (
                    <div>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wide mb-1">Instructions</p>
                      <p className="text-gray-700 whitespace-pre-line">{assignment.instructions}</p>
                    </div>
                  )}
                  {assignment.requirements && (
                    <div>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wide mb-1">Requirements</p>
                      <p className="text-gray-700 whitespace-pre-line">{assignment.requirements}</p>
                    </div>
                  )}
                  {assignment.expectedResult && (
                    <div>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wide mb-1">Expected outcome</p>
                      <p className="text-gray-700 whitespace-pre-line">{assignment.expectedResult}</p>
                    </div>
                  )}
                  
                  <textarea
                    rows={8}
                    className="w-full p-4 border border-gray-300 rounded-lg mb-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                    placeholder="Paste your submission link or text here..."
                    value={assignmentText[assignment.id] || ""}
                    onChange={(e) => setAssignmentText({ ...assignmentText, [assignment.id]: e.target.value })}
                  />
                  <button
                    onClick={() => handleAssignmentSubmit(assignment.id)}
                    disabled={loading || !assignmentText[assignment.id]}
                    className="px-6 py-2.5 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 disabled:opacity-50 transition-colors"
                  >
                    Submit Assignment
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Completion Area */}
      <div className="bg-primary-50 rounded-xl border border-primary-100 p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-bold text-primary-900 mb-1">Ready to move on?</h3>
          <p className="text-primary-700 text-sm">Make sure you&apos;ve completed all required activities above.</p>
        </div>
        <button
          onClick={handleCheckCompletion}
          disabled={loading}
          className="px-6 py-3 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 disabled:opacity-50 transition-colors shrink-0"
        >
          Check Completion
        </button>
      </div>

      {completionResult && (
        <div className={`mt-6 p-6 rounded-xl border ${completionResult.completed ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
          {completionResult.completed ? (
            <div className="text-center text-green-900">
              <h3 className="text-xl font-bold mb-2 flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6 mr-2" /> Concept Completed!
              </h3>
              <p className="mb-4">You have successfully mastered this concept.</p>
              {nextConceptSlug && (
                <button
                  onClick={() => router.push(`/learning/${roleSlug}/${nextConceptSlug}`)}
                  className="inline-flex items-center px-6 py-2.5 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition-colors"
                >
                  Go to Next Concept <ArrowRight className="w-4 h-4 ml-2" />
                </button>
              )}
            </div>
          ) : (
            <div className="text-red-900">
              <h3 className="font-bold mb-2">Incomplete Requirements</h3>
              <ul className="list-disc pl-5 space-y-1">
                {completionResult.missing.map((req: string) => (
                  <li key={req} className="text-sm">Missing: {req}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
