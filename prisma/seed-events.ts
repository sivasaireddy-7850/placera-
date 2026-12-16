import { PrismaClient } from "@prisma/client";

const SAMPLE_EVENTS = [
  {
    slug: "placera-weekend-ai-fullstack-hackathon",
    type: "HACKATHON",
    title: "PLACERA Weekend AI & Full-Stack Buildathon",
    summary:
      "Build a placement-ready SaaS or AI Copilot tool in 48 hours and showcase your live GitHub repo for cash prizes and interview referrals.",
    details:
      "Tracks:\n1. AI Developer Tools & RAG Productivity\n2. FinTech / Campus Placement Automation\n3. Cloud DevOps & Security Dashboards\n\nEvaluation Criteria:\n- Working live demo & clean GitHub repository\n- Problem clarity, API security, and database modeling\n- 3-minute walkthrough video or README architecture notes",
    prizePool: "₹50,000 Prize Pool + Top 5 Fast-Track Mock Interviews",
    eventDate: "This Weekend (Fri 6:00 PM - Sun 8:00 PM IST)",
    deadline: "Register & submit GitHub repo by Sunday 8:00 PM",
    locationOrMode: "Online • Live Demo Day",
    actionUrl: "",
    tags: "Hackathon, AI, Full Stack, Prize Pool",
    isPinned: true,
    isPublished: true,
  },
  {
    slug: "podcast-how-top-mncs-shortlist-freshers",
    type: "PODCAST",
    title: "PLACERA Tech Podcast #1: How Top MNCs & Product Teams Screen Resumes",
    summary:
      "Senior engineers break down ATS filtering, project depth vs tutorial clones, and how to turn aptitude + coding rounds into offers.",
    details:
      "Episode Highlights:\n- Why 70% of fresher resumes fail ATS & 15-second recruiter scans\n- Structuring 2 strong projects with real metrics and latency/reliability numbers\n- Live Q&A on TCS Digital, Infosys SP, Amazon OA & startup interviews",
    prizePool: "Free Resume Critique Raffle for Live Attendees",
    eventDate: "Live Podcast Premiere • Thursday 7:30 PM IST",
    deadline: "RSVP to receive stream link & episode notes",
    locationOrMode: "Audio / Video Podcast Stream",
    actionUrl: "https://www.youtube.com/@GoogleDevelopers",
    tags: "Podcast, Career Advice, Resume ATS, MNC",
    isPinned: false,
    isPublished: true,
  },
  {
    slug: "student-project-sprint-real-world-saas",
    type: "PROJECT",
    title: "Student Build Challenge: Deploy a Production Expense & Invoice API",
    summary:
      "Hands-on guided project sprint where students build, test, and submit a multi-tenant REST API with role-based permissions.",
    details:
      "Deliverables:\n1. Auth (JWT + refresh or session cookie) with PostgreSQL/SQLite Prisma schema\n2. CSV export + pagination + unit tests\n3. Deployed URL or reproducible Docker Compose setup\n\nSubmit your GitHub link directly below once ready for Admin review.",
    prizePool: "₹15,000 Best Architecture Awards + Verified Spotlight Badge",
    eventDate: "7-Day Open Build Sprint",
    deadline: "Submit project repository anytime before sprint close",
    locationOrMode: "Self-Paced • Submit GitHub Link",
    actionUrl: "",
    tags: "Student Project, Backend, Portfolio",
    isPinned: false,
    isPublished: true,
  },
  {
    slug: "mnc-placement-bootcamp-2026-announcement",
    type: "PROGRAM",
    title: "21-Day Placement Readiness Cohort & Daily Aptitude Challenge",
    summary:
      "Follow our structured cohort combining 16 MNC Aptitude modules, Resume ATS audits, and Role-Specific Mock Interviews.",
    details:
      "Weekly Cadence:\n- Mon–Thu: Complete 1 Aptitude topic + 2 Role Concepts\n- Friday: Run Resume ATS scan and target missing keywords\n- Saturday: Attempt 1 Full Mock Interview + peer feedback",
    prizePool: "Top 10 Streak Leaders Win Swag Kits & Mentorship 1:1",
    eventDate: "Active Cohort • Enrollment Open",
    deadline: "Open enrollment for all PLACERA students",
    locationOrMode: "PLACERA Platform Program",
    actionUrl: "/aptitude",
    tags: "Program, Cohort, Placement Prep",
    isPinned: false,
    isPublished: true,
  },
];

export async function seedEvents(prisma: PrismaClient) {
  for (const ev of SAMPLE_EVENTS) {
    await prisma.campusEvent.upsert({
      where: { slug: ev.slug },
      update: {}, // preserve admin edits once seeded!
      create: ev,
    });
  }
  console.log(`  🎉 Campus Events, Hackathons & Podcasts verified (${SAMPLE_EVENTS.length} starters)`);
}
