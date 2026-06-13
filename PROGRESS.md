# Tendrd v1 — Build Progress

Working notes for continuing the build (see BUILD_BRIEF.md for the full spec).
Build order is the 12-step list at the bottom of BUILD_BRIEF.md.

## Build order checklist
- [x] **1. Project setup** — Next.js + Tailwind tokens + Supabase connection
- [ ] 2. Database schema + RLS policies
- [ ] 3. Auth — signup/login, role selection, redirect to onboarding
- [ ] 4. FM onboarding + Sites CRUD
- [ ] 5. Contractor onboarding (incl. certifications)
- [ ] 6. Post Tender + tender_ref + matching logic + Resend email
- [ ] 7. Contractor: Browse Tenders (matched) + Tender detail + Submit Bid
- [ ] 8. FM: My Tenders + Tender detail/compare bids + Award
- [ ] 9. Contractor: My Bids
- [ ] 10. Profile pages (both sides)
- [ ] 11. Landing page
- [ ] 12. Visual QA pass

## Done — detail

### Step 1 — Project setup (complete)
- Next.js scaffold (App Router, TypeScript, Tailwind v4, src dir, `@/*` alias,
  ESLint, Turbopack) via create-next-app. Next.js **16.2.1**, React 19.
- Deps added: `@supabase/supabase-js`, `@supabase/ssr` (0.12.0), `resend` (6.12.4).
- **Design tokens** in `src/app/globals.css` using Tailwind v4 `@theme` — every
  brand colour from BUILD_BRIEF (ink, steel, amber, paper, line, green, red,
  etc.) is now a utility (e.g. `bg-ink`, `text-steel`, `border-line`). Page
  background defaults to paper (#FAF9F6).
- **Fonts** via `next/font/google` in `src/app/layout.tsx`: Space Grotesk
  (display/headings), Inter (body), IBM Plex Mono (data/codes). Wired to CSS
  vars `--font-display` / `--font-sans` / `--font-mono`. Headings use display
  font globally via a base rule in globals.css.
- **Shared UI components** in `src/components/ui/`:
  - `TicketCard` — signature card with steel L-shaped corner brackets
    (top-left + bottom-right). Brackets show on hover by default, or always
    via `alwaysBracketed` prop.
  - `VerifiedBadge` — green pill + check circle, mono uppercase, "X Verified".
  - `CertBadge` — steel-light mono pill for certs/specialisms.
  - `src/lib/cn.ts` — dependency-free className joiner.
- **Supabase client helpers** in `src/lib/supabase/`:
  - `client.ts` — browser client (anon key) for Client Components.
  - `server.ts` — server client (anon key) with Next 16 async `cookies()` +
    getAll/setAll cookie adapter, for Server Components/Actions/Route Handlers.
  - `admin.ts` — service-role client (bypasses RLS), server-only, for the
    tender-matching cross-contractor query.
- `.env.local.example` documents all required env vars (Supabase URL/anon/
  service-role, Resend key, NEXT_PUBLIC_SITE_URL).
- Replaced default `src/app/page.tsx` with a temporary scaffold page that
  exercises the tokens + components (will be replaced by the real landing
  page in step 11) and updated layout metadata to Tendrd.
- **Verified**: `npm run build` passes (TS clean, fonts fetched, static pages
  generated), `npm run lint` passes clean.

## Environment / setup notes
- No Docker → no local Supabase. Build against a hosted Supabase project.
  SQL migrations go in `supabase/migrations/` for the user to apply via the
  Supabase SQL editor.
- The tendrd-v1.html mockup does NOT exist — build from BUILD_BRIEF design spec.
- The Supabase client helpers reference env vars with `!`; they only read them
  when called (not at import), so the build works without a `.env.local`.
  Runtime usage (steps 3+) will require a real `.env.local`.

## Next step
**Step 2 — Database schema + RLS policies.** Write a SQL migration in
`supabase/migrations/` containing:
- All tables from BUILD_BRIEF.md schema (profiles, contractors, certifications,
  facilities_managers, sites, tenders, bids, engineers).
- `tender_ref` generation (TND-YYYY-NNNNN) — e.g. a sequence + trigger.
- RLS policies per BUILD_BRIEF "Apply Row Level Security" section:
  contractors/FMs read/write own rows via user_id→profiles.id; tenders
  readable by matching contractors, writable by owning FM; bids writable by
  owning contractor, readable by FM who owns the tender.
Confirm schema + RLS are correct before building any UI on top (step 3+).
Note: can't run SQL here (no DB) — write the migration carefully and document
it for the user to apply in Supabase.
