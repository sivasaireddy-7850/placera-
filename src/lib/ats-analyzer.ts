export interface BulletDiagnostic {
  line: string;
  issue: string;
  rewriteHint: string;
}

export interface AtsAnalysisResult {
  overallScore: number;
  keywordScore: number;
  sectionScore: number;
  impactScore: number;
  wordCount: number;
  metricCount: number;
  actionVerbCount: number;
  matchedKeywords: string[];
  missingKeywords: string[];
  softSkillsMatched: string[];
  softSkillsMissing: string[];
  sectionsDetected: { name: string; found: boolean }[];
  formattingChecks: { label: string; passed: boolean; detail: string }[];
  bulletDiagnostics: BulletDiagnostic[];
  suggestions: string[];
}

const ACTION_VERBS = [
  "architected",
  "automated",
  "built",
  "configured",
  "created",
  "decreased",
  "delivered",
  "deployed",
  "designed",
  "developed",
  "engineered",
  "enhanced",
  "executed",
  "implemented",
  "improved",
  "increased",
  "integrated",
  "launched",
  "led",
  "migrated",
  "optimized",
  "reduced",
  "refactored",
  "resolved",
  "scaled",
  "streamlined",
  "tested",
];

const SOFT_SKILLS = [
  "communication",
  "leadership",
  "problem solving",
  "teamwork",
  "collaboration",
  "agile",
  "scrum",
  "ownership",
  "mentoring",
  "stakeholder management",
  "analytical thinking",
  "time management",
];

const JD_TECH_TERMS = [
  "python", "java", "javascript", "typescript", "react", "next.js", "nextjs", "node.js", "nodejs",
  "express", "spring boot", "django", "flask", "fastapi", "sql", "postgresql", "mysql", "mongodb",
  "redis", "docker", "kubernetes", "aws", "azure", "gcp", "terraform", "ansible", "linux",
  "git", "ci/cd", "github actions", "jenkins", "rest api", "graphql", "microservices",
  "data structures", "algorithms", "oop", "system design", "machine learning", "deep learning",
  "pytorch", "tensorflow", "scikit-learn", "pandas", "numpy", "nlp", "llm", "rag",
  "spark", "airflow", "kafka", "snowflake", "power bi", "tableau", "excel",
  "selenium", "playwright", "cypress", "junit", "pytest", "postman", "jira",
  "owasp", "siem", "soc", "iam", "oauth", "jwt", "tls", "html", "css", "tailwind",
  "c++", "c#", ".net", "go", "rust", "flutter", "react native", "kotlin", "swift",
  "solidity", "web3", "unity", "hadoop", "etl", "data warehouse", "figma",
];

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function hasTerm(haystackLower: string, term: string): boolean {
  const clean = term.trim().toLowerCase();
  if (!clean) return false;
  if (/[+#.]/.test(clean)) {
    return haystackLower.includes(clean);
  }
  const regex = new RegExp(`(^|[^a-z0-9])${escapeRegex(clean)}($|[^a-z0-9])`, "i");
  return regex.test(haystackLower);
}

function extractTargetKeywords(roleSkills: string, jobDescription?: string): string[] {
  const seen = new Map<string, string>();

  const roleTokens = roleSkills
    .split(/[,/|;]+/)
    .map((s) => s.replace(/[()]/g, " ").trim())
    .filter((s) => s.length >= 2);

  for (const token of roleTokens) {
    const key = token.toLowerCase();
    if (!seen.has(key)) seen.set(key, token);
  }

  if (jobDescription && jobDescription.trim().length > 0) {
    const jdLower = jobDescription.toLowerCase();
    for (const term of JD_TECH_TERMS) {
      if (hasTerm(jdLower, term) && !seen.has(term)) {
        seen.set(
          term,
          term.toUpperCase() === term ? term : term.replace(/\b\w/g, (c) => c.toUpperCase())
        );
      }
    }
  }

  if (seen.size === 0) {
    for (const fallback of ["Git", "SQL", "REST API", "Testing", "Projects"]) {
      seen.set(fallback.toLowerCase(), fallback);
    }
  }

  return Array.from(seen.values()).slice(0, 24);
}

function auditBulletLines(rawText: string): BulletDiagnostic[] {
  const lines = rawText
    .split(/\r?\n/)
    .map((l) => l.replace(/^[-•*>\s]+/, "").trim())
    .filter((l) => l.length >= 28 && l.length <= 240);

  const diagnostics: BulletDiagnostic[] = [];
  const weakOpeners = /^(responsible for|worked on|helped with|assisted in|duties included|did |made )/i;
  const pronounRegex = /\b(i|me|my|myself|we|our)\b/i;

  for (const line of lines) {
    if (diagnostics.length >= 5) break;

    if (weakOpeners.test(line)) {
      diagnostics.push({
        line,
        issue: "Passive opener ('Responsible for / Worked on') weakens recruiter impact.",
        rewriteHint: "Start directly with a power verb + outcome: e.g. 'Engineered [feature] reducing latency by 30%'.",
      });
      continue;
    }

    if (pronounRegex.test(line)) {
      diagnostics.push({
        line,
        issue: "Contains first-person pronouns ('I / my / we').",
        rewriteHint: "Remove pronouns; start bullets cleanly with an action verb (Built, Automated, Optimized).",
      });
      continue;
    }

    const words = line.split(/\s+/).length;
    const hasMetric = /(\d+(\.\d+)?\s*%|\b\d+x\b|\b\d+\+)/i.test(line);
    if (words >= 11 && !hasMetric && /\b(project|api|system|app|pipeline|dashboard|model|test)\b/i.test(line)) {
      diagnostics.push({
        line,
        issue: "Describes work without quantified scale or measurable outcome.",
        rewriteHint: "Add scope or result numbers (e.g., 'serving 500+ users', 'cut build time by 35%', '98% test pass rate').",
      });
    }
  }

  return diagnostics;
}

export function analyzeResumeAts(
  rawText: string,
  roleName: string,
  roleSkills: string,
  jobDescription?: string
): AtsAnalysisResult {
  const normalizedText = rawText.replace(/\s+/g, " ").trim();
  const lower = normalizedText.toLowerCase();
  const words = normalizedText.split(/\s+/).filter(Boolean);
  const wordCount = words.length;

  const targetKeywords = extractTargetKeywords(roleSkills, jobDescription);
  const matchedKeywords: string[] = [];
  const missingKeywords: string[] = [];

  for (const kw of targetKeywords) {
    if (hasTerm(lower, kw)) {
      matchedKeywords.push(kw);
    } else {
      missingKeywords.push(kw);
    }
  }

  // Soft skill audit (against JD soft skills or top core placement soft skills)
  const jdLower = (jobDescription || "").toLowerCase();
  const jdSoft = SOFT_SKILLS.filter((s) => hasTerm(jdLower, s));
  const softTargets = jdSoft.length > 0 ? jdSoft : ["communication", "problem solving", "teamwork", "agile"];
  const softSkillsMatched = softTargets.filter((s) => hasTerm(lower, s));
  const softSkillsMissing = softTargets.filter((s) => !hasTerm(lower, s));

  const keywordScore =
    targetKeywords.length > 0
      ? Math.min(100, Math.round((matchedKeywords.length / targetKeywords.length) * 100))
      : 50;

  const hasEmail = /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i.test(normalizedText);
  const hasPhone = /(\+?\d[\d\s-]{7,}\d)/i.test(normalizedText);
  const hasProfileLink = /(linkedin\.com|github\.com|portfolio|vercel\.app)/i.test(normalizedText);

  const sectionsDetected = [
    { name: "Contact Info (Email & Phone/Links)", found: hasEmail && (hasPhone || hasProfileLink) },
    {
      name: "Technical Skills",
      found: /\b(skills|technologies|tech stack|tools|competencies)\b/i.test(normalizedText),
    },
    {
      name: "Projects",
      found: /\b(projects|academic projects|key projects|personal projects)\b/i.test(normalizedText),
    },
    {
      name: "Experience / Internships",
      found: /\b(experience|internship|intern|employment|work history)\b/i.test(normalizedText),
    },
    {
      name: "Education",
      found: /\b(education|b\.?tech|b\.?e\.?|bachelor|master|university|college|cgpa|gpa)\b/i.test(
        normalizedText
      ),
    },
  ];

  const foundCount = sectionsDetected.filter((s) => s.found).length;
  const sectionScore = Math.round((foundCount / sectionsDetected.length) * 100);

  const metricMatches =
    normalizedText.match(
      /(\d+(\.\d+)?\s*%|\b\d+x\b|\b\d+\+\b|\b\d+\s*(ms|sec|users|requests|clients|hours|days|k|m)\b)/gi
    ) || [];
  const uniqueVerbHits = ACTION_VERBS.filter((verb) =>
    new RegExp(`\\b${verb}\\b`, "i").test(normalizedText)
  );

  let impactScore = 0;
  impactScore += Math.min(45, metricMatches.length * 15);
  impactScore += Math.min(35, uniqueVerbHits.length * 7);
  if (wordCount >= 220 && wordCount <= 950) {
    impactScore += 20;
  } else if (wordCount >= 120) {
    impactScore += 10;
  }
  impactScore = Math.min(100, impactScore);

  const overallScore = Math.round(
    keywordScore * 0.5 + sectionScore * 0.25 + impactScore * 0.25
  );

  const hasPronouns = /\b(i|me|my|myself)\b/i.test(normalizedText);
  const formattingChecks = [
    {
      label: "GitHub / LinkedIn Portfolio URL",
      passed: hasProfileLink,
      detail: hasProfileLink
        ? "Recruiter profile link detected cleanly."
        : "Add your GitHub and LinkedIn URLs at the top header.",
    },
    {
      label: "ATS Ideal Word Count (220–900 words)",
      passed: wordCount >= 220 && wordCount <= 900,
      detail: `Current length: ${wordCount} words.`,
    },
    {
      label: "Zero First-Person Pronouns (I / My)",
      passed: !hasPronouns,
      detail: hasPronouns
        ? "Remove 'I / my / me' — ATS & recruiters expect crisp verb-first bullets."
        : "Clean third-person action phrasing.",
    },
    {
      label: "Quantified Achievement Density (3+ Metrics)",
      passed: metricMatches.length >= 3,
      detail: `Found ${metricMatches.length} quantified impact number(s).`,
    },
  ];

  const bulletDiagnostics = auditBulletLines(rawText);

  const suggestions: string[] = [];
  if (missingKeywords.length > 0) {
    suggestions.push(
      `Add evidence of these high-value ${roleName || "role"} keywords inside your Projects or Skills sections: ${missingKeywords
        .slice(0, 6)
        .join(", ")}.`
    );
  }
  if (!hasEmail || (!hasPhone && !hasProfileLink)) {
    suggestions.push(
      "Include an active email address, phone number, and GitHub/LinkedIn URL in the header so ATS parsers index your contact profile."
    );
  }
  if (metricMatches.length < 3) {
    suggestions.push(
      "Quantify at least 3 bullet points with measurable impact (e.g., 'Reduced API latency by 35%', 'Tested 40+ endpoints', 'Built dashboard used by 150+ students')."
    );
  }
  if (uniqueVerbHits.length < 4) {
    suggestions.push(
      "Start project and internship bullets with strong engineering verbs such as Built, Architected, Automated, Optimized, or Deployed."
    );
  }
  const missingSections = sectionsDetected.filter((s) => !s.found).map((s) => s.name);
  if (missingSections.length > 0) {
    suggestions.push(`Add standard ATS section headings for: ${missingSections.join(", ")}.`);
  }
  if (wordCount < 220) {
    suggestions.push(
      "Your resume text is concise (< 220 words). Expand project descriptions with architecture choices, tech stack, and outcomes."
    );
  } else if (wordCount > 950) {
    suggestions.push(
      "Your resume exceeds 950 words. Tighten bullets into concise 1–2 line achievements tailored for fresher/early-career ATS screening."
    );
  }
  if (suggestions.length === 0) {
    suggestions.push(
      "Strong ATS readiness! Keep tailoring the top 3 project bullets cleanly to mirror each company's job description."
    );
  }

  return {
    overallScore,
    keywordScore,
    sectionScore,
    impactScore,
    wordCount,
    metricCount: metricMatches.length,
    actionVerbCount: uniqueVerbHits.length,
    matchedKeywords,
    missingKeywords,
    softSkillsMatched,
    softSkillsMissing,
    sectionsDetected,
    formattingChecks,
    bulletDiagnostics,
    suggestions,
  };
}

export async function extractTextFromUpload(file: File): Promise<string> {
  const name = file.name.toLowerCase();
  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  if (name.endsWith(".txt") || name.endsWith(".md")) {
    return buffer.toString("utf-8");
  }

  if (name.endsWith(".docx")) {
    const mammoth = await import("mammoth");
    const result = await mammoth.extractRawText({ buffer });
    return result.value || "";
  }

  if (name.endsWith(".pdf")) {
    const pdfParseModule = await import("pdf-parse");
    const pdfParse = (pdfParseModule as any).default || pdfParseModule;
    const data = await pdfParse(buffer);
    return data?.text || "";
  }

  throw new Error("Unsupported file format. Please upload a .pdf, .docx, or .txt file.");
}
