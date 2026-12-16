import { db } from "@/lib/db";

export interface SkillProgressBar {
  name: string;
  completed: number;
  total: number;
  percent: number;
  locked: boolean;
}

export interface AchievementBadge {
  id: string;
  title: string;
  desc: string;
  unlocked: boolean;
  tone: string;
}

export async function getStudentProgressDashboard(userId: number) {
  const [
    user,
    completedProgresses,
    mcqPassedCount,
    practicePassedCount,
    aptitudePassedCount,
    mockCount,
    eventsCount,
    certsCount,
    latestAts,
    allStudents,
    totalConceptsInRole,
  ] = await Promise.all([
    db.user.findUnique({
      where: { id: userId },
      include: {
        currentRole: true,
        profile: { select: { avatarData: true } },
      },
    }),
    db.userProgress.findMany({
      where: { userId, isCompleted: true },
      include: { concept: { select: { name: true, tags: true } } },
    }),
    db.mCQAttempt.count({ where: { userId, passed: true } }),
    db.practiceSubmission.count({ where: { userId, passed: true } }),
    db.aptitudeProgress.count({ where: { userId, passed: true } }),
    db.mockInterviewSession.count({ where: { userId } }),
    db.eventRegistration.count({ where: { userId } }),
    db.certificate.count({ where: { userId, isRevoked: false } }),
    db.atsScan.findFirst({ where: { userId }, orderBy: { createdAt: "desc" } }),
    db.user.findMany({
      where: { role: "STUDENT" },
      select: {
        id: true,
        name: true,
        bestStreak: true,
        currentStreak: true,
        profile: { select: { avatarData: true } },
        _count: {
          select: {
            progresses: { where: { isCompleted: true } },
            aptitudeProgresses: { where: { passed: true } },
            mockInterviews: true,
            eventRegistrations: true,
            certificates: { where: { isRevoked: false } },
          },
        },
      },
    }),
    db.userProgress.count({ where: { userId } }),
  ]);

  const unitsCompleted = completedProgresses.length;
  const totalXp =
    unitsCompleted * 25 +
    mcqPassedCount * 20 +
    practicePassedCount * 40 +
    aptitudePassedCount * 50 +
    mockCount * 45 +
    eventsCount * 60 +
    certsCount * 150;

  // Leaderboard across all students
  const leaderboard = allStudents
    .map((st) => {
      const xp =
        st._count.progresses * 25 +
        st._count.aptitudeProgresses * 50 +
        st._count.mockInterviews * 45 +
        st._count.eventRegistrations * 60 +
        st._count.certificates * 150;
      return {
        id: st.id,
        name: st.name,
        avatarData: st.profile?.avatarData || "",
        streak: st.bestStreak,
        xp,
      };
    })
    .sort((a, b) => b.xp - a.xp);

  const rankIndex = leaderboard.findIndex((s) => s.id === userId);
  const leaderboardRank = rankIndex >= 0 ? rankIndex + 1 : leaderboard.length;

  // Skill mastery buckets from completed concepts + aptitude/mock/ATS
  const textBlob = completedProgresses
    .map((p) => `${p.concept.name} ${p.concept.tags}`.toLowerCase())
    .join(" | ");

  const countHits = (terms: string[]) =>
    terms.reduce((cnt, t) => (textBlob.includes(t) ? cnt + 1 : cnt), 0);

  const skillBars: SkillProgressBar[] = [
    {
      name: "DSA & Problem Solving",
      completed: Math.min(10, countHits(["array", "tree", "graph", "dynamic", "sort", "algorithm", "complexity", "stack", "queue"])),
      total: 10,
      percent: Math.min(100, countHits(["array", "tree", "graph", "dynamic", "sort", "algorithm", "complexity", "stack", "queue"]) * 20),
      locked: false,
    },
    {
      name: "HTML, CSS & Frontend UI",
      completed: Math.min(8, countHits(["html", "css", "flexbox", "react", "next", "dom", "tailwind", "accessibility"])),
      total: 8,
      percent: Math.min(100, countHits(["html", "css", "flexbox", "react", "next", "dom", "tailwind", "accessibility"]) * 25),
      locked: false,
    },
    {
      name: "JavaScript / TypeScript & Node",
      completed: Math.min(8, countHits(["javascript", "typescript", "node", "express", "async", "api", "rest", "jwt"])),
      total: 8,
      percent: Math.min(100, countHits(["javascript", "typescript", "node", "express", "async", "api", "rest", "jwt"]) * 25),
      locked: false,
    },
    {
      name: "Python & AI / ML Engineering",
      completed: Math.min(8, countHits(["python", "pandas", "numpy", "neural", "transformer", "rag", "mlops", "scikit"])),
      total: 8,
      percent: Math.min(100, countHits(["python", "pandas", "numpy", "neural", "transformer", "rag", "mlops", "scikit"]) * 25),
      locked: false,
    },
    {
      name: "SQL & Relational Databases",
      completed: Math.min(6, countHits(["sql", "database", "postgres", "index", "join", "normalization"])),
      total: 6,
      percent: Math.min(100, countHits(["sql", "database", "postgres", "index", "join", "normalization"]) * 33),
      locked: false,
    },
    {
      name: "Git, Docker, Cloud & DevOps",
      completed: Math.min(6, countHits(["git", "docker", "kubernetes", "aws", "terraform", "ci/cd", "linux"])),
      total: 6,
      percent: Math.min(100, countHits(["git", "docker", "kubernetes", "aws", "terraform", "ci/cd", "linux"]) * 33),
      locked: false,
    },
    {
      name: "MNC Aptitude & Reasoning",
      completed: aptitudePassedCount,
      total: 20,
      percent: Math.round((aptitudePassedCount / 20) * 100),
      locked: false,
    },
    {
      name: "Resume ATS & Interview Readiness",
      completed: (latestAts ? 1 : 0) + (mockCount > 0 ? 1 : 0),
      total: 2,
      percent: Math.min(
        100,
        Math.round(((latestAts?.overallScore || 0) * 0.5) + (mockCount > 0 ? 50 : 0))
      ),
      locked: false,
    },
  ];

  // Current role completion status
  let roleConceptsTotal = totalConceptsInRole || 10;
  if (user?.currentRoleId) {
    roleConceptsTotal =
      (await db.concept.count({
        where: { isPublished: true, stage: { roleId: user.currentRoleId } },
      })) || roleConceptsTotal;
  }
  const completionPct = Math.min(
    100,
    Math.round((unitsCompleted / Math.max(1, roleConceptsTotal)) * 100)
  );

  // Placement Job Readiness Score (0-100)
  const readinessScore = Math.min(
    100,
    Math.round(
      completionPct * 0.35 +
        (aptitudePassedCount / 20) * 25 +
        ((latestAts?.overallScore || 0) / 100) * 20 +
        (mockCount > 0 ? 20 : 0)
    )
  );

  const badges: AchievementBadge[] = [
    {
      id: "first-step",
      title: "First Milestone",
      desc: "Completed your first learning concept",
      unlocked: unitsCompleted >= 1,
      tone: "bg-sky-100 text-sky-800 border-sky-200",
    },
    {
      id: "streak-7",
      title: "7-Day Consistency",
      desc: "Reached a 7+ day learning streak",
      unlocked: (user?.bestStreak || 0) >= 7,
      tone: "bg-amber-100 text-amber-800 border-amber-200",
    },
    {
      id: "xp-500",
      title: "500+ XP Climber",
      desc: "Earned 500 or more XP points",
      unlocked: totalXp >= 500,
      tone: "bg-indigo-100 text-indigo-800 border-indigo-200",
    },
    {
      id: "aptitude-5",
      title: "MNC Aptitude Pro",
      desc: "Mastered at least 5 MNC Aptitude topics",
      unlocked: aptitudePassedCount >= 5,
      tone: "bg-violet-100 text-violet-800 border-violet-200",
    },
    {
      id: "coding-solver",
      title: "Code Warrior",
      desc: "Solved coding practice problems",
      unlocked: practicePassedCount >= 1,
      tone: "bg-emerald-100 text-emerald-800 border-emerald-200",
    },
    {
      id: "mock-ready",
      title: "Interview Ready",
      desc: "Completed a role mock interview",
      unlocked: mockCount >= 1,
      tone: "bg-rose-100 text-rose-800 border-rose-200",
    },
    {
      id: "event-builder",
      title: "Community Builder",
      desc: "Joined a Hackathon, Event, or Challenge",
      unlocked: eventsCount >= 1,
      tone: "bg-purple-100 text-purple-800 border-purple-200",
    },
    {
      id: "cert-earner",
      title: "Certified Graduate",
      desc: "Earned a verified PLACERA Diploma",
      unlocked: certsCount >= 1,
      tone: "bg-yellow-100 text-yellow-800 border-yellow-300",
    },
  ];

  return {
    user,
    totalXp,
    longestStreak: user?.bestStreak || 0,
    currentStreak: user?.currentStreak || 0,
    leaderboardRank,
    totalStudents: leaderboard.length,
    leaderboardTop: leaderboard.slice(0, 8),
    unitsCompleted,
    roleConceptsTotal,
    completionPct,
    problemsSolved: practicePassedCount,
    aptitudePassedCount,
    eventsAttended: eventsCount,
    certificatesEarned: certsCount,
    readinessScore,
    skillBars,
    badges,
  };
}
