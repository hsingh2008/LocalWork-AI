import { NextRequest, NextResponse } from "next/server";
import { GoogleGenAI, Type } from "@google/genai";
import { PROJECT_CATEGORIES } from "@/data/sampleData";
import type { ProjectDifficulty } from "@/types/localwork";

interface AnalyzeProblemPayload {
  mode: "analyze_problem";
  problemDescription: string;
  businessName?: string;
  businessIndustry?: string;
}

interface GenerateProposalPayload {
  mode: "generate_proposal";
  projectTitle: string;
  projectSummary: string;
  projectDescription: string;
  requiredSkills: string[];
  deliverables: string[];
  studentName?: string;
  studentSkills: string[];
  studentExplanation: string;
}

type AnalyzeRequestBody = AnalyzeProblemPayload | GenerateProposalPayload;

const VALID_DIFFICULTIES: ProjectDifficulty[] = [
  "Beginner",
  "Intermediate",
  "Advanced",
];

const DEFAULT_MODEL = "gemini-3.5-flash-lite";
const MAX_503_RETRIES = 2;
const BASE_BACKOFF_MS = 800;

function getMissingKeyResponse() {
  return NextResponse.json(
    {
      error:
        "Gemini API key is not configured on the server. Add GEMINI_API_KEY to your .env.local file and restart the development server.",
      code: "MISSING_API_KEY",
    },
    { status: 503 }
  );
}

function getErrorStatusCode(error: unknown): number | undefined {
  if (error && typeof error === "object") {
    const errObj = error as Record<string, unknown>;
    if (typeof errObj.status === "number") return errObj.status;
    if (typeof errObj.code === "number") return errObj.code;
  }
  return undefined;
}

function isTransient503Error(error: unknown): boolean {
  const status = getErrorStatusCode(error);
  if (status === 503) return true;

  const message =
    error instanceof Error ? error.message.toLowerCase() : String(error).toLowerCase();
  return (
    message.includes("\"code\":503") ||
    message.includes("status\":\"unavailable") ||
    message.includes("high demand") ||
    message.includes("temporarily unavailable") ||
    message.includes("overloaded")
  );
}

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function generateContentWithRetry(
  ai: GoogleGenAI,
  params: Parameters<GoogleGenAI["models"]["generateContent"]>[0]
) {
  let attempt = 0;
  while (true) {
    try {
      return await ai.models.generateContent(params);
    } catch (error) {
      if (attempt < MAX_503_RETRIES && isTransient503Error(error)) {
        const waitMs = BASE_BACKOFF_MS * Math.pow(2, attempt);
        attempt += 1;
        await delay(waitMs);
        continue;
      }
      throw error;
    }
  }
}

function handleGeminiError(error: unknown, activeModel: string) {
  const status = getErrorStatusCode(error);
  const message =
    error instanceof Error ? error.message : "Unexpected Gemini API error.";
  const lower = message.toLowerCase();

  // 1. Distinguish 401 / 403 Authentication & Permission errors
  if (
    status === 401 ||
    status === 403 ||
    lower.includes("api key not valid") ||
    lower.includes("invalid api key") ||
    lower.includes("unauthenticated") ||
    lower.includes("permission_denied") ||
    lower.includes("\"code\":401") ||
    lower.includes("\"code\":403")
  ) {
    const httpStatus = status === 403 || lower.includes("403") ? 403 : 401;
    return NextResponse.json(
      {
        error:
          "Authentication failed with Google Gemini (401/403). Please verify your GEMINI_API_KEY and API permissions in .env.local.",
        code: "AUTH_ERROR",
      },
      { status: httpStatus }
    );
  }

  // 2. Distinguish 429 Rate-limit / Quota errors
  if (
    status === 429 ||
    lower.includes("\"code\":429") ||
    lower.includes("quota") ||
    lower.includes("resource_exhausted") ||
    lower.includes("rate limit") ||
    lower.includes("too many requests")
  ) {
    return NextResponse.json(
      {
        error:
          "Gemini API rate limit or quota exceeded (429). Please wait briefly before retrying or review your Google AI Studio quota.",
        code: "QUOTA_EXCEEDED",
      },
      { status: 429 }
    );
  }

  // 3. Distinguish 503 Server Overload errors (after retries)
  if (isTransient503Error(error)) {
    return NextResponse.json(
      {
        error: `Google Gemini model (${activeModel}) is temporarily overloaded (503) after ${MAX_503_RETRIES} retries. Please try again in a moment.`,
        code: "MODEL_OVERLOADED",
      },
      { status: 503 }
    );
  }

  // 4. Model not found (404)
  if (status === 404 || lower.includes("not found") || lower.includes("\"code\":404")) {
    return NextResponse.json(
      {
        error: `Configured model (${activeModel}) was not found or is unavailable for your API key. Update GEMINI_MODEL in .env.local if needed.`,
        code: "MODEL_UNAVAILABLE",
      },
      { status: 502 }
    );
  }

  return NextResponse.json(
    {
      error: `Gemini AI request failed: ${message}`,
      code: "GEMINI_API_ERROR",
    },
    { status: 502 }
  );
}

export async function POST(request: NextRequest) {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    return getMissingKeyResponse();
  }

  let body: AnalyzeRequestBody;
  try {
    body = (await request.json()) as AnalyzeRequestBody;
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request body.", code: "INVALID_JSON" },
      { status: 400 }
    );
  }

  if (!body || typeof body !== "object" || !("mode" in body)) {
    return NextResponse.json(
      {
        error:
          "Request must include a valid mode ('analyze_problem' or 'generate_proposal').",
        code: "INVALID_REQUEST",
      },
      { status: 400 }
    );
  }

  const model = process.env.GEMINI_MODEL?.trim() || DEFAULT_MODEL;
  const ai = new GoogleGenAI({ apiKey });

  if (body.mode === "analyze_problem") {
    const problem = body.problemDescription?.trim() ?? "";
    if (problem.length < 15) {
      return NextResponse.json(
        {
          error:
            "Please describe your business problem in at least 15 characters so Gemini AI can structure it accurately.",
          code: "VALIDATION_ERROR",
        },
        { status: 400 }
      );
    }

    const businessContext = [
      body.businessName?.trim()
        ? `Business Name: ${body.businessName.trim()}`
        : null,
      body.businessIndustry?.trim()
        ? `Industry: ${body.businessIndustry.trim()}`
        : null,
    ]
      .filter(Boolean)
      .join("\n");

    const prompt = `You are a senior technical product manager helping a local small business scope a practical, well-defined student software/digital project on LocalWork AI.

Convert the business owner's problem description into a clear, realistic project brief that a college student or early-career builder can complete in 1 to 6 weeks.

${businessContext ? `${businessContext}\n` : ""}Business Problem Description:
"${problem}"

Requirements:
- Choose the single best matching category from: ${PROJECT_CATEGORIES.join(", ")}.
- Difficulty must be one of: Beginner, Intermediate, Advanced.
- Provide 3 to 6 concrete requiredSkills (e.g., React, TypeScript, Tailwind CSS, SQLite, UI Design).
- Provide 3 to 5 specific deliverables.
- Provide 2 to 4 actionable weekly/phase milestones.
- Keep the tone practical, concise, and free of buzzwords.`;

    try {
      const response = await generateContentWithRetry(ai, {
        model,
        contents: prompt,
        config: {
          temperature: 0.3,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              summary: { type: Type.STRING },
              description: { type: Type.STRING },
              category: { type: Type.STRING },
              requiredSkills: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              difficulty: { type: Type.STRING },
              estimatedDuration: { type: Type.STRING },
              deliverables: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              milestones: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
            },
            required: [
              "title",
              "summary",
              "description",
              "category",
              "requiredSkills",
              "difficulty",
              "estimatedDuration",
              "deliverables",
              "milestones",
            ],
          },
        },
      });

      const rawText = response.text?.trim();
      if (!rawText) {
        return NextResponse.json(
          {
            error: "Gemini returned an empty response. Please try again.",
            code: "EMPTY_RESPONSE",
          },
          { status: 502 }
        );
      }

      const parsed = JSON.parse(rawText) as Record<string, unknown>;
      const normalizedDifficulty = VALID_DIFFICULTIES.includes(
        parsed.difficulty as ProjectDifficulty
      )
        ? (parsed.difficulty as ProjectDifficulty)
        : "Intermediate";

      const categoryCandidate = String(parsed.category || "").trim();
      const matchedCategory =
        PROJECT_CATEGORIES.find(
          (cat) => cat.toLowerCase() === categoryCandidate.toLowerCase()
        ) ?? PROJECT_CATEGORIES[0];

      return NextResponse.json({
        model,
        project: {
          title: String(parsed.title || "").trim(),
          summary: String(parsed.summary || "").trim(),
          description: String(parsed.description || "").trim(),
          category: matchedCategory,
          requiredSkills: Array.isArray(parsed.requiredSkills)
            ? parsed.requiredSkills.map((s) => String(s).trim()).filter(Boolean)
            : [],
          difficulty: normalizedDifficulty,
          estimatedDuration: String(
            parsed.estimatedDuration || "2-3 weeks"
          ).trim(),
          deliverables: Array.isArray(parsed.deliverables)
            ? parsed.deliverables.map((d) => String(d).trim()).filter(Boolean)
            : [],
          milestones: Array.isArray(parsed.milestones)
            ? parsed.milestones.map((m) => String(m).trim()).filter(Boolean)
            : [],
        },
      });
    } catch (error) {
      return handleGeminiError(error, model);
    }
  }

  if (body.mode === "generate_proposal") {
    const explanation = body.studentExplanation?.trim() ?? "";
    if (!body.projectTitle?.trim() || explanation.length < 10) {
      return NextResponse.json(
        {
          error:
            "Please write at least 10 characters explaining your approach or interest before generating a proposal.",
          code: "VALIDATION_ERROR",
        },
        { status: 400 }
      );
    }

    const prompt = `You are helping a student draft a clear, honest, practical application proposal for a real local business project on LocalWork AI.

Project Title: ${body.projectTitle.trim()}
Project Summary: ${body.projectSummary?.trim() || "N/A"}
Project Description: ${body.projectDescription?.trim() || "N/A"}
Required Skills: ${(body.requiredSkills || []).join(", ") || "General web development"}
Deliverables: ${(body.deliverables || []).join("; ") || "See project description"}

Student Name: ${body.studentName?.trim() || "Student Applicant"}
Student Skills: ${(body.studentSkills || []).join(", ") || "Not specified"}
Student's Own Explanation & Approach:
"${explanation}"

Write a concise, authentic 2-to-3 paragraph application proposal (around 130-200 words) addressed to the business owner:
- Reference the student's actual skills and their explanation above without inventing fake prior jobs or false credentials.
- Outline a practical approach to delivering the project's deliverables.
- Keep the tone professional, eager to learn, and direct.
- Return ONLY the proposal text (no JSON, no markdown headings).`;

    try {
      const response = await generateContentWithRetry(ai, {
        model,
        contents: prompt,
        config: {
          temperature: 0.4,
        },
      });

      const proposal = response.text?.trim();
      if (!proposal) {
        return NextResponse.json(
          {
            error: "Gemini returned an empty proposal. Please try again.",
            code: "EMPTY_RESPONSE",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({ model, proposal });
    } catch (error) {
      return handleGeminiError(error, model);
    }
  }

  return NextResponse.json(
    { error: "Unsupported analysis mode.", code: "INVALID_MODE" },
    { status: 400 }
  );
}
