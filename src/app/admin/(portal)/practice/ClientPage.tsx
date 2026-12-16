"use client";

import { useTransition } from "react";
import { deletePracticeAction, createPracticeAction } from "@/app/actions/admin-content";
import Link from "next/link";
import { Trash2, Edit } from "lucide-react";

export default function PracticePageClient({ practices, concepts }: { practices: any[], concepts: any[] }) {
  const [isPending, startTransition] = useTransition();

  const handleDelete = (id: number) => {
    if (confirm("Are you sure?")) {
      startTransition(() => {
        deletePracticeAction(id);
      });
    }
  };

  const handleCreate = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    formData.set("isLeetCode", (formData.get("isLeetCode") === "on").toString());
    startTransition(() => {
      createPracticeAction(formData);
    });
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Manage Practice Problems</h1>
      
      <div className="bg-white p-6 rounded-xl border mb-8 shadow-sm">
        <h2 className="text-xl font-semibold mb-4">Create New Practice Problem</h2>
        <form onSubmit={handleCreate} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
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
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Description</label>
            <textarea name="description" required className="w-full border rounded p-2 h-20" />
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Difficulty</label>
              <select name="difficulty" required className="w-full border rounded p-2">
                <option value="EASY">EASY</option>
                <option value="MEDIUM">MEDIUM</option>
                <option value="HARD">HARD</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Topic</label>
              <input type="text" name="topic" required className="w-full border rounded p-2" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Source Type</label>
              <select name="sourceType" required className="w-full border rounded p-2">
                <option value="NATIVE">NATIVE</option>
                <option value="PLACERA_STYLE">PLACERA_STYLE</option>
                <option value="EXTERNAL_RESOURCE">EXTERNAL_RESOURCE</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Input Description</label>
              <textarea name="input" required className="w-full border rounded p-2 h-16" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Output Description</label>
              <textarea name="output" required className="w-full border rounded p-2 h-16" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Examples (Markdown)</label>
            <textarea name="examples" required className="w-full border rounded p-2 h-20" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Expected Behavior</label>
              <textarea name="expectedBehavior" required className="w-full border rounded p-2 h-16" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Constraints</label>
              <textarea name="constraints" required className="w-full border rounded p-2 h-16" />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">External URL</label>
              <input type="text" name="externalUrl" className="w-full border rounded p-2" placeholder="Optional" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Time Limit (ms)</label>
              <input type="number" name="timeLimitMs" defaultValue={2000} required className="w-full border rounded p-2" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Memory Limit (MB)</label>
              <input type="number" name="memoryLimitMb" defaultValue={128} required className="w-full border rounded p-2" />
            </div>
          </div>
          <div className="flex items-center gap-2 mt-2">
            <input type="checkbox" name="isLeetCode" id="isLeetCode" className="w-4 h-4" />
            <label htmlFor="isLeetCode" className="text-sm font-medium">Is LeetCode Style</label>
          </div>
          <button type="submit" disabled={isPending} className="bg-primary-600 text-white px-4 py-2 rounded font-medium disabled:opacity-50">
            {isPending ? "Creating..." : "Create Practice Problem"}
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
              <th className="p-4 font-semibold text-sm">Source Type</th>
              <th className="p-4 font-semibold text-sm">Test Cases</th>
              <th className="p-4 font-semibold text-sm">Languages</th>
              <th className="p-4 font-semibold text-sm">Actions</th>
            </tr>
          </thead>
          <tbody>
            {practices.map((p) => {
              const hiddenCases = p.testCases.filter((tc: any) => tc.isHidden).length;
              const visibleCases = p.testCases.length - hiddenCases;
              return (
                <tr key={p.id} className="border-b last:border-0 hover:bg-slate-50">
                  <td className="p-4">{p.title}</td>
                  <td className="p-4">{p.concept?.title || "-"}</td>
                  <td className="p-4">{p.difficulty}</td>
                  <td className="p-4">{p.sourceType}</td>
                  <td className="p-4">{visibleCases} visible / {hiddenCases} hidden</td>
                  <td className="p-4">{p._count.supportedLanguages}</td>
                  <td className="p-4 flex gap-2">
                    <Link href={`/admin/practice/${p.id}/edit`} className="p-2 text-slate-600 hover:bg-slate-100 rounded">
                      <Edit size={18} />
                    </Link>
                    <button onClick={() => handleDelete(p.id)} disabled={isPending} className="p-2 text-red-600 hover:bg-red-50 rounded">
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              );
            })}
            {practices.length === 0 && (
              <tr><td colSpan={7} className="p-4 text-center text-slate-500">No practice problems found.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
