"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Bold,
  Bookmark,
  Check,
  CheckSquare,
  Code2,
  Columns2,
  Copy,
  Download,
  Eye,
  FilePlus2,
  Heading1,
  Heading2,
  Lightbulb,
  List,
  Loader2,
  NotebookPen,
  PanelLeftClose,
  PanelLeftOpen,
  PenLine,
  Pin,
  Plus,
  Search,
  Sparkles,
  Star,
  Trash2,
} from "lucide-react";

export interface StudyNoteItem {
  id: number;
  title: string;
  category: string;
  topicTag: string;
  language: string;
  content: string;
  isPinned: boolean;
  isStarred: boolean;
  colorLabel: string;
  updatedAt: string | Date;
}

const COLOR_DOTS: { id: string; dot: string; badge: string }[] = [
  { id: "sky", dot: "bg-sky-500", badge: "bg-sky-50 text-sky-700 border-sky-200" },
  { id: "emerald", dot: "bg-emerald-500", badge: "bg-emerald-50 text-emerald-700 border-emerald-200" },
  { id: "amber", dot: "bg-amber-500", badge: "bg-amber-50 text-amber-700 border-amber-200" },
  { id: "violet", dot: "bg-violet-500", badge: "bg-violet-50 text-violet-700 border-violet-200" },
  { id: "rose", dot: "bg-rose-500", badge: "bg-rose-50 text-rose-700 border-rose-200" },
];

const TEMPLATES = [
  {
    name: "DSA Problem Breakdown",
    category: "NOTE" as const,
    topicTag: "DSA",
    language: "javascript",
    colorLabel: "sky",
    title: "Two Pointers — Problem & Pattern",
    content: `# Two Pointers Pattern\n\n## 1. Core Intuition\nUse left and right indices moving inward or at different speeds to avoid nested O(n²) loops.\n\n## 2. Complexity\n- Time: **O(n)**\n- Space: **O(1)**\n\n## 3. Clean Template\n\`\`\`javascript\nfunction solve(nums, target) {\n  let l = 0, r = nums.length - 1;\n  while (l < r) {\n    const sum = nums[l] + nums[r];\n    if (sum === target) return [l, r];\n    sum < target ? l++ : r--;\n  }\n  return [-1, -1];\n}\n\`\`\`\n\n> Tip: Always verify sorted input assumptions before applying two pointers.\n\n- [ ] Dry run edge cases (empty array, duplicates)\n- [ ] Re-solve without hints in 10 mins`,
  },
  {
    name: "MNC Aptitude Formula Sheet",
    category: "NOTE" as const,
    topicTag: "Aptitude",
    language: "text",
    colorLabel: "amber",
    title: "Time, Speed & Percentage Shortcuts",
    content: `# Quantitative Aptitude Quick Sheet\n\n## Percentages & Successive Change\n- Net % change for +a% and +b%: **a + b + (ab / 100)%**\n- Price rises by R%, reduce consumption by: **(R / (100 + R)) × 100%**\n\n## Speed, Time & Trains\n- km/h to m/s: multiply by **5/18**\n- Average speed for equal distances at x & y km/h: **2xy / (x + y)**\n\n> Exam Trick: Check unit consistency (seconds vs hours) before locking your final option!`,
  },
  {
    name: "STAR Interview Answer",
    category: "NOTE" as const,
    topicTag: "HR / STAR",
    language: "text",
    colorLabel: "violet",
    title: "Conflict / Tight Deadline STAR Story",
    content: `# Behavioral Answer — Handling Tight Deadlines\n\n## Situation\n48 hours before final demo, API latency spiked to 2.4 seconds under concurrent load.\n\n## Task\nStabilize endpoints and reduce p95 latency under 250ms without breaking schema compatibility.\n\n## Action\n- Profiled slow queries and added composite database indexes.\n- Introduced response caching for read-heavy dashboard routes.\n\n## Result\nLatency dropped by **86%** (2.4s → 320ms → 190ms) and zero regressions during demo.\n\n- [ ] Keep delivery under 90 seconds`,
  },
  {
    name: "Reusable Code Snippet",
    category: "SNIPPET" as const,
    topicTag: "Python / Utils",
    language: "python",
    colorLabel: "emerald",
    title: "Binary Search Upper & Lower Bound",
    content: `def lower_bound(arr, target):\n    lo, hi = 0, len(arr)\n    while lo < hi:\n        mid = (lo + hi) // 2\n        if arr[mid] < target:\n            lo = mid + 1\n        else:\n            hi = mid\n    return lo\n\nprint(lower_bound([1, 2, 4, 4, 7], 4))  # Output: 2`,
  },
];

function renderFormattedLine(line: string, idx: number) {
  // Inline formatting for bold (**text**) and inline code (`code`) safely as React nodes
  const parts = line.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return (
    <span key={idx}>
      {parts.map((part, i) => {
        if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
          return (
            <strong key={i} className="font-bold text-slate-900">
              {part.slice(2, -2)}
            </strong>
          );
        }
        if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
          return (
            <code
              key={i}
              className="px-1.5 py-0.5 rounded bg-slate-100 text-rose-700 font-mono text-[13px] border border-slate-200"
            >
              {part.slice(1, -1)}
            </code>
          );
        }
        return <span key={i}>{part}</span>;
      })}
    </span>
  );
}

function NotebookMarkdownPreview({
  content,
  category,
  language,
}: {
  content: string;
  category: string;
  language: string;
}) {
  if (category === "SNIPPET" && !content.includes("```")) {
    return (
      <div className="rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 shadow-sm">
        <div className="px-4 py-2 bg-slate-900 border-b border-slate-800 flex items-center justify-between text-xs text-slate-400 font-mono">
          <span className="uppercase tracking-wider font-bold text-sky-400">{language || "code"}</span>
          <span>Snippet Preview</span>
        </div>
        <pre className="p-4 text-xs sm:text-sm font-mono text-emerald-300 overflow-x-auto leading-relaxed whitespace-pre-wrap">
          {content || "// Paste or write code snippet..."}
        </pre>
      </div>
    );
  }

  const lines = content.split("\n");
  const blocks: JSX.Element[] = [];
  let inCode = false;
  let codeLang = "text";
  let codeLines: string[] = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (line.trim().startsWith("```")) {
      if (!inCode) {
        inCode = true;
        codeLang = line.trim().slice(3).trim() || "code";
        codeLines = [];
      } else {
        inCode = false;
        blocks.push(
          <div key={`code-${i}`} className="my-3 rounded-xl overflow-hidden border border-slate-800 bg-slate-950">
            <div className="px-3 py-1.5 bg-slate-900 border-b border-slate-800 text-[11px] font-mono uppercase text-sky-400 font-bold">
              {codeLang}
            </div>
            <pre className="p-3.5 text-xs sm:text-sm font-mono text-emerald-300 overflow-x-auto leading-relaxed whitespace-pre-wrap">
              {codeLines.join("\n")}
            </pre>
          </div>
        );
      }
      continue;
    }

    if (inCode) {
      codeLines.push(line);
      continue;
    }

    if (line.startsWith("# ")) {
      blocks.push(
        <h1 key={i} className="text-xl font-black text-slate-900 mt-4 mb-2 border-b border-slate-100 pb-1.5">
          {renderFormattedLine(line.slice(2), i)}
        </h1>
      );
    } else if (line.startsWith("## ")) {
      blocks.push(
        <h2 key={i} className="text-base font-extrabold text-slate-800 mt-3.5 mb-1">
          {renderFormattedLine(line.slice(3), i)}
        </h2>
      );
    } else if (line.startsWith("### ")) {
      blocks.push(
        <h3 key={i} className="text-sm font-bold text-slate-800 mt-2.5 mb-1">
          {renderFormattedLine(line.slice(4), i)}
        </h3>
      );
    } else if (line.startsWith("> ")) {
      blocks.push(
        <div
          key={i}
          className="my-2 px-4 py-2.5 rounded-r-xl border-l-4 border-amber-400 bg-amber-50/70 text-sm text-amber-950 flex items-start gap-2"
        >
          <Lightbulb className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
          <div>{renderFormattedLine(line.slice(2), i)}</div>
        </div>
      );
    } else if (line.trim().startsWith("- [ ] ") || line.trim().startsWith("- [x] ")) {
      const checked = line.trim().startsWith("- [x] ");
      const text = line.trim().slice(6);
      blocks.push(
        <div key={i} className="flex items-start gap-2.5 py-0.5 text-sm text-slate-700">
          <span
            className={`mt-1 w-4 h-4 rounded border flex items-center justify-center shrink-0 ${
              checked ? "bg-emerald-600 border-emerald-600 text-white" : "border-slate-300 bg-white"
            }`}
          >
            {checked ? <Check className="w-3 h-3" /> : null}
          </span>
          <span className={checked ? "line-through text-slate-400" : ""}>{renderFormattedLine(text, i)}</span>
        </div>
      );
    } else if (line.trim().startsWith("- ") || line.trim().startsWith("* ")) {
      blocks.push(
        <div key={i} className="flex items-start gap-2 py-0.5 text-sm text-slate-700 pl-2">
          <span className="text-sky-600 font-bold mt-0.5">•</span>
          <div>{renderFormattedLine(line.trim().slice(2), i)}</div>
        </div>
      );
    } else if (line.trim() === "") {
      blocks.push(<div key={i} className="h-2" />);
    } else {
      blocks.push(
        <p key={i} className="text-sm text-slate-700 leading-relaxed">
          {renderFormattedLine(line, i)}
        </p>
      );
    }
  }

  return <div className="space-y-1">{blocks}</div>;
}

export default function NotebookClient({ initialNotes }: { initialNotes: StudyNoteItem[] }) {
  const [notes, setNotes] = useState<StudyNoteItem[]>(initialNotes);
  const [selectedId, setSelectedId] = useState<number | null>(initialNotes[0]?.id ?? null);
  const [filter, setFilter] = useState<"ALL" | "NOTE" | "SNIPPET" | "BOOKMARK" | "STARRED">("ALL");
  const [search, setSearch] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [viewMode, setViewMode] = useState<"split" | "edit" | "preview">("split");
  const [showTemplates, setShowTemplates] = useState(false);

  // Active note draft state (supports existing edited note OR creating a brand new unsaved note)
  const [draftTitle, setDraftTitle] = useState(initialNotes[0]?.title ?? "");
  const [draftCategory, setDraftCategory] = useState<"NOTE" | "SNIPPET" | "BOOKMARK">(
    (initialNotes[0]?.category as any) || "NOTE"
  );
  const [draftTag, setDraftTag] = useState(initialNotes[0]?.topicTag ?? "");
  const [draftLanguage, setDraftLanguage] = useState(initialNotes[0]?.language ?? "javascript");
  const [draftColor, setDraftColor] = useState(initialNotes[0]?.colorLabel ?? "sky");
  const [draftContent, setDraftContent] = useState(initialNotes[0]?.content ?? "");
  const [draftPinned, setDraftPinned] = useState(initialNotes[0]?.isPinned ?? false);
  const [draftStarred, setDraftStarred] = useState(initialNotes[0]?.isStarred ?? false);

  const [saveState, setSaveState] = useState<"idle" | "saving" | "saved" | "dirty">("idle");
  const [copied, setCopied] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const autoSaveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  function loadIntoEditor(note: StudyNoteItem) {
    if (autoSaveTimer.current) clearTimeout(autoSaveTimer.current);
    setSelectedId(note.id);
    setDraftTitle(note.title);
    setDraftCategory((note.category as any) || "NOTE");
    setDraftTag(note.topicTag || "");
    setDraftLanguage(note.language || "javascript");
    setDraftColor(note.colorLabel || "sky");
    setDraftContent(note.content);
    setDraftPinned(Boolean(note.isPinned));
    setDraftStarred(Boolean(note.isStarred));
    setSaveState("idle");
  }

  function startBlankNote(preset?: (typeof TEMPLATES)[number]) {
    if (autoSaveTimer.current) clearTimeout(autoSaveTimer.current);
    setSelectedId(null);
    setDraftTitle(preset?.title ?? "");
    setDraftCategory(preset?.category ?? "NOTE");
    setDraftTag(preset?.topicTag ?? "");
    setDraftLanguage(preset?.language ?? "javascript");
    setDraftColor(preset?.colorLabel ?? "sky");
    setDraftContent(preset?.content ?? "");
    setDraftPinned(false);
    setDraftStarred(false);
    setSaveState("dirty");
    setShowTemplates(false);
  }

  const visibleNotes = useMemo(() => {
    const q = search.trim().toLowerCase();
    return notes
      .filter((n) => {
        if (filter === "STARRED" && !n.isStarred) return false;
        if (filter !== "ALL" && filter !== "STARRED" && n.category !== filter) return false;
        if (!q) return true;
        return (
          n.title.toLowerCase().includes(q) ||
          n.topicTag.toLowerCase().includes(q) ||
          n.content.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => Number(b.isPinned) - Number(a.isPinned));
  }, [notes, filter, search]);

  async function persistCurrent(override?: Partial<StudyNoteItem>) {
    const payload = {
      title: (override?.title ?? draftTitle).trim() || "Untitled Note",
      category: override?.category ?? draftCategory,
      topicTag: override?.topicTag ?? draftTag,
      language: override?.language ?? draftLanguage,
      colorLabel: override?.colorLabel ?? draftColor,
      content: override?.content ?? draftContent,
      isPinned: override?.isPinned ?? draftPinned,
      isStarred: override?.isStarred ?? draftStarred,
    };

    if (!payload.content.trim()) return;
    setSaveState("saving");

    if (selectedId === null) {
      const res = await fetch("/api/notebook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (res.ok && data.note) {
        setNotes((prev) => [data.note, ...prev]);
        setSelectedId(data.note.id);
        setSaveState("saved");
      } else {
        setSaveState("idle");
      }
      return;
    }

    const res = await fetch("/api/notebook", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: selectedId, ...payload }),
    });
    const data = await res.json();
    if (res.ok && data.note) {
      setNotes((prev) => prev.map((n) => (n.id === data.note.id ? data.note : n)));
      setSaveState("saved");
    } else {
      setSaveState("idle");
    }
  }

  function scheduleAutoSave() {
    setSaveState("dirty");
    if (autoSaveTimer.current) clearTimeout(autoSaveTimer.current);
    if (selectedId !== null && draftContent.trim()) {
      autoSaveTimer.current = setTimeout(() => {
        persistCurrent();
      }, 900);
    }
  }

  useEffect(() => {
    return () => {
      if (autoSaveTimer.current) clearTimeout(autoSaveTimer.current);
    };
  }, []);

  async function deleteCurrent() {
    if (selectedId === null) {
      startBlankNote();
      return;
    }
    const idToDelete = selectedId;
    const res = await fetch(`/api/notebook?id=${idToDelete}`, { method: "DELETE" });
    if (res.ok) {
      const remaining = notes.filter((n) => n.id !== idToDelete);
      setNotes(remaining);
      if (remaining[0]) {
        loadIntoEditor(remaining[0]);
      } else {
        startBlankNote();
      }
    }
  }

  function insertSnippet(tokenBefore: string, tokenAfter = "", placeholder = "text") {
    const el = textareaRef.current;
    if (!el) {
      setDraftContent((prev) => `${prev}${tokenBefore}${placeholder}${tokenAfter}`);
      scheduleAutoSave();
      return;
    }
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const selected = draftContent.slice(start, end) || placeholder;
    const next =
      draftContent.slice(0, start) + tokenBefore + selected + tokenAfter + draftContent.slice(end);
    setDraftContent(next);
    scheduleAutoSave();
    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(start + tokenBefore.length, start + tokenBefore.length + selected.length);
    });
  }

  function exportMarkdown() {
    const blob = new Blob(
      [`# ${draftTitle || "Untitled Note"}\n\nTag: ${draftTag || "General"}\n\n${draftContent}`],
      { type: "text/markdown;charset=utf-8" }
    );
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${(draftTitle || "placera-note").toLowerCase().replace(/[^a-z0-9]+/g, "-")}.md`;
    a.click();
    URL.revokeObjectURL(url);
  }

  const wordCount = draftContent.trim() ? draftContent.trim().split(/\s+/).length : 0;
  const charCount = draftContent.length;

  return (
    <div className="flex flex-1 h-full w-full bg-white overflow-hidden">
      {/* Left Explorer Pane */}
      {sidebarOpen && (
        <aside className="w-72 xl:w-80 shrink-0 border-r border-slate-200 bg-slate-50/70 flex flex-col h-full">
          {/* Explorer Top Header */}
          <div className="p-3.5 border-b border-slate-200 bg-white space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-slate-900 text-white flex items-center justify-center">
                  <NotebookPen className="w-4 h-4 text-sky-400" />
                </div>
                <div>
                  <h1 className="text-sm font-black text-slate-900 leading-none">My Notebook</h1>
                  <p className="text-[11px] text-slate-500 mt-0.5">{notes.length} saved items</p>
                </div>
              </div>

              <div className="flex items-center gap-1 relative">
                <button
                  type="button"
                  onClick={() => setShowTemplates((s) => !s)}
                  title="Starter Templates"
                  className="p-2 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700"
                >
                  <Sparkles className="w-3.5 h-3.5 text-violet-600" />
                </button>
                <button
                  type="button"
                  onClick={() => startBlankNote()}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-primary-600 hover:bg-primary-700 text-white text-xs font-bold shadow-sm"
                >
                  <Plus className="w-3.5 h-3.5" />
                  New
                </button>

                {showTemplates && (
                  <div className="absolute right-0 top-10 z-30 w-60 bg-white rounded-xl border border-slate-200 shadow-xl p-1.5 space-y-0.5">
                    <p className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Quick Templates
                    </p>
                    {TEMPLATES.map((tpl) => (
                      <button
                        key={tpl.name}
                        type="button"
                        onClick={() => startBlankNote(tpl)}
                        className="w-full text-left px-2.5 py-2 rounded-lg hover:bg-slate-50 text-xs font-semibold text-slate-800 flex items-center gap-2"
                      >
                        <FilePlus2 className="w-3.5 h-3.5 text-primary-600 shrink-0" />
                        <span className="truncate">{tpl.name}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Search */}
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search notes, code, tags..."
                className="w-full pl-8 pr-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white text-xs focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>

            {/* Filter Chips */}
            <div className="flex flex-wrap gap-1">
              {(
                [
                  { id: "ALL", label: "All" },
                  { id: "NOTE", label: "Notes" },
                  { id: "SNIPPET", label: "Code" },
                  { id: "BOOKMARK", label: "Bookmarks" },
                  { id: "STARRED", label: "★ Starred" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-bold transition-colors ${
                    filter === tab.id
                      ? "bg-slate-900 text-white"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Note List */}
          <div className="flex-1 overflow-y-auto p-2 space-y-1.5">
            {visibleNotes.length === 0 ? (
              <div className="text-center py-10 px-4">
                <p className="text-xs font-semibold text-slate-500">No matching notes yet.</p>
                <button
                  type="button"
                  onClick={() => startBlankNote(TEMPLATES[0])}
                  className="mt-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-bold text-primary-600 hover:bg-slate-50"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  Create from DSA Template
                </button>
              </div>
            ) : (
              visibleNotes.map((item) => {
                const active = item.id === selectedId;
                const dotColor = COLOR_DOTS.find((c) => c.id === item.colorLabel)?.dot || "bg-sky-500";
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => loadIntoEditor(item)}
                    className={`w-full text-left p-3 rounded-xl border transition-all ${
                      active
                        ? "bg-white border-primary-400 shadow-sm ring-1 ring-primary-200"
                        : "bg-transparent border-transparent hover:bg-white hover:border-slate-200"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className={`w-2 h-2 rounded-full shrink-0 ${dotColor}`} />
                        <span className="text-xs font-bold text-slate-900 truncate">{item.title}</span>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        {item.isPinned && <Pin className="w-3 h-3 text-sky-600" />}
                        {item.isStarred && <Star className="w-3 h-3 text-amber-500 fill-amber-400" />}
                      </div>
                    </div>
                    <p className="text-[11px] text-slate-500 line-clamp-2 mt-1 leading-snug">
                      {item.content.replace(/[#*`>]/g, "").trim()}
                    </p>
                    <div className="mt-2 flex items-center justify-between text-[10px] font-semibold text-slate-400">
                      <span>
                        {item.topicTag || item.category}
                        {item.category === "SNIPPET" ? ` • ${item.language}` : ""}
                      </span>
                      <span>{new Date(item.updatedAt).toLocaleDateString()}</span>
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </aside>
      )}

      {/* Main Workspace Area (Full-Height, Full-Width) */}
      <section className="flex-1 flex flex-col h-full min-w-0 bg-white">
        {/* Top Editor Control Bar */}
        <div className="px-4 py-2.5 border-b border-slate-200 bg-slate-50/60 flex flex-wrap items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2 flex-wrap">
            <button
              type="button"
              onClick={() => setSidebarOpen((s) => !s)}
              title={sidebarOpen ? "Zen Full-Screen Mode" : "Show Notes List"}
              className="p-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 text-slate-700"
            >
              {sidebarOpen ? (
                <PanelLeftClose className="w-4 h-4" />
              ) : (
                <PanelLeftOpen className="w-4 h-4" />
              )}
            </button>

            <select
              value={draftCategory}
              onChange={(e) => {
                setDraftCategory(e.target.value as any);
                scheduleAutoSave();
              }}
              className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-800"
            >
              <option value="NOTE">Study Note</option>
              <option value="SNIPPET">Code Snippet</option>
              <option value="BOOKMARK">Bookmark</option>
            </select>

            {draftCategory === "SNIPPET" && (
              <select
                value={draftLanguage}
                onChange={(e) => {
                  setDraftLanguage(e.target.value);
                  scheduleAutoSave();
                }}
                className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700"
              >
                <option value="javascript">JavaScript / TS</option>
                <option value="python">Python</option>
                <option value="java">Java</option>
                <option value="cpp">C++</option>
                <option value="sql">SQL</option>
              </select>
            )}

            <input
              type="text"
              value={draftTag}
              onChange={(e) => {
                setDraftTag(e.target.value);
                scheduleAutoSave();
              }}
              placeholder="Tag (DSA, React, SQL...)"
              className="w-36 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium"
            />

            <div className="hidden sm:flex items-center gap-1 px-2 py-1 rounded-lg border border-slate-200 bg-white">
              {COLOR_DOTS.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => {
                    setDraftColor(c.id);
                    scheduleAutoSave();
                  }}
                  className={`w-3.5 h-3.5 rounded-full ${c.dot} ${
                    draftColor === c.id ? "ring-2 ring-offset-1 ring-slate-900" : "opacity-60 hover:opacity-100"
                  }`}
                  title={`Label: ${c.id}`}
                />
              ))}
            </div>
          </div>

          <div className="flex items-center gap-1.5 flex-wrap">
            {/* View Mode Toggle */}
            <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5">
              {[
                { id: "edit", label: "Edit", icon: PenLine },
                { id: "split", label: "Split", icon: Columns2 },
                { id: "preview", label: "Preview", icon: Eye },
              ].map((m) => {
                const Icon = m.icon;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setViewMode(m.id as any)}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-bold ${
                      viewMode === m.id
                        ? "bg-slate-900 text-white"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">{m.label}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => {
                const next = !draftPinned;
                setDraftPinned(next);
                if (selectedId) persistCurrent({ isPinned: next });
              }}
              title="Pin to top"
              className={`p-2 rounded-lg border ${
                draftPinned
                  ? "bg-sky-50 border-sky-300 text-sky-700"
                  : "bg-white border-slate-200 text-slate-500 hover:text-slate-800"
              }`}
            >
              <Pin className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={() => {
                const next = !draftStarred;
                setDraftStarred(next);
                if (selectedId) persistCurrent({ isStarred: next });
              }}
              title="Star favorite"
              className={`p-2 rounded-lg border ${
                draftStarred
                  ? "bg-amber-50 border-amber-300 text-amber-600"
                  : "bg-white border-slate-200 text-slate-500 hover:text-slate-800"
              }`}
            >
              <Star className={`w-3.5 h-3.5 ${draftStarred ? "fill-amber-400" : ""}`} />
            </button>

            <button
              type="button"
              onClick={() => {
                navigator.clipboard.writeText(draftContent);
                setCopied(true);
                setTimeout(() => setCopied(false), 1400);
              }}
              title="Copy Markdown / Code"
              className="p-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 text-slate-600"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            </button>

            <button
              type="button"
              onClick={exportMarkdown}
              title="Download as .md file"
              className="p-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 text-slate-600"
            >
              <Download className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={() => persistCurrent()}
              disabled={!draftContent.trim() || saveState === "saving"}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary-600 hover:bg-primary-700 text-white text-xs font-bold disabled:opacity-50"
            >
              {saveState === "saving" ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : saveState === "saved" ? (
                <Check className="w-3.5 h-3.5" />
              ) : null}
              {saveState === "saving"
                ? "Saving..."
                : saveState === "saved"
                ? "Saved"
                : selectedId === null
                ? "Save Note"
                : "Save"}
            </button>

            {selectedId !== null && (
              <button
                type="button"
                onClick={deleteCurrent}
                title="Delete note"
                className="p-2 rounded-lg border border-slate-200 bg-white hover:bg-red-50 hover:border-red-200 text-slate-400 hover:text-red-600"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Title + Formatting Ribbon */}
        <div className="px-6 pt-5 pb-3 border-b border-slate-100 space-y-3 shrink-0">
          <input
            type="text"
            value={draftTitle}
            onChange={(e) => {
              setDraftTitle(e.target.value);
              scheduleAutoSave();
            }}
            placeholder="Untitled Study Note or Code Snippet..."
            className="w-full text-2xl md:text-3xl font-black text-slate-900 placeholder:text-slate-300 focus:outline-none bg-transparent"
          />

          {viewMode !== "preview" && (
            <div className="flex flex-wrap items-center gap-1 text-slate-600">
              {[
                { label: "H1", icon: Heading1, action: () => insertSnippet("# ", "", "Heading") },
                { label: "H2", icon: Heading2, action: () => insertSnippet("## ", "", "Subheading") },
                { label: "Bold", icon: Bold, action: () => insertSnippet("**", "**", "key point") },
                { label: "Bullet", icon: List, action: () => insertSnippet("\n- ", "", "Bullet item") },
                { label: "Task", icon: CheckSquare, action: () => insertSnippet("\n- [ ] ", "", "Revision task") },
                { label: "Tip", icon: Lightbulb, action: () => insertSnippet("\n> ", "", "Important interview tip") },
                { label: "Code", icon: Code2, action: () => insertSnippet("\n```javascript\n", "\n```\n", "// code") },
              ].map((tool) => {
                const Icon = tool.icon;
                return (
                  <button
                    key={tool.label}
                    type="button"
                    onClick={tool.action}
                    className="inline-flex items-center gap-1 px-2 py-1 rounded-md hover:bg-slate-100 text-xs font-semibold text-slate-600 hover:text-slate-900"
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{tool.label}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Full-Height Split / Edit / Preview Canvas */}
        <div className="flex-1 min-h-0 flex overflow-hidden">
          {viewMode !== "preview" && (
            <div className={`${viewMode === "split" ? "w-1/2 border-r border-slate-200" : "w-full"} flex flex-col min-h-0`}>
              <textarea
                ref={textareaRef}
                value={draftContent}
                onChange={(e) => {
                  setDraftContent(e.target.value);
                  scheduleAutoSave();
                }}
                placeholder={
                  draftCategory === "SNIPPET"
                    ? "Write or paste clean reusable code here..."
                    : "Write structured study notes, Markdown headings, formulas, interview STAR points, or code blocks..."
                }
                className={`flex-1 w-full p-6 resize-none focus:outline-none text-slate-800 leading-relaxed overflow-y-auto ${
                  draftCategory === "SNIPPET" ? "font-mono text-xs sm:text-sm bg-slate-50/40" : "text-sm sm:text-base"
                }`}
              />
            </div>
          )}

          {viewMode !== "edit" && (
            <div className={`${viewMode === "split" ? "w-1/2 bg-slate-50/30" : "w-full"} flex-1 overflow-y-auto p-6`}>
              <NotebookMarkdownPreview
                content={draftContent}
                category={draftCategory}
                language={draftLanguage}
              />
            </div>
          )}
        </div>

        {/* Bottom Status Bar */}
        <div className="px-6 py-2 border-t border-slate-100 bg-slate-50/80 flex items-center justify-between text-[11px] font-medium text-slate-500 shrink-0">
          <div className="flex items-center gap-4">
            <span>{wordCount} words</span>
            <span>{charCount} characters</span>
            <span>~{Math.max(1, Math.ceil(wordCount / 200))} min read</span>
          </div>
          <span className="inline-flex items-center gap-1.5">
            {draftCategory === "BOOKMARK" ? <Bookmark className="w-3 h-3 text-primary-600" /> : null}
            {saveState === "dirty"
              ? "Unsaved edits"
              : saveState === "saving"
              ? "Auto-saving..."
              : "Synced to PLACERA Cloud"}
          </span>
        </div>
      </section>
    </div>
  );
}
