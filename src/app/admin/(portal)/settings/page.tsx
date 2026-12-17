import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { getIntegrationConfig } from "@/lib/integrations";
import { updateIntegrationSettingsAction } from "@/app/actions/admin-integrations";
import AdminCredentialsForm from "@/components/AdminCredentialsForm";
import { redirect } from "next/navigation";
import {
  Settings,
  Database,
  Users,
  GraduationCap,
  BookOpen,
  Shield,
  Mail,
  Server,
  CheckCircle,
  XCircle,
  AlertCircle,
} from "lucide-react";

export default async function AdminSettingsPage() {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") redirect("/admin/login");

  // Gather platform stats
  const [
    totalStudents,
    totalRoles,
    publishedRoles,
    totalStages,
    totalConcepts,
    totalLessons,
    totalMcqs,
    totalAssignments,
    totalPractice,
    totalProjects,
    totalAssessments,
    totalCertificates,
    revokedCertificates,
  ] = await Promise.all([
    db.user.count({ where: { role: "STUDENT" } }),
    db.role.count(),
    db.role.count({ where: { isPublished: true } }),
    db.stage.count(),
    db.concept.count(),
    db.lesson.count(),
    db.mCQ.count(),
    db.assignment.count(),
    db.practice.count(),
    db.project.count(),
    db.assessment.count(),
    db.certificate.count(),
    db.certificate.count({ where: { isRevoked: true } }),
  ]);

  // Check external service configuration (from .env or Admin IntegrationSettings)
  const cfg = await getIntegrationConfig();
  const dbCfg = await db.integrationSettings.findUnique({ where: { id: 1 } });
  const codeRunnerConfigured = !!process.env.CODE_RUNNER_URL;
  const emailConfigured = cfg.emailConfigured;

  const services = [
    {
      name: "Code Runner",
      description: "Executes student code submissions securely",
      configured: codeRunnerConfigured,
      envVar: "CODE_RUNNER_URL",
      icon: Server,
    },
    {
      name: "Email OTP Delivery (Resend / SMTP)",
      description: "Sends password reset OTPs and UPI unlock notifications",
      configured: emailConfigured,
      envVar: "RESEND_API_KEY or SMTP_HOST",
      icon: Mail,
    },
  ];

  const contentStats = [
    { label: "Roles (Total / Published)", value: `${totalRoles} / ${publishedRoles}`, icon: GraduationCap },
    { label: "Stages", value: totalStages, icon: BookOpen },
    { label: "Concepts", value: totalConcepts, icon: BookOpen },
    { label: "Lessons", value: totalLessons, icon: BookOpen },
    { label: "MCQ Questions", value: totalMcqs, icon: BookOpen },
    { label: "Assignments", value: totalAssignments, icon: BookOpen },
    { label: "Practice Problems", value: totalPractice, icon: BookOpen },
    { label: "Assessments", value: totalAssessments, icon: BookOpen },
  ];

  return (
    <div className="space-y-8 max-w-5xl">
      <div>
        <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
          <Settings className="h-6 w-6 text-slate-500" />
          Platform Settings
        </h1>
        <p className="text-slate-500 text-sm mt-1">
          System overview, private admin credentials, service configuration, and platform statistics.
        </p>
      </div>

      <AdminCredentialsForm currentName={user.name} currentEmail={user.email} />

      {/* External Services */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="bg-slate-50 px-6 py-4 border-b border-slate-200">
          <h2 className="font-bold text-slate-700 flex items-center gap-2">
            <Shield className="h-5 w-5 text-slate-400" />
            External Services
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Configure these by setting environment variables in your <code className="bg-slate-100 px-1 rounded">.env</code> file.
          </p>
        </div>
        <div className="divide-y divide-slate-100">
          {services.map((service) => (
            <div key={service.name} className="px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className={`p-2 rounded-lg ${service.configured ? "bg-green-50" : "bg-amber-50"}`}>
                  <service.icon className={`h-5 w-5 ${service.configured ? "text-green-600" : "text-amber-500"}`} />
                </div>
                <div>
                  <p className="font-semibold text-slate-800 text-sm">{service.name}</p>
                  <p className="text-xs text-slate-500">{service.description}</p>
                  <p className="text-xs text-slate-400 mt-0.5 font-mono">{service.envVar}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {service.configured ? (
                  <span className="flex items-center gap-1 text-green-600 text-xs font-semibold bg-green-50 px-2.5 py-1 rounded-full">
                    <CheckCircle className="h-3.5 w-3.5" />
                    Configured
                  </span>
                ) : (
                  <span className="flex items-center gap-1 text-amber-600 text-xs font-semibold bg-amber-50 px-2.5 py-1 rounded-full">
                    <AlertCircle className="h-3.5 w-3.5" />
                    Not configured
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Integration Configuration Form */}
        <form action={updateIntegrationSettingsAction} className="p-6 bg-slate-50/70 border-t border-slate-200 space-y-5">
          <div>
            <h3 className="text-sm font-bold text-slate-900">
              Configure Email OTP Delivery (Gmail SMTP or Resend)
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Enter your Resend API Key or Gmail SMTP App Password so forgot-password OTP codes and payment unlock alerts deliver automatically.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Resend API Key (Option A)</label>
              <input
                type="password"
                name="resendApiKey"
                placeholder={dbCfg?.resendApiKey ? "•••••••• (Saved - leave blank to keep)" : "re_..."}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs bg-white font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">From Email Address</label>
              <input
                type="email"
                name="emailFrom"
                defaultValue={dbCfg?.emailFrom || ""}
                placeholder="placera@yourdomain.com or your Gmail"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">SMTP Host (Option B - e.g. smtp.gmail.com)</label>
              <input
                type="text"
                name="smtpHost"
                defaultValue={dbCfg?.smtpHost || ""}
                placeholder="smtp.gmail.com"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs bg-white"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">SMTP Port</label>
              <input
                type="number"
                name="smtpPort"
                defaultValue={dbCfg?.smtpPort || 587}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs bg-white"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">SMTP Username</label>
              <input
                type="text"
                name="smtpUser"
                defaultValue={dbCfg?.smtpUser || ""}
                placeholder="yourgmail@gmail.com"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs bg-white"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">SMTP Password / Gmail App Password</label>
              <input
                type="password"
                name="smtpPass"
                placeholder={dbCfg?.smtpPass ? "•••••••• (Saved - leave blank to keep)" : "16-char App Password"}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs bg-white"
              />
            </div>
          </div>

          <button
            type="submit"
            className="px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold"
          >
            Save Email Settings
          </button>
        </form>
      </div>

      {/* Platform Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* User Stats */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="bg-slate-50 px-6 py-4 border-b border-slate-200">
            <h2 className="font-bold text-slate-700 flex items-center gap-2">
              <Users className="h-5 w-5 text-slate-400" />
              User Statistics
            </h2>
          </div>
          <div className="p-6 space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-600">Total Students</span>
              <span className="font-bold text-slate-800">{totalStudents}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-600">Certificates Issued</span>
              <span className="font-bold text-slate-800">{totalCertificates}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-600">Certificates Revoked</span>
              <span className="font-bold text-red-600">{revokedCertificates}</span>
            </div>
          </div>
        </div>

        {/* Content Stats */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="bg-slate-50 px-6 py-4 border-b border-slate-200">
            <h2 className="font-bold text-slate-700 flex items-center gap-2">
              <Database className="h-5 w-5 text-slate-400" />
              Content Statistics
            </h2>
          </div>
          <div className="p-6 space-y-3">
            {contentStats.map((stat) => (
              <div key={stat.label} className="flex justify-between items-center">
                <span className="text-sm text-slate-600">{stat.label}</span>
                <span className="font-bold text-slate-800">{stat.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* System Info */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="bg-slate-50 px-6 py-4 border-b border-slate-200">
          <h2 className="font-bold text-slate-700 flex items-center gap-2">
            <Server className="h-5 w-5 text-slate-400" />
            System Information
          </h2>
        </div>
        <div className="p-6 space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-sm text-slate-600">Platform</span>
            <span className="text-sm font-mono text-slate-700">PLACERA v1.0</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-slate-600">Framework</span>
            <span className="text-sm font-mono text-slate-700">Next.js 14 (App Router)</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-slate-600">Database</span>
            <span className="text-sm font-mono text-slate-700">PostgreSQL / Neon (Prisma ORM)</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-slate-600">Authentication</span>
            <span className="text-sm font-mono text-slate-700">JWT (httpOnly cookie)</span>
          </div>
        </div>
      </div>
    </div>
  );
}
