"""Key an object shown over pure green (#00ff00) into a transparent WebP, keep the biggest piece,
trim and scale.  python3 greenkey.py IN OUT WIDTH [--flip]"""
import sys, numpy as np
from collections import deque
from PIL import Image
from common import blur
im = Image.open(sys.argv[1]).convert('RGB')
if '--flip' in sys.argv: im = im.transpose(Image.FLIP_LEFT_RIGHT)
a = np.asarray(im, float) / 255; H, W, _ = a.shape
r, g, b = a[..., 0], a[..., 1], a[..., 2]
key = g - np.maximum(r, b)                       # how green a pixel is
gk = np.median(key[:6, :6])
alpha = np.clip(1 - (key - .08) / max(gk - .2, .1), 0, 1)
# despill: pull green back to the other channels at soft edges
a[..., 1] = np.minimum(g, np.maximum(r, b) + .04)
solid = alpha > .5; lab = np.zeros((H, W), np.int32); best = (0, 0); n = 0
for sy in range(0, H, 5):
    for sx in range(0, W, 5):
        if solid[sy, sx] and not lab[sy, sx]:
            n += 1; cnt = 0; q = deque([(sy, sx)]); lab[sy, sx] = n
            while q:
                y, x = q.popleft(); cnt += 1
                for yy, xx in ((y - 1, x), (y + 1, x), (y, x - 1), (y, x + 1)):
                    if 0 <= yy < H and 0 <= xx < W and solid[yy, xx] and not lab[yy, xx]: lab[yy, xx] = n; q.append((yy, xx))
            if cnt > best[0]: best = (cnt, n)
alpha *= blur((lab == best[1]).astype(float), 2) > .02
ys, xs = np.where(alpha > .3); y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
o = Image.fromarray((np.dstack([a, alpha])[y0:y1, x0:x1] * 255).astype(np.uint8), 'RGBA')
w = int(sys.argv[3]); o = o.resize((w, round(o.height * w / o.width)), Image.LANCZOS)
o.save(sys.argv[2], 'WEBP', quality=86, method=6)
import os; print(sys.argv[2], o.size, os.path.getsize(sys.argv[2]) // 1024, 'KB')
