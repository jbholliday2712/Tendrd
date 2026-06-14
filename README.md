# Tendrd

A two-sided UK marketplace connecting facilities managers with verified,
certified fire and security contractors. See [`BUILD_BRIEF.md`](./BUILD_BRIEF.md)
for the full v1 spec and [`PROGRESS.md`](./PROGRESS.md) for build status.

## Stack

- **Next.js 16** (App Router) + React 19 + TypeScript
- **Supabase** — Postgres, Auth, Storage (via `@supabase/ssr`)
- **Resend** — tender match alert emails
- **Tailwind CSS v4** — design tokens in `src/app/globals.css`
- **Vercel** — hosting

> This project pins Next.js 16, which has breaking changes vs earlier
> versions (e.g. `middleware` is now `proxy`, `cookies()` is async). Consult
> `node_modules/next/dist/docs/` before changing framework-level code.

## Getting started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create `.env.local` from the template and fill in your keys:

   ```bash
   cp .env.example .env.local
   ```

   | Variable                        | Purpose                                    |
   | ------------------------------- | ------------------------------------------ |
   | `NEXT_PUBLIC_SUPABASE_URL`      | Supabase project URL                       |
   | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon (public) key                 |
   | `SUPABASE_SERVICE_ROLE_KEY`     | Server-only key for tender matching        |
   | `RESEND_API_KEY`                | Resend API key for match alert emails      |
   | `NEXT_PUBLIC_SITE_URL`          | Base URL for links in emails (no trailing slash) |

3. Run the dev server:

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000).

## Supabase clients

- `src/lib/supabase/client.ts` — `createClient()` for Client Components.
- `src/lib/supabase/server.ts` — async `createClient()` for Server
  Components, Server Actions, and Route Handlers.

## Design system

Brand tokens (colours, fonts) are declared in `src/app/globals.css` under
Tailwind's `@theme`, generating utilities like `bg-ink`, `text-steel`,
`border-line`. Fonts (Space Grotesk / Inter / IBM Plex Mono) are loaded via
`next/font/google` in `src/app/layout.tsx`.
