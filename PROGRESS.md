# Tendrd v1 — Build Progress

Working notes for continuing the build (see BUILD_BRIEF.md for the full spec).
One numbered build-order step per session; verify before moving on.

## Build order checklist
- [x] 1. Next.js setup + Tailwind design tokens + Supabase connection
- [ ] 2. Database schema + RLS policies (SQL migration)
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

## Done

### Pre-step: scaffold
- Next.js scaffold (App Router, TypeScript, Tailwind v4, src dir, `@/*` alias,
  ESLint, Turbopack) via create-next-app. Folder is `Tendrd` (capital T);
  package name stays lowercase `tendrd` (npm naming rules).
- Git repo initialised.

### Step 1 — project setup, Tailwind tokens, Supabase connection ✅
- Installed deps: `@supabase/supabase-js@2`, `@supabase/ssr@0.12`, `resend@6`
  (plus the base Next 16 / React 19 / Tailwind v4 install).
- `src/app/globals.css`: full design-system token set in Tailwind v4 `@theme`
  (ink/steel/amber/paper/line/grey/green/red + text colours). Tokens generate
  utilities (`bg-ink`, `text-steel`, `border-line`, etc.). Body uses paper bg +
  Inter; headings use Space Grotesk via `--font-display`.
- `src/app/layout.tsx`: loads Space Grotesk (400-700), Inter (400-600),
  IBM Plex Mono (400-600) via `next/font/google`, wired to CSS vars
  (`--font-space-grotesk`, `--font-inter`, `--font-ibm-plex-mono`). Metadata
  set to Tendrd.
- Supabase client helpers: `src/lib/supabase/client.ts` (browser,
  `createBrowserClient`) and `src/lib/supabase/server.ts` (async server client
  using `createServerClient` + async `cookies()`, with setAll try/catch for the
  Server Component case).
- `.env.example` added with all 5 env vars; `.gitignore` updated with
  `!.env.example` so the template is committed (real `.env*` still ignored).
- README rewritten: Tendrd-specific, env table, setup steps, design-system note.
- Verified: `npm run build` succeeds (compiles, TS passes, Google fonts fetched
  at build time, static pages generated). Boilerplate `src/app/page.tsx` left
  in place — it builds fine and the real landing page is step 11.

## Decisions / notes
- **Next 16 breaking changes** (per AGENTS.md, confirmed in bundled docs):
  `cookies()` is async; `middleware` is replaced by **`proxy`** (file convention
  `proxy.ts`, docs at `node_modules/next/dist/docs/.../proxy.md`). Step 3 auth
  redirects will need a `proxy.ts`, not `middleware.ts` — read that doc first.
- No Docker / local Supabase: build against a hosted Supabase project. Write SQL
  in `supabase/migrations/` for the user to apply via the SQL editor.
- The tendrd-v1.html mockup does NOT exist — build from the BUILD_BRIEF spec.
- Service-role Supabase client (for the matching query) not built yet — add in
  step 6 when needed.
- Shared UI components (ticket card, verified badge, cert badge) NOT built yet —
  build them when first needed (step 4+) so their API fits real usage.

## Next step
**Step 2 — Database schema + RLS policies.** Create
`supabase/migrations/0001_init.sql` with the full schema from BUILD_BRIEF.md
(profiles, contractors, certifications, facilities_managers, sites, tenders,
bids, engineers), the `tender_ref` generation (TND-YYYY-NNNNN via trigger or
sequence), and RLS policies (contractors/FMs read-write only their own rows;
tenders readable by matching contractors, writable by owning FM; bids writable
by owning contractor, readable by tender-owning FM). Confirm schema/RLS are
correct before building any UI on top.
