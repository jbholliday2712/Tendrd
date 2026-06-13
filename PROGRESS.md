# Tendrd v1 — Build Progress

Working notes for continuing the build. The checklist mirrors the **Build order**
in BUILD_BRIEF.md (the source of truth). Complete one step per session, verify it
works, then mark it done here.

## Build order checklist

- [x] **1. Project setup** — Next.js, Tailwind design tokens, Supabase connection
- [ ] **2. Database schema + RLS policies** (write SQL in `supabase/migrations/`)
- [ ] **3. Auth** — signup/login, role selection, redirect to correct onboarding
- [ ] **4. FM onboarding + Sites CRUD**
- [ ] **5. Contractor onboarding** (incl. certifications input)
- [ ] **6. Post Tender** form + `tender_ref` generation + matching logic + Resend email
- [ ] **7. Contractor:** Browse Tenders (matched) + Tender detail + Submit Bid
- [ ] **8. FM:** My Tenders + Tender detail/compare bids + Award
- [ ] **9. Contractor: My Bids**
- [ ] **10. Profile pages** (both sides)
- [ ] **11. Landing page** (lowest priority, can be parallel)
- [ ] **12. Visual QA pass** — screenshot every page, check against design system

## What's been built

### Step 0 — scaffold (pre-existing)
- Next.js 16.2.1 (App Router, TypeScript, Tailwind v4, `src/` dir, `@/*` alias,
  ESLint, Turbopack), created via create-next-app. Folder `Tendrd` (capital T);
  package name stays lowercase `tendrd` (npm naming rules).

### Step 1 — Project setup ✅ (this session)
- **Dependencies installed:** `npm install` + added `@supabase/supabase-js`,
  `@supabase/ssr`, `resend`. `package-lock.json` committed; `node_modules` is
  gitignored and is recreated by `npm install` (run it at the start of each
  session — the container is ephemeral).
- **Design tokens** — `src/app/globals.css` now declares all BUILD_BRIEF colours
  and the three font families in a Tailwind v4 `@theme` block. Tokens are usable
  as utilities, e.g. `bg-ink`, `text-steel`, `bg-amber`, `border-line`,
  `font-display`, `font-mono`. Body defaults to paper bg + Inter; headings use
  Space Grotesk via a base CSS rule.
- **Fonts** — `src/app/layout.tsx` loads Space Grotesk (`--font-space-grotesk`),
  Inter (`--font-inter`), IBM Plex Mono (`--font-ibm-plex-mono`) via
  `next/font/google` with the weights from the brief, wired to the CSS vars the
  `@theme` block references. Metadata updated to Tendrd title/description.
- **Supabase connection helpers** in `src/lib/supabase/`:
  - `client.ts` — `createClient()` browser client (`createBrowserClient`).
  - `server.ts` — async `createClient()` for Server Components / Actions / Route
    Handlers (`createServerClient` + `await cookies()`).
  - `admin.ts` — `createAdminClient()` service-role client (RLS bypass), server-
    only, for the step-6 matching query.
- **Env template** — `.env.local.example` documents `NEXT_PUBLIC_SUPABASE_URL`,
  `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `RESEND_API_KEY`,
  `NEXT_PUBLIC_SITE_URL`. Copy to `.env.local` (gitignored) before running.
- **Verified:** `npm run build` ✅ (compiles, TS clean, fonts fetch ok) and
  `npm run lint` ✅. Landing `page.tsx` is still the create-next-app placeholder
  — it gets replaced in step 11.

## Environment / workflow notes
- **No `.env.local` is present** in the container. Steps that actually talk to
  Supabase/Resend need a hosted Supabase project + real keys. Code is structured
  so it builds without them; runtime calls will need them filled in.
- No Docker / local Supabase → build against a **hosted** Supabase project. Write
  SQL migrations in `supabase/migrations/` for the user to run in the Supabase
  SQL editor.
- The `tendrd-v1.html` mockup is NOT on this machine — build from the design
  system spec in BUILD_BRIEF.md.
- **Next.js 16 note:** "Middleware" is now **Proxy** (`proxy.ts` file convention)
  — relevant for step 3 auth/session refresh & route protection. `cookies()` is
  async.

## Next step

**Step 2 — Database schema + RLS policies.** Create `supabase/migrations/` with:
the full schema from BUILD_BRIEF.md (profiles, contractors, certifications,
facilities_managers, sites, tenders, bids, engineers); RLS policies (own-row
read/write for contractors & FMs via `user_id → profiles.id`; tenders readable by
matching contractors, writable by owning FM; bids writable by owning contractor,
readable by the tender's FM); and `tender_ref` generation (`TND-YYYY-NNNNN`, e.g.
a sequence + trigger). Confirm schema/RLS are correct before building UI on them.
