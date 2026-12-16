"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  FolderGit2,
  Loader2,
  MapPin,
  Megaphone,
  Mic,
  Pin,
  Sparkles,
  Trophy,
  Users,
} from "lucide-react";

export interface ShowcaseEntry {
  id: number;
  studentName: string;
  teamOrProjectName: string;
  submissionUrl: string;
  status: string;
  prizeAwarded: string;
}

export interface PublicEventItem {
  id: number;
  title: string;
  slug: string;
  type: string;
  summary: string;
  details: string;
  prizePool: string;
  eventDate: string;
  deadline: string;
  locationOrMode: string;
  actionUrl: string;
  tags: string;
  isPinned: boolean;
  participantCount: number;
  showcaseEntries?: ShowcaseEntry[];
  myRegistration: {
    status: string;
    teamOrProjectName: string;
    submissionUrl: string;
    notes: string;
    prizeAwarded: string;
  } | null;
}

const FILTERS = [
  { id: "ALL", label: "All Updates" },
  { id: "HACKATHON", label: "Hackathons" },
  { id: "EVENT", label: "Events" },
  { id: "PROJECT", label: "Student Projects" },
  { id: "PROGRAM", label: "Programs" },
  { id: "PODCAST", label: "Podcasts" },
  { id: "MESSAGE", label: "Messages" },
];

const BADGE_STYLE: Record<string, string> = {
  HACKATHON: "bg-purple-100 text-purple-800 border-purple-200",
  EVENT: "bg-sky-100 text-sky-800 border-sky-200",
  PROJECT: "bg-emerald-100 text-emerald-800 border-emerald-200",
  PROGRAM: "bg-indigo-100 text-indigo-800 border-indigo-200",
  PODCAST: "bg-rose-100 text-rose-800 border-rose-200",
  MESSAGE: "bg-amber-100 text-amber-800 border-amber-200",
};

export default function EventsHubClient({
  events,
  isLoggedIn,
}: {
  events: PublicEventItem[];
  isLoggedIn: boolean;
}) {
  const router = useRouter();
  const [filter, setFilter] = useState("ALL");
  const [activeId, setActiveId] = useState<number | null>(null);
  const [galleryOpenId, setGalleryOpenId] = useState<number | null>(null);
  const [teamName, setTeamName] = useState("");
  const [submissionUrl, setSubmissionUrl] = useState("");
  const [notes, setNotes] = useState("");
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  const visible =
    filter === "ALL" ? events : events.filter((e) => e.type === filter);

  function openRegister(ev: PublicEventItem) {
    setActiveId(ev.id);
    setTeamName(ev.myRegistration?.teamOrProjectName || "");
    setSubmissionUrl(ev.myRegistration?.submissionUrl || "");
    setNotes(ev.myRegistration?.notes || "");
    setMsg(null);
  }

  async function submitRegistration(e: React.FormEvent, eventId: number) {
    e.preventDefault();
    setSaving(true);
    setMsg(null);
    const res = await fetch("/api/events/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        eventId,
        teamOrProjectName: teamName,
        submissionUrl,
        notes,
      }),
    });
    const data = await res.json();
    setSaving(false);
    if (!res.ok) {
      setMsg(data.error || "Unable to submit.");
      return;
    }
    setActiveId(null);
    router.refresh();
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setFilter(f.id)}
            className={`px-4 py-2 rounded-full text-xs font-bold border transition-all ${
              filter === f.id
                ? "bg-slate-900 text-white border-slate-900 shadow-sm"
                : "bg-white text-slate-700 border-slate-200 hover:border-slate-300"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center text-sm text-slate-500">
          No items posted under this category yet. Check back soon!
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {visible.map((ev) => (
            <article
              key={ev.id}
              className={`bg-white rounded-2xl border p-6 shadow-sm flex flex-col justify-between gap-5 ${
                ev.isPinned ? "border-amber-300 ring-1 ring-amber-200" : "border-slate-200"
              }`}
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${
                        BADGE_STYLE[ev.type] || "bg-slate-100 text-slate-700 border-slate-200"
                      }`}
                    >
                      {ev.type}
                    </span>
                    {ev.isPinned && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[11px] font-bold">
                        <Pin className="w-3 h-3" /> Highlighted
                      </span>
                    )}
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500">
                    <Users className="w-3.5 h-3.5 text-primary-600" />
                    {ev.participantCount} Joined
                  </span>
                </div>

                <h2 className="text-xl font-extrabold text-slate-900 leading-snug">
                  {ev.title}
                </h2>
                <p className="text-sm text-slate-600">{ev.summary}</p>

                {ev.prizePool && (
                  <div className="p-3 rounded-xl bg-gradient-to-r from-amber-50 to-purple-50 border border-amber-200 flex items-center gap-2.5">
                    <Trophy className="w-5 h-5 text-amber-600 shrink-0" />
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-amber-800">
                        Prize Pool &amp; Rewards
                      </p>
                      <p className="text-xs font-extrabold text-slate-900">{ev.prizePool}</p>
                    </div>
                  </div>
                )}

                {ev.details && ev.details !== ev.summary && (
                  <pre className="text-xs text-slate-700 bg-slate-50 rounded-xl p-3.5 border border-slate-100 whitespace-pre-wrap font-sans leading-relaxed">
                    {ev.details}
                  </pre>
                )}

                <div className="flex flex-wrap gap-3 text-xs text-slate-500 pt-1">
                  {ev.eventDate && (
                    <span className="inline-flex items-center gap-1 font-medium text-slate-700">
                      <Calendar className="w-3.5 h-3.5 text-primary-600" /> {ev.eventDate}
                    </span>
                  )}
                  {ev.deadline && (
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" /> {ev.deadline}
                    </span>
                  )}
                  {ev.locationOrMode && (
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" /> {ev.locationOrMode}
                    </span>
                  )}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 space-y-3">
                {ev.myRegistration && (
                  <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-bold">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      Status: {ev.myRegistration.status}
                    </span>
                    {ev.myRegistration.prizeAwarded && (
                      <span className="inline-flex items-center gap-1 font-extrabold text-amber-800 bg-amber-100 px-2.5 py-0.5 rounded-full">
                        <Trophy className="w-3.5 h-3.5" />
                        {ev.myRegistration.prizeAwarded}
                      </span>
                    )}
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-2.5">
                  {ev.actionUrl && (
                    <a
                      href={ev.actionUrl}
                      target={ev.actionUrl.startsWith("http") ? "_blank" : undefined}
                      rel={ev.actionUrl.startsWith("http") ? "noreferrer" : undefined}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-800 text-xs font-bold"
                    >
                      {ev.type === "PODCAST" ? (
                        <Mic className="w-3.5 h-3.5 text-rose-600" />
                      ) : (
                        <ExternalLink className="w-3.5 h-3.5 text-primary-600" />
                      )}
                      {ev.type === "PODCAST" ? "Listen / Watch Episode" : "Open Link"}
                    </a>
                  )}

                  {ev.type !== "MESSAGE" &&
                    (isLoggedIn ? (
                      <button
                        type="button"
                        onClick={() =>
                          activeId === ev.id ? setActiveId(null) : openRegister(ev)
                        }
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-xs font-bold shadow-sm"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        {ev.myRegistration
                          ? "Update Registration / Project Link"
                          : "Participate / Submit Entry"}
                      </button>
                    ) : (
                      <Link
                        href="/login"
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-xs font-bold shadow-sm"
                      >
                        <Megaphone className="w-3.5 h-3.5" />
                        Sign In to Participate
                      </Link>
                    ))}

                  {ev.showcaseEntries && ev.showcaseEntries.length > 0 && (
                    <button
                      type="button"
                      onClick={() =>
                        setGalleryOpenId(galleryOpenId === ev.id ? null : ev.id)
                      }
                      className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50"
                    >
                      <FolderGit2 className="w-3.5 h-3.5 text-emerald-600" />
                      Project Gallery ({ev.showcaseEntries.length})
                    </button>
                  )}
                </div>

                {galleryOpenId === ev.id && ev.showcaseEntries && (
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-600">
                      Submitted Project Showcase
                    </p>
                    {ev.showcaseEntries.map((entry) => (
                      <div
                        key={entry.id}
                        className="bg-white rounded-lg border border-slate-200 p-3 flex items-center justify-between gap-2 text-xs"
                      >
                        <div className="min-w-0">
                          <p className="font-bold text-slate-900 truncate">
                            {entry.teamOrProjectName}
                          </p>
                          <p className="text-[11px] text-slate-500">
                            By {entry.studentName} • {entry.status}
                            {entry.prizeAwarded ? ` (${entry.prizeAwarded})` : ""}
                          </p>
                        </div>
                        <a
                          href={entry.submissionUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-bold text-primary-600 hover:underline shrink-0"
                        >
                          View Demo <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    ))}
                  </div>
                )}

                {activeId === ev.id && (
                  <form
                    onSubmit={(e) => submitRegistration(e, ev.id)}
                    className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3"
                  >
                    <input
                      type="text"
                      value={teamName}
                      onChange={(e) => setTeamName(e.target.value)}
                      placeholder="Team Name or Project Title (optional)"
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs bg-white"
                    />
                    <input
                      type="url"
                      value={submissionUrl}
                      onChange={(e) => setSubmissionUrl(e.target.value)}
                      placeholder="GitHub Repo / Demo Link (fill now or update after building)"
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs bg-white"
                    />
                    <textarea
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Short note about your approach or team..."
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs bg-white"
                    />
                    {msg && <p className="text-xs text-red-600">{msg}</p>}
                    <div className="flex items-center gap-2">
                      <button
                        type="submit"
                        disabled={saving}
                        className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center gap-1.5"
                      >
                        {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : null}
                        Confirm Entry
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveId(null)}
                        className="px-3 py-2 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
