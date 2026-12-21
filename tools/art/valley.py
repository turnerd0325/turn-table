"""Hazard HQ, Flood history: an aerial view of the river valley with real relief shading and real
contour lines (every 20 m) from a height map that matches each zone's height in the game.
1520 x 840 (2x the 760 x 420 board)."""
import numpy as np, sys
from common import *
S = 2; W, H = 760 * S, 420 * S
y, x = np.mgrid[0:H, 0:W].astype(float) / S
# river: the game's curve M-10 402 Q180 372 360 390 T760 370
def qb(p0, p1, p2, n=200):
    t = np.linspace(0, 1, n)[:, None]; return (1 - t) ** 2 * p0 + 2 * (1 - t) * t * p1 + t * t * p2
riv = np.vstack([qb(np.array([-10, 402]), np.array([180, 372]), np.array([360, 390])), qb(np.array([360, 390]), np.array([540, 408]), np.array([770, 370]))])
ry = np.interp(x[0], riv[:, 0], riv[:, 1])
dr = np.abs(y - ry[None, :])                       # distance (board px) from the river line, vertically
# height in metres
hgt = 2 + np.clip(ry[None, :] - y, 0, None) * .05
def hill(cx, cy, rx, ry_, top):
    return top * np.exp(-(((x - cx) / rx) ** 2 + ((y - cy) / ry_) ** 2))
hgt += hill(170, 128, 105, 75, 112) + hill(360, 118, 95, 60, 52) + hill(575, 112, 140, 48, 84) + hill(470, 70, 60, 40, 30)
hgt += (fbm(H, W, 5, 5, 3) - .5) * 14 * np.clip((ry[None, :] - y - 60) / 120, 0, 1)
hgt += (fbm(H, W, 14, 3, 5) - .5) * 2.2
hgt = np.maximum(hgt, .3) - 2.6 * np.exp(-(dr / 9) ** 2)
water = dr < 11.5
bank = (dr >= 11.5) & (dr < 15.5)
# land cover
n1 = fbm(H, W, 10, 5, 11); n2 = fbm(H, W, 40, 3, 13); canopy = fbm(H, W, 90, 2, 15)
meadow = np.dstack([.42 + n1 * .1, .55 + n1 * .1, .26 + n2 * .05])
forest = np.dstack([.12 + canopy * .12, .26 + canopy * .16, .1 + canopy * .06])
patch = fbm(H, W, 16, 4, 19)
forestness = np.clip(((hgt - 30) / 30 + (patch - .5) * 2.4) * 2.5, 0, 1)
pts = np.zeros((H, W)); Rr = rng(23); k = 60000
py_, px_ = Rr.integers(0, H, k), Rr.integers(0, W, k); pts[py_, px_] = Rr.uniform(.6, 1.4, k)   # single tree crowns
crown = np.clip(blur(pts, 3.2) * 9, 0, 1); shad = np.clip(blur(np.roll(np.roll(pts, 3, 0), 3, 1), 3.2) * 9, 0, 1)
forest = forest * (.55 + crown[..., None] * .75 - shad[..., None] * .25)
img = meadow * (1 - forestness[..., None]) + forest * forestness[..., None]
# farm fields (zone E) and small fields near the mill: patchwork with crop rows
R = rng(7)
for fx0, fy0, fx1, fy1, nx, ny in [(470, 190, 670, 280, 5, 3), (300, 220, 440, 280, 3, 2)]:
    cw, ch = (fx1 - fx0) / nx, (fy1 - fy0) / ny
    for i in range(nx):
        for j in range(ny):
            jx = R.uniform(-.25, .25) * cw; jy = R.uniform(-.2, .2) * ch
            m = (x >= fx0 + i * cw + 2.2 + (jx if i else 0)) & (x < fx0 + (i + 1) * cw - 2.2 + (jx if i < nx - 1 else 0)) & (y >= fy0 + j * ch + 2.2 + (jy if j else 0)) & (y < fy0 + (j + 1) * ch - 2.2 + (jy if j < ny - 1 else 0))
            m &= fbm(H, W, 30, 2, 5 + i + 7 * j) > .25
            c = [(.78, .68, .32), (.5, .62, .25), (.62, .5, .3), (.66, .7, .3), (.44, .55, .2)][R.integers(0, 5)]
            rows = .9 + .1 * np.sin((x if R.random() < .5 else y) * 2.6)
            img[m] = np.array(c) * rows[m, None] * (.92 + n2[m, None] * .16)
# marsh (zone H): olive reeds and pools
mzf = blur(((x > 446) & (x < 668) & (y > 306) & (y < 392)).astype(float), 26) * (fbm(H, W, 12, 3, 29) * .9 + .5)
mz = mzf > .55
pool = mz & (fbm(H, W, 22, 4, 17) > .63)
img[mz] = img[mz] * .55 + np.array([.38, .42, .2]) * .45
img[pool] = np.array([.2, .33, .35])
# town (zone C) and riverbank (zone D): yards, a road
town = ((x > 95) & (x < 280) & (y > 205) & (y < 290)) | ((x > 95) & (x < 420) & (y > 315) & (y < 360))
img[town] = img[town] * .8 + np.array([.55, .55, .45]) * .2
road = np.abs(y - (300 - (x - 90) * .05) - (fbm(H, W, 3, 2, 51) - .5) * 8) < 1.8
img[road & (x > 60) & (x < 700)] = [.46, .45, .42]
road2 = (np.abs(x - 200 - np.sin(y / 23) * 6) < 1.6) & (y > 150) & (y < 300); img[road2] = [.5, .48, .44]
# relief shading (sun from the north-west), then water on top
sh = hillshade(blur(hgt, 1.5), sun=(-1, -1.2, .9), scale=1.6)
img = img * (.35 + sh[..., None] * 1.0)
img[bank] = np.array([.72, .64, .45]) * (.85 + n2[bank, None] * .2)
dep = np.clip(1 - dr / 11.5, 0, 1)
wcol = np.dstack([.13 + .12 * (1 - dep), .38 + .1 * (1 - dep), .58 + .05 * (1 - dep)])
glint = np.clip((fbm(H, W, 50, 2, 21) - .7) * 4, 0, 1) * .12
img[water] = (wcol + glint[..., None])[water]
# real contour lines every 20 m (index line every 100 m)
lv = hgt / 20; fr = np.abs(lv - np.round(lv))
g = np.sqrt(sum(a ** 2 for a in np.gradient(lv))) * S
line = np.clip(1 - fr / (g * 1.1 + 1e-6), 0, 1) * (hgt > 10) * ~water
img = img * (1 - line[..., None] * .38) + np.array([.42, .3, .16]) * line[..., None] * .38
save(np.clip(img, 0, 1), sys.argv[1], q=80)
