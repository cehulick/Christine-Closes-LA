# ADR 0004: Next.js App Router + Tailwind, no CMS

## Context

The site is a small marketing surface (four pages, see ADR 0003) with
copy that changes infrequently and is authored collaboratively between
Christine and the maintainer. Christine is not a content producer. There
is no editorial calendar, no multi-author workflow, and no content team.

The realistic options at build time were:

1. A hosted site builder (Squarespace, Wix, a Compass-provided template).
2. A headless CMS (Sanity, Contentful, Payload) with a custom frontend.
3. A static-feeling Next.js app with copy in source.
4. A pure static-site generator (Astro, 11ty, Hugo).

## Decision

Next.js 15 (App Router) + React 19 + Tailwind CSS v4 + TypeScript. Copy
lives in JSX, not in a CMS. No database. No auth. Deployed to Vercel.

## Why this over the alternatives

- **Site builders** lock styling and structure into a templated visual
  language. The positioning in ADR 0001 (relational, anti-volume, not
  luxury, not template-bland) requires a level of craft the builders
  fight.
- **Headless CMS** solves a problem we do not have. Copy is small, edits
  are infrequent, and the maintainer prefers reviewing copy in diffs.
  The CMS would add a second system Christine cannot self-serve anyway.
- **Pure SSG** is viable. Next was chosen for React component reuse
  (notably the shared `Nav`, `ScrollReveal`, and `ContactSheet`
  components), familiarity, and headroom for any future interactive
  surface (e.g., a contact form with validation) without a stack change.

## Consequences

- Copy changes are code changes. Christine cannot edit copy herself.
  Updates flow through the maintainer.
- Deploy is push-to-Vercel from the `master` branch. No container, no
  ops repo, no manual rebuild step.
- React 19 and Tailwind v4 are both recent at build time. Upgrade paths
  for both are expected to be smooth, but bleeding-edge bugs are an
  accepted risk.
- The site is server-rendered with caching handled by Vercel's edge.
  Page changes propagate on each push.

## Notes

- No analytics, no tracking pixels, no third-party scripts at the time
  of this ADR. Adding any is a separate decision.
