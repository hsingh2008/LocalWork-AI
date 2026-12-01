"use client";

import React from "react";
import type {
  ApplicationStatus,
  ProjectDifficulty,
  ProjectStatus,
  SubmissionStatus,
} from "@/types/localwork";

const PROJECT_STATUS_STYLES: Record<
  ProjectStatus,
  { label: string; classes: string }
> = {
  open: {
    label: "Open",
    classes: "bg-emerald-50 text-emerald-700 border-emerald-200/80",
  },
  in_progress: {
    label: "In Progress",
    classes: "bg-indigo-50 text-indigo-700 border-indigo-200/80",
  },
  closed: {
    label: "Closed",
    classes: "bg-slate-100 text-slate-600 border-slate-200",
  },
  completed: {
    label: "Completed",
    classes: "bg-violet-50 text-violet-700 border-violet-200/80",
  },
};

const DIFFICULTY_STYLES: Record<ProjectDifficulty, string> = {
  Beginner: "bg-sky-50 text-sky-700 border-sky-200/80",
  Intermediate: "bg-amber-50 text-amber-700 border-amber-200/80",
  Advanced: "bg-rose-50 text-rose-700 border-rose-200/80",
};

const APPLICATION_STATUS_STYLES: Record<ApplicationStatus, string> = {
  Pending: "bg-amber-50 text-amber-700 border-amber-200/80",
  Accepted: "bg-emerald-50 text-emerald-700 border-emerald-200/80",
  Rejected: "bg-rose-50 text-rose-700 border-rose-200/80",
};

const SUBMISSION_STATUS_STYLES: Record<SubmissionStatus, string> = {
  "Pending Review": "bg-amber-50 text-amber-700 border-amber-200/80",
  "Changes Requested": "bg-orange-50 text-orange-700 border-orange-200/80",
  Approved: "bg-emerald-50 text-emerald-700 border-emerald-200/80",
};

export function ProjectStatusBadge({ status }: { status: ProjectStatus }) {
  const cfg = PROJECT_STATUS_STYLES[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${cfg.classes}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {cfg.label}
    </span>
  );
}

export function DifficultyBadge({
  difficulty,
}: {
  difficulty: ProjectDifficulty;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${DIFFICULTY_STYLES[difficulty]}`}
    >
      {difficulty}
    </span>
  );
}

export function ApplicationStatusBadge({
  status,
}: {
  status: ApplicationStatus;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${APPLICATION_STATUS_STYLES[status]}`}
    >
      {status}
    </span>
  );
}

export function SubmissionStatusBadge({
  status,
}: {
  status: SubmissionStatus;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${SUBMISSION_STATUS_STYLES[status]}`}
    >
      {status}
    </span>
  );
}
