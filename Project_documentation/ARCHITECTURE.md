# Rant AI — Architecture

This document describes the **completed reference application** in `Rant/` and how the **learning rebuild** in `rant_v2/` is intended to mirror it. When behavior or structure conflict, **`Rant/` is the source of truth**.

---

## Project Purpose

**Rant AI** is an AI-powered emotional clarity web application. Users type or record what is on their mind; the app returns a structured reflection (emotion, problem pattern, summary, next steps) and optionally saves private history for logged-in users.

**What it is not:** therapy, diagnosis, or crisis care. A safety layer detects urgent language and returns crisis resources instead of routing through the LLM.

**Target user:** overwhelmed people who need to externalize thoughts and receive structured, actionable reflection—not open-ended chat.

---

## Core Features

| Feature | Description | Reference status |
|---------|-------------|------------------|
| Text rant input | User types ≥8 chars (Rant) / ≥20 chars (rant_v2), submits for analysis | Complete in Rant; working in rant_v2 |
| Voice rant input | Browser recording → Whisper transcription → editable transcript → analysis | Complete in Rant; stub in rant_v2 |
| AI analysis | Structured JSON: emotion, problem type, summary, next steps, safety level | Complete in Rant; keyword fallback in rant_v2 |
| Safety pre-screen | Keyword detection before LLM; urgent bypass with hotline info | Complete in Rant; partial in rant_v2 |
| Save entries | Persist analysis + action steps to Supabase | Complete in Rant; mock in rant_v2 |
| History | List saved rants for authenticated user | Complete in Rant; stub in rant_v2 |
| Entry detail | View saved entry, replay audio, feedback UI | Complete in Rant; stub in rant_v2 |
| Auth | Email/password via Supabase | Complete in Rant; stub in rant_v2 |
| Text-to-speech | OpenAI TTS API exists; UI uses browser `speechSynthesis` | API in Rant; not in rant_v2 |
| Feedback | UI buttons for helpfulness; DB table exists | UI only in Rant; not in rant_v2 |
| Resource recommendations | Curated links by problem type | Data + components in Rant; not wired |

---

## Technology Stack

| Layer | Rant (reference) | rant_v2 (rebuild) |
|-------|------------------|-------------------|
| Framework | Next.js 14 (App Router) | Next.js 16 (App Router) |
| Language | TypeScript (strict) | TypeScript (strict) |
| UI | React 18 | React 19 |
| Styling | Tailwind CSS 3 | Tailwind CSS 4 |
| Validation | Zod 3 | Zod 4 |
| Auth / DB / Storage | Supabase (`@supabase/ssr`) | Packages installed; not wired |
| AI | OpenAI SDK 4 (Whisper, Chat, TTS) | OpenAI SDK 6; fallback only |
| Icons | lucide-react | lucide-react |
| Testing | Vitest + jsdom | Not configured |
| Deployment | Vercel (implicit; no `vercel.json`) | Not deployed |

**Environment variables** (`.env.example` in both projects):

```
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY
SUPABASE_SERVICE_ROLE_KEY
OPENAI_API_KEY
OPENAI_MODEL=gpt-4o-mini
```

---

## High-Level System Architecture

```mermaid
flowchart TB
  subgraph Client["Browser (React Client Components)"]
    RW[RantWorkspace]
    VR[VoiceRecorder]
    TE[TextRantInput / TextInputPanel]
    RS[ResultsSummary]
  end

  subgraph NextServer["Next.js Server"]
    MW[middleware.ts]
    API_A["POST /api/analyze"]
    API_T["POST /api/transcribe"]
    API_E["GET/POST /api/entries"]
    API_EID["GET /api/entries/id"]
    API_TTS["POST /api/text-to-speech"]
    SC[Server Components: history, results]
  end

  subgraph External["External Services"]
    SB[(Supabase Auth + Postgres + Storage)]
    OAI[OpenAI APIs]
  end

  TE --> RW
  VR --> RW
  RW --> API_A
  RW --> API_T
  RW --> API_E
  API_A --> OAI
  API_T --> OAI
  API_TTS --> OAI
  API_E --> SB
  API_EID --> SB
  SC --> SB
  MW --> SB
  RW --> SB
```

### Layer Responsibilities

| Layer | Responsibility |
|-------|----------------|
| **Pages (Server Components)** | Fetch data with Supabase server client; render static shell + pass data to client components |
| **Client Components** | Interactive state: recording, form submit, loading/error, auto-save flow |
| **API Routes** | Validate input (Zod), call OpenAI or fallback, enforce auth on entry routes |
| **lib/** | Shared logic: Supabase clients, safety, prompts, validators, OpenAI client |
| **middleware** | Refresh Supabase session cookies on every request |
| **Supabase** | Auth, Postgres with RLS, private audio storage |
| **OpenAI** | Whisper (transcribe), Chat Completions JSON (analyze), TTS (optional) |

---

## Repository Layout

```
Markdown_ build/
├── ARCHITECTURE.md          ← this file
├── PROJECT_PLAN.md
├── REBUILD_CURRICULUM.md
├── PROGRESS_LOG.md
├── AGENTS.md
├── Prompt.md
├── Rant/                    ← completed reference app (source of truth)
│   ├── middleware.ts
│   ├── supabase/migrations/
│   ├── src/app/             ← routes + API
│   ├── src/components/
│   ├── src/lib/
│   ├── src/types/
│   ├── tests/
│   └── legacy/              ← original HTML/JS wireframe
├── rant_v2/                 ← learning rebuild (~25–30% complete)
│   └── src/                 ← same general shape, fewer files
└── Content for Ollama Model/ ← historical AI development conversations
```

---

## Rant/ Folder Structure (Reference)

```
Rant/
├── middleware.ts                 # Session refresh via updateSession()
├── supabase/
│   └── migrations/
│       └── 001_create_rant_mvp.sql
├── src/
│   ├── app/
│   │   ├── layout.tsx            # Root layout, metadata, globals.css
│   │   ├── page.tsx              # Home → AppHeader + RantWorkspace
│   │   ├── rant/page.tsx         # Alias re-export of home
│   │   ├── history/page.tsx      # Server: list entries or login prompt
│   │   ├── results/[id]/page.tsx # Server: single entry detail
│   │   ├── auth/login/page.tsx   # Client: signInWithPassword
│   │   ├── auth/signup/page.tsx  # Client: signUp
│   │   └── api/
│   │       ├── analyze/route.ts
│   │       ├── transcribe/route.ts
│   │       ├── text-to-speech/route.ts
│   │       └── entries/
│   │           ├── route.ts
│   │           └── [id]/route.ts
│   ├── components/               # See Frontend Architecture
│   ├── lib/                      # See Backend Architecture
│   └── types/
│       ├── analysis.ts
│       ├── entry.ts
│       ├── resource.ts
│       └── api.ts
├── tests/
│   ├── safety.test.ts
│   └── validators.test.ts
└── legacy/                       # Pre-Next.js localStorage prototype
```

---

## Frontend Architecture

### Routing (App Router)

| Route | File | Rendering | Purpose |
|-------|------|-----------|---------|
| `/` | `src/app/page.tsx` | Server | Main rant workspace |
| `/rant` | `src/app/rant/page.tsx` | Re-export | URL alias |
| `/history` | `src/app/history/page.tsx` | Server (async) | Saved entries list |
| `/results/[id]` | `src/app/results/[id]/page.tsx` | Server (async) | Entry detail |
| `/auth/login` | `src/app/auth/login/page.tsx` | Client | Login form |
| `/auth/signup` | `src/app/auth/signup/page.tsx` | Client | Signup form |

### State Management

No global state library. **`RantWorkspace`** is the orchestrator (local React state):

- `inputMode`: `"text"` | `"voice"`
- `analysis`: `AnalysisResult | null`
- `loading`, `error`, `voiceBlob`, `transcript`
- Flow: input → API call → display results → optional auto-save → redirect to `/results/[id]`

### UI Patterns

- **Design tokens:** warm editorial palette — `ink`, `paper`, `clay`, `tide`, `moss` (Tailwind config in Rant)
- **Layout:** two-column on desktop (input left, results right); stacked on mobile
- **Components:** presentational cards, badges for problem type and safety level
- **Crisis UI:** `CrisisSupportBanner` when `safetyLevel === "urgent"`
- **Disclaimer:** persistent footer noting app is not therapy

### Data Fetching

| Context | Pattern |
|---------|---------|
| Client interactions | `fetch("/api/analyze")`, `fetch("/api/transcribe")`, `fetch("/api/entries")` |
| Server pages | `createSupabaseServerClient()` → direct Supabase queries |
| Auth check (client) | `createSupabaseBrowserClient().auth.getUser()` before save |
| Audio upload | Client uploads to Supabase Storage, then POST entry with `audio_url` path |

### Key Components

| Component | Role |
|-----------|------|
| `AppHeader` | Logo, History link, Log in link |
| `RantWorkspace` | Main state machine for rant flow |
| `TextRantInput` | Textarea + submit |
| `VoiceRecorder` | MediaRecorder start/stop/re-record |
| `TranscriptEditor` | Edit Whisper output before analyze |
| `ResultsSummary` | Full analysis display |
| `ActionStepsList` | Numbered next steps |
| `CrisisSupportBanner` | 988 / crisis text line for urgent |
| `SpeakResponseButton` | Browser TTS (`speechSynthesis`) |
| `AudioPlayer` | Replay saved recording |
| `SavedEntryCard` | History list item |
| `FeedbackButtons` | Local-only helpfulness (not persisted) |
| `Disclaimer` | Legal/safety disclaimer |

**Scaffolded but unused in Rant:** `AppShell`, `ResourceList`, `ResourceSelector`, `EmotionBadge`, `ProblemCard`, `ProcessingState`, `NotesEditor`

---

## Backend Architecture

### API Routes

#### `POST /api/analyze`

**File:** `Rant/src/app/api/analyze/route.ts`

1. Parse body with `analyzeRequestSchema` (`inputText`, `inputType`)
2. Run `detectSafetyLevel(inputText)` — if `"urgent"`, return `urgentSafetyAnalysis()` (no LLM)
3. Call OpenAI Chat Completions with JSON response format (`gpt-4o-mini` default)
4. Validate response with `analysisSchema` (Zod)
5. If no API key, use `fallbackAnalysis()` (keyword heuristics)
6. Return analysis + `metrics.analysisLatencyMs`

#### `POST /api/transcribe`

**File:** `Rant/src/app/api/transcribe/route.ts`

- Accepts `multipart/form-data` with field `audio` (File)
- OpenAI Whisper (`whisper-1`)
- Returns `{ transcript, metrics.transcriptionLatencyMs }`
- 503 if no API key

#### `POST /api/text-to-speech`

**File:** `Rant/src/app/api/text-to-speech/route.ts`

- Body: `{ text }` → OpenAI TTS (`tts-1`, voice `alloy`)
- Returns raw `audio/mpeg`
- **Not used by UI** (browser TTS preferred)

#### `GET /api/entries`

- Requires authenticated user (401 otherwise)
- Returns user's entries ordered by `created_at DESC`

#### `POST /api/entries`

- Requires auth
- Validates with `createEntrySchema`
- Inserts into `entries` (denormalized fields + `ai_response` JSONB)
- Inserts related `action_steps` rows
- Returns `{ id }`

#### `GET /api/entries/[id]`

- Requires auth; scoped to `user_id`
- Joins entry + `action_steps`
- Creates 30-minute signed URL for `rant-audio` if `audio_url` exists

### Services / lib Modules

| Module | File | Purpose |
|--------|------|---------|
| Supabase browser | `src/lib/supabaseClient.ts` | Client-side auth + storage |
| Supabase server | `src/lib/supabaseServer.ts` | Cookie-based server client, `updateSession()`, admin client (unused) |
| Auth helper | `src/lib/auth.ts` | `getCurrentUser()` (defined, unused) |
| OpenAI | `src/lib/openai.ts` | Lazy client, model constants |
| Prompts | `src/lib/prompts.ts` | System prompt + user prompt builder |
| Safety | `src/lib/safety.ts` | `detectSafetyLevel`, `urgentSafetyAnalysis` |
| Validators | `src/lib/validators.ts` | Zod schemas for API I/O |
| Fallback | inline in analyze route | Keyword-based analysis when no API key |
| Resources | `src/lib/resources.ts` | Static curated links (unused in flow) |
| Analytics | `src/lib/analytics.ts` | `console.info` stub |

### Validation

All API boundaries use **Zod** schemas. Types in `src/types/` mirror validated shapes. DB uses snake_case; app uses camelCase with mapping at insert/select.

### Error Handling

- API routes: try/catch → `NextResponse.json({ error: message }, { status: 4xx/5xx })`
- Client: display error string in `RantWorkspace`
- Missing OpenAI key: graceful fallback (analyze) or 503 (transcribe/TTS)
- Missing Supabase env: save flow skipped; analysis still works

---

## Database Architecture

**Migration:** `Rant/supabase/migrations/001_create_rant_mvp.sql`

### Entity Relationship

```mermaid
erDiagram
  auth_users ||--o| profiles : "1:0..1"
  auth_users ||--o{ entries : "owns"
  entries ||--o{ action_steps : "has"
  entries ||--o{ feedback : "receives"
  auth_users ||--o{ feedback : "submits"

  profiles {
    uuid id PK
    text email
    timestamptz created_at
  }

  entries {
    uuid id PK
    uuid user_id FK
    text input_type
    text original_text
    text transcript
    text audio_url
    text emotion
    text problem_type
    text summary
    text likely_problem
    text why_it_might_be_happening
    text reflective_question
    jsonb ai_response
    timestamptz created_at
  }

  action_steps {
    uuid id PK
    uuid entry_id FK
    text step_text
    boolean is_completed
    timestamptz created_at
  }

  feedback {
    uuid id PK
    uuid entry_id FK
    uuid user_id FK
    text helpfulness_rating
    boolean is_summary_accurate
    timestamptz created_at
  }
```

### Table Descriptions

**`profiles`** — Scaffolded for future user metadata. RLS allows read/insert own row. **No app code populates this table yet.**

**`entries`** — Core domain entity. Denormalizes key analysis fields for querying while storing full `ai_response` JSONB. `input_type` is `'text'` or `'voice'`. `audio_url` is a storage path, not a public URL.

**`action_steps`** — One-to-many next steps per entry. `is_completed` exists but has no UI toggle in MVP.

**`feedback`** — Thumbs up/down and accuracy flag. Table + RLS exist; no API route persists feedback.

### Row-Level Security

All tables have RLS enabled. Policies enforce `auth.uid() = user_id` (or join through entries for action_steps). Storage bucket `rant-audio` is private; policies restrict paths to `{user_id}/...`.

### Storage

- Bucket: `rant-audio` (private)
- Path pattern: `{user_id}/{entry_id}.webm`
- Upload: client-side via browser Supabase client
- Read: server creates signed URL (30 min) in entry detail API

---

## Authentication and Authorization

### Login Flow

```mermaid
sequenceDiagram
  participant U as User
  participant P as auth/login page
  participant SB as Supabase Auth
  participant MW as middleware
  participant App as App / API

  U->>P: email + password
  P->>SB: signInWithPassword()
  SB-->>P: session cookies
  P->>App: redirect /
  Note over MW,App: Every request
  MW->>SB: getUser() refreshes cookies
  App->>SB: server client reads session
```

**Signup:** `signUp()` on `/auth/signup` — may require email confirmation depending on Supabase project settings.

### Session Management

- **middleware.ts** calls `updateSession()` on all non-static routes
- Cookies managed by `@supabase/ssr` — no custom JWT handling
- **No route protection middleware** — unauthenticated users can analyze; saving requires login

### Permission Model

| Action | Requirement |
|--------|-------------|
| Analyze / transcribe | None (public API) |
| Save entry | Authenticated user |
| View history / entry detail | Authenticated user + RLS |
| Upload audio | Authenticated user + storage RLS |

### Known Auth Gaps (MVP)

- Header always shows "Log in" — no session-aware UI or logout
- `profiles` table never populated on signup
- `getCurrentUser()` and admin client defined but unused

---

## Domain Model

### Problem Types

`overwhelm` | `procrastination` | `burnout` | `stress` | `conflict` | `decision_fatigue` | `unclear`

### Safety Levels

| Level | Meaning | Behavior |
|-------|---------|----------|
| `normal` | Standard input | Full AI analysis |
| `support` | Distress signals | AI runs; UI may show extra support messaging |
| `urgent` | Self-harm / violence keywords | **Bypass LLM**; return crisis hotlines (988, 741741, 911) |

### AnalysisResult Shape

```typescript
{
  emotion: string;
  problemType: ProblemType;
  summary: string;
  likelyProblem: string;
  whyItMightBeHappening: string;
  nextSteps: string[];        // 2–5 items
  reflectiveQuestion: string;
  suggestedResourceType: ResourceType;
  safetyLevel: SafetyLevel;
}
```

---

## Data Flow: Core Rant Loop

```mermaid
sequenceDiagram
  participant U as User
  participant RW as RantWorkspace
  participant API as /api/analyze
  participant SAF as safety.ts
  participant OAI as OpenAI
  participant SB as Supabase

  alt Text mode
    U->>RW: type rant + submit
  else Voice mode
    U->>RW: record audio
    RW->>API: POST /api/transcribe
    API->>OAI: Whisper
    OAI-->>RW: transcript
    U->>RW: edit transcript + submit
  end

  RW->>API: POST /api/analyze
  API->>SAF: detectSafetyLevel()
  alt urgent
    SAF-->>API: urgent response
  else normal/support
    API->>OAI: chat completion (JSON)
    OAI-->>API: structured analysis
  end
  API-->>RW: AnalysisResult
  RW->>RW: display ResultsSummary

  opt User logged in
    RW->>SB: upload audio (if voice)
    RW->>API: POST /api/entries
    API->>SB: insert entry + action_steps
    RW->>U: redirect /results/[id]
  end
```

---

## External Integrations

| Service | Usage | Config |
|---------|-------|--------|
| **Supabase Auth** | Email/password login | `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` |
| **Supabase Postgres** | Entries, action steps, feedback | Same + RLS |
| **Supabase Storage** | Private audio files | Bucket `rant-audio` |
| **OpenAI Whisper** | Voice → text | `OPENAI_API_KEY` |
| **OpenAI Chat** | Text → structured analysis | `OPENAI_MODEL` (default `gpt-4o-mini`) |
| **OpenAI TTS** | Optional speech output | Same key; unused in UI |
| **Browser APIs** | MediaRecorder, speechSynthesis | No config |

---

## Deployment Strategy

- **Platform:** Vercel (standard Next.js deploy; no custom `vercel.json` in repo)
- **Build:** `npm run build` → `next start` or Vercel serverless
- **Env vars:** Set all Supabase and OpenAI keys in Vercel project settings
- **Database:** Run `supabase/migrations/001_create_rant_mvp.sql` in Supabase SQL editor or CLI
- **No Docker** configuration in repository

---

## Important Design Decisions

| Decision | Rationale | Tradeoff |
|----------|-----------|----------|
| Next.js App Router | Full-stack in one repo; API routes colocated | Learning curve vs Pages Router |
| Supabase over custom backend | Auth + DB + storage with RLS out of the box | Vendor lock-in; less control |
| Safety before LLM | Prevent harmful AI responses on crisis input | Keyword false positives/negatives |
| Denormalized entry fields + JSONB | Fast history queries + full AI payload preserved | Redundant storage |
| Client-generated entry UUID | Enables audio upload path before insert | Must trust client ID format |
| Fallback analysis without API key | App usable during development / quota limits | Lower quality than real AI |
| Public analyze API | Lower friction for first use | No rate limiting in MVP |
| Browser TTS over OpenAI TTS | No extra API cost; instant playback | Voice quality varies by browser |
| Mock-first rebuild (rant_v2) | Learn UI flow before backend complexity | Temporary divergence from reference |

---

## Existing Coding Patterns

1. **Path alias:** `@/*` → `./src/*`
2. **Server vs client:** `"use client"` only on interactive components; pages default to Server Components
3. **Zod at boundaries:** Every API route validates input and often output
4. **Lazy OpenAI client:** `getOpenAIClient()` instantiated on first use
5. **Supabase SSR pattern:** Separate browser and server client factories
6. **No ORM:** Direct Supabase query builder
7. **Component colocation:** One file per component in `src/components/`
8. **Hand-written types:** No generated Supabase types file

---

## rant_v2 Rebuild Status (Summary)

The rebuild mirrors the reference folder structure but is **~25–30% complete**:

| Area | Status |
|------|--------|
| Home UI + text flow | Working |
| `/api/analyze` | Keyword fallback only; OpenAI libs unused |
| Voice, auth, history, save | Stubs |
| Supabase, middleware, tests | Not started |
| Design | Tailwind 4 warm stone theme (similar intent, different token names) |

See `PROJECT_PLAN.md` for feature-level status and `REBUILD_CURRICULUM.md` for the learning path.

---

## Uncertainties and Notes

- **Version drift:** rant_v2 uses Next.js 16 / React 19 / Tailwind 4; Rant uses Next.js 14 / React 18 / Tailwind 3. Architecture and product decisions align; runtime details differ.
- **14-day MVP roadmap** in historical conversations includes feedback persistence, action-step completion, and deploy steps not yet implemented in either codebase.
- **profiles** and **feedback** tables exist in schema but are not fully wired in application code.
