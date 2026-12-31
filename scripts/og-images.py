"""
Renders the share images (Open Graph / Twitter cards) in public/og/.

    python3 scripts/og-images.py        (run from the repo root, after pnpm install)

1200 x 630 JPEGs in Saath's colours and fonts: a warm paper background, the
headline in Montserrat with its last words in teal, the rest in Roboto, and real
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
MAX_LINE = 480  # headline width that stays clear of the post covers


def font(family, weight, size):
    f = FONTS / family / "files" / f"{family}-latin-{weight}-normal.woff2"
    return ImageFont.truetype(str(f), size)


HEAD = lambda s: font("montserrat", 700, s)
TEXT_M = lambda s: font("roboto", 500, s)
TEXT = lambda s: font("roboto", 400, s)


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


def text_w(d, s, f):
    return d.textlength(s, font=f)


def headline(d, x, y, lines, size, accent_color=DEEP_TEAL):
    """lines: list of lists of (text, is_accent). Returns the bottom y."""
    f = HEAD(size)
    for parts in lines:
        cx = x
        for text, acc in parts:
            d.text((cx, y), text, font=f, fill=accent_color if acc else INK)
            cx += text_w(d, text, f)
        y += round(size * 1.16)
    return y


def logo(img, x, y, h=46):
    lg = Image.open(BRAND / "saath-logo-horizontal.png").convert("RGBA")
    w = round(lg.width * h / lg.height)
    lg = lg.resize((w, h), Image.LANCZOS)
    img.alpha_composite(lg, (x, y))


def chip(d, x, y, text, fill=DEEP_TEAL, fg=(255, 255, 255)):
    f = TEXT_M(19)
    w = text_w(d, text, f)
    d.rounded_rectangle((x, y, x + w + 36, y + 40), 20, fill=fill)
    d.text((x + 18, y + 8), text, font=f, fill=fg)
    return x + w + 36


def render(name, kicker, lines, sub, posts, seed, chips=()):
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
    d.text((64, 134), kicker, font=TEXT_M(22), fill=DEEP_TEAL)

    # the largest size that keeps every line clear of the cards
    size = 56
    while max(text_w(d, "".join(t for t, _ in l), HEAD(size)) for l in lines) > MAX_LINE:
        size -= 1
    bottom = headline(d, 62, 176, lines, size)

    sf = TEXT(25)
    yy = bottom + 22
    for ln in sub:
        d.text((64, yy), ln, font=sf, fill=(58, 86, 84))
        yy += 33

    cx = 64
    for t in chips:
        cx = chip(d, cx, H - 96, t) + 12

    d.text((W - 64 - text_w(d, "saathdesk.in", TEXT_M(21)), H - 88), "saathdesk.in", font=TEXT_M(21), fill=INK)
    OUT.mkdir(parents=True, exist_ok=True)
    img.convert("RGB").save(OUT / f"{name}.jpg", quality=86, optimize=True, progressive=True)
    print("wrote", OUT / f"{name}.jpg")


CARDS = [
    dict(
        name="home",
        kicker="Only healthcare and education",
        lines=[[("We see your page", False)], [("the way patients", False)], [("and ", False), ("parents do.", True)]],
        sub=["The content partner for healthcare", "and education. Every month."],
        posts=["new-patient-phone.png", "parents-register.png"],
        seed=11,
    ),
    dict(
        name="healthcare",
        kicker="For hospitals, clinics and doctors",
        lines=[[("Patients check", False)], [("your page ", False), ("before", True)], [("they book.", False)]],
        sub=["Instagram posts written inside the", "NMC's October 2026 guidelines."],
        posts=["whose-problem.png", "new-patient-phone.png"],
        seed=23,
    ),
    dict(
        name="schools",
        kicker="For schools and coaching centres",
        lines=[[("Parents scroll", False)], [("your page ", False), ("first.", True)]],
        sub=["Posts parents read and forward, with", "every child's photo handled with consent."],
        posts=["first-question.png", "parents-register.png"],
        seed=37,
    ),
    dict(
        name="guide-healthcare",
        kicker="NMC guidelines · Oct 2026",
        lines=[[("What doctors", False)], [("can post, in", False)], [("plain ", False), ("words.", True)]],
        sub=["Testimonials, \u201cbest\u201d, before-and-after", "photos and what every post needs."],
        posts=["whose-problem.png", "four-questions.png"],
        seed=41,
    ),
    dict(
        name="guide-schools",
        kicker="DPDP Act · student photos",
        lines=[[("Can schools", False)], [("post student", False)], [("photos", True), ("?", False)]],
        sub=["Consent, admissions ads and CBSE", "disclosure, in plain words."],
        posts=["parents-register.png", "open-your-own-page.png"],
        seed=53,
    ),
    dict(
        name="audit",
        kicker="Free · healthcare and education",
        lines=[[("A free first", False)], [("look at ", False), ("your page.", True)]],
        sub=["Three things a patient or a parent", "would notice, in simple words."],
        posts=["how-things-work.png", "new-patient-phone.png", "open-your-own-page.png"],
        seed=67,
    ),
    dict(
        name="about",
        kicker="About Saath",
        lines=[[("Why we", False)], [("started ", False), ("Saath.", True)]],
        sub=["Three founders in Bhopal, for hospitals,", "clinics, schools and coaching centres."],
        posts=["three-questions.png", "first-question.png"],
        seed=79,
    ),
]

if __name__ == "__main__":
    for c in CARDS:
        render(**c)
