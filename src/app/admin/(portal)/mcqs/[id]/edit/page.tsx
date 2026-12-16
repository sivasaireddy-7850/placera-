import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { redirect } from "next/navigation";
import { updateMCQAction } from "@/app/actions/admin";
import Link from "next/link";

export default async function EditMCQPage({ params }: { params: { id: string } }) {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") redirect("/login");

  const mcqId = Number(params.id);
  const mcq = await db.mCQ.findUnique({
    where: { id: mcqId },
    include: { concept: true }
  });

  if (!mcq) redirect("/admin/mcqs");

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Edit MCQ</h1>
        <Link href="/admin/mcqs" className="text-primary-600 hover:underline">Back to MCQs</Link>
      </div>
      
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <form action={updateMCQAction.bind(null, mcqId)} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="col-span-1 md:col-span-2">
              <label className="block text-sm font-medium text-gray-700">Concept</label>
              <input type="text" readOnly disabled value={mcq.concept?.name || ""} className="mt-1 block w-full md:w-1/2 rounded-md border-gray-300 bg-gray-50 shadow-sm" />
            </div>
            
            <div className="col-span-1 md:col-span-2">
              <label className="block text-sm font-medium text-gray-700">Question</label>
              <textarea name="question" required defaultValue={mcq.question} rows={3} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-600 focus:ring-primary-600"></textarea>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Option A</label>
              <input type="text" name="optionA" required defaultValue={mcq.optionA} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-600 focus:ring-primary-600" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Option B</label>
              <input type="text" name="optionB" required defaultValue={mcq.optionB} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-600 focus:ring-primary-600" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Option C</label>
              <input type="text" name="optionC" required defaultValue={mcq.optionC} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-600 focus:ring-primary-600" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Option D</label>
              <input type="text" name="optionD" required defaultValue={mcq.optionD} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-600 focus:ring-primary-600" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Correct Answer</label>
              <select name="correctAnswer" required defaultValue={mcq.correctAnswer} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-600 focus:ring-primary-600">
                <option value="A">A</option>
                <option value="B">B</option>
                <option value="C">C</option>
                <option value="D">D</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700">Difficulty</label>
              <select name="difficulty" required defaultValue={mcq.difficulty} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-600 focus:ring-primary-600">
                <option value="EASY">EASY</option>
                <option value="MEDIUM">MEDIUM</option>
                <option value="HARD">HARD</option>
              </select>
            </div>

            <div className="col-span-1 md:col-span-2">
              <label className="block text-sm font-medium text-gray-700">Explanation</label>
              <textarea name="explanation" required defaultValue={mcq.explanation || ""} rows={3} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-600 focus:ring-primary-600"></textarea>
            </div>
            <div className="col-span-1 md:col-span-2">
              <label className="block text-sm font-medium text-gray-700">Tags (Optional)</label>
              <input type="text" name="tags" defaultValue={mcq.tags || ""} placeholder="e.g. arrays, interview, core" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-600 focus:ring-primary-600" />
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
