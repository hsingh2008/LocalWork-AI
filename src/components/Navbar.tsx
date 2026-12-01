"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowRight,
  Briefcase,
  Compass,
  GraduationCap,
  Layers,
  LogIn,
  LogOut,
  Menu,
  Plus,
  RotateCcw,
  Sparkles,
  X,
} from "lucide-react";
import { useLocalWork } from "@/context/LocalWorkContext";

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { role, isSignedIn, setRole, signOutDemo, resetDemoData } =
    useLocalWork();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isDashboardRoute = pathname.startsWith("/dashboard");
  const showAuthenticatedNav = isSignedIn || isDashboardRoute;

  const handleSwitchRole = (targetRole: "student" | "business") => {
    setRole(targetRole);
    setMobileOpen(false);
    if (
      targetRole === "business" &&
      pathname.startsWith("/dashboard/student")
    ) {
      router.push("/dashboard/business");
    } else if (
      targetRole === "student" &&
      pathname.startsWith("/dashboard/business")
    ) {
      router.push("/dashboard/student");
    }
  };

  const handleLogout = () => {
    signOutDemo();
    setMobileOpen(false);
    router.push("/login");
  };

  const navLinks = showAuthenticatedNav
    ? [
        { href: "/projects", label: "Explore Projects", icon: Compass },
        ...(role === "student"
          ? [
              {
                href: "/dashboard/student",
                label: "Student Dashboard",
                icon: GraduationCap,
              },
              {
                href: "/dashboard/student/portfolio",
                label: "Portfolio",
                icon: Layers,
              },
            ]
          : [
              {
                href: "/dashboard/business",
                label: "Business Dashboard",
                icon: Briefcase,
              },
              {
                href: "/dashboard/business/applications",
                label: "Applications",
                icon: Layers,
              },
            ]),
      ]
    : [{ href: "/projects", label: "Explore Projects", icon: Compass }];

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      {/* Demo Mode Banner */}
      <div className="bg-slate-900 text-slate-200 text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded bg-indigo-500/20 px-1.5 py-0.5 font-medium text-indigo-300 border border-indigo-400/30">
              Demo Mode
            </span>
            <span className="text-slate-300 hidden sm:inline">
              Local browser persistence enabled — switch roles anytime to test
              both sides.
            </span>
            <span className="text-slate-300 sm:hidden">
              LocalStorage demo — switch roles anytime.
            </span>
          </div>
          <div className="flex items-center gap-3">
            {showAuthenticatedNav && (
              <Link
                href="/login"
                className="text-slate-300 hover:text-white transition-colors hidden sm:inline"
              >
                Switch Account
              </Link>
            )}
            <button
              type="button"
              onClick={resetDemoData}
              className="inline-flex items-center gap-1 text-slate-400 hover:text-white transition-colors"
              title="Reset demo projects and applications"
            >
              <RotateCcw className="h-3 w-3" />
              <span>Reset Demo</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Brand */}
          <Link
            href="/"
            className="flex items-center gap-2.5 group shrink-0"
            onClick={() => setMobileOpen(false)}
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm shadow-indigo-600/25 group-hover:bg-indigo-700 transition-colors">
              <Sparkles className="h-4.5 w-4.5" />
            </div>
            <div className="flex flex-col">
              <span className="text-base font-semibold tracking-tight text-slate-900 leading-none">
                LocalWork<span className="text-indigo-600"> AI</span>
              </span>
              <span className="text-[11px] text-slate-500 leading-none mt-1 hidden sm:block">
                Real Problems. Real Experience.
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const active =
                pathname === link.href ||
                (link.href !== "/" &&
                  pathname.startsWith(link.href) &&
                  !(
                    link.href === "/dashboard/student" &&
                    pathname.startsWith("/dashboard/student/portfolio")
                  ) &&
                  !(
                    link.href === "/dashboard/business" &&
                    pathname.startsWith("/dashboard/business/applications")
                  ));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    active
                      ? "bg-indigo-50 text-indigo-700"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right controls */}
          <div className="hidden md:flex items-center gap-2.5">
            {showAuthenticatedNav ? (
              <>
                {/* Role Switcher */}
                <div
                  className="inline-flex rounded-lg border border-slate-200 bg-slate-100/80 p-0.5"
                  role="group"
                  aria-label="Switch demo role"
                >
                  <button
                    type="button"
                    onClick={() => handleSwitchRole("student")}
                    className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-all ${
                      role === "student"
                        ? "bg-white text-slate-900 shadow-xs"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    <GraduationCap className="h-3.5 w-3.5 text-indigo-600" />
                    Student
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSwitchRole("business")}
                    className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-all ${
                      role === "business"
                        ? "bg-white text-slate-900 shadow-xs"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    <Briefcase className="h-3.5 w-3.5 text-violet-600" />
                    Business
                  </button>
                </div>

                {role === "business" ? (
                  <Link
                    href="/dashboard/business/new"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-2 text-sm font-medium text-white shadow-xs hover:bg-indigo-700 transition-colors"
                  >
                    <Plus className="h-4 w-4" />
                    Post Challenge
                  </Link>
                ) : (
                  <Link
                    href="/projects"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-2 text-sm font-medium text-white shadow-xs hover:bg-indigo-700 transition-colors"
                  >
                    Find Projects
                  </Link>
                )}

                <button
                  type="button"
                  onClick={handleLogout}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition-colors"
                  title="Logout / Switch Account"
                >
                  <LogOut className="h-3.5 w-3.5 text-slate-500" />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition-colors"
                >
                  <LogIn className="h-4 w-4 text-slate-500" />
                  Sign In
                </Link>
                <Link
                  href="/login"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-xs hover:bg-indigo-700 transition-colors"
                >
                  <span>Get Started</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-100"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-4">
          {showAuthenticatedNav && (
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
              <span className="text-xs font-medium text-slate-500">
                Active Demo Role
              </span>
              <div className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-0.5">
                <button
                  type="button"
                  onClick={() => handleSwitchRole("student")}
                  className={`rounded-md px-3 py-1 text-xs font-medium ${
                    role === "student"
                      ? "bg-white text-slate-900 shadow-xs"
                      : "text-slate-600"
                  }`}
                >
                  Student
                </button>
                <button
                  type="button"
                  onClick={() => handleSwitchRole("business")}
                  className={`rounded-md px-3 py-1 text-xs font-medium ${
                    role === "business"
                      ? "bg-white text-slate-900 shadow-xs"
                      : "text-slate-600"
                  }`}
                >
                  Business
                </button>
              </div>
            </div>
          )}

          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`inline-flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium ${
                    pathname === link.href
                      ? "bg-indigo-50 text-indigo-700"
                      : "text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {showAuthenticatedNav ? (
            <div className="space-y-2">
              <Link
                href={
                  role === "business" ? "/dashboard/business/new" : "/projects"
                }
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-indigo-700"
              >
                {role === "business" ? "Post New Challenge" : "Explore Projects"}
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                <LogOut className="h-4 w-4 text-slate-500" />
                Logout / Switch Account
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-2.5">
              <Link
                href="/login"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                <LogIn className="h-4 w-4 text-slate-500" />
                Sign In
              </Link>
              <Link
                href="/login"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
              >
                Get Started
              </Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
