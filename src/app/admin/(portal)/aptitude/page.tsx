import Link from "next/link";
import { db } from "@/lib/db";
import { BrainCircuit, Edit2 } from "lucide-react";

export const metadata = {
  title: "MNC Aptitude CMS - Admin - PLACERA",
};

export default async function AdminAptitudePage() {
  const topics = await db.aptitudeTopic.findMany({
    include: { _count: { select: { questions: true } } },
    orderBy: { order: "asc" },
  });

  return (
    <div className="space-y-6 max-w-6xl">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2.5">
          <BrainCircuit className="h-6 w-6 text-primary-600" />
          MNC Aptitude Curriculum ({topics.length} Topics)
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Edit topic formulas, explanations, passing cutoffs, or manage MNC practice MCQs.
        </p>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-slate-50 text-slate-700 border-b border-slate-200">
              <tr>
                <th className="px-5 py-3.5 font-semibold">#</th>
                <th className="px-5 py-3.5 font-semibold">Topic Title</th>
                <th className="px-5 py-3.5 font-semibold">Category</th>
                <th className="px-5 py-3.5 font-semibold">MNC Tags</th>
                <th className="px-5 py-3.5 font-semibold">MCQs</th>
                <th className="px-5 py-3.5 font-semibold text-right">Edit</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {topics.map((t) => (
                <tr key={t.id} className="hover:bg-slate-50">
                  <td className="px-5 py-3.5 font-bold text-slate-500">{t.order}</td>
                  <td className="px-5 py-3.5 font-semibold text-slate-900">{t.title}</td>
                  <td className="px-5 py-3.5 text-slate-600">{t.category}</td>
                  <td className="px-5 py-3.5 text-xs text-slate-500">{t.mncTags}</td>
                  <td className="px-5 py-3.5 font-semibold text-primary-700">{t._count.questions}</td>
                  <td className="px-5 py-3.5 text-right">
                    <Link
                      href={`/admin/aptitude/${t.id}/edit`}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                      Edit Topic &amp; MCQs
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
