import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import Link from "next/link";
import { ExternalLink, CheckCircle } from "lucide-react";

export default async function PracticePage() {
  const user = await getCurrentUser();
  if (!user || !user.currentRoleId) return (
    <div className="p-8">Please select a role to view practice problems.</div>
  );

  const role = await db.role.findUnique({
    where: { id: user.currentRoleId },
    include: {
      stages: {
        include: {
          concepts: {
            include: {
              practice: true
            }
          }
        }
      }
    }
  });

  if (!role) return null;

  const submissions = await db.practiceSubmission.findMany({
    where: { userId: user.id }
  });
  const submittedPracticeIds = new Set(submissions.map(s => s.practiceId));

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-8 text-primary-600">Practice Problems: {role.name}</h1>
      
      <div className="space-y-8">
        {role.stages.map((stage: any) => (
          <div key={stage.id} className="space-y-6">
            {stage.concepts.map((concept: any) => {
              if (!concept.practice || concept.practice.length === 0) return null;
              
              return (
                <div key={concept.id} className="bg-white rounded-xl shadow-sm border overflow-hidden">
                  <div className="bg-gray-50 px-6 py-4 border-b">
                    <h2 className="text-xl font-bold">{concept.name}</h2>
                  </div>
                  <div className="divide-y">
                    {concept.practice.map((practice: any) => {
                      const isCompleted = submittedPracticeIds.has(practice.id);
                      return (
                        <div key={practice.id} className="p-6 flex items-center justify-between hover:bg-gray-50 transition-colors">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h3 className="font-semibold text-lg">{practice.title}</h3>
                              <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                                practice.difficulty === 'EASY' ? 'bg-green-100 text-green-700' :
                                practice.difficulty === 'MEDIUM' ? 'bg-yellow-100 text-yellow-700' :
                                'bg-red-100 text-red-700'
                              }`}>
                                {practice.difficulty}
                              </span>
                              {isCompleted && (
                                <span className="flex items-center gap-1 text-green-600 text-sm font-medium">
                                  <CheckCircle size={16} /> Completed
                                </span>
                              )}
                            </div>
                            {practice.sourceType === "EXTERNAL_RESOURCE" && practice.externalUrl ? (
                              <p className="text-gray-500 text-sm">External practice resource</p>
                            ) : (
                              <p className="text-gray-600 text-sm">{practice.description}</p>
                            )}
                          </div>
                          
                          <div className="ml-6 flex-shrink-0">
                            {practice.sourceType === "EXTERNAL_RESOURCE" && practice.externalUrl ? (
                              <a 
                                href={practice.externalUrl} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 bg-gray-900 text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors"
                              >
                                Open resource <ExternalLink size={16} />
                              </a>
                            ) : (
                              <Link
                                href={`/learning/${role.slug}/${concept.slug}`}
                                className="bg-primary-50 text-primary-600 px-4 py-2 rounded-lg font-medium hover:bg-primary-100 transition-colors border border-primary-200"
                              >
                                View Problem
                              </Link>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
