# Marka

Marka is a modern grading workspace for professors. This repository contains
the initial application shell: Supabase authentication, protected pages, responsive
navigation, and persistent light/dark themes.

## Get started

Requires Node.js `20.19+` or `22.12+`.

```bash
npm install
copy .env.example .env
npm run dev
```

Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in `.env`, then open the
local URL and sign in with a Supabase email/password account. Email/password
authentication must be enabled in the Supabase project.

## Commands

- `npm run dev` — start Vite with hot reload
- `npm run lint` — run Oxlint
- `npm test` — run the unit and component tests once
- `npm run test:watch` — rerun affected tests while developing
- `npm run test:coverage` — run tests and write an HTML coverage report
- `npm run build` — type-check and create a production build
- `npm run preview` — serve the production build locally

## Routes

- `/login` — guest login
- `/dashboard` — protected overview
- `/rating` — protected grading workspace placeholder
- `/profile` — protected account profile

Unauthenticated protected routes redirect to login and return to the requested
page after sign-in.

## Architecture

- `src/auth` — provider-neutral auth contract, Supabase adapter, and session provider
- `src/theme` — persisted theme provider
- `src/layouts` — authenticated application shell
- `src/pages` — route-level screens
- `src/components` — shared interface controls

Design tokens and responsive styles live in `src/index.css`. Inter is bundled
locally, so the interface does not depend on a font CDN.

## Supabase configuration

Copy `.env.example` to `.env` and add the project URL and anonymous/publishable
key from Supabase project settings. Restart the development server after
changing environment variables. Only public browser credentials belong in
Vite; never expose a service-role key in the browser.

The app uses Supabase `signInWithPassword` and follows auth state changes so
refreshed and expired sessions are reflected in protected routes. See
[ADR-002](docs/adr/002-auth-boundary.md) for the provider-neutral boundary.

## Project guidance

- [Agent guide](AGENTS.md)
- [Architecture decisions](docs/adr/README.md)
- Agent rules in `.cursor/rules/`
