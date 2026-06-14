# Tendrd v1 — Build Progress

Working notes for continuing the build (see BUILD_BRIEF.md for the full spec).
Checklist mirrors the 12-step build order at the end of BUILD_BRIEF.md.

## Build order checklist
- [x] **1. Project setup** — Next.js scaffold, Tailwind design tokens, fonts,
      shared UI components, deps installed. (Supabase *connection* — client
      helpers + env wiring — is grouped with step 3 below.)
- [ ] 2. Database schema + RLS policies (SQL migration, tender_ref generation)
- [ ] 3. Auth — signup/login, role selection, redirect to correct onboarding
      (incl. Supabase client helpers + middleware + `.env.local.example`)
- [ ] 4. FM onboarding + Sites CRUD
- [ ] 5. Contractor onboarding (incl. certifications input)
- [ ] 6. Post Tender form + tender_ref + matching logic + Resend email
- [ ] 7. Contractor: Browse Tenders (matched) + Tender detail + Submit Bid
- [ ] 8. FM: My Tenders + Tender detail/compare bids + Award
- [ ] 9. Contractor: My Bids
- [ ] 10. Profile pages (both sides)
- [ ] 11. Landing page (lowest priority, parallelisable)
- [ ] 12. Visual QA pass (screenshots, contrast/spacing vs design system)

## Done — details

### Step 1 — Project setup ✅
- Next.js scaffold (App Router, TypeScript, Tailwind v4, src dir, `@/*` alias,
  ESLint, Turbopack) — from create-next-app. Folder is `Tendrd` (capital T);
  package name stays lowercase `tendrd` (npm naming rules).
- Installed deps: `@supabase/supabase-js`, `@supabase/ssr`, `resend`.
- **Design tokens** in `src/app/globals.css` via Tailwind v4 `@theme` — every
  colour from the BUILD_BRIEF design system is a token (e.g. `bg-ink`,
  `text-steel`, `bg-amber`, `text-text-secondary`, `bg-green-light`). Fonts are
  wired as `--font-display` / `--font-sans` / `--font-mono`; headings default to
  the display font, body to sans.
- **Fonts** in `src/app/layout.tsx` via `next/font/google`: Space Grotesk
  (display), Inter (body), IBM Plex Mono (data/codes). Each exposes a CSS var
  consumed by the `@theme` font tokens. Updated `<title>`/`<meta>`.
- **Shared UI components** in `src/components/ui/` (barrel `index.ts`):
  - `TicketCard` — signature card with steel viewfinder corner brackets on
    top-left + bottom-right; `brackets="hover"` (default) or `"always"`.
  - `VerifiedBadge` — green pill, checkmark circle, mono uppercase
    ("SSAIB Verified").
  - `CertBadge` — steel-light mono pill for certs/specialisms.
  - `src/lib/cn.ts` — tiny dependency-free className joiner.
- `src/app/page.tsx` is a **temporary** design-system check page (renders the
  components). It will be replaced by the real landing page in step 11.

## Decisions
- No `clsx`/`tailwind-merge` dependency — small `cn()` helper instead.
- Colours kept as flat tokens (`steel-light`, `green-light`, `amber-dark`)
  rather than Tailwind colour scales, matching the named palette in the brief.
- Verification: `npm run build` ✅ (compiles, types pass, static pages
  generated) and `npm run lint` ✅ clean. Google fonts fetch at build time —
  needs network during `next build`.

## Environment notes
- Build runs in a Linux container (Node 22). No Docker → no local Supabase;
  build against a hosted Supabase project. SQL migrations go in
  `supabase/migrations/` for the user to apply via the Supabase SQL editor.
- The tendrd-v1.html mockup does NOT exist — build from the BUILD_BRIEF spec.
- `node_modules/` and `.next/` are gitignored (correct). `package-lock.json`
  is committed.
- AGENTS.md rule: this Next.js (v16) has breaking changes — read the relevant
  guide in `node_modules/next/dist/docs/` before writing code.

## Next step (for the next session)
**Step 2 — Database schema + RLS policies.** Write a SQL migration in
`supabase/migrations/` containing: the full schema from BUILD_BRIEF.md
(profiles, contractors, certifications, facilities_managers, sites, tenders,
bids, engineers), RLS policies (each side reads/writes only its own rows via
`user_id → profiles.id`; tenders readable by matching contractors, writable by
owning FM; bids writable by owning contractor, readable by the tender's FM),
and `tender_ref` generation (TND-YYYY-NNNNN, e.g. via a trigger + sequence).
Confirm schema/RLS are correct before building any UI on top.
