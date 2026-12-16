import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { redirect } from "next/navigation";
import { createConceptAction, deleteConceptAction } from "@/app/actions/admin";
import Link from "next/link";
import { Edit, Trash2 } from "lucide-react";

export default async function ConceptsPage() {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") redirect("/login");

  const stages = await db.stage.findMany({ include: { role: true }, orderBy: [{ role: { name: 'asc' } }, { order: 'asc' }] });
  const modules = await db.module.findMany({ orderBy: { order: 'asc' } });
  
  const concepts = await db.concept.findMany({
    include: { 
      stage: { include: { role: true } }, 
      module: true,
      lesson: true,
      _count: { select: { mcqs: true, practice: true, assignments: true } }
    },
    orderBy: [{ stage: { role: { name: 'asc' } } }, { stage: { order: 'asc' } }, { order: 'asc' }]
  });

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Manage Concepts</h1>
      
      <div className="bg-white p-6 rounded-lg shadow-sm border mb-8">
        <h2 className="text-lg font-semibold mb-4">Create New Concept</h2>
        <form action={createConceptAction} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Stage</label>
              <select name="stageId" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-600 focus:ring-primary-600">
                <option value="">Select a stage</option>
                {stages.map(s => (
                  <option key={s.id} value={s.id}>{s.role?.name} - {s.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Module (Optional)</label>
              <select name="moduleId" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-600 focus:ring-primary-600">
                <option value="">None</option>
                {modules.map(m => (
                  <option key={m.id} value={m.id}>{m.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Name</label>
              <input type="text" name="name" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-600 focus:ring-primary-600" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Slug</label>
              <input type="text" name="slug" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-600 focus:ring-primary-600" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Order</label>
              <input type="number" name="order" required defaultValue={1} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-600 focus:ring-primary-600" />
            </div>
            <div className="flex items-center space-x-4 pt-6">
              <label className="inline-flex items-center"><input type="checkbox" name="isPublished" className="rounded border-gray-300 text-primary-600 focus:ring-primary-600" /><span className="ml-2 text-sm">Published</span></label>
            </div>
            <div className="col-span-full">
              <label className="block text-sm font-medium text-gray-700">Requirements</label>
              <div className="flex space-x-4 mt-2">
                <label className="inline-flex items-center"><input type="checkbox" name="reqLesson" className="rounded border-gray-300 text-primary-600" /><span className="ml-2 text-sm">Lesson</span></label>
                <label className="inline-flex items-center"><input type="checkbox" name="reqMCQ" className="rounded border-gray-300 text-primary-600" /><span className="ml-2 text-sm">MCQ</span></label>
                <label className="inline-flex items-center"><input type="checkbox" name="reqPractice" className="rounded border-gray-300 text-primary-600" /><span className="ml-2 text-sm">Practice</span></label>
                <label className="inline-flex items-center"><input type="checkbox" name="reqAssignment" className="rounded border-gray-300 text-primary-600" /><span className="ml-2 text-sm">Assignment</span></label>
              </div>
            </div>
            <div className="col-span-full md:col-span-2">
              <label className="block text-sm font-medium text-gray-700">Short Description</label>
              <textarea name="shortDescription" rows={2} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-600 focus:ring-primary-600"></textarea>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Tags</label>
              <input type="text" name="tags" placeholder="comma separated" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-600 focus:ring-primary-600" />
            </div>
          </div>
          <button type="submit" className="bg-primary-600 text-white px-4 py-2 rounded-md hover:bg-primary-700 transition">Create Concept</button>
        </form>
      </div>

      <div className="bg-white rounded-lg shadow-sm border overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Concept Name</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Role → Stage</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Module</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Reqs</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Counts (L/M/P/A)</th>
              <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {concepts.map((c) => (
              <tr key={c.id}>
                <td className="px-4 py-4">
                  <div className="font-medium text-gray-900">{c.name}</div>
                  <div className="text-xs text-gray-500">Order: {c.order} | {c.isPublished ? 'Published' : 'Draft'}</div>
                </td>
                <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">{c.stage?.role?.name} → {c.stage?.name}</td>
                <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">{c.module?.name || '-'}</td>
                <td className="px-4 py-4 whitespace-nowrap text-xs text-gray-500">
                  {c.reqLesson && <span className="mr-1 bg-blue-100 text-blue-800 px-1 py-0.5 rounded">L</span>}
                  {c.reqMCQ && <span className="mr-1 bg-green-100 text-green-800 px-1 py-0.5 rounded">M</span>}
                  {c.reqPractice && <span className="mr-1 bg-purple-100 text-purple-800 px-1 py-0.5 rounded">P</span>}
                  {c.reqAssignment && <span className="bg-orange-100 text-orange-800 px-1 py-0.5 rounded">A</span>}
                </td>
                <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">
                  {c.lesson ? '✓' : '✗'} / {c._count.mcqs} / {c._count.practice} / {c._count.assignments}
                </td>
                <td className="px-4 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <div className="flex justify-end space-x-2">
                    <Link href={`/admin/concepts/${c.id}/edit`} className="text-primary-600 hover:text-primary-900">
                      <Edit className="h-5 w-5" />
                    </Link>
                    <form action={deleteConceptAction.bind(null, c.id)}>
                      <button type="submit" className="text-red-600 hover:text-red-900">
                        <Trash2 className="h-5 w-5" />
                      </button>
                    </form>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
