"""Hazard HQ, Volcano watch: a stratovolcano at dusk above the valley towns. Cone outline matches the
game's path M10 372 L190 150 q26-12 52 0 L420 372 (crater at x 190..242). 1520 x 840 (2x)."""
import numpy as np, sys
from common import *
S = 2; W, H = 760 * S, 420 * S
y, x = np.mgrid[0:H, 0:W].astype(float) / S
t = y / 420
sky = ramp(t, [(0, (26, 30, 66)), (.35, (70, 62, 112)), (.62, (190, 112, 104)), (.86, (238, 168, 118)), (1, (246, 196, 140))])
cl = np.clip((fbm(H, W, 4, 5, 3) - .52) * 3, 0, 1) * np.exp(-((t - .3) / .18) ** 2)
sky = sky * (1 - cl[..., None] * .35) + np.array([.95, .62, .55]) * cl[..., None] * .3
img = sky.copy()
# far ridge, hazy
fr = 300 + (fbm(1, W, 6, 4, 7)[0] - .5) * 60
far = y > fr[None, :]
img[far] = img[far] * .35 + np.array([.36, .3, .4]) * .65
# the cone
ax, ay = 216, 146
left = 10 + (x * 0); 
dy = np.clip(y - 150, 0, None)
en = (fbm(H, W, 22, 4, 31) - .5) * (4 + dy * .12)
hw = 24 + (dy / 222) ** 1.45 * 205 + en + 18 * np.exp(-((y - 300) / 40) ** 2) * (x > ax)   # concave profile, a shoulder on the right
rim = 150 + (np.abs(x - ax) < 26) * (-4 * (1 - ((x - ax) / 26) ** 2))
cone = (np.abs(x - ax) <= hw) & (y >= rim) & (y <= 380)
u = (x - ax) / np.maximum(y - ay + 8, 1)                   # direction away from the summit
dist = np.sqrt((x - ax) ** 2 + (y - ay) ** 2)
g1 = value_noise(H, W, 1, 1)  # placeholder to keep shapes
nn = np.zeros((H, W))
for k, (f, a) in enumerate([(40, .5), (90, .3), (200, .2)]):
    ph = rng(11 + k).uniform(0, 6.3, 64)
    acc = np.zeros((H, W))
    for j in range(8): acc += np.sin(u * f * (1 + j * .37) + ph[j] + dist * .01 * j) / (j + 1)
    nn += acc * a
gully = np.clip(nn * .35 + .5, 0, 1)
rock = fbm(H, W, 30, 4, 13)
rid = ridged(H, W, 9, 4, 41)
lit = np.clip(.62 - u * .55 + (gully - .5) * .25, .12, 1)                          # light from the west, low sun
base = np.dstack([.34 + rock * .12, .27 + rock * .09, .23 + rock * .08])
conec = base * (lit * (.55 + gully * .5 + rid * .3))[..., None]
# lava/ash staining near the top, vegetation creeping up the lower slopes
top = np.clip(1 - (y - 150) / 70, 0, 1); conec = conec * (1 - top[..., None] * .35) + np.array([.16, .1, .09]) * top[..., None] * .35
veg = np.clip((y - 300) / 60 + (fbm(H, W, 20, 3, 17) - .5) * 1.4, 0, 1)
conec = conec * (1 - veg[..., None] * .7) + np.array([.17, .24, .12]) * (lit * (.7 + gully * .4))[..., None] * veg[..., None] * .7
img[cone] = conec[cone]
# crater glow
cg = np.exp(-(((x - ax) / 24) ** 2 + ((y - 151) / 6) ** 2))
img += np.dstack([cg * .9, cg * .38, cg * .08])
# rim light along the left edge of the cone (sunset)
edge = cone & ~np.roll(cone, 3 * S, 1)
img[edge] = img[edge] * .6 + np.array([.9, .58, .4]) * .4
# valley floor and forest edge
gnd = y > 372
grass = fbm(H, W, 60, 3, 21)
fields = fbm(H, W, 8, 3, 25)
img[gnd] = (np.dstack([.2 + grass * .1 + fields * .06, .3 + grass * .1, .13 + grass * .05]) * (.75 + fields[..., None] * .35) * (1 - (y[..., None] - 372) / 120 * .45))[gnd]
treeline = (y > 360 + (fbm(1, W, 40, 3, 23)[0][None, :] - .5) * 20) & (y < 376) & ~cone
img[treeline] = np.array([.1, .14, .1])
img = img * (1 - np.clip(((x / 760 - .4) ** 2 + (y / 420 - .5) ** 2) - .15, 0, 1)[..., None] * .8)
save(np.clip(img, 0, 1), sys.argv[1], q=80)
