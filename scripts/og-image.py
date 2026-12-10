"""Regenerate public/og.png, the 1200x630 link-preview card.

Run from the repo root:  python scripts/og-image.py

Uses Inter and JetBrains Mono when they are installed; otherwise falls back to
Segoe UI and Consolas, which are the Windows defaults. Only Pillow is needed.
"""

import os
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont, ImageOps

W, H = 1200, 630
BG = (9, 9, 11)
EMERALD = (52, 211, 153)
EMERALD_SOFT = (110, 231, 183)
INK = (250, 250, 250)
BODY = (212, 212, 216)
MUTED = (161, 161, 170)
BORDER = (39, 39, 42)
CHIP_BORDER = (63, 63, 70)
CHIP_FILL = (24, 24, 27)

OUT = Path("public/og.png")


def find_font(candidates):
    for path in candidates:
        if path and os.path.exists(path):
            return path
    raise SystemExit(f"no font found in {candidates}")


WIN = "C:/Windows/Fonts/"
sans_bold = find_font([
    os.environ.get("OG_SANS_BOLD"), "C:/Windows/Fonts/Inter-Bold.ttf", WIN + "segoeuib.ttf",
])
mono_regular = find_font([
    os.environ.get("OG_MONO"), "C:/Windows/Fonts/JetBrainsMono-Regular.ttf", WIN + "consola.ttf",
])
mono_bold = find_font([
    os.environ.get("OG_MONO_BOLD"), "C:/Windows/Fonts/JetBrainsMono-Bold.ttf", WIN + "consolab.ttf",
])

name_font = ImageFont.truetype(sans_bold, 76)
role_font = ImageFont.truetype(mono_regular, 27)
mono = ImageFont.truetype(mono_regular, 17)
mono_bold_font = ImageFont.truetype(mono_bold, 17)

img = Image.new("RGB", (W, H), BG)

# Grid, like the site background.
grid = Image.new("RGBA", (W, H), (0, 0, 0, 0))
gd = ImageDraw.Draw(grid)
for x in range(0, W, 48):
    gd.line([(x, 0), (x, H)], fill=(255, 255, 255, 9))
for y in range(0, H, 48):
    gd.line([(0, y), (W, y)], fill=(255, 255, 255, 9))
img = Image.alpha_composite(img.convert("RGBA"), grid)


# Two soft glows: emerald top-left, cyan bottom-right.
def glow(color, size, alpha, center):
    mask = ImageOps.invert(Image.radial_gradient("L")).resize(size)
    mask = mask.point(lambda v: int(v * alpha / 255))
    layer = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    layer.paste(Image.new("RGBA", size, color + (255,)), center, mask)
    return layer


img = Image.alpha_composite(img, glow((16, 185, 129), (760, 470), 70, (-160, -140)))
img = Image.alpha_composite(img, glow((56, 189, 248), (700, 460), 40, (900, 620)))

draw = ImageDraw.Draw(img)
draw.rounded_rectangle([34, 34, W - 34, H - 34], radius=20, outline=BORDER, width=1)

X = 90
RIGHT = W - 90


def tracked(xy, text, font, fill, spacing=2.6):
    x, y = xy
    for ch in text:
        draw.text((x, y), ch, font=font, fill=fill)
        x += draw.textlength(ch, font=font) + spacing


tracked((X, 88), "// ENGINEERING PORTFOLIO", mono, EMERALD)
draw.text((X, 118), "Md Mahir Hossain", font=name_font, fill=INK)
draw.text((X, 219), "Software Engineer & Applied AI Developer", font=role_font, fill=EMERALD_SOFT)
draw.line([(X, 282), (RIGHT, 282)], fill=BORDER, width=1)


def chip(x, y, num, label):
    num_w = draw.textlength(num, font=mono_bold_font)
    label_w = draw.textlength(label, font=mono)
    pad_x, pad_y, gap = 15, 10, 12
    w = pad_x * 2 + num_w + gap + label_w
    draw.rounded_rectangle(
        [x, y, x + w, y + 40], radius=9, fill=CHIP_FILL, outline=CHIP_BORDER, width=1
    )
    draw.text((x + pad_x, y + pad_y), num, font=mono_bold_font, fill=EMERALD)
    draw.text((x + pad_x + num_w + gap, y + pad_y), label, font=mono, fill=BODY)
    return w


y = 312
w1 = chip(X, y, "01", "Relay — webhook delivery")
w2 = chip(X + w1 + 12, y, "02", "disk-ivfpq — vector search")
chip(X + w1 + w2 + 24, y, "03", "Election Access Visualizer")
chip(X, y + 52, "04", "PixelVolumeMixer")
draw.text((X, y + 108), "Python · C++20 · Java · Kotlin · React · SQLite · MongoDB",
          font=mono, fill=(113, 113, 122))

fy = 518
draw.ellipse([X, fy + 7, X + 10, fy + 17], fill=(16, 185, 129))
draw.text((X + 24, fy), "Open to SWE, Applied AI & Data roles", font=mono, fill=MUTED)
url = "mahirxspencer.github.io/portfolio"
draw.text((RIGHT - draw.textlength(url, font=mono), fy), url, font=mono, fill=(228, 228, 231))

OUT.parent.mkdir(parents=True, exist_ok=True)
img.convert("RGB").save(OUT, optimize=True)
print(f"wrote {OUT} {img.size[0]}x{img.size[1]}")
