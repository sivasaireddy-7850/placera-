import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { db } from "@/lib/db";
import {
  Award,
  BookOpen,
  BrainCircuit,
  Briefcase,
  CheckCircle2,
  Code2,
  FileSearch,
  Flame,
  Layers,
  MessagesSquare,
  ScanFace,
  ShieldCheck,
  Sparkles,
  ArrowRight,
} from "lucide-react";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [roleCount, conceptCount, mcqCount, aptitudeCount] = await Promise.all([
    db.role.count({ where: { isPublished: true } }),
    db.concept.count({ where: { isPublished: true } }),
    db.mCQ.count(),
    db.aptitudeTopic.count(),
  ]);

  const categories = [
    {
      name: "Software Engineering",
      count: "7 Roles",
      examples: "SDE, Full Stack, Frontend, Backend, Java, Python, Mobile",
      color: "from-sky-500/10 to-indigo-500/10 border-sky-200 text-sky-900",
      badge: "bg-sky-100 text-sky-800",
    },
    {
      name: "AI & Data Science",
      count: "7 Roles",
      examples: "AI Engineer, ML, GenAI, MLOps, Data Scientist, Analyst, Data Eng",
      color: "from-violet-500/10 to-fuchsia-500/10 border-violet-200 text-violet-900",
      badge: "bg-violet-100 text-violet-800",
    },
    {
      name: "DevOps & Security",
      count: "6 Roles",
      examples: "DevOps, Cloud, AWS, Cyber Analyst, Security Eng, Ethical Hacker",
      color: "from-emerald-500/10 to-teal-500/10 border-emerald-200 text-emerald-900",
      badge: "bg-emerald-100 text-emerald-800",
    },
    {
      name: "QA & Specialized",
      count: "10 Roles",
      examples: "QA, SDET, SQL Dev, UI/UX, BA, PM, Embedded, IoT, Solutions Arch",
      color: "from-amber-500/10 to-orange-500/10 border-amber-200 text-amber-900",
      badge: "bg-amber-100 text-amber-800",
    },
  ];

  const features = [
    {
      icon: BookOpen,
      accent: "bg-sky-50 text-sky-600",
      title: "Step-by-Step Role Roadmaps",
      desc: "Unlock concepts sequentially across 30 career tracks with crisp intuition, real analogies, code examples, memory tricks, and interview traps.",
      href: "/roles",
      cta: "Browse 30 Roles",
    },
    {
      icon: BrainCircuit,
      accent: "bg-violet-50 text-violet-600",
      title: "MNC Aptitude Mastery",
      desc: "Master Quantitative, Logical, Data & Verbal patterns drawn from 10–20 years of TCS, Infosys, Wipro, Accenture & product OA rounds—with Mastery or 1-Topic/Day unlock.",
      href: "/aptitude",
      cta: "Open Aptitude Lab",
    },
    {
      icon: FileSearch,
      accent: "bg-emerald-50 text-emerald-600",
      title: "Resume ATS Checker",
      desc: "Upload PDF/DOCX or paste your resume against any target PLACERA role or JD to get an instant ATS score, missing skills list, and impact rewrites.",
      href: "/ats-checker",
      cta: "Check Resume ATS",
    },
    {
      icon: MessagesSquare,
      accent: "bg-amber-50 text-amber-600",
      title: "Mock Interview Simulator",
      desc: "Practice timed role-specific Technical + HR STAR rounds with structured prompts, self-evaluation rubrics, and ideal senior-level reference answers.",
      href: "/mock-interviews",
      cta: "Start Mock Round",
    },
    {
      icon: ScanFace,
      accent: "bg-indigo-50 text-indigo-600",
      title: "Face ID & Password Auth",
      desc: "Enroll your Face ID in Profile and sign in smoothly with 1-tap webcam Face ID verification or email/password + OTP recovery.",
      href: "/login",
      cta: "Sign In with Face ID",
    },
    {
      icon: Award,
      accent: "bg-rose-50 text-rose-600",
      title: "QR-Verified Credentials",
      desc: "Pass role assessments & complete your curriculum to unlock an executive printable diploma backed by a live public QR verification portal.",
      href: "/certificates",
      cta: "View Credentials",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-slate-950 text-white border-b border-slate-800">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-sky-500/20 via-slate-950 to-indigo-950/40 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-sky-500/10 border border-sky-400/25 px-3.5 py-1.5 text-xs font-bold text-sky-300">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Complete Placement Operating System • {roleCount || 30} Career Tracks</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.08]">
                From Day-One Learning to{" "}
                <span className="bg-gradient-to-r from-sky-400 to-emerald-400 bg-clip-text text-transparent">
                  Offer-Ready
                </span>
              </h1>

              <p className="text-lg text-slate-300 max-w-2xl leading-relaxed">
                Stop jumping between scattered tutorials. Master structured role roadmaps, 10–20 year MNC aptitude patterns, resume ATS scoring, mock interviews, and verified credentials in one clean workspace.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/register"
                  className="inline-flex items-center gap-2 bg-primary-500 hover:bg-primary-600 text-white px-7 py-3.5 rounded-xl text-base font-bold shadow-lg shadow-sky-500/20 transition-all"
                >
                  <span>Start Free Journey</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/roles"
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/15 border border-white/15 text-white px-7 py-3.5 rounded-xl text-base font-bold transition-all"
                >
                  <span>Preview All {roleCount || 30} Roles</span>
                </Link>
              </div>

              {/* Live Metrics Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-slate-800/80">
                <div>
                  <p className="text-2xl font-black text-white">{roleCount || 30}</p>
                  <p className="text-xs text-slate-400 font-medium">Career Roadmaps</p>
                </div>
                <div>
                  <p className="text-2xl font-black text-white">{conceptCount || 271}</p>
                  <p className="text-xs text-slate-400 font-medium">Guided Lessons</p>
                </div>
                <div>
                  <p className="text-2xl font-black text-white">{mcqCount || 813}+</p>
                  <p className="text-xs text-slate-400 font-medium">Practice MCQs</p>
                </div>
                <div>
                  <p className="text-2xl font-black text-white">{aptitudeCount || 16}</p>
                  <p className="text-xs text-slate-400 font-medium">MNC Aptitude Modules</p>
                </div>
              </div>
            </div>

            {/* Right Interactive Readiness Preview Card */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-6 shadow-2xl space-y-5">
                <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-sky-400">
                      Placement Readiness Snapshot
                    </p>
                    <h3 className="text-lg font-bold text-white mt-0.5">
                      Software Engineer / SDE
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 px-3 py-1 text-xs font-bold text-emerald-300">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Verified Path
                  </span>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between bg-slate-800/70 rounded-xl p-3.5 border border-slate-700/60">
                    <div className="flex items-center gap-3">
                      <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0" />
                      <div>
                        <p className="text-sm font-bold text-white">1. Core Curriculum & Labs</p>
                        <p className="text-xs text-slate-400">Sequential mastery + coding checks</p>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-emerald-400">10 Concepts</span>
                  </div>

                  <div className="flex items-center justify-between bg-slate-800/70 rounded-xl p-3.5 border border-slate-700/60">
                    <div className="flex items-center gap-3">
                      <BrainCircuit className="h-5 w-5 text-violet-400 shrink-0" />
                      <div>
                        <p className="text-sm font-bold text-white">2. MNC Aptitude Rounds</p>
                        <p className="text-xs text-slate-400">TCS • Infosys • Wipro • Amazon OA</p>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-violet-300">1 Topic/Day</span>
                  </div>

                  <div className="flex items-center justify-between bg-slate-800/70 rounded-xl p-3.5 border border-slate-700/60">
                    <div className="flex items-center gap-3">
                      <FileSearch className="h-5 w-5 text-sky-400 shrink-0" />
                      <div>
                        <p className="text-sm font-bold text-white">3. Resume ATS Audit</p>
                        <p className="text-xs text-slate-400">Keyword gap & impact scoring</p>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-sky-300">Score 0–100</span>
                  </div>

                  <div className="flex items-center justify-between bg-slate-800/70 rounded-xl p-3.5 border border-slate-700/60">
                    <div className="flex items-center gap-3">
                      <Award className="h-5 w-5 text-amber-400 shrink-0" />
                      <div>
                        <p className="text-sm font-bold text-white">4. Mock Interviews & Diploma</p>
                        <p className="text-xs text-slate-400">Tech + HR STAR + QR Certificate</p>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-amber-300">QR Verified</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Career Track Clusters */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-primary-600">
                30 Specialized Tracks
              </span>
              <h2 className="text-3xl font-black text-slate-900 mt-1">
                Pick Your Exact Engineering or Career Role
              </h2>
            </div>
            <Link
              href="/roles"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-primary-600 hover:text-primary-700"
            >
              <span>Explore full 30-role directory</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {categories.map((cat) => (
              <Link
                key={cat.name}
                href="/roles"
                className={`rounded-2xl bg-gradient-to-br ${cat.color} border p-6 hover:shadow-md transition-all flex flex-col justify-between`}
              >
                <div>
                  <span className={`inline-block text-xs font-bold px-2.5 py-1 rounded-full ${cat.badge}`}>
                    {cat.count}
                  </span>
                  <h3 className="text-lg font-extrabold mt-4">{cat.name}</h3>
                  <p className="text-xs opacity-85 mt-2 leading-relaxed">{cat.examples}</p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1 text-xs font-bold">
                  View Syllabus <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Complete Placement Platform Features */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-primary-600">
              Built Like a Real Placement Portal
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 mt-2">
              Everything Required to Clear Campus & Lateral Drives
            </h2>
            <p className="mt-3 text-slate-600 text-base">
              Learn cleanly, sharpen MNC aptitude, optimize your resume for ATS filters, practice mock interviews, and verify your credentials.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f) => {
              const Icon = f.icon;
              return (
                <div
                  key={f.title}
                  className="bg-white rounded-2xl border border-slate-200 p-7 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className={`inline-flex p-3 rounded-xl ${f.accent} mb-5`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900">{f.title}</h3>
                    <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">{f.desc}</p>
                  </div>
                  <Link
                    href={f.href}
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-primary-600 hover:text-primary-700"
                  >
                    <span>{f.cta}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4-Step Pipeline */}
      <section className="bg-white py-16 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-black text-slate-900">Your Structured Placement Workflow</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { step: "01", icon: Layers, title: "Select Target Role", desc: "Preview syllabi across 30 roles and lock your primary career path." },
              { step: "02", icon: Code2, title: "Master Concepts & Labs", desc: "Learn clearly, clear MCQs, and submit coding/design tasks sequentially." },
              { step: "03", icon: Flame, title: "Aptitude & ATS Prep", desc: "Unlock daily/mastery MNC aptitude topics and raise your resume ATS match." },
              { step: "04", icon: Briefcase, title: "Mock & Get Certified", desc: "Run mock interviews, pass final assessment, and share your QR certificate." },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.step} className="rounded-2xl bg-slate-50 border border-slate-200 p-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-black tracking-widest text-primary-600 bg-primary-50 px-2.5 py-1 rounded-lg">
                      STEP {item.step}
                    </span>
                    <Icon className="h-5 w-5 text-slate-400" />
                  </div>
                  <h4 className="font-bold text-slate-900 text-base">{item.title}</h4>
                  <p className="text-slate-600 text-sm mt-2 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
