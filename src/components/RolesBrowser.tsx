"use client";

import { useState } from "react";
import Link from "next/link";
import { startRoleAction } from "@/app/actions/roles";
import { Search, Filter, BookOpen, Layers, Eye } from "lucide-react";

interface RoleData {
  id: number;
  name: string;
  slug: string;
  category: string;
  description: string;
  difficulty: string;
  estimatedTime: string;
  skills: string;
  priceInr?: number | null;
}

interface RolesBrowserProps {
  initialRoles: RoleData[];
}

export default function RolesBrowser({ initialRoles }: RolesBrowserProps) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [difficulty, setDifficulty] = useState("All");
  const [loadingRoleId, setLoadingRoleId] = useState<number | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Extract unique categories
  const categories = ["All", ...Array.from(new Set(initialRoles.map((r) => r.category)))];
  const difficulties = ["All", "EASY", "MEDIUM", "HARD"];

  const filteredRoles = initialRoles.filter((role) => {
    const matchesSearch =
      role.name.toLowerCase().includes(search.toLowerCase()) ||
      role.description.toLowerCase().includes(search.toLowerCase()) ||
      role.skills.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === "All" || role.category === category;
    const matchesDifficulty = difficulty === "All" || role.difficulty === difficulty;

    return matchesSearch && matchesCategory && matchesDifficulty;
  });

  return (
    <div>
      {/* Search and Filters Grid */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm mb-8 grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
          <input
            type="text"
            placeholder="Search roles or skills..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>

        {/* Category Filter */}
        <div className="flex items-center space-x-2">
          <Filter className="h-5 w-5 text-slate-400 shrink-0" />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            {categories.map((c) => (
              <option key={c} value={c}>
                Category: {c}
              </option>
            ))}
          </select>
        </div>

        {/* Difficulty Filter */}
        <div className="flex items-center space-x-2">
          <Layers className="h-5 w-5 text-slate-400 shrink-0" />
          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
            className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            {difficulties.map((d) => (
              <option key={d} value={d}>
                Difficulty: {d === "All" ? "All" : d}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Roles Grid */}
      {filteredRoles.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-2xl border border-slate-200 shadow-sm">
          <BookOpen className="h-12 w-12 text-slate-300 mx-auto mb-4" />
          <h3 className="text-lg font-bold text-slate-700">No roles found</h3>
          <p className="text-slate-500 text-sm mt-1">Try adjusting your filters or search terms.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRoles.map((role) => (
            <div
              key={role.id}
              className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 flex flex-col hover:shadow-md transition-all relative overflow-hidden group"
            >
              {/* Top Row */}
              <div className="flex justify-between items-start mb-4">
                <span className="bg-primary-50 text-primary-700 text-xs font-semibold px-2.5 py-1 rounded-full border border-primary-100">
                  {role.category}
                </span>
                <span
                  className={`text-xs font-bold px-2 py-0.5 rounded-md ${
                    role.difficulty === "EASY"
                      ? "bg-emerald-50 text-emerald-700"
                      : role.difficulty === "MEDIUM"
                      ? "bg-amber-50 text-amber-700"
                      : "bg-red-50 text-red-700"
                  }`}
                >
                  {role.difficulty}
                </span>
              </div>

              {/* Title & Description */}
              <h3 className="text-xl font-bold text-slate-900 group-hover:text-primary-600 transition-colors">
                {role.name}
              </h3>
              <p className="text-slate-600 text-sm mt-2 flex-grow line-clamp-3">
                {role.description}
              </p>

              {/* Skills */}
              <div className="mt-4 border-t border-slate-100 pt-4">
                <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Skills Focused:
                </h4>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {role.skills.split(", ").map((s) => (
                    <span
                      key={s}
                      className="bg-slate-100 text-slate-700 text-xs px-2.5 py-0.5 rounded-full"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              {/* Footer row with Action */}
              <div className="mt-6 border-t border-slate-100 pt-4 flex items-center justify-between gap-2">
                <div className="flex flex-col">
                  <span className="text-xs text-slate-400 font-medium">
                    {role.estimatedTime}
                  </span>
                  <span className="text-[11px] font-bold text-emerald-700">
                    10d Free • ₹{(role.priceInr || (role.difficulty === "EASY" ? 500 : role.difficulty === "HARD" ? 1500 : 1000)).toLocaleString("en-IN")}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <Link
                    href={`/roles/${role.slug}`}
                    className="inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    <span>Syllabus</span>
                  </Link>
                  <form
                    action={async () => {
                      const res = await startRoleAction(role.id);
                      if (res && !res.success) {
                        setErrorMsg(res.error || "Unable to start roadmap.");
                        setLoadingRoleId(null);
                      }
                    }}
                  >
                    <button
                      type="submit"
                      onClick={() => {
                        setErrorMsg(null);
                        setLoadingRoleId(role.id);
                      }}
                      disabled={loadingRoleId !== null}
                      className="bg-primary-600 text-white hover:bg-primary-700 disabled:bg-primary-400 px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-sm flex items-center space-x-1"
                    >
                      {loadingRoleId === role.id ? (
                        <span>Starting...</span>
                      ) : (
                        <>
                          <span>Start</span>
                          <span>&rarr;</span>
                        </>
                      )}
                    </button>
                  </form>
                </div>
              </div>
              {errorMsg && loadingRoleId === role.id && (
                <p className="mt-2 text-xs text-red-600">{errorMsg}</p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
