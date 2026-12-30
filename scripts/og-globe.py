"""Social card frames (2026-12-30, Renaise): her signature small at the center of a dense globe of project
images, dimmed from the middle out, one turn in 28s. Same tiles, layout and camera as the homepage globe
(index.html, .g3), drawn here because Chrome drops parts of a 3D scene this dense and the loop flickers.

Usage: python3 scripts/og-globe.py <signature.png> <out dir> [frame]   (scripts/og-globe.mjs runs it)"""
import json
import math
import sys
from multiprocessing import Pool
import numpy as np
from PIL import Image

W, H, SS = 1200, 630, 2          # card size; drawn at twice that, then reduced
FRAMES = 560                     # 20 a second for 28s
DENSE, TILE = 3, .84             # times the site's tiles; how much of its slot each one fills
GROUND = np.array([22, 23, 24], np.float32)
DIM = ([0, 100, 190, 265], [.06, .09, .32, .62])   # px from the center -> how much of the globe shows
SKIP = 'maestro/references/'     # logos collected as references: on a card they read as clients
SIG_H = 72

A = json.load(open('stage/globe/atlas.json'))
order = [i for i in (A.get('order') or range(len(A['slugs']))) if not A['src'][i].startswith(SKIP)]
N0, N = len(order), len(order) * DENSE
R = .78 * 320
SW = R * math.sqrt(4 * math.pi / N) * TILE
TW, TH = A['rects'][0][2:]
SH = SW * TH / TW
PER, ROTX = 3.2 * R, -.12
TX = 120
TY = round(TX * TH / TW)

atlas = Image.open('stage/globe/atlas.webp').convert('RGBA')
tex = {i: atlas.crop((x, y, x + w, y + h)).resize((TX, TY), Image.LANCZOS) for i in order for x, y, w, h in [A['rects'][i]]}
sig = Image.open(sys.argv[1]).convert('RGBA')


def rx(p, a):
    c, s = math.cos(a), math.sin(a)
    return np.stack([p[..., 0], p[..., 1] * c - p[..., 2] * s, p[..., 1] * s + p[..., 2] * c], -1)


def ry(p, a):
    c, s = math.cos(a), math.sin(a)
    return np.stack([p[..., 0] * c + p[..., 2] * s, p[..., 1], -p[..., 0] * s + p[..., 2] * c], -1)


tiles = []
for k in range(N):
    lat, lon = math.asin(1 - 2 * (k + .5) / N), (k * math.pi * (3 - math.sqrt(5))) % (2 * math.pi)
    quad = np.array([[-SW / 2, -SH / 2, R], [SW / 2, -SH / 2, R], [SW / 2, SH / 2, R], [-SW / 2, SH / 2, R], [0, 0, 1]])
    tiles.append((ry(rx(quad, -lat), lon), order[k % N0]))

yy, xx = np.mgrid[0:H, 0:W]
show = np.interp(np.hypot(xx + .5 - W / 2, yy + .5 - H / 2), *DIM)[..., None].astype(np.float32)


def draw(f):
    im = Image.new('RGB', (W * SS, H * SS), (22, 23, 24))
    for pts, t in tiles:
        q = rx(ry(pts, f / FRAMES * 2 * math.pi), ROTX)
        n, c = q[4], q[:4]
        if n @ (np.array([0, 0, PER]) - c.mean(0)) <= 0 or n[2] <= 0:
            continue
        s = PER / (PER - c[:, 2]) * SS
        px, py = c[:, 0] * s + W * SS / 2, c[:, 1] * s + H * SS / 2
        x0, y0, x1, y1 = int(px.min()) - 1, int(py.min()) - 1, int(px.max()) + 2, int(py.max()) + 2
        u, v = px - x0, py - y0
        m, b = [], []
        for X, Y, a, d in zip(u, v, (0, TX, TX, 0), (0, 0, TY, TY)):
            m += [[X, Y, 1, 0, 0, 0, -a * X, -a * Y], [0, 0, 0, X, Y, 1, -d * X, -d * Y]]
            b += [a, d]
        try:
            co = np.linalg.solve(np.array(m), np.array(b))
        except np.linalg.LinAlgError:
            continue
        p = tex[t].transform((x1 - x0, y1 - y0), Image.PERSPECTIVE, co, Image.BICUBIC)
        k = min(1, n[2] * 3)
        im.paste(p.convert('RGB'), (x0, y0), p.getchannel('A').point(lambda v: int(v * k)))
    a = np.asarray(im.resize((W, H), Image.BOX), np.float32)
    out = Image.fromarray((GROUND + (a - GROUND) * show + .5).clip(0, 255).astype(np.uint8))
    s = sig.resize((round(sig.width * (SIG_H * 2) / sig.height), SIG_H * 2), Image.LANCZOS)   # the still carries equal padding: ink is half its height
    out.paste(s, ((W - s.width) // 2, (H - s.height) // 2), s)
    out.save(f'{sys.argv[2]}/f{f:04d}.png', compress_level=1)


if __name__ == '__main__':
    if len(sys.argv) > 3:
        draw(int(sys.argv[3]))
    else:
        with Pool(4) as p:
            p.map(draw, range(FRAMES), chunksize=10)
