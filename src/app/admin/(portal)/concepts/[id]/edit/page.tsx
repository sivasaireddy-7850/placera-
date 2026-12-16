import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { redirect } from "next/navigation";
import { updateConceptAction } from "@/app/actions/admin";
import Link from "next/link";

export default async function EditConceptPage({ params }: { params: { id: string } }) {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") redirect("/login");

  const conceptId = Number(params.id);
  const concept = await db.concept.findUnique({
    where: { id: conceptId },
    include: { stage: { include: { role: true } } }
  });

  if (!concept) redirect("/admin/concepts");

  const stages = await db.stage.findMany({ include: { role: true }, orderBy: [{ role: { name: 'asc' } }, { order: 'asc' }] });
  const modules = await db.module.findMany({ orderBy: { order: 'asc' } });

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Edit Concept</h1>
        <Link href="/admin/concepts" className="text-primary-600 hover:underline">Back to Concepts</Link>
      </div>
      
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <form action={updateConceptAction.bind(null, conceptId)} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Stage</label>
              <select name="stageId" required defaultValue={concept.stageId} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-600 focus:ring-primary-600">
                {stages.map(s => (
                  <option key={s.id} value={s.id}>{s.role?.name} - {s.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Module (Optional)</label>
              <select name="moduleId" defaultValue={concept.moduleId || ""} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-600 focus:ring-primary-600">
                <option value="">None</option>
                {modules.map(m => (
                  <option key={m.id} value={m.id}>{m.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Name</label>
              <input type="text" name="name" required defaultValue={concept.name} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-600 focus:ring-primary-600" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Slug</label>
              <input type="text" name="slug" required defaultValue={concept.slug} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-600 focus:ring-primary-600" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Order</label>
              <input type="number" name="order" required defaultValue={concept.order} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-600 focus:ring-primary-600" />
            </div>
            <div className="flex items-center space-x-4 pt-6">
              <label className="inline-flex items-center"><input type="checkbox" name="isPublished" defaultChecked={concept.isPublished} className="rounded border-gray-300 text-primary-600 focus:ring-primary-600" /><span className="ml-2 text-sm">Published</span></label>
            </div>
            <div className="col-span-full">
              <label className="block text-sm font-medium text-gray-700">Requirements</label>
              <div className="flex space-x-4 mt-2">
                <label className="inline-flex items-center"><input type="checkbox" name="reqLesson" defaultChecked={concept.reqLesson} className="rounded border-gray-300 text-primary-600" /><span className="ml-2 text-sm">Lesson</span></label>
                <label className="inline-flex items-center"><input type="checkbox" name="reqMCQ" defaultChecked={concept.reqMCQ} className="rounded border-gray-300 text-primary-600" /><span className="ml-2 text-sm">MCQ</span></label>
                <label className="inline-flex items-center"><input type="checkbox" name="reqPractice" defaultChecked={concept.reqPractice} className="rounded border-gray-300 text-primary-600" /><span className="ml-2 text-sm">Practice</span></label>
                <label className="inline-flex items-center"><input type="checkbox" name="reqAssignment" defaultChecked={concept.reqAssignment} className="rounded border-gray-300 text-primary-600" /><span className="ml-2 text-sm">Assignment</span></label>
              </div>
            </div>
            <div className="col-span-full md:col-span-2">
              <label className="block text-sm font-medium text-gray-700">Short Description</label>
              <textarea name="shortDescription" rows={3} defaultValue={concept.shortDescription || ""} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-600 focus:ring-primary-600"></textarea>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Tags</label>
              <input type="text" name="tags" defaultValue={concept.tags || ""} placeholder="comma separated" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-600 focus:ring-primary-600" />
            </div>
          </div>
          <div className="pt-4">
            <button type="submit" className="bg-primary-600 text-white px-4 py-2 rounded-md hover:bg-primary-700 transition">Save Changes</button>
          </div>
        </form>
      </div>
    </div>
  );
}
