"""Crash Lab backdrop: an indoor crash-test hall. Concrete wall panels lit by ceiling light bars,
a polished concrete floor that reflects the lights, a yellow safety line. 1520 x 840 (2x the 760 x 420 board).
Wall / floor seam at y = 301 (board units)."""
import numpy as np, sys
from common import *
S = 2; W, H = 760 * S, 420 * S; FL = 301 * S
y, x = np.mgrid[0:H, 0:W].astype(float)
# --- wall: concrete, stains, panel seams, tie holes
c1 = fbm(H, W, 6, 6, 3); c2 = fbm(H, W, 40, 3, 5); st = fbm(H, W, 3, 4, 7)
wall = .26 + (c1 - .5) * .12 + (c2 - .5) * .06 - np.clip(st - .6, 0, 1) * .25
streak = blur(np.clip(fbm(H, W, 30, 2, 9) - .7, 0, 1), 1) ; streak = blur(np.repeat(streak[:1 + H // 40], 40, 0)[:H], 6)
wall -= streak * .1
lights = [48 + i * 84 for i in range(9)]
light = np.zeros((H, W))
for lx in lights:
    dx = (x - lx * S) / (110 * S); dy = (y - 30 * S) / (250 * S)
    light += np.exp(-(dx * dx * 1.6 + dy * dy) * 2.4)
light = .38 + light * .95
wallc = np.dstack([wall * 1.0, wall * 1.03, wall * 1.1]) * light[..., None]
seam = np.zeros((H, W))
for i in range(8):
    sx = (95 + i * 95) * S; seam += np.exp(-((x - sx) / 1.6) ** 2) - .5 * np.exp(-((x - sx - 3) / 1.6) ** 2)
seam += np.exp(-((y - 172 * S) / 1.6) ** 2) - .5 * np.exp(-((y - 175 * S) / 1.6) ** 2)
wallc *= (1 - np.clip(seam, 0, 1)[..., None] * .55); wallc += np.clip(-seam, 0, 1)[..., None] * .04
for i in range(9):
    for yy in (70, 230):
        cx, cy = (47 + i * 95) * S, yy * S; d = (x - cx) ** 2 + (y - cy) ** 2
        wallc *= (1 - .55 * np.exp(-d / (2 * 2.6 ** 2)))[..., None]
# --- ceiling + light bars
ceil = y < 40 * S
wallc[ceil] = np.array([.06, .07, .09]) * (1 + (c2[ceil, None] - .5) * .3)
bars = np.zeros((H, W))
for lx in lights:
    m = (np.abs(x - lx * S) < 28 * S) & (np.abs(y - 26.5 * S) < 4.5 * S); bars[m] = 1
glow = blur(bars, 10 * S) * 2.2 + blur(bars, 3 * S) * 1.2
wallc = wallc + np.dstack([glow, glow * .97, glow * .86]) * .5
wallc[bars > 0] = [1, .99, .93]
# --- floor: polished concrete, reflections of the lights, worn tyre lanes
fy = (y - FL) / (H - FL)
fl = .3 + (fbm(H, W, 8, 5, 21) - .5) * .1 + (fbm(H, W, 60, 2, 23) - .5) * .05
fl = fl * (.9 - fy * .25)
refl = np.zeros((H, W))
for lx in lights:
    refl += np.exp(-((x - lx * S) / (18 * S)) ** 2) * np.exp(-fy * 1.8) * (.8 + .4 * fbm(H, W, 30, 2, 41))
lanes = np.exp(-((y - 352 * S) / (14 * S)) ** 2) * .05 + np.exp(-((y - 392 * S) / (12 * S)) ** 2) * .04
floorc = np.dstack([fl, fl * 1.01, fl * 1.05]) * (1 - lanes[..., None]) + np.dstack([refl, refl * .97, refl * .88]) * .34
# skirting shadow where the floor meets the wall, yellow line, lane marks
floorc *= (1 - .5 * np.exp(-(y - FL) / (8 * S)))[..., None]
ylin = (np.abs(y - 352.5 * S) < 2.5 * S)
floorc[ylin] = floorc[ylin] * .3 + np.array([.85, .68, .16]) * .7 * (.8 + fbm(H, W, 60, 2, 31)[ylin, None] * .4)
img = np.where((y < FL)[..., None], wallc, floorc)
# soft vignette
v = ((x / W - .5) ** 2 + (y / H - .45) ** 2); img *= (1 - np.clip(v - .12, 0, 1) * .9)[..., None]
img += (fbm(H, W, 200, 1, 99)[..., None] - .5) * .02
save(np.clip(img, 0, 1), sys.argv[1], q=80)
