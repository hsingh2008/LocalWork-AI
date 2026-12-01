"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  ExternalLink,
  Layers,
  Lock,
  Pencil,
  Plus,
  Unlock,
  Users,
} from "lucide-react";
import { useLocalWork } from "@/context/LocalWorkContext";
import {
  ApplicationStatusBadge,
  DifficultyBadge,
  ProjectStatusBadge,
  SubmissionStatusBadge,
} from "@/components/StatusBadge";

export default function BusinessDashboardPage() {
  const {
    businessProfile,
    updateBusinessProfile,
    projects,
    applications,
    submissions,
    setProjectStatus,
    reviewApplication,
    reviewSubmission,
  } = useLocalWork();

  const [editingBiz, setEditingBiz] = useState(false);
  const [bizName, setBizName] = useState(businessProfile.businessName);
  const [ownerName, setOwnerName] = useState(businessProfile.ownerName);
  const [industry, setIndustry] = useState(businessProfile.industry);
  const [location, setLocation] = useState(businessProfile.location);
  const [description, setDescription] = useState(businessProfile.description);

  const openBizEditor = () => {
    setBizName(businessProfile.businessName);
    setOwnerName(businessProfile.ownerName);
    setIndustry(businessProfile.industry);
    setLocation(businessProfile.location);
    setDescription(businessProfile.description);
    setEditingBiz(true);
  };

  const saveBizProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateBusinessProfile({
      businessName: bizName.trim() || businessProfile.businessName,
      ownerName: ownerName.trim() || businessProfile.ownerName,
      industry: industry.trim() || businessProfile.industry,
      location: location.trim() || businessProfile.location,
      description: description.trim(),
    });
    setEditingBiz(false);
  };

  // In this single-browser demo, businesses can manage both user-created projects and demo business projects
  const managedProjects = useMemo(() => projects, [projects]);

  const openProjectsCount = useMemo(
    () => managedProjects.filter((p) => p.status === "open").length,
    [managedProjects]
  );

  const activeCollaborationsCount = useMemo(
    () =>
      managedProjects.filter((p) => p.status === "in_progress").length +
      applications.filter((a) => a.status === "Accepted").length,
    [managedProjects, applications]
  );

  const pendingSubmissions = useMemo(
    () => submissions.filter((s) => s.status === "Pending Review"),
    [submissions]
  );

  const recentProjects = managedProjects.slice(0, 5);
  const recentApplications = applications.slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-violet-600">
            <Briefcase className="h-3.5 w-3.5" />
            <span>Business Dashboard</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Welcome, {businessProfile.ownerName}
          </h1>
          <p className="text-sm text-slate-600">
            {businessProfile.businessName} • Describe business problems,
            generate structured briefs with Gemini AI, and review student work.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            href="/dashboard/business/applications"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 transition-colors"
          >
            <Users className="h-4 w-4 text-indigo-600" />
            Applications ({applications.length})
          </Link>
          <Link
            href="/dashboard/business/new"
            className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-indigo-700 transition-colors"
          >
            <Plus className="h-4 w-4" />
            Post New Challenge
          </Link>
        </div>
      </div>

      {/* Live Calculated Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="text-xs font-medium text-slate-500">
            Total Projects Posted
          </div>
          <div className="mt-2 text-2xl font-bold text-slate-900">
            {managedProjects.length}
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="text-xs font-medium text-slate-500">
            Open Projects
          </div>
          <div className="mt-2 text-2xl font-bold text-emerald-600">
            {openProjectsCount}
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="text-xs font-medium text-slate-500">
            Applications Received
          </div>
          <div className="mt-2 text-2xl font-bold text-slate-900">
            {applications.length}
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="text-xs font-medium text-slate-500">
            Active Collaborations
          </div>
          <div className="mt-2 text-2xl font-bold text-indigo-600">
            {activeCollaborationsCount}
          </div>
        </div>
      </div>

      {/* Pending Work Submissions Alert */}
      {pendingSubmissions.length > 0 && (
        <div className="rounded-2xl border border-indigo-200 bg-indigo-50/50 p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-base font-semibold text-slate-900 flex items-center gap-2">
              <CheckCircle2 className="h-4.5 w-4.5 text-indigo-600" />
              Completed Work Ready for Your Review ({pendingSubmissions.length})
            </h2>
            <Link
              href="/dashboard/business/applications"
              className="text-xs font-semibold text-indigo-700 hover:underline"
            >
              Open Full Review Center
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {pendingSubmissions.map((sub) => (
              <div
                key={sub.id}
                className="rounded-xl border border-indigo-200/80 bg-white p-4 space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-slate-900">
                    {sub.projectTitle}
                  </span>
                  <SubmissionStatusBadge status={sub.status} />
                </div>
                <div className="text-xs text-slate-600">
                  Submitted by <strong>{sub.studentName}</strong>
                </div>
                <p className="text-xs text-slate-700 line-clamp-2">
                  {sub.description}
                </p>
                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <a
                    href={sub.workUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:underline"
                  >
                    Inspect Deliverable
                    <ExternalLink className="h-3 w-3" />
                  </a>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        reviewSubmission(
                          sub.id,
                          "Changes Requested",
                          "Please review deliverables and share an update."
                        )
                      }
                      className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50"
                    >
                      Request Changes
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        reviewSubmission(
                          sub.id,
                          "Approved",
                          "Approved by business owner and marked complete."
                        )
                      }
                      className="rounded-lg bg-emerald-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-emerald-700"
                    >
                      Approve & Complete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Business Profile */}
        <div className="lg:col-span-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-slate-900">
              Business Profile
            </h2>
            {!editingBiz && (
              <button
                type="button"
                onClick={openBizEditor}
                className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-700"
              >
                <Pencil className="h-3.5 w-3.5" />
                Edit
              </button>
            )}
          </div>

          {editingBiz ? (
            <form onSubmit={saveBizProfile} className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Business Name
                </label>
                <input
                  type="text"
                  value={bizName}
                  onChange={(e) => setBizName(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Owner / Contact Name
                </label>
                <input
                  type="text"
                  value={ownerName}
                  onChange={(e) => setOwnerName(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Industry
                  </label>
                  <input
                    type="text"
                    value={industry}
                    onChange={(e) => setIndustry(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Location
                  </label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
                />
              </div>
              <div className="flex justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setEditingBiz(false)}
                  className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700"
                >
                  Save
                </button>
              </div>
            </form>
          ) : (
            <div className="space-y-3">
              <div>
                <div className="text-sm font-semibold text-slate-900">
                  {businessProfile.businessName}
                </div>
                <div className="text-xs text-slate-500 mt-0.5">
                  {businessProfile.industry} • {businessProfile.location}
                </div>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                {businessProfile.description}
              </p>
              <div className="pt-2 border-t border-slate-100">
                <Link
                  href="/dashboard/business/new"
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-indigo-50 px-3.5 py-2 text-xs font-semibold text-indigo-700 hover:bg-indigo-100 transition-colors"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Create Challenge with Gemini AI
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* Right: Recently Posted Projects & Recent Applications */}
        <div className="lg:col-span-8 space-y-8">
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-900 flex items-center gap-2">
                <Layers className="h-4.5 w-4.5 text-indigo-600" />
                Recently Posted Projects
              </h2>
              <Link
                href="/projects"
                className="text-xs font-semibold text-indigo-600 hover:text-indigo-700"
              >
                View all ({managedProjects.length})
              </Link>
            </div>

            <div className="space-y-3">
              {recentProjects.map((project) => {
                const count = applications.filter(
                  (a) => a.projectId === project.id
                ).length;

                return (
                  <div
                    key={project.id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl border border-slate-200 p-4 hover:border-slate-300 transition-colors"
                  >
                    <div className="space-y-1.5 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <ProjectStatusBadge status={project.status} />
                        <DifficultyBadge difficulty={project.difficulty} />
                        {project.isSample && (
                          <span className="rounded bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                            Sample Example
                          </span>
                        )}
                      </div>
                      <Link
                        href={`/projects/${project.id}`}
                        className="block text-sm font-semibold text-slate-900 hover:text-indigo-600 truncate"
                      >
                        {project.title}
                      </Link>
                      <div className="text-xs text-slate-500">
                        {project.businessName} • {project.estimatedDuration} •{" "}
                        {count} {count === 1 ? "application" : "applications"}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <Link
                        href={`/projects/${project.id}`}
                        className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
                      >
                        Edit / View
                      </Link>
                      {project.status === "closed" ? (
                        <button
                          type="button"
                          onClick={() => setProjectStatus(project.id, "open")}
                          className="inline-flex items-center gap-1 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-700 hover:bg-emerald-100"
                        >
                          <Unlock className="h-3.5 w-3.5" />
                          Reopen
                        </button>
                      ) : (
                        project.status !== "completed" && (
                          <button
                            type="button"
                            onClick={() =>
                              setProjectStatus(project.id, "closed")
                            }
                            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100"
                          >
                            <Lock className="h-3.5 w-3.5" />
                            Close
                          </button>
                        )
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-900">
                Recent Applications
              </h2>
              <Link
                href="/dashboard/business/applications"
                className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-700"
              >
                Manage All
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            {recentApplications.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-200 p-6 text-center space-y-2">
                <Users className="h-5 w-5 text-slate-400 mx-auto" />
                <p className="text-sm font-medium text-slate-800">
                  No student applications received yet
                </p>
                <p className="text-xs text-slate-500">
                  Switch to Student Mode to apply to any project, then come back
                  here to review and accept the application.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {recentApplications.map((app) => {
                  const proj = projects.find((p) => p.id === app.projectId);
                  return (
                    <div
                      key={app.id}
                      className="rounded-xl border border-slate-200 p-4 space-y-2.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <div className="text-sm font-semibold text-slate-900">
                            {app.studentName}
                          </div>
                          <div className="text-xs text-slate-500">
                            Applied to:{" "}
                            <span className="font-medium text-slate-700">
                              {proj?.title || "Project"}
                            </span>
                          </div>
                        </div>
                        <ApplicationStatusBadge status={app.status} />
                      </div>

                      <p className="text-xs text-slate-600 line-clamp-2">
                        {app.proposal}
                      </p>

                      {app.status === "Pending" && (
                        <div className="flex items-center gap-2 pt-1">
                          <button
                            type="button"
                            onClick={() =>
                              reviewApplication(app.id, "Accepted")
                            }
                            className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700"
                          >
                            Accept
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              reviewApplication(app.id, "Rejected")
                            }
                            className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
                          >
                            Reject
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
