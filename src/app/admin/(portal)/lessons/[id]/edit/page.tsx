import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { redirect } from "next/navigation";
import { updateLessonAction } from "@/app/actions/admin";
import Link from "next/link";

export default async function EditLessonPage({ params }: { params: { id: string } }) {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") redirect("/login");

  const lessonId = Number(params.id);
  const lesson = await db.lesson.findUnique({
    where: { id: lessonId },
    include: { concept: true }
  });

  if (!lesson) redirect("/admin/lessons");

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Edit Lesson: {lesson.title}</h1>
        <Link href="/admin/lessons" className="text-primary-600 hover:underline">Back to Lessons</Link>
      </div>
      
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <form action={updateLessonAction.bind(null, lessonId)} className="space-y-4">
          <div className="grid grid-cols-1 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Concept</label>
              <input type="text" readOnly disabled value={lesson.concept?.name || ""} className="mt-1 block w-full md:w-1/2 rounded-md border-gray-300 bg-gray-50 shadow-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Title</label>
              <input type="text" name="title" required defaultValue={lesson.title} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-600 focus:ring-primary-600" />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Introduction</label>
                <textarea name="introduction" rows={3} defaultValue={lesson.introduction || ""} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"></textarea>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Simple Explanation</label>
                <textarea name="simpleExplanation" rows={3} defaultValue={lesson.simpleExplanation || ""} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"></textarea>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Real World Analogy</label>
                <textarea name="realWorldAnalogy" rows={3} defaultValue={lesson.realWorldAnalogy || ""} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"></textarea>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Why It Is Used</label>
                <textarea name="whyItIsUsed" rows={3} defaultValue={lesson.whyItIsUsed || ""} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"></textarea>
              </div>
              <div className="col-span-1 md:col-span-2">
                <label className="block text-sm font-medium text-gray-700">Explanation</label>
                <textarea name="explanation" rows={5} defaultValue={lesson.explanation || ""} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"></textarea>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Key Concepts</label>
                <textarea name="keyConcepts" rows={3} defaultValue={lesson.keyConcepts || ""} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"></textarea>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Syntax</label>
                <textarea name="syntax" rows={3} defaultValue={lesson.syntax || ""} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm font-mono text-sm"></textarea>
              </div>
              <div className="col-span-1 md:col-span-2">
                <label className="block text-sm font-medium text-gray-700">Code Examples</label>
                <textarea name="codeExamples" rows={4} defaultValue={lesson.codeExamples || ""} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm font-mono text-sm"></textarea>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Output</label>
                <textarea name="output" rows={3} defaultValue={lesson.output || ""} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm font-mono text-sm"></textarea>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Step By Step</label>
                <textarea name="stepByStep" rows={3} defaultValue={lesson.stepByStep || ""} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"></textarea>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Common Mistakes</label>
                <textarea name="commonMistakes" rows={3} defaultValue={lesson.commonMistakes || ""} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"></textarea>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Memory Trick</label>
                <textarea name="memoryTrick" rows={3} defaultValue={lesson.memoryTrick || ""} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"></textarea>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Interview Points</label>
                <textarea name="interviewPoints" rows={3} defaultValue={lesson.interviewPoints || ""} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"></textarea>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Exam Points</label>
                <textarea name="examPoints" rows={3} defaultValue={lesson.examPoints || ""} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"></textarea>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Examples</label>
                <textarea name="examples" rows={3} defaultValue={lesson.examples || ""} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"></textarea>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Quick Check Question</label>
                <textarea name="quickCheckQuestion" rows={3} defaultValue={lesson.quickCheckQuestion || ""} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"></textarea>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Notes</label>
                <textarea name="notes" rows={3} defaultValue={lesson.notes || ""} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"></textarea>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Resources (Links)</label>
                <textarea name="resources" rows={3} defaultValue={lesson.resources || ""} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"></textarea>
              </div>
              <div className="col-span-1 md:col-span-2">
                <label className="block text-sm font-medium text-gray-700">Summary</label>
                <textarea name="summary" rows={3} defaultValue={lesson.summary || ""} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"></textarea>
              </div>
            </div>
          </div>
          <div className="pt-4">
            <button type="submit" className="bg-primary-600 text-white px-4 py-2 rounded-md hover:bg-primary-700 transition mt-4">Save Changes</button>
          </div>
        </form>
      </div>
    </div>
  );
}
