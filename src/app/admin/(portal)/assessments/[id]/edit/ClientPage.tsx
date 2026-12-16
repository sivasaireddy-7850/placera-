"use client";

import { useTransition } from "react";
import { updateAssessmentAction, createAssessmentQuestionAction, deleteAssessmentQuestionAction } from "@/app/actions/admin-content";
import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";

export default function EditAssessmentClient({ assessment }: { assessment: any }) {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const handleUpdate = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    startTransition(() => {
      updateAssessmentAction(assessment.id, formData).then(() => {
        router.refresh();
      });
    });
  };

  const handleCreateQuestion = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    formData.append("assessmentId", assessment.id.toString());
    startTransition(() => {
      createAssessmentQuestionAction(formData).then(() => {
        (e.target as HTMLFormElement).reset();
      });
    });
  };

  const handleDeleteQuestion = (id: number) => {
    if (confirm("Delete this question?")) {
      startTransition(() => {
        deleteAssessmentQuestionAction(id);
      });
    }
  };

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-8">
      <h1 className="text-2xl font-bold">Edit Assessment: {assessment.title}</h1>
      
      {/* Edit Assessment Form */}
      <div className="bg-white p-6 rounded-xl border shadow-sm">
        <h2 className="text-xl font-semibold mb-4">Assessment Details</h2>
        <form onSubmit={handleUpdate} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Title</label>
            <input type="text" name="title" defaultValue={assessment.title} required className="w-full border rounded p-2" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Description</label>
            <textarea name="description" defaultValue={assessment.description} required className="w-full border rounded p-2 h-20" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Passing Percentage</label>
            <input type="number" name="passingPercentage" defaultValue={assessment.passingPercentage} min={1} max={100} required className="w-full border rounded p-2" />
          </div>
          
          <div className="flex gap-4 pt-4">
            <button type="submit" disabled={isPending} className="bg-primary-600 text-white px-4 py-2 rounded font-medium disabled:opacity-50">
              {isPending ? "Updating..." : "Update Details"}
            </button>
            <button type="button" onClick={() => router.push("/admin/assessments")} className="bg-slate-200 text-slate-800 px-4 py-2 rounded font-medium">
              Back to List
            </button>
          </div>
        </form>
      </div>

      {/* Questions Section */}
      <div className="bg-white p-6 rounded-xl border shadow-sm">
        <h2 className="text-xl font-semibold mb-4">Questions</h2>
        
        <div className="mb-6">
          <table className="w-full text-left border-collapse border">
            <thead>
              <tr className="bg-slate-50 border-b">
                <th className="p-3 font-semibold text-sm border-r">Question</th>
                <th className="p-3 font-semibold text-sm border-r">Correct Answer</th>
                <th className="p-3 font-semibold text-sm">Action</th>
              </tr>
            </thead>
            <tbody>
              {assessment.questions.map((q: any) => (
                <tr key={q.id} className="border-b">
                  <td className="p-3 border-r line-clamp-2">{q.question}</td>
                  <td className="p-3 border-r font-bold">Option {q.correctAnswer}</td>
                  <td className="p-3">
                    <button onClick={() => handleDeleteQuestion(q.id)} disabled={isPending} className="text-red-600 hover:text-red-800">
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
              {assessment.questions.length === 0 && (
                <tr><td colSpan={3} className="p-3 text-center text-slate-500">No questions found.</td></tr>
              )}
            </tbody>
          </table>
        </div>

        <form onSubmit={handleCreateQuestion} className="bg-slate-50 p-4 rounded-lg border space-y-4">
          <h3 className="font-semibold">Add New Question</h3>
          <div>
            <label className="block text-sm font-medium mb-1">Question</label>
            <textarea name="question" required className="w-full border rounded p-2 h-20" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Option A</label>
              <input type="text" name="optionA" required className="w-full border rounded p-2" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Option B</label>
              <input type="text" name="optionB" required className="w-full border rounded p-2" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Option C</label>
              <input type="text" name="optionC" required className="w-full border rounded p-2" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Option D</label>
              <input type="text" name="optionD" required className="w-full border rounded p-2" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Correct Answer</label>
              <select name="correctAnswer" required className="w-full border rounded p-2">
                <option value="A">A</option>
                <option value="B">B</option>
                <option value="C">C</option>
                <option value="D">D</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Explanation</label>
              <textarea name="explanation" className="w-full border rounded p-2 h-20" />
            </div>
          </div>
          <button type="submit" disabled={isPending} className="bg-slate-800 text-white px-4 py-2 rounded font-medium disabled:opacity-50">
            {isPending ? "Adding..." : "Add Question"}
          </button>
        </form>
      </div>
    </div>
  );
}
