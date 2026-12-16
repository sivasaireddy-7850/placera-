import Link from "next/link";
import { db } from "@/lib/db";
import {
  createCampusEventAction,
  deleteCampusEventAction,
  togglePinEventAction,
  togglePublishEventAction,
} from "@/app/actions/admin-events";
import {
  Calendar,
  Edit2,
  Eye,
  EyeOff,
  Megaphone,
  Mic,
  Pin,
  PlusCircle,
  Trash2,
  Trophy,
  Users,
} from "lucide-react";

export const metadata = {
  title: "Events, Hackathons & Announcements - Admin - PLACERA",
};

const TYPE_BADGES: Record<string, string> = {
  HACKATHON: "bg-purple-100 text-purple-800 border-purple-200",
  EVENT: "bg-sky-100 text-sky-800 border-sky-200",
  PROJECT: "bg-emerald-100 text-emerald-800 border-emerald-200",
  PROGRAM: "bg-indigo-100 text-indigo-800 border-indigo-200",
  PODCAST: "bg-rose-100 text-rose-800 border-rose-200",
  MESSAGE: "bg-amber-100 text-amber-800 border-amber-200",
};

export default async function AdminEventsPage() {
  const events = await db.campusEvent.findMany({
    include: {
      _count: { select: { registrations: true } },
    },
    orderBy: [{ isPinned: "desc" }, { createdAt: "desc" }],
  });

  const totalRegs = events.reduce((sum, e) => sum + e._count.registrations, 0);

  return (
    <div className="space-y-8 max-w-6xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2.5">
            <Megaphone className="h-6 w-6 text-primary-600" />
            Events, Hackathons, Podcasts &amp; Prizes Hub
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Publish daily messages, host hackathons with prize pools, launch student project sprints, run programs, or share tech podcasts.
          </p>
        </div>
        <Link
          href="/events"
          target="_blank"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-900 text-white text-xs font-bold hover:bg-slate-800"
        >
          <Eye className="w-4 h-4" />
          Preview Student Events Page
        </Link>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
          <p className="text-xs font-semibold text-slate-500">Total Published / Draft</p>
          <p className="text-2xl font-bold text-slate-900 mt-1">
            {events.filter((e) => e.isPublished).length} / {events.length}
          </p>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
          <p className="text-xs font-semibold text-slate-500">Hackathons &amp; Challenges</p>
          <p className="text-2xl font-bold text-purple-700 mt-1">
            {events.filter((e) => e.type === "HACKATHON" || e.type === "PROJECT").length}
          </p>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
          <p className="text-xs font-semibold text-slate-500">Podcasts &amp; Programs</p>
          <p className="text-2xl font-bold text-rose-600 mt-1">
            {events.filter((e) => e.type === "PODCAST" || e.type === "PROGRAM").length}
          </p>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
          <p className="text-xs font-semibold text-slate-500">Student Registrations</p>
          <p className="text-2xl font-bold text-emerald-600 mt-1">{totalRegs}</p>
        </div>
      </div>

      {/* Create New Announcement / Event / Hackathon Form */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
        <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2 mb-4">
          <PlusCircle className="w-5 h-5 text-primary-600" />
          Publish New Announcement, Event, Hackathon, Podcast, or Prize Challenge
        </h2>

        <form action={createCampusEventAction} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Category Type *
              </label>
              <select
                name="type"
                defaultValue="HACKATHON"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white"
              >
                <option value="HACKATHON">Hackathon (With Prize Pool)</option>
                <option value="EVENT">Live Event / Workshop</option>
                <option value="PROJECT">Student Build Project / Challenge</option>
                <option value="PROGRAM">Training Program / Cohort</option>
                <option value="PODCAST">Podcast Episode / Tech Talk</option>
                <option value="MESSAGE">Daily Admin Message / Notice</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Title *
              </label>
              <input
                type="text"
                name="title"
                required
                placeholder="e.g. Weekend AI Hackathon 2026 or Daily Placement Tip"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Prize Pool / Rewards (Optional)
              </label>
              <input
                type="text"
                name="prizePool"
                placeholder="e.g. ₹25,000 + Internship Interviews"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Event / Broadcast Schedule
              </label>
              <input
                type="text"
                name="eventDate"
                placeholder="e.g. Today 6:00 PM IST / Dec 20-21"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Submission / Registration Deadline
              </label>
              <input
                type="text"
                name="deadline"
                placeholder="e.g. Sunday 11:59 PM IST"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Location / Format
              </label>
              <input
                type="text"
                name="locationOrMode"
                defaultValue="Online • PLACERA Live"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                External Link (Podcast / YouTube / Meet / GitHub)
              </label>
              <input
                type="text"
                name="actionUrl"
                placeholder="https://... or /aptitude (optional)"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Tags (comma separated)
              </label>
              <input
                type="text"
                name="tags"
                placeholder="AI, Full Stack, Prize Pool"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>

            <div className="md:col-span-3">
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Short Summary (shown on announcement cards &amp; dashboard) *
              </label>
              <input
                type="text"
                name="summary"
                required
                placeholder="Clear 1-2 line overview for students..."
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>

            <div className="md:col-span-3">
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Full Rules, Problem Brief, Episode Notes, or Program Details
              </label>
              <textarea
                name="details"
                rows={4}
                placeholder="Write tracks, judging rules, deliverables, or full announcement details..."
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <div className="flex items-center gap-6">
              <label className="inline-flex items-center gap-2 text-sm font-medium text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  name="isPublished"
                  defaultChecked
                  className="rounded border-slate-300 text-primary-600"
                />
                Publish immediately to Students
              </label>
              <label className="inline-flex items-center gap-2 text-sm font-medium text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  name="isPinned"
                  className="rounded border-slate-300 text-amber-600"
                />
                Pin to Student Dashboard Banner
              </label>
            </div>

            <button
              type="submit"
              className="px-5 py-2.5 rounded-lg bg-primary-600 hover:bg-primary-700 text-white text-sm font-bold shadow-sm transition-colors"
            >
              Publish Post / Event
            </button>
          </div>
        </form>
      </div>

      {/* Existing Events / Posts List */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <h2 className="text-base font-bold text-slate-900">
            All Published &amp; Draft Items ({events.length})
          </h2>
        </div>

        <div className="divide-y divide-slate-100">
          {events.length === 0 ? (
            <div className="p-8 text-center text-sm text-slate-500">
              No events, podcasts, or announcements created yet.
            </div>
          ) : (
            events.map((ev) => (
              <div
                key={ev.id}
                className="p-5 hover:bg-slate-50/70 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
              >
                <div className="space-y-1.5 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${
                        TYPE_BADGES[ev.type] || "bg-slate-100 text-slate-700 border-slate-200"
                      }`}
                    >
                      {ev.type}
                    </span>
                    {ev.isPinned && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200 text-[11px] font-bold">
                        <Pin className="w-3 h-3" /> Pinned
                      </span>
                    )}
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold ${
                        ev.isPublished
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      {ev.isPublished ? "Published" : "Draft"}
                    </span>
                    {ev.prizePool && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-purple-50 text-purple-700 text-[11px] font-bold">
                        <Trophy className="w-3 h-3" /> {ev.prizePool}
                      </span>
                    )}
                  </div>

                  <h3 className="font-bold text-slate-900 text-base">{ev.title}</h3>
                  <p className="text-xs text-slate-600 line-clamp-2">{ev.summary}</p>

                  <div className="flex flex-wrap items-center gap-4 text-[11px] text-slate-500 pt-1">
                    {ev.eventDate && (
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" /> {ev.eventDate}
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1 font-semibold text-slate-700">
                      <Users className="w-3.5 h-3.5 text-primary-600" />
                      {ev._count.registrations} Registered / Submitted
                    </span>
                    {ev.type === "PODCAST" && (
                      <span className="inline-flex items-center gap-1 text-rose-600 font-semibold">
                        <Mic className="w-3.5 h-3.5" /> Podcast
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <form
                    action={async () => {
                      "use server";
                      await togglePinEventAction(ev.id);
                    }}
                  >
                    <button
                      type="submit"
                      title={ev.isPinned ? "Unpin from dashboard" : "Pin to dashboard"}
                      className={`p-2 rounded-lg border text-xs font-semibold ${
                        ev.isPinned
                          ? "bg-amber-50 border-amber-200 text-amber-700"
                          : "border-slate-200 text-slate-500 hover:bg-slate-100"
                      }`}
                    >
                      <Pin className="w-4 h-4" />
                    </button>
                  </form>

                  <form
                    action={async () => {
                      "use server";
                      await togglePublishEventAction(ev.id);
                    }}
                  >
                    <button
                      type="submit"
                      title={ev.isPublished ? "Unpublish" : "Publish"}
                      className={`p-2 rounded-lg border text-xs font-semibold ${
                        ev.isPublished
                          ? "border-slate-200 text-emerald-700 hover:bg-emerald-50"
                          : "border-slate-200 text-slate-500 hover:bg-slate-100"
                      }`}
                    >
                      {ev.isPublished ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                    </button>
                  </form>

                  <Link
                    href={`/admin/events/${ev.id}`}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                    Edit / Participants
                  </Link>

                  <form
                    action={async () => {
                      "use server";
                      await deleteCampusEventAction(ev.id);
                    }}
                  >
                    <button
                      type="submit"
                      title="Delete item"
                      className="p-2 rounded-lg border border-red-200 text-red-600 hover:bg-red-50"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </form>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
