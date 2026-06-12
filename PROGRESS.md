# Tendrd v1 — Build Progress

Working notes for continuing the build (see BUILD_BRIEF.md for the full spec).

## Done
- [x] Next.js scaffold (App Router, TypeScript, Tailwind v4, src dir, `@/*` alias,
      ESLint, Turbopack) — created via create-next-app, copied into this folder.
      Note: folder is `Tendrd` (capital T per user request); package name stays
      lowercase `tendrd` due to npm naming rules.
- [x] Git repo initialised by create-next-app.

## Environment notes
- Windows 11, Node 24.14.0, npm 11.9.0. No Docker → no local Supabase;
  build against a hosted Supabase project. Write SQL migrations in
  `supabase/migrations/` for the user to apply via the Supabase SQL editor.
- The tendrd-v1.html mockup does NOT exist on this machine — build from the
  design system spec in BUILD_BRIEF.md.
- OneDrive Desktop: folder renames get locked (use copy instead of rename
  if needed). npm install works but is slow-ish here.

## Next steps (in order)
1. `npm install` + add deps: `@supabase/supabase-js @supabase/ssr resend`
2. Design tokens in `src/app/globals.css` (Tailwind v4 `@theme`), fonts via
   `next/font/google` (Space Grotesk, Inter, IBM Plex Mono), shared UI
   components (ticket card with corner brackets, verified stamp, cert badge)
3. SQL migration: schema from BUILD_BRIEF.md + RLS policies + tender_ref
   generation (e.g. trigger or sequence: TND-YYYY-NNNNN)
4. Supabase client helpers (browser + server via @supabase/ssr), auth pages,
   role picker, middleware for auth/role redirects
5. FM onboarding + Sites CRUD
6. Contractor onboarding (incl. certifications)
7. Post Tender + matching + Resend emails
8. Contractor browse/bid; FM compare/award; My Bids; Profiles
9. Landing page
10. `.env.local.example` (NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY,
    SUPABASE_SERVICE_ROLE_KEY, RESEND_API_KEY, NEXT_PUBLIC_SITE_URL) + README
11. Verify with `npm run build` + visual QA
