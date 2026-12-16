import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { seedAptitude } from "./seed-aptitude";
import { seedEvents } from "./seed-events";
import { seedJobs } from "./seed-jobs";

const prisma = new PrismaClient();

/* ────────────────────────────────────────────────
   Flexible helpers to normalise content modules
   ──────────────────────────────────────────────── */
function s(v: any): string {
  return typeof v === "string" ? v : Array.isArray(v) ? v.join("\n") : String(v ?? "");
}

function pick(obj: any, ...keys: string[]): string {
  if (!obj) return "";
  for (const k of keys) {
    if (obj[k] != null) {
      const val = s(obj[k]).trim();
      if (val.length > 0) return s(obj[k]);
    }
  }
  return "";
}

function letter(idx: number | string | undefined): string {
  if (typeof idx === "string" && /^[A-D]$/.test(idx)) return idx;
  if (typeof idx === "number") return ["A", "B", "C", "D"][idx] || "A";
  return "A";
}

function slug(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "").substring(0, 80);
}

async function main() {
  console.log("🌱 Starting PLACERA safe database seed...\n");

  // ═══════════════════════════════════════
  // 1. Ensure default Users exist without erasing existing accounts/auth
  // ═══════════════════════════════════════
  const adminPassword = process.env.ADMIN_PASSWORD || "Admin@123456";
  const adminHash = await bcrypt.hash(adminPassword, 10);
  const admin = await prisma.user.upsert({
    where: { email: "admin@placera.com" },
    update: { passwordHash: adminHash },
    create: { name: "Admin", email: "admin@placera.com", passwordHash: adminHash, role: "ADMIN" },
  });
  console.log(`✅ Admin: ${admin.email}`);

  const studentHash = await bcrypt.hash("Student@123456", 10);
  const student = await prisma.user.upsert({
    where: { email: "student@placera.com" },
    update: {},
    create: { name: "Demo Student", email: "student@placera.com", passwordHash: studentHash, role: "STUDENT" },
  });
  console.log(`✅ Student: ${student.email}`);

  // ═══════════════════════════════════════
  // 2. Load content modules
  // ═══════════════════════════════════════
  const all: any[] = [];
  try {
    const m = require("./seed-content-software-dev");
    all.push(...(m.softwareDevRoles || m.default || []));
  } catch (e) {
    console.warn("⚠ Could not load software-dev content", e);
  }
  try {
    const m = require("./seed-content-ai-data");
    all.push(...(m.aiDataRoles || m.default || []));
  } catch (e) {
    console.warn("⚠ Could not load ai-data content", e);
  }
  try {
    const m = require("./seed-content-devops-security");
    all.push(...(m.devopsSecurityRoles || m.default || []));
  } catch (e) {
    console.warn("⚠ Could not load devops-security content", e);
  }
  try {
    const m = require("./seed-content-qa-specialized");
    all.push(...(m.qaSpecializedRoles || m.default || []));
  } catch (e) {
    console.warn("⚠ Could not load qa-specialized content", e);
  }

  console.log(`\n📚 Loaded ${all.length} career roles\n`);

  let totalStages = 0, totalConcepts = 0, totalLessons = 0, totalMcqs = 0;
  let totalPractice = 0, totalAssignments = 0, totalProjects = 0, totalAssessments = 0;

  // ═══════════════════════════════════════
  // 3. Upsert each role non-destructively (preserves UserProgress, Certificates, Submissions)
  // ═══════════════════════════════════════
  for (const r of all) {
    const roleName = r.name || r.title || "Unknown";
    const roleSlug = r.slug || slug(roleName);

    const role = await prisma.role.upsert({
      where: { slug: roleSlug },
      update: {
        name: roleName,
        category: r.category || "General",
        description: s(r.description),
        difficulty: r.difficulty || "MEDIUM",
        estimatedTime: r.estimatedTime || "4 Months",
        skills: r.skills || "",
        isPublished: true,
      },
      create: {
        name: roleName,
        slug: roleSlug,
        category: r.category || "General",
        description: s(r.description),
        difficulty: r.difficulty || "MEDIUM",
        estimatedTime: r.estimatedTime || "4 Months",
        skills: r.skills || "",
        isPublished: true,
      },
    });

    const existingStages = await prisma.stage.findMany({
      where: { roleId: role.id },
      orderBy: { order: "asc" },
    });

    let roleConceptCount = 0;
    const stages = r.stages || [];
    const matchedStageIds = new Set<number>();

    for (let sIdx = 0; sIdx < stages.length; sIdx++) {
      const stg = stages[sIdx];
      const stageOrder = stg.order ?? sIdx + 1;
      const stageName = stg.name || stg.title || `Stage ${sIdx + 1}`;

      // Match existing stage by order (unused so far) or exact name to preserve stageId & child concepts
      let existingStage = existingStages.find((es) => !matchedStageIds.has(es.id) && es.order === stageOrder)
        || existingStages.find((es) => !matchedStageIds.has(es.id) && es.name === stageName);

      let stage;
      if (existingStage) {
        matchedStageIds.add(existingStage.id);
        stage = await prisma.stage.update({
          where: { id: existingStage.id },
          data: { name: stageName, order: stageOrder, isPublished: true },
        });
      } else {
        stage = await prisma.stage.create({
          data: { roleId: role.id, name: stageName, order: stageOrder, isPublished: true },
        });
      }
      totalStages++;

      const existingConcepts = await prisma.concept.findMany({
        where: { stageId: stage.id },
        orderBy: { order: "asc" },
      });
      const matchedConceptIds = new Set<number>();

      const concepts = stg.concepts || [];
      for (let cIdx = 0; cIdx < concepts.length; cIdx++) {
        const c = concepts[cIdx];
        const conceptName = c.name || c.title || `Concept ${cIdx + 1}`;
        const conceptSlug = c.slug || slug(conceptName);
        const conceptOrder = c.order ?? cIdx + 1;
        const reqPractice = c.reqPractice === true;
        const reqAssignment = c.reqAssignment === true;

        // Match existing concept by slug first, then by order within the stage to preserve UserProgress
        let existingConcept = existingConcepts.find((ec) => !matchedConceptIds.has(ec.id) && ec.slug === conceptSlug)
          || existingConcepts.find((ec) => !matchedConceptIds.has(ec.id) && ec.order === conceptOrder);

        let concept;
        if (existingConcept) {
          matchedConceptIds.add(existingConcept.id);
          concept = await prisma.concept.update({
            where: { id: existingConcept.id },
            data: {
              stageId: stage.id,
              name: conceptName,
              slug: conceptSlug,
              order: conceptOrder,
              isPublished: true,
              reqLesson: c.reqLesson !== false,
              reqMCQ: c.reqMCQ !== false,
              reqPractice,
              reqAssignment,
            },
          });
        } else {
          concept = await prisma.concept.create({
            data: {
              stageId: stage.id,
              name: conceptName,
              slug: conceptSlug,
              order: conceptOrder,
              isPublished: true,
              reqLesson: c.reqLesson !== false,
              reqMCQ: c.reqMCQ !== false,
              reqPractice,
              reqAssignment,
            },
          });
        }
        totalConcepts++;
        roleConceptCount++;

        // ── Lesson (upsert by unique conceptId) ──
        const les = c.lesson || {};
        const lessonData = {
          title: les.title || conceptName,
          introduction: pick(les, "introduction"),
          simpleExplanation: pick(les, "simpleExplanation"),
          whyItIsUsed: pick(les, "whyItIsUsed"),
          realWorldAnalogy: pick(les, "realWorldAnalogy", "realWorldExample"),
          syntax: pick(les, "syntax"),
          explanation: pick(les, "explanation", "howItWorks"),
          examples: pick(les, "examples"),
          codeExamples: pick(les, "codeExamples"),
          output: pick(les, "output"),
          stepByStep: pick(les, "stepByStep"),
          keyConcepts: pick(les, "keyConcepts", "importantPoints"),
          memoryTrick: pick(les, "memoryTrick"),
          commonMistakes: pick(les, "commonMistakes"),
          interviewPoints: pick(les, "interviewPoints"),
          summary: pick(les, "summary", "quickRevision"),
          notes: pick(les, "notes"),
          resources: pick(les, "resources"),
          examPoints: pick(les, "examPoints"),
        };
        await prisma.lesson.upsert({
          where: { conceptId: concept.id },
          update: lessonData,
          create: { conceptId: concept.id, ...lessonData },
        });
        totalLessons++;

        // ── MCQs (safe to replace: MCQAttempt references conceptId, not mcqId) ──
        await prisma.mCQ.deleteMany({ where: { conceptId: concept.id } });
        const mcqs = c.mcqs || [];
        for (const mcq of mcqs) {
          let oA: string, oB: string, oC: string, oD: string;
          if (mcq.options && Array.isArray(mcq.options)) {
            oA = s(mcq.options[0]); oB = s(mcq.options[1]); oC = s(mcq.options[2]); oD = s(mcq.options[3] || "None of the above");
          } else {
            oA = s(mcq.optionA); oB = s(mcq.optionB); oC = s(mcq.optionC); oD = s(mcq.optionD || "None of the above");
          }
          await prisma.mCQ.create({
            data: {
              conceptId: concept.id,
              question: s(mcq.question),
              optionA: oA, optionB: oB, optionC: oC, optionD: oD,
              correctAnswer: letter(mcq.correctAnswer),
              explanation: s(mcq.explanation),
              difficulty: mcq.difficulty || "MEDIUM",
            },
          });
          totalMcqs++;
        }

        // ── Practice (update in place to preserve PracticeSubmissions & TestCases) ──
        const prac = c.practice || c.practiceProblem;
        const existingPrac = await prisma.practice.findFirst({ where: { conceptId: concept.id } });
        if (prac && reqPractice) {
          const pracData = {
            title: prac.title || `${conceptName} Practice`,
            description: s(prac.description),
            difficulty: prac.difficulty || "MEDIUM",
            topic: prac.topic || conceptName,
            input: s(prac.input),
            output: s(prac.output),
            examples: s(prac.examples),
            expectedBehavior: s(prac.expectedBehavior || prac.expected || "Correct output"),
            constraints: s(prac.constraints),
            sourceType: prac.sourceType || "NATIVE",
            externalUrl: prac.externalUrl || null,
            isLeetCode: prac.isLeetCode === true,
          };
          if (existingPrac) {
            await prisma.practice.update({ where: { id: existingPrac.id }, data: pracData });
          } else {
            await prisma.practice.create({ data: { conceptId: concept.id, ...pracData } });
          }
          totalPractice++;
        } else if (existingPrac) {
          // Only prune if no student has submitted solutions against it
          const subCount = await prisma.practiceSubmission.count({ where: { practiceId: existingPrac.id } });
          if (subCount === 0) {
            await prisma.practice.delete({ where: { id: existingPrac.id } });
          }
        }

        // ── Assignment (update in place to preserve AssignmentSubmissions) ──
        const asn = c.assignment;
        const existingAsn = await prisma.assignment.findFirst({ where: { conceptId: concept.id } });
        if (asn && reqAssignment) {
          const asnData = {
            title: asn.title || `${conceptName} Assignment`,
            description: s(asn.description),
            instructions: s(asn.instructions),
            requirements: s(asn.requirements),
            expectedResult: s(asn.expectedResult),
            difficulty: asn.difficulty || "MEDIUM",
            submissionType: asn.submissionType || "TEXT",
          };
          if (existingAsn) {
            await prisma.assignment.update({ where: { id: existingAsn.id }, data: asnData });
          } else {
            await prisma.assignment.create({ data: { conceptId: concept.id, ...asnData } });
          }
          totalAssignments++;
        } else if (existingAsn) {
          const subCount = await prisma.assignmentSubmission.count({ where: { assignmentId: existingAsn.id } });
          if (subCount === 0) {
            await prisma.assignment.delete({ where: { id: existingAsn.id } });
          }
        }
      }
    }

    // ── Project (update in place to preserve ProjectSubmissions) ──
    const proj = r.project;
    if (proj) {
      const existingProj = await prisma.project.findFirst({ where: { roleId: role.id } });
      const projData = {
        title: proj.title || `${roleName} Capstone`,
        problemStatement: s(proj.problemStatement || proj.problem),
        objectives: s(proj.objectives),
        requirements: s(proj.requirements),
        technologies: s(proj.technologies),
        tasks: s(proj.tasks),
        expectedOutput: s(proj.expectedOutput || proj.expected),
        submissionRequirements: s(proj.submissionRequirements || proj.subReqs || "GitHub repo link"),
      };
      if (existingProj) {
        await prisma.project.update({ where: { id: existingProj.id }, data: projData });
      } else {
        await prisma.project.create({ data: { roleId: role.id, ...projData } });
      }
      totalProjects++;
    }

    // ── Assessment (upsert by unique roleId to preserve AssessmentAttempts) ──
    const assess = r.assessment;
    if (assess) {
      const assessData = {
        title: assess.title || `${roleName} Assessment`,
        description: s(assess.description),
        passingPercentage: assess.passingPercentage || 70,
      };
      const assessment = await prisma.assessment.upsert({
        where: { roleId: role.id },
        update: assessData,
        create: { roleId: role.id, ...assessData },
      });
      totalAssessments++;

      await prisma.assessmentQuestion.deleteMany({ where: { assessmentId: assessment.id } });
      const questions = assess.questions || [];
      for (const q of questions) {
        let qA: string, qB: string, qC: string, qD: string;
        if (q.options && Array.isArray(q.options)) {
          qA = s(q.options[0]); qB = s(q.options[1]); qC = s(q.options[2]); qD = s(q.options[3] || "None of the above");
        } else {
          qA = s(q.optionA); qB = s(q.optionB); qC = s(q.optionC); qD = s(q.optionD || "None of the above");
        }
        await prisma.assessmentQuestion.create({
          data: {
            assessmentId: assessment.id,
            question: s(q.question),
            optionA: qA, optionB: qB, optionC: qC, optionD: qD,
            correctAnswer: letter(q.correctAnswer || q.answer),
            explanation: s(q.explanation),
          },
        });
      }
    }

    console.log(`  ✅ ${roleName}: ${stages.length} stages, ${roleConceptCount} concepts`);
  }

  // ═══════════════════════════════════════
  // 4. Demo student initial unlock (only if not yet enrolled in SDE)
  // ═══════════════════════════════════════
  const firstRole = await prisma.role.findFirst({
    where: { slug: "software-engineer-sde" },
    include: { stages: { orderBy: { order: "asc" }, include: { concepts: { orderBy: { order: "asc" } } } } },
  });
  if (firstRole?.stages[0]?.concepts[0]) {
    const firstConceptId = firstRole.stages[0].concepts[0].id;
    await prisma.userProgress.upsert({
      where: { userId_conceptId: { userId: student.id, conceptId: firstConceptId } },
      update: {},
      create: { userId: student.id, conceptId: firstConceptId, roleId: firstRole.id, isUnlocked: true, isCompleted: false },
    });
    if (!student.currentRoleId) {
      await prisma.user.update({ where: { id: student.id }, data: { currentRoleId: firstRole.id } });
    }
    console.log(`\n🔓 Demo student enrollment verified for "${firstRole.name}"`);
  }

  await seedAptitude(prisma);
  await seedEvents(prisma);
  await seedJobs(prisma);

  // ═══════════════════════════════════════
  console.log("\n╔══════════════════════════════════════════╗");
  console.log("║        PLACERA SEED COMPLETE             ║");
  console.log("╚══════════════════════════════════════════╝");
  console.log(`  Roles:      ${all.length}`);
  console.log(`  Stages:     ${totalStages}`);
  console.log(`  Concepts:   ${totalConcepts}`);
  console.log(`  Lessons:    ${totalLessons}`);
  console.log(`  MCQs:       ${totalMcqs}`);
  console.log(`  Practice:   ${totalPractice}`);
  console.log(`  Assignments:${totalAssignments}`);
  console.log(`  Projects:   ${totalProjects}`);
  console.log(`  Assessments:${totalAssessments}`);
}

main()
  .catch((e) => {
    console.error("Error during seed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
