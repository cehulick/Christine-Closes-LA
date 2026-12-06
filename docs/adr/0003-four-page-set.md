# ADR 0003: The four-page set

## Context

The site needs enough surface to establish credibility for the three
visitor profiles (ADR 0001) and no more. Marketing sites accumulate
pages by default: blog, listings, testimonials, resources, neighborhood
guides. Each one is a maintenance liability and a place for visitors to
leak out of the conversion path.

## Decision

The site ships with four pages:

| Page                  | Primary profile        | Job                                                        |
| --------------------- | ---------------------- | ---------------------------------------------------------- |
| `/` (home)            | Referral traffic       | Confirm Christine is real and professional; route forward. |
| `/working-with-me`    | Comparing agents       | Convey approach and process; build confidence.             |
| `/relocating`         | Comparing agents       | Concrete area knowledge; SGV-specific signal.              |
| `/trust-and-probate`  | Grieving families      | Referral validation; sphere expertise. See ADR 0002.       |

About and bio content lives on the homepage rather than a separate page.
Contact lives in a shared `ContactSheet` component pulled into every
page rather than a standalone `/contact` route.

## What is deliberately not here

- **No blog.** Christine will not maintain it. An empty or stale blog
  reads worse than no blog.
- **No listings index or IDX/MLS feed.** Her brokerage handles active
  listings on its own site; duplicating them invites rot and adds
  nothing.
- **No standalone testimonials page.** Testimonials are surfaced
  contextually on the pages they reinforce (notably `/trust-and-probate`).
- **No resources / guides / neighborhood directory.** Same maintenance
  argument as the blog.
- **No user accounts, saved searches, or CRM integration.** Overkill for
  the scale and audience.

## Consequences

- Navigation is small enough to fit in a single bar with no overflow
  treatment.
- Adding a page is a real decision, not a default. The bar for a fifth
  page is: which visitor profile does it serve, and what does it do that
  the existing four cannot.
- Christine's featured past sales (real completed transactions, not
  active listings) surface on the home page rather than in a dedicated
  section. The home-page tiles are edited in place when she rotates them.
