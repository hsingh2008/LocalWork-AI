export type DemoRole = "student" | "business";

export type ProjectDifficulty = "Beginner" | "Intermediate" | "Advanced";

export type ProjectStatus = "open" | "in_progress" | "closed" | "completed";

export type ApplicationStatus = "Pending" | "Accepted" | "Rejected";

export type SubmissionStatus =
  | "Pending Review"
  | "Changes Requested"
  | "Approved";

export interface StudentProfile {
  id: string;
  name: string;
  college: string;
  bio: string;
  skills: string[];
}

export interface BusinessProfile {
  id: string;
  ownerName: string;
  businessName: string;
  industry: string;
  location: string;
  description: string;
}

export interface Project {
  id: string;
  title: string;
  summary: string;
  description: string;
  category: string;
  requiredSkills: string[];
  difficulty: ProjectDifficulty;
  estimatedDuration: string;
  deliverables: string[];
  milestones: string[];
  businessId: string;
  businessName: string;
  businessLocation: string;
  businessIndustry: string;
  originalProblem?: string;
  status: ProjectStatus;
  isSample?: boolean;
  createdAt: string;
}

export interface Application {
  id: string;
  projectId: string;
  studentId: string;
  studentName: string;
  studentCollege: string;
  studentSkills: string[];
  proposal: string;
  status: ApplicationStatus;
  createdAt: string;
  updatedAt: string;
}

export interface ProjectSubmission {
  id: string;
  projectId: string;
  applicationId: string;
  studentId: string;
  studentName: string;
  businessName: string;
  projectTitle: string;
  demonstratedSkills: string[];
  workUrl: string;
  description: string;
  status: SubmissionStatus;
  businessFeedback?: string;
  submittedAt: string;
  reviewedAt?: string;
}

export interface ToastNotification {
  id: string;
  type: "success" | "error" | "info";
  message: string;
}

export interface GeminiAnalyzedProject {
  title: string;
  summary: string;
  description: string;
  category: string;
  requiredSkills: string[];
  difficulty: ProjectDifficulty;
  estimatedDuration: string;
  deliverables: string[];
  milestones: string[];
}
