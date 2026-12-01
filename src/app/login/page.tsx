"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BriefcaseBusiness,
  CheckCircle2,
  GraduationCap,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useLocalWork } from "@/context/LocalWorkContext";

export default function LoginPage() {
  const router = useRouter();
  const {
    role,
    isSignedIn,
    studentProfile,
    businessProfile,
    signInAsRole,
  } = useLocalWork();

  const handleSelectStudent = () => {
    signInAsRole("student");
    router.push("/dashboard/student");
  };

  const handleSelectBusiness = () => {
    signInAsRole("business");
    router.push("/dashboard/business");
  };

  return (
    <div className="relative overflow-hidden py-12 sm:py-16 lg:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-gradient-to-b from-indigo-50/70 via-[#F8FAFC] to-[#F8FAFC]"
      />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Top back link & Demo Mode pill */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>

          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200/80 bg-indigo-50/90 px-3.5 py-1 text-xs font-medium text-indigo-700">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Demo Mode — Instant Role Access</span>
          </div>
        </div>

        {/* Welcome Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            Welcome to LocalWork AI
          </h1>
          <p className="text-base sm:text-lg text-slate-600">
            Choose how you want to use LocalWork AI.
          </p>
        </div>

        {/* Role Selection Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {/* Student Card */}
          <div
            className={`group rounded-2xl border bg-white p-7 sm:p-8 shadow-sm transition-all duration-200 flex flex-col justify-between space-y-6 hover:shadow-md hover:border-indigo-300 ${
              isSignedIn && role === "student"
                ? "border-indigo-300 ring-2 ring-indigo-500/10"
                : "border-slate-200"
            }`}
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 border border-indigo-100">
                  <GraduationCap className="h-6 w-6" />
                </div>
                {isSignedIn && role === "student" && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-xs font-medium text-emerald-700">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Current Active Role
                  </span>
                )}
              </div>

              <div className="space-y-2">
                <div className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
                  Student Mode
                </div>
                <h2 className="text-xl font-bold text-slate-900">
                  Continue as Student
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Discover real-world projects, apply your skills and build your
                  portfolio.
                </p>
              </div>

              <div className="rounded-xl bg-slate-50 border border-slate-200/80 px-3.5 py-2.5 text-xs text-slate-600">
                Demo profile:{" "}
                <strong className="text-slate-900">
                  {studentProfile.name}
                </strong>{" "}
                ({studentProfile.skills.slice(0, 3).join(", ")})
              </div>
            </div>

            <button
              type="button"
              onClick={handleSelectStudent}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-xs hover:bg-indigo-700 transition-colors"
            >
              <span>Sign in as Student</span>
              <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>

          {/* Business Card */}
          <div
            className={`group rounded-2xl border bg-white p-7 sm:p-8 shadow-sm transition-all duration-200 flex flex-col justify-between space-y-6 hover:shadow-md hover:border-violet-300 ${
              isSignedIn && role === "business"
                ? "border-violet-300 ring-2 ring-violet-500/10"
                : "border-slate-200"
            }`}
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-50 text-violet-600 border border-violet-100">
                  <BriefcaseBusiness className="h-6 w-6" />
                </div>
                {isSignedIn && role === "business" && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-xs font-medium text-emerald-700">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Current Active Role
                  </span>
                )}
              </div>

              <div className="space-y-2">
                <div className="text-xs font-semibold uppercase tracking-wider text-violet-600">
                  Business Mode
                </div>
                <h2 className="text-xl font-bold text-slate-900">
                  Continue as Business
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Post real challenges and collaborate with talented students.
                </p>
              </div>

              <div className="rounded-xl bg-slate-50 border border-slate-200/80 px-3.5 py-2.5 text-xs text-slate-600">
                Demo profile:{" "}
                <strong className="text-slate-900">
                  {businessProfile.businessName}
                </strong>{" "}
                ({businessProfile.ownerName})
              </div>
            </div>

            <button
              type="button"
              onClick={handleSelectBusiness}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-xs hover:bg-slate-800 transition-colors"
            >
              <span>Sign in as Business</span>
              <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
        </div>

        {/* Transparent Demo Mode Notice */}
        <div className="rounded-2xl border border-slate-200 bg-white/90 px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-600">
          <div className="flex items-start sm:items-center gap-2.5">
            <ShieldCheck className="h-4 w-4 text-indigo-600 shrink-0 mt-0.5 sm:mt-0" />
            <span>
              <strong>Hackathon Demo Mode:</strong> No password is required.
              Role selection and all projects, applications, and portfolio
              updates are saved locally in your browser&apos;s{" "}
              <code className="font-mono bg-slate-100 px-1 py-0.5 rounded">
                localStorage
              </code>
              .
            </span>
          </div>
          <Link
            href="/projects"
            className="font-semibold text-indigo-600 hover:text-indigo-700 shrink-0"
          >
            Browse Projects First
          </Link>
        </div>
      </div>
    </div>
  );
}
