"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Camera,
  CheckCircle2,
  Code2,
  Download,
  ExternalLink,
  FileText,
  FolderKanban,
  GraduationCap,
  Home,
  Loader2,
  Plus,
  Save,
  ScanFace,
  Trash2,
  UploadCloud,
  User as UserIcon,
} from "lucide-react";

export interface StudentProjectEntry {
  id: string;
  title: string;
  techStack: string;
  url: string;
  description: string;
}

export interface CodingPlatformEntry {
  platform: string;
  url: string;
}

export interface ProfileData {
  avatarData: string;
  firstName: string;
  lastName: string;
  certificateName: string;
  gender: string;
  phone: string;
  whatsappNumber: string;
  preferredLanguage: string;
  dateOfBirth: string;
  linkedinUrl: string;
  githubUrl: string;
  leetcodeUrl: string;
  codechefUrl: string;
  hackerrankUrl: string;
  portfolioUrl: string;
  tenthSchool: string;
  tenthBoard: string;
  tenthYear: string;
  tenthPercentage: string;
  interCollege: string;
  interBoard: string;
  interYear: string;
  interPercentage: string;
  collegeName: string;
  degreeBranch: string;
  graduationYear: string;
  cgpa: string;
  workExperience: string;
  achievements: string;
  guardianName: string;
  guardianRelation: string;
  guardianOccupation: string;
  guardianPhone: string;
  guardianEmail: string;
  addressLine1: string;
  addressLine2: string;
  cityStatePin: string;
  projectsJson: string;
  codingProfilesJson: string;
  resumeFileName: string;
  resumeData: string;
}

const CODING_PLATFORM_OPTIONS = [
  "LeetCode",
  "HackerRank",
  "CodeChef",
  "Codeforces",
  "GeeksforGeeks",
  "InterviewBit",
  "Other Platform",
];

function resizeImageToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxSide = 320;
        const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        if (!ctx) return reject(new Error("Canvas unavailable"));
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL("image/jpeg", 0.85));
      };
      img.onerror = () => reject(new Error("Invalid image file"));
      img.src = String(reader.result);
    };
    reader.onerror = () => reject(new Error("Unable to read image"));
    reader.readAsDataURL(file);
  });
}

function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("Unable to read file"));
    reader.readAsDataURL(file);
  });
}

function parseJsonArray<T>(raw: string | undefined, fallback: T[]): T[] {
  if (!raw) return fallback;
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

export default function StudentProfileEditor({
  initialName,
  initialEmail,
  initialProfile,
  biometricNode,
}: {
  initialName: string;
  initialEmail: string;
  initialProfile: ProfileData;
  biometricNode?: React.ReactNode;
}) {
  const router = useRouter();
  const [form, setForm] = useState<ProfileData>(() => {
    const parts = initialName.trim().split(/\s+/);
    return {
      ...initialProfile,
      firstName: initialProfile.firstName || parts[0] || "",
      lastName: initialProfile.lastName || parts.slice(1).join(" ") || "",
      certificateName: initialProfile.certificateName || initialName,
    };
  });

  const [codingProfiles, setCodingProfiles] = useState<CodingPlatformEntry[]>(() => {
    const stored = parseJsonArray<CodingPlatformEntry>(initialProfile.codingProfilesJson, []);
    if (stored.length > 0) return stored;
    const legacy: CodingPlatformEntry[] = [];
    if (initialProfile.leetcodeUrl) legacy.push({ platform: "LeetCode", url: initialProfile.leetcodeUrl });
    if (initialProfile.codechefUrl) legacy.push({ platform: "CodeChef", url: initialProfile.codechefUrl });
    if (initialProfile.hackerrankUrl) legacy.push({ platform: "HackerRank", url: initialProfile.hackerrankUrl });
    return legacy;
  });
  const [newPlatform, setNewPlatform] = useState("LeetCode");
  const [newPlatformUrl, setNewPlatformUrl] = useState("");

  const [projects, setProjects] = useState<StudentProjectEntry[]>(() =>
    parseJsonArray<StudentProjectEntry>(initialProfile.projectsJson, [])
  );
  const [projTitle, setProjTitle] = useState("");
  const [projTech, setProjTech] = useState("");
  const [projUrl, setProjUrl] = useState("");
  const [projDesc, setProjDesc] = useState("");

  const [activeSection, setActiveSection] = useState<
    "basic" | "education" | "projects" | "guardian" | "resume" | "faceid"
  >("basic");
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const basicDone = Boolean(form.firstName && form.certificateName && form.phone && form.githubUrl);
  const educationDone = Boolean(form.tenthSchool && form.interCollege && form.collegeName && form.degreeBranch);
  const projectsDone = projects.length > 0 || Boolean(form.workExperience);
  const guardianDone = Boolean(form.guardianName && form.guardianPhone && form.addressLine1);
  const resumeDone = Boolean(form.resumeFileName);

  const sectionsDone = [basicDone, educationDone, projectsDone, guardianDone, resumeDone].filter(Boolean).length;
  const completionPct = Math.round((sectionsDone / 5) * 100);

  async function handlePhotoUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setStatus(null);
    try {
      const compactDataUrl = await resizeImageToDataUrl(file);
      setForm((prev) => ({ ...prev, avatarData: compactDataUrl }));
      setSaving(true);
      const res = await fetch("/api/profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ avatarData: compactDataUrl }),
      });
      setSaving(false);
      if (res.ok) {
        setStatus({ type: "ok", text: "Profile photo updated across your account!" });
        router.refresh();
      } else {
        const d = await res.json();
        setStatus({ type: "err", text: d.error || "Could not save photo." });
      }
    } catch (err: any) {
      setSaving(false);
      setStatus({ type: "err", text: err?.message || "Invalid image." });
    }
  }

  async function removePhoto() {
    setSaving(true);
    const res = await fetch("/api/profile", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ avatarData: "" }),
    });
    setSaving(false);
    if (res.ok) {
      setForm((prev) => ({ ...prev, avatarData: "" }));
      setStatus({ type: "ok", text: "Profile photo removed." });
      router.refresh();
    }
  }

  async function handleResumeUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 1_800_000) {
      setStatus({ type: "err", text: "Resume file must be under 1.8 MB (PDF/DOC/DOCX)." });
      return;
    }
    setStatus(null);
    try {
      const dataUrl = await fileToDataUrl(file);
      setForm((prev) => ({ ...prev, resumeFileName: file.name, resumeData: dataUrl }));
      setSaving(true);
      const res = await fetch("/api/profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resumeFileName: file.name, resumeData: dataUrl }),
      });
      setSaving(false);
      if (res.ok) {
        setStatus({ type: "ok", text: `Resume "${file.name}" uploaded successfully!` });
        router.refresh();
      } else {
        const d = await res.json();
        setStatus({ type: "err", text: d.error || "Failed to upload resume." });
      }
    } catch {
      setSaving(false);
      setStatus({ type: "err", text: "Could not read selected file." });
    }
  }

  function addCodingPlatform() {
    const cleanUrl = newPlatformUrl.trim();
    if (!cleanUrl) return;
    setCodingProfiles((prev) => {
      const withoutSame = prev.filter((item) => item.platform !== newPlatform);
      return [...withoutSame, { platform: newPlatform, url: cleanUrl }];
    });
    setNewPlatformUrl("");
  }

  function addProjectEntry() {
    if (!projTitle.trim()) return;
    setProjects((prev) => [
      ...prev,
      {
        id: `${Date.now()}`,
        title: projTitle.trim(),
        techStack: projTech.trim(),
        url: projUrl.trim(),
        description: projDesc.trim(),
      },
    ]);
    setProjTitle("");
    setProjTech("");
    setProjUrl("");
    setProjDesc("");
  }

  async function handleSaveProfile(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setStatus(null);

    const payload: ProfileData = {
      ...form,
      projectsJson: JSON.stringify(projects),
      codingProfilesJson: JSON.stringify(codingProfiles),
    };

    const res = await fetch("/api/profile", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    setSaving(false);
    if (!res.ok) {
      setStatus({ type: "err", text: data.error || "Failed to save profile." });
      return;
    }
    setStatus({ type: "ok", text: "All profile details saved cleanly!" });
    router.refresh();
  }

  const update = (key: keyof ProfileData, value: string) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const navSteps = [
    { id: "basic", label: "Basic Info & Coding Link", icon: UserIcon, done: basicDone },
    { id: "education", label: "10th, Inter & Degree", icon: GraduationCap, done: educationDone },
    { id: "projects", label: "Projects & Experience", icon: FolderKanban, done: projectsDone },
    { id: "guardian", label: "Parent / Guardian & Address", icon: Home, done: guardianDone },
    { id: "resume", label: "Resume Upload", icon: FileText, done: resumeDone },
    { id: "faceid", label: "Face ID Authentication", icon: ScanFace, done: true },
  ] as const;

  return (
    <div className="space-y-6">
      {/* Top Profile Photo & Progress Banner */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-5">
          <div className="relative">
            {form.avatarData ? (
              <img
                src={form.avatarData}
                alt="Student Profile Photo"
                className="w-20 h-20 rounded-full object-cover ring-4 ring-primary-50 border border-slate-200"
              />
            ) : (
              <div className="w-20 h-20 rounded-full bg-primary-50 text-primary-600 flex items-center justify-center ring-4 ring-slate-100">
                <UserIcon className="w-9 h-9" />
              </div>
            )}
            <label
              className="absolute bottom-0 right-0 w-7 h-7 rounded-full bg-slate-900 hover:bg-primary-600 text-white flex items-center justify-center cursor-pointer shadow-md transition-colors"
              title="Upload profile photo"
            >
              <Camera className="w-3.5 h-3.5" />
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={handlePhotoUpload}
                className="hidden"
              />
            </label>
          </div>

          <div className="space-y-1">
            <h2 className="text-xl font-black text-slate-900">
              {`${form.firstName} ${form.lastName}`.trim() || initialName}
            </h2>
            <p className="text-xs text-slate-500">{initialEmail}</p>
            <div className="flex items-center gap-3 pt-0.5">
              <label className="text-xs font-bold text-primary-600 hover:underline cursor-pointer">
                {form.avatarData ? "Change Photo" : "Upload Photo"}
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={handlePhotoUpload}
                  className="hidden"
                />
              </label>
              {form.avatarData && (
                <button
                  type="button"
                  onClick={removePhoto}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-red-600 hover:underline"
                >
                  <Trash2 className="w-3 h-3" />
                  Remove
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="min-w-[240px] bg-slate-50 rounded-xl p-4 border border-slate-200">
          <div className="flex items-center justify-between text-xs font-bold text-slate-700 mb-1.5">
            <span>Profile Completeness</span>
            <span className="text-primary-700">{completionPct}%</span>
          </div>
          <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-primary-600 rounded-full transition-all"
              style={{ width: `${completionPct}%` }}
            />
          </div>
          <p className="text-[11px] text-slate-500 mt-1.5">
            {sectionsDone}/5 career profile sections completed
          </p>
        </div>
      </div>

      {status && (
        <div
          className={`p-3.5 rounded-xl border text-xs font-semibold flex items-center gap-2 ${
            status.type === "ok"
              ? "bg-emerald-50 border-emerald-200 text-emerald-800"
              : "bg-red-50 border-red-200 text-red-700"
          }`}
        >
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{status.text}</span>
        </div>
      )}

      {/* Left Stepper Navigation + Right Detail Form (CCBP Edit-Profile inspired clean layout) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <aside className="lg:col-span-4 bg-white rounded-2xl border border-slate-200 p-3 shadow-sm space-y-1">
          <p className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-slate-400">
            Student Profile &amp; Security
          </p>
          {navSteps.map((step) => {
            const Icon = step.icon;
            const active = activeSection === step.id;
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => setActiveSection(step.id)}
                className={`w-full flex items-center justify-between gap-3 px-3.5 py-3 rounded-xl text-left transition-all ${
                  active
                    ? "bg-slate-900 text-white shadow-sm"
                    : "text-slate-700 hover:bg-slate-50"
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      active ? "text-sky-400" : "text-slate-400"
                    }`}
                  />
                  <span className="text-xs font-bold truncate">{step.label}</span>
                </div>
                {step.id !== "faceid" && (
                  <span
                    className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                      step.done ? "bg-emerald-500" : active ? "bg-slate-600" : "bg-slate-200"
                    }`}
                  />
                )}
              </button>
            );
          })}
        </aside>

        <div className="lg:col-span-8 space-y-6">
          {activeSection === "faceid" ? (
            <div className="space-y-4">{biometricNode}</div>
          ) : (
            <form
              onSubmit={handleSaveProfile}
              className="bg-white rounded-2xl border border-slate-200 p-6 md:p-7 shadow-sm space-y-6"
            >
              {/* 1. BASIC INFO & PREFERRED CODING PLATFORMS */}
              {activeSection === "basic" && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-extrabold text-slate-900">
                      Basic Details &amp; Preferred Coding Platform
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Enter your full legal name for certificates, contact details, and your preferred coding platform links.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">First Name</label>
                      <input
                        type="text"
                        value={form.firstName}
                        onChange={(e) => update("firstName", e.target.value)}
                        className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Last Name / Surname</label>
                      <input
                        type="text"
                        value={form.lastName}
                        onChange={(e) => update("lastName", e.target.value)}
                        className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Full Name on Certificates
                      </label>
                      <input
                        type="text"
                        value={form.certificateName}
                        onChange={(e) => update("certificateName", e.target.value)}
                        placeholder="Exact full name to print on PLACERA certificates"
                        className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Gender</label>
                      <select
                        value={form.gender}
                        onChange={(e) => update("gender", e.target.value)}
                        className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm bg-white"
                      >
                        <option value="">Select Gender</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Date of Birth</label>
                      <input
                        type="date"
                        value={form.dateOfBirth}
                        onChange={(e) => update("dateOfBirth", e.target.value)}
                        className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Phone / WhatsApp Number</label>
                      <input
                        type="text"
                        value={form.phone}
                        onChange={(e) => update("phone", e.target.value)}
                        placeholder="+91 9876543210"
                        className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Preferred Language</label>
                      <select
                        value={form.preferredLanguage}
                        onChange={(e) => update("preferredLanguage", e.target.value)}
                        className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm bg-white"
                      >
                        <option value="English">English</option>
                        <option value="Telugu">Telugu</option>
                        <option value="Hindi">Hindi</option>
                        <option value="Tamil">Tamil</option>
                        <option value="Kannada">Kannada</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">GitHub URL</label>
                      <input
                        type="url"
                        value={form.githubUrl}
                        onChange={(e) => update("githubUrl", e.target.value)}
                        placeholder="https://github.com/username"
                        className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">LinkedIn URL</label>
                      <input
                        type="url"
                        value={form.linkedinUrl}
                        onChange={(e) => update("linkedinUrl", e.target.value)}
                        placeholder="https://linkedin.com/in/username"
                        className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                      />
                    </div>
                  </div>

                  {/* Clean Preferred Coding Platform Picker */}
                  <div className="pt-4 border-t border-slate-100 space-y-3">
                    <div>
                      <h4 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
                        <Code2 className="w-4 h-4 text-primary-600" />
                        Preferred Coding Platform Link
                      </h4>
                      <p className="text-xs text-slate-500">
                        Choose whichever coding platform you actively use and paste your profile URL.
                      </p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-2">
                      <select
                        value={newPlatform}
                        onChange={(e) => setNewPlatform(e.target.value)}
                        className="sm:w-44 rounded-xl border border-slate-300 px-3 py-2 text-xs font-bold bg-white"
                      >
                        {CODING_PLATFORM_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                      <input
                        type="url"
                        value={newPlatformUrl}
                        onChange={(e) => setNewPlatformUrl(e.target.value)}
                        placeholder="Paste your preferred coding profile URL (https://...)"
                        className="flex-1 rounded-xl border border-slate-300 px-3 py-2 text-xs"
                      />
                      <button
                        type="button"
                        onClick={addCodingPlatform}
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold shrink-0"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        Add
                      </button>
                    </div>

                    {codingProfiles.length > 0 && (
                      <div className="space-y-2">
                        {codingProfiles.map((cp) => (
                          <div
                            key={cp.platform}
                            className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200"
                          >
                            <div className="min-w-0">
                              <span className="text-xs font-extrabold text-slate-900">{cp.platform}</span>
                              <a
                                href={cp.url}
                                target="_blank"
                                rel="noreferrer"
                                className="block text-xs text-primary-600 hover:underline truncate"
                              >
                                {cp.url}
                              </a>
                            </div>
                            <button
                              type="button"
                              onClick={() =>
                                setCodingProfiles((prev) => prev.filter((x) => x.platform !== cp.platform))
                              }
                              className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* 2. EDUCATION DETAILS: 10TH, INTERMEDIATE & DEGREE */}
              {activeSection === "education" && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-extrabold text-slate-900">
                      Education Details (10th, Intermediate &amp; Degree)
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Keep your complete academic record ready for campus placement verification.
                    </p>
                  </div>

                  {/* 10th / SSC */}
                  <div className="p-4 rounded-2xl bg-slate-50/70 border border-slate-200 space-y-3">
                    <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
                      10th Class / SSC Details
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div className="md:col-span-2">
                        <label className="block text-xs font-bold text-slate-700 mb-1">10th School Name</label>
                        <input
                          type="text"
                          value={form.tenthSchool}
                          onChange={(e) => update("tenthSchool", e.target.value)}
                          placeholder="Where did you study 10th class?"
                          className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">Board</label>
                        <select
                          value={form.tenthBoard}
                          onChange={(e) => update("tenthBoard", e.target.value)}
                          className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                        >
                          <option value="">Select Board</option>
                          <option value="SSC / State Board">SSC / State Board</option>
                          <option value="CBSE">CBSE</option>
                          <option value="ICSE">ICSE</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1">Year Passed</label>
                          <input
                            type="text"
                            value={form.tenthYear}
                            onChange={(e) => update("tenthYear", e.target.value)}
                            placeholder="2020"
                            className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1">Marks / % / GPA</label>
                          <input
                            type="text"
                            value={form.tenthPercentage}
                            onChange={(e) => update("tenthPercentage", e.target.value)}
                            placeholder="94% / 9.8 GPA"
                            className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Intermediate / 12th / Diploma */}
                  <div className="p-4 rounded-2xl bg-slate-50/70 border border-slate-200 space-y-3">
                    <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
                      Intermediate / 12th / Diploma Details
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div className="md:col-span-2">
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Intermediate / Junior College Name
                        </label>
                        <input
                          type="text"
                          value={form.interCollege}
                          onChange={(e) => update("interCollege", e.target.value)}
                          placeholder="Where did you study Intermediate / 12th / Diploma?"
                          className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">Stream / Board</label>
                        <input
                          type="text"
                          value={form.interBoard}
                          onChange={(e) => update("interBoard", e.target.value)}
                          placeholder="e.g. MPC / BiPC / Diploma / CBSE"
                          className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1">Year Passed</label>
                          <input
                            type="text"
                            value={form.interYear}
                            onChange={(e) => update("interYear", e.target.value)}
                            placeholder="2022"
                            className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1">Marks / %</label>
                          <input
                            type="text"
                            value={form.interPercentage}
                            onChange={(e) => update("interPercentage", e.target.value)}
                            placeholder="92.5% / 925"
                            className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Undergraduate / Degree */}
                  <div className="p-4 rounded-2xl bg-slate-50/70 border border-slate-200 space-y-3">
                    <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
                      Graduation / Degree College Details
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div className="md:col-span-2">
                        <label className="block text-xs font-bold text-slate-700 mb-1">College / University</label>
                        <input
                          type="text"
                          value={form.collegeName}
                          onChange={(e) => update("collegeName", e.target.value)}
                          placeholder="e.g. Prathyusha Engineering College"
                          className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">Degree &amp; Branch</label>
                        <input
                          type="text"
                          value={form.degreeBranch}
                          onChange={(e) => update("degreeBranch", e.target.value)}
                          placeholder="e.g. B.Tech Computer Science"
                          className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1">Grad Year</label>
                          <input
                            type="text"
                            value={form.graduationYear}
                            onChange={(e) => update("graduationYear", e.target.value)}
                            placeholder="2026"
                            className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1">CGPA / %</label>
                          <input
                            type="text"
                            value={form.cgpa}
                            onChange={(e) => update("cgpa", e.target.value)}
                            placeholder="8.6 CGPA"
                            className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* 3. PROJECT DETAILS & WORK EXPERIENCE */}
              {activeSection === "projects" && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-extrabold text-slate-900">
                      Projects, Internships &amp; Achievements
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Add your personal projects with tech stack, live/GitHub link, and impact summary.
                    </p>
                  </div>

                  {/* Structured Project Builder */}
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                    <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
                      Add a Project
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <input
                        type="text"
                        value={projTitle}
                        onChange={(e) => setProjTitle(e.target.value)}
                        placeholder="Project Title (e.g. AI Resume Screener)"
                        className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                      />
                      <input
                        type="text"
                        value={projTech}
                        onChange={(e) => setProjTech(e.target.value)}
                        placeholder="Tech Stack (e.g. Next.js, Python, Prisma)"
                        className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                      />
                      <input
                        type="url"
                        value={projUrl}
                        onChange={(e) => setProjUrl(e.target.value)}
                        placeholder="GitHub / Live Demo URL (https://...)"
                        className="md:col-span-2 rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                      />
                      <textarea
                        rows={2}
                        value={projDesc}
                        onChange={(e) => setProjDesc(e.target.value)}
                        placeholder="Short description of what you built and measurable results..."
                        className="md:col-span-2 rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={addProjectEntry}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      Add Project to Profile
                    </button>
                  </div>

                  {projects.length > 0 && (
                    <div className="space-y-3">
                      {projects.map((p) => (
                        <div
                          key={p.id}
                          className="p-4 rounded-xl border border-slate-200 bg-white flex items-start justify-between gap-4"
                        >
                          <div className="space-y-1 min-w-0">
                            <h5 className="font-bold text-slate-900 text-sm">{p.title}</h5>
                            {p.techStack && (
                              <p className="text-xs font-semibold text-primary-600">{p.techStack}</p>
                            )}
                            {p.description && <p className="text-xs text-slate-600">{p.description}</p>}
                            {p.url && (
                              <a
                                href={p.url}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1 text-xs font-semibold text-sky-600 hover:underline pt-1"
                              >
                                View Link <ExternalLink className="w-3 h-3" />
                              </a>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() => setProjects((prev) => prev.filter((item) => item.id !== p.id))}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="space-y-3 pt-2 border-t border-slate-100">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Work Experience / Internships
                      </label>
                      <textarea
                        rows={3}
                        value={form.workExperience}
                        onChange={(e) => update("workExperience", e.target.value)}
                        placeholder="List internships, freelance work, or campus roles..."
                        className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Achievements, Hackathons &amp; Certifications
                      </label>
                      <textarea
                        rows={3}
                        value={form.achievements}
                        onChange={(e) => update("achievements", e.target.value)}
                        placeholder="Smart India Hackathon finalist, AWS Certified, etc."
                        className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* 4. PARENT / GUARDIAN & ADDRESS */}
              {activeSection === "guardian" && (
                <div className="space-y-5">
                  <div>
                    <h3 className="text-lg font-extrabold text-slate-900">
                      Parent / Guardian &amp; Current Address
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Parent or guardian details and address for certificates, rewards, and emergency contact.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Parent / Guardian Name</label>
                      <input
                        type="text"
                        value={form.guardianName}
                        onChange={(e) => update("guardianName", e.target.value)}
                        className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Relation</label>
                      <select
                        value={form.guardianRelation}
                        onChange={(e) => update("guardianRelation", e.target.value)}
                        className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm bg-white"
                      >
                        <option value="">Select</option>
                        <option value="Father">Father</option>
                        <option value="Mother">Mother</option>
                        <option value="Guardian">Guardian</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Occupation</label>
                      <input
                        type="text"
                        value={form.guardianOccupation}
                        onChange={(e) => update("guardianOccupation", e.target.value)}
                        className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Guardian Phone / WhatsApp</label>
                      <input
                        type="text"
                        value={form.guardianPhone}
                        onChange={(e) => update("guardianPhone", e.target.value)}
                        className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-xs font-bold text-slate-700 mb-1">Guardian Email</label>
                      <input
                        type="email"
                        value={form.guardianEmail}
                        onChange={(e) => update("guardianEmail", e.target.value)}
                        className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-xs font-bold text-slate-700 mb-1">Address Line 1</label>
                      <input
                        type="text"
                        value={form.addressLine1}
                        onChange={(e) => update("addressLine1", e.target.value)}
                        placeholder="House No / Hostel / Street"
                        className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-xs font-bold text-slate-700 mb-1">Address Line 2 (Optional)</label>
                      <input
                        type="text"
                        value={form.addressLine2}
                        onChange={(e) => update("addressLine2", e.target.value)}
                        placeholder="Area / College Campus"
                        className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-xs font-bold text-slate-700 mb-1">City, State &amp; Pincode</label>
                      <input
                        type="text"
                        value={form.cityStatePin}
                        onChange={(e) => update("cityStatePin", e.target.value)}
                        placeholder="Hyderabad, Telangana - 500001"
                        className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* 5. RESUME UPLOAD */}
              {activeSection === "resume" && (
                <div className="space-y-5">
                  <div>
                    <h3 className="text-lg font-extrabold text-slate-900">Resume Upload &amp; ATS Readiness</h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Upload your latest PDF, DOC, or DOCX resume (up to 1.8 MB) to store in your profile.
                    </p>
                  </div>

                  <label className="block border-2 border-dashed border-slate-300 hover:border-primary-500 rounded-2xl p-8 text-center cursor-pointer bg-slate-50/70 hover:bg-primary-50/30 transition-all">
                    <UploadCloud className="w-10 h-10 text-primary-600 mx-auto mb-3" />
                    <p className="text-sm font-extrabold text-slate-900">
                      Click to upload your updated Resume
                    </p>
                    <p className="text-xs text-slate-500 mt-1">PDF, DOC, DOCX up to 1.8 MB</p>
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx,application/pdf"
                      onChange={handleResumeUpload}
                      className="hidden"
                    />
                  </label>

                  {form.resumeFileName && (
                    <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <FileText className="w-5 h-5 text-emerald-700 shrink-0" />
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-emerald-950 truncate">{form.resumeFileName}</p>
                          <p className="text-[11px] text-emerald-700">Stored securely in your profile</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {form.resumeData && (
                          <a
                            href={form.resumeData}
                            download={form.resumeFileName}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white border border-emerald-300 text-xs font-bold text-emerald-800 hover:bg-emerald-100"
                          >
                            <Download className="w-3.5 h-3.5" />
                            Download
                          </a>
                        )}
                        <Link
                          href="/ats-checker"
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-bold hover:bg-slate-800"
                        >
                          Run ATS Check &rarr;
                        </Link>
                      </div>
                    </div>
                  )}
                </div>
              )}

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                <p className="text-xs text-slate-500">
                  Tip: Click <strong>Save All Profile Details</strong> after editing any tab.
                </p>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-sm font-bold shadow-sm disabled:opacity-50"
                >
                  {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                  Save All Profile Details
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
