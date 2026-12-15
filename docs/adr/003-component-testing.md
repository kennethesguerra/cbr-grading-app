# ADR-003: Component testing with Vitest

- Status: Accepted
- Date: 2026-12-15

## Context

Marka needs fast, deterministic tests that can run locally and in continuous
integration. Tests should exercise React behavior and accessibility without
requiring a deployed application, browser, or live Supabase project.

## Decision

Use Vitest with jsdom and React Testing Library for unit and component tests.
Use `user-event` for realistic interactions and `jest-dom` for DOM assertions.
Mock application boundaries such as `AuthClient`, while testing components
through their visible roles, labels, text, and navigation outcomes.

Keep tests beside the source they cover and provide separate commands for
single-run, watch, and coverage workflows.

## Consequences

Component tests remain fast and suitable for every CI run. They verify user
behavior and accessible markup, but jsdom cannot prove that the complete
application works in a real browser. A small end-to-end suite can be added
later for critical deployed flows.

## Alternatives considered

- Jest: mature, but Vitest integrates directly with the existing Vite and
  TypeScript setup with less duplicate configuration.
- Playwright alone: provides real-browser confidence but is slower and less
  focused for component-level error and state coverage.
- Snapshot-heavy testing: easy to create, but produces brittle tests that do
  not clearly describe expected user behavior.
