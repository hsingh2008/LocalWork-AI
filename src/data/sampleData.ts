import {
  Application,
  BusinessProfile,
  Project,
  ProjectSubmission,
  StudentProfile,
} from "@/types/localwork";

export const PROJECT_CATEGORIES = [
  "Web Application",
  "Inventory & Operations",
  "Data & Analytics",
  "CRM & Customer Tools",
  "Non-Profit & Community",
  "Education & Admin",
] as const;

export const DEFAULT_STUDENT_PROFILE: StudentProfile = {
  id: "demo-student-1",
  name: "Aarav Sharma",
  college: "State Institute of Technology (Demo Profile)",
  bio: "Final-year computer science student looking to apply React, TypeScript, and dashboard design skills to practical local business problems.",
  skills: ["React", "TypeScript", "Tailwind CSS", "Node.js", "REST APIs"],
};

export const DEFAULT_BUSINESS_PROFILE: BusinessProfile = {
  id: "demo-business-1",
  ownerName: "Meera Nair",
  businessName: "GreenBasket Local Mart (Demo Business)",
  industry: "Local Retail & Groceries",
  location: "Bengaluru",
  description:
    "Neighborhood grocery and fresh produce store digitizing daily stock tracking and customer orders.",
};

export const SAMPLE_PROJECTS: Project[] = [
  {
    id: "sample-grocery-inventory",
    title: "Grocery Store Inventory Management",
    summary:
      "Build a lightweight web tool for a neighborhood grocery store to track product stock, expiry alerts, and daily sales.",
    description:
      "Our local grocery store currently records daily inventory and fast-moving item restocks in paper notebooks. We need a simple, mobile-friendly web application where staff can add products, update stock quantities after daily sales, and view low-stock warnings before essentials run out.",
    category: "Inventory & Operations",
    requiredSkills: ["React", "TypeScript", "Tailwind CSS", "LocalStorage / API"],
    difficulty: "Beginner",
    estimatedDuration: "2-3 weeks",
    deliverables: [
      "Product catalog with SKU, category, stock count, and reorder threshold",
      "Quick daily sales & stock adjustment form",
      "Low-stock alert view and CSV export for weekly restocking",
    ],
    milestones: [
      "Week 1: Product data model, catalog table, and add/edit form",
      "Week 2: Daily stock deduction workflow and low-stock warning badges",
      "Week 3: Summary view, CSV export, and usability testing with store owner",
    ],
    businessId: "demo-business-1",
    businessName: "GreenBasket Local Mart",
    businessLocation: "Neighborhood Retail",
    businessIndustry: "Grocery & Retail",
    originalProblem:
      "I run a local grocery shop. I need an inventory management system to track products, stock and daily sales.",
    status: "open",
    isSample: true,
    createdAt: "2026-11-20T09:00:00.000Z",
  },
  {
    id: "sample-ngo-donations",
    title: "NGO Donation Tracking Website",
    summary:
      "Create a transparent donation ledger and campaign progress page for a community food & education non-profit.",
    description:
      "A local community NGO collects monthly material and monetary pledges for school kits and meal drives. We need a clean web portal where coordinators can log received contributions, assign them to active campaigns, and publish clear progress updates for donors.",
    category: "Non-Profit & Community",
    requiredSkills: ["Next.js", "React", "UI Design", "Forms & Validation"],
    difficulty: "Beginner",
    estimatedDuration: "2 weeks",
    deliverables: [
      "Public campaign overview page showing goal progress per drive",
      "Coordinator form to record and categorize incoming donations",
      "Printable monthly transparency summary report",
    ],
    milestones: [
      "Week 1: Campaign cards, progress indicators, and donation entry form",
      "Week 2: Filtering by campaign, summary report view, and mobile polish",
    ],
    businessId: "sample-biz-ngo",
    businessName: "HopeBridge Community Trust",
    businessLocation: "Community Center",
    businessIndustry: "Non-Profit",
    status: "open",
    isSample: true,
    createdAt: "2026-11-21T10:30:00.000Z",
  },
  {
    id: "sample-sales-dashboard",
    title: "Small Business Sales Dashboard",
    summary:
      "Design an interactive analytics dashboard to visualize weekly revenue, top-selling items, and peak business hours.",
    description:
      "An independent bakery and cafe exports point-of-sale spreadsheets every week but lacks visibility into product margins and peak hours. We need a web dashboard that accepts CSV sales exports and turns them into clear charts and actionable weekly summaries.",
    category: "Data & Analytics",
    requiredSkills: ["TypeScript", "React", "Data Visualization", "CSV Parsing"],
    difficulty: "Intermediate",
    estimatedDuration: "3 weeks",
    deliverables: [
      "CSV upload and client-side validation for POS sales exports",
      "Interactive charts for daily revenue, top products, and hourly traffic",
      "Weekly comparison cards highlighting growth or slow-moving items",
    ],
    milestones: [
      "Week 1: CSV parser and clean metric aggregation helpers",
      "Week 2: Revenue and product breakdown charts with date filters",
      "Week 3: Comparison insights and responsive tablet layout",
    ],
    businessId: "sample-biz-bakery",
    businessName: "Hearth & Crumb Bakery",
    businessLocation: "Main Street",
    businessIndustry: "Food & Beverage",
    status: "open",
    isSample: true,
    createdAt: "2026-11-22T14:15:00.000Z",
  },
  {
    id: "sample-local-crm",
    title: "Local Shop Customer Management System",
    summary:
      "Build a simple CRM to track repeat service customers, repair history, and follow-up reminders for a local workshop.",
    description:
      "Our neighborhood appliance and electronics repair shop handles 40+ customer drop-offs a week. We want a lightweight customer management system to record customer contact details, device service history, warranty dates, and pending pickup notifications.",
    category: "CRM & Customer Tools",
    requiredSkills: ["React", "TypeScript", "Tailwind CSS", "Search & Filtering"],
    difficulty: "Intermediate",
    estimatedDuration: "3 weeks",
    deliverables: [
      "Searchable customer directory with service history timeline",
      "Job ticket status tracker (Received, Diagnosing, Ready for Pickup)",
      "Follow-up reminder list for overdue pickups or warranty checks",
    ],
    milestones: [
      "Week 1: Customer directory and ticket creation form",
      "Week 2: Service status workflow and search/filter controls",
      "Week 3: Pickup reminder queue and clean print receipt view",
    ],
    businessId: "sample-biz-repair",
    businessName: "MetroTech Repair Studio",
    businessLocation: "Market Road",
    businessIndustry: "Electronics Service",
    status: "open",
    isSample: true,
    createdAt: "2026-11-23T11:00:00.000Z",
  },
  {
    id: "sample-school-attendance",
    title: "School Attendance Management System",
    summary:
      "Develop a fast daily roll-call and attendance reporting web app for an independent tutoring center and primary school.",
    description:
      "Teachers at our community learning center spend too much time compiling monthly attendance percentages manually from paper registers. We need a clean web interface for marking daily class attendance in under a minute and flagging students with repeated absences.",
    category: "Education & Admin",
    requiredSkills: ["Next.js", "TypeScript", "Node.js", "REST APIs"],
    difficulty: "Intermediate",
    estimatedDuration: "3-4 weeks",
    deliverables: [
      "Class roster view with one-click Present / Absent / Late toggles",
      "Monthly attendance percentage report per student and class",
      "Automated low-attendance flag for counselor follow-up",
    ],
    milestones: [
      "Week 1: Class and student roster management screens",
      "Week 2: Daily attendance marking interface with date navigation",
      "Week 3: Monthly summary calculation and absence alert table",
    ],
    businessId: "sample-biz-school",
    businessName: "BrightLeaf Learning Academy",
    businessLocation: "East District",
    businessIndustry: "Education",
    status: "open",
    isSample: true,
    createdAt: "2026-11-24T08:45:00.000Z",
  },
];

export const INITIAL_APPLICATIONS: Application[] = [];
export const INITIAL_SUBMISSIONS: ProjectSubmission[] = [];
