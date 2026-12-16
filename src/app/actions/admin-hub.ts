"use server";

import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { revalidatePath } from "next/cache";

async function requireAdmin() {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") throw new Error("Unauthorized");
}

export async function replyDoubtTicketAction(ticketId: number, formData: FormData) {
  await requireAdmin();
  const mentorReply = String(formData.get("mentorReply") || "").trim();
  if (!mentorReply) return;

  await db.doubtTicket.update({
    where: { id: ticketId },
    data: {
      mentorReply,
      status: "ANSWERED",
      answeredAt: new Date(),
    },
  });

  revalidatePath("/admin/doubts");
  revalidatePath("/doubts");
}

export async function createJobPostingAction(formData: FormData) {
  await requireAdmin();
  const company = String(formData.get("company") || "").trim();
  const roleTitle = String(formData.get("roleTitle") || "").trim();
  if (!company || !roleTitle) throw new Error("Company and role title required.");

  const baseSlug = `${company}-${roleTitle}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 50);

  await db.jobPosting.create({
    data: {
      company,
      roleTitle,
      slug: `${baseSlug}-${Math.floor(100 + Math.random() * 899)}`,
      roleSlugMatch: String(formData.get("roleSlugMatch") || "").trim(),
      packageCtc: String(formData.get("packageCtc") || "").trim(),
      location: String(formData.get("location") || "Remote / India").trim(),
      jobType: String(formData.get("jobType") || "FULL_TIME").trim(),
      minReadinessPct: Math.min(100, Math.max(0, Number(formData.get("minReadinessPct")) || 60)),
      skills: String(formData.get("skills") || "").trim(),
      applyUrl: String(formData.get("applyUrl") || "").trim(),
      description: String(formData.get("description") || "").trim(),
      isPublished: true,
    },
  });

  revalidatePath("/admin/jobs");
  revalidatePath("/jobs");
}

export async function deleteJobPostingAction(jobId: number) {
  await requireAdmin();
  await db.jobPosting.delete({ where: { id: jobId } });
  revalidatePath("/admin/jobs");
  revalidatePath("/jobs");
}
