# Marka Agent Guide

## Product

Marka is a calm, accessible grading workspace for professors. Prefer clear
academic workflows over dense enterprise UI.

## Stack and commands

- React 19, TypeScript, Vite, React Router, plain CSS design tokens.
- `npm run dev` starts local development.
- `npm run lint` runs Oxlint.
- `npm run build` type-checks and creates the production build.

Run lint and build before handing off changes.

## Architecture

- `src/auth/` owns the provider-neutral auth contract and session state.
- `src/theme/` owns persisted theme state.
- `src/layouts/` owns route shells; `src/pages/` owns route-level screens.
- Keep pages independent of a specific auth vendor.
- Put global colors, spacing, and responsive behavior in CSS custom properties.

## Engineering boundaries

- Keep TypeScript strict; do not use `any` to bypass a model problem.
- Prefer small functional components and semantic HTML.
- Preserve keyboard navigation, visible focus, labels, and reduced motion.
- Never expose Supabase service-role keys or other server secrets to Vite.
- Record durable architectural choices in `docs/adr/`.
- Update the README when setup, routes, or environment variables change.
