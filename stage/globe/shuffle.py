"""Where each atlas tile sits on the globe. Run after build-atlas.py, or alone to reshuffle:
python3 stage/globe/shuffle.py [seed]. Writes `order` into atlas.json: position k holds tile order[k].
Tiles of one project repel each other, and so do tiles of like brightness, so no project forms a
band and the white screens never pool. Then bump ?v= on atlas.json in index.html."""
import json, math, os, sys
import numpy as np
from PIL import Image
here = os.path.dirname(os.path.abspath(__file__))
f = os.path.join(here, 'atlas.json'); A = json.load(open(f)); N = len(A['slugs'])
rng = np.random.default_rng(int(sys.argv[1]) if len(sys.argv) > 1 else 29)
im = np.asarray(Image.open(os.path.join(here, 'atlas.webp')).convert('L'), float) / 255
L = np.array([im[y:y+h, x:x+w].mean() for x, y, w, h in (r[:4] for r in A['rects'])]); z = (L - L.mean()) / L.std()
slug = np.unique(A['slugs'], return_inverse=True)[1]
ga = math.pi * (3 - math.sqrt(5)); k = np.arange(N); y = 1 - 2 * (k + .5) / N; r = np.sqrt(1 - y * y)
P = np.c_[r * np.sin(k * ga), y, r * np.cos(k * ga)]
D = 1 / (((P[:, None] - P[None]) ** 2).sum(-1) + 1e-9) ** 1.5; np.fill_diagonal(D, 0); D /= D.max()
C = (slug[:, None] == slug[None]) * 1.0 + .35 * np.outer(z, z); np.fill_diagonal(C, 0)
o = rng.permutation(N); cost = lambda o: (D * C[np.ix_(o, o)]).sum() / 2
e = cost(o); start = cost(np.arange(N)); T = 2.0
for i in range(120000):
    a, b = rng.integers(N, size=2)
    if a == b: continue
    oa, ob = o[a], o[b]; d = (D[a] - D[b]) @ (C[ob][o] - C[oa][o])
    d += 2 * D[a, b] * C[oa, ob]   # the pair's own term cancels
    if d < 0 or rng.random() < math.exp(-d / T): o[a], o[b] = ob, oa
    T = max(.002, T * .9999)
near = np.argsort(-D, 1)[:, :6]
same = lambda o: float(np.mean(slug[o][near] == slug[o][:, None]))
print('energy: project order %.1f, now %.1f; neighbors from the same project: %.0f%% -> %.0f%%' % (start, cost(o), 100 * same(np.arange(N)), 100 * same(o)))
A['order'] = [int(x) for x in o]; assert sorted(A['order']) == list(range(N))
json.dump(A, open(f, 'w'), separators=(',', ':'), ensure_ascii=False)
