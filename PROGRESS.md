# Tendrd v1 — Build Progress

Working notes for continuing the build (see BUILD_BRIEF.md for the full spec).
The checklist below follows the BUILD_BRIEF "Build order" (section at the end).

## Build order checklist
- [x] **1. Project setup** — Next.js scaffold, Tailwind design tokens, fonts,
      shared UI components, Supabase connection helpers.
- [ ] **2. Database schema + RLS policies** (+ tender_ref generation)
- [ ] **3. Auth** — signup/login, role selection, redirect to onboarding
- [ ] **4. FM onboarding + Sites CRUD**
- [ ] **5. Contractor onboarding** (incl. certifications input)
- [ ] **6. Post Tender** — form + tender_ref + matching logic + Resend email
- [ ] **7. Contractor: Browse Tenders (matched) + Tender detail + Submit Bid**
- [ ] **8. FM: My Tenders + Tender detail/compare bids + Award**
- [ ] **9. Contractor: My Bids**
- [ ] **10. Profile pages (both sides)**
- [ ] **11. Landing page**
- [ ] **12. Visual QA pass**

## Done — detail

### Step 1 — Project setup (complete, verified)
Built / verified:
- Installed deps: `@supabase/supabase-js@2.108`, `@supabase/ssr@0.12`,
  `resend`, `server-only`.
- **Design tokens** in `src/app/globals.css` using Tailwind v4 `@theme` — all
  BUILD_BRIEF colours become utilities (`bg-ink`, `text-steel`, `border-line`,
  etc.), plus font tokens `font-display` / `font-sans` / `font-mono`.
- **Fonts** wired in `src/app/layout.tsx` via `next/font/google`: Space Grotesk
  (display), Inter (body), IBM Plex Mono (data/codes). Exposed as CSS vars and
  consumed by the `@theme` font tokens. Headings default to Space Grotesk.
- **Shared UI components** in `src/components/ui/`:
  - `ticket-card.tsx` — signature card with steel L-shaped corner brackets
    (top-left + bottom-right), `brackets="always" | "hover"`.
  - `verified-badge.tsx` — green pill + checkmark, mono uppercase ("X Verified").
  - `cert-badge.tsx` — small steel-light mono pill for certs/specialisms.
- **Supabase connection helpers** in `src/lib/supabase/`:
  - `client.ts` — browser client (`createBrowserClient`).
  - `server.ts` — async server client wired to Next `cookies()` (async in N16).
  - `admin.ts` — service-role client (`server-only`, bypasses RLS) for the
    tender-matching query.
  - `src/lib/env.ts` — validated env access (public vs server-only secrets).
- `.env.local.example` documents all required env vars; `.gitignore` updated to
  ignore `.env*` but keep `!.env.local.example`.
- `src/app/page.tsx` replaced with a placeholder that exercises the tokens +
  components (full landing page is step 11).

Verification: `npx tsc --noEmit`, `npm run build`, and `npm run lint` all pass.
Build statically prerenders `/` with no errors; Google fonts download at build.

### Earlier
- [x] Next.js scaffold (App Router, TypeScript, Tailwind v4, src dir, `@/*`
      alias, ESLint, Turbopack) via create-next-app. Folder `Tendrd` (capital T);
      package name lowercase `tendrd` (npm naming rules).

## Environment notes
- Now building in the Linux cloud remote environment (Node 22). Earlier scaffold
  notes referenced a Windows 11 machine — no longer relevant here.
- No local Supabase/Docker → build against a hosted Supabase project. SQL
  migrations go in `supabase/migrations/` for the user to apply via the Supabase
  SQL editor.
- The tendrd-v1.html mockup does NOT exist — build from the BUILD_BRIEF design
  system spec.

## Next step
**Step 2 — Database schema + RLS.** Create `supabase/migrations/0001_init.sql`
with the full schema from BUILD_BRIEF (profiles, contractors, certifications,
facilities_managers, sites, tenders, bids, engineers), RLS policies (own-row
read/write per BUILD_BRIEF rules), and `tender_ref` generation
(`TND-YYYY-NNNNN`, e.g. a sequence + trigger or function on insert). Document
that the user must run the migration in the Supabase SQL editor, and consider
generating TS types (`Database`) for the Supabase clients afterwards.
