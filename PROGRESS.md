# Tendrd v1 — Build Progress

Working notes for continuing the build (see BUILD_BRIEF.md for the full spec).
This checklist follows the **Build order** in BUILD_BRIEF.md. Do one step per
session; verify before moving on.

## Build order checklist
- [x] 1. Next.js setup + Tailwind design tokens + Supabase connection
- [ ] 2. Database schema + RLS policies (+ tender_ref generation)
- [ ] 3. Auth — signup/login, role selection, redirect to correct onboarding
- [ ] 4. FM onboarding + Sites CRUD
- [ ] 5. Contractor onboarding (incl. certifications input)
- [ ] 6. Post Tender form + tender_ref + matching logic + Resend email
- [ ] 7. Contractor: Browse Tenders (matched) + Tender detail + Submit Bid
- [ ] 8. FM: My Tenders + Tender detail/compare bids + Award
- [ ] 9. Contractor: My Bids
- [ ] 10. Profile pages (both sides)
- [ ] 11. Landing page (lowest priority, can be parallel)
- [ ] 12. Visual QA pass — screenshot every page, check against design system

## Done
- [x] Next.js scaffold (App Router, TypeScript, Tailwind v4, src dir, `@/*` alias,
      ESLint, Turbopack) — created via create-next-app.
      Note: folder is `Tendrd` (capital T); package name stays lowercase `tendrd`
      (npm naming rules).
- [x] Git repo initialised by create-next-app.
- [x] **Step 1 — Setup, design tokens, Supabase connection** (2026-06-14)
      - Installed deps: `@supabase/supabase-js`, `@supabase/ssr` (0.12.0), `resend`.
      - Design tokens in `src/app/globals.css` via Tailwind v4 `@theme` — all
        BUILD_BRIEF colours (ink, steel, amber, paper, line, grey, text-primary/
        -secondary, status greens/reds) exposed as utilities (`bg-ink`,
        `text-steel`, `border-line`, …). Fonts wired as theme vars: `font-display`
        (Space Grotesk), `font-body` (Inter), `font-mono` (IBM Plex Mono). Body
        defaults to paper bg + Inter; headings default to Space Grotesk.
      - Fonts loaded via `next/font/google` in `src/app/layout.tsx` (replaced the
        Geist starter fonts), weights per spec. Metadata updated to Tendrd.
      - Supabase client helpers in `src/lib/supabase/`:
          - `client.ts` — browser client (anon key).
          - `server.ts` — server client; `cookies()` is awaited (async in
            Next 16), getAll/setAll cookie adapter per @supabase/ssr 0.12.
          - `admin.ts` — service-role client, server-only (for matching + emails).
      - `.env.local.example` with all required vars (Supabase URL/anon/service,
        Resend key, site URL).
      - Replaced the starter `page.tsx` with a minimal placeholder using the new
        tokens (the real landing page is step 11).
      - Verified with `npm run build` — compiles clean; Google fonts fetched OK.

## Decisions / notes
- Shared UI components (ticket card with corner brackets, verified badge, cert
  badge) were NOT built in step 1 — they aren't part of build-order step 1.
  Build them when first needed (listings/profiles) or alongside the landing page,
  in `src/components/`, using the design tokens above.
- DB migrations: write SQL in `supabase/migrations/` for the user to apply via
  the Supabase SQL editor (no local Supabase/Docker assumed).
- `tender_ref` format: `TND-YYYY-NNNNN` — generate via DB trigger/sequence in
  step 2.

## Next step
**Step 2 — Database schema + RLS policies.** Create
`supabase/migrations/0001_init.sql` with: all tables from BUILD_BRIEF.md
(profiles, contractors, certifications, facilities_managers, sites, tenders,
bids, engineers), the `tender_ref` auto-generation (sequence + trigger,
`TND-YYYY-NNNNN`), and RLS policies (contractors/FMs read-write only their own
rows; tenders readable by matching contractors, writable by owning FM; bids
writable by owning contractor, readable by the tender's FM). Confirm schema &
RLS are correct before building any UI that depends on them.
