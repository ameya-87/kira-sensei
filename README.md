# 🌸 Kira Sensei Learn

> **Your AI-powered Japanese language learning platform** — structured JLPT roadmaps, writing practice, an AI cultural tutor (Ollama), voice conversations, and more. Built entirely with open-source, zero-cost tools.

![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-38bdf8?style=flat-square&logo=tailwindcss)
![Prisma](https://img.shields.io/badge/Prisma-6-2d3748?style=flat-square&logo=prisma)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-336791?style=flat-square&logo=postgresql)
![Ollama](https://img.shields.io/badge/Ollama-local_AI-ff6b6b?style=flat-square)

---

## 📖 Table of Contents

1. [Overview](#-overview)
2. [Features](#-features)
3. [Tech Stack](#-tech-stack)
4. [Project Structure](#-project-structure)
5. [Prerequisites](#-prerequisites)
6. [Setup & Installation](#-setup--installation)
   - [Option A — Docker (Recommended)](#option-a--docker-recommended)
   - [Option B — Neon (Cloud, No Docker)](#option-b--neon-cloud-no-docker)
7. [Environment Variables](#-environment-variables)
8. [Running Locally](#-running-locally)
9. [Available Scripts](#-available-scripts)
10. [Application Routes](#-application-routes)
11. [Database Schema](#-database-schema)
12. [AI Tutor (Ollama)](#-ai-tutor-ollama)
13. [Troubleshooting](#-troubleshooting)

---

## 🎌 Overview

**Kira Sensei** is a full-stack Japanese learning platform inspired by a traditional sensei-student relationship, brought to life through AI. It takes learners from hiragana all the way to JLPT N2 through:

- **Structured roadmaps** broken down into units, lessons, and checkpoints
- **An AI cultural tutor** powered by a locally-running LLM (no API key required)
- **Writing practice** for kana and kanji on a canvas with stroke guidance
- **Voice conversation** scenarios for real-world speaking confidence
- **JLPT mock exams** to track exam readiness

The UI features a Japanese-inspired aesthetic — a deep sumi-e dark palette, sakura-pink and urushi-crimson accents, floating kanji watermarks, and smooth micro-animations.

---

## ✨ Features

| # | Feature | Description |
|---|---------|-------------|
| 01 | **Structured Roadmap** | Progress from hiragana to JLPT N2 with theory, drills, and checkpoints — never wonder what to study next |
| 02 | **AI Cultural Tutor** | Chat with Kira Sensei: a Japanese persona with keigo hints, cultural context, and JLPT-level-aware explanations |
| 03 | **Writing & Worksheets** | Train hiragana, katakana, and kanji on an interactive canvas — AI-generated worksheets cached for review |
| 04 | **Voice Conversation** | Speak in scenario-based dialogues, get grammar and pronunciation feedback |
| 05 | **JLPT Mock Exams** | Test yourself against N5–N2 style questions and track your progress |
| 06 | **XP & Progress** | Learner profiles with XP, streaks, and lesson attempt history saved to your database |

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| **Framework** | [Next.js 16](https://nextjs.org/) (App Router, Turbopack) |
| **Language** | TypeScript 5 |
| **Styling** | Tailwind CSS v4 + Vanilla CSS variables |
| **Fonts** | Inter, Playfair Display, Noto Serif JP (Google Fonts) |
| **ORM** | [Prisma 6](https://www.prisma.io/) |
| **Database** | PostgreSQL 16 (via Docker / Neon free tier) |
| **Authentication** | [Auth.js v5](https://authjs.dev/) (email + password, bcrypt) |
| **AI / LLM** | [Ollama](https://ollama.com/) — `qwen2.5:7b` model, running locally |
| **AI SDK** | [Vercel AI SDK](https://sdk.vercel.ai/) + `ollama-ai-provider` |

---

## 📁 Project Structure

```
sensei-learn/
├── app/                        # Next.js App Router pages & API routes
│   ├── page.tsx                # Landing / marketing page
│   ├── layout.tsx              # Root layout (fonts, metadata, providers)
│   ├── globals.css             # Global CSS, design tokens, Japanese theme
│   ├── dashboard/
│   │   └── page.tsx            # Learner home — XP, streak, quick links
│   ├── learn/
│   │   └── page.tsx            # N5 roadmap browser
│   ├── tutor/
│   │   └── page.tsx            # AI Kira Sensei chat page
│   ├── practice/
│   │   ├── writing/page.tsx    # Kana/kanji writing canvas
│   │   └── voice/page.tsx      # Voice scenario practice (stub)
│   ├── exam/
│   │   └── jlpt/n5/page.tsx   # JLPT N5 mock exam shell
│   ├── login/
│   │   └── page.tsx            # Auth page (sign in / sign up)
│   └── api/
│       ├── auth/[...nextauth]/ # Auth.js endpoint
│       ├── tutor/chat/         # AI tutor POST endpoint → Ollama
│       ├── register/           # User registration endpoint
│       └── user/profile/       # Learner profile & XP endpoint
│
├── components/
│   ├── landing/                # Marketing page sections
│   │   ├── navbar.tsx
│   │   ├── hero.tsx
│   │   ├── features.tsx
│   │   ├── languages.tsx
│   │   ├── footer.tsx
│   │   └── background.tsx      # Orbs + Japanese kanji watermarks
│   ├── app/
│   │   └── app-shell.tsx       # Authenticated app navigation
│   ├── tutor/
│   │   └── tutor-chat.tsx      # Chat UI + Ollama API calls
│   ├── auth/
│   │   └── auth-form.tsx       # Sign in / Sign up form
│   ├── lesson/                 # Lesson viewer, exercises
│   ├── practice/               # Writing canvas, voice UI
│   └── ui/                     # Shared primitives: Button, Card, etc.
│
├── lib/
│   ├── site.ts                 # Central brand config (name, tagline, links, features)
│   ├── auth.ts                 # Auth.js configuration
│   ├── db.ts                   # Prisma client singleton
│   └── utils.ts                # cn() and other utilities
│
├── prisma/
│   ├── schema.prisma           # Database schema (User, Profile, Lesson, etc.)
│   └── seed.ts                 # N5 roadmap seed data (4 lessons)
│
├── scripts/
│   └── setup-db.ps1            # PowerShell: docker up → db push → db seed
│
├── docker-compose.yml          # PostgreSQL + pgvector container
├── .env.local                  # Local secrets (not committed)
├── .env                        # Prisma CLI env (keep in sync with .env.local)
└── package.json
```

---

## ✅ Prerequisites

Before you start, make sure the following are installed on your machine:

| Tool | Version | Download |
|------|---------|----------|
| **Node.js** | v18+ | https://nodejs.org |
| **npm** | v9+ | Comes with Node.js |
| **Docker Desktop** | Latest | https://www.docker.com/products/docker-desktop |
| **Ollama** | Latest | https://ollama.com *(optional — for AI tutor)* |
| **Git** | Any | https://git-scm.com |

> **Windows tip:** After installing Docker Desktop, close and reopen all terminals so that `docker` is available on your PATH.

---

## 🚀 Setup & Installation

### Step 1 — Clone & Install Dependencies

```bash
# 1. Navigate to the project's Next.js folder
cd "Lets See - Copy/sensei-learn"

# 2. Install all npm packages
npm install
```

### Step 2 — Configure Environment Variables

Copy the example env file and fill in your values:

```bash
cp .env.example .env.local
```

Then open `.env.local` and set your `AUTH_SECRET` (any long random string):

```bash
# Generate a secure secret (run in your terminal):
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

Paste the output as the value for `AUTH_SECRET` in `.env.local`.

---

### Option A — Docker (Recommended)

This is the easiest path if you have Docker Desktop installed.

**1. Start Docker Desktop** and wait for the engine to report "Running" (whale icon in system tray).

**2. Run the full one-command setup:**

```bash
npm run db:setup
```

This single script will:
- Start the PostgreSQL container (`docker compose up -d`)
- Apply the Prisma schema to the database (`prisma db push`)
- Seed the N5 roadmap lesson data (`prisma db seed`)

**Or run each step individually:**

```bash
npm run db:up      # Start PostgreSQL container
npm run db:push    # Apply schema
npm run db:seed    # Seed N5 roadmap data
```

---

### Option B — Neon (Cloud, No Docker)

If you don't want to use Docker, use the free [Neon](https://neon.tech) cloud Postgres:

1. Create a free project at [neon.tech](https://neon.tech)
2. Copy your **PostgreSQL connection string** from the Neon dashboard
3. Set it in **both** `.env.local` and `.env`:

```env
DATABASE_URL="postgresql://user:password@ep-xxx.neon.tech/neondb?sslmode=require"
```

4. Then run:

```bash
npm run db:push
npm run db:seed
```

---

### Step 3 — Set Up AI Tutor (Optional but Recommended)

The AI tutor uses a locally-running LLM via Ollama — **no API key or internet required** once downloaded.

```bash
# 1. Install Ollama from https://ollama.com, then pull the model:
ollama pull qwen2.5:7b
```

Make sure Ollama is running in your system tray. Your `.env.local` should already have:

```env
OLLAMA_BASE_URL="http://localhost:11434"
OLLAMA_MODEL="qwen2.5:7b"
```

> If Ollama is offline, the tutor page shows a demo fallback message automatically — the rest of the app still works fine.

---

## 🔑 Environment Variables

### `.env.local` (used by Next.js at runtime)

```env
# ── Database ────────────────────────────────────────────────────────────────
# Docker (default):
DATABASE_URL="postgresql://sensei:sensei@localhost:5432/sensei?schema=public"
# Neon (cloud):
# DATABASE_URL="postgresql://user:pass@ep-xxx.neon.tech/neondb?sslmode=require"

# ── AI Tutor (Ollama) ───────────────────────────────────────────────────────
OLLAMA_BASE_URL="http://localhost:11434"
OLLAMA_MODEL="qwen2.5:7b"

# ── Auth.js ─────────────────────────────────────────────────────────────────
# Generate with: node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
AUTH_SECRET="your-long-random-secret-here"
AUTH_URL="http://localhost:3000"
```

### `.env` (read by Prisma CLI — keep in sync with `.env.local`)

```env
DATABASE_URL="postgresql://sensei:sensei@localhost:5432/sensei?schema=public"
OLLAMA_BASE_URL="http://localhost:11434"
OLLAMA_MODEL="qwen2.5:7b"
AUTH_SECRET="your-long-random-secret-here"
AUTH_URL="http://localhost:3000"
```

> ⚠️ **Never commit `.env.local` or `.env` to version control.** They are already in `.gitignore`.

---

## ▶️ Running Locally

Once setup is complete, start the development server:

```bash
npm run dev
```

Open your browser at **[http://localhost:3000](http://localhost:3000)**

### First-Time Login Flow

1. Navigate to [http://localhost:3000/login](http://localhost:3000/login)
2. Click **Sign up** tab
3. Enter your **Name**, **Email**, and **Password**
4. Click **Create account**
5. You'll be redirected to your **Dashboard** automatically

---

## 📜 Available Scripts

Run all scripts from inside the `sensei-learn/` directory:

| Command | Description |
|---------|-------------|
| `npm run dev` | Start the Next.js development server (Turbopack, hot reload) |
| `npm run build` | Build the production bundle |
| `npm run start` | Start the production server (run `build` first) |
| `npm run lint` | Run ESLint checks |
| `npm run db:setup` | Full setup: start Docker + push schema + seed data |
| `npm run db:up` | Start the PostgreSQL Docker container |
| `npm run db:down` | Stop the PostgreSQL Docker container |
| `npm run db:push` | Apply Prisma schema changes to the database |
| `npm run db:seed` | Seed the N5 roadmap lesson data |
| `npm run db:studio` | Open Prisma Studio (visual database browser) |

---

## 🗺 Application Routes

| Route | Page | Auth Required |
|-------|------|:---:|
| `/` | Marketing landing page | ❌ |
| `/login` | Sign in / Sign up | ❌ |
| `/dashboard` | Learner home — XP, streak, quick links | ✅ |
| `/learn` | N5 roadmap browser — units & lessons | ✅ |
| `/tutor` | AI Kira Sensei chat interface | ✅ |
| `/practice/writing` | Kana / kanji writing canvas | ✅ |
| `/practice/voice` | Voice scenario dialogues | ✅ |
| `/exam/jlpt/n5` | JLPT N5 mock exam shell | ✅ |

### API Routes

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/auth/[...nextauth]` | GET/POST | Auth.js session & credentials handler |
| `/api/register` | POST | Create a new user account |
| `/api/tutor/chat` | POST | Send a message to Kira Sensei (proxies to Ollama) |
| `/api/user/profile` | GET | Fetch the authenticated user's profile & XP |

---

## 🗄 Database Schema

The app uses PostgreSQL via Prisma. Key models:

```
User          — id, name, email, password (bcrypt), createdAt
Profile       — userId, targetLevel (JLPT), xp, streak, lastStudied
Unit          — id, slug, title, order, description
Lesson        — id, slug, title, order, objectives, theory, unitId
Exercise      — id, prompt, type, options, answer, lessonId
LessonAttempt — userId, lessonId, score, completedAt
Writing       — userId, character, svgData, createdAt
```

---

## 🤖 AI Tutor (Ollama)

Kira Sensei's AI brain is powered by **Ollama** running locally on your machine. No API keys, no costs, no data leaving your computer.

### How it works

1. The tutor page (`/tutor`) sends your message + JLPT level to `/api/tutor/chat`
2. The API route checks if Ollama is reachable at `OLLAMA_BASE_URL`
3. If online → streams a response from `qwen2.5:7b` with the Kira Sensei system prompt
4. If offline → returns a friendly demo fallback message

### Kira Sensei's Persona

The AI is instructed to behave as:
- A warm, knowledgeable Japanese language tutor
- Explains grammar with Japanese + romaji + English examples
- Adds brief cultural context (keigo, politeness levels)
- Gently corrects mistakes and provides mini practice prompts
- Adapts explanations to your selected JLPT level (N5 → N2)

### Switching Models

To use a different Ollama model, update `.env.local`:

```env
OLLAMA_MODEL="llama3.2:3b"   # Faster, less capable
OLLAMA_MODEL="qwen2.5:14b"   # Slower, more capable
```

---

## 🔧 Troubleshooting

### `Registration failed. Is the database running?`
- Make sure **Docker Desktop is running** (whale icon in system tray)
- Run `npm run db:up` to start the container
- Run `npm run db:push` to apply the schema
- Try registering again

### `'docker' is not recognized`
- Docker Desktop is not installed or not running
- After installing, **close and reopen your terminal**
- Alternatively, use [Option B (Neon)](#option-b--neon-cloud-no-docker) instead

### `npm error ENOENT: Could not read package.json`
- You are running `npm` from the wrong directory
- Always run commands from **inside `sensei-learn/`**:
  ```bash
  cd "Lets See - Copy/sensei-learn"
  npm run dev
  ```

### AI Tutor shows demo fallback
- Ollama is not running — open the Ollama app or run `ollama serve`
- The model may not be downloaded yet — run `ollama pull qwen2.5:7b`
- Check `OLLAMA_BASE_URL` in `.env.local` is `http://localhost:11434`

### Port 5432 already in use
- Another PostgreSQL instance is running on port 5432
- Stop it, or change the port in `docker-compose.yml` and update `DATABASE_URL`

### Prisma `EPERM` warning during `db:push`
- This is a harmless Windows file-locking warning
- The command still succeeds (`Exit code: 0`) — you can safely ignore it

---

## 🎨 Design System

The UI uses a curated **Japanese-inspired palette**:

| Token | Color | Meaning |
|-------|-------|---------|
| `--bg-primary` | `#0a080c` | Sumi-e dark ink |
| `--bg-secondary` | `#131018` | Charcoal lacquer |
| `--bg-tertiary` | `#1b1723` | Deep slate violet |
| `--text-primary` | `#f6f5f8` | Washi paper white |
| `--accent-primary` | `#e63946` | Urushi Crimson Red |
| `--accent-secondary` | `#ff85a2` | Sakura Blossom Pink |
| `--accent-tertiary` | `#ffd166` | Imperial Gold |

Typography uses **Inter** for UI text, **Noto Serif JP** for Japanese characters, and **Playfair Display** for decorative headings.

---

## 📄 License

This project is open-source and free to use for learning purposes.

---

*Built with 愛 (love) and open-source tools. 頑張って！ (Ganbatte — Do your best!)*
