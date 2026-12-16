import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import NotebookClient from "@/components/NotebookClient";

export const dynamic = "force-dynamic";

export default async function StudentNotebookPage() {
  const user = await getCurrentUser();
  if (!user) return null;

  const notes = await db.studyNote.findMany({
    where: { userId: user.id },
    orderBy: [{ isPinned: "desc" }, { updatedAt: "desc" }],
  });

  return (
    <div className="flex-1 flex flex-col h-full w-full overflow-hidden">
      <NotebookClient initialNotes={notes} />
    </div>
  );
}
