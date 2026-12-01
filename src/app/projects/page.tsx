"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Filter, Plus, Search, Sparkles, X } from "lucide-react";
import { useLocalWork } from "@/context/LocalWorkContext";
import { ProjectCard } from "@/components/ProjectCard";
import type { ProjectDifficulty } from "@/types/localwork";

export default function ProjectsPage() {
  const { projects, applications, studentProfile, role } = useLocalWork();

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedSkill, setSelectedSkill] = useState<string>("All");
  const [selectedDifficulty, setSelectedDifficulty] = useState<
    "All" | ProjectDifficulty
  >("All");
  const [onlyOpen, setOnlyOpen] = useState<boolean>(false);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.category)));
    return ["All", ...unique];
  }, [projects]);

  const allSkills = useMemo(() => {
    const unique = Array.from(
      new Set(projects.flatMap((p) => p.requiredSkills))
    ).sort((a, b) => a.localeCompare(b));
    return ["All", ...unique];
  }, [projects]);

  const studentSkillSet = useMemo(
    () => new Set(studentProfile.skills.map((s) => s.toLowerCase())),
    [studentProfile.skills]
  );

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return projects.filter((project) => {
      if (onlyOpen && project.status !== "open") return false;
      if (selectedCategory !== "All" && project.category !== selectedCategory)
        return false;
      if (
        selectedDifficulty !== "All" &&
        project.difficulty !== selectedDifficulty
      )
        return false;
      if (
        selectedSkill !== "All" &&
        !project.requiredSkills.some(
          (skill) => skill.toLowerCase() === selectedSkill.toLowerCase()
        )
      )
        return false;

      if (!query) return true;
      const haystack = [
        project.title,
        project.summary,
        project.description,
        project.businessName,
        project.category,
        ...project.requiredSkills,
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(query);
    });
  }, [
    projects,
    searchQuery,
    selectedCategory,
    selectedSkill,
    selectedDifficulty,
    onlyOpen,
  ]);

  const hasActiveFilters =
    searchQuery.trim() !== "" ||
    selectedCategory !== "All" ||
    selectedSkill !== "All" ||
    selectedDifficulty !== "All" ||
    onlyOpen;

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedCategory("All");
    setSelectedSkill("All");
    setSelectedDifficulty("All");
    setOnlyOpen(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-indigo-600">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Project Marketplace</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Explore Real-World Business Challenges
          </h1>
          <p className="text-sm text-slate-600 max-w-2xl">
            Browse projects posted by local businesses and community
            organizations. Filter by category, skill, or difficulty to find your
            next build.
          </p>
        </div>

        {role === "business" && (
          <Link
            href="/dashboard/business/new"
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-indigo-700 transition-colors shrink-0"
          >
            <Plus className="h-4 w-4" />
            Post New Challenge
          </Link>
        )}
      </div>

      {/* Search & Filter Panel */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          {/* Search Input */}
          <div className="md:col-span-5 relative">
            <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by title, skill, business, or keyword..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50/60 pl-10 pr-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/15"
            />
          </div>

          {/* Category Dropdown */}
          <div className="md:col-span-3">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              aria-label="Filter by category"
              className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-sm text-slate-800 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/15"
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category === "All" ? "All Categories" : category}
                </option>
              ))}
            </select>
          </div>

          {/* Skill Dropdown */}
          <div className="md:col-span-2">
            <select
              value={selectedSkill}
              onChange={(e) => setSelectedSkill(e.target.value)}
              aria-label="Filter by skill"
              className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-sm text-slate-800 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/15"
            >
              {allSkills.map((skill) => (
                <option key={skill} value={skill}>
                  {skill === "All" ? "All Skills" : skill}
                </option>
              ))}
            </select>
          </div>

          {/* Difficulty Dropdown */}
          <div className="md:col-span-2">
            <select
              value={selectedDifficulty}
              onChange={(e) =>
                setSelectedDifficulty(
                  e.target.value as "All" | ProjectDifficulty
                )
              }
              aria-label="Filter by difficulty"
              className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-sm text-slate-800 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/15"
            >
              <option value="All">All Levels</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex flex-wrap items-center gap-3">
            <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={onlyOpen}
                onChange={(e) => setOnlyOpen(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
              />
              Show open projects only
            </label>

            <span className="text-xs text-slate-500">
              Showing{" "}
              <strong className="text-slate-800">
                {filteredProjects.length}
              </strong>{" "}
              of {projects.length} projects
            </span>
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors"
            >
              <X className="h-3.5 w-3.5" />
              Clear filters
            </button>
          )}
        </div>
      </div>

      {/* Results Grid */}
      {filteredProjects.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center space-y-3">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-slate-500">
            <Filter className="h-5 w-5" />
          </div>
          <h2 className="text-base font-semibold text-slate-900">
            No matching projects found
          </h2>
          <p className="text-sm text-slate-600 max-w-md mx-auto">
            Try adjusting your search keywords, skill filter, or category
            selection.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 transition-colors"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => {
            const matchCount = project.requiredSkills.filter((skill) =>
              studentSkillSet.has(skill.toLowerCase())
            ).length;
            return (
              <ProjectCard
                key={project.id}
                project={project}
                applicationCount={
                  applications.filter((a) => a.projectId === project.id).length
                }
                highlightMatchCount={role === "student" ? matchCount : undefined}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
