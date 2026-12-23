---
version: 2
slug: "app-page-tsx"
primary_target: "app/page.tsx"
related_targets: ["app/our-story/page.tsx","app/menu/page.tsx","app/celebrations/page.tsx","app/find-us/page.tsx","components/sections","components/site-header.tsx","components/site-footer.tsx","app/globals.css","app/layout.tsx"]
---

# Fermel's Cuisine — five-page site

Mode: **Persuade** · Target: `app/` routes (sections in `components/sections/`; shared chrome in `components/site-header.tsx` / `components/site-footer.tsx` / `components/closing-cta.tsx`; styling in `app/globals.css`; metadata per page)

## Scope

v1 (shipped, reviewed): single-scroll rebuild of `/`. v2 (client decision, same session): full split into five pages — `/` (teaser home), `/our-story`, `/menu`, `/celebrations`, `/find-us` — with shared header/footer, per-page metadata, and `sitemap.xml`. Still no backend, ordering, booking, forms, or accounts. Production-ready, mobile-first. The committed visual world is unchanged; only architecture and composition moved.

## Audience & job

Diners and groups around Quezon City / Camarin arriving mostly on mobile from Facebook. They want the real food and prices, group packages that fit their table, the nearest branch, and a fast path to directions or a call. Success = see the food, pick a branch, get in touch. Separate pages exist so each section can be shared/linked directly (menu link, branches link).

## Proof

Real green wordmark + two-faces badge, real Commonwealth Ave. branch photography, transcribed menu with ₱ prices across 9 top-level categories, Packages 1–5 + Tantan's Pulutan, Love Blend shakes as text, 9 printed-menu posters in a lightbox, unlabelled "from the table" dish photos.

## Constraints

- WCAG 2.2 AA: ARIA tabs with keyboard support, focus-visible, contrast, reduced motion; menu content stays readable without JavaScript; one h1 per page; heading levels follow the page heading tag.
- No fabricated phone numbers, hours, addresses, reviews, dish descriptions, or dish↔photo mappings.
- Commonwealth: real photo + address + Google Maps. Batasan, Visayas Ave., Camarin: real client-supplied photo + Google Maps. Prices carry a "may vary by branch" note with no invented date.
- Keep out: red Love Blend styling, SOLVVE renders, the old generated PNGs and placeholder icons.
- Self-hosted Petrona (display) + Hanken Grotesk (body); pre-optimised WebP assets so `images.unoptimized` is harmless.

## Open decisions

Canonical phone numbers and Facebook URL, opening hours, addresses for the three branches, verified price date, confirmed dish↔photo mapping, real reviews. The build invents none of these.

## Direction contract

- **THESIS:** Fermel's site is a Filipino table set for a crowd — a deep forest-green room with a warm ivory paper menu at its centre, where every dish and price can be read and every path leads to a branch. It refuses the stock-photo hero and "ask us for prices" restaurant template.
- **OWN-WORLD:** Forest green (#19392f) grounds and dark fields, ivory (#f8f5ec) paper panels, gold (#b2955e) hairlines and italic accents, logo green (#07693a) for the wordmark and badge, warm cream (#fbe5cd) paper slips; sturdy Petrona serif with italic warmth against Hanken Grotesk sans; square corners, hairline borders, dotted price leaders, a tabbed paper menu, package slips, and real photo plates.
- **STORY:** This is a real Filipino kitchen made for sharing: I can read every dish and its price, see which group package fits my table, find the nearest branch, and tap through to directions.
- **FIRST VIEWPORT (home):** A sticky ivory header carries the green wordmark on the left, three page links with the current page underlined, and a forest-green "Find a branch" button on the right. Beneath it, a full-bleed photograph of the real Commonwealth dining room sits under a forest gradient: left-aligned Petrona headline "Good food, gathered around." with italic gold emphasis, one sentence of supporting copy, a gold primary button "Read the menu" beside the light text link "Find your Fermel's", and a bottom strip naming all four branches. Each subpage opens with its own committed first viewport: the paper menu card, the cream package grid, the branch feature, or the story photo.
- **FORM:** seed: none (pinned) — "Evolve the incumbent look … Keep the forest-green / ivory / gold editorial warmth and serif display character, and rebuild the layouts around real photography, the real logo, and the real menu."
- **FINISH:** "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"
