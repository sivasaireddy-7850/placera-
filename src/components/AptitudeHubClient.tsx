"use client";

import { useState } from "react";
import Link from "next/link";
import { Building2, CheckCircle2, Lock, PlayCircle } from "lucide-react";

interface TopicCard {
  id: number;
  order: number;
  slug: string;
  title: string;
  category: string;
  mncTags: string;
  summary: string;
  questionCount: number;
  unlocked: boolean;
  lockedReason: string | null;
  passed: boolean;
  bestScore: number;
}

const COMPANIES = [
  "All MNCs",
  "TCS",
  "Infosys",
  "Wipro",
  "Accenture",
  "Cognizant",
  "Amazon",
  "Deloitte",
  "Capgemini",
  "Goldman Sachs",
  "Oracle",
  "IBM",
];

export default function AptitudeHubClient({ topics }: { topics: TopicCard[] }) {
  const [selectedCompany, setSelectedCompany] = useState("All MNCs");
  const [selectedCategory, setSelectedCategory] = useState("All Categories");

  const categories = ["All Categories", ...Array.from(new Set(topics.map((t) => t.category)))];

  const filtered = topics.filter((t) => {
    const matchesCompany =
      selectedCompany === "All MNCs" ||
      t.mncTags.toLowerCase().includes(selectedCompany.toLowerCase());
    const matchesCat =
      selectedCategory === "All Categories" || t.category === selectedCategory;
    return matchesCompany && matchesCat;
  });

  const visibleCategories = Array.from(new Set(filtered.map((t) => t.category)));

  return (
    <div className="space-y-8">
      {/* Company & Category Filter Bar (PrepInsta / IndiaBIX pattern) */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-600">
            <Building2 className="w-4 h-4 text-primary-600" />
            Filter by Target MNC Pattern
          </div>
          <span className="text-xs font-semibold text-slate-500">
            Showing {filtered.length} of {topics.length} topics
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {COMPANIES.map((comp) => (
            <button
              key={comp}
              type="button"
              onClick={() => setSelectedCompany(comp)}
              className={`px-3 py-1.5 rounded-full text-xs font-bold border transition-colors ${
                selectedCompany === comp
                  ? "bg-slate-900 text-white border-slate-900"
                  : "bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300"
              }`}
            >
              {comp}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-100">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                selectedCategory === cat
                  ? "bg-primary-600 text-white"
                  : "bg-slate-100 text-slate-600 hover:text-slate-900"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {visibleCategories.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center text-sm text-slate-500">
          No topics matched that filter. Reset to All MNCs to view all {topics.length} topics.
        </div>
      ) : (
        visibleCategories.map((cat) => {
          const catTopics = filtered.filter((t) => t.category === cat);
          return (
            <section key={cat} className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-extrabold text-slate-900">{cat}</h2>
                <span className="text-xs font-semibold text-slate-500">
                  {catTopics.filter((t) => t.passed).length} / {catTopics.length} mastered
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {catTopics.map((topic) => (
                  <div
                    key={topic.id}
                    className={`rounded-2xl border p-5 flex flex-col justify-between transition-all ${
                      topic.passed
                        ? "bg-emerald-50/40 border-emerald-200 shadow-sm"
                        : topic.unlocked
                        ? "bg-white border-slate-200 shadow-sm hover:border-primary-300"
                        : "bg-slate-50 border-slate-200 opacity-80"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="px-2.5 py-1 rounded-lg bg-slate-900 text-white text-[11px] font-bold">
                          Topic {topic.order}
                        </span>
                        {topic.passed ? (
                          <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-full">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            Mastered ({topic.bestScore}%)
                          </span>
                        ) : topic.unlocked ? (
                          <span className="inline-flex items-center gap-1 text-xs font-bold text-primary-700 bg-primary-50 px-2.5 py-1 rounded-full">
                            <PlayCircle className="w-3.5 h-3.5" />
                            Ready
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-600 bg-slate-200 px-2.5 py-1 rounded-full">
                            <Lock className="w-3.5 h-3.5" />
                            Locked
                          </span>
                        )}
                      </div>

                      <h3 className="font-bold text-slate-900 text-base leading-snug">
                        {topic.title}
                      </h3>
                      <p className="text-xs text-slate-600 mt-1.5 line-clamp-2">{topic.summary}</p>

                      <div className="flex flex-wrap gap-1.5 mt-3">
                        {topic.mncTags.split(",").map((tag) => (
                          <span
                            key={tag}
                            className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 border border-slate-200"
                          >
                            {tag.trim()}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-5 pt-4 border-t border-slate-100">
                      {topic.unlocked ? (
                        <Link
                          href={`/aptitude/${topic.slug}`}
                          className={`w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-bold transition-colors ${
                            topic.passed
                              ? "bg-white border border-emerald-300 text-emerald-800 hover:bg-emerald-50"
                              : "bg-primary-600 text-white hover:bg-primary-700 shadow-sm"
                          }`}
                        >
                          {topic.passed
                            ? `Review Lesson & Retake (${topic.questionCount} MCQs)`
                            : `Learn & Timed Quiz (${topic.questionCount} MCQs)`}
                        </Link>
                      ) : (
                        <p className="text-[11px] font-medium text-slate-500 leading-relaxed">
                          {topic.lockedReason}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          );
        })
      )}
    </div>
  );
}
