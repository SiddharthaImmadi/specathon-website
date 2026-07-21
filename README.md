# SPECATHON 2026

A 24-hour college hackathon landing page — SPEC Technical Club · 11–12 September 2026.

## Stack
- React 18 + Vite + TypeScript
- Tailwind CSS
- Framer Motion, GSAP, Lenis (smooth scroll)
- Lucide icons
- Supabase (Postgres) for registrations

## Getting started

```bash
npm install
cp .env.example .env
# fill in VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY
npm run dev
```

Build for production:

```bash
npm run build && npm run preview
```

## Supabase setup

1. Create a Supabase project.
2. Open the SQL editor and run [`supabase/schema.sql`](supabase/schema.sql). It creates:
   - `teams` — one row per team, with all leader/contact fields
   - `team_members` — additional team members, keyed to `teams.id`
   - `registrations_export` view — a flat, admin-friendly view for CSV / XLSX export
3. Grab the project URL and anon key from **Project settings → API** and paste into `.env`.

Row-level security is enabled with insert-only policies for the anon role; reads require an authenticated admin session (default Supabase behavior).

## Exporting registrations

- **CSV:** open the `registrations_export` view in the Supabase table editor and click "Download CSV".
- **XLSX:** any SQL client (Beekeeper, DBeaver, DataGrip) can export the view directly to `.xlsx`.

## Structure

```
src/
  components/   Section + UI components
  lib/          Supabase client, hooks (Lenis, countdown)
  App.tsx       Root, section composition, lazy-loading
supabase/
  schema.sql    Postgres schema + export view
```

## Design notes

Dark futuristic aesthetic — plasma violet + lumen cyan on a near-black void, with a
signal-gold for numerics. Typography pairs Space Grotesk (display), Inter (body),
JetBrains Mono (utility), and Instrument Serif italics for accent breaks. The hero
runs as a mission-control console with a live countdown; every other section stays
disciplined so the signature holds.
