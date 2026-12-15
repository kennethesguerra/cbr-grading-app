# ADR-001: React client architecture and design system

- Status: Accepted
- Date: 2026-12-13

## Context

Marka needs a maintainable application shell now, while grading workflows are
still evolving. It must support protected routes, responsive navigation, and
light and dark presentation without committing to a large component framework.

## Decision

Use React Router for route composition and organize code by application role:
pages, layouts, components, and cross-cutting providers. Use plain CSS with
semantic custom-property tokens and locally bundled Inter. Use Lucide for
consistent interface icons.

## Consequences

The UI remains lightweight and straightforward to customize. Theme and
responsive behavior are centralized, but the team owns component styling and
must preserve design consistency as the library grows.

## Alternatives considered

- A component framework: faster breadth, but adds a strong visual and API
  dependency before product patterns are established.
- Utility CSS: effective at scale, but unnecessary for the initial scaffold.
- Hand-rolled navigation state: rejected because URLs and route guards are
  product requirements, not incidental view state.
