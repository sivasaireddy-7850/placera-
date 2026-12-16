"use client";

import { useTransition } from "react";
import { deleteAssessmentAction, createAssessmentAction } from "@/app/actions/admin-content";
import Link from "next/link";
import { Trash2, Edit } from "lucide-react";

export default function AssessmentsPageClient({ assessments, rolesWithoutAssessment }: { assessments: any[], rolesWithoutAssessment: any[] }) {
  const [isPending, startTransition] = useTransition();

  const handleDelete = (id: number) => {
    if (confirm("Are you sure?")) {
      startTransition(() => {
        deleteAssessmentAction(id);
      });
    }
  };

  const handleCreate = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    startTransition(() => {
      createAssessmentAction(formData);
    });
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Manage Assessments</h1>
      
      <div className="bg-white p-6 rounded-xl border mb-8 shadow-sm">
        <h2 className="text-xl font-semibold mb-4">Create New Assessment</h2>
        <form onSubmit={handleCreate} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Role</label>
              <select name="roleId" required className="w-full border rounded p-2">
                <option value="">Select a role...</option>
                {rolesWithoutAssessment.map((r) => (
                  <option key={r.id} value={r.id}>{r.name}</option>
                ))}
              </select>
              {rolesWithoutAssessment.length === 0 && (
                <p className="text-xs text-slate-500 mt-1">All roles already have an assessment.</p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Title</label>
              <input type="text" name="title" required className="w-full border rounded p-2" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Description</label>
            <textarea name="description" required className="w-full border rounded p-2 h-20" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Passing Percentage</label>
            <input type="number" name="passingPercentage" defaultValue={70} min={1} max={100} required className="w-full border rounded p-2" />
          </div>
          
          <button type="submit" disabled={isPending || rolesWithoutAssessment.length === 0} className="bg-primary-600 text-white px-4 py-2 rounded font-medium disabled:opacity-50">
            {isPending ? "Creating..." : "Create Assessment"}
          </button>
        </form>
      </div>

      <div className="bg-white rounded-xl border overflow-hidden shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b">
              <th className="p-4 font-semibold text-sm">Title</th>
              <th className="p-4 font-semibold text-sm">Role</th>
              <th className="p-4 font-semibold text-sm">Passing %</th>
              <th className="p-4 font-semibold text-sm">Questions</th>
              <th className="p-4 font-semibold text-sm">Attempts</th>
              <th className="p-4 font-semibold text-sm">Actions</th>
            </tr>
          </thead>
          <tbody>
            {assessments.map((a) => (
              <tr key={a.id} className="border-b last:border-0 hover:bg-slate-50">
                <td className="p-4">{a.title}</td>
                <td className="p-4">{a.role?.name || "-"}</td>
                <td className="p-4">{a.passingPercentage}%</td>
                <td className="p-4">{a._count?.questions || 0}</td>
                <td className="p-4">{a._count?.attempts || 0}</td>
                <td className="p-4 flex gap-2">
                  <Link href={`/admin/assessments/${a.id}/edit`} className="p-2 text-slate-600 hover:bg-slate-100 rounded">
                    <Edit size={18} />
                  </Link>
                  <button onClick={() => handleDelete(a.id)} disabled={isPending} className="p-2 text-red-600 hover:bg-red-50 rounded">
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
            {assessments.length === 0 && (
              <tr><td colSpan={6} className="p-4 text-center text-slate-500">No assessments found.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
