<div align="center">

<img src="./public/placera-logo.jpg" alt="PLACERA Logo" width="320" />

# PLACERA — Placement Readiness & Career Learning OS

**A full-stack placement preparation platform inspired by Coursera, NxtWave CCBP, Jobscan, Resume Worded, Pramp, Devpost, and Unstop — engineered for 30 tech career tracks.**

![Next.js](https://img.shields.io/badge/Next.js-14_App_Router-0f172a?style=for-the-badge&logo=nextdotjs)
![TypeScript](https://img.shields.io/badge/TypeScript-5.5-0284c7?style=for-the-badge&logo=typescript&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-5.22-1e293b?style=for-the-badge&logo=prisma)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-3.4-0ea5e9?style=for-the-badge&logo=tailwindcss&logoColor=white)

[**30 Career Roadmaps**](#30-role-career-curriculum) • [**20 MNC Aptitude Topics**](#mnc-aptitude--reasoning-hub) • [**Resume ATS Studio**](#resume-ats-checker-jobscan--resume-worded-tier) • [**Mock Interviews**](#mock-interview-simulator-pramp--interviewingio-tier) • [**Events & Hackathons**](#events-hackathons-podcasts--prize-pools) • [**Quick Start**](#quick-start-local-setup)

</div>

---

## Platform Highlights

| Pillar | What's Built | Industry Benchmark Pattern |
| :--- | :--- | :--- |
| **30 Role Roadmaps** | 30 roles • 90 stages • 271 lessons • 813 MCQs • 72 coding labs • 30 capstones | Coursera / NxtWave CCBP |
| **MNC Aptitude Hub** | **20 topics • 100 solved-pattern MCQs** • Company filter (TCS, Infosys, Wipro, Accenture, Amazon OA, Goldman Sachs) • Live pace timer • Mastery / Daily-1 unlock | IndiaBIX / PrepInsta |
| **Resume ATS Checker** | PDF/DOCX/TXT parser • **Power Edit Live Re-Score** • Hard vs Soft skill gaps • Line-by-line bullet weakness rewrite audit • Recruiter formatting checks | Jobscan / Resume Worded / Teal |
| **Mock Interviews** | FAANG / Startup / Campus MNC styles • **Voice-to-Text Dictation** • Live STAR completeness detector • Follow-up interviewer probes • Model rubrics | Pramp / Interviewing.io / Google Warmup |
| **Events & Hackathons** | Hackathons with Prize Pools • Student Project Gallery • Tech Podcasts • Training Cohorts • Hall of Fame Winners • Student Repo Submission | Devpost / Unstop / MLH |
| **Authentication** | Email/Password • **OTP Password Reset** • **1-Tap Webcam Face ID** (`@vladmandic/face-api`) | Biometric Face ID |
| **Trial & UPI Billing** | **10-Day Free Trial** • Difficulty pricing (**₹500 Easy / ₹1,000 Medium / ₹1,500 Hard**) • Admin Scanned QR + Dynamic UPI QR + UTR Verification | Internshala / NxtWave |
| **Verified Diplomas** | Print-ready executive certificates with live QR verification (`/verify/certificate/[id]`) | Coursera Verified Certificates |

---

## System Architecture

```mermaid
flowchart LR
  U["Student / Admin Browser"] --> MW["Next.js Middleware (Edge JWT Guard)"]
  MW --> PUB["Public Pages (/, /roles, /events, /verify)"]
  MW --> STU["Student Portal (/dashboard, /aptitude, /ats-checker, /mock-interviews, /billing)"]
  MW --> ADM["Admin CMS (/admin/dashboard, /admin/events, /admin/payments, /admin/settings)"]
  STU --> API["Next.js Route Handlers & Server Actions"]
  ADM --> API
  API --> DB["Prisma ORM (SQLite / PostgreSQL)"]
  API --> AUTH["Face ID Descriptors / Resend / Nodemailer SMTP"]
```

---

## Feature Deep-Dive

### 30 Role Career Curriculum
- **Software Development (7):** SDE, Full Stack, Frontend, Backend, Java Developer, Python Developer, Mobile App Developer.
- **AI & Data (7):** AI Engineer, ML Engineer, Generative AI Engineer, MLOps Engineer, Data Scientist, Data Analyst, Data Engineer.
- **DevOps & Security (6):** DevOps Engineer, Cloud Engineer, AWS Cloud Engineer, Cybersecurity Analyst, Security Engineer, Ethical Hacker.
- **QA & Specialized (10):** QA Engineer, Automation Test Engineer, SDET, Database/SQL Developer, UI/UX Designer, Business Analyst, Product Manager, Embedded Systems Engineer, IoT Engineer, Solutions Architect.

### MNC Aptitude & Reasoning Hub
- **20 Structured Topics (100 MCQs):** Percentages, Profit & Loss, Ratios, Time & Work, Pipes & Cisterns, Time Speed Distance, Averages & Ages, P&C, Probability, Number System & HCF/LCM, Coding-Decoding & Series, Blood Relations & Direction, Syllogisms & Venn Logic, Seating Arrangement, Data Interpretation, Verbal Ability, Simple & Compound Interest, Mixtures & Alligation, Clocks & Calendars, and Mensuration.
- **Two Unlock Modes:** **Mastery Mode** (60%+ unlocks the next topic immediately) and **1 Topic / Day Pace** (strict daily learning cadence).

### Resume ATS Checker (`Jobscan + Resume Worded Tier`)
- Upload `.pdf`, `.docx`, `.txt`, or edit directly in **Power Edit Live Mode**.
- Evaluates **Hard Skills vs Soft Skills**, **ATS Formatting Diagnostics** (contact headers, GitHub/LinkedIn links, word count 220–900, zero pronouns), and **Line-by-Line Bullet Weakness Audits**.

### Mock Interview Simulator (`Pramp + Interviewing.io Tier`)
- Switch between **FAANG Scale Bar**, **Product Engineering**, and **MNC Campus Drive**.
- Includes **Browser Mic Dictation**, **Live STAR Signal Detection**, **Follow-Up Interviewer Probes**, and timed readiness scoring.

### Events, Hackathons, Podcasts & Prize Pools
- Admins manage everything from `/admin/events`, pin highlights to student dashboards, review student GitHub/demo submissions, and award winners to populate the `/events` **Hall of Fame**.

---

## Quick Start (Local Setup)

### 1. Clone & Install
```bash
git clone https://github.com/<your-username>/placera.git
cd placera
npm install
```

### 2. Configure Environment
```bash
cp .env.example .env
```
Edit `.env` and set `DATABASE_URL` and `JWT_SECRET`.
*(Optional: configure `RESEND_API_KEY` or `SMTP_*` either in `.env` OR directly inside **Admin Settings -> `/admin/settings`** after logging in as Admin!)*

### 3. Push Database Schema & Seed Complete Curriculum
```bash
npx prisma db push
npx prisma db seed
```

### 4. Build & Launch
```bash
npm run build
npm run start
```
Open **[http://localhost:3000](http://localhost:3000)**

### Demo Accounts (Seeded Automatically)
| Role | Portal URL | Email | Password |
| :--- | :--- | :--- | :--- |
| **Student** | `/login` | `student@placera.com` | `Student@123456` |
| **Admin** | `/admin/login` | `admin@placera.com` | `Admin@123456` |

---

## Deploying to Custom Domain (`placera.com`) & Google Search

1. **Register Your Domain:** Purchase `placera.com` (or an available `.in` / `.app` / `.dev` domain if taken) on Cloudflare Registrar, Namecheap, or GoDaddy.
2. **Switch Prisma to Cloud PostgreSQL:** Update `prisma/schema.prisma` `provider = "postgresql"` with your Neon / Supabase / Railway `DATABASE_URL`, then run `npx prisma db push && npx prisma db seed`.
3. **Deploy to Vercel / Render / Railway:** Push this repository to GitHub `main` and import into Vercel. Set `DATABASE_URL`, `JWT_SECRET`, and `NEXT_PUBLIC_APP_URL=https://placera.com`.
4. **Point DNS & HTTPS:** Add your domain in Vercel Dashboard -> Domains (`A` record `76.76.21.21` / `CNAME cname.vercel-dns.com`). HTTPS turns on automatically (required for Face ID camera access across devices).
5. **Submit to Google Search Console:** Verify ownership of `https://placera.com` in Google Search Console and submit `https://placera.com/sitemap.xml` (automatically served by Next.js!) so searching PLACERA on Google indexes all 30 career roadmaps and events.
