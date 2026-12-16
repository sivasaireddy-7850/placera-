import { db } from "@/lib/db";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RolesBrowser from "@/components/RolesBrowser";

export const dynamic = "force-dynamic";

export default async function RolesPage() {
  // Fetch only published roles sorted alphabetically
  const roles = await db.role.findMany({
    where: { isPublished: true },
    select: {
      id: true,
      name: true,
      slug: true,
      category: true,
      description: true,
      difficulty: true,
      estimatedTime: true,
      skills: true,
      priceInr: true,
    },
    orderBy: { name: "asc" },
  });

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-10 text-center md:text-left">
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight sm:text-4xl">
            Choose Your Placement Roadmap
          </h1>
          <p className="mt-3 max-w-2xl text-lg text-slate-500">
            Browse our list of exactly 30 specialized roles. Each contains stages, lessons, coding exercises, projects, and a final assessment.
          </p>
        </div>

        <RolesBrowser initialRoles={roles} />
      </main>

      <Footer />
    </div>
  );
}
