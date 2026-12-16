import { db } from "@/lib/db";
import { updateRoleAction } from "@/app/actions/admin";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Save } from "lucide-react";

export const metadata = {
  title: "Edit Role - Admin - PLACERA",
};

export default async function EditRolePage({ params }: { params: { id: string } }) {
  const roleId = parseInt(params.id, 10);
  if (isNaN(roleId)) notFound();

  const role = await db.role.findUnique({
    where: { id: roleId },
  });

  if (!role) notFound();

  const updateRoleWithId = updateRoleAction.bind(null, role.id);

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/admin/roles" className="p-2 bg-slate-200 text-slate-700 rounded-md hover:bg-slate-300 transition-colors">
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Edit Role</h1>
            <p className="text-slate-500 mt-1">Update details for {role.name}</p>
          </div>
        </div>
      </div>

      <form action={updateRoleWithId} className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label htmlFor="name" className="block text-sm font-medium text-slate-700">Role Name</label>
            <input 
              type="text" 
              id="name" 
              name="name" 
              defaultValue={role.name} 
              required
              className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          
          <div className="space-y-2">
            <label htmlFor="slug" className="block text-sm font-medium text-slate-700">Slug</label>
            <input 
              type="text" 
              id="slug" 
              name="slug" 
              defaultValue={role.slug} 
              required
              className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-slate-50"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="category" className="block text-sm font-medium text-slate-700">Category</label>
            <input 
              type="text" 
              id="category" 
              name="category" 
              defaultValue={role.category} 
              required
              className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="difficulty" className="block text-sm font-medium text-slate-700">Difficulty</label>
            <select 
              id="difficulty" 
              name="difficulty" 
              defaultValue={role.difficulty}
              required
              className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
            >
              <option value="EASY">EASY</option>
              <option value="MEDIUM">MEDIUM</option>
              <option value="HARD">HARD</option>
            </select>
          </div>

          <div className="space-y-2">
            <label htmlFor="estimatedTime" className="block text-sm font-medium text-slate-700">Estimated Time</label>
            <input 
              type="text" 
              id="estimatedTime" 
              name="estimatedTime" 
              defaultValue={role.estimatedTime} 
              required
              placeholder="e.g. 12 Weeks"
              className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="skills" className="block text-sm font-medium text-slate-700">Skills (Comma separated)</label>
            <input 
              type="text" 
              id="skills" 
              name="skills" 
              defaultValue={role.skills} 
              required
              placeholder="e.g. React, Node.js, SQL"
              className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="space-y-2 md:col-span-2">
            <label htmlFor="priceInr" className="block text-sm font-medium text-slate-700">
              Custom INR Price Override (Leave blank for automatic: Easy ₹500, Medium ₹1,000, Hard ₹1,500)
            </label>
            <input
              type="number"
              id="priceInr"
              name="priceInr"
              min={0}
              defaultValue={role.priceInr ?? ""}
              placeholder="Auto based on difficulty (500 / 1000 / 1500)"
              className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label htmlFor="description" className="block text-sm font-medium text-slate-700">Description</label>
          <textarea 
            id="description" 
            name="description" 
            defaultValue={role.description} 
            required
            rows={4}
            className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
          />
        </div>

        <div className="flex items-center gap-2 pt-2">
          <input 
            type="checkbox" 
            id="isPublished" 
            name="isPublished" 
            defaultChecked={role.isPublished}
            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-slate-300 rounded"
          />
          <label htmlFor="isPublished" className="text-sm font-medium text-slate-700">
            Publish this role (makes it visible to students)
          </label>
        </div>

        <div className="pt-6 border-t border-slate-100 flex justify-end gap-3">
          <Link href="/admin/roles" className="px-4 py-2 border border-slate-300 text-slate-700 rounded-md hover:bg-slate-50 transition-colors font-medium text-sm">
            Cancel
          </Link>
          <button type="submit" className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md font-medium transition-colors text-sm">
            <Save className="h-4 w-4" />
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
}
