# Rant AI — Project Plan

This document tracks feature status across the **reference app** (`Rant/`) and the **learning rebuild** (`rant_v2/`). Use it to decide what to build next and to prevent scope drift.

**Source of truth priority:** Rant → rant_v2 code → historical conversations → assumptions.

---

## Project Summary

| Item | Value |
|------|-------|
| Product name | Rant AI |
| Purpose | AI emotional clarity app — rant in, structured reflection out |
| Reference app | `Rant/` (complete MVP) |
| Rebuild app | `rant_v2/` (~25–30% complete) |
| Target deploy | Vercel + Supabase + OpenAI |

---

## Milestones Overview

| Milestone | Target | Status |
|-----------|--------|--------|
| M0: Static wireframe | May 2026 | ✅ Complete (`Rant/legacy/`) |
| M1: Full-stack MVP (Rant) | Jun 2026 | ✅ Complete (core loop) |
| M2: Rebuild scaffold (rant_v2) | Jun 2026 | ✅ Complete |
| M3: Rebuild UI + mock analysis | Jun 2026 | ✅ Complete |
| M4: Real AI analysis in rebuild | — | 🔄 In progress (fallback only) |
| M5: Auth + Supabase in rebuild | — | ⬜ Not started |
| M6: Save + history in rebuild | — | ⬜ Not started |
| M7: Voice pipeline in rebuild | — | ⬜ Not started |
| M8: Parity with Rant reference | — | ⬜ Not started |
| M9: MVP polish + deploy | — | ⬜ Not started (reference has partial polish) |
| M10: Beta launch (`v0.1.0`) | — | ⬜ Not started |

---

## Completed Features

### Reference App (Rant/)

| Feature | Purpose | Dependencies | Status | Complexity |
|---------|---------|--------------|--------|------------|
| Project scaffold | Next.js 14 + TS + Tailwind | Node.js | ✅ Done | Low |
| Design system | Warm editorial palette, card layout | Tailwind config | ✅ Done | Low |
| Text rant input | Core input method | TextRantInput, analyze API | ✅ Done | Medium |
| Voice recording | MediaRecorder capture | Browser APIs | ✅ Done | Medium |
| Transcription API | Whisper integration | OpenAI, `/api/transcribe` | ✅ Done | Medium |
| Transcript editor | User corrects Whisper output | TranscriptEditor | ✅ Done | Low |
| Safety layer | Pre-LLM crisis detection | `safety.ts`, tests | ✅ Done | Medium |
| Analyze API | Structured AI response | OpenAI, Zod, fallback | ✅ Done | High |
| Results display | Show full analysis | ResultsSummary | ✅ Done | Medium |
| Crisis banner | Urgent safety UI | CrisisSupportBanner | ✅ Done | Low |
| Supabase schema | Tables + RLS + storage | Migration SQL | ✅ Done | Medium |
| Auth pages | Login / signup | Supabase Auth | ✅ Done | Medium |
| Session middleware | Cookie refresh | middleware.ts | ✅ Done | Low |
| Save entries API | Persist rant + steps | Supabase, Zod | ✅ Done | High |
| Audio upload | Private storage | Supabase Storage | ✅ Done | Medium |
| History page | List saved entries | Server Component + Supabase | ✅ Done | Medium |
| Entry detail page | View saved rant | Server + signed audio URL | ✅ Done | Medium |
| Auto-save flow | Save after analysis if logged in | RantWorkspace | ✅ Done | High |
| Browser TTS | Read response aloud | speechSynthesis | ✅ Done | Low |
| Audio replay | Play saved recording | AudioPlayer + signed URL | ✅ Done | Medium |
| Disclaimer | Not-therapy notice | Disclaimer component | ✅ Done | Low |
| Unit tests | Safety + validators | Vitest | ✅ Done | Low |
| Legacy wireframe | Original HTML/JS prototype | localStorage | ✅ Done | Low |

### Rebuild (rant_v2/)

| Feature | Purpose | Dependencies | Status | Complexity |
|---------|---------|--------------|--------|------------|
| Next.js scaffold | Fresh learning project | create-next-app | ✅ Done | Low |
| Folder structure | Mirror reference layout | Pages, API stubs | ✅ Done | Low |
| Env template | Document required secrets | `.env.example` | ✅ Done | Low |
| App header | Navigation shell | AppHeader | ✅ Done | Low |
| Home page layout | Two-column workspace | page.tsx, globals.css | ✅ Done | Medium |
| Text input panel | Validated textarea | TextInputPanel | ✅ Done | Medium |
| Voice input shell | Placeholder UI | VoiceInputPanel | ✅ Shell only | Low |
| Results summary | Display analysis fields | ResultsSummary | ✅ Done | Medium |
| Text → analyze flow | End-to-end demo | RantWorkspace, `/api/analyze` | ✅ Done | Medium |
| Analyze API (fallback) | Keyword-based analysis | Zod, inline fallback | ✅ Done | Medium |
| OpenAI scaffolding | Prepared for real AI | openai.ts, prompts.ts | ✅ Stub | Low |
| Placeholder pages | history, auth, results routes exist | Stub copy | ✅ Shell | Low |
| Placeholder APIs | entries, transcribe return mocks | route.ts stubs | ✅ Mock | Low |

---

## Features Currently Being Rebuilt

| Feature | Purpose | Dependencies | Status | Complexity |
|---------|---------|--------------|--------|------------|
| Real OpenAI analysis | Replace keyword fallback with LLM | OPENAI_API_KEY, prompts.ts, analyze route | 🔄 Scaffolding done; route not wired | High |
| Safety module extraction | Match Rant's dedicated safety.ts | New lib file, tests | 🔄 Partial (inline in route) | Medium |
| Analysis types parity | Match Rant's full AnalysisResult | types/analysis.ts | 🔄 Missing reflectiveQuestion, suggestedResourceType | Low |

**Current focus:** Complete Day 4 curriculum — wire OpenAI into `/api/analyze` with fallback when no key or quota exceeded.

---

## Remaining Features (Rebuild)

Priority order for rant_v2 to reach Rant parity:

| Priority | Feature | Purpose | Dependencies | Est. Complexity |
|----------|---------|---------|--------------|-----------------|
| P1 | Wire OpenAI in analyze API | Real AI responses | openai.ts, prompts.ts, safety.ts | High |
| P1 | Safety module + tests | Crisis handling | Vitest setup, safety.ts | Medium |
| P2 | Supabase clients | Auth + DB access | supabaseClient.ts, supabaseServer.ts | Medium |
| P2 | middleware.ts | Session refresh | supabaseServer updateSession | Low |
| P2 | Login / signup forms | User accounts | auth pages, browser client | Medium |
| P3 | Database migration | Schema in Supabase project | Copy migration from Rant | Medium |
| P3 | POST /api/entries | Save analysis | Auth, Zod, Supabase insert | High |
| P3 | GET /api/entries | List history | Auth, Supabase select | Medium |
| P3 | GET /api/entries/[id] | Entry detail API | Auth, signed URLs | Medium |
| P4 | Auto-save in RantWorkspace | Persist after analyze | Auth check, storage upload | High |
| P4 | History page (real) | Show saved rants | Server Component, entries API | Medium |
| P4 | Results detail page (real) | View saved entry | Dynamic route, fetch by id | Medium |
| P5 | VoiceRecorder component | Browser recording | MediaRecorder API | Medium |
| P5 | Transcribe API (Whisper) | Real transcription | OpenAI, multipart form | Medium |
| P5 | TranscriptEditor | Edit before analyze | Component + voice flow | Medium |
| P6 | CrisisSupportBanner | Urgent UI | safetyLevel in results | Low |
| P6 | Session-aware header | Show user state, logout | Auth context or client check | Medium |
| P7 | ActionStepsList | Dedicated steps UI | Component extraction | Low |
| P7 | SpeakResponseButton | Browser TTS | speechSynthesis | Low |
| P7 | AudioPlayer + upload | Voice save/replay | Storage + signed URLs | Medium |
| P8 | Vitest setup | Regression tests | vitest.config, safety tests | Low |
| P9 | Metadata + README | Production polish | layout.tsx, README.md | Low |
| P10 | Deploy to Vercel | Live app | Env vars, Supabase prod | Medium |

---

## Remaining Features (Reference App — Post-MVP)

These exist as schema or scaffold in Rant but are not fully implemented:

| Feature | Purpose | Status | Complexity |
|---------|---------|--------|------------|
| Feedback persistence | Store helpfulness ratings | DB + UI exist; no API | Medium |
| Action step completion | Toggle `is_completed` | Column exists; no UI/API | Low |
| Profile creation on signup | Populate profiles table | Table exists; no trigger | Low |
| Resource recommendations | Curated links by problem type | Data + unused components | Medium |
| OpenAI TTS in UI | Server-generated speech | API exists; UI uses browser TTS | Low |
| Logout + session UI | Complete auth UX | Not implemented | Low |
| Analytics | Usage tracking | console.info stub only | Medium |
| Notes editor | User notes on entries | Component exists; not wired | Medium |
| Rate limiting | Protect public APIs | Not implemented | Medium |
| Route protection | Redirect unauthenticated users | Not implemented | Low |

---

## Known Issues

| Issue | Location | Severity | Notes |
|-------|----------|----------|-------|
| OpenAI not wired in analyze route | rant_v2 `/api/analyze` | High | Commit message overstates completion |
| mockAnalysis.ts orphaned | rant_v2 `src/lib/` | Low | Dead code from Day 3; safe to delete later |
| Default Create Next App metadata | rant_v2 `layout.tsx` | Low | Title/description not customized |
| History/auth pages lack AppHeader | rant_v2 stub pages | Low | Inconsistent layout |
| No tests in rebuild | rant_v2 | Medium | Reference has safety + validator tests |
| Header not session-aware | Rant AppHeader | Low | Always shows "Log in" |
| Feedback not persisted | Rant FeedbackButtons | Low | Local state only |
| profiles table unused | Rant Supabase | Low | Scaffolded for future |
| Version mismatch | rant_v2 vs Rant | Info | Next 16 vs 14, Tailwind 4 vs 3 — intentional for learning |
| OpenAI quota can block dev | Both | Medium | Fallback analysis handles this |
| MVP.md empty | rant_v2 | Low | Should document MVP scope |

---

## Technical Debt

| Item | Project | Impact | Suggested fix |
|------|---------|--------|---------------|
| Hand-written DB types | Rant | Maintenance | Generate Supabase types when stable |
| Denormalized + JSONB entries | Rant | Redundancy | Acceptable for MVP; document mapping |
| Public analyze/transcribe APIs | Rant | Abuse risk | Add rate limiting before public launch |
| Unused components in Rant | Rant | Confusion | Remove or wire in post-MVP |
| Inline fallback in analyze route | rant_v2 | Testability | Extract to lib/fallbackAnalysis.ts |
| No error boundaries | Both | UX | Add in hardening phase |
| Admin Supabase client unused | Rant | Dead code | Remove or document future admin use |

---

## Dependencies

### Runtime

| Package | Rant | rant_v2 | Purpose |
|---------|------|---------|---------|
| next | ^14.2.5 | 16.2.7 | Framework |
| react | ^18.3.1 | 19.2.4 | UI |
| @supabase/ssr | ^0.5.2 | ^0.10.3 | Auth cookies |
| @supabase/supabase-js | ^2.45.4 | ^2.107.0 | DB client |
| openai | ^4.56.0 | ^6.42.0 | AI APIs |
| zod | ^3.23.8 | ^4.4.3 | Validation |
| lucide-react | ^0.468.0 | ^1.17.0 | Icons |
| tailwindcss | ^3.4.7 | ^4 | Styling |

### External Services

| Service | Required for | Free tier notes |
|---------|--------------|-----------------|
| Supabase | Auth, DB, storage | Free tier sufficient for learning |
| OpenAI | Transcribe, analyze, TTS | Pay-as-you-go; fallback works without |
| Vercel | Deployment | Hobby tier sufficient for MVP |
| GitHub | Source control | Already in use for rant_v2 |

---

## Priority Order (Next 5 Sessions)

1. **Wire OpenAI + safety module** — Complete analyze API parity with Rant
2. **Supabase setup + auth** — Clients, middleware, login/signup forms
3. **Database + save flow** — Migration, POST entries, auto-save in workspace
4. **History + results pages** — Real data fetching
5. **Voice pipeline** — Recorder, transcribe API, transcript editor

---

## Future Improvements (Post-Parity)

- Feedback API and persistence
- Action step completion toggles
- Resource recommendations in results flow
- Email confirmation UX improvements
- Mobile app (React Native) — mentioned in April 2026 vision, out of MVP scope
- Cost guardrails and usage dashboards
- Landing page for beta launch
- Structured Outputs / Responses API migration (newer OpenAI patterns)

---

## Git History (rant_v2)

| Commit | Message | Scope |
|--------|---------|-------|
| `867a641` | Initial commit from Create Next App | Scaffold |
| `cbe1fce` | Scaffolding app pages and API routes | Stubs, deps |
| `f408dca` | Built the UI structure | Home UI, components |
| `967f70b` | Built mock text analysis flow | Client mock → ResultsSummary |
| `b1018f4` | Add AI analysis API | Server fallback analyze route |

**Suggested next commit:** After wiring OpenAI or extracting safety module — "Wire OpenAI analysis with safety fallback"

---

## Success Criteria

The rebuild is complete when rant_v2 can:

1. Accept text and voice rants
2. Return structured AI analysis with safety handling
3. Authenticate users via Supabase
4. Save and retrieve private entry history with audio replay
5. Pass the same core user flow as Rant without assistance

See `REBUILD_CURRICULUM.md` for the day-by-day path to these criteria.
