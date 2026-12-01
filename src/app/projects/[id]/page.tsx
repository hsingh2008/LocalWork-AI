"use client";

import React, { use, useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  Building2,
  CheckCircle2,
  Clock,
  ExternalLink,
  Layers,
  Loader2,
  Lock,
  MapPin,
  Pencil,
  Send,
  Sparkles,
  Unlock,
} from "lucide-react";
import { useLocalWork } from "@/context/LocalWorkContext";
import { PROJECT_CATEGORIES } from "@/data/sampleData";
import {
  ApplicationStatusBadge,
  DifficultyBadge,
  ProjectStatusBadge,
  SubmissionStatusBadge,
} from "@/components/StatusBadge";
import type { ProjectDifficulty } from "@/types/localwork";

export default function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const {
    role,
    projects,
    applications,
    submissions,
    studentProfile,
    submitApplication,
    submitProjectWork,
    updateProject,
    setProjectStatus,
    notify,
  } = useLocalWork();

  const project = projects.find((p) => p.id === id);

  // Student application state
  const [approachNote, setApproachNote] = useState("");
  const [proposal, setProposal] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [applyError, setApplyError] = useState<string | null>(null);

  // Student work submission state
  const existingSubmission = submissions.find(
    (s) => s.projectId === id && s.studentId === studentProfile.id
  );
  const [workUrl, setWorkUrl] = useState(existingSubmission?.workUrl ?? "");
  const [workDescription, setWorkDescription] = useState(
    existingSubmission?.description ?? ""
  );
  const [workError, setWorkError] = useState<string | null>(null);

  useEffect(() => {
    if (existingSubmission) {
      setWorkUrl(existingSubmission.workUrl);
      setWorkDescription(existingSubmission.description);
    }
  }, [existingSubmission]);

  // Business inline edit state
  const [editing, setEditing] = useState(false);
  const [editTitle, setEditTitle] = useState("");
  const [editSummary, setEditSummary] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editCategory, setEditCategory] = useState<string>(PROJECT_CATEGORIES[0]);
  const [editDifficulty, setEditDifficulty] =
    useState<ProjectDifficulty>("Beginner");
  const [editDuration, setEditDuration] = useState("");
  const [editSkills, setEditSkills] = useState("");
  const [editDeliverables, setEditDeliverables] = useState("");
  const [editMilestones, setEditMilestones] = useState("");

  useEffect(() => {
    if (project) {
      setEditTitle(project.title);
      setEditSummary(project.summary);
      setEditDescription(project.description);
      setEditCategory(project.category);
      setEditDifficulty(project.difficulty);
      setEditDuration(project.estimatedDuration);
      setEditSkills(project.requiredSkills.join(", "));
      setEditDeliverables(project.deliverables.join("\n"));
      setEditMilestones(project.milestones.join("\n"));
    }
  }, [project]);

  if (!project) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center space-y-4">
        <h1 className="text-2xl font-bold text-slate-900">Project not found</h1>
        <p className="text-sm text-slate-600">
          This project may have been removed or your demo data was reset.
        </p>
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Projects
        </Link>
      </div>
    );
  }

  const projectApplications = applications.filter(
    (a) => a.projectId === project.id
  );
  const studentApplication = projectApplications.find(
    (a) => a.studentId === studentProfile.id
  );

  const handleGenerateProposal = async () => {
    setAiError(null);
    if (approachNote.trim().length < 10) {
      setAiError(
        "Write a brief note (10+ characters) about your approach so Gemini AI can personalize your proposal."
      );
      return;
    }

    setAiLoading(true);
    try {
      const res = await fetch("/api/ai/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "generate_proposal",
          projectTitle: project.title,
          projectSummary: project.summary,
          projectDescription: project.description,
          requiredSkills: project.requiredSkills,
          deliverables: project.deliverables,
          studentName: studentProfile.name,
          studentSkills: studentProfile.skills,
          studentExplanation: approachNote,
        }),
      });

      const data = (await res.json()) as {
        proposal?: string;
        error?: string;
      };

      if (!res.ok || !data.proposal) {
        setAiError(
          data.error || "Unable to generate proposal with Gemini AI."
        );
        return;
      }

      setProposal(data.proposal);
      notify("success", "Proposal drafted with Gemini AI. Review and edit before submitting.");
    } catch {
      setAiError("Network error while contacting Gemini API route.");
    } finally {
      setAiLoading(false);
    }
  };

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setApplyError(null);
    const result = submitApplication(project.id, proposal);
    if (!result.ok) {
      setApplyError(result.error || "Failed to submit application.");
    }
  };

  const handleWorkSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setWorkError(null);
    const result = submitProjectWork(project.id, workUrl, workDescription);
    if (!result.ok) {
      setWorkError(result.error || "Could not submit work.");
    }
  };

  const handleSaveEdits = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editTitle.trim() || !editSummary.trim()) {
      notify("error", "Title and summary are required.");
      return;
    }

    updateProject(project.id, {
      title: editTitle.trim(),
      summary: editSummary.trim(),
      description: editDescription.trim(),
      category: editCategory,
      difficulty: editDifficulty,
      estimatedDuration: editDuration.trim() || "2-3 weeks",
      requiredSkills: editSkills
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      deliverables: editDeliverables
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
      milestones: editMilestones
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
    });
    setEditing(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-6">
      <div>
        <Link
          href="/projects"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Explore Projects
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Main Project Details */}
        <div className="lg:col-span-7 space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <ProjectStatusBadge status={project.status} />
                <DifficultyBadge difficulty={project.difficulty} />
                <span className="inline-flex items-center gap-1 rounded-full border border-indigo-100 bg-indigo-50 px-2.5 py-0.5 text-xs font-medium text-indigo-700">
                  <Layers className="h-3 w-3" />
                  {project.category}
                </span>
              </div>
              {project.isSample && (
                <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600 border border-slate-200">
                  Sample Example Project
                </span>
              )}
            </div>

            <div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                {project.title}
              </h1>
              <p className="mt-2.5 text-base text-slate-600 leading-relaxed">
                {project.summary}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-slate-100 text-xs">
              <div className="rounded-xl bg-slate-50 px-3.5 py-2.5 border border-slate-200/70">
                <div className="text-slate-500 mb-0.5">Business</div>
                <div className="font-semibold text-slate-900 flex items-center gap-1.5">
                  <Building2 className="h-3.5 w-3.5 text-indigo-600 shrink-0" />
                  <span className="truncate">{project.businessName}</span>
                </div>
              </div>
              <div className="rounded-xl bg-slate-50 px-3.5 py-2.5 border border-slate-200/70">
                <div className="text-slate-500 mb-0.5">Location & Industry</div>
                <div className="font-semibold text-slate-900 flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-indigo-600 shrink-0" />
                  <span className="truncate">
                    {project.businessLocation} • {project.businessIndustry}
                  </span>
                </div>
              </div>
              <div className="rounded-xl bg-slate-50 px-3.5 py-2.5 border border-slate-200/70">
                <div className="text-slate-500 mb-0.5">Estimated Duration</div>
                <div className="font-semibold text-slate-900 flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-indigo-600 shrink-0" />
                  <span>{project.estimatedDuration}</span>
                </div>
              </div>
            </div>

            <div className="space-y-2 pt-2">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500">
                Problem & Scope Details
              </h2>
              <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                {project.description}
              </p>
            </div>

            <div className="space-y-2.5">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500">
                Required Skills
              </h2>
              <div className="flex flex-wrap gap-2">
                {project.requiredSkills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700 border border-slate-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
              <div className="space-y-2.5">
                <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500">
                  Expected Deliverables
                </h2>
                <ul className="space-y-2">
                  {project.deliverables.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-sm text-slate-700"
                    >
                      <CheckCircle2 className="h-4 w-4 text-emerald-600 mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2.5">
                <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500">
                  Suggested Milestones
                </h2>
                <ol className="space-y-2">
                  {project.milestones.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-slate-700"
                    >
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-indigo-50 text-[11px] font-semibold text-indigo-700 shrink-0 mt-0.5 border border-indigo-200">
                        {idx + 1}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>

          {/* Business Inline Edit Form */}
          {role === "business" && editing && (
            <form
              onSubmit={handleSaveEdits}
              className="rounded-2xl border border-indigo-200 bg-white p-6 shadow-xs space-y-4"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-slate-900">
                  Edit Project Details
                </h2>
                <button
                  type="button"
                  onClick={() => setEditing(false)}
                  className="text-xs font-medium text-slate-500 hover:text-slate-800"
                >
                  Cancel
                </button>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Project Title
                  </label>
                  <input
                    type="text"
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-indigo-500 focus:outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Short Summary
                  </label>
                  <input
                    type="text"
                    value={editSummary}
                    onChange={(e) => setEditSummary(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-indigo-500 focus:outline-none"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Category
                    </label>
                    <select
                      value={editCategory}
                      onChange={(e) => setEditCategory(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
                    >
                      {PROJECT_CATEGORIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Difficulty
                    </label>
                    <select
                      value={editDifficulty}
                      onChange={(e) =>
                        setEditDifficulty(e.target.value as ProjectDifficulty)
                      }
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
                    >
                      <option value="Beginner">Beginner</option>
                      <option value="Intermediate">Intermediate</option>
                      <option value="Advanced">Advanced</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Estimated Duration
                    </label>
                    <input
                      type="text"
                      value={editDuration}
                      onChange={(e) => setEditDuration(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Detailed Description
                  </label>
                  <textarea
                    rows={4}
                    value={editDescription}
                    onChange={(e) => setEditDescription(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-indigo-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Required Skills (comma-separated)
                  </label>
                  <input
                    type="text"
                    value={editSkills}
                    onChange={(e) => setEditSkills(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-indigo-500 focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Deliverables (one per line)
                    </label>
                    <textarea
                      rows={4}
                      value={editDeliverables}
                      onChange={(e) => setEditDeliverables(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-indigo-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Milestones (one per line)
                    </label>
                    <textarea
                      rows={4}
                      value={editMilestones}
                      onChange={(e) => setEditMilestones(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-indigo-500 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditing(false)}
                  className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
                >
                  Save Changes
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Right Column — Action Panel */}
        <div className="lg:col-span-5 space-y-6">
          {role === "student" ? (
            <>
              {/* Student Application Card */}
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-5">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-slate-900">
                    {studentApplication
                      ? "Your Application"
                      : "Apply to This Project"}
                  </h2>
                  {studentApplication && (
                    <ApplicationStatusBadge status={studentApplication.status} />
                  )}
                </div>

                {studentApplication ? (
                  <div className="space-y-4">
                    <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-4 space-y-2">
                      <div className="text-xs font-medium text-slate-500">
                        Submitted Proposal ({studentProfile.name})
                      </div>
                      <p className="text-sm text-slate-700 whitespace-pre-line leading-relaxed">
                        {studentApplication.proposal}
                      </p>
                    </div>

                    {studentApplication.status === "Pending" && (
                      <p className="text-xs text-slate-600 bg-amber-50/70 border border-amber-200/80 rounded-xl px-3.5 py-2.5">
                        Your application is pending business review. You can
                        switch to <strong>Business Mode</strong> in the top bar
                        to accept or reject it for the demo.
                      </p>
                    )}

                    {studentApplication.status === "Rejected" && (
                      <p className="text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-3.5 py-2.5">
                        This application was not selected. Explore other open
                        projects to apply.
                      </p>
                    )}
                  </div>
                ) : project.status === "closed" ||
                  project.status === "completed" ? (
                  <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 text-sm text-slate-600">
                    This project is currently{" "}
                    <strong>{project.status}</strong> and is not accepting new
                    applications.
                  </div>
                ) : (
                  <form onSubmit={handleApplySubmit} className="space-y-4">
                    <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-3.5 space-y-1">
                      <div className="text-xs font-medium text-slate-500">
                        Applying as
                      </div>
                      <div className="text-sm font-semibold text-slate-900">
                        {studentProfile.name}
                      </div>
                      <div className="text-xs text-slate-600">
                        Skills:{" "}
                        {studentProfile.skills.join(", ") || "None listed"}
                      </div>
                    </div>

                    {/* AI Proposal Assistant */}
                    <div className="rounded-xl border border-indigo-200/80 bg-indigo-50/40 p-4 space-y-3">
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-indigo-700">
                        <Sparkles className="h-3.5 w-3.5" />
                        <span>Optional: Draft Proposal with Gemini AI</span>
                      </div>
                      <textarea
                        rows={2}
                        value={approachNote}
                        onChange={(e) => setApproachNote(e.target.value)}
                        placeholder="Briefly explain how you'd approach this project (e.g., 'I've built React CRUD dashboards before and can ship the inventory tracker in 2 weeks')..."
                        className="w-full rounded-lg border border-indigo-200 bg-white px-3 py-2 text-xs text-slate-800 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={handleGenerateProposal}
                        disabled={aiLoading}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700 disabled:opacity-60 transition-colors"
                      >
                        {aiLoading ? (
                          <>
                            <Loader2 className="h-3.5 w-3.5 animate-spin" />
                            Drafting with Gemini...
                          </>
                        ) : (
                          <>
                            <Sparkles className="h-3.5 w-3.5" />
                            Generate Editable Proposal
                          </>
                        )}
                      </button>

                      {aiError && (
                        <div className="flex items-start gap-2 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-700">
                          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                          <span>{aiError}</span>
                        </div>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Application Proposal
                      </label>
                      <textarea
                        rows={6}
                        value={proposal}
                        onChange={(e) => setProposal(e.target.value)}
                        placeholder="Describe why you're interested, relevant skills you'll use, and how you plan to deliver the milestones..."
                        className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/15"
                        required
                      />
                    </div>

                    {applyError && (
                      <div className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-700">
                        <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                        <span>{applyError}</span>
                      </div>
                    )}

                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-indigo-700 transition-colors"
                    >
                      <Send className="h-4 w-4" />
                      Submit Application
                    </button>
                  </form>
                )}
              </div>

              {/* Work Submission Card (when Accepted) */}
              {studentApplication?.status === "Accepted" && (
                <div className="rounded-2xl border border-emerald-200 bg-white p-6 shadow-xs space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-lg font-semibold text-slate-900">
                      Submit Completed Work
                    </h2>
                    {existingSubmission && (
                      <SubmissionStatusBadge status={existingSubmission.status} />
                    )}
                  </div>

                  {existingSubmission?.businessFeedback && (
                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs text-slate-700 space-y-1">
                      <div className="font-semibold text-slate-900">
                        Business Review Feedback
                      </div>
                      <p>{existingSubmission.businessFeedback}</p>
                    </div>
                  )}

                  {existingSubmission?.status === "Approved" ? (
                    <div className="space-y-3">
                      <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 text-sm text-emerald-900 space-y-1.5">
                        <div className="font-semibold flex items-center gap-1.5">
                          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                          Business-Approved & Added to Portfolio
                        </div>
                        <p className="text-xs text-emerald-800">
                          {existingSubmission.description}
                        </p>
                        <a
                          href={existingSubmission.workUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:underline pt-1"
                        >
                          View Submitted Work
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      </div>
                      <Link
                        href="/dashboard/student/portfolio"
                        className="inline-flex items-center justify-center w-full rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 transition-colors"
                      >
                        View in Student Portfolio
                      </Link>
                    </div>
                  ) : (
                    <form onSubmit={handleWorkSubmit} className="space-y-3.5">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Project URL (GitHub Repository or Live Demo)
                        </label>
                        <input
                          type="url"
                          value={workUrl}
                          onChange={(e) => setWorkUrl(e.target.value)}
                          placeholder="https://github.com/username/project-repo"
                          className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-indigo-500 focus:outline-none"
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Summary of Completed Work
                        </label>
                        <textarea
                          rows={4}
                          value={workDescription}
                          onChange={(e) => setWorkDescription(e.target.value)}
                          placeholder="Describe what you built, how deliverables were met, and any instructions for the business owner..."
                          className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-indigo-500 focus:outline-none"
                          required
                        />
                      </div>

                      {workError && (
                        <div className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-700">
                          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                          <span>{workError}</span>
                        </div>
                      )}

                      <button
                        type="submit"
                        className="w-full rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 transition-colors"
                      >
                        {existingSubmission
                          ? "Update Submission for Review"
                          : "Submit for Business Review"}
                      </button>
                    </form>
                  )}
                </div>
              )}
            </>
          ) : (
            /* Business Owner Management Panel */
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
              <h2 className="text-lg font-semibold text-slate-900">
                Manage Project (Business Mode)
              </h2>
              <p className="text-sm text-slate-600">
                {projectApplications.length}{" "}
                {projectApplications.length === 1
                  ? "application"
                  : "applications"}{" "}
                received for this project.
              </p>

              <div className="flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={() => setEditing((prev) => !prev)}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-800 hover:bg-slate-50 transition-colors"
                >
                  <Pencil className="h-4 w-4 text-indigo-600" />
                  {editing ? "Close Editor" : "Edit Project Details"}
                </button>

                {project.status === "closed" ? (
                  <button
                    type="button"
                    onClick={() => setProjectStatus(project.id, "open")}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-medium text-emerald-700 hover:bg-emerald-100 transition-colors"
                  >
                    <Unlock className="h-4 w-4" />
                    Reopen Project
                  </button>
                ) : (
                  project.status !== "completed" && (
                    <button
                      type="button"
                      onClick={() => setProjectStatus(project.id, "closed")}
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100 transition-colors"
                    >
                      <Lock className="h-4 w-4" />
                      Close Project
                    </button>
                  )
                )}

                <Link
                  href="/dashboard/business/applications"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 transition-colors"
                >
                  Review Applications & Submissions
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
