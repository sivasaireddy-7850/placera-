"use server";

import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

async function requireAdmin() {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") {
    throw new Error("Unauthorized");
  }
  return user;
}

function slugify(input: string): string {
  return (
    input
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "")
      .slice(0, 60) || `event-${Date.now()}`
  );
}

export async function createCampusEventAction(formData: FormData) {
  await requireAdmin();

  const title = String(formData.get("title") || "").trim();
  const type = String(formData.get("type") || "EVENT").trim().toUpperCase();
  const summary = String(formData.get("summary") || "").trim();
  const details = String(formData.get("details") || "").trim();

  if (!title || !summary) {
    throw new Error("Title and summary are required.");
  }

  let slug = slugify(String(formData.get("slug") || title));
  const exists = await db.campusEvent.findUnique({ where: { slug } });
  if (exists) {
    slug = `${slug}-${Math.floor(1000 + Math.random() * 9000)}`;
  }

  await db.campusEvent.create({
    data: {
      title,
      slug,
      type,
      summary,
      details: details || summary,
      prizePool: String(formData.get("prizePool") || "").trim(),
      eventDate: String(formData.get("eventDate") || "").trim(),
      deadline: String(formData.get("deadline") || "").trim(),
      locationOrMode: String(formData.get("locationOrMode") || "Online / PLACERA Hub").trim(),
      actionUrl: String(formData.get("actionUrl") || "").trim(),
      tags: String(formData.get("tags") || "").trim(),
      isPinned: formData.get("isPinned") === "on",
      isPublished: formData.get("isPublished") === "on",
    },
  });

  revalidatePath("/admin/events");
  revalidatePath("/events");
  revalidatePath("/dashboard");
  revalidatePath("/");
}

export async function updateCampusEventAction(eventId: number, formData: FormData) {
  await requireAdmin();

  await db.campusEvent.update({
    where: { id: eventId },
    data: {
      title: String(formData.get("title") || "").trim(),
      type: String(formData.get("type") || "EVENT").trim().toUpperCase(),
      summary: String(formData.get("summary") || "").trim(),
      details: String(formData.get("details") || "").trim(),
      prizePool: String(formData.get("prizePool") || "").trim(),
      eventDate: String(formData.get("eventDate") || "").trim(),
      deadline: String(formData.get("deadline") || "").trim(),
      locationOrMode: String(formData.get("locationOrMode") || "").trim(),
      actionUrl: String(formData.get("actionUrl") || "").trim(),
      tags: String(formData.get("tags") || "").trim(),
      isPinned: formData.get("isPinned") === "on",
      isPublished: formData.get("isPublished") === "on",
    },
  });

  revalidatePath("/admin/events");
  revalidatePath(`/admin/events/${eventId}`);
  revalidatePath("/events");
  revalidatePath("/dashboard");
  revalidatePath("/");
  redirect("/admin/events");
}

export async function togglePublishEventAction(eventId: number) {
  await requireAdmin();
  const ev = await db.campusEvent.findUnique({ where: { id: eventId } });
  if (!ev) return;
  await db.campusEvent.update({
    where: { id: eventId },
    data: { isPublished: !ev.isPublished },
  });
  revalidatePath("/admin/events");
  revalidatePath("/events");
  revalidatePath("/dashboard");
  revalidatePath("/");
}

export async function togglePinEventAction(eventId: number) {
  await requireAdmin();
  const ev = await db.campusEvent.findUnique({ where: { id: eventId } });
  if (!ev) return;
  await db.campusEvent.update({
    where: { id: eventId },
    data: { isPinned: !ev.isPinned },
  });
  revalidatePath("/admin/events");
  revalidatePath("/events");
  revalidatePath("/dashboard");
  revalidatePath("/");
}

export async function deleteCampusEventAction(eventId: number) {
  await requireAdmin();
  await db.campusEvent.delete({ where: { id: eventId } });
  revalidatePath("/admin/events");
  revalidatePath("/events");
  revalidatePath("/dashboard");
  revalidatePath("/");
}

export async function updateEventRegistrationAction(
  registrationId: number,
  eventId: number,
  formData: FormData
) {
  await requireAdmin();
  const status = String(formData.get("status") || "REGISTERED").toUpperCase();
  const prizeAwarded = String(formData.get("prizeAwarded") || "").trim();

  await db.eventRegistration.update({
    where: { id: registrationId },
    data: { status, prizeAwarded },
  });

  revalidatePath(`/admin/events/${eventId}`);
  revalidatePath("/events");
}
