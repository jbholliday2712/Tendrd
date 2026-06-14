# Tendrd v1 — Build Progress

Working notes for continuing the build. The canonical checklist is the
**Build order** in BUILD_BRIEF.md (12 steps); this file tracks status against it.

## Build order checklist (from BUILD_BRIEF.md)
- [x] 0. Next.js scaffold (App Router, TS, Tailwind v4, src dir, `@/*` alias)
- [x] 1. Project setup: deps installed, Tailwind design tokens, fonts, Supabase
       client connection
- [ ] 2. Database schema + RLS policies (+ tender_ref generation)
- [ ] 3. Auth — signup/login, role selection, redirect to onboarding
- [ ] 4. FM onboarding + Sites CRUD
- [ ] 5. Contractor onboarding (incl. certifications input)
- [ ] 6. Post Tender form + tender_ref + matching logic + Resend email
- [ ] 7. Contractor: Browse Tenders (matched) + Tender detail + Submit Bid
- [ ] 8. FM: My Tenders + Tender detail/compare bids + Award
- [ ] 9. Contractor: My Bids
- [ ] 10. Profile pages (both sides)
- [ ] 11. Landing page (parallel, low priority)
- [ ] 12. Visual QA pass

## Done — details

### Step 0 — Scaffold
- Created via create-next-app: App Router, TypeScript, Tailwind v4, src dir,
  `@/*` alias, ESLint, Turbopack. Folder is `Tendrd` (capital T); npm package
  name stays lowercase `tendrd` (npm naming rules).

### Step 1 — Project setup + Tailwind tokens + Supabase connection (this session)
- `npm install` run; added deps: `@supabase/supabase-js@2.108.1`,
  `@supabase/ssr@0.12.0`, `resend`.
- **Design tokens** in `src/app/globals.css` via Tailwind v4 `@theme` — all
  BUILD_BRIEF colours (ink, steel, amber, paper, line, green, red, etc.) plus
  font family tokens (`font-display`, `font-sans`, `font-mono`). Body uses
  Inter, headings use Space Grotesk by default.
- **Fonts** wired in `src/app/layout.tsx` via `next/font/google`: Space Grotesk
  (display), Inter (body), IBM Plex Mono (data/codes) — exposed as CSS vars
  `--font-space-grotesk` / `--font-inter` / `--font-ibm-plex-mono`. Updated
  metadata (title/description) to Tendrd.
- **Supabase client helpers** in `src/lib/supabase/`:
  - `client.ts` — `createClient()` browser client (`createBrowserClient`).
  - `server.ts` — async `createClient()` for Server Components/Actions/Route
    Handlers (`createServerClient` + Next 16 async `cookies()`).
  - `admin.ts` — `createAdminClient()` service-role client, SERVER ONLY,
    bypasses RLS (for matching query + emails later).
- **`.env.local.example`** created (Supabase URL/anon/service-role keys,
  RESEND_API_KEY, NEXT_PUBLIC_SITE_URL). `.gitignore` updated with
  `!.env.local.example` so the template commits.
- Replaced create-next-app boilerplate `src/app/page.tsx` with a minimal
  token-using placeholder (proper landing page is Step 11).
- **Verified:** `npm run build` succeeds (fonts download, TS passes incl. the
  Supabase helpers), `npm run lint` clean.

## Decisions
- Added an `admin.ts` service-role helper now (not strictly required until
  Step 6) because env + connection setup belongs with Step 1 and it keeps the
  Supabase lib cohesive. Clearly marked SERVER ONLY.
- Shared "ticket card / verified badge / cert badge" UI components were NOT
  built this session — defer to when first consumed (Step 3/4 UI) so they're
  designed against real usage rather than speculatively.

## Environment notes
- Remote Linux container, Node 22.x, npm 10.x. No local Supabase — build
  against a hosted Supabase project. SQL migrations go in `supabase/migrations/`
  for the user to apply via the Supabase SQL editor.
- The tendrd-v1.html mockup does NOT exist here — build from the design system
  spec in BUILD_BRIEF.md.
- AGENTS.md: this Next.js (16.2.1) may differ from training data — read the
  guide in `node_modules/next/dist/docs/` before writing code. Confirmed
  `cookies()` is async in this version.

## Next step
**Step 2 — Database schema + RLS policies.** Create
`supabase/migrations/0001_init.sql` with all tables from BUILD_BRIEF.md
(profiles, contractors, certifications, facilities_managers, sites, tenders,
bids, engineers), RLS policies as described (own-row access; tenders readable
by matching contractors / writable by owning FM; bids writable by owning
contractor / readable by tender-owner FM), and tender_ref generation
(TND-YYYY-NNNNN, e.g. a sequence + trigger). Confirm schema/RLS correctness
before building any dependent UI.
