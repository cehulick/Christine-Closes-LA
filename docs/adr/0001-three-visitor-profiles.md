# ADR 0001: Three visitor profiles, not more

## Context

Christine's site exists to convert a warm or curious visitor into a booked
conversation. To make that job tractable, we need a fixed model of who shows
up. Without one, every page tries to serve "everyone in real estate" and
ends up serving no one.

Three audiences came out of conversations with Christine about her actual
inbound:

1. **Referral traffic.** Someone heard Christine's name from a friend,
   school event, or community org. They search her, land on the site, and
   need to confirm she is a real, professional agent and find a way to
   reach her. They already have intent; the site's job is to not lose
   them. This is the largest segment.

2. **Buyers and sellers comparing agents.** Homeowners in the San Gabriel
   Valley considering a move, or buyers relocating into the area, weighing
   two or three agents. They want trust signals, a sense of her approach,
   and an easy way to start a conversation.

3. **Grieving families with an inherited property to sell.** Arriving with
   Christine's name in hand from a referring agent, a delayed mailer, or
   a sphere connection. Mental state is "I have to sell the house because
   Mom passed," not "I need an estate professional." See ADR 0002 for the
   page-level treatment.

## Decision

Design the site against these three profiles in this order of likelihood.
All page-level decisions cite which profile they serve.

The third profile is specifically grieving families with an inherited
asset, not the broader "estate/trust" framing used in earlier drafts.
Estate planners, lawyers, CPAs, and fiduciaries are explicitly not a
target.

## Consequences

- Every page has a primary profile and an explicit job-to-be-done.
- We do not optimize for cold organic search traffic. The conversion
  funnel assumes prior intent.
- Volume-agent signals (listing counts, sales totals, "top producer"
  badges) get omitted in favor of relational signals (process clarity,
  positioning copy, contact paths).

## Notes

- Christine is at Berkshire Hathaway HomeServices California Properties
  (previously at The Agency). The site is her personal brand, not
  a brokerage microsite. The shared Footer carries the agent disclaimer,
  the brokerage name with its broker of record and DRE number, and her own
  DRE number on every page. The brokerage logo sits in the nav; the
  brokerage's color system and marketing templates are not used.
