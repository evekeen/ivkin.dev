# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Three audiences with equal weight (confirmed 2026-12-20):

- **Consulting clients**: teams deciding what to automate, evaluating an AI prototype, or taking a product from first users to paying customers. They are judging whether Alexander can deliver end to end.
- **Co-founders and early teams**: founders weighing him as technical co-founder or fractional CTO. They are judging taste, range, and the founder track record.
- **Readers**: builders who arrive on a post (rate limiting at scale, the Ace Trace acquisition, hackathon write-ups) and may stay for more.

## Product Purpose

Personal site of Alexander Ivkin: a blog plus a consulting/connect page. The home page's first job is to get a visitor reading a post (confirmed); booking a call and email stay one click away. Success means visitors read, come back, and the right people reach out.

## Positioning

A builder who ships end to end and writes about it from the inside: built and sold Ace Trace solo (6K paying subscribers, acquired 2025), co-founded Enabled Health as CTO and closed it honestly, led AI agent development at Winrate, and now leads AI Labs and AI transformation at Fairmarkit, based in Barcelona. The posts are first-hand accounts with real numbers, not commentary.

## Operating Context

- Static Astro 5 site with plain CSS tokens, MDX blog collection in `src/content/blog`, deployed to GitHub Pages from `docs/` via GitHub Actions on push to master.
- Pages: home, blog index, tag pages, post pages, consulting ("Connect"), 404, RSS, sitemap. `public/llms.txt` is the long-form source of truth for career facts.
- External: Calendly (`calendly.com/ivkindev/1-hour`), Giscus comments on posts, Google Analytics tag.

## Capabilities and Constraints

- Blog posts are MDX with title, date, optional description, tags, image. Post bodies use `#` headings, so post content may contain h1s.
- Undecided (owner open to alternatives): whether to keep the light/dark toggle, Giscus comments, the full six-role experience list with every bullet, and how much of the personal side to show.

## Brand Commitments

- Name: Alexander Ivkin. Legal owner shown in footer: Ivkin Labs LLC.
- Contact: Calendly booking, Twitter/X @alexivkin, GitHub evekeen, LinkedIn evekeen. The owner's email address is never shown on the site (owner decision, 2026-12-20).
- Must not feel austere (plain text résumé) or like agency gloss (slick marketing, big claims, stock imagery).

## Evidence on Hand

- Career facts and numbers: `public/llms.txt`, `src/pages/consulting.astro`, `cv/`.
- Portraits: `public/images/alex-portrait.jpg` (home hero), `public/images/alex-about.jpg` (home About, owner-picked), `public/images/ava-pro-300.jpg`, `public/images/avatars/` (professional shoot and casual photos).
- Post imagery: `public/images/` (acquisition illustrations, hackathon photos, Ace Trace GIFs and videos).
- No testimonials, client logos, or press quotes on hand; do not invent them.
- Personal facts (owner-written, origin/master 3f81cbb): lives in Barcelona with wife and son, plays jazz saxophone and ultimate frisbee, rides motorcycles, used to run a film club in Boston.

## Product Principles

1. Writing leads: the home page gets people into a post fast.
2. Proof over claims: real numbers and shipped work, never adjectives.
3. One person, not a firm: the voice is first-person and specific.
4. Every audience finds its door within seconds (read, work together, founder story).
