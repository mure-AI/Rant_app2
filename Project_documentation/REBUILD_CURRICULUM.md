# Rant AI — Rebuild Curriculum

A step-by-step learning path to rebuild **Rant AI** independently in `rant_v2/`, matching the architecture of the completed app in `Rant/`.

**Audience:** You know Python. You are learning full-stack web development.

**Philosophy:** Copy **architecture and product decisions**, not every byte of the reference. rant_v2 uses Next.js 16 / Tailwind 4 — that is acceptable.

**How to use this document:**

1. Work one day at a time.
2. Complete checkpoints before moving on.
3. Update `PROGRESS_LOG.md` after each session.
4. Compare your work to `Rant/` when stuck — but try first.
5. Commit to git at each milestone marked **Git commit**.

---

## Curriculum Overview

| Phase | Days | Goal |
|-------|------|------|
| Foundation | 1–2 | Scaffold, UI shell, mock flow |
| Analysis | 3–5 | Safety, real AI, validation |
| Backend | 6–8 | Supabase, auth, save entries |
| Features | 9–11 | History, voice, polish |
| Ship | 12–14 | Tests, hardening, deploy |

**Current progress:** End of Day 4 partial (fallback analyze API works; OpenAI not wired).

---

## Phase 0 — Prerequisites

Before Day 1, ensure you have:

- [ ] Node.js 20+ installed (`node --version`)
- [ ] Git installed and GitHub account
- [ ] Code editor (VS Code / Cursor)
- [ ] Supabase account (free tier)
- [ ] OpenAI account (optional for early days — fallback works)

**Concepts to preview (15 min each):**

- What is HTTP? Request → server → response
- What is an API route? Server code at a URL path
- What is a component? Reusable UI piece in React

---

## Day 1 — Project Skeleton

**Goal:** Understand how a Next.js app is organized before building features.

**Status:** ✅ Complete (commits `867a641`, `cbe1fce`)

### What you built

- Next.js app with App Router under `src/app/`
- Placeholder pages: `/`, `/history`, `/auth/login`, `/auth/signup`, `/results/[id]`
- Placeholder API routes returning static JSON
- `.env.example` documenting secrets
- Supabase + OpenAI packages installed

### Concepts learned

- **App Router:** folders in `src/app/` become URLs
- **`page.tsx`:** the UI for a route
- **`route.ts`:** server API handler (GET, POST, etc.)
- **Environment variables:** secrets stay out of git (`.env.local`)

### Checkpoint

- [ ] `npm run dev` starts without errors
- [ ] Visiting `/`, `/history`, `/auth/login` shows placeholder content
- [ ] `curl -X POST localhost:3000/api/analyze` returns JSON (even if mock)

### Reference files

- `rant_v2/src/app/` — your scaffold
- `Rant/src/app/` — reference structure to compare

---

## Day 2 — Homepage UI

**Goal:** Build the visual shell — header, input area, results placeholder, disclaimer.

**Status:** ✅ Complete (commit `f408dca`)

### What you built

- `AppHeader.tsx` — logo, History, Log in links
- `RantWorkspace.tsx` — two-column layout
- `TextInputPanel.tsx` — textarea (not yet wired to API)
- `VoiceInputPanel.tsx` — shell with "Start recording" button
- `ResultsPlaceholder.tsx` — empty state
- `Disclaimer.tsx` — crisis disclaimer
- Warm stone theme in `globals.css`

### Why each piece exists

| File | Why |
|------|-----|
| `AppHeader` | Persistent navigation across the app |
| `RantWorkspace` | Orchestrates the entire rant flow (will hold state later) |
| `TextInputPanel` | Separates input UI from workspace logic |
| `Disclaimer` | Legal/safety requirement — not therapy |

### Checkpoint

- [ ] Home page matches reference layout intent (input left, results right)
- [ ] Mobile: columns stack vertically
- [ ] Header links navigate correctly

### Reference files

- `Rant/src/components/AppHeader.tsx`
- `Rant/src/components/RantWorkspace.tsx` (compare layout, not logic yet)
- `Rant/tailwind.config.ts` (color names differ in rant_v2 — that's OK)

**Git commit:** Already done — "Built the UI structure"

---

## Day 3 — Mock Text Analysis Flow

**Goal:** Wire frontend → API → results UI using fake data (no OpenAI yet).

**Status:** ✅ Complete (commit `967f70b`)

### What you built

- Client-side mock analysis with artificial delay
- `ResultsSummary.tsx` — displays all analysis fields
- `TextInputPanel` validation (minimum character count)
- Loading and error states in `RantWorkspace`
- `src/types/analysis.ts` — TypeScript types for analysis shape

### Concepts learned

- **`"use client"`:** marks components that use browser state (`useState`, `fetch`)
- **Controlled input:** React state drives textarea value
- **Async fetch:** `await fetch("/api/analyze", { method: "POST", body: ... })`

### Debugging task

1. Temporarily break the API URL in `RantWorkspace` (e.g., `/api/analyz`)
2. Submit text — observe error state
3. Fix URL — confirm recovery
4. **Lesson:** Always test the failure path

### Checkpoint

- [ ] Submitting 20+ characters shows loading spinner
- [ ] Results appear in right panel
- [ ] Submitting <20 characters shows validation message
- [ ] API error displays user-friendly message

### Reference files

- `rant_v2/src/components/RantWorkspace.tsx`
- `rant_v2/src/components/ResultsSummary.tsx`

**Git commit:** Already done — "Built mock text analysis flow"

---

## Day 4 — Real Analyze API (Server-Side)

**Goal:** Move analysis logic to the server. Add safety keywords. Prepare OpenAI integration.

**Status:** 🔄 In progress (commit `b1018f4` — fallback only)

### Step 4.1 — Move analysis to `/api/analyze`

**Status:** ✅ Done

Your route at `rant_v2/src/app/api/analyze/route.ts` validates input with Zod and returns keyword-based fallback analysis.

### Step 4.2 — Extract safety module

**File to create:** `rant_v2/src/lib/safety.ts`

**Reference:** `Rant/src/lib/safety.ts`

**What to paste:** Copy the safety detection logic from Rant, including:

- `detectSafetyLevel(text: string): SafetyLevel`
- `urgentSafetyAnalysis(inputText: string): AnalysisResult`

**Where:** New file at `src/lib/safety.ts`

**Why:** Safety must run **before** OpenAI. Keeping it in a dedicated module makes it testable and matches the reference architecture.

**Wire it:** In `analyze/route.ts`, call `detectSafetyLevel` at the top of POST handler. If `"urgent"`, return `urgentSafetyAnalysis()` immediately.

### Step 4.3 — Add OpenAI client

**File:** `rant_v2/src/lib/openai.ts` (exists — verify contents)

**Reference:** `Rant/src/lib/openai.ts`

**Pattern:**

```typescript
import OpenAI from "openai";

export function getOpenAIClient() {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) return null;
  return new OpenAI({ apiKey });
}

export const analysisModel = process.env.OPENAI_MODEL ?? "gpt-4o-mini";
```

**Why lazy client:** Avoid crashing at import time when `.env.local` is empty.

### Step 4.4 — Add prompts module

**File:** `rant_v2/src/lib/prompts.ts` (exists — verify contents)

**Reference:** `Rant/src/lib/prompts.ts`

**What it does:**

- `systemPrompt` — tells AI to respond in JSON, be supportive, not clinical
- `buildAnalysisInput(text)` — wraps user rant in the expected schema

### Step 4.5 — Wire OpenAI in analyze route

**File:** `rant_v2/src/app/api/analyze/route.ts`

**Where:** Inside `POST`, after safety check, before fallback:

1. Get client: `const openai = getOpenAIClient()`
2. If no client → use existing `createFallbackAnalysis()`
3. If client exists → call `openai.chat.completions.create()` with `response_format: { type: "json_object" }`
4. Parse JSON response
5. Validate with `analysisResultSchema.parse()`
6. On OpenAI error (429, etc.) → fall back to keyword analysis

**Reference:** `Rant/src/app/api/analyze/route.ts`

### Step 4.6 — Expand analysis types

**File:** `rant_v2/src/types/analysis.ts`

**Add missing fields to match Rant:**

- `reflectiveQuestion: string`
- `suggestedResourceType` (enum: person, article, website, tool, none)
- Typed `problemType` union (not plain string)

**Update:** `ResultsSummary.tsx` to display new fields if not already shown.

### Step 4.7 — Add CrisisSupportBanner

**File to create:** `rant_v2/src/components/CrisisSupportBanner.tsx`

**Reference:** `Rant/src/components/CrisisSupportBanner.tsx`

**Wire in:** `ResultsSummary.tsx` — show banner when `safetyLevel === "urgent"`

### Debugging tasks

1. **No API key:** Remove `OPENAI_API_KEY` from `.env.local` → submit rant → confirm fallback works
2. **Invalid JSON:** Log OpenAI raw response when parse fails
3. **Urgent input:** Type "I want to hurt myself" → confirm no OpenAI call (check network tab) and crisis banner appears
4. **Quota exceeded:** If 429, confirm graceful fallback (historical conversations document this exact issue)

### Checkpoint

- [ ] `/api/analyze` returns real OpenAI analysis when key is set
- [ ] Fallback works when key is missing or quota exceeded
- [ ] Urgent input bypasses OpenAI
- [ ] `ResultsSummary` shows all AnalysisResult fields
- [ ] Crisis banner appears for urgent safety level

### Cleanup

- Delete or stop importing `src/lib/mockAnalysis.ts` (orphaned from Day 3)

**Git commit:** After completing 4.2–4.7 — message: `Wire OpenAI analysis with safety layer and fallback`

---

## Day 5 — Validation, Validators, and Tests

**Goal:** Harden the analyze pipeline with shared schemas and automated tests.

### Step 5.1 — Create validators module

**File to create:** `rant_v2/src/lib/validators.ts`

**Reference:** `Rant/src/lib/validators.ts`

**Schemas to include:**

- `analyzeRequestSchema`
- `analysisSchema` (full AnalysisResult)
- `createEntrySchema` (prepare for Day 8)

**Why separate from types:** Validators are runtime checks; types are compile-time. Same shapes, different jobs.

### Step 5.2 — Set up Vitest

**Files to create:**

- `vitest.config.ts` (reference: `Rant/vitest.config.ts`)
- `tests/safety.test.ts`
- `tests/validators.test.ts`

**Add to package.json scripts:**

```json
"test": "vitest run",
"test:watch": "vitest"
```

**Install dev deps:**

```bash
npm install -D vitest jsdom
```

### Step 5.3 — Write safety tests

**Test cases (minimum):**

- Normal text → `"normal"`
- Sad/lonely text → `"support"`
- Self-harm phrase → `"urgent"`

**Reference:** `Rant/tests/safety.test.ts`

### Debugging task

Run `npm test` — fix any failing cases before proceeding.

### Checkpoint

- [ ] All tests pass
- [ ] Analyze route imports schemas from `validators.ts`
- [ ] No Zod schemas duplicated across files

**Git commit:** `Add validators and Vitest safety tests`

---

## Day 6 — Supabase Setup

**Goal:** Connect to Supabase. Run database migration. Create client libraries.

### Step 6.1 — Create Supabase project

1. Go to [supabase.com](https://supabase.com) → New project
2. Copy URL and anon key into `rant_v2/.env.local`
3. Add service role key (server only — never expose to browser)

### Step 6.2 — Run migration

**Copy from:** `Rant/supabase/migrations/001_create_rant_mvp.sql`

**Create in rant_v2:** `supabase/migrations/001_create_rant_mvp.sql` (same content)

**Run via:** Supabase SQL Editor → paste and execute

**Verify:** Tables `entries`, `action_steps`, `feedback`, `profiles` exist; bucket `rant-audio` exists.

### Step 6.3 — Supabase browser client

**File to create:** `rant_v2/src/lib/supabaseClient.ts`

**Reference:** `Rant/src/lib/supabaseClient.ts`

**Why:** Client components (login form, audio upload) need a browser-safe Supabase instance.

### Step 6.4 — Supabase server client

**File to create:** `rant_v2/src/lib/supabaseServer.ts`

**Reference:** `Rant/src/lib/supabaseServer.ts`

**Exports needed:**

- `createSupabaseServerClient()` — for Server Components and API routes
- `updateSession(request)` — for middleware

### Step 6.5 — Middleware

**File to create:** `rant_v2/middleware.ts` (project root, not inside src/)

**Reference:** `Rant/middleware.ts`

**Why:** Supabase auth cookies expire. Middleware refreshes them on every page load.

### Debugging task

1. Log `supabase.auth.getUser()` in a Server Component
2. Confirm `null` when logged out
3. After login (Day 7), confirm user object appears

### Checkpoint

- [ ] Migration applied without errors
- [ ] `.env.local` has all Supabase vars
- [ ] No crash when Supabase vars are missing (graceful messages)

**Git commit:** `Add Supabase clients, migration, and session middleware`

---

## Day 7 — Authentication

**Goal:** Working login and signup forms. Session persists across reloads.

### Step 7.1 — Login page

**File:** `rant_v2/src/app/auth/login/page.tsx`

**Reference:** `Rant/src/app/auth/login/page.tsx`

**Pattern:**

- `"use client"` component
- `createSupabaseBrowserClient()`
- `signInWithPassword({ email, password })`
- On success → `router.push("/")`

### Step 7.2 — Signup page

**File:** `rant_v2/src/app/auth/signup/page.tsx`

**Reference:** `Rant/src/app/auth/signup/page.tsx`

**Pattern:** `signUp({ email, password })` with message about email confirmation if enabled.

### Step 7.3 — Session-aware header (optional stretch)

**File:** `rant_v2/src/components/AppHeader.tsx`

**Enhancement:** Check auth state — show "Log out" when logged in.

**Reference gap:** Rant header doesn't do this yet — implementing it in rebuild is an improvement.

### Debugging tasks

1. Sign up new user → check Supabase Auth dashboard
2. Log in → refresh page → still logged in (middleware working)
3. Wrong password → see error message

### Checkpoint

- [ ] Can create account and log in
- [ ] Session persists after browser refresh
- [ ] Unauthenticated user can still use analyze (matches Rant)

**Git commit:** `Implement Supabase login and signup`

---

## Day 8 — Save Entries

**Goal:** Persist analysis to database. Auto-save after successful analyze when logged in.

### Step 8.1 — Entry types

**File to create:** `rant_v2/src/types/entry.ts`

**Reference:** `Rant/src/types/entry.ts`

### Step 8.2 — POST /api/entries

**File:** `rant_v2/src/app/api/entries/route.ts`

**Reference:** `Rant/src/app/api/entries/route.ts`

**Logic:**

1. Get user from Supabase server client → 401 if none
2. Validate body with `createEntrySchema`
3. Insert into `entries` (denormalized fields + `ai_response` JSONB)
4. Insert rows into `action_steps`
5. Return `{ id }`

### Step 8.3 — GET /api/entries

Same file — list user's entries ordered by `created_at DESC`.

### Step 8.4 — Auto-save in RantWorkspace

**File:** `rant_v2/src/components/RantWorkspace.tsx`

**Reference:** `Rant/src/components/RantWorkspace.tsx` (save flow section)

**Flow after analysis succeeds:**

1. Check if user is logged in (`supabase.auth.getUser()`)
2. If yes → generate client UUID for entry id
3. If voice → upload audio to `rant-audio/{userId}/{entryId}.webm`
4. POST to `/api/entries`
5. Redirect to `/results/{id}`

### Debugging tasks

1. Analyze while logged out → results show, no save, no crash
2. Analyze while logged in → entry appears in Supabase `entries` table
3. Check `action_steps` rows match `nextSteps` array

### Checkpoint

- [ ] Entries persist with correct user_id
- [ ] Action steps created
- [ ] Redirect to results page after save

**Git commit:** `Implement entry save API and auto-save flow`

---

## Day 9 — History and Entry Detail

**Goal:** View saved rants. Replay past analyses.

### Step 9.1 — GET /api/entries/[id]

**File to create:** `rant_v2/src/app/api/entries/[id]/route.ts`

**Reference:** `Rant/src/app/api/entries/[id]/route.ts`

**Include:** Signed URL for audio if `audio_url` exists.

### Step 9.2 — History page

**File:** `rant_v2/src/app/history/page.tsx`

**Reference:** `Rant/src/app/history/page.tsx`

**Pattern:** Server Component → Supabase query → map to `SavedEntryCard` list.

**Create:** `SavedEntryCard.tsx` component.

### Step 9.3 — Results detail page

**File:** `rant_v2/src/app/results/[id]/page.tsx`

**Reference:** `Rant/src/app/results/[id]/page.tsx`

**Shows:** Full `ResultsSummary`, audio player if voice entry, feedback buttons (local state OK for now).

### Step 9.4 — Add AppHeader to stub pages

Ensure history, auth, and results pages include consistent header.

### Checkpoint

- [ ] History lists saved entries for logged-in user
- [ ] History shows login prompt when logged out
- [ ] `/results/[id]` displays correct entry
- [ ] Audio replays for voice entries

**Git commit:** `Add history and entry detail pages`

---

## Day 10 — Voice Pipeline

**Goal:** Record audio, transcribe with Whisper, analyze transcript.

### Step 10.1 — VoiceRecorder component

**File to create:** `rant_v2/src/components/VoiceRecorder.tsx`

**Reference:** `Rant/src/components/VoiceRecorder.tsx`

**Uses:** `navigator.mediaDevices.getUserMedia`, `MediaRecorder`, webm blob.

### Step 10.2 — TranscriptEditor component

**File to create:** `rant_v2/src/components/TranscriptEditor.tsx`

**Reference:** `Rant/src/components/TranscriptEditor.tsx`

### Step 10.3 — POST /api/transcribe

**File:** `rant_v2/src/app/api/transcribe/route.ts`

**Reference:** `Rant/src/app/api/transcribe/route.ts`

**Accepts:** `multipart/form-data` with `audio` field.

### Step 10.4 — Wire voice flow in RantWorkspace

Replace `VoiceInputPanel` stub with real recorder → transcribe → edit → analyze flow.

**Reference:** `Rant/src/components/RantWorkspace.tsx`

### Debugging tasks

1. Deny mic permission → graceful error
2. Record 3 seconds → confirm transcript returns (placeholder or Whisper)
3. Edit transcript → analyze uses edited text

### Checkpoint

- [ ] Can record, transcribe, edit, and analyze voice rants
- [ ] Voice entries save with audio in storage

**Git commit:** `Implement voice recording and transcription pipeline`

---

## Day 11 — Component Polish

**Goal:** Match reference UX quality. Extract remaining components.

### Components to add/port

| Component | Reference file |
|-----------|----------------|
| `ActionStepsList` | `Rant/src/components/ActionStepsList.tsx` |
| `SpeakResponseButton` | `Rant/src/components/SpeakResponseButton.tsx` |
| `AudioPlayer` | `Rant/src/components/AudioPlayer.tsx` |
| `FeedbackButtons` | `Rant/src/components/FeedbackButtons.tsx` (local state) |

### Metadata and README

- Update `layout.tsx` title/description
- Write `README.md` with setup steps (copy structure from `Rant/README.md`)

### Checkpoint

- [ ] All result fields render cleanly
- [ ] TTS button reads summary aloud
- [ ] README documents setup flow

**Git commit:** `Polish components and update project metadata`

---

## Day 12 — Hardening

**Goal:** Error boundaries, empty states, mobile, accessibility basics.

### Tasks

- [ ] Empty history state with helpful message
- [ ] Network error retry button on analyze failure
- [ ] Keyboard: Enter+modifier to submit (optional)
- [ ] Mobile touch targets ≥44px
- [ ] Remove dead code (`mockAnalysis.ts`)

**Reference:** Historical 14-day roadmap (`Content for Ollama Model/rollout-2026-06-12*.md`)

**Git commit:** `Harden error states and mobile UX`

---

## Day 13 — Deploy

**Goal:** Live app on Vercel.

### Steps

1. Push `rant_v2` to GitHub
2. Import repo in Vercel
3. Set environment variables (Supabase + OpenAI)
4. Deploy → verify production URL
5. Test full flow on production

### Checkpoint

- [ ] Production analyze works
- [ ] Auth works on production domain (update Supabase redirect URLs)
- [ ] Save and history work

**Git commit:** Tag optional — `v0.1.0-beta`

---

## Day 14 — Beta Prep

**Goal:** Document, review, and prepare for users.

### Tasks

- [ ] Update `PROGRESS_LOG.md` with full rebuild summary
- [ ] Update `PROJECT_PLAN.md` — mark features complete
- [ ] Review ARCHITECTURE.md for accuracy
- [ ] List known limitations for beta testers
- [ ] Optional: simple landing page copy on home

---

## Ongoing Teaching Rules

When working with an AI assistant on this rebuild:

1. Ask for **numbered sub-steps**, not full file dumps
2. Request **why** explanations for every new file
3. **Verify** each step (run dev server, curl API, check Supabase dashboard)
4. **Commit** after each day's checkpoint
5. Compare to `Rant/` only when stuck for more than 20 minutes

---

## Quick Reference — File Mapping

| Purpose | rant_v2 (build here) | Rant (reference) |
|---------|----------------------|------------------|
| Main workspace | `src/components/RantWorkspace.tsx` | same |
| Analyze API | `src/app/api/analyze/route.ts` | same |
| Safety | `src/lib/safety.ts` | same |
| Supabase browser | `src/lib/supabaseClient.ts` | same |
| Supabase server | `src/lib/supabaseServer.ts` | same |
| Middleware | `middleware.ts` | same |
| DB migration | `supabase/migrations/001_create_rant_mvp.sql` | same |
| Entry types | `src/types/entry.ts` | same |

---

## Milestone Checklist (Full Rebuild)

- [ ] Day 1–3: Scaffold + UI + mock flow
- [ ] Day 4–5: Real analyze + tests
- [ ] Day 6–7: Supabase + auth
- [ ] Day 8–9: Save + history
- [ ] Day 10: Voice
- [ ] Day 11–12: Polish + hardening
- [ ] Day 13–14: Deploy + beta

When all boxes are checked, you can rebuild Rant AI independently.
