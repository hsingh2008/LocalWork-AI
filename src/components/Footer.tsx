import React from "react";
import Link from "next/link";
import { Sparkles } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2 space-y-3">
            <Link href="/" className="inline-flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white">
                <Sparkles className="h-4 w-4" />
              </div>
              <span className="text-base font-semibold text-slate-900">
                LocalWork <span className="text-indigo-600">AI</span>
              </span>
            </Link>
            <p className="text-sm text-slate-600 max-w-md leading-relaxed">
              Real Problems. Real Projects. Real Experience. Connecting students
              with neighborhood businesses and non-profits through Gemini
              AI-structured project briefs.
            </p>
            <p className="text-xs text-slate-500">
              Hackathon MVP — Demo data persists locally in your browser via
              localStorage.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">
              For Students
            </h3>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>
                <Link
                  href="/projects"
                  className="hover:text-indigo-600 transition-colors"
                >
                  Explore Projects
                </Link>
              </li>
              <li>
                <Link
                  href="/dashboard/student"
                  className="hover:text-indigo-600 transition-colors"
                >
                  Student Dashboard
                </Link>
              </li>
              <li>
                <Link
                  href="/dashboard/student/portfolio"
                  className="hover:text-indigo-600 transition-colors"
                >
                  Verified Portfolio
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">
              For Businesses
            </h3>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>
                <Link
                  href="/dashboard/business"
                  className="hover:text-indigo-600 transition-colors"
                >
                  Business Dashboard
                </Link>
              </li>
              <li>
                <Link
                  href="/dashboard/business/new"
                  className="hover:text-indigo-600 transition-colors"
                >
                  Post New Challenge
                </Link>
              </li>
              <li>
                <Link
                  href="/dashboard/business/applications"
                  className="hover:text-indigo-600 transition-colors"
                >
                  Review Applications
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>LocalWork AI Hackathon MVP</p>
          <p>Powered by Next.js, Tailwind CSS, and Google Gemini SDK</p>
        </div>
      </div>
    </footer>
  );
}
