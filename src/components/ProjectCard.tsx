"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Building2,
  Clock,
  Layers,
  MapPin,
  Users,
} from "lucide-react";
import type { Project } from "@/types/localwork";
import { DifficultyBadge, ProjectStatusBadge } from "./StatusBadge";

interface ProjectCardProps {
  project: Project;
  applicationCount?: number;
  highlightMatchCount?: number;
}

export function ProjectCard({
  project,
  applicationCount = 0,
  highlightMatchCount,
}: ProjectCardProps) {
  return (
    <div className="group flex flex-col justify-between rounded-xl border border-slate-200/90 bg-white p-5 shadow-xs hover:border-indigo-200 hover:shadow-md hover:shadow-indigo-950/5 transition-all duration-200">
      <div className="space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <ProjectStatusBadge status={project.status} />
            <DifficultyBadge difficulty={project.difficulty} />
          </div>
          {project.isSample && (
            <span className="inline-flex items-center rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600 border border-slate-200/80">
              Sample Example
            </span>
          )}
        </div>

        <div>
          <div className="flex items-center gap-1.5 text-xs font-medium text-indigo-600 mb-1">
            <Layers className="h-3.5 w-3.5" />
            <span>{project.category}</span>
          </div>
          <Link href={`/projects/${project.id}`}>
            <h3 className="text-base font-semibold text-slate-900 group-hover:text-indigo-600 transition-colors line-clamp-2">
              {project.title}
            </h3>
          </Link>
          <p className="mt-1.5 text-sm text-slate-600 line-clamp-2 leading-relaxed">
            {project.summary}
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {project.requiredSkills.slice(0, 4).map((skill) => (
            <span
              key={skill}
              className="rounded-md bg-slate-50 px-2 py-0.5 text-xs font-medium text-slate-700 border border-slate-200/70"
            >
              {skill}
            </span>
          ))}
          {project.requiredSkills.length > 4 && (
            <span className="rounded-md bg-slate-50 px-2 py-0.5 text-xs text-slate-500 border border-slate-200/70">
              +{project.requiredSkills.length - 4}
            </span>
          )}
        </div>
      </div>

      <div className="mt-5 pt-4 border-t border-slate-100 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <span className="inline-flex items-center gap-1 font-medium text-slate-700">
            <Building2 className="h-3.5 w-3.5 text-slate-400" />
            {project.businessName}
          </span>
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5 text-slate-400" />
            {project.businessLocation}
          </span>
        </div>

        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-3 text-xs text-slate-500">
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5 text-slate-400" />
              {project.estimatedDuration}
            </span>
            <span className="inline-flex items-center gap-1">
              <Users className="h-3.5 w-3.5 text-slate-400" />
              {applicationCount}{" "}
              {applicationCount === 1 ? "applicant" : "applicants"}
            </span>
            {typeof highlightMatchCount === "number" &&
              highlightMatchCount > 0 && (
                <span className="text-indigo-600 font-medium">
                  {highlightMatchCount} skill match
                </span>
              )}
          </div>

          <Link
            href={`/projects/${project.id}`}
            className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-700 transition-colors"
          >
            View Details
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
