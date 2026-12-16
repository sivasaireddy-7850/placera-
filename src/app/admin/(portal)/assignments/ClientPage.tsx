"use client";

import { useTransition } from "react";
import { deleteAssignmentAction, createAssignmentAction } from "@/app/actions/admin-content";
import Link from "next/link";
import { Trash2, Edit } from "lucide-react";

export default function AssignmentsPage({ assignments, concepts }: { assignments: any[], concepts: any[] }) {
  const [isPending, startTransition] = useTransition();

  const handleDelete = (id: number) => {
    if (confirm("Are you sure?")) {
      startTransition(() => {
        deleteAssignmentAction(id);
      });
    }
  };

  const handleCreate = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    startTransition(() => {
      createAssignmentAction(formData);
    });
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Manage Assignments</h1>
      
      <div className="bg-white p-6 rounded-xl border mb-8 shadow-sm">
        <h2 className="text-xl font-semibold mb-4">Create New Assignment</h2>
        <form onSubmit={handleCreate} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Concept</label>
            <select name="conceptId" required className="w-full border rounded p-2">
              <option value="">Select a concept...</option>
              {concepts.map((c) => (
                <option key={c.id} value={c.id}>{c.title}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Title</label>
            <input type="text" name="title" required className="w-full border rounded p-2" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Description</label>
            <textarea name="description" required className="w-full border rounded p-2 h-20" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Instructions</label>
            <textarea name="instructions" required className="w-full border rounded p-2 h-20" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Requirements</label>
            <textarea name="requirements" required className="w-full border rounded p-2 h-20" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Expected Result</label>
            <textarea name="expectedResult" required className="w-full border rounded p-2 h-20" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Difficulty</label>
              <select name="difficulty" required className="w-full border rounded p-2">
                <option value="EASY">EASY</option>
                <option value="MEDIUM">MEDIUM</option>
                <option value="HARD">HARD</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Submission Type</label>
              <select name="submissionType" required className="w-full border rounded p-2">
                <option value="TEXT">TEXT</option>
                <option value="LINK">LINK</option>
              </select>
            </div>
          </div>
          <button type="submit" disabled={isPending} className="bg-primary-600 text-white px-4 py-2 rounded font-medium disabled:opacity-50">
            {isPending ? "Creating..." : "Create Assignment"}
          </button>
        </form>
      </div>

      <div className="bg-white rounded-xl border overflow-hidden shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b">
              <th className="p-4 font-semibold text-sm">Title</th>
              <th className="p-4 font-semibold text-sm">Concept</th>
              <th className="p-4 font-semibold text-sm">Difficulty</th>
              <th className="p-4 font-semibold text-sm">Type</th>
              <th className="p-4 font-semibold text-sm">Submissions</th>
              <th className="p-4 font-semibold text-sm">Actions</th>
            </tr>
          </thead>
          <tbody>
            {assignments.map((a) => (
              <tr key={a.id} className="border-b last:border-0 hover:bg-slate-50">
                <td className="p-4">{a.title}</td>
                <td className="p-4">{a.concept?.title || "-"}</td>
                <td className="p-4">{a.difficulty}</td>
                <td className="p-4">{a.submissionType}</td>
                <td className="p-4">{a._count?.submissions || 0}</td>
                <td className="p-4 flex gap-2">
                  <Link href={`/admin/assignments/${a.id}/edit`} className="p-2 text-slate-600 hover:bg-slate-100 rounded">
                    <Edit size={18} />
                  </Link>
                  <button onClick={() => handleDelete(a.id)} disabled={isPending} className="p-2 text-red-600 hover:bg-red-50 rounded">
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
            {assignments.length === 0 && (
              <tr><td colSpan={6} className="p-4 text-center text-slate-500">No assignments found.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
