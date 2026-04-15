# Cloudera Interview Prep App

## Project Overview

A Next.js 14 (App Router, TypeScript) visual study-tracker app to prepare for Cloudera interviews. All state is persisted in `localStorage` — no backend.

## Tech Stack

- **Next.js 14** — App Router with TypeScript
- **Tailwind CSS** — utility-first styling
- **shadcn/ui** — card, badge, progress, tabs, accordion, checkbox, button, separator
- **react-syntax-highlighter** — Java/Python code blocks with dark theme
- **localStorage** — client-side progress persistence

## Directory Structure

```
app/                    → Next.js App Router pages
  layout.tsx            → Root layout with sidebar navigation + countdown banner
  page.tsx              → Dashboard: 8-day timeline, progress rings, quick-access
  globals.css           → Global styles + Tailwind directives
  schedule/page.tsx     → Day-by-day study plan with expandable task checklists
  topics/page.tsx       → Topic grid with filter tabs (All / Cloudera / Java / DS / LeetCode)
  topics/[slug]/page.tsx → Individual topic deep-dive with notes + code snippets
  problems/page.tsx     → LeetCode problem tracker with 3-state status toggle

components/             → Reusable React components
  Sidebar.tsx           → Left sidebar navigation
  DayTimeline.tsx       → Visual 8-day countdown timeline
  ProgressRing.tsx      → SVG circular progress indicator
  TopicCard.tsx         → Card for topic grid with studied toggle
  CodeSnippet.tsx       → Syntax-highlighted code block wrapper
  ProblemRow.tsx        → Single problem row with status cycling
  CheckItem.tsx         → Checkbox item for schedule checklists

data/                   → Static data (topics content, problems list, schedule)
  topics.ts             → All 19 topic objects with notes, code snippets, key concepts
  problems.ts           → LeetCode problem definitions (name, difficulty, category, LC number)
  schedule.ts           → Day-by-day task mapping (Day 0–8)

lib/                    → Utility modules
  progress.ts           → Typed localStorage API for reading/writing progress state
  utils.ts              → shadcn/ui cn() helper
```

## Key Conventions

- All pages that use `localStorage` or browser APIs must be client components (`"use client"`)
- Topic slugs are kebab-case identifiers used as URL params and localStorage keys
- Problem status cycles: `todo` → `review` → `done`
- Topic status is boolean: studied / not studied
- Schedule tasks link to either `/topics/[slug]` or `/problems` page
- Dates are calculated relative to a `START_DATE` constant (the day the app is first used)

## Interview Timeline

- **Day 1** (tomorrow): HR Round — Cloudera products, SDX, Atlas, lineage, cataloguing
- **Days 2–8**: Technical prep — Java concurrency, data structures, LeetCode problems
- **Day 9**: Technical Round 1
- **Day 10**: Technical Round 2

## Running

```bash
npm run dev    # starts dev server on http://localhost:3000
npm run build  # production build
```
