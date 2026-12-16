import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { redirect } from "next/navigation";
import { createMCQAction, deleteMCQAction } from "@/app/actions/admin";
import Link from "next/link";
import { Edit, Trash2 } from "lucide-react";

export default async function MCQsPage() {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") redirect("/login");

  const concepts = await db.concept.findMany({
    orderBy: { name: 'asc' }
  });

  const mcqs = await db.mCQ.findMany({
    include: { concept: true },
    orderBy: { createdAt: 'desc' }
  });

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Manage MCQs</h1>
      
      <div className="bg-white p-6 rounded-lg shadow-sm border mb-8">
        <h2 className="text-lg font-semibold mb-4">Create New MCQ</h2>
        <form action={createMCQAction} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="col-span-1 md:col-span-2">
              <label className="block text-sm font-medium text-gray-700">Concept</label>
              <select name="conceptId" required className="mt-1 block w-full md:w-1/2 rounded-md border-gray-300 shadow-sm focus:border-primary-600 focus:ring-primary-600">
                <option value="">Select a concept</option>
                {concepts.map(c => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>
            
            <div className="col-span-1 md:col-span-2">
              <label className="block text-sm font-medium text-gray-700">Question</label>
              <textarea name="question" required rows={2} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-600 focus:ring-primary-600"></textarea>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Option A</label>
              <input type="text" name="optionA" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-600 focus:ring-primary-600" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Option B</label>
              <input type="text" name="optionB" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-600 focus:ring-primary-600" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Option C</label>
              <input type="text" name="optionC" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-600 focus:ring-primary-600" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Option D</label>
              <input type="text" name="optionD" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-600 focus:ring-primary-600" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Correct Answer</label>
              <select name="correctAnswer" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-600 focus:ring-primary-600">
                <option value="A">A</option>
                <option value="B">B</option>
                <option value="C">C</option>
                <option value="D">D</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700">Difficulty</label>
              <select name="difficulty" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-600 focus:ring-primary-600">
                <option value="EASY">EASY</option>
                <option value="MEDIUM">MEDIUM</option>
                <option value="HARD">HARD</option>
              </select>
            </div>

            <div className="col-span-1 md:col-span-2">
              <label className="block text-sm font-medium text-gray-700">Explanation</label>
              <textarea name="explanation" required rows={2} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-600 focus:ring-primary-600"></textarea>
            </div>
          </div>
          <button type="submit" className="bg-primary-600 text-white px-4 py-2 rounded-md hover:bg-primary-700 transition">Create MCQ</button>
        </form>
      </div>

      <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Question</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Concept</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Diff</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Answer</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {mcqs.map((mcq) => (
              <tr key={mcq.id}>
                <td className="px-6 py-4">
                  <div className="text-sm text-gray-900 line-clamp-2" title={mcq.question}>{mcq.question}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{mcq.concept?.name}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${mcq.difficulty === 'EASY' ? 'bg-green-100 text-green-800' : mcq.difficulty === 'MEDIUM' ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'}`}>
                    {mcq.difficulty}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 font-bold">{mcq.correctAnswer}</td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <div className="flex justify-end space-x-2">
                    <Link href={`/admin/mcqs/${mcq.id}/edit`} className="text-primary-600 hover:text-primary-900">
                      <Edit className="h-5 w-5" />
                    </Link>
                    <form action={deleteMCQAction.bind(null, mcq.id)}>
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
