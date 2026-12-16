import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { redirect } from "next/navigation";
import { updateStageAction } from "@/app/actions/admin";
import Link from "next/link";

export default async function EditStagePage({ params }: { params: { id: string } }) {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") redirect("/login");

  const stageId = Number(params.id);
  const stage = await db.stage.findUnique({
    where: { id: stageId },
    include: { role: true }
  });

  if (!stage) redirect("/admin/stages");

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Edit Stage</h1>
        <Link href="/admin/stages" className="text-primary-600 hover:underline">Back to Stages</Link>
      </div>
      
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <form action={updateStageAction.bind(null, stageId)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Role</label>
            <input type="text" readOnly disabled value={stage.role?.name || ""} className="mt-1 block w-full rounded-md border-gray-300 bg-gray-50 shadow-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Name</label>
            <input type="text" name="name" required defaultValue={stage.name} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-600 focus:ring-primary-600" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Order</label>
            <input type="number" name="order" required defaultValue={stage.order} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-600 focus:ring-primary-600" />
          </div>
          <div className="flex items-center mt-6">
            <input type="checkbox" name="isPublished" id="isPublished" defaultChecked={stage.isPublished} className="h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-600" />
            <label htmlFor="isPublished" className="ml-2 block text-sm text-gray-900">Published</label>
          </div>
          <div className="pt-4">
            <button type="submit" className="bg-primary-600 text-white px-4 py-2 rounded-md hover:bg-primary-700 transition">Save Changes</button>
          </div>
        </form>
      </div>
    </div>
  );
}
