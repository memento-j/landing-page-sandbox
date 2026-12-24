# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary:** prospective freelance clients (small business owners, or people hiring for one) who arrive from Julian's portfolio, usually on a laptop or phone, deciding whether he can build a site for their business. Their job on this site: see the range and quality quickly, open a demo that resembles their kind of business, then get in touch.
- **Secondary:** peers and recruiters following a link from the portfolio, judging front-end and design craft.

## Product Purpose

A collection of concept landing pages for made-up businesses, built by Julian (full-stack developer, Northern Virginia) to practise and to show potential freelance clients what he can design and build end to end. The index at `/` is the way into the collection; each demo is a standalone site at its own path (`/cafe` today). Success: a visitor opens at least one demo and leaves knowing how to contact Julian.

## Positioning

Every demo is a complete, working site with its own brand, copy, motion and code, built for an invented business, not a template or a screenshot. The range shows by visiting them, one distinct identity per business.

## Operating Context

- Linked from the main portfolio (https://julian-portfolio-page.vercel.app/), which sits on its own Vercel project. This repo deploys as a separate Vercel project on a free `*.vercel.app` address, possibly a custom domain later, so URLs stay relative.
- Contact today goes through the portfolio's links: LinkedIn (https://www.linkedin.com/in/julian-sales-880647202/) and GitHub (https://github.com/memento-j). No email address or contact form on the site.

## Capabilities and Constraints

- Next.js App Router, TypeScript, Tailwind, static export: no server code, API routes or default image optimization.
- One route group per demo, each with its own root layout, fonts, colours and nav; demos never link to each other. Each demo footer carries a small "Concept project by Julian" link to the portfolio.
- Forms are front end only for now.
- Media is generated with Higgsfield and approved by the owner first; credits are limited.

## Brand Commitments

- The index is itself a design showcase, with its own identity; it does not need to match the portfolio (owner's decision, 2026-12-24). It shows each demo running live in a resizable frame (owner's choice, 2026-12-24).
- Each demo keeps its own identity; the index shows them in their own colours and type.
- Owner's design rules live in DESIGN.md (bold, business-specific motion welcome; no parallax; no scrambling text effects).

## Evidence on Hand

- **Demos:** Kestle, a neighbourhood café in an old tram ticket office (`/cafe`), with its media in `public/media/cafe/`.
- **Not available, don't invent:** client work, testimonials, prices or packages, booking or availability claims, numbers of clients, or "coming soon" demos.

## Product Principles

1. The demos are the proof: show them, don't describe them.
2. Every demo is a real, working site; nothing on the index pretends to be more than it is.
3. Each business gets its own world; the index never flattens them into one template.
4. Getting from the index into a demo, and from anywhere back to Julian, takes one click.

## Accessibility & Inclusion

WCAG AA as the floor: contrast, visible keyboard focus, reduced-motion alternatives for every animation, and content that stays visible if JavaScript fails.
