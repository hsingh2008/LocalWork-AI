"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Award,
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  Compass,
  ExternalLink,
} from "lucide-react";
import { useLocalWork } from "@/context/LocalWorkContext";
import { SubmissionStatusBadge } from "@/components/StatusBadge";

export default function StudentPortfolioPage() {
  const { studentProfile, submissions } = useLocalWork();

  const mySubmissions = submissions.filter(
    (s) => s.studentId === studentProfile.id
  );
  const approvedProjects = mySubmissions.filter(
    (s) => s.status === "Approved"
  );
  const pendingOrReviewProjects = mySubmissions.filter(
    (s) => s.status !== "Approved"
  );

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <Link
            href="/dashboard/student"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-indigo-600"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Student Dashboard
          </Link>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Real-World Project Portfolio
          </h1>
          <p className="text-sm text-slate-600">
            {studentProfile.name} • {studentProfile.college}
          </p>
        </div>

        <Link
          href="/projects"
          className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 transition-colors shrink-0"
        >
          <Compass className="h-4 w-4" />
          Find Next Project
        </Link>
      </div>

      {/* Summary Banner */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
            Portfolio Verification Standard
          </div>
          <p className="text-sm text-slate-700 max-w-2xl">
            Projects are labelled{" "}
            <strong className="text-emerald-700">Business-Approved</strong> only
            after the partnering business reviews your submitted URL and marks
            the project complete.
          </p>
        </div>
        <div className="flex items-center gap-6 shrink-0">
          <div>
            <div className="text-xs text-slate-500">Approved</div>
            <div className="text-2xl font-bold text-emerald-600">
              {approvedProjects.length}
            </div>
          </div>
          <div>
            <div className="text-xs text-slate-500">In Review</div>
            <div className="text-2xl font-bold text-slate-800">
              {pendingOrReviewProjects.length}
            </div>
          </div>
        </div>
      </div>

      {/* Approved Portfolio Entries */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-slate-900 flex items-center gap-2">
          <Award className="h-5 w-5 text-emerald-600" />
          Business-Approved Completed Projects
        </h2>

        {approvedProjects.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center space-y-3">
            <Award className="h-8 w-8 text-slate-300 mx-auto" />
            <h3 className="text-base font-semibold text-slate-900">
              No business-approved projects yet
            </h3>
            <p className="text-sm text-slate-600 max-w-md mx-auto">
              Apply to an open project, get accepted by the business, submit
              your repository or live URL, and approve it in Business Mode to
              see it appear here.
            </p>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              Browse Open Projects
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {approvedProjects.map((item) => (
              <article
                key={item.id}
                className="rounded-2xl border border-emerald-200/90 bg-white p-6 shadow-xs flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-0.5 text-xs font-semibold text-emerald-700">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Business-Approved
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                      <Calendar className="h-3.5 w-3.5" />
                      {new Date(
                        item.reviewedAt || item.submittedAt
                      ).toLocaleDateString()}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">
                      {item.projectTitle}
                    </h3>
                    <div className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-slate-600">
                      <Building2 className="h-3.5 w-3.5 text-slate-400" />
                      {item.businessName}
                    </div>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>

                  {item.businessFeedback && (
                    <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-3 text-xs text-slate-700">
                      <span className="font-semibold text-slate-900">
                        Business Note:{" "}
                      </span>
                      {item.businessFeedback}
                    </div>
                  )}

                  <div className="flex flex-wrap gap-1.5">
                    {item.demonstratedSkills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md bg-slate-50 px-2.5 py-0.5 text-xs font-medium text-slate-700 border border-slate-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                  <a
                    href={item.workUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-700 hover:underline truncate"
                  >
                    <ExternalLink className="h-4 w-4 shrink-0" />
                    <span className="truncate">{item.workUrl}</span>
                  </a>
                  <Link
                    href={`/projects/${item.projectId}`}
                    className="text-xs font-medium text-slate-500 hover:text-slate-800 shrink-0"
                  >
                    Project Brief
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Pending / Changes Requested Submissions */}
      {pendingOrReviewProjects.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-base font-semibold text-slate-900 flex items-center gap-2">
            <Clock className="h-4 w-4 text-amber-600" />
            Submitted Work Awaiting Business Approval
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {pendingOrReviewProjects.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-semibold text-slate-900">
                    {item.projectTitle}
                  </h3>
                  <SubmissionStatusBadge status={item.status} />
                </div>
                <p className="text-xs text-slate-600">{item.businessName}</p>
                <p className="text-xs text-slate-700">{item.description}</p>
                <div className="flex items-center justify-between pt-2 text-xs">
                  <a
                    href={item.workUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-indigo-600 hover:underline"
                  >
                    Submitted URL
                    <ExternalLink className="h-3 w-3" />
                  </a>
                  <Link
                    href={`/projects/${item.projectId}`}
                    className="font-medium text-slate-600 hover:text-slate-900"
                  >
                    Manage Submission
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
