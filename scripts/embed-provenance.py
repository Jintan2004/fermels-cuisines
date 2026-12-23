"""Embed provenance into every shipping raster under public/.

Uses the Impeccable CLI (`impeccable embed-prompt`) so each image (PNG/JPEG)
carries its origin inside the file, and WebP images get the CLI's documented
`.json` sidecar fallback because WebP embedding is not supported.

Run after scripts/prepare-assets.py:
    python scripts/embed-provenance.py

The CLI is resolved from IMPECCABLE_CLI, then PATH, then the known install
locations used during the build.
"""

from __future__ import annotations

import glob
import os
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PUB = ROOT / "public"

ASSETS: dict[str, str] = {
    # ---- brand -----------------------------------------------------------
    "images/brand/wordmark.png": (
        "Origin: Fermel's Cuisine canonical green wordmark. Extracted from asset pack "
        "logo/Fermels_Cuisine.jpg (green #07693A on white), converted to an alpha mask and "
        "re-inked in logo green #07693A on transparency at 1168x466. "
        "Built by scripts/prepare-assets.py build_wordmark()."
    ),
    "images/brand/wordmark-ivory.png": (
        "Origin: Fermel's Cuisine canonical green wordmark. Extracted from asset pack "
        "logo/Fermels_Cuisine.jpg (green #07693A on white), converted to an alpha mask and "
        "re-inked in brand ivory #f8f5ec for dark grounds at 1168x466. "
        "Built by scripts/prepare-assets.py build_wordmark()."
    ),
    "images/brand/badge.png": (
        "Origin: Fermel's Cuisine canonical two-faces badge. Extracted from asset pack "
        "logo/Fermels_cuisine_logo.jpg, white background keyed to alpha with un-premultiplied "
        "edges, centred square, resized to 512x512 RGBA. "
        "Built by scripts/prepare-assets.py build_badge()."
    ),
    # ---- Commonwealth branch photos (real, burned-in badge cropped) -----
    "images/branch/commonwealth-storefront.webp": (
        "Origin: real Fermel's Cuisine Commonwealth Ave. branch storefront photo, asset pack "
        "loc/FB_IMG_1797218657329.jpg (L07). Burned-in branch badge cropped from the top 17%, "
        "resized to 1100x913, WebP q80 by scripts/prepare-assets.py build_branch()."
    ),
    "images/branch/gallery-dining.webp": (
        "Origin: real Fermel's Cuisine Commonwealth Ave. branch interior photo, asset pack "
        "loc/FB_IMG_1797218666910.jpg (L08). Top 17% badge cropped, resized to 760x631, "
        "WebP q80 by scripts/prepare-assets.py build_branch()."
    ),
    "images/branch/table-set.webp": (
        "Origin: real Fermel's Cuisine Commonwealth Ave. branch table-setting photo, asset pack "
        "loc/FB_IMG_1797218669387.jpg (L09). Top 17% badge cropped, resized to 1100x913, "
        "WebP q80 by scripts/prepare-assets.py build_branch()."
    ),
    "images/branch/gallery-night-sign.webp": (
        "Origin: real Fermel's Cuisine Commonwealth Ave. branch night sign photo, asset pack "
        "loc/FB_IMG_1797218671092.jpg (L10). Top 17% badge cropped, resized to 760x631, "
        "WebP q80 by scripts/prepare-assets.py build_branch()."
    ),
    "images/branch/alfresco.webp": (
        "Origin: real Fermel's Cuisine Commonwealth Ave. branch al-fresco dining photo, asset "
        "pack loc/FB_IMG_1797218673594.jpg (L11). Top 17% badge cropped, resized to 1200x996, "
        "WebP q80 by scripts/prepare-assets.py build_branch()."
    ),
    "images/branch/gallery-hall.webp": (
        "Origin: real Fermel's Cuisine Commonwealth Ave. branch dining hall photo, asset pack "
        "loc/FB_IMG_1797218675242.jpg (L12). Top 17% badge cropped, resized to 760x631, "
        "WebP q80 by scripts/prepare-assets.py build_branch()."
    ),
    "images/branch/dining-room.webp": (
        "Origin: real Fermel's Cuisine Commonwealth Ave. branch dining room photo (hero), asset "
        "pack loc/FB_IMG_1797218676937.jpg (L13). Top 17% badge cropped, resized to 1350x1120, "
        "WebP q80 by scripts/prepare-assets.py build_branch()."
    ),
    "images/branch/gallery-private-room.webp": (
        "Origin: real Fermel's Cuisine Commonwealth Ave. branch private dining room photo, asset "
        "pack loc/FB_IMG_1797218848669.jpg (L15). Top 17% badge cropped, resized to 760x631, "
        "WebP q80 by scripts/prepare-assets.py build_branch()."
    ),
    "images/branch/gallery-long-table.webp": (
        "Origin: real Fermel's Cuisine Commonwealth Ave. branch long-table photo, asset pack "
        "loc/FB_IMG_1797218871997.jpg (L16). Top 17% badge cropped, resized to 760x631, "
        "WebP q80 by scripts/prepare-assets.py build_branch()."
    ),
    "images/branch/gallery-tables.webp": (
        "Origin: real Fermel's Cuisine Commonwealth Ave. branch tables-set photo, asset pack "
        "loc/FB_IMG_1797218874280.jpg (L17). Top 17% badge cropped, resized to 760x631, "
        "WebP q80 by scripts/prepare-assets.py build_branch()."
    ),
    "images/branch/batasan-branch.webp": (
        "Origin: real Fermel's Cuisine Batasan branch photo, asset pack loc/Lb-tE-S-.jpg, "
        "supplied by the client on 2026-12-23. Kept at native 720x960, WebP q80 by "
        "scripts/prepare-assets.py build_branch_other()."
    ),
    "images/branch/visayas-avenue-branch.webp": (
        "Origin: real Fermel's Cuisine Visayas Avenue branch photo, asset pack loc/mZ1rwdFj.jpg, "
        "supplied by the client on 2026-12-23. Resized to 800x1422, WebP q80 by "
        "scripts/prepare-assets.py build_branch_other()."
    ),
    "images/branch/camarin-branch.webp": (
        "Origin: real Fermel's Cuisine Camarin branch photo, asset pack loc/BTgtOuyB.jpg, "
        "supplied by the client on 2026-12-23. Kept at native 960x778 (landscape), WebP q80 by "
        "scripts/prepare-assets.py build_branch_other()."
    ),
    # ---- unlabelled dish photos (illustrative) ---------------------------
    "images/table/from-table-1.webp": (
        "Origin: real Fermel's Cuisine dish photo, asset pack Menu/items/FB_IMG_1797218714349.jpg "
        "(13th of 55 clean dish photos). Fit to 800x1200, WebP q80 by scripts/prepare-assets.py "
        "build_table(). Shown unlabelled as illustrative; no dish-to-photo mapping is claimed."
    ),
    "images/table/from-table-2.webp": (
        "Origin: real Fermel's Cuisine dish photo, asset pack Menu/items/FB_IMG_1797218722107.jpg "
        "(17th of 55 clean dish photos). Fit to 800x1200, WebP q80 by scripts/prepare-assets.py "
        "build_table(). Shown unlabelled as illustrative; no dish-to-photo mapping is claimed."
    ),
    "images/table/from-table-3.webp": (
        "Origin: real Fermel's Cuisine dish photo, asset pack Menu/items/FB_IMG_1797218730671.jpg "
        "(22nd of 55 clean dish photos). Fit to 800x1200, WebP q80 by scripts/prepare-assets.py "
        "build_table(). Shown unlabelled as illustrative; no dish-to-photo mapping is claimed."
    ),
    "images/table/from-table-4.webp": (
        "Origin: real Fermel's Cuisine dish photo, asset pack Menu/items/FB_IMG_1797218734988.jpg "
        "(24th of 55 clean dish photos). Fit to 800x1200, WebP q80 by scripts/prepare-assets.py "
        "build_table(). Shown unlabelled as illustrative; no dish-to-photo mapping is claimed."
    ),
    "images/table/from-table-5.webp": (
        "Origin: real Fermel's Cuisine dish photo, asset pack Menu/items/FB_IMG_1797218760508.jpg "
        "(37th of 55 clean dish photos). Fit to 800x1200, WebP q80 by scripts/prepare-assets.py "
        "build_table(). Shown unlabelled as illustrative; no dish-to-photo mapping is claimed."
    ),
    "images/table/from-table-6.webp": (
        "Origin: real Fermel's Cuisine dish photo, asset pack Menu/items/FB_IMG_1797218793971.jpg "
        "(46th of 55 clean dish photos). Fit to 800x1200, WebP q80 by scripts/prepare-assets.py "
        "build_table(). Shown unlabelled as illustrative; no dish-to-photo mapping is claimed."
    ),
    # ---- printed menu posters (real, transcribed in lib/menu-data.ts) ---
    "images/menu/menu-1.webp": (
        "Origin: Fermel's Cuisine printed menu poster, asset pack Menu/Menu_p1.jpg "
        "(Our Specialty / Appetizer / Soups). Resized to 1100x1556, WebP q82 by "
        "scripts/prepare-assets.py build_menu(). Transcribed into lib/menu-data.ts; shown only "
        "in the printed-menu lightbox."
    ),
    "images/menu/menu-2.webp": (
        "Origin: Fermel's Cuisine printed menu poster, asset pack Menu/Menu_p2.jpg "
        "(Beef / Pork / Chicken / Squid / Fish / Shrimp / Other Seafood). Resized to 1100x1556, "
        "WebP q82 by scripts/prepare-assets.py build_menu(). Transcribed into lib/menu-data.ts; "
        "shown only in the printed-menu lightbox."
    ),
    "images/menu/menu-3.webp": (
        "Origin: Fermel's Cuisine printed menu poster, asset pack Menu/Menu_p3.jpg "
        "(Vegetables / Silog Meals / Meals with Rice / Platter Rice / Bento Combo Meals). "
        "Resized to 1100x1556, WebP q82 by scripts/prepare-assets.py build_menu(). Transcribed "
        "into lib/menu-data.ts; shown only in the printed-menu lightbox."
    ),
    "images/menu/menu-4.webp": (
        "Origin: Fermel's Cuisine printed menu poster, asset pack Menu/Menu_p4.jpg "
        "(Special Pancit / Pancit Palabok / Bilao Fiesta). Resized to 1100x1556, WebP q82 by "
        "scripts/prepare-assets.py build_menu(). Transcribed into lib/menu-data.ts; shown only "
        "in the printed-menu lightbox."
    ),
    "images/menu/menu-5.webp": (
        "Origin: Fermel's Cuisine printed menu poster, asset pack Menu/Menu_p5.jpg "
        "(Packages 1 & 2). Resized to 1100x1553, WebP q82 by scripts/prepare-assets.py "
        "build_menu(). Transcribed into lib/menu-data.ts; shown only in the printed-menu "
        "lightbox."
    ),
    "images/menu/menu-6.webp": (
        "Origin: Fermel's Cuisine printed menu poster, asset pack Menu/Menu_p6.jpg "
        "(Packages 3 & 4). Resized to 1100x1558, WebP q82 by scripts/prepare-assets.py "
        "build_menu(). Transcribed into lib/menu-data.ts; shown only in the printed-menu "
        "lightbox."
    ),
    "images/menu/menu-7.webp": (
        "Origin: Fermel's Cuisine printed menu poster, asset pack Menu/Menu_p7.jpg "
        "(Package 5 & Tantan's Pulutan Package). Resized to 1100x1554, WebP q82 by "
        "scripts/prepare-assets.py build_menu(). Transcribed into lib/menu-data.ts; shown only "
        "in the printed-menu lightbox."
    ),
    "images/menu/menu-shakes-list.webp": (
        "Origin: Fermel's Cuisine Love Blend Series shakes poster, asset pack "
        "Menu/FB_IMG_1797218858523.jpg. Resized to 1100x1556, WebP q82 by "
        "scripts/prepare-assets.py build_menu(). Shown only in the printed-menu lightbox; the "
        "red poster styling is not used as a theme."
    ),
    "images/menu/menu-shakes-grid.webp": (
        "Origin: Fermel's Cuisine Love Blend Series shakes drink-board poster, asset pack "
        "Menu/FB_IMG_1797218860358.jpg. Resized to 1100x1556, WebP q82 by "
        "scripts/prepare-assets.py build_menu(). Shown only in the printed-menu lightbox; the "
        "red poster styling is not used as a theme."
    ),
    # ---- social card -----------------------------------------------------
    "images/og.jpg": (
        "Origin: Open Graph card 1200x630 composed in the build session from real Fermel's "
        "Cuisine assets (images/brand/badge.png, images/brand/wordmark-ivory.png, "
        "images/branch/table-set.webp) on forest #19392f with Petrona and Hanken Grotesk. "
        "Rendered at 1200x630 through a temporary Next.js preview route, captured with "
        "Playwright, the dev-tools indicator patched out with PIL, encoded JPEG q88; the "
        "preview route was removed after capture. Headline: 'Good food, gathered around.'"
    ),
    # ---- favicons --------------------------------------------------------
    "icon-32x32.png": (
        "Origin: favicon derived from the Fermel's Cuisine canonical two-faces badge "
        "(asset pack logo/Fermels_cuisine_logo.jpg, background keyed to alpha, 32x32 PNG). "
        "Built by scripts/prepare-assets.py build_badge()."
    ),
    "apple-icon.png": (
        "Origin: Apple touch icon derived from the Fermel's Cuisine canonical two-faces badge "
        "(asset pack logo/Fermels_cuisine_logo.jpg, badge centred on opaque ivory #f8f5ec at "
        "180x180). Built by scripts/prepare-assets.py build_badge()."
    ),
}


def resolve_cli() -> list[str]:
    env = os.environ.get("IMPECCABLE_CLI")
    if env:
        return [env]
    found = shutil.which("impeccable")
    if found:
        return [found]
    # Engine binary cached by the Impeccable CLI on Windows.
    exes = sorted(glob.glob(os.path.expanduser("~/.impeccable/bin/*/impeccable.exe")))
    if exes:
        return [exes[-1]]
    candidates = [
        os.path.expanduser("~/.config/opencode/skills/impeccable/scripts/impeccable.cmd"),
        os.path.expanduser("~/.opencode/skills/impeccable/scripts/impeccable.cmd"),
    ]
    for candidate in candidates:
        if Path(candidate).exists():
            return [candidate]
    raise SystemExit("Could not find the Impeccable CLI; set IMPECCABLE_CLI to its path.")


def main() -> int:
    cli = resolve_cli()
    failures = 0
    for rel, prompt in ASSETS.items():
        path = PUB / rel
        if not path.exists():
            print(f"SKIP (missing): {rel}")
            failures += 1
            continue
        result = subprocess.run(
            [*cli, "embed-prompt", str(path), "--prompt", prompt],
            capture_output=True,
            text=True,
        )
        line = (result.stdout or result.stderr).strip().splitlines()
        status = next((ln for ln in line if ln.startswith(("EMBEDDED", "MISSING", "error"))), "")
        print(("ok  " if result.returncode == 0 else "FAIL") + f" {rel}: {status or (line[0] if line else '')}")
        if result.returncode != 0:
            failures += 1
    return 1 if failures else 0


if __name__ == "__main__":
    sys.exit(main())
