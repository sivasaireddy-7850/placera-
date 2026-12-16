import { PrismaClient } from "@prisma/client";

const STARTER_JOBS = [
  {
    slug: "tcs-prime-digital-sde-2026",
    company: "Tata Consultancy Services (TCS)",
    roleTitle: "TCS Prime / Digital Software Developer",
    roleSlugMatch: "software-engineer-sde",
    packageCtc: "7.0 – 9.0 LPA",
    location: "Hyderabad / Bengaluru / Chennai",
    jobType: "FULL_TIME",
    minReadinessPct: 60,
    skills: "Java, Python, Data Structures, Algorithms, SQL, OOP",
    applyUrl: "https://www.tcs.com/careers/india",
    description:
      "Campus hiring track testing NQT Quantitative/Logical Aptitude plus 2 coding rounds in DSA, OOP, and Relational Databases.",
    isPublished: true,
  },
  {
    slug: "infosys-specialist-programmer-2026",
    company: "Infosys",
    roleTitle: "Specialist Programmer (Full Stack / Backend)",
    roleSlugMatch: "full-stack-developer",
    packageCtc: "9.5 LPA",
    location: "Bengaluru / Pune / Mysore",
    jobType: "FULL_TIME",
    minReadinessPct: 65,
    skills: "TypeScript, React, Node.js, Java, REST APIs, PostgreSQL, Git",
    applyUrl: "https://www.infosys.com/careers/",
    description:
      "Build enterprise cloud-native microservices and reactive frontends. Clear PLACERA Full-Stack & Aptitude prep to maximize shortlist conversion.",
    isPublished: true,
  },
  {
    slug: "amazon-sde-intern-2026",
    company: "Amazon",
    roleTitle: "SDE Intern / New Grad (6-Month Conversion)",
    roleSlugMatch: "software-engineer-sde",
    packageCtc: "₹1,10,000 / month + PPO",
    location: "Hyderabad / Bengaluru",
    jobType: "INTERNSHIP",
    minReadinessPct: 75,
    skills: "Data Structures, Algorithms, Trees, Graphs, Dynamic Programming, System Design",
    applyUrl: "https://www.amazon.jobs/",
    description:
      "High-bar engineering internship focusing on scalable distributed services and Leadership Principles behavioral interviews.",
    isPublished: true,
  },
  {
    slug: "accenture-associate-data-ai-2026",
    company: "Accenture",
    roleTitle: "Associate Software & GenAI Analyst",
    roleSlugMatch: "generative-ai-engineer",
    packageCtc: "6.5 LPA",
    location: "Bengaluru / Mumbai / Gurugram",
    jobType: "FULL_TIME",
    minReadinessPct: 55,
    skills: "Python, SQL, Machine Learning, Prompt Engineering, Cloud Basics",
    applyUrl: "https://www.accenture.com/in-en/careers",
    description:
      "Work on enterprise data pipelines, LLM automation workflows, and cloud analytics deployments.",
    isPublished: true,
  },
  {
    slug: "cognizant-genc-next-qa-sdet-2026",
    company: "Cognizant",
    roleTitle: "GenC Next Automation QA / SDET Engineer",
    roleSlugMatch: "sdet",
    packageCtc: "6.75 LPA",
    location: "Chennai / Hyderabad / Kolkata",
    jobType: "FULL_TIME",
    minReadinessPct: 55,
    skills: "Java, Selenium, Playwright, API Testing, SQL, CI/CD",
    applyUrl: "https://careers.cognizant.com/",
    description:
      "Design automated UI and REST API regression suites integrated into CI/CD pipelines.",
    isPublished: true,
  },
];

export async function seedJobs(prisma: PrismaClient) {
  for (const job of STARTER_JOBS) {
    await prisma.jobPosting.upsert({
      where: { slug: job.slug },
      update: {},
      create: job,
    });
  }
  console.log(`  💼 Placements Hub seeded (${STARTER_JOBS.length} starter jobs & internships)`);
}
