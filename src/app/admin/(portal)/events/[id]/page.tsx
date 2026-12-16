import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import {
  updateCampusEventAction,
  updateEventRegistrationAction,
} from "@/app/actions/admin-events";
import { ArrowLeft, ExternalLink, Trophy, Users } from "lucide-react";

export default async function AdminEditEventPage({
  params,
}: {
  params: { id: string };
}) {
  const eventId = Number(params.id);
  const event = await db.campusEvent.findUnique({
    where: { id: eventId },
    include: {
      registrations: {
        include: {
          user: { select: { name: true, email: true } },
        },
        orderBy: { createdAt: "desc" },
      },
    },
  });

  if (!event) notFound();

  return (
    <div className="space-y-8 max-w-5xl">
      <div className="flex items-center justify-between">
        <div>
          <Link
            href="/admin/events"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-primary-600 hover:underline mb-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Events &amp; Announcements
          </Link>
          <h1 className="text-2xl font-bold text-slate-900">Edit: {event.title}</h1>
        </div>
      </div>

      {/* Edit Form */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
        <form action={updateCampusEventAction.bind(null, event.id)} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Type</label>
              <select
                name="type"
                defaultValue={event.type}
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
              <label className="block text-xs font-bold text-slate-700 mb-1">Title</label>
              <input
                type="text"
                name="title"
                required
                defaultValue={event.title}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Prize Pool / Rewards</label>
              <input
                type="text"
                name="prizePool"
                defaultValue={event.prizePool}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Schedule / Date</label>
              <input
                type="text"
                name="eventDate"
                defaultValue={event.eventDate}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Deadline</label>
              <input
                type="text"
                name="deadline"
                defaultValue={event.deadline}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Location / Mode</label>
              <input
                type="text"
                name="locationOrMode"
                defaultValue={event.locationOrMode}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">External Link (Podcast/Meet/Repo)</label>
              <input
                type="text"
                name="actionUrl"
                defaultValue={event.actionUrl}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Tags</label>
              <input
                type="text"
                name="tags"
                defaultValue={event.tags}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>

            <div className="md:col-span-3">
              <label className="block text-xs font-bold text-slate-700 mb-1">Summary</label>
              <input
                type="text"
                name="summary"
                required
                defaultValue={event.summary}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>

            <div className="md:col-span-3">
              <label className="block text-xs font-bold text-slate-700 mb-1">Full Details</label>
              <textarea
                name="details"
                rows={5}
                defaultValue={event.details}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <div className="flex items-center gap-6">
              <label className="inline-flex items-center gap-2 text-sm font-medium text-slate-700">
                <input
                  type="checkbox"
                  name="isPublished"
                  defaultChecked={event.isPublished}
                  className="rounded border-slate-300 text-primary-600"
                />
                Published
              </label>
              <label className="inline-flex items-center gap-2 text-sm font-medium text-slate-700">
                <input
                  type="checkbox"
                  name="isPinned"
                  defaultChecked={event.isPinned}
                  className="rounded border-slate-300 text-amber-600"
                />
                Pinned on Student Dashboard
              </label>
            </div>

            <button
              type="submit"
              className="px-5 py-2.5 rounded-lg bg-primary-600 hover:bg-primary-700 text-white text-sm font-bold"
            >
              Save Event Changes
            </button>
          </div>
        </form>
      </div>

      {/* Student Registrations & Prize Awards */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Users className="w-5 h-5 text-primary-600" />
            Student Registrations, Submissions &amp; Prize Awards ({event.registrations.length})
          </h2>
        </div>

        {event.registrations.length === 0 ? (
          <div className="p-8 text-center text-sm text-slate-500">
            No students have registered or submitted yet.
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {event.registrations.map((reg) => (
              <div key={reg.id} className="p-5 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <p className="font-bold text-slate-900 text-sm">
                      {reg.user.name}{" "}
                      <span className="font-normal text-slate-500">({reg.user.email})</span>
                    </p>
                    {reg.teamOrProjectName && (
                      <p className="text-xs font-semibold text-primary-700 mt-0.5">
                        Project / Team: {reg.teamOrProjectName}
                      </p>
                    )}
                    {reg.notes && (
                      <p className="text-xs text-slate-600 mt-1">{reg.notes}</p>
                    )}
                  </div>
                  {reg.submissionUrl && (
                    <a
                      href={reg.submissionUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-primary-600 hover:underline shrink-0"
                    >
                      Open Submission Link <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>

                <form
                  action={updateEventRegistrationAction.bind(null, reg.id, event.id)}
                  className="flex flex-wrap items-center gap-3 bg-slate-50 p-3 rounded-lg border border-slate-200"
                >
                  <select
                    name="status"
                    defaultValue={reg.status}
                    className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold bg-white"
                  >
                    <option value="REGISTERED">REGISTERED</option>
                    <option value="SUBMITTED">SUBMITTED</option>
                    <option value="SHORTLISTED">SHORTLISTED</option>
                    <option value="WINNER">WINNER</option>
                  </select>
                  <div className="flex-1 min-w-[200px] flex items-center gap-2">
                    <Trophy className="w-4 h-4 text-amber-500 shrink-0" />
                    <input
                      type="text"
                      name="prizeAwarded"
                      defaultValue={reg.prizeAwarded}
                      placeholder="Prize awarded (e.g. 1st Prize - ₹25,000)"
                      className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-xs bg-white"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-3.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold"
                  >
                    Save Decision
                  </button>
                </form>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
