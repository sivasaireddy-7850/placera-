"use client";

import { useState } from "react";
import Link from "next/link";
import { loginAdminAction } from "@/app/actions/auth";
import PlaceraLogo from "@/components/PlaceraLogo";

export default function AdminLoginPage() {
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const result = await loginAdminAction(formData);

    if (result && !result.success) {
      setError(result.error || "Admin login failed.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <Link href="/" className="flex justify-center">
          <PlaceraLogo size="lg" darkText={false} subtitle="Admin Portal" />
        </Link>
        <h2 className="mt-6 text-center text-3xl font-extrabold text-white">
          Admin Control Portal
        </h2>
        <p className="mt-2 text-center text-sm text-slate-400">
          Sign in to manage roadmaps, reviews, and certificates
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-slate-800 py-8 px-4 shadow-xl sm:rounded-xl sm:px-10 border border-slate-700">
          {error && (
            <div className="mb-4 bg-red-950 border-l-4 border-red-500 p-4 rounded-md">
              <p className="text-sm text-red-200">{error}</p>
            </div>
          )}

          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-slate-300"
              >
                Admin Email
              </label>
              <div className="mt-1">
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  className="appearance-none block w-full px-3 py-2 border border-slate-600 bg-slate-900 text-white rounded-lg shadow-sm placeholder-slate-500 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                  placeholder="admin@placera.com"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-slate-300"
              >
                Admin Password
              </label>
              <div className="mt-1">
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  required
                  className="appearance-none block w-full px-3 py-2 border border-slate-600 bg-slate-900 text-white rounded-lg shadow-sm placeholder-slate-500 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <div>
              <button
                type="submit"
                disabled={loading}
                className="w-full flex justify-center py-2 px-4 border border-transparent rounded-lg shadow-sm text-sm font-bold text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                {loading ? "Verifying Admin Account..." : "Log In as Admin"}
              </button>
            </div>
          </form>

          <div className="mt-6 flex justify-between items-center text-xs">
            <Link
              href="/login"
              className="text-slate-400 hover:text-primary-400 transition-colors font-medium"
            >
              Are you a Student? Login here
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
