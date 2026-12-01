"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  ExternalLink,
  FileCheck2,
  GraduationCap,
  Inbox,
  X,
} from "lucide-react";
import { useLocalWork } from "@/context/LocalWorkContext";
import {
  ApplicationStatusBadge,
  SubmissionStatusBadge,
} from "@/components/StatusBadge";
import type { ApplicationStatus } from "@/types/localwork";

export default function BusinessApplicationsPage() {
  const {
    projects,
    applications,
    submissions,
    reviewApplication,
    reviewSubmission,
  } = useLocalWork();

  const [statusFilter, setStatusFilter] = useState<"All" | ApplicationStatus>(
    "All"
  );
  const [projectFilter, setProjectFilter] = useState<string>("All");
  const [feedbackMap, setFeedbackMap] = useState<Record<string, string>>({});

  const filteredApplications = useMemo(() => {
    return applications.filter((app) => {
      if (statusFilter !== "All" && app.status !== statusFilter) return false;
      if (projectFilter !== "All" && app.projectId !== projectFilter)
        return false;
      return true;
    });
  }, [applications, statusFilter, projectFilter]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <Link
            href="/dashboard/business"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-indigo-600"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Business Dashboard
          </Link>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Applications & Work Review
          </h1>
          <p className="text-sm text-slate-600">
            Review student proposals, accept collaborators, and approve
            submitted work to mark projects complete.
          </p>
        </div>
      </div>

      {/* Section 1: Applications */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h2 className="text-lg font-semibold text-slate-900">
            Student Applications ({filteredApplications.length})
          </h2>

          <div className="flex flex-wrap items-center gap-2.5">
            <select
              value={projectFilter}
              onChange={(e) => setProjectFilter(e.target.value)}
              aria-label="Filter applications by project"
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 focus:border-indigo-500 focus:outline-none"
            >
              <option value="All">All Projects</option>
              {projects.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.title}
                </option>
              ))}
            </select>

            <div className="inline-flex rounded-xl border border-slate-200 bg-white p-0.5">
              {(["All", "Pending", "Accepted", "Rejected"] as const).map(
                (status) => (
                  <button
                    key={status}
                    type="button"
                    onClick={() => setStatusFilter(status)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                      statusFilter === status
                        ? "bg-indigo-600 text-white"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {status}
                  </button>
                )
              )}
            </div>
          </div>
        </div>

        {filteredApplications.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center space-y-2">
            <Inbox className="h-7 w-7 text-slate-400 mx-auto" />
            <h3 className="text-base font-semibold text-slate-900">
              No matching applications
            </h3>
            <p className="text-sm text-slate-600 max-w-md mx-auto">
              Switch to Student Mode to apply to any project, then return here
              to accept or reject the proposal.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredApplications.map((app) => {
              const project = projects.find((p) => p.id === app.projectId);
              return (
                <div
                  key={app.id}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 text-base font-semibold text-slate-900">
                          <GraduationCap className="h-4 w-4 text-indigo-600" />
                          {app.studentName}
                        </span>
                        <ApplicationStatusBadge status={app.status} />
                      </div>
                      <div className="text-xs text-slate-500">
                        {app.studentCollege} • Applied{" "}
                        {new Date(app.createdAt).toLocaleDateString()}
                      </div>
                      {project && (
                        <div className="text-xs font-medium text-indigo-600 pt-0.5">
                          Project:{" "}
                          <Link
                            href={`/projects/${project.id}`}
                            className="hover:underline"
                          >
                            {project.title}
                          </Link>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {app.status !== "Accepted" && (
                        <button
                          type="button"
                          onClick={() => reviewApplication(app.id, "Accepted")}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-700 transition-colors"
                        >
                          <Check className="h-3.5 w-3.5" />
                          Accept
                        </button>
                      )}
                      {app.status !== "Rejected" && (
                        <button
                          type="button"
                          onClick={() => reviewApplication(app.id, "Rejected")}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-rose-50 hover:text-rose-700 hover:border-rose-200 transition-colors"
                        >
                          <X className="h-3.5 w-3.5" />
                          Reject
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {app.studentSkills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md bg-slate-50 px-2.5 py-0.5 text-xs font-medium text-slate-700 border border-slate-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-4">
                    <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                      Student Proposal
                    </div>
                    <p className="text-sm text-slate-700 whitespace-pre-line leading-relaxed">
                      {app.proposal}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Section 2: Submitted Work Review */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <FileCheck2 className="h-5 w-5 text-indigo-600" />
          <h2 className="text-lg font-semibold text-slate-900">
            Completed Work Submissions ({submissions.length})
          </h2>
        </div>

        {submissions.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center space-y-1.5">
            <p className="text-sm font-medium text-slate-800">
              No completed work submitted yet
            </p>
            <p className="text-xs text-slate-500">
              Once a student&apos;s application is accepted and they submit a
              GitHub or live URL, you can approve it here.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {submissions.map((sub) => (
              <div
                key={sub.id}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base font-semibold text-slate-900">
                        {sub.projectTitle}
                      </h3>
                      <SubmissionStatusBadge status={sub.status} />
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Submitted by <strong>{sub.studentName}</strong> on{" "}
                      {new Date(sub.submittedAt).toLocaleDateString()}
                    </p>
                  </div>

                  <a
                    href={sub.workUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50 px-3.5 py-2 text-xs font-semibold text-indigo-700 hover:bg-indigo-100 shrink-0"
                  >
                    Open Submitted URL
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>

                <p className="text-sm text-slate-700 leading-relaxed">
                  {sub.description}
                </p>

                {sub.status !== "Approved" ? (
                  <div className="pt-2 border-t border-slate-100 space-y-3">
                    <input
                      type="text"
                      value={feedbackMap[sub.id] ?? ""}
                      onChange={(e) =>
                        setFeedbackMap((prev) => ({
                          ...prev,
                          [sub.id]: e.target.value,
                        }))
                      }
                      placeholder="Optional review feedback for the student..."
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-xs focus:border-indigo-500 focus:outline-none"
                    />
                    <div className="flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() =>
                          reviewSubmission(
                            sub.id,
                            "Approved",
                            feedbackMap[sub.id] ||
                              "Great work! Approved by business owner."
                          )
                        }
                        className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700 transition-colors"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Approve & Mark Project Complete
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          reviewSubmission(
                            sub.id,
                            "Changes Requested",
                            feedbackMap[sub.id] ||
                              "Please address the requested updates and re-submit."
                          )
                        }
                        className="inline-flex items-center gap-1.5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-2 text-xs font-semibold text-amber-800 hover:bg-amber-100 transition-colors"
                      >
                        Request Changes
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 px-4 py-2.5 text-xs text-emerald-800 flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                    <span>
                      Approved on{" "}
                      {new Date(
                        sub.reviewedAt || sub.submittedAt
                      ).toLocaleDateString()}{" "}
                      and published to {sub.studentName}&apos;s portfolio.
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
