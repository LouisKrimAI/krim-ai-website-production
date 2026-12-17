#!/usr/bin/env python3
"""
Bake the pitch-deck cover/close backgrounds into flat, page-sized JPEGs.

Why: the decks darken their cover art with CSS (`filter: brightness() saturate()`
plus a scrim `::after`). Any CSS filter forces Chrome to rasterise the composited
layer at print resolution and store it LOSSLESSLY in the PDF, so a single cover
costs ~4 MB regardless of the source file. Pre-compositing the exact same look
into a JPEG lets Chrome pass the image straight through (DCTDecode).

Run: python3 scripts/bake_pitch_covers.py
Each job replicates the CSS it replaces; keep them in sync if the CSS changes.
"""
from PIL import Image
import math

W, H = 1754, 2480                      # A4 at ~212 dpi: full-bleed, under a heavy scrim
NAVY = (21, 24, 62)

def crop_top(im, frac):
    """Trim the top `frac` of the source before fitting.

    The capabilities cover art is a layer stack with a glowing brain on the top
    plate. object-fit: cover crops this source horizontally (its aspect is wider
    than A4), so the brain cannot be framed out by object-position alone — the
    source itself has to be cut below that plate.
    """
    w, h = im.size
    return im.crop((0, round(h * frac), w, h))

def object_fit_cover(im, px, py):
    iw, ih = im.size
    s = max(W / iw, H / ih)
    sw, sh = math.ceil(iw * s), math.ceil(ih * s)
    im = im.resize((sw, sh), Image.LANCZOS)
    x, y = round((W - sw) * px), round((H - sh) * py)      # offset is <= 0
    return im.crop((-x, -y, -x + W, -y + H))

def css_scale(im, k, ox, oy):
    """transform: scale(k) with transform-origin (ox, oy) as fractions."""
    Ox, Oy = W * ox, H * oy
    box = (Ox - Ox / k, Oy - Oy / k, Ox + (W - Ox) / k, Oy + (H - Oy) / k)
    return im.resize((W, H), Image.LANCZOS, box=box)

def css_filter(im, brightness, s):
    """filter: brightness(b) saturate(s), applied in that order (sRGB)."""
    b = brightness
    m = (b*(.213 + .787*s), b*(.715 - .715*s), b*(.072 - .072*s), 0,
         b*(.213 - .213*s), b*(.715 + .285*s), b*(.072 - .072*s), 0,
         b*(.213 - .213*s), b*(.715 - .715*s), b*(.072 + .928*s), 0)
    return im.convert("RGB", m)

def flat_scrim(im, alpha):
    return Image.blend(im, Image.new("RGB", im.size, NAVY), alpha)

def gradient_scrim(im, deg, stops):
    """linear-gradient(<deg>, navy a0 p0, ...) painted over the image."""
    t = math.radians(deg)
    dx, dy = math.sin(t), -math.cos(t)
    L = abs(W * dx) + abs(H * dy)
    f = 4                                   # the gradient is smooth: build at 1/4 and upsample
    w, h = W // f, H // f
    def alpha_at(p):
        p = min(max(p, 0.0), 1.0)
        for (p0, a0), (p1, a1) in zip(stops, stops[1:]):
            if p <= p1:
                return a0 + (a1 - a0) * (p - p0) / (p1 - p0)
        return stops[-1][1]
    data = bytearray(w * h)
    for yy in range(h):
        y = (yy + .5) * f - H / 2
        row = yy * w
        for xx in range(w):
            x = (xx + .5) * f - W / 2
            data[row + xx] = round(255 * alpha_at((x * dx + y * dy) / L + .5))
    mask = Image.frombytes("L", (w, h), bytes(data)).resize((W, H), Image.BILINEAR)
    return Image.composite(Image.new("RGB", im.size, NAVY), im, mask)

JOBS = [
    # capabilities cover: .cover-art.lead
    dict(src="public/images/New Images/Layershq.png", out="public/images/krimos/layers-cover-baked.jpg",
         pos=(.78, .50), scale=None, crop=.245,
         scrim=lambda im: gradient_scrim(im, 100, [(0, .88), (.44, .74), (1, .44)])),
    # collections cover: .cover-art.cover-zoom
    dict(src="public/images/harness/harness-control-room.webp", out="public/images/harness/control-room-cover-baked.jpg",
         pos=(.50, .42), scale=(1.10, .5, .42),
         scrim=lambda im: flat_scrim(im, .58)),
    # close page, both decks: .cover-art
    dict(src="public/images/pitch/8pager-p8-img1.png", out="public/images/pitch/close-panel-baked.jpg",
         pos=(.62, .50), scale=None,
         scrim=lambda im: flat_scrim(im, .58)),
]

if __name__ == "__main__":
    import os
    for j in JOBS:
        im = Image.open(j["src"]).convert("RGB")
        if j.get("crop"):
            im = crop_top(im, j["crop"])
        im = object_fit_cover(im, *j["pos"])
        if j["scale"]:
            im = css_scale(im, *j["scale"])
        im = j["scrim"](css_filter(im, .58, .85))
        im.save(
            j["out"], "JPEG", quality=90, optimize=True, progressive=True, subsampling=0)
        print(f'{os.path.getsize(j["out"])/1024:7.0f} KB  {j["out"]}')
