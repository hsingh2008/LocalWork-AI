"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Compass,
  ExternalLink,
  GraduationCap,
  Layers,
  Pencil,
  Plus,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import { useLocalWork } from "@/context/LocalWorkContext";
import { ProjectCard } from "@/components/ProjectCard";
import {
  ApplicationStatusBadge,
  SubmissionStatusBadge,
} from "@/components/StatusBadge";

export default function StudentDashboardPage() {
  const {
    studentProfile,
    updateStudentProfile,
    projects,
    applications,
    submissions,
  } = useLocalWork();

  const [editingProfile, setEditingProfile] = useState(false);
  const [nameInput, setNameInput] = useState(studentProfile.name);
  const [collegeInput, setCollegeInput] = useState(studentProfile.college);
  const [bioInput, setBioInput] = useState(studentProfile.bio);
  const [skillInput, setSkillInput] = useState("");
  const [skillsDraft, setSkillsDraft] = useState<string[]>(
    studentProfile.skills
  );

  const openEditor = () => {
    setNameInput(studentProfile.name);
    setCollegeInput(studentProfile.college);
    setBioInput(studentProfile.bio);
    setSkillsDraft(studentProfile.skills);
    setEditingProfile(true);
  };

  const addSkill = () => {
    const trimmed = skillInput.trim();
    if (!trimmed) return;
    if (
      !skillsDraft.some((s) => s.toLowerCase() === trimmed.toLowerCase())
    ) {
      setSkillsDraft((prev) => [...prev, trimmed]);
    }
    setSkillInput("");
  };

  const removeSkill = (skill: string) => {
    setSkillsDraft((prev) => prev.filter((s) => s !== skill));
  };

  const saveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateStudentProfile({
      name: nameInput.trim() || studentProfile.name,
      college: collegeInput.trim() || studentProfile.college,
      bio: bioInput.trim(),
      skills: skillsDraft,
    });
    setEditingProfile(false);
  };

  const myApplications = useMemo(
    () => applications.filter((a) => a.studentId === studentProfile.id),
    [applications, studentProfile.id]
  );

  const acceptedApplications = useMemo(
    () => myApplications.filter((a) => a.status === "Accepted"),
    [myApplications]
  );

  const mySubmissions = useMemo(
    () => submissions.filter((s) => s.studentId === studentProfile.id),
    [submissions, studentProfile.id]
  );

  const approvedSubmissions = useMemo(
    () => mySubmissions.filter((s) => s.status === "Approved"),
    [mySubmissions]
  );

  const availableProjects = useMemo(
    () => projects.filter((p) => p.status === "open"),
    [projects]
  );

  const studentSkillSet = useMemo(
    () => new Set(studentProfile.skills.map((s) => s.toLowerCase())),
    [studentProfile.skills]
  );

  const recommendedProjects = useMemo(() => {
    const appliedIds = new Set(myApplications.map((a) => a.projectId));
    return availableProjects
      .filter((p) => !appliedIds.has(p.id))
      .map((project) => {
        const matchCount = project.requiredSkills.filter((skill) =>
          studentSkillSet.has(skill.toLowerCase())
        ).length;
        return { project, matchCount };
      })
      .sort((a, b) => b.matchCount - a.matchCount)
      .slice(0, 3);
  }, [availableProjects, myApplications, studentSkillSet]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-indigo-600">
            <GraduationCap className="h-3.5 w-3.5" />
            <span>Student Dashboard</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Welcome back, {studentProfile.name}
          </h1>
          <p className="text-sm text-slate-600">
            Track your applications, collaborate with businesses, and build a
            business-approved portfolio.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 transition-colors"
          >
            <Compass className="h-4 w-4" />
            Explore Projects
          </Link>
          <Link
            href="/dashboard/student/portfolio"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 transition-colors"
          >
            <Award className="h-4 w-4 text-indigo-600" />
            View Portfolio
          </Link>
        </div>
      </div>

      {/* Live Calculated Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="text-xs font-medium text-slate-500">
            Available Open Projects
          </div>
          <div className="mt-2 text-2xl font-bold text-slate-900">
            {availableProjects.length}
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="text-xs font-medium text-slate-500">
            Active Applications
          </div>
          <div className="mt-2 text-2xl font-bold text-slate-900">
            {myApplications.length}
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="text-xs font-medium text-slate-500">
            Accepted Projects
          </div>
          <div className="mt-2 text-2xl font-bold text-emerald-600">
            {acceptedApplications.length}
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="text-xs font-medium text-slate-500">
            Completed & Approved
          </div>
          <div className="mt-2 text-2xl font-bold text-indigo-600">
            {approvedSubmissions.length}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Profile & Skills */}
        <div className="lg:col-span-4 space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-slate-900">
                Profile & Skills
              </h2>
              {!editingProfile && (
                <button
                  type="button"
                  onClick={openEditor}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-700"
                >
                  <Pencil className="h-3.5 w-3.5" />
                  Edit
                </button>
              )}
            </div>

            {editingProfile ? (
              <form onSubmit={saveProfile} className="space-y-3.5">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    College / University
                  </label>
                  <input
                    type="text"
                    value={collegeInput}
                    onChange={(e) => setCollegeInput(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Short Bio
                  </label>
                  <textarea
                    rows={3}
                    value={bioInput}
                    onChange={(e) => setBioInput(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Skills
                  </label>
                  <div className="flex gap-1.5 mb-2">
                    <input
                      type="text"
                      value={skillInput}
                      onChange={(e) => setSkillInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          addSkill();
                        }
                      }}
                      placeholder="Add a skill (e.g. Python)"
                      className="flex-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs focus:border-indigo-500 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={addSkill}
                      className="inline-flex items-center rounded-lg bg-slate-900 px-2.5 py-1.5 text-xs font-medium text-white hover:bg-slate-800"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {skillsDraft.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center gap-1 rounded-md bg-indigo-50 px-2 py-0.5 text-xs font-medium text-indigo-700 border border-indigo-200/80"
                      >
                        {skill}
                        <button
                          type="button"
                          onClick={() => removeSkill(skill)}
                          className="text-indigo-400 hover:text-indigo-700"
                          aria-label={`Remove ${skill}`}
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setEditingProfile(false)}
                    className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700"
                  >
                    Save Profile
                  </button>
                </div>
              </form>
            ) : (
              <div className="space-y-4">
                <div>
                  <div className="text-sm font-semibold text-slate-900">
                    {studentProfile.name}
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5">
                    {studentProfile.college}
                  </div>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {studentProfile.bio}
                </p>
                <div className="space-y-1.5">
                  <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Skills
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {studentProfile.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 border border-slate-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Portfolio Preview */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-slate-900">
                Portfolio Preview
              </h2>
              <Link
                href="/dashboard/student/portfolio"
                className="text-xs font-semibold text-indigo-600 hover:text-indigo-700"
              >
                Full View
              </Link>
            </div>

            {approvedSubmissions.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50/70 p-4 text-center space-y-1.5">
                <Layers className="h-5 w-5 text-slate-400 mx-auto" />
                <p className="text-xs font-medium text-slate-700">
                  No business-approved projects yet
                </p>
                <p className="text-xs text-slate-500">
                  Complete an accepted project and get business approval to
                  showcase it here.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {approvedSubmissions.map((sub) => (
                  <div
                    key={sub.id}
                    className="rounded-xl border border-emerald-200/80 bg-emerald-50/40 p-3.5 space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-slate-900 truncate">
                        {sub.projectTitle}
                      </span>
                      <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                    </div>
                    <div className="text-xs text-slate-600">
                      {sub.businessName}
                    </div>
                    <a
                      href={sub.workUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-indigo-600 hover:underline"
                    >
                      Open Work URL
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Applications, Accepted, Recommended */}
        <div className="lg:col-span-8 space-y-8">
          {/* Accepted & In-Progress Projects */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-900">
                Accepted & Active Projects
              </h2>
              <span className="text-xs font-medium text-slate-500">
                {acceptedApplications.length} accepted
              </span>
            </div>

            {acceptedApplications.length === 0 ? (
              <p className="text-sm text-slate-600">
                No accepted projects yet. Apply to open projects below, then
                accept your application in Business Mode to test work
                submission.
              </p>
            ) : (
              <div className="space-y-3">
                {acceptedApplications.map((app) => {
                  const proj = projects.find((p) => p.id === app.projectId);
                  const sub = mySubmissions.find(
                    (s) => s.projectId === app.projectId
                  );
                  if (!proj) return null;

                  return (
                    <div
                      key={app.id}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl border border-slate-200 p-4 bg-slate-50/50"
                    >
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <Link
                            href={`/projects/${proj.id}`}
                            className="text-sm font-semibold text-slate-900 hover:text-indigo-600"
                          >
                            {proj.title}
                          </Link>
                          {sub && <SubmissionStatusBadge status={sub.status} />}
                        </div>
                        <div className="text-xs text-slate-600">
                          {proj.businessName} • {proj.estimatedDuration}
                        </div>
                      </div>

                      <Link
                        href={`/projects/${proj.id}`}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-indigo-700 shrink-0"
                      >
                        {sub ? "View Submission" : "Submit Work"}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {/* My Applications */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-900">
                Your Applications
              </h2>
              <span className="text-xs font-medium text-slate-500">
                {myApplications.length} total
              </span>
            </div>

            {myApplications.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-200 p-6 text-center space-y-2">
                <Send className="h-5 w-5 text-slate-400 mx-auto" />
                <p className="text-sm font-medium text-slate-800">
                  You haven&apos;t applied to any projects yet
                </p>
                <p className="text-xs text-slate-500">
                  Open any project below to write or AI-draft your first
                  application proposal.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {myApplications.map((app) => {
                  const proj = projects.find((p) => p.id === app.projectId);
                  if (!proj) return null;
                  return (
                    <div
                      key={app.id}
                      className="rounded-xl border border-slate-200 p-4 space-y-2"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <Link
                          href={`/projects/${proj.id}`}
                          className="text-sm font-semibold text-slate-900 hover:text-indigo-600"
                        >
                          {proj.title}
                        </Link>
                        <ApplicationStatusBadge status={app.status} />
                      </div>
                      <p className="text-xs text-slate-600 line-clamp-2">
                        {app.proposal}
                      </p>
                      <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
                        <span>{proj.businessName}</span>
                        <Link
                          href={`/projects/${proj.id}`}
                          className="font-medium text-indigo-600 hover:underline"
                        >
                          Open Project
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {/* Recommended Projects */}
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-indigo-600" />
                <h2 className="text-lg font-semibold text-slate-900">
                  Recommended Projects for Your Skills
                </h2>
              </div>
              <Link
                href="/projects"
                className="text-xs font-semibold text-indigo-600 hover:text-indigo-700"
              >
                See all projects
              </Link>
            </div>

            {recommendedProjects.length === 0 ? (
              <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-600">
                You&apos;ve applied to all currently open projects, or no open
                projects remain. Check back or post a new project in Business
                Mode!
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {recommendedProjects.map(({ project, matchCount }) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    applicationCount={
                      applications.filter((a) => a.projectId === project.id)
                        .length
                    }
                    highlightMatchCount={matchCount}
                  />
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
