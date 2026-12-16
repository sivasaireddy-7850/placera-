import { db } from "@/lib/db";
import Link from "next/link";
import { Edit2, Eye, EyeOff, Plus } from "lucide-react";
import { togglePublishRoleAction } from "@/app/actions/admin";

export const metadata = {
  title: "Manage Roles - Admin - PLACERA",
};

export default async function AdminRolesPage() {
  const roles = await db.role.findMany({
    include: {
      _count: {
        select: { stages: true }
      }
    },
    orderBy: { createdAt: 'desc' }
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Roles Management</h1>
          <p className="text-slate-500 mt-1">Manage learning paths and their published status</p>
        </div>
        <Link
          href="/admin/roles/new"
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md font-medium transition-colors text-sm"
        >
          <Plus className="h-4 w-4" />
          Create New Role
        </Link>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-slate-50 text-slate-700 border-b border-slate-200">
              <tr>
                <th className="px-6 py-4 font-semibold">Name</th>
                <th className="px-6 py-4 font-semibold">Category</th>
                <th className="px-6 py-4 font-semibold">Difficulty</th>
                <th className="px-6 py-4 font-semibold">Stages</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {roles.length > 0 ? (
                roles.map((role) => (
                  <tr key={role.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-medium text-slate-900">{role.name}</div>
                      <div className="text-xs text-slate-500">{role.slug}</div>
                    </td>
                    <td className="px-6 py-4 text-slate-600">{role.category}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                        role.difficulty === 'EASY' ? 'bg-green-100 text-green-700' :
                        role.difficulty === 'MEDIUM' ? 'bg-amber-100 text-amber-700' :
                        'bg-red-100 text-red-700'
                      }`}>
                        {role.difficulty}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-slate-600">{role._count.stages}</td>
                    <td className="px-6 py-4">
                      {role.isPublished ? (
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md border border-emerald-200">
                          <Eye className="h-3 w-3" /> Published
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 bg-slate-100 px-2 py-1 rounded-md border border-slate-200">
                          <EyeOff className="h-3 w-3" /> Draft
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-right flex justify-end gap-2">
                      <form action={async () => {
                        "use server";
                        await togglePublishRoleAction(role.id);
                      }}>
                        <button 
                          type="submit"
                          className={`p-1.5 rounded-md transition-colors ${
                            role.isPublished 
                              ? 'text-amber-600 hover:bg-amber-50' 
                              : 'text-emerald-600 hover:bg-emerald-50'
                          }`}
                          title={role.isPublished ? "Unpublish" : "Publish"}
                        >
                          {role.isPublished ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </form>
                      <Link 
                        href={`/admin/roles/${role.id}/edit`}
                        className="p-1.5 rounded-md text-blue-600 hover:bg-blue-50 transition-colors inline-block"
                        title="Edit Role"
                      >
                        <Edit2 className="h-4 w-4" />
                      </Link>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center text-slate-500">
                    No roles found. Create one to get started.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
