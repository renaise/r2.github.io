"""One GIF palette for the social card. Colorful pixels are weighted up, so the signature's fringe and
the posters keep their hue, and the page ground (#161718) is always an exact entry.
Also stops if any frame's brightness jumps from its neighbor's, which is what a flicker looks like.
Usage: python3 scripts/og-palette.py <frames dir> <out.png>"""
import glob
import sys
import numpy as np
from PIL import Image

frames, out = sys.argv[1:3]
fs = sorted(glob.glob(frames + '/f*.png'))
lum = np.array([np.array(Image.open(f).convert('L').resize((300, 158), Image.BOX)).mean() for f in fs])
jump = np.abs(np.roll(lum, -1) - lum)
print('largest brightness jump between frames: %.3f' % jump.max())
if jump.max() > .5:
    sys.exit('flicker at ' + fs[int(jump.argmax())])
a = np.concatenate([np.array(Image.open(f).convert('RGB').resize((600, 315))).reshape(-1, 3)
                    for f in fs[::max(1, len(fs) // 28)]]).astype(int)
im = Image.open(fs[0]).convert('RGB').resize((1200, 630))
sig = np.array(im)[265:365, 470:730].reshape(-1, 3).astype(int)
sat = lambda x: x.max(1) - x.min(1)
rng = np.random.default_rng(1)
pick = lambda x, n: x[rng.integers(0, len(x), n)]
s = np.concatenate([pick(a, 60000), pick(a[sat(a) > 40], 70000), pick(a[sat(a) > 90], 40000),
                    pick(sig[sat(sig) > 30], 50000)]).astype(np.uint8)
q = Image.fromarray(s.reshape(-1, 500, 3)).quantize(255, method=Image.Quantize.MEDIANCUT, kmeans=3)
p = np.array(q.getpalette()[:765]).reshape(-1, 3)
p = np.vstack([p, np.repeat([[22, 23, 24]], 256 - len(p), 0)])
Image.fromarray(p.reshape(16, 16, 3).astype(np.uint8)).save(out)
