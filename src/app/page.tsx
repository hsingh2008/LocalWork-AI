"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Award,
  Briefcase,
  CheckCircle2,
  Compass,
  FileCheck2,
  GraduationCap,
  Layers,
  Lightbulb,
  Sparkles,
  Target,
  Wrench,
} from "lucide-react";
import { useLocalWork } from "@/context/LocalWorkContext";
import { ProjectCard } from "@/components/ProjectCard";

export default function HomePage() {
  const router = useRouter();
  const { projects, applications, signInAsRole } = useLocalWork();

  const handleEnterDemo = (targetRole: "student" | "business") => {
    signInAsRole(targetRole);
    router.push(
      targetRole === "student" ? "/dashboard/student" : "/dashboard/business"
    );
  };

  const featuredProjects = projects.slice(0, 3);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-200/80 bg-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-gradient-to-b from-indigo-50/70 via-white to-white"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-16 lg:pt-20 lg:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Hero Left */}
            <div className="lg:col-span-6 space-y-7 animate-fade-up">
              <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200/80 bg-indigo-50/80 px-3.5 py-1 text-xs font-medium text-indigo-700">
                <Sparkles className="h-3.5 w-3.5" />
                <span>LocalWork AI — Real Problems. Real Projects. Real Experience.</span>
              </div>

              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 leading-[1.12]">
                Your First Real-World Experience Starts Here.
              </h1>

              <p className="text-lg text-slate-600 leading-relaxed max-w-xl">
                Connect with real businesses, solve meaningful problems, build
                practical skills, and create a portfolio based on real work.
              </p>

              {/* Primary CTAs */}
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/login"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-indigo-600/20 hover:bg-indigo-700 transition-colors"
                >
                  Get Started
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/projects"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50 transition-colors"
                >
                  <Compass className="h-4 w-4 text-indigo-600" />
                  Explore Projects
                </Link>
              </div>

              {/* Quick Demo Role Entry */}
              <div
                id="demo-entry"
                className="pt-4 border-t border-slate-200/80 space-y-3"
              >
                <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                  <span className="inline-block h-2 w-2 rounded-full bg-emerald-500" />
                  <span>
                    Instant Hackathon Demo Mode (no sign-up required, saved in
                    localStorage)
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => handleEnterDemo("student")}
                    className="group flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-left hover:border-indigo-300 hover:bg-indigo-50/50 transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-100 text-indigo-700">
                        <GraduationCap className="h-4.5 w-4.5" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-slate-900">
                          Continue as Student
                        </div>
                        <div className="text-xs text-slate-500">
                          Browse, apply & build portfolio
                        </div>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-indigo-600 group-hover:translate-x-0.5 transition-all" />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleEnterDemo("business")}
                    className="group flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-left hover:border-violet-300 hover:bg-violet-50/50 transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-100 text-violet-700">
                        <Briefcase className="h-4.5 w-4.5" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-slate-900">
                          Continue as Business
                        </div>
                        <div className="text-xs text-slate-500">
                          Post problems & review work
                        </div>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-violet-600 group-hover:translate-x-0.5 transition-all" />
                  </button>
                </div>
              </div>
            </div>

            {/* Hero Right — Product Workflow Preview */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-slate-200/90 bg-slate-50/70 p-4 sm:p-5 shadow-xl shadow-slate-900/5">
                <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
                  {/* Window Header */}
                  <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/80 px-4 py-2.5">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                      <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                      <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                    </div>
                    <span className="text-[11px] font-medium text-slate-500">
                      Gemini AI Challenge Scoping Preview
                    </span>
                    <span className="rounded bg-indigo-50 px-2 py-0.5 text-[10px] font-semibold text-indigo-700">
                      AI Studio
                    </span>
                  </div>

                  <div className="p-5 space-y-4">
                    {/* Input block */}
                    <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
                      <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500 mb-1.5">
                        <Briefcase className="h-3.5 w-3.5 text-violet-600" />
                        <span>Business Owner Problem Input</span>
                      </div>
                      <p className="text-sm text-slate-700 leading-relaxed">
                        &ldquo;I run a local grocery shop. I need an inventory
                        management system to track products, stock and daily
                        sales.&rdquo;
                      </p>
                    </div>

                    <div className="flex items-center justify-center">
                      <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 border border-indigo-200/80 px-3 py-1 text-xs font-medium text-indigo-700">
                        <Sparkles className="h-3.5 w-3.5" />
                        <span>Structured by Gemini AI into a Student Brief</span>
                      </div>
                    </div>

                    {/* Structured output preview */}
                    <div className="rounded-lg border border-indigo-200/80 bg-indigo-50/30 p-4 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-sm font-semibold text-slate-900">
                          Grocery Store Inventory Management
                        </h3>
                        <span className="rounded-full bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-[11px] font-medium text-emerald-700">
                          Beginner • 2-3 weeks
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {["React", "TypeScript", "Tailwind CSS", "LocalStorage"].map(
                          (skill) => (
                            <span
                              key={skill}
                              className="rounded bg-white px-2 py-0.5 text-[11px] font-medium text-slate-700 border border-slate-200"
                            >
                              {skill}
                            </span>
                          )
                        )}
                      </div>

                      <div className="space-y-1.5 pt-1">
                        <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                          Generated Deliverables
                        </div>
                        <ul className="space-y-1 text-xs text-slate-700">
                          <li className="flex items-start gap-1.5">
                            <CheckCircle2 className="h-3.5 w-3.5 text-indigo-600 mt-0.5 shrink-0" />
                            <span>
                              Product catalog with stock count & reorder alerts
                            </span>
                          </li>
                          <li className="flex items-start gap-1.5">
                            <CheckCircle2 className="h-3.5 w-3.5 text-indigo-600 mt-0.5 shrink-0" />
                            <span>
                              Daily sales deduction form & weekly CSV export
                            </span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 lg:py-20 border-b border-slate-200/80 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-2 mb-10">
            <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
              How It Works
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              From local business bottleneck to portfolio-ready proof of work
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs space-y-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 border border-indigo-100">
                <Lightbulb className="h-5 w-5" />
              </div>
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Step 01
              </div>
              <h3 className="text-lg font-semibold text-slate-900">
                Businesses Describe a Real Problem
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Shop owners, clinics, and NGOs write their everyday problem in
                plain language. Gemini AI turns it into a clear technical brief
                with skills, deliverables, and milestones.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs space-y-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-violet-50 text-violet-600 border border-violet-100">
                <Wrench className="h-5 w-5" />
              </div>
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Step 02
              </div>
              <h3 className="text-lg font-semibold text-slate-900">
                Students Apply & Build Solutions
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Students filter projects matching their skills, draft tailored
                proposals (with optional Gemini AI assistance), get accepted, and
                ship a live repository or web app.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs space-y-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600 border border-emerald-100">
                <FileCheck2 className="h-5 w-5" />
              </div>
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Step 03
              </div>
              <h3 className="text-lg font-semibold text-slate-900">
                Business Approval Builds Your Portfolio
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Businesses review the submitted URL, request changes or approve,
                and mark the project complete—publishing genuine business-approved
                work to the student&apos;s portfolio.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* For Students & For Businesses */}
      <section className="py-16 lg:py-20 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* For Students */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50/50 p-7 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 rounded-lg bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-700 border border-indigo-100">
                <GraduationCap className="h-4 w-4" />
                <span>For Students</span>
              </div>
              <h3 className="text-2xl font-bold text-slate-900">
                Replace toy class assignments with real business impact
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Build software that a neighborhood store, clinic, or community
                organization actually uses, and earn a transparent portfolio
                entry tied to real deliverables.
              </p>

              <ul className="space-y-2.5 pt-2 text-sm text-slate-700">
                <li className="flex items-start gap-2.5">
                  <Target className="h-4 w-4 text-indigo-600 mt-0.5 shrink-0" />
                  <span>
                    Smart skill matching & category filters to find projects
                    that fit your current level
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Sparkles className="h-4 w-4 text-indigo-600 mt-0.5 shrink-0" />
                  <span>
                    Gemini AI proposal helper grounded in your own skills and
                    approach
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Award className="h-4 w-4 text-indigo-600 mt-0.5 shrink-0" />
                  <span>
                    Portfolio entries marked business-approved only after real
                    owner review
                  </span>
                </li>
              </ul>
            </div>

            <div>
              <button
                type="button"
                onClick={() => handleEnterDemo("student")}
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 transition-colors"
              >
                Open Student Dashboard
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* For Businesses */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50/50 p-7 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 rounded-lg bg-violet-50 px-3 py-1.5 text-xs font-semibold text-violet-700 border border-violet-100">
                <Briefcase className="h-4 w-4" />
                <span>For Local Businesses</span>
              </div>
              <h3 className="text-2xl font-bold text-slate-900">
                Turn everyday operational headaches into scoped digital tools
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                You don&apos;t need technical jargon to get help. Describe what
                slows your business down and let Gemini AI structure a clear,
                reviewable project brief.
              </p>

              <ul className="space-y-2.5 pt-2 text-sm text-slate-700">
                <li className="flex items-start gap-2.5">
                  <Sparkles className="h-4 w-4 text-violet-600 mt-0.5 shrink-0" />
                  <span>
                    Convert plain-English problems into structured deliverables
                    and milestones
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Layers className="h-4 w-4 text-violet-600 mt-0.5 shrink-0" />
                  <span>
                    Edit every AI-generated detail before publishing to students
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-violet-600 mt-0.5 shrink-0" />
                  <span>
                    Review student proposals, accept collaborators, and approve
                    final submissions
                  </span>
                </li>
              </ul>
            </div>

            <div>
              <button
                type="button"
                onClick={() => handleEnterDemo("business")}
                className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 transition-colors"
              >
                Open Business Dashboard
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-16 lg:py-20 bg-[#F8FAFC] border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="space-y-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
                Featured Projects
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                Explore sample local business challenges
              </h2>
              <p className="text-sm text-slate-600">
                Sample projects are clearly labelled as examples. Switch to
                Business Mode to publish your own real challenge.
              </p>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-700 shrink-0"
            >
              Browse all {projects.length} projects
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                applicationCount={
                  applications.filter((a) => a.projectId === project.id).length
                }
              />
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Ready to test the full LocalWork AI workflow?
          </h2>
          <p className="text-base text-slate-600 max-w-2xl mx-auto">
            Post a business problem with Gemini AI, apply as a student, accept
            the proposal, submit a deliverable URL, and see it appear on the
            business-approved portfolio.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => handleEnterDemo("business")}
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700 transition-colors"
            >
              <Briefcase className="h-4 w-4" />
              Post a Challenge as Business
            </button>
            <button
              type="button"
              onClick={() => handleEnterDemo("student")}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50 transition-colors"
            >
              <GraduationCap className="h-4 w-4 text-indigo-600" />
              Explore & Apply as Student
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
