import Link from "next/link";
import { createRoleAction } from "@/app/actions/admin";

export default function NewRolePage() {
  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Create New Career Role</h1>
          <p className="text-sm text-slate-500 mt-0.5">Add a new learning roadmap to PLACERA</p>
        </div>
        <Link href="/admin/roles" className="text-primary-600 hover:underline text-sm font-semibold">
          &larr; Back to Roles
        </Link>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
        <form action={createRoleAction} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700">Role Name</label>
              <input
                type="text"
                name="name"
                required
                placeholder="e.g. Blockchain Developer"
                className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Slug</label>
              <input
                type="text"
                name="slug"
                required
                placeholder="e.g. blockchain-developer"
                className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Category</label>
              <select
                name="category"
                defaultValue="Software Development"
                className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white"
              >
                <option value="Software Development">Software Development</option>
                <option value="AI & Data">AI &amp; Data</option>
                <option value="DevOps & Security">DevOps &amp; Security</option>
                <option value="QA & Specialized">QA &amp; Specialized</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Difficulty</label>
              <select
                name="difficulty"
                defaultValue="MEDIUM"
                className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white"
              >
                <option value="EASY">EASY</option>
                <option value="MEDIUM">MEDIUM</option>
                <option value="HARD">HARD</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Estimated Time</label>
              <input
                type="text"
                name="estimatedTime"
                required
                defaultValue="8 Weeks"
                className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Skills (comma separated)</label>
              <input
                type="text"
                name="skills"
                required
                placeholder="Solidity, Web3.js, Ethereum, Smart Contracts"
                className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-slate-700">Description</label>
              <textarea
                name="description"
                rows={4}
                required
                placeholder="Describe what students will learn and build in this role..."
                className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div className="flex items-center gap-2 pt-2">
            <input
              id="isPublished"
              type="checkbox"
              name="isPublished"
              defaultChecked
              className="rounded border-slate-300 text-primary-600"
            />
            <label htmlFor="isPublished" className="text-sm font-medium text-slate-700">
              Publish immediately so students can enroll
            </label>
          </div>

          <div className="pt-4">
            <button
              type="submit"
              className="bg-primary-600 hover:bg-primary-700 text-white px-5 py-2.5 rounded-lg text-sm font-bold transition-colors"
            >
              Create Role
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
