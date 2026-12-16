import { db } from "@/lib/db";
import { format } from "date-fns";
import { revokeCertificateAction, restoreCertificateAction } from "@/app/actions/admin";
import { ShieldAlert, ShieldCheck } from "lucide-react";

export const metadata = {
  title: "Certificates - Admin - PLACERA",
};

export default async function AdminCertificatesPage() {
  const certificates = await db.certificate.findMany({
    include: {
      role: true,
      user: true,
    },
    orderBy: { issueDate: 'desc' }
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Certificates</h1>
        <p className="text-slate-500 mt-1">Manage issued certificates</p>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-slate-50 text-slate-700 border-b border-slate-200">
              <tr>
                <th className="px-6 py-4 font-semibold">Certificate ID</th>
                <th className="px-6 py-4 font-semibold">Student Name</th>
                <th className="px-6 py-4 font-semibold">Role</th>
                <th className="px-6 py-4 font-semibold">Issue Date</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {certificates.length > 0 ? (
                certificates.map((cert) => (
                  <tr key={cert.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4 font-mono text-xs font-medium text-slate-600">
                      {cert.id}
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-medium text-slate-900">{cert.studentName}</div>
                      <div className="text-xs text-slate-500">{cert.user.email}</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-100">
                        {cert.role.name}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-slate-600 text-xs">
                      {format(new Date(cert.issueDate), "MMM d, yyyy")}
                    </td>
                    <td className="px-6 py-4">
                      {cert.isRevoked ? (
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-red-600 bg-red-50 px-2 py-1 rounded-md border border-red-200">
                          <ShieldAlert className="h-3 w-3" /> Revoked
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md border border-emerald-200">
                          <ShieldCheck className="h-3 w-3" /> Valid
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-right">
                      {cert.isRevoked ? (
                        <form action={async () => {
                          "use server";
                          await restoreCertificateAction(cert.id);
                        }}>
                          <button 
                            type="submit"
                            className="text-xs font-medium text-blue-600 hover:text-blue-800 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-md transition-colors"
                          >
                            Restore
                          </button>
                        </form>
                      ) : (
                        <form action={async () => {
                          "use server";
                          await revokeCertificateAction(cert.id);
                        }}>
                          <button 
                            type="submit"
                            className="text-xs font-medium text-red-600 hover:text-red-800 bg-red-50 hover:bg-red-100 px-3 py-1.5 rounded-md transition-colors"
                          >
                            Revoke
                          </button>
                        </form>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center text-slate-500">
                    No certificates issued yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
