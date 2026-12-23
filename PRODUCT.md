# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Diners and groups nearby — families, groups of friends, and celebration planners in Quezon City and Camarin, Caloocan deciding where to eat. Their job on the site: see the real food, prices, and group packages, pick the nearest Fermel's Cuisine branch, and get in touch or walk in.

## Product Purpose

Marketing website for Fermel's Cuisine, a Filipino restaurant with four branches: Commonwealth, Batasan, Visayas Avenue, and Camarin (Caloocan). It exists to show the real menu with prices, group packages, and branch details, and to send visitors to the right branch by phone, Facebook, or Google Maps. Success at launch: a visitor finds the food, picks a branch, and gets in touch. Launch scope is browse-and-contact only — no online ordering, reservations, or payments.

## Site structure

Five static pages sharing one header/footer (client decision, shipped): `/` teaser home (hero, story/menu/celebrations teasers, closing invitation), `/our-story`, `/menu` (full menu + printed-menu lightbox), `/celebrations` (all group packages), `/find-us` (all four branches). Every "Find a branch" path on any page leads to `/find-us`; a `sitemap.xml` lists all routes.

## Positioning

Filipino comfort food for sharing and gatherings: family-style classics (Crispy Pata, Kare-Kare, Pancit, Silog, Bulalo) plus group feast packages, served across four neighbourhood branches in Quezon City and Camarin, Caloocan.

## Operating Context

- Visitors browse largely from mobile, often arriving from Facebook-sourced photos and menu posters; the site is the public reference for dishes, prices, packages, and branch locations.
- Menu content originates from printed/Facebook menu posters; prices and offerings can vary by branch and change over time.
- Branch contact happens off-site through phone calls, Facebook, and Google Maps directions.
- Business operates in the Philippines (Quezon City / Caloocan); prices are in Philippine pesos (₱).

## Capabilities and Constraints

- Current implementation: a single-page Next.js 16.4.6 (App Router) + React 19 + Tailwind CSS 4 marketing site. Entry: `app/page.tsx` renders `components/fermels-site.tsx`; mobile nav is `components/mobile-navigation.tsx`; all styling lives in `app/globals.css`.
- Current sections: header/nav, hero, story, menu, experience, celebrations, gallery strip, branch visit grid, closing CTA, footer.
- Confirmed launch scope: publish the real menu with prices transcribed from the posters, with a "prices may vary / last updated" note. Branch contact through phone, Facebook, and Google Maps. No online ordering or reservations.
- Branches: Commonwealth, Batasan, Visayas Avenue, Camarin.
- No ordering, reservation, payment, or user-account functionality exists in the codebase or is planned for launch.
- Technical constraints in the repo: `next.config.mjs` sets `images.unoptimized: true` and `typescript.ignoreBuildErrors: true`; three large generated PNGs in `public/` (~2.1–2.5 MB each) currently carry all hero and section imagery.

## Open decisions

- Canonical contact details (phone numbers, Facebook page, exact address, opening hours) for each branch. Only Commonwealth has address evidence, and phone numbers conflict between the main menu poster, the Love Blend poster, and the branch photo overlay.
- A verified, dated price list for menu items and packages — the posters have no date and may be outdated.
- Details (address, hours, phone) for the Batasan, Visayas Avenue, and Camarin branches (client supplied their branch photos on 2026-12-23: `loc/Lb-tE-S-.jpg`, `loc/mZ1rwdFj.jpg`, `loc/BTgtOuyB.jpg`).
- Clean, un-badged originals of the Commonwealth branch photos (current files have a burned-in "Commonwealth Ave. Branch" badge; the client accepted using them as-is unless originals are supplied).
- Dish-to-photo mapping for the 55 dish photos (filenames are raw Facebook exports and do not name the dishes).
- Whether customer reviews/testimonials exist and may be published (none on hand; the current "reviews" section contains no actual reviews).

## Brand Commitments

- Name: Fermel's Cuisine — wordmark "FERMEL'S" with spaced subtitle "CUISINE".
- Canonical identity (confirmed): the green wordmark — `Fermels_Cuisine.jpg` (green #07693A on white) — and the square two-faces badge — `Fermels_cuisine_logo.jpg` (green ring, cream #FBE5CD interior, two illustrated faces). Both are JPG on white with no transparency.
- Approved for public use (confirmed): green wordmark + badge logo; the real Commonwealth branch photos (burned-in branch badge accepted unless clean originals are supplied); the 7 menu pages, 2 Love Blend shakes posters, 4 promo posters, and 55 dish photos as content source, with prices subject to verification.
- Not approved / keep out: the red "Love Blend" styling is not an approved brand variant, and the six SOLVVE-watermarked 16:9 interior concept renders are not approved for public use. Do not present either as Fermel's brand without a new decision.
- Incumbent voice (from current v0-generated site copy; not confirmed as final brand voice): warm, welcoming, gathering-led — "Good food, gathered around."

## Evidence on Hand

- Asset pack at `C:\Users\clare\Downloads\Fermels\Fermels\Asset\Images\` (90 files, 22.1 MB):
  - `logo\` — 2 files: `Fermels_Cuisine.jpg` (2048×1072 wordmark) and `Fermels_cuisine_logo.jpg` (2048×2047 badge).
  - `loc\` — 20 files: 11 real Commonwealth branch photos (square, with burned-in branch badge: storefront, interior, al-fresco, night sign, group photo); 3 client-supplied branch photos added 2026-12-23 (`Lb-tE-S-.jpg` = Batasan 720×960, `mZ1rwdFj.jpg` = Visayas Avenue 1152×2048, `BTgtOuyB.jpg` = Camarin 960×778 landscape; no badge); 6 SOLVVE-watermarked 1920×1080 concept renders (not approved).
  - `Menu\` — `Menu_p1.jpg`–`Menu_p7.jpg` (1448×2048): Our Specialty / Appetizer / Soups; Beef / Pork / Chicken / Squid / Fish / Shrimp / Other Seafood; Vegetables / Silog Meals / Meals with Rice / Platter Rice / Bento Combo Meals; Special Pancit / Pancit Palabok / Bilao Fiesta; Packages 1–2, Packages 3–4, Package 5 + Tantan's Pulutan Package. `FB_IMG_1797218858523.jpg` and `FB_IMG_1797218860358.jpg`: Love Blend Series shakes.
  - `Menu\items\` — 59 files: 55 clean dish photos (no text) plus 4 branded promo posters (Imelda's Platter, Fernando's Platter, Crispy Pata and Dinuguan, Fried Chicken).
- Menu figures transcribed from posters (verify before publishing): Packages 1–5 at ₱1,269 / ₱1,799 / ₱2,999 / ₱3,149 / ₱4,999; Tantan's Pulutan Package ₱1,699; Silog meals ₱120; Bento combos ₱200; shakes ₱130–180; Crispy Pata ₱750; Kare-Kare ₱450; promo platters ₱2,199 / ₱2,899.
- Current site imagery: `public/fermels-dining.png`, `public/fermels-food.png`, `public/fermels-celebration.png` — generic generated atmosphere images, labelled illustrative, not real branch or dish photos. Placeholder favicons/apple icon also present.
- Absences not to fabricate: addresses, hours, and phone numbers for Batasan, Visayas Ave., and Camarin; verified current prices; customer testimonials/reviews; staff names; exact opening hours; delivery/ordering availability.

## Product Principles

1. Real menu first — diners decide with actual dishes, categories, group packages, and prices; never substitute vague menu copy for the real offerings.
2. Build around gatherings — sharing dishes and group feast packages are central to why groups choose Fermel's.
3. Neighbourhood-first — make it effortless to find the nearest of the four branches and reach it.
4. Honest freshness — mark prices and details as subject to change, and never present unverified or fabricated facts (hours, reviews, contacts) as real.
5. Use only approved, real assets — real logo, real branch photos, real dish photos; keep watermarked renders and unapproved variants out.
