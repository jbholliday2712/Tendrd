# Tendrd v1 — Build Progress

Working notes for continuing the build (see BUILD_BRIEF.md for the full spec).
Build order is the 12-step list at the bottom of BUILD_BRIEF.md.

## Build order checklist
- [x] **1. Project setup + Tailwind design tokens + Supabase connection**
- [ ] 2. Database schema + RLS policies (SQL migration)
- [ ] 3. Auth — signup/login, role selection, redirect to onboarding
- [ ] 4. FM onboarding + Sites CRUD
- [ ] 5. Contractor onboarding (incl. certifications input)
- [ ] 6. Post Tender form + tender_ref generation + matching logic + Resend email
- [ ] 7. Contractor: Browse Tenders (matched) + Tender detail + Submit Bid
- [ ] 8. FM: My Tenders + Tender detail/compare bids + Award
- [ ] 9. Contractor: My Bids
- [ ] 10. Profile pages (both sides)
- [ ] 11. Landing page
- [ ] 12. Visual QA pass

## Done — details

### Step 0 — scaffold (pre-existing)
- Next.js scaffold (App Router, TypeScript, Tailwind v4, src dir, `@/*` alias,
  ESLint, Turbopack) via create-next-app. Folder is `Tendrd` (capital T);
  package name stays lowercase `tendrd` (npm naming rules).

### Step 1 — Project setup, design tokens, Supabase connection (2026-06-14)
- Installed deps: `@supabase/supabase-js`, `@supabase/ssr` (0.12.0), `resend`.
- **Design tokens** in `src/app/globals.css` via Tailwind v4 `@theme` — all
  BUILD_BRIEF colours (ink, steel, amber, paper, line, green, red, etc.) exposed
  as utilities (`bg-ink`, `text-steel`…) and CSS vars. Fonts mapped to
  `--font-display` / `--font-sans` / `--font-mono`. Body uses Inter, headings
  use Space Grotesk by default.
- **Fonts** in `src/app/layout.tsx` via `next/font/google`: Space Grotesk
  (400/500/600/700), Inter (400/500/600), IBM Plex Mono (400/500/600), each as a
  CSS variable on `<html>`. Updated page `<title>`/description to Tendrd.
- **Supabase helpers** in `src/lib/supabase/`:
  - `client.ts` — `createClient()` browser client (anon key).
  - `server.ts` — async `createClient()` for Server Components/Actions/Route
    Handlers; wires `getAll`/`setAll` to Next 16 async `cookies()`.
  - `admin.ts` — `createAdminClient()` service-role client (bypasses RLS) for
    cross-tenant matching/emails. Server-only.
- `.env.local.example` documents the 5 env vars (Supabase url/anon/service-role,
  Resend key, site url). Added `!.env.local.example` exception to `.gitignore`.
- Replaced create-next-app boilerplate `page.tsx` with a minimal branded
  placeholder (verifies tokens + fonts render). Real landing page is step 11.
- **Verified:** `npm run build` ✓ (TypeScript + static gen pass, Google fonts
  fetched), `npm run lint` ✓ clean.

### Decisions
- Three Supabase clients (browser / server / admin) following the standard
  `@supabase/ssr` SSR pattern; admin client isolated so the service-role key
  never leaks into client bundles.
- Design tokens live in `@theme` (Tailwind v4) rather than a JS config file —
  this project has no `tailwind.config.*`, config is CSS-first.
- Shared UI components (ticket card, verified/cert badges) deferred to the
  first step that needs them rather than built speculatively in step 1.

## Environment notes
- Node available, network access OK (build fetched Google fonts).
- No Docker / local Supabase → build against a hosted Supabase project. SQL
  migrations go in `supabase/migrations/` for the user to run in the Supabase
  SQL editor.
- The `tendrd-v1.html` mockup is NOT on this machine — build from the design
  system spec in BUILD_BRIEF.md.
- **Before writing any code**, read the relevant Next.js 16 guide under
  `node_modules/next/dist/docs/` (AGENTS.md rule — Next 16 has breaking changes).
  Confirmed for step 1: `next/font/google` API unchanged; `cookies()` is async.

## Next step
**Step 2 — Database schema + RLS policies.** Create
`supabase/migrations/0001_init.sql` with the full schema from BUILD_BRIEF.md
(profiles, contractors, certifications, facilities_managers, sites, tenders,
bids, engineers), plus: `tender_ref` auto-generation (TND-YYYY-NNNNN, e.g. via a
sequence + trigger), and RLS policies per the brief (own-row access for
contractors/FMs; tenders readable by matching contractors, writable by owning
FM; bids writable by owning contractor, readable by FM who owns the tender).
Confirm schema/RLS correctness before building any UI on top.
