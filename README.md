# LocalWork AI

**Real Problems. Real Projects. Real Experience.**

LocalWork AI is a hackathon MVP that connects students with local businesses and community organizations to solve real operational problems. Businesses describe a challenge in plain language, **Google Gemini AI** converts it into a structured project brief, students apply and ship real deliverables, and business approval builds a transparent, business-approved portfolio.

---

## Key Features

- **Landing Page (`/`)**: Startup-style product overview with instant **Continue as Student** and **Continue as Business** demo entry modes.
- **Project Exploration (`/projects`)**: Searchable, filterable marketplace (by category, required skills, difficulty, and open status) populated with clearly labelled sample projects.
- **Project Details & Collaboration (`/projects/[id]`)**: Full project brief, deliverables, milestones, **Gemini AI Proposal Generator** (editable before submission), duplicate application prevention, and work submission workflow.
- **Business Dashboard (`/dashboard/business`)**: Live calculated metrics, business profile editor, project status management (edit, close, reopen), and pending submission review.
- **Gemini AI Challenge Studio (`/dashboard/business/new`)**: Server-side `@google/genai` integration (`POST /api/ai/analyze`) that converts plain-English business problems into structured project titles, summaries, skills, difficulty, duration, deliverables, and milestones.
- **Applications & Work Review (`/dashboard/business/applications`)**: Review student skills and proposals, accept or reject applications, request changes, or approve submitted work to mark projects complete.
- **Student Dashboard & Portfolio (`/dashboard/student`, `/dashboard/student/portfolio`)**: Editable student profile and skills, skill-matched recommendations, application status tracking, and a portfolio that marks work **Business-Approved** only after genuine business owner approval.

---

## Tech Stack

- **Framework**: Next.js (App Router) + TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **AI**: Official Google Gemini SDK (`@google/genai`) via server-side API Route (`POST /api/ai/analyze`)
- **Demo Persistence**: Browser `localStorage`

> **Note on Demo Persistence:** This hackathon MVP uses browser `localStorage` so judges can seamlessly switch between Student and Business modes in the same browser without authentication setup. Cross-device shared data and production authentication will require a backend database in a later version.

---

## Getting Started Locally

### 1. Install Dependencies

```bash
npm install
```

*(Note for Windows environments with corporate/antivirus TLS inspection: if `npm install` fails with `UNABLE_TO_VERIFY_LEAF_SIGNATURE`, run `set NODE_OPTIONS=--use-system-ca && npm install` so Node uses the Windows Trusted Root CA store.)*

### 2. Configure Your Gemini API Key

Copy `.env.example` to `.env.local` (or edit the existing `.env.local`) and add your Google AI Studio Gemini API key:

```env
GEMINI_API_KEY=your_actual_gemini_api_key_here
GEMINI_MODEL=gemini-3.8-flash
```

- `GEMINI_API_KEY` is read **server-side only** in `src/app/api/ai/analyze/route.ts`.
- Never commit `.env.local` or expose your API key with `NEXT_PUBLIC_`.

### 3. Run the Development Server

```bash
npm run dev
```

*(Note for Windows environments with corporate/antivirus TLS inspection: if you see `UNABLE_TO_VERIFY_LEAF_SIGNATURE` when loading fonts or calling the Gemini API, run `set NODE_OPTIONS=--use-system-ca && npm run dev` in Command Prompt, or `$env:NODE_OPTIONS="--use-system-ca"; npm run dev` in PowerShell.)*

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Verification Commands

```bash
npx tsc --noEmit
npm run lint
npm run build
```

---

## Deploying to GitHub & Vercel

### Connect to GitHub

```bash
git init
git add .
git commit -m "Initial LocalWork AI hackathon MVP"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

*(`.gitignore` already excludes `.env*` except `.env.example`, so `.env.local` is never committed.)*

### Deploy on Vercel

1. Go to [vercel.com](https://vercel.com) and import your GitHub repository.
2. Keep the default **Next.js** framework preset.
3. Under **Environment Variables**, add:
   - `GEMINI_API_KEY` = your Google Gemini API key
   - `GEMINI_MODEL` = `gemini-3.8-flash`
4. Click **Deploy**.
