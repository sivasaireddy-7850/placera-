import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { redirect } from "next/navigation";
import { createLessonAction, deleteLessonAction } from "@/app/actions/admin";
import Link from "next/link";
import { Edit, Trash2 } from "lucide-react";

export default async function LessonsPage() {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") redirect("/login");

  // Only concepts that don't already have a lesson
  const availableConcepts = await db.concept.findMany({
    where: { lesson: null },
    include: { stage: { include: { role: true } } },
    orderBy: [{ stage: { role: { name: 'asc' } } }, { order: 'asc' }]
  });

  const lessons = await db.lesson.findMany({
    include: { concept: { include: { stage: { include: { role: true } } } } },
    orderBy: { createdAt: 'desc' }
  });

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Manage Lessons</h1>
      
      <div className="bg-white p-6 rounded-lg shadow-sm border mb-8">
        <h2 className="text-lg font-semibold mb-4">Create New Lesson</h2>
        <form action={createLessonAction} className="space-y-4">
          <div className="grid grid-cols-1 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Concept</label>
              <select name="conceptId" required className="mt-1 block w-full md:w-1/2 rounded-md border-gray-300 shadow-sm focus:border-primary-600 focus:ring-primary-600">
                <option value="">Select an available concept</option>
                {availableConcepts.map(c => (
                  <option key={c.id} value={c.id}>{c.stage?.role?.name} - {c.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Title</label>
              <input type="text" name="title" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-600 focus:ring-primary-600" />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Introduction</label>
                <textarea name="introduction" rows={3} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"></textarea>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Simple Explanation</label>
                <textarea name="simpleExplanation" rows={3} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"></textarea>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Real World Analogy</label>
                <textarea name="realWorldAnalogy" rows={3} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"></textarea>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Why It Is Used</label>
                <textarea name="whyItIsUsed" rows={3} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"></textarea>
              </div>
              <div className="col-span-1 md:col-span-2">
                <label className="block text-sm font-medium text-gray-700">Explanation</label>
                <textarea name="explanation" rows={5} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"></textarea>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Key Concepts</label>
                <textarea name="keyConcepts" rows={3} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"></textarea>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Syntax</label>
                <textarea name="syntax" rows={3} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm font-mono text-sm"></textarea>
              </div>
              <div className="col-span-1 md:col-span-2">
                <label className="block text-sm font-medium text-gray-700">Code Examples</label>
                <textarea name="codeExamples" rows={4} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm font-mono text-sm"></textarea>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Output</label>
                <textarea name="output" rows={3} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm font-mono text-sm"></textarea>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Step By Step</label>
                <textarea name="stepByStep" rows={3} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"></textarea>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Common Mistakes</label>
                <textarea name="commonMistakes" rows={3} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"></textarea>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Memory Trick</label>
                <textarea name="memoryTrick" rows={3} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"></textarea>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Interview Points</label>
                <textarea name="interviewPoints" rows={3} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"></textarea>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Exam Points</label>
                <textarea name="examPoints" rows={3} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"></textarea>
              </div>
              <div className="col-span-1 md:col-span-2">
                <label className="block text-sm font-medium text-gray-700">Summary</label>
                <textarea name="summary" rows={3} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"></textarea>
              </div>
            </div>
          </div>
          <button type="submit" className="bg-primary-600 text-white px-4 py-2 rounded-md hover:bg-primary-700 transition mt-4">Create Lesson</button>
        </form>
      </div>

      <div className="bg-white rounded-lg shadow-sm border overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Lesson Title</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Concept</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Role → Stage</th>
              <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {lessons.map((l) => (
              <tr key={l.id}>
                <td className="px-4 py-4 font-medium text-gray-900">{l.title}</td>
                <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">{l.concept?.name}</td>
                <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">{l.concept?.stage?.role?.name} → {l.concept?.stage?.name}</td>
                <td className="px-4 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <div className="flex justify-end space-x-2">
                    <Link href={`/admin/lessons/${l.id}/edit`} className="text-primary-600 hover:text-primary-900">
                      <Edit className="h-5 w-5" />
                    </Link>
                    <form action={deleteLessonAction.bind(null, l.id)}>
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
