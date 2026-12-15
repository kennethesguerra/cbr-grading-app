# ADR-002: Provider-neutral authentication

- Status: Accepted
- Date: 2026-12-13

## Context

The application needs session-aware pages without coupling components directly
to a specific authentication vendor.

## Decision

Expose authentication through the asynchronous `AuthClient` contract and
`AuthProvider`. The Supabase adapter:

1. Creates the browser client from
   `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
2. Implements `AuthClient` using `auth.getSession`, `signInWithPassword`, and
   `signOut`.
3. Subscribes the provider to `onAuthStateChange` so sessions refresh and expire.
4. Maps Supabase user metadata into the app's provider-neutral user model.
5. Requires route and data authorization policies in Supabase; client guards are
   user experience controls, not security boundaries.

## Consequences

Pages and route guards remain independent of Supabase. Supabase persists and
refreshes the browser session; authorization still depends on server-side Row
Level Security policies.

## Alternatives considered

- Direct Supabase calls from pages: rejected due to vendor coupling.
- A custom backend session: unnecessary before backend requirements exist.
