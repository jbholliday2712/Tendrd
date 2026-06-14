# Tendrd v1 — Build Progress

Working notes for continuing the build. The checklist mirrors the **Build
order** in BUILD_BRIEF.md — work top to bottom, one step per session.

## Build order checklist

- [x] **1. Project setup** — Next.js scaffold, Tailwind design tokens, fonts,
      shared UI components, Supabase client connection
- [ ] **2. Database schema + RLS policies** (SQL migrations for Supabase) ← NEXT
- [ ] 3. Auth — signup/login, role selection, redirect to onboarding
- [ ] 4. FM onboarding + Sites CRUD
- [ ] 5. Contractor onboarding (incl. certifications input)
- [ ] 6. Post Tender + tender_ref generation + matching logic + Resend email
- [ ] 7. Contractor: Browse Tenders (matched) + Tender detail + Submit Bid
- [ ] 8. FM: My Tenders + Tender detail/compare bids + Award
- [ ] 9. Contractor: My Bids
- [ ] 10. Profile pages (both sides)
- [ ] 11. Landing page (lowest priority)
- [ ] 12. Visual QA pass

## Environment notes
- No Docker → no local Supabase; build against a hosted Supabase project.
  Write SQL migrations in `supabase/migrations/` for the user to apply via the
  Supabase SQL editor.
- The tendrd-v1.html mockup does NOT exist — build from the design system spec
  in BUILD_BRIEF.md.
- AGENTS.md: this is a newer Next.js (16.2.1) — read `node_modules/next/dist/
  docs/` before writing code. Tailwind v4 `@theme` + `next/font/google`
  confirmed current there.

## What's built so far

### Step 1 — Project setup (done)
- **Dependencies:** added `@supabase/supabase-js` (2.108), `@supabase/ssr`
  (0.12), `resend` (6.12). Stack: Next 16.2.1, React 19, Tailwind v4.
- **Design tokens** (`src/app/globals.css`): all BUILD_BRIEF colours exposed
  via Tailwind v4 `@theme` (e.g. `bg-ink`, `text-steel`, `bg-amber`,
  `border-line`, `text-text-secondary`, `bg-green-light`). Fonts wired as
  `font-display` (Space Grotesk), `font-sans` (Inter), `font-mono` (IBM Plex
  Mono). Body defaults to paper bg + Inter; headings default to Space Grotesk.
- **Fonts** (`src/app/layout.tsx`): loaded via `next/font/google` with the
  spec weights; CSS variables set on `<html>`. Metadata updated to Tendrd.
- **Shared UI components** (`src/components/ui/`):
  - `TicketCard` — signature card with steel L-shaped corner brackets
    (top-left + bottom-right), hover-reveal by default, `bracketsAlways` prop.
  - `VerifiedBadge` — green pill + check circle, mono uppercase.
  - `CertBadge` — steel-light mono pill for specialisms / unverified certs.
  - `Button` — variants `primary` (amber CTA), `secondary` (ink), `ghost`.
  - `src/lib/utils.ts` — dependency-free `cn()` class joiner.
- **Supabase clients** (`src/lib/supabase/`): `client.ts` (browser, anon key)
  and `server.ts` (async, cookie-bridged via `@supabase/ssr` getAll/setAll;
  `cookies()` is async in Next 16).
- **Env** (`.env.local.example`): NEXT_PUBLIC_SUPABASE_URL,
  NEXT_PUBLIC_SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY, RESEND_API_KEY,
  NEXT_PUBLIC_SITE_URL.
- **Home page** (`src/app/page.tsx`): temporary brand placeholder that renders
  the components (real landing page is step 11).
- **Verified:** `npm run build` ✓ (static prerender succeeds) and
  `npm run lint` ✓ — clean.

## Decisions / notes
- No external class-merge dep (clsx/tailwind-merge) for v1 — tiny `cn()` covers
  current needs.
- Supabase **connection** code is in place but no live project is wired yet;
  builds don't need env vars (clients read them at runtime).
- Dark-mode boilerplate from create-next-app was removed; the app uses the
  light "paper" palette only, per the design system.

## Next step
**Step 2 — Database schema + RLS.** Create `supabase/migrations/` with the
schema from BUILD_BRIEF.md (profiles, contractors, certifications,
facilities_managers, sites, tenders, bids, engineers), `tender_ref`
generation (TND-YYYY-NNNNN via trigger/sequence), and RLS policies as
described in the brief. Confirm schema + RLS are correct before building any
UI on top.
