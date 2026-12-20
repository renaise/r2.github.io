#!/usr/bin/env python3
"""Write the gradient behind every card cover, from that project's own artwork.

Each card in #work is a cover set in from the plate on a blurred gradient. Blurring the poster
gave black or gray behind dark or white covers, so the colors are picked instead: the cover,
eight frames of its film and its hover image are pooled, strong colors count for more, and the
five that win are laid as soft pools near where they sit in the picture. Lightness is held to
one band, so no plate is much brighter than its neighbor. A project with no color stays gray.

The plate's opacity (--go on the card, written into index.html) follows the work in front of it:
.25 behind a black cover up to .65 behind a white one, so a plate is never louder than its cover.

Run after a cover changes:  python3 scripts/build-grounds.py [slug ...]
Needs pillow, numpy and ffmpeg.
"""
import io, pathlib, re, subprocess, sys
import numpy as np
from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parent.parent
W, H, N = 240, 135, 5
src = (ROOT / 'index.html').read_text()

M1 = np.array([[.4122214708, .5363325363, .0514459929], [.2119034982, .6806995451, .1073969566], [.0883024619, .2817188376, .6299787005]])
M2 = np.array([[.2104542553, .7936177850, -.0040720468], [1.9779984951, -2.4285922050, .4505937099], [.0259040371, .7827717662, -.8086757660]])

def to_lab(rgb):
    c = rgb / 255.; c = np.where(c <= .04045, c / 12.92, ((c + .055) / 1.055) ** 2.4)
    return np.cbrt(c @ M1.T) @ M2.T

def linear(lab):
    return ((lab @ np.linalg.inv(M2).T) ** 3) @ np.linalg.inv(M1).T

def fit(L, ab):
    # Ease chroma down until the color exists in sRGB; clipping it made hard-edged pools.
    while (c := linear(np.array([L, *ab]))).min() < 0 or c.max() > 1: ab = ab * .94
    return ab

def to_rgb(lab):
    c = linear(lab)
    c = np.clip(c, 0, 1); return np.where(c <= .0031308, c * 12.92, 1.055 * c ** (1 / 2.4) - .055) * 255

def small(im):
    return np.asarray(im.convert('RGB').resize((64, 36), Image.BOX), float)

def frames(path):
    d = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(path)]))
    raw = subprocess.check_output(['ffmpeg', '-v', 'error', '-i', str(path), '-vf', f'fps={8 / d},scale=64:36', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'])
    return list(np.frombuffer(raw, np.uint8).reshape(-1, 36, 64, 3).astype(float))

def ground(files, seed):
    pics = []
    for f in files:
        pics += frames(f) if f.suffix in ('.mp4', '.webm') else [small(Image.open(f))]
    lab = to_lab(np.concatenate([p.reshape(-1, 3) for p in pics]))
    yy, xx = np.mgrid[0:36, 0:64]; pos = np.tile(np.stack([xx.ravel() / 63, yy.ravel() / 35], 1), (len(pics), 1))
    chroma = np.hypot(lab[:, 1], lab[:, 2]); wt = np.maximum(chroma - .015, 0) ** 1.6 + 1e-6
    strong = float(np.sort(chroma)[-max(1, len(chroma) // 50):].mean())      # the top 2%: is there color here at all
    rng = np.random.default_rng(seed); ab = lab[:, 1:]
    cen = [ab[rng.choice(len(ab), p=wt / wt.sum())]]
    while len(cen) < N:                                                       # k-means++ on hue and chroma, by weight
        d2 = np.min([((ab - c) ** 2).sum(1) for c in cen], 0) * wt; cen.append(ab[rng.choice(len(ab), p=d2 / d2.sum())])
    cen = np.array(cen)
    for _ in range(25):
        k = np.argmin(((ab[:, None] - cen[None]) ** 2).sum(2), 1)
        cen = np.array([np.average(ab[k == i], axis=0, weights=wt[k == i]) if (k == i).any() else cen[i] for i in range(N)])
    mass = np.array([wt[k == i].sum() for i in range(N)]); order = np.argsort(-mass)
    for i in range(N):                                                        # a color that hardly appears defers to the main one
        if mass[i] < mass.max() * .12: cen[i] = cen[i] * .3 + cen[order[0]] * .7
    spots = np.array([[.08, .12], [.92, .88], [.95, .1], [.05, .92], [.5, .02]])
    free = list(range(N)); L = np.array([.50, .43, .37, .31, .45])
    field = np.zeros((H, W, 3)); total = np.zeros((H, W, 1)); gy, gx = np.mgrid[0:H, 0:W]
    for rank, i in enumerate(order):
        home = np.average(pos[k == i], axis=0, weights=wt[k == i]) if (k == i).any() else np.array([.5, .5])
        s = min(free, key=lambda j: ((spots[j] - home) ** 2).sum()); free.remove(s)
        c = cen[i]; C = np.hypot(*c)
        if strong < .035: c = c * .5                                          # no color in the work: leave it gray
        else: c = fit(L[rank], c / max(C, 1e-6) * np.clip(C, .035, .11))
        d2 = ((gx / W - spots[s][0]) * 1.5) ** 2 + (gy / H - spots[s][1]) ** 2
        w = np.exp(-d2 / (2 * .4 ** 2))[..., None] * (.6 + .4 * (mass[i] / mass.max()) ** .5)
        field += w * np.array([L[rank], *c]); total += w
    out = to_rgb(field / total) + np.random.default_rng(1).uniform(-.5, .5, (H, W, 1))   # half a level of noise: no banding
    return Image.fromarray(out.round().clip(0, 255).astype('uint8')), strong, .25 + .4 * float(lab[:, 0].mean())

only = set(sys.argv[1:]); page = src
for card in re.finditer(r'<a class="proj[^>]*>\s*<div class="media".*?</div>', src, re.S):
    t = card.group(0); slug = re.search(r'data-slug="([^"]+)"', t); slug = slug.group(1) if slug else 'bungees'
    if only and slug not in only: continue
    out = ROOT / 'stage' / slug / 'ground.jpg'; files = []
    for u in re.findall(r'(?:src|poster)="(/[^"?]+)', t):
        f = ROOT / u.lstrip('/')
        if f.exists() and f not in files: files.append(f)
    im, strong, go = ground(files, 7)
    out.parent.mkdir(parents=True, exist_ok=True); im.save(out, quality=90, subsampling=0)
    new, n = re.subn(r'(--ground:url\([^)]*\))(?:;--go:[\d.]+)?', rf'\g<1>;--go:{go:.2f}', t)
    assert n == 1, slug
    page = page.replace(t, new)
    print(f'{slug:28} {len(files)} sources  opacity {go:.2f}  color {strong:.3f}  {out.stat().st_size / 1024:.1f} KB')
(ROOT / 'index.html').write_text(page)
