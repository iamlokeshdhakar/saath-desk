"""
Renders the share images (Open Graph / Twitter cards) in public/og/.

    python3 scripts/og-images.py        (run from the repo root, after pnpm install)

1200 x 630 JPEGs in Saath's colours and fonts: a warm paper background, the
headline in Plus Jakarta Sans with one Instrument Serif italic word, and real
Saath post covers laid on the page like printed cards. Needs Pillow only.
Edit CARDS below to change the words or the posts shown.
"""
import math
import random
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parent.parent
FONTS = ROOT / "node_modules" / "@fontsource"
POSTS = ROOT / "src" / "assets" / "posts"
BRAND = ROOT / "src" / "assets" / "brand"
OUT = ROOT / "public" / "og"

W, H = 1200, 630
DEEP_TEAL = (25, 97, 92)
SAGE = (141, 185, 160)
INK = (23, 47, 50)
PAPER = (246, 243, 236)
TEAL_700 = (25, 97, 92)


def font(family, weight, style="normal", size=40):
    f = FONTS / family / "files" / f"{family}-latin-{weight}-{style}.woff2"
    return ImageFont.truetype(str(f), size)


SANS_X = lambda s: font("plus-jakarta-sans", 800, size=s)
SANS_B = lambda s: font("plus-jakarta-sans", 700, size=s)
SANS_M = lambda s: font("plus-jakarta-sans", 500, size=s)
SERIF_I = lambda s: font("instrument-serif", 400, "italic", s)


def paper(seed):
    """Warm off-white with soft fibres and grain, so it reads as a printed page."""
    rnd = random.Random(seed)
    img = Image.new("RGB", (W, H), PAPER)
    noise = Image.effect_noise((W, H), 18).convert("L")
    grain = Image.merge("RGB", (noise, noise, noise))
    img = Image.blend(img, grain, 0.05)
    d = ImageDraw.Draw(img, "RGBA")
    for _ in range(140):
        x, y = rnd.randrange(W), rnd.randrange(H)
        ln = rnd.randrange(6, 22)
        a = rnd.random() * math.pi
        d.line((x, y, x + ln * math.cos(a), y + ln * math.sin(a)), fill=(120, 110, 90, rnd.randrange(10, 26)), width=1)
    return img


def card(path, width, angle, radius=22):
    """A post cover as a printed card: rounded corners, thin white border, soft shadow."""
    im = Image.open(path).convert("RGB")
    h = round(width * im.height / im.width)
    im = im.resize((width, h), Image.LANCZOS)
    border = 8
    c = Image.new("RGBA", (width + border * 2, h + border * 2), (0, 0, 0, 0))
    m = Image.new("L", c.size, 0)
    ImageDraw.Draw(m).rounded_rectangle((0, 0, c.width - 1, c.height - 1), radius + border, fill=255)
    base = Image.new("RGBA", c.size, (255, 255, 255, 255))
    im_m = Image.new("L", im.size, 0)
    ImageDraw.Draw(im_m).rounded_rectangle((0, 0, width - 1, h - 1), radius, fill=255)
    base.paste(im, (border, border), im_m)
    c.paste(base, (0, 0), m)
    c = c.rotate(angle, resample=Image.BICUBIC, expand=True)
    sh = Image.new("RGBA", (c.width + 80, c.height + 80), (0, 0, 0, 0))
    alpha = c.split()[3].point(lambda v: int(v * 0.30))
    sh.paste((30, 40, 35, 255), (40, 52), alpha)
    sh = sh.filter(ImageFilter.GaussianBlur(18))
    sh.alpha_composite(c, (40, 40))
    return sh


def scribble_underline(d, x0, x1, y, seed, color=SAGE, width=7):
    """A hand-drawn marker underline: two slightly wobbly passes."""
    rnd = random.Random(seed)
    for p in range(2):
        pts = []
        n = 18
        for i in range(n + 1):
            t = i / n
            x = x0 + (x1 - x0) * t
            yy = y + math.sin(t * math.pi * 1.3 + p) * 3 + rnd.uniform(-1.6, 1.6) + p * 6 - t * 4
            pts.append((x, yy))
        d.line(pts, fill=color + (215,), width=width - p * 2, joint="curve")


def scribble_circle(d, box, seed, color=SAGE, width=5):
    """A loose hand-drawn loop around a word (one and a bit turns)."""
    rnd = random.Random(seed)
    x0, y0, x1, y1 = box
    cx, cy = (x0 + x1) / 2, (y0 + y1) / 2 + (y1 - y0) * 0.12
    rx, ry = (x1 - x0) / 2 + 14, (y1 - y0) * 0.36
    pts = []
    start = rnd.uniform(0, 1)
    for i in range(80):
        t = start + i / 70 * 2 * math.pi
        wob = 1 + rnd.uniform(-0.025, 0.025) + i * 0.0009
        pts.append((cx + rx * wob * math.cos(t), cy + ry * wob * math.sin(t) - i * 0.12))
    d.line(pts, fill=color + (230,), width=width, joint="curve")


def text_w(d, s, f):
    return d.textlength(s, font=f)


def headline(d, x, y, lines, size, accent_color=DEEP_TEAL):
    """lines: list of lists of (text, is_accent). Returns bottom y and accent boxes."""
    sans, serif = SANS_X(size), SERIF_I(round(size * 1.12))
    boxes = []
    lh = round(size * 1.06)
    for parts in lines:
        cx = x
        for text, acc in parts:
            f = serif if acc else sans
            dy = -round(size * 0.06) if acc else 0
            d.text((cx, y + dy), text, font=f, fill=accent_color if acc else INK)
            w = text_w(d, text, f)
            if acc:
                boxes.append((cx, y + size * 0.12, cx + w, y + size * 1.02))
            cx += w
        y += lh
    return y, boxes


def logo(img, x, y, h=46):
    lg = Image.open(BRAND / "saath-logo-horizontal.png").convert("RGBA")
    w = round(lg.width * h / lg.height)
    lg = lg.resize((w, h), Image.LANCZOS)
    img.alpha_composite(lg, (x, y))


def chip(d, x, y, text, fill=DEEP_TEAL, fg=(255, 255, 255)):
    f = SANS_B(19)
    w = text_w(d, text, f)
    d.rounded_rectangle((x, y, x + w + 36, y + 40), 20, fill=fill)
    d.text((x + 18, y + 8), text, font=f, fill=fg)
    return x + w + 36


def render(name, kicker, lines, sub, posts, seed, mark="underline", chips=()):
    img = paper(seed).convert("RGBA")
    # cards on the right, fanned like prints on a desk
    layout = {
        1: [(660, 80, 360, 4.5)],
        2: [(600, 96, 300, -6.0), (822, 64, 300, 5.5)],
        3: [(578, 150, 250, -9.0), (750, 70, 260, 1.5), (920, 140, 240, 8.0)],
    }[len(posts)]
    for (px, py, pw, ang), p in zip(layout, posts):
        c = card(POSTS / p, pw, ang)
        img.alpha_composite(c, (px - 40, py - 40))

    # a soft paper panel behind the text so it stays readable over the cards' shadows
    d = ImageDraw.Draw(img, "RGBA")
    logo(img, 64, 54)
    kf = SANS_B(17)
    d.line((64, 150, 98, 150), fill=DEEP_TEAL, width=2)
    d.text((112, 139), kicker.upper(), font=kf, fill=DEEP_TEAL, spacing=4)

    size = 58 if max(len("".join(t for t, _ in l)) for l in lines) < 17 else 52
    bottom, boxes = headline(d, 62, 182, lines, size)
    if boxes:
        bx = boxes[0]
        if mark == "underline":
            scribble_underline(d, bx[0] - 4, bx[2] + 6, bx[3] + 6, seed)
        elif mark == "circle":
            scribble_circle(d, bx, seed)

    sf = SANS_M(23)
    yy = bottom + 22
    for ln in sub:
        d.text((64, yy), ln, font=sf, fill=(58, 86, 84))
        yy += 33

    cx = 64
    for t in chips:
        cx = chip(d, cx, H - 96, t) + 12

    d.text((W - 64 - text_w(d, "saathdesk.in", SANS_B(20)), H - 88), "saathdesk.in", font=SANS_B(20), fill=INK)
    OUT.mkdir(parents=True, exist_ok=True)
    img.convert("RGB").save(OUT / f"{name}.jpg", quality=86, optimize=True, progressive=True)
    print("wrote", OUT / f"{name}.jpg")


CARDS = [
    dict(
        name="home",
        kicker="Bhopal · working across India",
        lines=[[("Social media", False)], [("patients and", False)], [("parents ", False), ("trust.", True)]],
        sub=["Instagram, content and Google Business", "Profile for clinics, hospitals and schools."],
        posts=["nmc-rules.png", "forty-seconds.png"],
        seed=11,
    ),
    dict(
        name="healthcare",
        kicker="For hospitals, clinics and doctors",
        lines=[[("Patients check", False)], [("your page ", False), ("before", True)], [("they book.", False)]],
        sub=["Instagram posts written inside the", "NMC's October 2026 guidelines."],
        posts=["one-star-review.png", "nmc-rules.png"],
        seed=23,
    ),
    dict(
        name="schools",
        kicker="For schools, preschools and institutes",
        lines=[[("Parents scroll", False)], [("your page ", False), ("first.", True)]],
        sub=["Posts parents read and forward, with", "every child's photo handled with consent."],
        posts=["student-photos.png", "forty-seconds.png"],
        seed=37,
    ),
    dict(
        name="guide-healthcare",
        kicker="NMC guidelines · Oct 2026",
        lines=[[("What doctors", False)], [("can post, in", False)], [("plain ", False), ("words.", True)]],
        sub=["Testimonials, \u201cbest\u201d, before-and-after", "photos and what every post needs."],
        posts=["nmc-rules.png", "nera-formula.png"],
        seed=41,
    ),
    dict(
        name="guide-schools",
        kicker="DPDP Act · student photos",
        lines=[[("Can schools", False)], [("post student", False)], [("photos", True), ("?", False)]],
        sub=["Consent, admissions ads and CBSE", "disclosure, in plain words."],
        posts=["annual-day-photo.png", "student-photos.png"],
        seed=53,
    ),
    dict(
        name="audit",
        kicker="Free · for clinics and schools",
        lines=[[("A free audit", False)], [("of how you show", False)], [("up ", False), ("online.", True)]],
        sub=["Instagram, website and Google Business", "Profile, with a written report."],
        posts=["one-star-review.png", "forty-seconds.png", "board-exams.png"],
        seed=67,
        chips=("Instagram", "Website", "Google"),
    ),
    dict(
        name="about",
        kicker="About Saath",
        lines=[[("Why we", False)], [("started ", False), ("Saath.", True)]],
        sub=["Three founders in Bhopal, building a", "studio for clinics, hospitals and schools."],
        posts=["same-fact.png", "annual-day-photo.png"],
        seed=79,
    ),
]

if __name__ == "__main__":
    for c in CARDS:
        render(**c)
