"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Loader2,
  Plus,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import { useLocalWork } from "@/context/LocalWorkContext";
import { PROJECT_CATEGORIES } from "@/data/sampleData";
import type { GeminiAnalyzedProject, ProjectDifficulty } from "@/types/localwork";

const EXAMPLE_PROBLEMS = [
  "I run a local grocery shop. I need an inventory management system to track products, stock and daily sales.",
  "We run a neighborhood dental clinic and lose appointments because reminders are sent manually over WhatsApp. We need a simple patient appointment tracker.",
  "Our community library lends books using paper cards and needs a web portal to check availability, due dates, and member borrowing history.",
];

export default function NewBusinessProjectPage() {
  const router = useRouter();
  const { businessProfile, createProject, notify } = useLocalWork();

  const [problemDescription, setProblemDescription] = useState("");
  const [analyzing, setAnalyzing] = useState(false);
  const [apiError, setApiError] = useState<{
    message: string;
    code?: string;
  } | null>(null);
  const [aiModelUsed, setAiModelUsed] = useState<string | null>(null);

  // Editable project brief state
  const [title, setTitle] = useState("");
  const [summary, setSummary] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<string>(PROJECT_CATEGORIES[0]);
  const [difficulty, setDifficulty] = useState<ProjectDifficulty>("Beginner");
  const [estimatedDuration, setEstimatedDuration] = useState("2-3 weeks");
  const [skills, setSkills] = useState<string[]>([]);
  const [skillInput, setSkillInput] = useState("");
  const [deliverablesText, setDeliverablesText] = useState("");
  const [milestonesText, setMilestonesText] = useState("");

  const handleAnalyzeWithGemini = async () => {
    setApiError(null);
    if (problemDescription.trim().length < 15) {
      setApiError({
        message:
          "Please describe your business problem in at least 15 characters before running Gemini AI analysis.",
      });
      return;
    }

    setAnalyzing(true);
    try {
      const response = await fetch("/api/ai/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "analyze_problem",
          problemDescription,
          businessName: businessProfile.businessName,
          businessIndustry: businessProfile.industry,
        }),
      });

      const data = (await response.json()) as {
        project?: GeminiAnalyzedProject;
        model?: string;
        error?: string;
        code?: string;
      };

      if (!response.ok || !data.project) {
        setApiError({
          message:
            data.error || "Gemini AI could not analyze this problem right now.",
          code: data.code,
        });
        return;
      }

      const p = data.project;
      setTitle(p.title);
      setSummary(p.summary);
      setDescription(p.description);
      setCategory(p.category);
      setDifficulty(p.difficulty);
      setEstimatedDuration(p.estimatedDuration);
      setSkills(p.requiredSkills);
      setDeliverablesText(p.deliverables.join("\n"));
      setMilestonesText(p.milestones.join("\n"));
      setAiModelUsed(data.model || "Gemini");
      notify(
        "success",
        "Gemini AI structured your project brief. Review and edit before publishing."
      );
    } catch {
      setApiError({
        message:
          "Failed to reach /api/ai/analyze. Check that the Next.js server is running.",
      });
    } finally {
      setAnalyzing(false);
    }
  };

  const addSkill = () => {
    const trimmed = skillInput.trim();
    if (!trimmed) return;
    if (!skills.some((s) => s.toLowerCase() === trimmed.toLowerCase())) {
      setSkills((prev) => [...prev, trimmed]);
    }
    setSkillInput("");
  };

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !summary.trim() || !description.trim()) {
      notify(
        "error",
        "Please fill in the project title, short summary, and description."
      );
      return;
    }

    const deliverables = deliverablesText
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);
    const milestones = milestonesText
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);

    const created = createProject({
      title,
      summary,
      description,
      category,
      requiredSkills: skills.length > 0 ? skills : ["React", "TypeScript"],
      difficulty,
      estimatedDuration: estimatedDuration.trim() || "2-3 weeks",
      deliverables:
        deliverables.length > 0
          ? deliverables
          : ["Working web application fulfilling business requirements"],
      milestones:
        milestones.length > 0
          ? milestones
          : ["Week 1: Core setup & prototype", "Week 2: Testing & handoff"],
      originalProblem: problemDescription,
    });

    router.push(`/projects/${created.id}`);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      <div className="space-y-2">
        <Link
          href="/dashboard/business"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-indigo-600"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Business Dashboard
        </Link>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
          Post a Business Challenge
        </h1>
        <p className="text-sm text-slate-600 max-w-2xl">
          Describe your operational bottleneck in plain language, let Gemini AI
          structure it into a clear student project brief, and edit anything
          before publishing.
        </p>
      </div>

      {/* Step 1: Problem Input + Gemini AI Analysis */}
      <section className="rounded-2xl border border-indigo-200/80 bg-white p-6 sm:p-7 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label
            htmlFor="business-problem"
            className="text-base font-semibold text-slate-900"
          >
            What problem does your business need to solve?
          </label>
          <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-medium text-indigo-700 border border-indigo-100">
            <Sparkles className="h-3.5 w-3.5" />
            Gemini AI Powered
          </span>
        </div>

        <textarea
          id="business-problem"
          rows={4}
          value={problemDescription}
          onChange={(e) => setProblemDescription(e.target.value)}
          placeholder="Example: I run a local grocery shop. I need an inventory management system to track products, stock and daily sales."
          className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/15"
        />

        {/* Example Chips */}
        <div className="space-y-2">
          <div className="text-xs font-medium text-slate-500">
            Try an example problem:
          </div>
          <div className="flex flex-wrap gap-2">
            {EXAMPLE_PROBLEMS.map((example, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setProblemDescription(example)}
                className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-left text-xs text-slate-700 hover:border-indigo-300 hover:bg-indigo-50/50 transition-colors"
              >
                {example.slice(0, 72)}...
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <button
            type="button"
            onClick={handleAnalyzeWithGemini}
            disabled={analyzing}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-indigo-700 disabled:opacity-60 transition-colors"
          >
            {analyzing ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Analyzing with Gemini AI...
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4" />
                Analyze with Gemini AI
              </>
            )}
          </button>

          {aiModelUsed && (
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-full px-3 py-1">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Structured with {aiModelUsed}
            </span>
          )}
        </div>

        {apiError && (
          <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800 space-y-1.5">
            <div className="flex items-start gap-2 font-semibold">
              <AlertCircle className="h-4.5 w-4.5 text-rose-600 shrink-0 mt-0.5" />
              <span>{apiError.message}</span>
            </div>
            {apiError.code === "MISSING_API_KEY" && (
              <p className="text-xs text-rose-700 pl-6">
                Open <code className="font-mono bg-rose-100 px-1 rounded">.env.local</code>,
                set <code className="font-mono bg-rose-100 px-1 rounded">GEMINI_API_KEY=your_key</code>,
                and restart <code className="font-mono bg-rose-100 px-1 rounded">npm run dev</code>.
                You can also fill out the project form below manually.
              </p>
            )}
          </div>
        )}
      </section>

      {/* Step 2: Editable Project Brief Form */}
      <form
        onSubmit={handlePublish}
        className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 shadow-xs space-y-6"
      >
        <div className="border-b border-slate-100 pb-4">
          <h2 className="text-lg font-semibold text-slate-900">
            Review & Edit Project Brief
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Generated fields appear here automatically. Edit any detail before
            publishing to students.
          </p>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Project Title *
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Grocery Store Inventory & Daily Sales Tracker"
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/15"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Short Summary *
            </label>
            <input
              type="text"
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="One-sentence summary of what the student will build"
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/15"
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none"
              >
                {PROJECT_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Difficulty
              </label>
              <select
                value={difficulty}
                onChange={(e) =>
                  setDifficulty(e.target.value as ProjectDifficulty)
                }
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none"
              >
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Estimated Duration
              </label>
              <input
                type="text"
                value={estimatedDuration}
                onChange={(e) => setEstimatedDuration(e.target.value)}
                placeholder="e.g., 2-3 weeks"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Detailed Description *
            </label>
            <textarea
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Explain the business context, daily workflow pain points, and what success looks like..."
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/15"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Required Skills
            </label>
            <div className="flex gap-2 mb-2.5">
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
                placeholder="Add skill (e.g., React, Tailwind CSS, Node.js)"
                className="flex-1 rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-indigo-500 focus:outline-none"
              />
              <button
                type="button"
                onClick={addSkill}
                className="inline-flex items-center gap-1 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800"
              >
                <Plus className="h-3.5 w-3.5" />
                Add
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="inline-flex items-center gap-1 rounded-lg bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-700 border border-indigo-200/80"
                >
                  {skill}
                  <button
                    type="button"
                    onClick={() =>
                      setSkills((prev) => prev.filter((s) => s !== skill))
                    }
                    className="text-indigo-400 hover:text-indigo-700"
                    aria-label={`Remove ${skill}`}
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Deliverables (one per line)
              </label>
              <textarea
                rows={4}
                value={deliverablesText}
                onChange={(e) => setDeliverablesText(e.target.value)}
                placeholder="Product catalog with stock count&#10;Daily sales adjustment form&#10;Low-stock alert view"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Suggested Milestones (one per line)
              </label>
              <textarea
                rows={4}
                value={milestonesText}
                onChange={(e) => setMilestonesText(e.target.value)}
                placeholder="Week 1: Core inventory catalog UI&#10;Week 2: Daily sales & low-stock alerts"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none"
              />
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-100">
          <span className="text-xs text-slate-500">
            Publishing as <strong>{businessProfile.businessName}</strong>
          </span>
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 transition-colors"
          >
            <Send className="h-4 w-4" />
            Publish Project
          </button>
        </div>
      </form>
    </div>
  );
}
