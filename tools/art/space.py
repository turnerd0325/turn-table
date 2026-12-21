"""Deep-space backdrop: real-looking star field with the Milky Way band and dust lanes. 940 x 880."""
import numpy as np, sys
from common import *
H, W = 880, 940
y, x = np.mgrid[0:H, 0:W].astype(float)
R = rng(5)
# Milky Way: a tilted band, brighter toward its middle, cut by dark dust lanes
ang = np.radians(-30); cx, cy = W * .42, H * .55
d = (-(x - cx) * np.sin(ang) + (y - cy) * np.cos(ang))
band = np.exp(-(d / 150) ** 2)
glow = fbm(H, W, 6, 6, 3) * band
dust = ridged(H, W, 5, 5, 9)
lanes = np.clip((dust - .55) * 3, 0, 1) * np.exp(-(d / 70) ** 2)
mw = np.clip(glow * 1.4 - lanes * .7, 0, 1)
base = np.dstack([np.full((H, W), .012), np.full((H, W), .02), np.full((H, W), .055)])
tint = np.dstack([.55 + .2 * fbm(H, W, 4, 3, 21), .55 + .1 * fbm(H, W, 4, 3, 22), .75 + .15 * fbm(H, W, 4, 3, 23)])
img = base + tint * mw[..., None] * .4
# faint nebula clouds
neb = np.clip(fbm(H, W, 3, 5, 41) - .55, 0, 1) * 1.6
img += np.dstack([neb * .05, neb * .02, neb * .07])
# stars: many faint, few bright, denser in the band, with soft glows on the brightest
star = np.zeros((H, W)); col = np.zeros((H, W, 3))
n = 6500
sx = R.uniform(0, W, n); sy = R.uniform(0, H, n)
keep = R.random(n) < (.35 + .65 * np.exp(-((-(sx - cx) * np.sin(ang) + (sy - cy) * np.cos(ang)) / 160) ** 2))
sx, sy = sx[keep], sy[keep]
mag = R.random(len(sx)) ** 11
palette = np.array([[1, .85, .7], [1, .95, .9], [1, 1, 1], [.85, .9, 1], [.75, .85, 1]])
for X, Y, m in zip(sx, sy, mag):
    c = palette[R.integers(0, 5)]
    xi, yi = int(X), int(Y)
    rr = 1 + int(m * 4)
    k = 3 + rr * 8
    x0, x1, y0, y1 = max(0, xi - k), min(W, xi + k + 1), max(0, yi - k), min(H, yi + k + 1)
    gx, gy = np.meshgrid(np.arange(x0, x1), np.arange(y0, y1))
    dd = (gx - X) ** 2 + (gy - Y) ** 2
    b = (.2 + m * 2.4) * np.exp(-dd / (2 * (.5 + m * 1.1) ** 2)) + (m > .35) * m * .12 * np.exp(-dd / (2 * (rr * 2.4) ** 2))
    col[y0:y1, x0:x1] += b[..., None] * c
img += col
save(np.clip(img, 0, 1), sys.argv[1], q=80)
