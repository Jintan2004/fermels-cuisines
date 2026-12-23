"""Prepare approved Fermel's Cuisine assets for the web build.

Source: C:\\Users\\clare\\Downloads\\Fermels\\Fermels\\Asset\\Images (87 files).
Only approved assets are processed here:
  - green wordmark + two-faces badge (brand)
  - real Commonwealth Ave. branch photos (loc indices 07-17)
  - real Batasan, Visayas Avenue and Camarin branch photos (loc/Lb-tE-S-.jpg,
    loc/mZ1rwdFj.jpg, loc/BTgtOuyB.jpg; supplied by the client 2026-12-23)
  - the 9 menu posters (Menu_p1-p7 + 2 Love Blend shakes posters)
  - 6 clean dish photos used as unlabelled "from the table" atmosphere shots
Not processed (not approved / not needed): SOLVVE concept renders (loc 01-06),
the 4 branded promo posters.

Run from the project root:  python scripts/prepare-assets.py
"""

from pathlib import Path
from PIL import Image, ImageChops, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
SRC = Path(r"C:\Users\clare\Downloads\Fermels\Fermels\Asset\Images")
OUT = ROOT / "public" / "images"

GREEN = (7, 105, 58)
IVORY = (248, 245, 236)


def ensure(path: Path) -> Path:
    path.mkdir(parents=True, exist_ok=True)
    return path


def clamp(v: float) -> float:
    return 0.0 if v < 0 else 1.0 if v > 1 else v


# ---------------------------------------------------------------- brand ----
def build_wordmark() -> None:
    im = Image.open(SRC / "logo" / "Fermels_Cuisine.jpg").convert("RGB")
    diff = ImageChops.difference(im, Image.new("RGB", im.size, (255, 255, 255)))
    bbox = diff.convert("L").point(lambda p: 255 if p > 24 else 0).getbbox()
    pad = 16
    box = (max(0, bbox[0] - pad), max(0, bbox[1] - pad), min(im.width, bbox[2] + pad), min(im.height, bbox[3] + pad))
    im = im.crop(box)
    w, h = im.size
    alpha = Image.new("L", (w, h))
    src = im.load()
    ap = alpha.load()
    for y in range(h):
        for x in range(w):
            r = src[x, y][0]
            ap[x, y] = int(round(clamp((255 - r) / (255 - GREEN[0])) * 255))
    # trim transparent border again
    tb = alpha.getbbox()
    alpha = alpha.crop(tb)
    w, h = alpha.size
    for name, color in (("wordmark.png", GREEN), ("wordmark-ivory.png", IVORY)):
        out = Image.new("RGBA", (w, h), color + (0,))
        out.putalpha(alpha)
        scale = 2  # keep crisp at display sizes (~36-44px tall => ~ 600-700px wide)
        out = out.resize((round(w * 0.5 * scale), round(h * 0.5 * scale)), Image.Resampling.LANCZOS)
        ensure(OUT / "brand") and out.save(OUT / "brand" / name, optimize=True)
        print(name, out.size)


def build_badge() -> None:
    im = Image.open(SRC / "logo" / "Fermels_cuisine_logo.jpg").convert("RGB")
    im.thumbnail((1024, 1024), Image.Resampling.LANCZOS)
    w, h = im.size
    out = Image.new("RGBA", (w, h))
    src = im.load()
    dst = out.load()
    for y in range(h):
        for x in range(w):
            r, g, b = src[x, y]
            a = clamp((255 - min(r, g, b)) / 50.0)
            if a > 0:
                # un-premultiply white background so edges stay green/cream
                ur = int(clamp((r - (1 - a) * 255) / a / 255) * 255)
                ug = int(clamp((g - (1 - a) * 255) / a / 255) * 255)
                ub = int(clamp((b - (1 - a) * 255) / a / 255) * 255)
                dst[x, y] = (ur, ug, ub, int(round(a * 255)))
            else:
                dst[x, y] = (0, 0, 0, 0)
    tb = out.getchannel("A").getbbox()
    out = out.crop(tb)
    side = max(out.size)
    sq = Image.new("RGBA", (side, side), (0, 0, 0, 0))
    sq.paste(out, ((side - out.width) // 2, (side - out.height) // 2))
    ensure(OUT / "brand")
    sq.resize((512, 512), Image.Resampling.LANCZOS).save(OUT / "brand" / "badge.png", optimize=True)
    print("badge.png", (512, 512), "from", sq.size)

    pub = ROOT / "public"
    # favicon 32 + 48 (ICO) + 180 apple touch (opaque ivory ground)
    icon32 = sq.resize((32, 32), Image.Resampling.LANCZOS)
    icon32.save(pub / "icon-32x32.png", optimize=True)
    sq.resize((48, 48), Image.Resampling.LANCZOS).save(
        pub / "favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)]
    )
    apple = Image.new("RGB", (180, 180), IVORY)
    b180 = square_on_ground(sq, 180, 26, IVORY)
    apple.paste(b180, (0, 0), b180)
    apple.save(pub / "apple-icon.png", optimize=True)
    print("favicons written")


def square_on_ground(icon: Image.Image, size: int, pad: int, ground: tuple) -> Image.Image:
    canvas = Image.new("RGBA", (size, size), ground + (0,))
    inner = size - pad * 2
    resized = icon.resize((inner, inner), Image.Resampling.LANCZOS)
    canvas.paste(resized, (pad, pad), resized)
    return canvas


# ---------------------------------------------------------------- branch ----
LOC_FILES = [
    "FB_IMG_1797218657329.jpg",  # L07 storefront
    "FB_IMG_1797218666910.jpg",  # L08 interior
    "FB_IMG_1797218669387.jpg",  # L09 table set
    "FB_IMG_1797218671092.jpg",  # L10 night sign
    "FB_IMG_1797218673594.jpg",  # L11 al-fresco
    "FB_IMG_1797218675242.jpg",  # L12 interior arch
    "FB_IMG_1797218676937.jpg",  # L13 dining room
    "FB_IMG_1797218680871.jpg",  # L14 group photo (extra bottom overlay)
    "FB_IMG_1797218848669.jpg",  # L15 private room
    "FB_IMG_1797218871997.jpg",  # L16 long table
    "FB_IMG_1797218874280.jpg",  # L17 tables set
]

BRANCH_OUT = {
    # source: (output name, width, top cut fraction, bottom cut fraction)
    "L07": ("commonwealth-storefront", 1100, 0.17, 0.0),
    "L08": ("gallery-dining", 760, 0.17, 0.0),
    "L09": ("table-set", 1100, 0.17, 0.0),
    "L10": ("gallery-night-sign", 760, 0.17, 0.0),
    "L11": ("alfresco", 1200, 0.17, 0.0),
    "L12": ("gallery-hall", 760, 0.17, 0.0),
    "L13": ("dining-room", 1600, 0.17, 0.0),
    "L15": ("gallery-private-room", 760, 0.17, 0.0),
    "L16": ("gallery-long-table", 760, 0.17, 0.0),
    "L17": ("gallery-tables", 760, 0.17, 0.0),
}


def build_branch() -> None:
    dest = ensure(OUT / "branch")
    for idx, fname in enumerate(LOC_FILES, start=7):
        key = f"L{idx:02d}"
        if key not in BRANCH_OUT:
            continue
        name, width, top, bottom = BRANCH_OUT[key]
        im = Image.open(SRC / "loc" / fname).convert("RGB")
        w, h = im.size
        im = im.crop((0, round(h * top), w, round(h * (1 - bottom))))
        if im.width > width:
            im = im.resize((width, round(im.height * width / im.width)), Image.Resampling.LANCZOS)
        im.save(dest / f"{name}.webp", "WEBP", quality=80, method=6)
        print("branch", name, im.size)


# Real branch photos supplied by the client on 2026-12-23 (Batasan, Visayas Avenue, Camarin).
# No burned-in badge on these, so no crop; the card plate (4:5, object-fit: cover) handles framing.
BRANCH_OTHER = {
    # output name: (source file in loc/, max width)
    "batasan-branch": ("Lb-tE-S-.jpg", 720),
    "visayas-avenue-branch": ("mZ1rwdFj.jpg", 800),
    "camarin-branch": ("BTgtOuyB.jpg", 960),  # landscape 960x778, kept at native size
}


def build_branch_other() -> None:
    dest = ensure(OUT / "branch")
    for name, (fname, width) in BRANCH_OTHER.items():
        im = Image.open(SRC / "loc" / fname).convert("RGB")
        if im.width > width:
            im = im.resize((width, round(im.height * width / im.width)), Image.Resampling.LANCZOS)
        im.save(dest / f"{name}.webp", "WEBP", quality=80, method=6)
        print("branch", name, im.size)


# ----------------------------------------------------------------- table ----
DISH_FILES = {
    13: "from-table-1",  # fish soup in clay pot
    17: "from-table-2",  # crisp pork leg on banana leaf
    22: "from-table-3",  # peanut stew
    24: "from-table-4",  # grilled skewers
    37: "from-table-5",  # fried shrimp
    46: "from-table-6",  # bulalo-style pot
}


def build_table() -> None:
    items_dir = SRC / "Menu" / "items"
    files = sorted(p for p in items_dir.iterdir() if p.suffix.lower() == ".jpg")
    dest = ensure(OUT / "table")
    for n, name in DISH_FILES.items():
        im = Image.open(files[n - 1]).convert("RGB")
        im.thumbnail((900, 1200), Image.Resampling.LANCZOS)
        im.save(dest / f"{name}.webp", "WEBP", quality=80, method=6)
        print("table", name, im.size, "<-", files[n - 1].name)


# ------------------------------------------------------------------ menu ----
MENU_FILES = [
    ("Menu_p1.jpg", "menu-1"),
    ("Menu_p2.jpg", "menu-2"),
    ("Menu_p3.jpg", "menu-3"),
    ("Menu_p4.jpg", "menu-4"),
    ("Menu_p5.jpg", "menu-5"),
    ("Menu_p6.jpg", "menu-6"),
    ("Menu_p7.jpg", "menu-7"),
    ("FB_IMG_1797218858523.jpg", "menu-shakes-list"),
    ("FB_IMG_1797218860358.jpg", "menu-shakes-grid"),
]


def build_menu() -> None:
    dest = ensure(OUT / "menu")
    for fname, name in MENU_FILES:
        im = Image.open(SRC / "Menu" / fname).convert("RGB")
        im.thumbnail((1100, 1600), Image.Resampling.LANCZOS)
        im.save(dest / f"{name}.webp", "WEBP", quality=82, method=6)
        print("menu", name, im.size)


if __name__ == "__main__":
    build_wordmark()
    build_badge()
    build_branch()
    build_branch_other()
    build_table()
    build_menu()
    print("done")
