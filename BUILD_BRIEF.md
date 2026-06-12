# Tendrd — v1 Build Brief for Claude Code

## What this is

Tendrd is a two-sided marketplace connecting UK facilities managers/property
professionals with verified, certified fire and security contractors.
Facilities managers (FMs) post tenders for free. Contractors subscribe to
view and bid on tenders matched to their certifications and coverage area.

This is the v1 build — deliberately scoped down. No billing, no admin UI
polish, no reviews, no pricing benchmarks. Those come later. The goal is a
working two-sided platform that can onboard real contractors and FMs, post
real tenders, and let bids happen — end to end.

A static HTML/CSS/JS visual reference mockup was referenced (tendrd-v1.html)
but is NOT present on this machine — build from the design system spec below.

---

## Tech stack

- **Frontend & backend:** Next.js (App Router), React, TypeScript
- **Database, Auth, Storage:** Supabase (Postgres, Supabase Auth, Supabase Storage)
- **Hosting:** Vercel
- **Email:** Resend (for tender match alerts)
- **Styling:** Tailwind CSS, following the design system below

---

## Design system

Carry this through consistently — do not improvise new colours, fonts, or
component styles.

**Colours:**
- Ink (primary dark): #14213D
- Ink hover: #1F3358
- Steel (accent/links): #4A6FA5
- Steel light (backgrounds): #EAF0F9
- Amber (CTAs, highlights, verification): #F2A93B
- Amber dark (hover): #C7821E
- Paper (page background): #FAF9F6
- Paper 2 (subtle surfaces): #F2F0EA
- Line (borders): #E0DDD4
- Grey (muted text): #8D8D87
- Text primary: #22282F
- Text secondary: #5C6470
- Green (success/active): #3F8A5C
- Green light (success bg): #E8F3EC
- Red (warning/closing): #C24B3F
- Red light (warning bg): #FBEBE9

**Typography:**
- Display/headings: Space Grotesk (weights 400/500/600/700)
- Body: Inter (400/500/600)
- Data/codes/IDs/certifications: IBM Plex Mono (400/500/600)

**Signature component — the "ticket" card:**
A card with corner brackets (like a viewfinder reticle) on hover or as a
permanent decoration — two opposite corners get a 2px steel-coloured L-shaped
border. Used for tender listings, profile cards.

**Verified badge:** Green pill with a checkmark circle, monospace uppercase
text, e.g. "SSAIB VERIFIED".

**Certification badge:** Small steel-light pill, monospace, e.g. "SSAIB",
"Gent Vigilon".

---

## Database schema

```sql
-- Managed by Supabase Auth, extended with a profile table
create table profiles (
  id uuid references auth.users primary key,
  role text check (role in ('contractor', 'facilities_manager')) not null,
  created_at timestamptz default now()
);

create table contractors (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) not null,
  company_name text not null,
  contact_name text not null,
  base_postcode text not null,
  coverage_areas text[] not null, -- array of postcode prefixes e.g. ['M','SK','OL','BL']
  coverage_tier text check (coverage_tier in ('local','regional','national')) not null,
  specialisms text[] not null, -- e.g. ['fire_alarm','intruder','cctv','access_control','fire_suppression','emergency_lighting']
  trial_ends_at timestamptz not null,
  subscription_status text check (subscription_status in ('trial','active','paused')) default 'trial',
  created_at timestamptz default now()
);

create table certifications (
  id uuid primary key default gen_random_uuid(),
  contractor_id uuid references contractors(id) not null,
  cert_type text check (cert_type in ('SSAIB','NSI_Gold','NSI_Silver','BAFE','FIA')) not null,
  certificate_number text,
  status text check (status in ('pending','verified','rejected','expired')) default 'pending',
  verified_at timestamptz,
  expires_at timestamptz,
  created_at timestamptz default now()
);

create table facilities_managers (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) not null,
  name text not null,
  organisation_name text not null,
  created_at timestamptz default now()
);

create table sites (
  id uuid primary key default gen_random_uuid(),
  fm_id uuid references facilities_managers(id) not null,
  name text not null,
  address text not null,
  postcode text not null,
  property_type text check (property_type in ('office','retail','residential','school','healthcare','industrial')),
  notes text,
  created_at timestamptz default now()
);

create table tenders (
  id uuid primary key default gen_random_uuid(),
  tender_ref text unique not null, -- e.g. TND-2026-00481, generate on insert
  fm_id uuid references facilities_managers(id) not null,
  site_id uuid references sites(id) not null,
  title text not null,
  job_type text check (job_type in ('maintenance','installation','upgrade','repair')) not null,
  system_type text[] not null, -- e.g. ['fire_alarm','intruder']
  required_certs text[] default '{}', -- e.g. ['SSAIB']
  description text not null,
  budget_min numeric,
  budget_max numeric,
  timeline text, -- 'asap','1_month','3_months','researching'
  status text check (status in ('open','closed','awarded')) default 'open',
  closes_at timestamptz not null,
  created_at timestamptz default now()
);

create table bids (
  id uuid primary key default gen_random_uuid(),
  tender_id uuid references tenders(id) not null,
  contractor_id uuid references contractors(id) not null,
  price numeric not null,
  visits_per_year integer,
  note text,
  status text check (status in ('submitted','won','lost','withdrawn')) default 'submitted',
  created_at timestamptz default now()
);

create table engineers (
  id uuid primary key default gen_random_uuid(),
  contractor_id uuid references contractors(id) not null,
  name text not null,
  qualifications text[],
  created_at timestamptz default now()
);
```

Apply Row Level Security: contractors can only read/write their own rows
(via user_id → profiles.id); FMs similarly. Tenders are readable by any
contractor whose coverage_areas and specialisms/certs match — write access
restricted to the owning FM. Bids are writable by the owning contractor and
readable by the FM who owns the tender.

---

## Matching logic (v1 — simple, no geocoding)

When a tender is created:

1. Extract the postcode prefix from the site's postcode (e.g. "M1 4BD" → "M")
2. Find all contractors where:
   - `coverage_areas` array contains that prefix, AND
   - At least one of `tender.system_type` overlaps with `contractor.specialisms`, AND
   - If `tender.required_certs` is non-empty, the contractor has a `verified`
     certification matching every entry in `required_certs`
3. Send an email (via Resend) to each matched contractor with the tender
   title, summary, and a link to view/bid

This runs as a server action or API route triggered on tender insert. Keep
it simple — a single query, not a queue/job system for v1.

---

## Pages & flows required for v1

### Public
- **Landing page** — hero, how it works, split (FM vs contractor), features,
  pricing, footer.
- **Sign up — role picker** — choose Facilities Manager or Contractor

### Facilities Manager
- **Onboarding** — name, organisation, email (Supabase Auth signup) → done
  (no property type questions needed for v1)
- **Dashboard — My Tenders** — list of tenders posted, status (open/closed/
  awarded), bid count per tender
- **Sites** — simple CRUD: add/edit/list sites (name, address, postcode,
  property type)
- **Post Tender** — form: select site, job type, system type(s), required
  certs (optional), description, budget range (optional), timeline, closing
  date. On submit: insert tender, trigger matching + email alerts
- **Tender detail / compare bids** — view all bids for a tender (contractor
  name, price, visits/year, note, certs). "Award" button sets tender status
  to 'awarded' and the selected bid to 'won', others to 'lost'

### Contractor
- **Onboarding** — company name, contact name, email (Supabase Auth signup),
  base postcode, coverage areas (postcode prefix multi-select), coverage tier,
  specialisms (multi-select), certifications (multi-select with cert number
  input — status defaults to 'pending')
- **Dashboard — Browse Tenders** — list of open tenders matched to this
  contractor (via the matching logic), filterable by job type
- **Tender detail / submit bid** — view full tender description and required
  certs, submit price + visits/year + optional note
- **My Bids** — list of bids submitted, with status (submitted/won/lost)
- **Profile** — view/edit company details, specialisms, coverage; view
  certifications and their status; simple "request verification" flow (for
  v1, this can just set status to 'pending' — verify manually in Supabase
  table editor, no admin UI)

---

## Explicitly out of scope for v1

Do not build these now, even if they seem quick:

- Stripe / billing — all contractors are on `trial` status, no payment flow
- Admin dashboard / verification UI — verify certs manually via Supabase
  table editor
- Reviews and ratings
- Pricing benchmarks
- Scope builder (guided tender creation questionnaire)
- Re-tender reminders
- Direct messaging
- Engineer profiles UI (table can exist, no UI needed)
- SMS/in-app notifications — email only
- Postcode radius/geocoding — prefix matching only
- Mobile app
- API/integrations with Simpro, BigChange etc.

---

## Build order

1. Next.js project setup, Tailwind config with design tokens above, Supabase
   project connection
2. Database schema + RLS policies
3. Auth — signup/login, role selection, redirect to correct onboarding
4. FM onboarding + Sites CRUD
5. Contractor onboarding (incl. certifications input)
6. Post Tender form + tender_ref generation + matching logic + Resend email
7. Contractor: Browse Tenders (matched) + Tender detail + Submit Bid
8. FM: My Tenders + Tender detail/compare bids + Award
9. Contractor: My Bids
10. Profile pages (both sides)
11. Landing page (can be built in parallel, lowest priority)
12. Visual QA pass — screenshot every page, check contrast/spacing against
    design system, fix issues before considering v1 done

Work in small, testable increments — get each numbered step working and
verified before moving to the next. Confirm the database schema and RLS
policies are correct before building any UI that depends on them.
