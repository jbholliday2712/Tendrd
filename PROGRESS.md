# Tendrd v1 — Build Progress

Working notes for continuing the build (see BUILD_BRIEF.md for the full spec).
Build order is the numbered list at the bottom of BUILD_BRIEF.md.

## Build order checklist
- [x] **1. Project setup + Tailwind design tokens + Supabase connection**
- [ ] 2. Database schema + RLS policies (+ tender_ref generation)
- [ ] 3. Auth — signup/login, role selection, redirect to onboarding
- [ ] 4. FM onboarding + Sites CRUD
- [ ] 5. Contractor onboarding (incl. certifications input)
- [ ] 6. Post Tender form + tender_ref + matching logic + Resend email
- [ ] 7. Contractor: Browse Tenders (matched) + Tender detail + Submit Bid
- [ ] 8. FM: My Tenders + Tender detail/compare bids + Award
- [ ] 9. Contractor: My Bids
- [ ] 10. Profile pages (both sides)
- [ ] 11. Landing page (lowest priority)
- [ ] 12. Visual QA pass

## Done

### Step 1 — Project setup, design tokens, Supabase connection (2026-06-13)
What was built:
- Installed runtime deps: `@supabase/supabase-js`, `@supabase/ssr` (0.12),
  `resend`. (See env note below about the install quirk.)
- **Design tokens** in `src/app/globals.css` using Tailwind v4 `@theme` — the
  full BUILD_BRIEF palette (ink, steel, amber, paper, line, green, red, etc.)
  and font families. Tokens generate utilities like `bg-ink`, `text-steel`,
  `border-line`, `font-display`, `font-mono`. `--color-background` maps to
  paper, `--color-foreground` to text-primary. Removed the boilerplate
  dark-mode `prefers-color-scheme` block (design system is a single light theme).
- **Fonts** in `src/app/layout.tsx` via `next/font/google`: Space Grotesk
  (display, 400/500/600/700), Inter (body, 400/500/600), IBM Plex Mono
  (data/codes, 400/500/600). Wired through CSS variables
  `--font-space-grotesk`, `--font-inter`, `--font-ibm-plex-mono`. Headings
  default to the display font via a global `h1..h6` rule. Updated metadata
  title/description to Tendrd.
- **Supabase client helpers** in `src/lib/supabase/`:
  - `client.ts` — `createClient()` browser client (Client Components).
  - `server.ts` — async `createClient()` for Server Components/Actions/Route
    Handlers (cookies() is async in Next 16; getAll/setAll cookie API; setAll
    wrapped in try/catch for Server Component context). Also
    `createServiceClient()` using the service-role key for the future
    matching/email job (bypasses RLS, server-only).
- **`.env.local.example`** documenting all env vars (Supabase URL/anon/service,
  Resend key + from address, NEXT_PUBLIC_SITE_URL). Added `!.env.local.example`
  exception to `.gitignore` so the example is tracked.
- Replaced the create-next-app boilerplate `src/app/page.tsx` with a minimal
  branded holding page that exercises the new tokens/fonts (full landing page
  is step 11).

Decisions:
- Single light theme — dropped the scaffold's dark-mode media query.
- Used Tailwind v4 `@theme` (not a `tailwind.config`) per the v4 conventions
  and the bundled Next.js CSS docs.
- Added `createServiceClient` now (cheap, server-only) so step 6's matching job
  has a privileged client ready.

Verified: `npm run build` succeeds (TypeScript clean, fonts fetched, all
token utilities compile, page prerenders static) and `npm run lint` is clean.

### Earlier
- [x] Next.js scaffold (App Router, TypeScript, Tailwind v4, src dir, `@/*`
      alias, ESLint, Turbopack). Folder is `Tendrd`; package name is lowercase
      `tendrd` (npm naming rules). Git repo initialised by create-next-app.

## Environment notes
- This session runs on Linux (remote container), Node 22. Build against a hosted
  Supabase project; write SQL migrations in `supabase/migrations/` for the user
  to apply via the Supabase SQL editor.
- **npm install quirk:** the registry manifest for `next@16.2.1` references an
  optional `@next/font@16.2.1` that isn't published, so a plain
  `npm install <pkg>` fails with ETARGET. Workaround used:
  `npm install <pkgs> --legacy-peer-deps --omit=optional`, then restore the
  native SWC binary with
  `npm install @next/swc-linux-x64-gnu@16.2.1 --no-save --legacy-peer-deps`.
  (Vercel installs fine; this only bites local installs here.) Pre-existing
  unrelated peer conflicts (swc/storybook in a shared cache) also need
  `--legacy-peer-deps`.
- The tendrd-v1.html mockup does NOT exist — build from the design system spec.

## Next step
**Step 2 — Database schema + RLS policies.** Create
`supabase/migrations/0001_init.sql` with the full schema from BUILD_BRIEF.md
(profiles, contractors, certifications, facilities_managers, sites, tenders,
bids, engineers), plus:
- RLS policies per the brief (own-row read/write via user_id -> profiles.id;
  tenders readable by matching contractors, writable by owning FM; bids
  writable by owning contractor, readable by the tender's FM).
- `tender_ref` generation on insert (TND-YYYY-NNNNN) via trigger/sequence.
The user applies migrations manually in the Supabase SQL editor (no local
Docker/Supabase CLI here). Confirm schema + RLS are correct before building any
UI that depends on them (per the brief's instruction).
