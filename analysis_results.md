# Sensei Learn Codebase Analysis

An analysis of the **Sensei Learn** repository, which contains both a legacy static demo and a modern AI-powered Japanese learning platform.

---

## 1. Project Overview

**Sensei Learn** is designed as a Japanese learning platform, guiding users from initial basics (Hiragana/Katakana) through structured JLPT N5 foundations. It combines interactive drills, a writing canvas for character tracing, and an AI tutor capable of discussing grammar and culture.

The workspace is organized into two primary sections:
1. **`legacy-static/`**: The original "Lumina" demo. A static prototype containing pure HTML, CSS, and client-side JavaScript.
2. **`sensei-learn/`**: The new flagship application built with a modern, database-backed Next.js and AI stack.

---

## 2. Tech Stack

The application in `sensei-learn/` utilizes the following technologies:
* **Framework**: Next.js 16.2.6 (App Router) & React 19.2.4
* **Styling**: Tailwind CSS v4 (configured via `@tailwindcss/postcss`)
* **Database**: PostgreSQL (via Docker with `pgvector/pgvector:pg16` or Neon serverless database)
* **ORM**: Prisma 6.19.3
* **Authentication**: NextAuth / Auth.js (v5 beta) with credentials-based email/password login
* **AI Integration**: Custom Ollama integration (targeting model `qwen2.5:7b` at `http://localhost:11434` by default)

---

## 3. Directory Structure

```
Lets See - Copy/
├── README.md                 # Project quick-start instructions
├── legacy-static/            # Legacy Lumina prototype
│   ├── index.html            # Main markup for static demo
│   ├── styles.css            # Custom CSS for layout/aesthetics
│   └── script.js             # Client-side demo interactions
└── sensei-learn/             # Main Next.js application
    ├── app/                  # Next.js routes & API handlers
    ├── components/           # React component library (Landing, App, Tutor, Lesson, etc.)
    ├── lib/                  # Utilities, Prisma Client, progress calculations, and configs
    ├── prisma/               # Database schema & seed scripts
    ├── scripts/              # setup-db.ps1 helper script
    └── package.json          # Dependencies & npm scripts
```

---

## 4. Database Schema (`prisma/schema.prisma`)

The database architecture tracks user progress, lesson materials, and AI chat history:

* **Authentication & Profiles**:
  * `User`: Stores credentials (`passwordHash`), timestamps, and relations.
  * `Account` / `Session` / `VerificationToken`: Core NextAuth tables.
  * `UserProfile`: Stores current study goals (`dailyGoal`), XP points (`xp`), streaks (`streak`), and last active timestamp (`lastStudyAt`).
* **Curriculum Structure**:
  * `Language`: Configured for Japanese (`ja`) and designed to scale to other languages.
  * `Roadmap`: Tied to a language level (e.g., JLPT `N5`).
  * `Unit`: Groups of lessons under a roadmap (e.g., "Hiragana", "Katakana", "Basic grammar").
  * `Lesson`: Contains objectives, content body (`LessonContent`), and interactive exercises (`Exercise`).
  * `LessonContent`: Theory text associated with a lesson.
  * `Exercise`: Multiple-choice (`mcq`) or free-text prompts, correct answers, and explanations.
* **Learner Activity**:
  * `UserAttempt`: Records logs of exercise questions answered by the user, storing user choices and correct/incorrect status.
  * `MistakeLog`: Logs user errors for review.
  * `Worksheet`: Stores AI-generated worksheets (cached in JSON format) to review.
  * `TutorThread`: Stores history of chats with the AI tutor.

### Seeding (`prisma/seed.ts`)
Seeds a Japanese language entry (`ja`), a roadmap (`JLPT N5 Foundation`), and three core units:
1. **Hiragana**: Lessons for the "あ row" and the "か row".
2. **Katakana**: Introduces "アイウエオ".
3. **Basic Grammar**: Covers polite copula `です` and its negative `ではありません`.

---

## 5. Key Architecture & Features

### A. Authentication & Middleware (`auth.ts` / `middleware.ts`)
* Uses credentials provider. Registering hashes passwords with `bcryptjs` (cost: 12).
* Middleware redirects unauthorized users to `/login` with a `callbackUrl` if they access protected paths: `/dashboard`, `/tutor`, `/practice`, and `/exam`.

### B. User Dashboard (`app/dashboard/page.tsx`)
* Queries progress metrics (`streak`, `XP`, `dailyGoal`).
* Pulls user achievements and renders navigation cards.
* Pulls up to 5 recent attempts to show progress logs (with color-coded tags for Correct vs Review).

### C. Learning Roadmap & Lessons (`app/learn/` & `components/lesson/`)
* Fetches the seeded N5 roadmap dynamically.
* The lesson page (`/learn/n5/[slug]`) loads theory text, lists objectives, and renders the `LessonPractice` component.
* `LessonPractice` handles multiple-choice / text inputs. Submitting answers triggers `/api/exercises/submit` to record progress.

### D. AI Tutor (`app/tutor/` & `app/api/tutor/chat/`)
* Custom prompt `JA_TUTOR_SYSTEM` models the assistant as "Sensei": polite, culturally informative, and gentle with corrections.
* Connects to a local Ollama service. If Ollama is offline, it gracefully switches to a **Demo Fallback** response detailing setup instructions.

### E. Writing Canvas (`components/practice/writing-canvas.tsx`)
* A `<canvas>` using HTML5 pointer events (`onPointerDown`, `onPointerMove`, `onPointerUp`).
* Users can toggle between Hiragana, Katakana, and Kanji characters.
* Provides a canvas clearing mechanism.

---

## 6. Implementation Status & Future Phases

A review of the code reveals that some pages are in "Phase 1" (functional foundation) while others contain stubs or placeholders marked for "Phase 2":

| Feature | Current Status (Phase 1) | Future Plan (Phase 2 Markers) |
|---|---|---|
| **Roadmap & Lessons** | Fully database-backed, updates user XP/streak | Extend curriculum content |
| **AI Tutor Chat** | Connects to Ollama (Qwen2.5:7b) with demo fallback | Thread database persistence, memory |
| **Writing Practice** | Canvas drawing works locally with clear capabilities | Stroke-order vector recognition |
| **Voice Practice** | Static preview scenarios (cafe ordering, directions) | Whisper STT / Piper TTS for speech conversation |
| **JLPT Mock Exam** | Mock timer UI placeholder | Full practice sections (vocab, listening, grammar) |

---

## 7. Configuration & Environment Settings
In order to run the app, the developer sets:
* `DATABASE_URL` (in `.env` and `.env.local` for Prisma client connection)
* `AUTH_SECRET` (used by NextAuth for session hashing)
* `OLLAMA_BASE_URL` (typically `http://localhost:11434`)
* `OLLAMA_MODEL` (defaults to `qwen2.5:7b`)
