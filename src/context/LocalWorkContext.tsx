"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  DEFAULT_BUSINESS_PROFILE,
  DEFAULT_STUDENT_PROFILE,
  INITIAL_APPLICATIONS,
  INITIAL_SUBMISSIONS,
  SAMPLE_PROJECTS,
} from "@/data/sampleData";
import type {
  Application,
  BusinessProfile,
  DemoRole,
  Project,
  ProjectDifficulty,
  ProjectStatus,
  ProjectSubmission,
  StudentProfile,
  ToastNotification,
} from "@/types/localwork";

const STORAGE_KEY = "localwork_ai_mvp_v1";

interface PersistedState {
  role: DemoRole;
  isSignedIn: boolean;
  studentProfile: StudentProfile;
  businessProfile: BusinessProfile;
  projects: Project[];
  applications: Application[];
  submissions: ProjectSubmission[];
}

export interface CreateProjectInput {
  title: string;
  summary: string;
  description: string;
  category: string;
  requiredSkills: string[];
  difficulty: ProjectDifficulty;
  estimatedDuration: string;
  deliverables: string[];
  milestones: string[];
  originalProblem?: string;
}

interface LocalWorkContextValue extends PersistedState {
  hydrated: boolean;
  notifications: ToastNotification[];
  dismissNotification: (id: string) => void;
  notify: (type: ToastNotification["type"], message: string) => void;
  setRole: (role: DemoRole) => void;
  signInAsRole: (role: DemoRole) => void;
  signOutDemo: () => void;
  updateStudentProfile: (updates: Partial<StudentProfile>) => void;
  updateBusinessProfile: (updates: Partial<BusinessProfile>) => void;
  createProject: (input: CreateProjectInput) => Project;
  updateProject: (projectId: string, updates: Partial<Project>) => void;
  setProjectStatus: (projectId: string, status: ProjectStatus) => void;
  submitApplication: (
    projectId: string,
    proposal: string
  ) => { ok: boolean; error?: string; application?: Application };
  reviewApplication: (
    applicationId: string,
    decision: "Accepted" | "Rejected"
  ) => void;
  submitProjectWork: (
    projectId: string,
    workUrl: string,
    description: string
  ) => { ok: boolean; error?: string };
  reviewSubmission: (
    submissionId: string,
    decision: "Approved" | "Changes Requested",
    feedback?: string
  ) => void;
  resetDemoData: () => void;
}

const DEFAULT_PERSISTED_STATE: PersistedState = {
  role: "student",
  isSignedIn: false,
  studentProfile: DEFAULT_STUDENT_PROFILE,
  businessProfile: DEFAULT_BUSINESS_PROFILE,
  projects: SAMPLE_PROJECTS,
  applications: INITIAL_APPLICATIONS,
  submissions: INITIAL_SUBMISSIONS,
};

const LocalWorkContext = createContext<LocalWorkContextValue | null>(null);

function createId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export function LocalWorkProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PersistedState>(DEFAULT_PERSISTED_STATE);
  const [hydrated, setHydrated] = useState(false);
  const [notifications, setNotifications] = useState<ToastNotification[]>([]);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<PersistedState>;
        setState({
          role: parsed.role === "business" ? "business" : "student",
          isSignedIn:
            typeof parsed.isSignedIn === "boolean" ? parsed.isSignedIn : false,
          studentProfile: parsed.studentProfile ?? DEFAULT_STUDENT_PROFILE,
          businessProfile: parsed.businessProfile ?? DEFAULT_BUSINESS_PROFILE,
          projects:
            Array.isArray(parsed.projects) && parsed.projects.length > 0
              ? parsed.projects
              : SAMPLE_PROJECTS,
          applications: Array.isArray(parsed.applications)
            ? parsed.applications
            : INITIAL_APPLICATIONS,
          submissions: Array.isArray(parsed.submissions)
            ? parsed.submissions
            : INITIAL_SUBMISSIONS,
        });
      }
    } catch {
      // Fallback safely to default demo state if localStorage is unavailable or malformed
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors in restricted browsing contexts
    }
  }, [state, hydrated]);

  const dismissNotification = useCallback((id: string) => {
    setNotifications((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const notify = useCallback(
    (type: ToastNotification["type"], message: string) => {
      const id = createId("toast");
      setNotifications((prev) => [...prev, { id, type, message }]);
      window.setTimeout(() => {
        setNotifications((prev) => prev.filter((item) => item.id !== id));
      }, 4200);
    },
    []
  );

  const setRole = useCallback(
    (role: DemoRole) => {
      setState((prev) => ({ ...prev, role, isSignedIn: true }));
      notify(
        "info",
        `Switched to ${role === "student" ? "Student" : "Business"} Demo Mode.`
      );
    },
    [notify]
  );

  const signInAsRole = useCallback(
    (role: DemoRole) => {
      setState((prev) => ({ ...prev, role, isSignedIn: true }));
      notify(
        "success",
        `Signed in as ${
          role === "student" ? "Student" : "Business"
        } (Demo Mode).`
      );
    },
    [notify]
  );

  const signOutDemo = useCallback(() => {
    setState((prev) => ({ ...prev, isSignedIn: false }));
    notify("info", "Signed out of active role. Your demo data is preserved.");
  }, [notify]);

  const updateStudentProfile = useCallback(
    (updates: Partial<StudentProfile>) => {
      setState((prev) => ({
        ...prev,
        studentProfile: { ...prev.studentProfile, ...updates },
      }));
      notify("success", "Student profile updated.");
    },
    [notify]
  );

  const updateBusinessProfile = useCallback(
    (updates: Partial<BusinessProfile>) => {
      setState((prev) => ({
        ...prev,
        businessProfile: { ...prev.businessProfile, ...updates },
      }));
      notify("success", "Business profile updated.");
    },
    [notify]
  );

  const createProject = useCallback(
    (input: CreateProjectInput): Project => {
      const newProject: Project = {
        id: createId("proj"),
        title: input.title.trim(),
        summary: input.summary.trim(),
        description: input.description.trim(),
        category: input.category.trim(),
        requiredSkills: input.requiredSkills,
        difficulty: input.difficulty,
        estimatedDuration: input.estimatedDuration.trim(),
        deliverables: input.deliverables,
        milestones: input.milestones,
        originalProblem: input.originalProblem?.trim(),
        businessId: state.businessProfile.id,
        businessName: state.businessProfile.businessName,
        businessLocation: state.businessProfile.location,
        businessIndustry: state.businessProfile.industry,
        status: "open",
        isSample: false,
        createdAt: new Date().toISOString(),
      };

      setState((prev) => ({
        ...prev,
        projects: [newProject, ...prev.projects],
      }));
      notify("success", `Published "${newProject.title}".`);
      return newProject;
    },
    [state.businessProfile, notify]
  );

  const updateProject = useCallback(
    (projectId: string, updates: Partial<Project>) => {
      setState((prev) => ({
        ...prev,
        projects: prev.projects.map((p) =>
          p.id === projectId ? { ...p, ...updates } : p
        ),
      }));
      notify("success", "Project details updated.");
    },
    [notify]
  );

  const setProjectStatus = useCallback(
    (projectId: string, status: ProjectStatus) => {
      setState((prev) => ({
        ...prev,
        projects: prev.projects.map((p) =>
          p.id === projectId ? { ...p, status } : p
        ),
      }));
      const labelMap: Record<ProjectStatus, string> = {
        open: "reopened",
        in_progress: "marked in progress",
        closed: "closed",
        completed: "marked completed",
      };
      notify("info", `Project ${labelMap[status]}.`);
    },
    [notify]
  );

  const submitApplication = useCallback(
    (projectId: string, proposal: string) => {
      const trimmedProposal = proposal.trim();
      if (trimmedProposal.length < 20) {
        return {
          ok: false,
          error: "Please write a proposal of at least 20 characters.",
        };
      }

      const targetProject = state.projects.find((p) => p.id === projectId);
      if (!targetProject) {
        return { ok: false, error: "Project not found." };
      }

      if (targetProject.status === "closed" || targetProject.status === "completed") {
        return {
          ok: false,
          error: "This project is no longer accepting new applications.",
        };
      }

      const duplicate = state.applications.some(
        (app) =>
          app.projectId === projectId &&
          app.studentId === state.studentProfile.id
      );
      if (duplicate) {
        return {
          ok: false,
          error: "You have already applied to this project.",
        };
      }

      const now = new Date().toISOString();
      const newApp: Application = {
        id: createId("app"),
        projectId,
        studentId: state.studentProfile.id,
        studentName: state.studentProfile.name,
        studentCollege: state.studentProfile.college,
        studentSkills: state.studentProfile.skills,
        proposal: trimmedProposal,
        status: "Pending",
        createdAt: now,
        updatedAt: now,
      };

      setState((prev) => ({
        ...prev,
        applications: [newApp, ...prev.applications],
      }));
      notify("success", "Application submitted to business.");
      return { ok: true, application: newApp };
    },
    [state.projects, state.applications, state.studentProfile, notify]
  );

  const reviewApplication = useCallback(
    (applicationId: string, decision: "Accepted" | "Rejected") => {
      setState((prev) => {
        const target = prev.applications.find((a) => a.id === applicationId);
        if (!target) return prev;

        const updatedApps = prev.applications.map((app) =>
          app.id === applicationId
            ? { ...app, status: decision, updatedAt: new Date().toISOString() }
            : app
        );

        const updatedProjects =
          decision === "Accepted"
            ? prev.projects.map((proj) =>
                proj.id === target.projectId && proj.status === "open"
                  ? { ...proj, status: "in_progress" as const }
                  : proj
              )
            : prev.projects;

        return {
          ...prev,
          applications: updatedApps,
          projects: updatedProjects,
        };
      });

      notify(
        decision === "Accepted" ? "success" : "info",
        `Application ${decision.toLowerCase()}.`
      );
    },
    [notify]
  );

  const submitProjectWork = useCallback(
    (projectId: string, workUrl: string, description: string) => {
      const cleanUrl = workUrl.trim();
      const cleanDesc = description.trim();

      try {
        const parsed = new URL(cleanUrl);
        if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
          return {
            ok: false,
            error: "Please enter a valid http:// or https:// URL.",
          };
        }
      } catch {
        return {
          ok: false,
          error: "Please enter a valid GitHub or live project URL.",
        };
      }

      if (cleanDesc.length < 15) {
        return {
          ok: false,
          error: "Please describe your completed work (at least 15 characters).",
        };
      }

      const project = state.projects.find((p) => p.id === projectId);
      const acceptedApp = state.applications.find(
        (a) =>
          a.projectId === projectId &&
          a.studentId === state.studentProfile.id &&
          a.status === "Accepted"
      );

      if (!project || !acceptedApp) {
        return {
          ok: false,
          error:
            "You need an accepted application on this project before submitting work.",
        };
      }

      const now = new Date().toISOString();
      setState((prev) => {
        const existingIndex = prev.submissions.findIndex(
          (s) =>
            s.projectId === projectId && s.studentId === state.studentProfile.id
        );

        if (existingIndex >= 0) {
          const updated = [...prev.submissions];
          updated[existingIndex] = {
            ...updated[existingIndex],
            workUrl: cleanUrl,
            description: cleanDesc,
            status: "Pending Review",
            submittedAt: now,
          };
          return { ...prev, submissions: updated };
        }

        const newSubmission: ProjectSubmission = {
          id: createId("sub"),
          projectId,
          applicationId: acceptedApp.id,
          studentId: state.studentProfile.id,
          studentName: state.studentProfile.name,
          businessName: project.businessName,
          projectTitle: project.title,
          demonstratedSkills: project.requiredSkills,
          workUrl: cleanUrl,
          description: cleanDesc,
          status: "Pending Review",
          submittedAt: now,
        };

        return {
          ...prev,
          submissions: [newSubmission, ...prev.submissions],
        };
      });

      notify("success", "Completed work submitted for business review.");
      return { ok: true };
    },
    [state.projects, state.applications, state.studentProfile, notify]
  );

  const reviewSubmission = useCallback(
    (
      submissionId: string,
      decision: "Approved" | "Changes Requested",
      feedback?: string
    ) => {
      setState((prev) => {
        const target = prev.submissions.find((s) => s.id === submissionId);
        if (!target) return prev;

        const now = new Date().toISOString();
        const updatedSubmissions = prev.submissions.map((sub) =>
          sub.id === submissionId
            ? {
                ...sub,
                status: decision,
                businessFeedback: feedback?.trim() || undefined,
                reviewedAt: now,
              }
            : sub
        );

        const updatedProjects =
          decision === "Approved"
            ? prev.projects.map((p) =>
                p.id === target.projectId
                  ? { ...p, status: "completed" as const }
                  : p
              )
            : prev.projects;

        return {
          ...prev,
          submissions: updatedSubmissions,
          projects: updatedProjects,
        };
      });

      notify(
        decision === "Approved" ? "success" : "info",
        decision === "Approved"
          ? "Work approved and project marked completed!"
          : "Requested changes from the student."
      );
    },
    [notify]
  );

  const resetDemoData = useCallback(() => {
    setState(DEFAULT_PERSISTED_STATE);
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(DEFAULT_PERSISTED_STATE)
      );
    } catch {
      // Ignore
    }
    notify("info", "Demo workspace reset to initial sample projects.");
  }, [notify]);

  const value = useMemo<LocalWorkContextValue>(
    () => ({
      ...state,
      hydrated,
      notifications,
      dismissNotification,
      notify,
      setRole,
      signInAsRole,
      signOutDemo,
      updateStudentProfile,
      updateBusinessProfile,
      createProject,
      updateProject,
      setProjectStatus,
      submitApplication,
      reviewApplication,
      submitProjectWork,
      reviewSubmission,
      resetDemoData,
    }),
    [
      state,
      hydrated,
      notifications,
      dismissNotification,
      notify,
      setRole,
      signInAsRole,
      signOutDemo,
      updateStudentProfile,
      updateBusinessProfile,
      createProject,
      updateProject,
      setProjectStatus,
      submitApplication,
      reviewApplication,
      submitProjectWork,
      reviewSubmission,
      resetDemoData,
    ]
  );

  return (
    <LocalWorkContext.Provider value={value}>
      {children}
    </LocalWorkContext.Provider>
  );
}

export function useLocalWork() {
  const ctx = useContext(LocalWorkContext);
  if (!ctx) {
    throw new Error("useLocalWork must be used inside LocalWorkProvider");
  }
  return ctx;
}
