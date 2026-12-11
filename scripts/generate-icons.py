#!/usr/bin/env python3
"""Derive app, PWA, website, and Open Graph icon assets from assets/app-icon.png."""

from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parent.parent
MASTER_ICON = ROOT / "assets" / "app-icon.png"

DERIVED_ICONS = [
    (ROOT / "icon-192.png", 192),
    (ROOT / "icon-512.png", 512),
    (ROOT / "website" / "public" / "favicon.png", 64),
    (ROOT / "website" / "public" / "apple-touch-icon.png", 180),
    (ROOT / "website" / "public" / "icon-192.png", 192),
    (ROOT / "website" / "public" / "icon-512.png", 512),
    (ROOT / "store-assets" / "app-store" / "icon-1024.png", 1024),
    (ROOT / "store-assets" / "google-play" / "icon-512.png", 512),
]

IOS_APPICON_DIR = (
    ROOT / "src-tauri" / "gen" / "apple" / "Assets.xcassets" / "AppIcon.appiconset"
)
OG_COVER_PATH = ROOT / "website" / "public" / "og-cover.png"
PLAY_FEATURE_GRAPHIC_PATH = (
    ROOT / "store-assets" / "google-play" / "feature-graphic-1024x500.png"
)

CJK_FONT_CANDIDATES = [
    "/System/Library/Fonts/Hiragino Sans GB.ttc",
    "/System/Library/Fonts/STHeiti Medium.ttc",
    "/System/Library/Fonts/STHeiti Light.ttc",
    "/System/Library/Fonts/Supplemental/Arial Unicode.ttf",
]

LATIN_FONT_CANDIDATES = [
    "/System/Library/Fonts/SFNS.ttf",
    "/System/Library/Fonts/HelveticaNeue.ttc",
    "/System/Library/Fonts/Helvetica.ttc",
    "/System/Library/Fonts/Hiragino Sans GB.ttc",
]


def load_font(candidates: list[str], size: int) -> ImageFont.FreeTypeFont:
    for path in candidates:
        if Path(path).exists():
            try:
                return ImageFont.truetype(path, size)
            except OSError:
                continue
    return ImageFont.load_default()


def build_gradient_canvas(width: int, height: int) -> Image.Image:
    """Create a smooth midnight indigo-obsidian gradient background."""
    c_tl = (11, 16, 27)
    c_tr = (18, 26, 44)
    c_bl = (14, 21, 36)
    c_br = (26, 36, 62)

    img = Image.new("RGB", (width, height))
    px = img.load()
    for y in range(height):
        v = y / max(1, height - 1)
        for x in range(width):
            u = x / max(1, width - 1)
            r = (1 - u) * (1 - v) * c_tl[0] + u * (1 - v) * c_tr[0] + (1 - u) * v * c_bl[0] + u * v * c_br[0]
            g = (1 - u) * (1 - v) * c_tl[1] + u * (1 - v) * c_tr[1] + (1 - u) * v * c_bl[1] + u * v * c_br[1]
            b = (1 - u) * (1 - v) * c_tl[2] + u * (1 - v) * c_tr[2] + (1 - u) * v * c_bl[2] + u * v * c_br[2]
            px[x, y] = (int(round(r)), int(round(g)), int(round(b)))
    return img


def rounded_mask(size: int, radius: int) -> Image.Image:
    mask = Image.new("L", (size, size), 0)
    draw = ImageDraw.Draw(mask)
    draw.rounded_rectangle((0, 0, size - 1, size - 1), radius=radius, fill=255)
    return mask


def generate_og_cover(master: Image.Image, out_path: Path) -> None:
    width, height = 1200, 630
    base = build_gradient_canvas(width, height).convert("RGBA")

    # Ambient optical refraction glows
    glow_layer = Image.new("RGBA", (width, height), (0, 0, 0, 0))
    gdraw = ImageDraw.Draw(glow_layer)
    gdraw.ellipse((60, 40, 560, 540), fill=(125, 166, 255, 64))
    gdraw.ellipse((240, 200, 680, 610), fill=(242, 184, 200, 46))
    gdraw.ellipse((780, -40, 1240, 380), fill=(125, 166, 255, 28))
    glow_layer = glow_layer.filter(ImageFilter.GaussianBlur(radius=90))
    base = Image.alpha_composite(base, glow_layer)

    # Minimalist geometric outer card frame and hairline grid accents
    frame_layer = Image.new("RGBA", (width, height), (0, 0, 0, 0))
    fdraw = ImageDraw.Draw(frame_layer)
    fdraw.rounded_rectangle((36, 36, width - 37, height - 37), radius=28, outline=(180, 204, 255, 34), width=2)
    fdraw.line((455, 110, 455, height - 110), fill=(180, 204, 255, 26), width=1)
    # Subtle geometric diamond accents
    fdraw.polygon([(1110, 86), (1126, 102), (1110, 118), (1094, 102)], outline=(125, 166, 255, 70))
    fdraw.polygon([(1110, 512), (1122, 524), (1110, 536), (1098, 524)], outline=(242, 184, 200, 70))
    base = Image.alpha_composite(base, frame_layer)

    # Icon shadow + rounded squircle app icon on left
    icon_size = 300
    icon_x, icon_y = 104, (height - icon_size) // 2

    shadow = Image.new("RGBA", (width, height), (0, 0, 0, 0))
    sdraw = ImageDraw.Draw(shadow)
    sdraw.rounded_rectangle(
        (icon_x, icon_y + 16, icon_x + icon_size, icon_y + icon_size + 16),
        radius=66,
        fill=(4, 8, 18, 175),
    )
    shadow = shadow.filter(ImageFilter.GaussianBlur(radius=28))
    base = Image.alpha_composite(base, shadow)

    icon_resized = master.resize((icon_size, icon_size), Image.Resampling.LANCZOS).convert("RGBA")
    icon_mask = rounded_mask(icon_size, radius=66)
    base.paste(icon_resized, (icon_x, icon_y), icon_mask)

    # Crisp glass rim highlight around the app icon
    rim = Image.new("RGBA", (width, height), (0, 0, 0, 0))
    rdraw = ImageDraw.Draw(rim)
    rdraw.rounded_rectangle(
        (icon_x, icon_y, icon_x + icon_size - 1, icon_y + icon_size - 1),
        radius=66,
        outline=(225, 236, 255, 72),
        width=2,
    )
    base = Image.alpha_composite(base, rim)

    # Typography & glass pills on a dedicated RGBA overlay so alpha blends properly
    overlay = Image.new("RGBA", (width, height), (0, 0, 0, 0))
    tdraw = ImageDraw.Draw(overlay)
    text_x = 505

    font_badge = load_font(LATIN_FONT_CANDIDATES, 19)
    font_title = load_font(CJK_FONT_CANDIDATES, 74)
    font_subtitle = load_font(LATIN_FONT_CANDIDATES, 32)
    font_desc = load_font(CJK_FONT_CANDIDATES, 24)
    font_chip = load_font(LATIN_FONT_CANDIDATES, 19)

    # Top glass pill badge
    badge_text = "99 OPTICAL FILTERS  ·  100% LOCAL"
    bb = tdraw.textbbox((0, 0), badge_text, font=font_badge)
    bw = (bb[2] - bb[0]) + 34
    bh = 38
    badge_y = 152
    tdraw.rounded_rectangle(
        (text_x, badge_y, text_x + bw, badge_y + bh),
        radius=19,
        fill=(125, 166, 255, 34),
        outline=(125, 166, 255, 110),
        width=1,
    )
    tdraw.text((text_x + 17, badge_y + 8), badge_text, font=font_badge, fill=(186, 212, 255, 255))

    # Main title: 水印工坊
    tdraw.text((text_x, 218), "水印工坊", font=font_title, fill=(248, 250, 252, 255))

    # English subtitle
    tdraw.text((text_x + 2, 314), "Watermark Effect Studio", font=font_subtitle, fill=(185, 200, 228, 255))

    # Chinese concise tagline
    tdraw.text((text_x + 2, 372), "光学折射 · 冰晶玉质 · 零上传离线多图层创作", font=font_desc, fill=(152, 170, 206, 255))

    # Platform chips
    chips = ["iOS", "Android", "Web Studio", "MIT Open Source"]
    cx = text_x
    cy = 442
    for idx, label in enumerate(chips):
        cb = tdraw.textbbox((0, 0), label, font=font_chip)
        cw = (cb[2] - cb[0]) + 28
        ch = 36
        accent = (242, 184, 200, 110) if idx == 3 else (180, 204, 255, 72)
        fill = (242, 184, 200, 24) if idx == 3 else (255, 255, 255, 18)
        tdraw.rounded_rectangle(
            (cx, cy, cx + cw, cy + ch),
            radius=18,
            fill=fill,
            outline=accent,
            width=1,
        )
        tdraw.text((cx + 14, cy + 7), label, font=font_chip, fill=(224, 232, 248, 255))
        cx += cw + 12

    base = Image.alpha_composite(base, overlay)
    out_path.parent.mkdir(parents=True, exist_ok=True)
    base.convert("RGB").save(out_path, format="PNG", optimize=True)


def generate_play_feature_graphic(master: Image.Image, out_path: Path) -> None:
    """Generate a 1024x500 opaque RGB Feature Graphic for Google Play Console."""
    width, height = 1024, 500
    base = build_gradient_canvas(width, height).convert("RGBA")

    glow_layer = Image.new("RGBA", (width, height), (0, 0, 0, 0))
    gdraw = ImageDraw.Draw(glow_layer)
    gdraw.ellipse((40, 20, 460, 440), fill=(125, 166, 255, 64))
    gdraw.ellipse((200, 160, 560, 490), fill=(242, 184, 200, 46))
    gdraw.ellipse((660, -40, 1050, 320), fill=(125, 166, 255, 28))
    glow_layer = glow_layer.filter(ImageFilter.GaussianBlur(radius=76))
    base = Image.alpha_composite(base, glow_layer)

    frame_layer = Image.new("RGBA", (width, height), (0, 0, 0, 0))
    fdraw = ImageDraw.Draw(frame_layer)
    fdraw.rounded_rectangle((28, 28, width - 29, height - 29), radius=24, outline=(180, 204, 255, 34), width=2)
    fdraw.line((370, 84, 370, height - 84), fill=(180, 204, 255, 26), width=1)
    fdraw.polygon([(944, 68), (958, 82), (944, 96), (930, 82)], outline=(125, 166, 255, 70))
    fdraw.polygon([(944, 404), (954, 414), (944, 424), (934, 414)], outline=(242, 184, 200, 70))
    base = Image.alpha_composite(base, frame_layer)

    icon_size = 240
    icon_x, icon_y = 78, (height - icon_size) // 2

    shadow = Image.new("RGBA", (width, height), (0, 0, 0, 0))
    sdraw = ImageDraw.Draw(shadow)
    sdraw.rounded_rectangle(
        (icon_x, icon_y + 14, icon_x + icon_size, icon_y + icon_size + 14),
        radius=52,
        fill=(4, 8, 18, 175),
    )
    shadow = shadow.filter(ImageFilter.GaussianBlur(radius=24))
    base = Image.alpha_composite(base, shadow)

    icon_resized = master.resize((icon_size, icon_size), Image.Resampling.LANCZOS).convert("RGBA")
    icon_mask = rounded_mask(icon_size, radius=52)
    base.paste(icon_resized, (icon_x, icon_y), icon_mask)

    rim = Image.new("RGBA", (width, height), (0, 0, 0, 0))
    rdraw = ImageDraw.Draw(rim)
    rdraw.rounded_rectangle(
        (icon_x, icon_y, icon_x + icon_size - 1, icon_y + icon_size - 1),
        radius=52,
        outline=(225, 236, 255, 72),
        width=2,
    )
    base = Image.alpha_composite(base, rim)

    overlay = Image.new("RGBA", (width, height), (0, 0, 0, 0))
    tdraw = ImageDraw.Draw(overlay)
    text_x = 416

    font_badge = load_font(LATIN_FONT_CANDIDATES, 16)
    font_title = load_font(CJK_FONT_CANDIDATES, 62)
    font_subtitle = load_font(LATIN_FONT_CANDIDATES, 27)
    font_desc = load_font(CJK_FONT_CANDIDATES, 20)
    font_chip = load_font(LATIN_FONT_CANDIDATES, 16)

    badge_text = "99 OPTICAL FILTERS  ·  100% LOCAL"
    bb = tdraw.textbbox((0, 0), badge_text, font=font_badge)
    bw = (bb[2] - bb[0]) + 28
    bh = 34
    badge_y = 104
    tdraw.rounded_rectangle(
        (text_x, badge_y, text_x + bw, badge_y + bh),
        radius=17,
        fill=(125, 166, 255, 34),
        outline=(125, 166, 255, 110),
        width=1,
    )
    tdraw.text((text_x + 14, badge_y + 7), badge_text, font=font_badge, fill=(186, 212, 255, 255))

    tdraw.text((text_x, 158), "水印工坊", font=font_title, fill=(248, 250, 252, 255))
    tdraw.text((text_x + 2, 240), "Watermark Effect Studio", font=font_subtitle, fill=(185, 200, 228, 255))
    tdraw.text((text_x + 2, 288), "光学折射 · 冰晶玉质 · 零上传离线多图层创作", font=font_desc, fill=(152, 170, 206, 255))

    chips = ["Android", "99 Filters", "Offline First", "Open Source"]
    cx = text_x
    cy = 348
    for idx, label in enumerate(chips):
        cb = tdraw.textbbox((0, 0), label, font=font_chip)
        cw = (cb[2] - cb[0]) + 24
        ch = 32
        accent = (242, 184, 200, 110) if idx == 3 else (180, 204, 255, 72)
        fill = (242, 184, 200, 24) if idx == 3 else (255, 255, 255, 18)
        tdraw.rounded_rectangle(
            (cx, cy, cx + cw, cy + ch),
            radius=16,
            fill=fill,
            outline=accent,
            width=1,
        )
        tdraw.text((cx + 12, cy + 6), label, font=font_chip, fill=(224, 232, 248, 255))
        cx += cw + 10

    base = Image.alpha_composite(base, overlay)
    out_path.parent.mkdir(parents=True, exist_ok=True)
    base.convert("RGB").save(out_path, format="PNG", optimize=True)


def flatten_ios_appicons(bg_rgb: tuple[int, int, int] = (16, 21, 36)) -> int:
    """Strip alpha channels from all iOS AppIcon PNGs to satisfy App Store Connect ITMS-90717."""
    if not IOS_APPICON_DIR.exists():
        return 0

    updated = 0
    for icon_path in sorted(IOS_APPICON_DIR.glob("*.png")):
        with Image.open(icon_path) as img:
            if img.mode in ("RGBA", "LA") or (img.mode == "P" and "transparency" in img.info):
                rgba = img.convert("RGBA")
                bg = Image.new("RGBA", rgba.size, (*bg_rgb, 255))
                flattened = Image.alpha_composite(bg, rgba).convert("RGB")
                flattened.save(icon_path, format="PNG", optimize=True)
                updated += 1
            elif img.mode != "RGB":
                img.convert("RGB").save(icon_path, format="PNG", optimize=True)
                updated += 1
    return updated


def main() -> None:
    if not MASTER_ICON.exists():
        raise FileNotFoundError(f"Master icon not found: {MASTER_ICON}")

    master = Image.open(MASTER_ICON).convert("RGB")
    if master.size != (1024, 1024):
        raise ValueError(f"Master icon must be 1024x1024, got {master.size}")

    for dest, size in DERIVED_ICONS:
        dest.parent.mkdir(parents=True, exist_ok=True)
        resized = master.resize((size, size), Image.Resampling.LANCZOS).convert("RGB")
        resized.save(dest, format="PNG", optimize=True)
        print(f"Generated {dest.relative_to(ROOT)} ({size}x{size}, {resized.mode})")

    generate_og_cover(master, OG_COVER_PATH)
    og = Image.open(OG_COVER_PATH)
    print(f"Generated {OG_COVER_PATH.relative_to(ROOT)} ({og.size[0]}x{og.size[1]}, {og.mode})")

    generate_play_feature_graphic(master, PLAY_FEATURE_GRAPHIC_PATH)
    fg = Image.open(PLAY_FEATURE_GRAPHIC_PATH)
    print(f"Generated {PLAY_FEATURE_GRAPHIC_PATH.relative_to(ROOT)} ({fg.size[0]}x{fg.size[1]}, {fg.mode})")

    flattened_count = flatten_ios_appicons()
    print(f"Flattened {flattened_count} iOS AppIcon PNGs to opaque RGB")


if __name__ == "__main__":
    main()
