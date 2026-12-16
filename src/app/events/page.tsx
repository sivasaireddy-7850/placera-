import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import EventsHubClient, { PublicEventItem } from "@/components/EventsHubClient";
import { db } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { Award, Megaphone, Trophy } from "lucide-react";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Events, Hackathons, Podcasts & Challenges - PLACERA",
};

export default async function EventsHubPage() {
  const session = await getSession();

  const [rawEvents, winners] = await Promise.all([
    db.campusEvent.findMany({
      where: { isPublished: true },
      include: {
        _count: { select: { registrations: true } },
        registrations: {
          where: {
            OR: [
              ...(session ? [{ userId: session.userId }] : []),
              { submissionUrl: { not: "" } },
            ],
          },
          include: {
            user: { select: { id: true, name: true } },
          },
          orderBy: { updatedAt: "desc" },
          take: 15,
        },
      },
      orderBy: [{ isPinned: "desc" }, { createdAt: "desc" }],
    }),
    db.eventRegistration.findMany({
      where: { status: { in: ["WINNER", "SHORTLISTED"] } },
      include: {
        user: { select: { name: true } },
        event: { select: { title: true, type: true } },
      },
      orderBy: { updatedAt: "desc" },
      take: 6,
    }),
  ]);

  const events: PublicEventItem[] = rawEvents.map((ev) => {
    const regs = ev.registrations || [];
    const myReg = session ? regs.find((r) => r.userId === session.userId) : null;
    const showcaseEntries = regs
      .filter((r) => r.submissionUrl)
      .map((r) => ({
        id: r.id,
        studentName: r.user.name,
        teamOrProjectName: r.teamOrProjectName || "Student Submission",
        submissionUrl: r.submissionUrl,
        status: r.status,
        prizeAwarded: r.prizeAwarded,
      }));

    return {
      id: ev.id,
      title: ev.title,
      slug: ev.slug,
      type: ev.type,
      summary: ev.summary,
      details: ev.details,
      prizePool: ev.prizePool,
      eventDate: ev.eventDate,
      deadline: ev.deadline,
      locationOrMode: ev.locationOrMode,
      actionUrl: ev.actionUrl,
      tags: ev.tags,
      isPinned: ev.isPinned,
      participantCount: ev._count.registrations,
      showcaseEntries,
      myRegistration: myReg
        ? {
            status: myReg.status,
            teamOrProjectName: myReg.teamOrProjectName,
            submissionUrl: myReg.submissionUrl,
            notes: myReg.notes,
            prizeAwarded: myReg.prizeAwarded,
          }
        : null,
    };
  });

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-primary-950 text-white rounded-3xl p-8 md:p-10 shadow-sm border border-slate-800 relative overflow-hidden">
          <div className="relative z-10 max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-amber-300 text-xs font-bold border border-white/10">
              <Trophy className="w-3.5 h-3.5" />
              Devpost &amp; Unstop Style Hackathons, Project Showcase, Podcasts &amp; Prizes
            </div>
            <h1 className="text-3xl md:text-4xl font-black tracking-tight flex items-center gap-3">
              <Megaphone className="w-8 h-8 text-sky-400 shrink-0" />
              PLACERA Events &amp; Community Hub
            </h1>
            <p className="text-slate-300 text-sm md:text-base">
              Join live campus hackathons, ship portfolio projects to the showcase gallery, listen to MNC hiring podcasts, follow cohorts, and win cash &amp; interview prize pools.
            </p>
          </div>
        </div>

        {winners.length > 0 && (
          <div className="bg-gradient-to-r from-amber-50 via-yellow-50 to-white rounded-2xl border border-amber-200 p-5 shadow-sm space-y-3">
            <h2 className="text-sm font-extrabold text-amber-900 flex items-center gap-2 uppercase tracking-wider">
              <Award className="w-4 h-4 text-amber-600" />
              Hall of Fame — Winners &amp; Shortlisted Builders
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {winners.map((w) => (
                <div
                  key={w.id}
                  className="bg-white rounded-xl border border-amber-200/80 p-3.5 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-extrabold text-slate-900 truncate">
                      {w.teamOrProjectName || w.user.name}
                    </p>
                    <p className="text-[11px] text-slate-500 truncate">
                      {w.user.name} • {w.event.title}
                    </p>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 text-[11px] font-bold shrink-0">
                    {w.prizeAwarded || w.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        <EventsHubClient events={events} isLoggedIn={Boolean(session)} />
      </main>

      <Footer />
    </div>
  );
}
