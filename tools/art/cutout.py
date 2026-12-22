"""Cut an object out of a plain light studio background (AI product shots), trim, scale and save a
transparent WebP.  python3 cutout.py IN OUT WIDTH [--flip]"""
import sys, numpy as np
from PIL import Image
from common import blur
src, out, width = sys.argv[1], sys.argv[2], int(sys.argv[3])
im = Image.open(src).convert('RGB')
if '--flip' in sys.argv: im = im.transpose(Image.FLIP_LEFT_RIGHT)
a = np.asarray(im, float) / 255
# background colour = median of the border
b = np.concatenate([a[:4].reshape(-1, 3), a[-4:].reshape(-1, 3), a[:, :4].reshape(-1, 3), a[:, -4:].reshape(-1, 3)])
bg = np.median(b, 0)
d = np.sqrt(((a - bg) ** 2).sum(2))
m = np.clip((d - .035) / .06, 0, 1)
# flood from the border: only background connected to the edge is removed (keeps white paint inside)
from collections import deque
H, W = m.shape; seen = np.zeros((H, W), bool); q = deque()
for y in range(H):
    for x in (0, W - 1): q.append((y, x))
for x in range(W):
    for y in (0, H - 1): q.append((y, x))
while q:
    y, x = q.popleft()
    if seen[y, x] or m[y, x] > .5: continue
    seen[y, x] = True
    if y > 0: q.append((y - 1, x))
    if y < H - 1: q.append((y + 1, x))
    if x > 0: q.append((y, x - 1))
    if x < W - 1: q.append((y, x + 1))
alpha = np.where(seen, m, 1.0)
# keep only the biggest solid piece (drops the generator's corner badge and specks)
solid = alpha > .5; lab = np.zeros((H, W), np.int32); best = (0, 0); n = 0
for sy in range(0, H, 6):
    for sx in range(0, W, 6):
        if solid[sy, sx] and not lab[sy, sx]:
            n += 1; cnt = 0; q = deque([(sy, sx)]); lab[sy, sx] = n
            while q:
                y, x = q.popleft(); cnt += 1
                for yy, xx in ((y - 1, x), (y + 1, x), (y, x - 1), (y, x + 1)):
                    if 0 <= yy < H and 0 <= xx < W and solid[yy, xx] and not lab[yy, xx]: lab[yy, xx] = n; q.append((yy, xx))
            if cnt > best[0]: best = (cnt, n)
keep = blur((lab == best[1]).astype(float), 2) > .02
alpha = alpha * keep
if '--ground' in sys.argv:      # objects that stand on the floor: cut away the studio floor shadow under the tyres
    lum = a.mean(2); dark = (lum < .22) & (alpha > .5)
    rows = np.where(dark.sum(1) > 3)[0]
    if len(rows):
        bot = rows.max(); alpha[bot + 2:] = 0
        top = int(bot - (bot - np.where(alpha.max(1) > .5)[0].min()) * .2)
        sat = a.max(2) - a.min(2); var = blur((lum - blur(lum, 3)) ** 2, 3)
        floor = (lum > .7) & (sat < .07) & (var < .0015); floor[:top] = False
        alpha = alpha * (1 - blur(floor.astype(float), 1.2))
alpha = np.clip(blur(alpha, 1.0) * 1.15 - .08, 0, 1)
ys, xs = np.where(alpha > .5); y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
rgba = np.dstack([a, alpha])[y0:y1, x0:x1]
o = Image.fromarray((rgba * 255).astype(np.uint8), 'RGBA')
o = o.resize((width, round(o.height * width / o.width)), Image.LANCZOS)
o.save(out, 'WEBP', quality=86, method=6)
import os; print(out, o.size, os.path.getsize(out) // 1024, 'KB')
