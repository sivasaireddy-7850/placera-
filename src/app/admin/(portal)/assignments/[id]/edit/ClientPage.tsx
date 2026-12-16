"use client";

import { useTransition } from "react";
import { updateAssignmentAction } from "@/app/actions/admin-content";
import { useRouter } from "next/navigation";

export default function EditAssignmentClient({ assignment, concepts }: { assignment: any, concepts: any[] }) {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const handleUpdate = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    startTransition(() => {
      updateAssignmentAction(assignment.id, formData).then(() => {
        router.push("/admin/assignments");
      });
    });
  };

  return (
    <div className="p-6 max-w-3xl">
      <h1 className="text-2xl font-bold mb-6">Edit Assignment</h1>
      
      <div className="bg-white p-6 rounded-xl border shadow-sm">
        <form onSubmit={handleUpdate} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Concept</label>
            <select name="conceptId" required defaultValue={assignment.conceptId} className="w-full border rounded p-2" disabled>
              <option value={assignment.conceptId}>{assignment.concept?.title}</option>
            </select>
            <p className="text-xs text-slate-500 mt-1">Concept cannot be changed.</p>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Title</label>
            <input type="text" name="title" defaultValue={assignment.title} required className="w-full border rounded p-2" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Description</label>
            <textarea name="description" defaultValue={assignment.description} required className="w-full border rounded p-2 h-20" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Instructions</label>
            <textarea name="instructions" defaultValue={assignment.instructions} required className="w-full border rounded p-2 h-20" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Requirements</label>
            <textarea name="requirements" defaultValue={assignment.requirements} required className="w-full border rounded p-2 h-20" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Expected Result</label>
            <textarea name="expectedResult" defaultValue={assignment.expectedResult} required className="w-full border rounded p-2 h-20" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Difficulty</label>
              <select name="difficulty" defaultValue={assignment.difficulty} required className="w-full border rounded p-2">
                <option value="EASY">EASY</option>
                <option value="MEDIUM">MEDIUM</option>
                <option value="HARD">HARD</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Submission Type</label>
              <select name="submissionType" defaultValue={assignment.submissionType} required className="w-full border rounded p-2">
                <option value="TEXT">TEXT</option>
                <option value="LINK">LINK</option>
              </select>
            </div>
          </div>
          <div className="flex gap-4 pt-4">
            <button type="submit" disabled={isPending} className="bg-primary-600 text-white px-4 py-2 rounded font-medium disabled:opacity-50">
              {isPending ? "Updating..." : "Update Assignment"}
            </button>
            <button type="button" onClick={() => router.back()} className="bg-slate-200 text-slate-800 px-4 py-2 rounded font-medium">
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
