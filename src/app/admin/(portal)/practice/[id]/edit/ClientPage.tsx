"use client";

import { useTransition } from "react";
import { updatePracticeAction, createTestCaseAction, deleteTestCaseAction } from "@/app/actions/admin-content";
import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";

export default function EditPracticeClient({ practice }: { practice: any }) {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const handleUpdate = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    formData.set("isLeetCode", (formData.get("isLeetCode") === "on").toString());
    startTransition(() => {
      updatePracticeAction(practice.id, formData).then(() => {
        router.refresh();
      });
    });
  };

  const handleCreateTestCase = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    formData.append("practiceId", practice.id.toString());
    formData.set("isHidden", (formData.get("isHidden") === "on").toString());
    startTransition(() => {
      createTestCaseAction(formData).then(() => {
        (e.target as HTMLFormElement).reset();
      });
    });
  };

  const handleDeleteTestCase = (id: number) => {
    if (confirm("Delete this test case?")) {
      startTransition(() => {
        deleteTestCaseAction(id);
      });
    }
  };

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-8">
      <h1 className="text-2xl font-bold">Edit Practice Problem: {practice.title}</h1>
      
      {/* Edit Practice Form */}
      <div className="bg-white p-6 rounded-xl border shadow-sm">
        <h2 className="text-xl font-semibold mb-4">Problem Details</h2>
        <form onSubmit={handleUpdate} className="space-y-4">
          {/* ... omitting fields for brevity, they are similar to create form but with defaultValue ... */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Title</label>
              <input type="text" name="title" defaultValue={practice.title} required className="w-full border rounded p-2" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Topic</label>
              <input type="text" name="topic" defaultValue={practice.topic} required className="w-full border rounded p-2" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Description</label>
            <textarea name="description" defaultValue={practice.description} required className="w-full border rounded p-2 h-20" />
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Difficulty</label>
              <select name="difficulty" defaultValue={practice.difficulty} required className="w-full border rounded p-2">
                <option value="EASY">EASY</option>
                <option value="MEDIUM">MEDIUM</option>
                <option value="HARD">HARD</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Source Type</label>
              <select name="sourceType" defaultValue={practice.sourceType} required className="w-full border rounded p-2">
                <option value="NATIVE">NATIVE</option>
                <option value="PLACERA_STYLE">PLACERA_STYLE</option>
                <option value="EXTERNAL_RESOURCE">EXTERNAL_RESOURCE</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">External URL</label>
              <input type="text" name="externalUrl" defaultValue={practice.externalUrl || ""} className="w-full border rounded p-2" placeholder="Optional" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Input Description</label>
              <textarea name="input" defaultValue={practice.input} required className="w-full border rounded p-2 h-16" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Output Description</label>
              <textarea name="output" defaultValue={practice.output} required className="w-full border rounded p-2 h-16" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Examples (Markdown)</label>
            <textarea name="examples" defaultValue={practice.examples} required className="w-full border rounded p-2 h-20" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Expected Behavior</label>
              <textarea name="expectedBehavior" defaultValue={practice.expectedBehavior} required className="w-full border rounded p-2 h-16" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Constraints</label>
              <textarea name="constraints" defaultValue={practice.constraints} required className="w-full border rounded p-2 h-16" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Time Limit (ms)</label>
              <input type="number" name="timeLimitMs" defaultValue={practice.timeLimitMs} required className="w-full border rounded p-2" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Memory Limit (MB)</label>
              <input type="number" name="memoryLimitMb" defaultValue={practice.memoryLimitMb} required className="w-full border rounded p-2" />
            </div>
          </div>
          <div className="flex items-center gap-2 mt-2">
            <input type="checkbox" name="isLeetCode" id="isLeetCode" defaultChecked={practice.isLeetCode} className="w-4 h-4" />
            <label htmlFor="isLeetCode" className="text-sm font-medium">Is LeetCode Style</label>
          </div>
          <div className="flex gap-4 pt-4">
            <button type="submit" disabled={isPending} className="bg-primary-600 text-white px-4 py-2 rounded font-medium disabled:opacity-50">
              {isPending ? "Updating..." : "Update Details"}
            </button>
            <button type="button" onClick={() => router.push("/admin/practice")} className="bg-slate-200 text-slate-800 px-4 py-2 rounded font-medium">
              Back to List
            </button>
          </div>
        </form>
      </div>

      {/* Test Cases Section */}
      <div className="bg-white p-6 rounded-xl border shadow-sm">
        <h2 className="text-xl font-semibold mb-4">Test Cases</h2>
        
        <div className="mb-6">
          <table className="w-full text-left border-collapse border">
            <thead>
              <tr className="bg-slate-50 border-b">
                <th className="p-3 font-semibold text-sm border-r">Order</th>
                <th className="p-3 font-semibold text-sm border-r">Input</th>
                <th className="p-3 font-semibold text-sm border-r">Expected Output</th>
                <th className="p-3 font-semibold text-sm border-r">Hidden?</th>
                <th className="p-3 font-semibold text-sm">Action</th>
              </tr>
            </thead>
            <tbody>
              {practice.testCases.map((tc: any) => (
                <tr key={tc.id} className="border-b">
                  <td className="p-3 border-r">{tc.order}</td>
                  <td className="p-3 border-r font-mono text-xs whitespace-pre-wrap">{tc.input}</td>
                  <td className="p-3 border-r font-mono text-xs whitespace-pre-wrap">{tc.expectedOutput}</td>
                  <td className="p-3 border-r">{tc.isHidden ? "Yes" : "No"}</td>
                  <td className="p-3">
                    <button onClick={() => handleDeleteTestCase(tc.id)} disabled={isPending} className="text-red-600 hover:text-red-800">
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
              {practice.testCases.length === 0 && (
                <tr><td colSpan={5} className="p-3 text-center text-slate-500">No test cases found.</td></tr>
              )}
            </tbody>
          </table>
        </div>

        <form onSubmit={handleCreateTestCase} className="bg-slate-50 p-4 rounded-lg border space-y-4">
          <h3 className="font-semibold">Add New Test Case</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Input</label>
              <textarea name="input" required className="w-full border rounded p-2 h-20 font-mono text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Expected Output</label>
              <textarea name="expectedOutput" required className="w-full border rounded p-2 h-20 font-mono text-sm" />
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Order</label>
              <input type="number" name="order" defaultValue={0} required className="border rounded p-2 w-24" />
            </div>
            <div className="flex items-center gap-2 mt-4">
              <input type="checkbox" name="isHidden" id="isHidden" className="w-4 h-4" />
              <label htmlFor="isHidden" className="text-sm font-medium">Is Hidden</label>
            </div>
            <div className="mt-4 flex-1 text-right">
              <button type="submit" disabled={isPending} className="bg-slate-800 text-white px-4 py-2 rounded font-medium disabled:opacity-50">
                {isPending ? "Adding..." : "Add Test Case"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
