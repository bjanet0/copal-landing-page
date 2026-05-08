# Copal 22 — Landing Pages

## Context

This folder contains landing page work for drinkcopal.com. The primary goal is to convert DTC visitors into buyers at $70/bottle. All work here feeds into the Shopify storefront or standalone campaign pages.

See root `../CLAUDE.md` for full brand identity, colors, fonts, tone, and working rules.

---

## Current state

- **v1** — Existing landing page. Currently being updated/improved.
- Traction to reference: 6,000+ bottles sold DTC, 43% repeat purchase rate, 207 five-star reviews
- Award proof points: 97-point Best in Class Gold (Sunset), 95-point Gold (Tequila & Spirits Magazine)

---

## Landing page goals

1. Communicate the "why Copal" story fast — origin, process, zero additives, meaningful sipping
2. Drive purchase (primary CTA: "Shop Now" or "Buy Now" → Shopify)
3. Build trust via awards, reviews, and Dave Rubin's reach/credibility
4. Support A/B testing — awards/credibility angle is a planned test: *"97 Points. Best in Class Gold."*

---

## Tech stack for landing pages

- **Framework:** Plain HTML/CSS/JS unless otherwise specified
- **Animations:** GSAP ScrollTrigger for scroll-based effects
- **Hosting:** Shopify or standalone (Netlify for hosted links)
- **Age verification:** Accelpay (already wired into Shopify)
- **Analytics:** GA4 enhanced ecommerce — preserve any existing tracking events

---

## Design rules (landing page-specific)

- **Mobile-first.** Most traffic is mobile. Design and test at 375px width first.
- **Hero section:** Big visual, short headline, single CTA. No clutter.
- **Awards block:** Include 97pt Sunset + 95pt Tequila & Spirits — these are strong trust signals.
- **Social proof:** Pull from Judge.me reviews. 207 five-star reviews is a headline number.
- **Avoid:** Auto-playing video without mute, pop-ups that block before scroll, multi-CTA confusion
- **Color use:** Navy `#141A2B` backgrounds, Gold `#F0C200` CTAs/accents, Parchment `#F7F0E3` for light sections

---

## What to preserve when editing v1

- Existing GA4 tracking / event tags — do not remove without confirming
- Accelpay age gate integration
- Any Klaviyo signup forms that are live
- Judge.me review widget embed

---

## Planned improvements (v1 update)

- [ ] Tighten hero copy — shorter, punchier, brand-voice aligned
- [ ] Improve mobile layout and CTA prominence
- [ ] Add or strengthen awards/credibility section
- [ ] Review scroll animations (GSAP) — ensure smooth on mobile
- [ ] Confirm brand colors are consistently applied (no off-brand defaults)
