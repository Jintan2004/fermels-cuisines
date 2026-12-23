---
name: Fermel's Cuisine
description: Filipino comfort food for sharing — a deep forest-green room with a warm ivory paper menu at its centre.
colors:
  forest: "#19392f"
  forest-deep: "#132b22"
  forest-night: "#0f221b"
  forest-soft: "#45614f"
  brand-green: "#07693a"
  ivory: "#f8f5ec"
  cream: "#f3ead8"
  cream-warm: "#fbe5cd"
  sage: "#dce2d3"
  gold: "#b2955e"
  gold-bright: "#d8bd88"
  gold-ink: "#7d5f28"
  on-dark: "#f8f5ec"
  on-dark-soft: "#cfd4c8"
  on-dark-faint: "#b9c0b4"
typography:
  display:
    fontFamily: "Petrona, Georgia, 'Times New Roman', serif"
    fontSize: "clamp(54px, 7.2vw, 92px)"
    fontWeight: 500
    lineHeight: 0.98
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Petrona, Georgia, 'Times New Roman', serif"
    fontSize: "clamp(38px, 4.6vw, 58px)"
    fontWeight: 500
    lineHeight: 1.04
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Petrona, Georgia, 'Times New Roman', serif"
    fontSize: "clamp(42px, 5vw, 64px)"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "-0.03em"
  item:
    fontFamily: "Petrona, Georgia, 'Times New Roman', serif"
    fontSize: "18px"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.005em"
  body:
    fontFamily: "'Hanken Grotesk', 'Segoe UI', Arial, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: "0em"
  lead:
    fontFamily: "'Hanken Grotesk', 'Segoe UI', Arial, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.7
    letterSpacing: "0em"
  label:
    fontFamily: "'Hanken Grotesk', 'Segoe UI', Arial, sans-serif"
    fontSize: "12px"
    fontWeight: 700
    lineHeight: 1.4
    letterSpacing: "0.16em"
  ui:
    fontFamily: "'Hanken Grotesk', 'Segoe UI', Arial, sans-serif"
    fontSize: "13.5px"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "0.012em"
  price:
    fontFamily: "'Hanken Grotesk', 'Segoe UI', Arial, sans-serif"
    fontSize: "15px"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "0em"
    fontFeature: "tnum"
rounded:
  sm: "2px"
  card: "3px"
  dialog: "4px"
  round: "50%"
spacing:
  gutter-compact: "22px"
  gutter: "44px"
  grid-gap: "16px"
  section-rhythm: "118px"
components:
  button-gold:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.forest-deep}"
    typography: "{typography.ui}"
    rounded: "{rounded.sm}"
    padding: "0 22px"
    height: "50px"
  button-gold-hover:
    backgroundColor: "{colors.gold-bright}"
    textColor: "{colors.forest-deep}"
    rounded: "{rounded.sm}"
    padding: "0 22px"
    height: "50px"
  button-green:
    backgroundColor: "{colors.forest}"
    textColor: "{colors.on-dark}"
    typography: "{typography.ui}"
    rounded: "{rounded.sm}"
    padding: "0 22px"
    height: "50px"
  button-green-hover:
    backgroundColor: "{colors.brand-green}"
    textColor: "{colors.on-dark}"
    rounded: "{rounded.sm}"
    padding: "0 22px"
    height: "50px"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.forest}"
    typography: "{typography.ui}"
    rounded: "{rounded.sm}"
    padding: "0 22px"
    height: "50px"
  header-cta:
    backgroundColor: "{colors.forest}"
    textColor: "{colors.on-dark}"
    typography: "{typography.ui}"
    rounded: "{rounded.sm}"
    padding: "0 18px"
    height: "44px"
  menu-paper-card:
    backgroundColor: "{colors.ivory}"
    textColor: "{colors.forest}"
    rounded: "{rounded.card}"
    padding: "56px 60px 54px"
  package-slip:
    backgroundColor: "{colors.ivory}"
    textColor: "{colors.forest}"
    rounded: "{rounded.card}"
    padding: "24px 24px 20px"
  package-slip-signature:
    backgroundColor: "{colors.forest}"
    textColor: "{colors.on-dark}"
    rounded: "{rounded.card}"
    padding: "24px 24px 20px"
  print-dialog:
    backgroundColor: "{colors.forest}"
    textColor: "{colors.on-dark}"
    rounded: "{rounded.dialog}"
    padding: "22px 24px 18px"
    width: "min(94vw, 700px)"
---

# Design System: Fermel's Cuisine

## Overview

**Creative North Star: "The Filipino Table Set for a Crowd"**

The site is a deep forest-green dining room (#19392f) with a warm ivory paper menu (#f8f5ec) at its centre. It evolves the incumbent forest / ivory / gold editorial world around what is real: the green wordmark and two-faces badge, photographs of the Commonwealth Ave. branch, clean dish photos, and a menu transcribed dish-by-dish from the printed posters. The forest holds the atmosphere; the paper holds the facts.

Colour is carried by full-bleed fields rather than cards inside cards: ivory for everyday reading, deep forest for the hero and menu, darker forest pockets for the al-fresco split, cream for celebration packages, sage for the photo rail, and near-black forest for the closing invitation and footer. Gold appears as hairlines, dotted price leaders, italic headline phrases and the primary button fill — never as a body ink.

Typography pairs Petrona, a sturdy serif with true italics, against Hanken Grotesk for prices, labels and controls. Both are self-hosted variable WOFF2 faces. Square corners, 1px rules, an inset gold frame on the paper menu and real photographs in straight-edged plates complete the world.

**Key Characteristics:**

- Forest grounds (#19392f → #132b22 → #0f221b) alternating with ivory (#f8f5ec), cream (#f3ead8) and sage (#dce2d3) panels.
- Ivory paper as the reading surface: the menu, the package slips and the branch feature are paper laid on a coloured field.
- Gold used in three registers: `gold` for fills and rules, `gold-ink` for accent text on light grounds, `gold-bright` for accent text on dark grounds.
- Petrona serif for voice (headlines, dish names, prices on slips); Hanken Grotesk for navigation, labels, buttons and numeric menu prices.
- Square-first geometry: 2px controls, 3px cards, 4px dialog, hairline borders, dotted leaders.
- Real photography only: brand assets, Commonwealth Ave. branch photos (badge cropped), client-supplied Batasan, Visayas Avenue and Camarin branch photos, unlabelled dish photos, printed menu posters.

## Colors

A forest-and-paper palette: three deep greens, three light grounds, three gold registers and a trio of warm off-white inks for dark surfaces.

### Primary — Forest

- **Forest** (#19392f): the brand ground. Hero base, menu section, signature package slip, dialog panel.
- **Forest Deep** (#132b22): darker pocket for the al-fresco experience split and the closing invitation; also the text colour on gold buttons (5.2:1 on `gold`).
- **Forest Night** (#0f221b): the footer ground, zoomed-poster stage and dialog backdrop base.
- **Forest Soft** (#45614f): secondary copy on ivory, cream and sage (6.26:1, 4.96:1 and 5.16:1) and resting desktop nav links.
- **Brand Green** (#07693a): the wordmark's own green, used for focus rings on light grounds, active tab underlines, hover fills and the "Freebie" chip.
- **Dark-surface inks:** **On-dark** (#f8f5ec) for text on forest, **On-dark-soft** (#cfd4c8) for supporting copy on dark grounds (8.34:1 on forest), **On-dark-faint** (#b9c0b4) for footer meta text (8.9:1 on forest night).

### Neutral — Paper

- **Ivory** (#f8f5ec): the paper. Page background, menu card, package slips, visit section. Forest text on ivory is 11.55:1.
- **Cream** (#f3ead8): the celebrations field and the featured Commonwealth branch card.
- **Cream-warm** (#fbe5cd): the badge interior tone, used as the text colour on the green "Freebie" chip.
- **Sage** (#dce2d3): the "From the dining room" photo-rail ground.

### Accent — Gold

- **Gold** (#b2955e): rules, dotted leaders, button fill, text selection, thin photo-card hairlines. Not a text colour on light grounds (2.62:1 on ivory).
- **Gold-bright** (#d8bd88): accent text on dark grounds — italic headline phrases, icon accents, footer column labels, focus rings on dark (6.93:1 on forest, 8.27:1 on forest deep, 9.13:1 on forest night).
- **Gold-ink** (#7d5f28): accent text on light grounds — italic headline phrases, menu group titles, package names, caption labels, icons (5.44:1 on ivory, 4.96:1 on cream).

### Named Rules

**The Paper-on-Forest Rule.** Dense reading surfaces are ivory paper laid on a forest or cream field: the menu card on forest, the package slips on cream, the featured branch card on ivory. Never invert this — dark text needs paper, and gold hairlines belong on the paper's edge.

**The Gold Is for Edges Rule.** Gold fill and gold rules are decoration and action; gold text is split by ground. On ivory, cream or sage, accent text is `gold-ink` (#7d5f28); on forest, forest-deep or forest-night, accent text is `gold-bright` (#d8bd88). `gold` (#b2955e) never sets running text on a light ground.

**The Verified Contrast Rule.** Every ink/ground pair in the system is measured before it ships: body copy and labels at 4.5:1 or better, large display text and focus rings at 3:1 or better. `forest-soft` on dark or `gold` on light are refused substitutions, not "close enough".

## Typography

**Display / Body Fonts:** **Petrona** (self-hosted WOFF2, variable weight 400–700, normal and italic, latin + latin-ext) and **Hanken Grotesk** (self-hosted WOFF2, variable weight 400–700, normal, latin + latin-ext). Both are declared with `@font-face` in `app/globals.css` and load from `/fonts/`. Petrona carries warmth and occasion without ornament; Hanken Grotesk keeps navigation, labels and prices plain and quick to scan. Georgia and Arial remain only as fallbacks.

### Hierarchy

- **Display** (Petrona 500, `clamp(54px, 7.2vw, 92px)` desktop, `clamp(46px, 13vw, 64px)` mobile, 0.98 line-height, −0.03em tracking): the hero statement only, roman with the second line in italic 400 gold-bright.
- **Headline** (Petrona 500, `clamp(38px, 4.6vw, 58px)` for section openers, up to `clamp(44px, 6vw, 74px)` for the closing band, 1.02–1.04 line-height, −0.025em to −0.03em tracking): section `h2`s, roman with one italic emphasised phrase in `gold-ink` (light grounds) or `gold-bright` (dark grounds).
- **Title** (Petrona 500): the full title scale, all evidenced in the shipped CSS — menu title `clamp(42px, 5vw, 64px)`; section openers `clamp(38px, 4.6vw, 58px)` (intro), `clamp(38px, 4.4vw, 56px)` (celebrations), `clamp(38px, 4.8vw, 60px)` (visit); closing band `clamp(44px, 6vw, 74px)`; branch feature name `clamp(32px, 3.4vw, 44px)`; branch row names 27px; gallery head `clamp(28px, 3vw, 38px)`; table-rail head (italic) `clamp(24px, 2.4vw, 30px)`; menu panel titles `clamp(26px, 2.6vw, 34px)`; dialog title 26px (22px at ≤760px); package prices 34px (31px at ≤380px). Line-heights 1–1.2.
- **Item** (Petrona 600, 18px, 1.3 line-height, −0.005em tracking): dish names on the paper menu, menu variant rows, and feast-card rows; Petrona italic 400 21px `.script-note` for the single script line "Pull up a chair."
- **Lead** (Hanken Grotesk 400, 17px, 1.7 line-height): hero supporting sentence, 46ch measure (15.5px at ≤760px).
- **Body** (Hanken Grotesk 400, 15.5–16px, 1.65–1.8 line-height; 13–14.5px for captions, notes and blurbs): running copy at 44–46ch in editorial columns and up to 68ch in the menu-card intro.
- **Label** (Hanken Grotesk 600–700, 11–12px, uppercase, 0.12–0.16em tracking): menu group titles (12px/700, 0.16em), package names (12px/700, 0.15em), "Freebie" chips (11px/700, 0.12em), footer column heads (11px/600, 0.14em), the "Commonwealth Ave. branch" caption label, footer-bottom meta (11.5px, 11px at ≤760px). At 11px it is the floor for functional uppercase text.
- **UI** (Hanken Grotesk 600, 13–13.5px, line-height 1): buttons and tabs at 13.5px (0.012em / 0.01em tracking), the header CTA at 13px (0.015em), text links at 13px (0.03em). Nav links use 14px / 500.
- **Price** (Hanken Grotesk 600, 15px, `font-variant-numeric: tabular-nums`, nowrap): every ₱ price on the paper menu and package slips, aligned by dotted leaders or baseline flex rows.
- **Mobile display trims** (≤760px): hero h1 `clamp(46px, 13vw, 64px)`; section h1/h2s `clamp(36px, 9.6vw, 46px)` (40–52px closing band); menus and slips stay single-column.

### Named Rules

**The Roman Headline, Italic Heart Rule.** A headline opens in roman Petrona; only the emphasised phrase turns italic. Never set an entire heading italic, and never set a heading in the sans.

**The Two-Voices Rule.** Petrona speaks (headlines, dish names, the single script line); Hanken Grotesk navigates and counts (nav, tabs, buttons, labels, prices, captions). Nothing swaps sides.

**The 6-rem Ceiling Rule.** Display type never exceeds 6rem (96px) and tracking never goes below −0.04em; the hero tops out at 92px and −0.03em. Headlines carry `text-wrap: balance`, paragraphs `text-wrap: pretty`.

## Layout

- **Containers:** content measure 1252px with fluid side gutters `max(44px, calc((100% - 1252px) / 2))`, tightening to 30px at ≤1120px and 22px at ≤760px. The header and hero inner share a 1340px max width with 44px side padding. The menu section's outer forest frame is `92px max(24px, …) 86px` around the paper.
- **Breakpoints:** 1120px (tighter gutters), 960px (desktop nav collapses into the mobile menu; intro and celebration grids compress; branch feature stacks), 760px (single-column sections, 68px header, mobile type scale, single-column menu rows and package grid), 380px (price scale trim).
- **Section rhythm (desktop):** intro `118px / 122px`, menu `92px / 86px`, experience split min-height 560px with 84px vertical copy padding, celebrations `112px / 116px`, gallery `62px / 66px`, visit `110px / 96px`, closing `82px / 92px`, footer `54px / 42px`.
- **Routes:** the site is five static pages sharing one layout (sticky header, footer, `sitemap.xml`): `/` (home: hero, story teaser, menu teaser, celebrations teaser, closing invitation), `/our-story` (story intro, al-fresco split, dining-room rail, closing), `/menu` (paper menu with the page h1 in the card, dish rail, closing), `/celebrations` (packages with the page h1), `/find-us` (branches with the page h1). Each page's opening heading is its `h1`; sub-heading levels follow (panel titles h2, group titles h3 on subpages, shifting back a level inside home teasers). A footer "Back to top" link targets `body#top`; `html { scroll-padding-top: 96px }` (80px at ≤760px) remains for any in-page anchor.
- **Page navigation:** header anchors route between pages — the current page's link holds the persistent gold underline and forest ink via `aria-current="page"` (same state in the mobile popover); the header CTA, hero link, closing link and "Ask about a package" all lead to `/find-us`; the footer's Explore column lists the four pages and its Branches column links each branch's Google Maps entry.
- **Hero:** `height: min(780px, calc(100svh - 84px))`, min-height 640px; below 760px the hero becomes auto-height with bottom-weighted copy and a 200px top padding, and the branch strip switches from a dot-separated line to a 2×2 grid.
- **Intro / story:** two columns `0.86fr / 1.14fr`, gap `clamp(40px, 6vw, 88px)`; photo aspect `1100 / 913`; badge seal 96px overlapping the lower-left edge (moved inside the photo on mobile).
- **Paper menu:** two-column item grid with `clamp(32px, 5vw, 72px)` column gap; variant lists double into two columns and span the full sheet width; a 2-column head with title/intro left and the outline button right; dotted leaders stretch between name and price.
- **Experience:** `1.04fr / 0.96fr` split, full-bleed photo left, forest-deep copy right, vertical hairline accent then the script line.
- **Celebrations:** `0.76fr / 1.4fr` with a sticky intro (`top: 118px`) and a 2×3 grid of package slips at 16px gap; the signature slip takes the sixth cell, so the grid always reads as three even rows.
- **Photo rails:** horizontal CSS grid rails with `scroll-snap-type: x proximity`; "From the table" tiles are `minmax(170px, 210px)` wide with 272px-tall photos; gallery tiles are square `clamp(220px, 23vw, 286px)`. Rails are keyboard-focusable (`tabIndex={0}`) with descriptive `aria-label`s, and `scroll-padding-left` matches the gutter so the first tile aligns with the container.
- **Visit:** centered heading (720px max), featured branch card `1.06fr / 1fr`, then a 3-column row of cream cards for Batasan, Visayas Avenue and Camarin, each carrying a 4:5 portrait photo plate above the name, note and Maps link.
- **Footer:** four columns `1.6fr / 0.7fr / 0.9fr / auto`; collapses to two columns at ≤760px with the brand and "Back to top" spanning.
- **Dialog:** `width: min(94vw, 700px)`, `max-height: 94vh`, centered natively by `<dialog>`; poster fits at `min(60vh, 620px)` tall, zoomed poster is 860px wide inside a scrollable 60vh stage.

## Elevation & Depth

Depth is tonal first: forest, forest-deep and forest-night on dark; ivory, cream and sage on light. Panels sit flat on their fields with hairline borders. Only two elements visibly lift: the ivory paper menu card on its forest ground and the printed-menu dialog over its blurred night backdrop. Blur is used once, on the dialog `::backdrop`; there is no glass decoration, no glow, and no hard offset shadow.

**Shadow Vocabulary**

- **Paper** (`0 1px 2px rgba(9, 26, 20, 0.2), 0 28px 60px -20px rgba(5, 20, 14, 0.6)`): the menu paper card (`--shadow-paper`).
- **Story photo** (`0 1px 2px rgba(9, 26, 20, 0.12), 0 26px 50px -28px rgba(25, 57, 47, 0.55)`): the framed table-setting photo.
- **Package slip** (`0 1px 0 rgba(25, 57, 47, 0.05), 0 18px 34px -28px rgba(25, 57, 47, 0.5)`): ivory slips on the cream field.
- **Popover** (`0 20px 44px -16px rgba(9, 26, 20, 0.4)`): the mobile navigation panel.
- **Dialog** (`0 34px 80px rgba(0, 0, 0, 0.5)`) with **Poster** (`0 14px 32px rgba(0, 0, 0, 0.36)`) inside it.
- **Badge lifts** (`drop-shadow(0 10px 16px rgba(9, 26, 20, 0.3))` on the story seal, `drop-shadow(0 10px 20px rgba(0, 0, 0, 0.35))` on the closing badge).

## Shapes

- **Radius:** square-first. `--radius: 2px` on buttons, header CTA, photos, rails, popover, inputs, focus corners; 3px on the paper card, package slips and branch feature; 4px on the printed-menu dialog; `50%` only on the dialog's circular prev/next controls and the 5px inclusion bullets. No pill buttons and no large rounded cards.
- **Borders:** 1px solid hairlines everywhere. Light-ground lines are `--line` (`rgba(25, 57, 47, 0.16)`) and `--line-strong` (`rgba(25, 57, 47, 0.32)`); on dark grounds `--line-dark` (`rgba(248, 245, 236, 0.2)`). Gold hairlines (`rgba(178, 149, 94, 0.45–0.55)`) frame paper cards and photo envelopes; `rgba(216, 189, 136, 0.36–0.6)` draws rules on dark.
- **Paper frame:** the menu card carries a full inset hairline frame via `::before` — 11px in from the edge desktop, 6px mobile — `rgba(178, 149, 94, 0.5)`. It is a complete frame, not a one-sided stripe.
- **Dotted leaders:** 1.5px dotted `rgba(25, 57, 47, 0.36)`, at least 14px wide, baseline-shifted −4px, used on every priced menu row and variant row.
- **Photos:** straight-edged rectangles clipped by `overflow: hidden` with `object-fit: cover`; no arched masks, no circular crops, no rotation. Square gallery tiles, a 4:3-ish featured branch plate, 4:5 portrait photo plates on the secondary branch cards, 2:3 dish plates.
- **Selection:** `::selection` is gold ground with forest-night text. Scrollbars are tinted from the palette (`scrollbar-color` with forest or gold-bright on transparent).

## Components

**Buttons.** Character: crisp ticket stubs, not pills. `.button` is a 50px-tall inline flex control, padding `0 22px`, 13.5px/600 Hanken Grotesk, 1px transparent border, 2px radius, 10px gap with 16px Lucide icons; the trailing arrow nudges 3px right on hover (0.25s ease-out). Variants: **gold** (`gold` fill, `forest-deep` text; hover `gold-bright`), **green** (`forest` fill, `on-dark` text; hover `brand-green`), **outline** (transparent, `line-strong` border, `forest` text; hover fills `forest` with `on-dark` text). On mobile, long celebration/branch buttons wrap text and centre it. Focus: 2px outline, 4px offset, `brand-green` on light grounds / `gold-bright` on dark.

**Text links.** `.text-link`: 13px/600 with a 1px gold underline 8px below the text, 15px icon, hover switches to `brand-green`; the light variant on forest keeps `on-dark` text with a gold-bright hover and nudges its icon 3px right. Reserved for secondary paths beside a primary button ("Find your Fermel's" → `/find-us`, "Explore the menu" → `/menu`, "Read our story" → `/our-story`, "Plan your visit" → `/find-us`).

**Header.** Sticky ivory bar, 1px bottom hairline, 84px tall (68px mobile). Left: the green wordmark at 42px tall (34px mobile), linking home. Right: three page anchors (Our story, The menu, Celebrations — Find us is reached through the CTA and footer; 14px/500 `forest-soft`, hover `forest` with a 1px gold underline wiping in from the left; the current page's link holds `aria-current="page"` with forest ink and the underline already extended) and a forest "Find a branch" CTA (44px tall, `0 18px` padding, 15px ArrowUpRight, links `/find-us`). At ≤960px the nav and CTA collapse into `MobileNavigation`: a 44px bordered toggle that opens an ivory popover with the three page anchors (current page in `brand-green`) and a forest "Find a branch" CTA, closes on Escape, on link selection, or outside interaction, and keeps `aria-expanded`.

**Home teasers.** The home page compresses each destination into one panel. Story teaser: the intro grid with a single-line paragraph and "Read our story" text link. Menu teaser: a forest section holding a compact paper card — "The menu." title with `gold-ink` italic, one intro sentence, the gold "See the full menu" button beside the head, an "Our specialty" group label over three real rows with dotted leaders (Crispy Pata ₱750 · Good for 3–4 persons, Kare-Kare ₱450, Bulalo ₱520), and a 12.5px `forest-soft` note carrying the peso/may-vary disclaimer. Celebrations teaser: the cream section with sticky intro and a green "See the packages" button beside an ivory **feast card** — a 1px gold-hairline, 3px-radius slip listing all six packages as dotted-leader rows (Petrona 18px name, 12.5px `forest-soft` serves note, 15px tabular price; the Tantan's Pulutan row's name in `gold-ink`).

**Paper Menu Card (signature).** A forest section holding one ivory sheet with an inset gold frame and `--shadow-paper`. Head: "The menu" in Petrona 42–64px with `gold-ink` italic, an intro capped at 68ch carrying the price disclaimer ("Prices are in Philippine pesos and may vary by branch"), and the outline "View printed menu" button. Tabs: a horizontally scrollable `role="tablist"` (underline on the hairline; selected tab `forest` text with a 2px `brand-green` underline; roving tabindex; Arrow/Home/End keys; auto-scrolls the active tab into view). Panels: title 26–34px with a 14px `forest-soft` blurb, then groups separated by a 12px/700 gold-ink uppercase label over a `line-strong` rule. Rows: Petrona dish name left, dotted leader, Hanken 600 tabular price right; optional 12.5px `forest-soft` note ("Good for 3–4 persons"); hairline under each row; two columns on desktop, one on mobile. Items with variants span both columns and list their sizes in one or two variant columns under a dashed divider. A `<noscript>` block hides the tabs and shows every panel stacked. Tabs, panel (focusable, 6px-offset ring) and print button all take a `brand-green` focus ring.

**Printed Menu Lightbox.** A native modal `<dialog>` inside the menu section. Panel: forest ground, 1px rgba(216,189,136,0.36) border, 4px radius, padding 22/24/18. Header: Petrona title 26px, caption "Specialties, appetizers & soups · 1 / 9", a 42px zoom toggle (`aria-pressed`, ZoomIn/ZoomOut) and a 42px close tool. Stage: poster fitted to `min(60vh, 620px)` tall, 44px circular prev/next buttons on either side (overlaid on the poster edges at ≤760px). Zoom: the toggle or a click on the poster swaps the stage to a scrollable `min(60vh, 620px)` well showing the poster 860px wide for fine print; changing page resets zoom. Footer: nine 46×64 thumbnails with `aria-current` marked in `gold-bright`. Keys: ArrowLeft/ArrowRight flip pages, Escape closes natively, backdrop click closes, body scroll locks while open, focus returns to "View printed menu" on close. All dialog controls take a `gold-bright` focus ring.

**Photo rails.** "From the table" on forest: an italic `gold-bright` heading, an `on-dark-soft` caption ("Dish photos are illustrative."), and six 2:3 dish plates at 210×272px. "From the dining room" on sage: heading + caption, twelve square tiles alternating real branch photos and dish photos; photos scale to 1.045 on hover (0.6s ease-out). Both rails are horizontal scroll-snap grids, focusable with `gold-bright` (table) or `brand-green` (gallery) rings, and never name a dish in a caption or alt mapping.

**Package Slips (signature).** On cream (`/celebrations` and the home teaser), a sticky intro (headline with `gold-ink` italic, body copy, a hairline-topped disclaimer, and a green button) sits beside package content. On `/celebrations` that content is a 2×3 grid of ivory slips: 1px gold hairline, 3px radius, padding 24/20, package name in 12px/700 gold-ink uppercase with the price right-aligned in 34px Petrona, "Serves N pax" in 13px/600, a hairline-topped inclusion list with 5px gold dots and 14px `forest-soft` copy, and a bottom-pinned "Freebie" line whose chip is 11px/700 cream-warm on `brand-green`. The sixth cell is the **signature slip**: forest ground, `on-dark` text, `gold-bright` name, `on-dark-soft` inclusions with gold-bright dots, and a gold chip with forest-deep text. Slips stretch to equal height per row so freebie lines align; on the home teaser the same packages collapse into a single feast card of dotted-leader rows.

**Branch Feature & Row.** Featured Commonwealth card on ivory: cream ground, gold hairline, 3px radius, photo left (1.06fr, min 360px tall) and copy right (`clamp(28px, 4.2vw, 54px)` padding) with a 32–44px Petrona name, MapPin + 14.5px/600 address, a 14.5px `forest-soft` note pointing to Google Maps for current hours, and a green directions button (`target="_blank"`). Below it, Batasan, Visayas Avenue and Camarin sit in a 3-column row of matching cream cards (gold hairline, 3px radius, 20px padding, 22px gap): all three open with a 4:5 photo plate (client-supplied branch photos, gold hairline, 2px radius, `object-fit: cover`; Camarin's landscape 960×778 frame is cover-cropped into the same plate) above a 27px Petrona name, 13.5px honest note ("Directions and current hours are on Google Maps.") and a matching forest-green directions button ("Get directions to Batasan", "Get directions to Visayas Avenue", "Get directions to Camarin"; `target="_blank"`, same 50px height, 16px arrow and hover nudge as the featured button, pinned to the card foot with `margin-top: auto` and free to wrap its label on narrow cards). A branch without a photo falls back to a text-only card (`.branch-item-text`) with the copy vertically centred. A centered 12.5px note closes the section: hours and contact numbers are confirmed by each branch; menus and prices may vary.

**Closing Band & Footer.** The closing invitation sits on forest-deep (every page except `/find-us`, which is itself the destination): 76px badge, centered Petrona headline at `clamp(44px, 6vw, 74px)` with a `gold-bright` italic, `on-dark-soft` copy, and the light "Plan your visit" text link — the closing reviews slot is a plain invitation, never fabricated testimonials. The footer is forest-night with a top hairline, the ivory wordmark at 46px, the tagline, Explore (the four pages) and Branches (each branch's Google Maps link) columns (11px gold-bright uppercase column labels, 13.5px `on-dark-soft` links, hover gold-bright), a "Back to top" link to `#top` with a gold underline, and an 11.5px `on-dark-faint` bottom line.

**Motion.** One authored idea: quiet, warm responsiveness. Colour transitions run 0.2s ease; the underline wipe and arrow/icon nudges use `cubic-bezier(0.16, 1, 0.3, 1)` at 0.25–0.3s; photo zooms use the same curve at 0.6s; anchor scrolling is native smooth scroll. `prefers-reduced-motion: reduce` disables smooth scrolling and collapses all transition/animation durations to 0.01ms, removing hover image scale.

## Do's and Don'ts

### Do:

- **Do** keep the paper-on-forest hierarchy: ivory reading surfaces on forest, cream or ivory fields, with forest ink at #19392f and `forest-soft` #45614f for secondary copy.
- **Do** use Petrona for headings, dish names and prices on slips, and Hanken Grotesk for navigation, buttons, labels, captions and menu prices.
- **Do** keep corners at 2px (controls), 3px (cards) or 4px (dialog), and divide with 1px hairlines or 1.5px dotted leaders.
- **Do** set every menu price in tabular numerals with a dotted leader, and carry the "may vary by branch" note beside the menu intro and in the visit section.
- **Do** use `brand-green` #07693a focus rings on ivory/cream/sage and `gold-bright` #d8bd88 focus rings on forest/near-black grounds, 2px at 4px offset.
- **Do** mark dish photos as illustrative, never label a dish photo with a dish name, and keep the printed posters inside the lightbox only.
- **Do** self-host fonts from `/fonts/` and optimised images from `/images/`, and keep provenance embedded (`scripts/embed-provenance.py`).
- **Do** keep a branch path within one tap: header CTA, hero link, every package button and the closing link lead to `/find-us`.

### Don't:

- **Don't** invent phone numbers, opening hours, Facebook URLs, addresses or contacts for branches that lack them, dish descriptions, dish-to-photo mappings, or customer reviews. Unverified facts stay as honest pointers to Google Maps or "ask your branch".
- **Don't** set running text in `gold` #b2955e on ivory, cream or sage (2.62:1) — use `gold-ink` #7d5f28 or `forest-soft` #45614f.
- **Don't** use the red Love Blend shakes styling as a theme, the SOLVVE concept renders, the four branded promo posters, or the old generated PNGs and placeholder icons.
- **Don't** add kicker/eyebrow labels above headings, section numbers, icon+heading+text card grids, gradient text, glass decoration, one-sided accent bars, pill buttons or radii above 4px.
- **Don't** italicise an entire heading — only the emphasised phrase turns italic, in `gold-ink` on light grounds or `gold-bright` on dark.
- **Don't** exceed 6rem (96px) display type, drop tracking below −0.04em, or set functional uppercase text under 11px.
- **Don't** caption the glassy/generated past: every photograph on the page is either a real Fermel's Cuisine branch photo (Commonwealth Ave., Batasan, Visayas Avenue or Camarin), a real dish photo marked illustrative, or an approved brand asset.
