import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import {
  createAptitudeQuestionAction,
  deleteAptitudeQuestionAction,
  updateAptitudeTopicAction,
} from "@/app/actions/admin-aptitude";
import { ArrowLeft, PlusCircle, Trash2 } from "lucide-react";

export default async function AdminEditAptitudeTopicPage({
  params,
}: {
  params: { id: string };
}) {
  const topicId = Number(params.id);
  const topic = await db.aptitudeTopic.findUnique({
    where: { id: topicId },
    include: { questions: { orderBy: { id: "asc" } } },
  });

  if (!topic) notFound();

  return (
    <div className="space-y-8 max-w-5xl">
      <div>
        <Link
          href="/admin/aptitude"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-primary-600 hover:underline mb-2"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Aptitude Topics
        </Link>
        <h1 className="text-2xl font-bold text-slate-900">
          Topic {topic.order}: {topic.title}
        </h1>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
        <form action={updateAptitudeTopicAction.bind(null, topic.id)} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Title</label>
              <input
                type="text"
                name="title"
                required
                defaultValue={topic.title}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Category</label>
              <select
                name="category"
                defaultValue={topic.category}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white"
              >
                <option value="Quantitative Aptitude">Quantitative Aptitude</option>
                <option value="Logical Reasoning">Logical Reasoning</option>
                <option value="Data Interpretation">Data Interpretation</option>
                <option value="Verbal Ability">Verbal Ability</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">MNC Tags</label>
              <input
                type="text"
                name="mncTags"
                defaultValue={topic.mncTags}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Passing Percentage (%)</label>
              <input
                type="number"
                name="passingPercentage"
                min={1}
                max={100}
                defaultValue={topic.passingPercentage}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1">Summary</label>
              <textarea
                name="summary"
                rows={2}
                defaultValue={topic.summary}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1">Formula Cheat Sheet</label>
              <textarea
                name="formulas"
                rows={4}
                defaultValue={topic.formulas}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs font-mono"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1">Concept Explanation &amp; MNC Strategy</label>
              <textarea
                name="explanation"
                rows={4}
                defaultValue={topic.explanation}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
          </div>
          <button
            type="submit"
            className="px-5 py-2.5 rounded-lg bg-primary-600 hover:bg-primary-700 text-white text-sm font-bold"
          >
            Save Topic Changes
          </button>
        </form>
      </div>

      {/* Add MCQ */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-4">
        <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
          <PlusCircle className="w-4 h-4 text-primary-600" />
          Add Practice MCQ to Topic ({topic.questions.length} existing)
        </h2>
        <form action={createAptitudeQuestionAction.bind(null, topic.id)} className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <input
            type="text"
            name="companyTag"
            defaultValue="TCS NQT"
            placeholder="Company Tag"
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
          <select name="difficulty" defaultValue="MEDIUM" className="rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white">
            <option value="EASY">EASY</option>
            <option value="MEDIUM">MEDIUM</option>
            <option value="HARD">HARD</option>
          </select>
          <textarea
            name="question"
            required
            rows={2}
            placeholder="Question text..."
            className="md:col-span-2 rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
          <input type="text" name="optionA" required placeholder="Option A" className="rounded-lg border border-slate-300 px-3 py-2 text-sm" />
          <input type="text" name="optionB" required placeholder="Option B" className="rounded-lg border border-slate-300 px-3 py-2 text-sm" />
          <input type="text" name="optionC" required placeholder="Option C" className="rounded-lg border border-slate-300 px-3 py-2 text-sm" />
          <input type="text" name="optionD" required placeholder="Option D" className="rounded-lg border border-slate-300 px-3 py-2 text-sm" />
          <select name="correctAnswer" defaultValue="A" className="rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white">
            <option value="A">Correct: A</option>
            <option value="B">Correct: B</option>
            <option value="C">Correct: C</option>
            <option value="D">Correct: D</option>
          </select>
          <input
            type="text"
            name="explanation"
            required
            placeholder="Step-by-step explanation"
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
          <div className="md:col-span-2">
            <button type="submit" className="px-4 py-2 rounded-lg bg-slate-900 text-white text-xs font-bold hover:bg-slate-800">
              Add Aptitude Question
            </button>
          </div>
        </form>

        <div className="divide-y divide-slate-100 pt-3">
          {topic.questions.map((q, idx) => (
            <div key={q.id} className="py-3 flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold text-slate-500">
                  Q{idx + 1} • {q.companyTag} • Correct: {q.correctAnswer}
                </p>
                <p className="text-sm font-medium text-slate-900 mt-0.5">{q.question}</p>
              </div>
              <form action={deleteAptitudeQuestionAction.bind(null, q.id, topic.id)}>
                <button type="submit" className="p-1.5 rounded-lg border border-red-200 text-red-600 hover:bg-red-50">
                  <Trash2 className="w-4 h-4" />
                </button>
              </form>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
