"""The Moon disc for Moonwatch: craters, seas (maria) and rays, lit almost from the front (full Moon),
so the game's own day/night mask can darken any phase. 512 x 512, transparent outside the disc."""
import numpy as np, sys
from common import *

N = 768
y, x = np.mgrid[-1:1:N * 1j, -1:1:N * 1j]
r2 = x * x + y * y; disc = r2 <= 1
z = np.sqrt(np.clip(1 - r2, 0, 1))
lon = np.arctan2(x, np.maximum(z, 1e-6)); lat = np.arcsin(np.clip(y, -1, 1))
# map coordinates on the sphere (foreshortened toward the edge like the real Moon)
u = lon / (np.pi / 2); v = lat / (np.pi / 2)

R = rng(3)
hgt = np.zeros((N, N)); alb = np.zeros((N, N))
# craters: many small, few big (power law)
for i in range(2200):
    rr = .007 + .075 * R.random() ** 6
    cu, cv = R.uniform(-1.05, 1.05, 2)
    d = np.sqrt((u - cu) ** 2 + (v - cv) ** 2) / rr
    m = d < 2.6
    if not m.any(): continue
    dm = d[m]
    bowl = np.where(dm < 1, -(1 - dm ** 2) * .9, 0)
    rim = .55 * np.exp(-((dm - 1) / .18) ** 2)
    ej = np.where(dm > 1, .12 * np.exp(-(dm - 1) * 2.2), 0)
    hgt[m] += (bowl + rim + ej) * rr * 5.5
    alb[m] += np.where(dm < 1.25, .09 * (1 - dm / 1.25), 0) * (1 if rr < .02 else .5)
# seas: the Moon's real near-side maria, roughly where they are
MARIA_OLD = [(-.36, -.3, .3, .22, 20), (.04, -.44, .22, .15, -10), (.26, -.06, .19, .27, 15), (-.12, .14, .28, .2, 0), (.4, .34, .13, .11, 0), (-.47, .27, .11, .17, 30), (-.02, .42, .12, .08, 0), (-.62, -.05, .16, .3, 10), (.55, -.4, .1, .08, 0)]
MARIA = [(-.55, -.05, .32, .5, 15), (-.3, -.42, .26, .2, -10), (.12, -.36, .17, .15, 0), (.3, -.05, .2, .17, 20), (.62, -.32, .1, .12, 0), (.55, .18, .1, .2, 10), (.32, .36, .11, .09, 0), (-.32, .38, .14, .12, 0), (-.08, -.05, .12, .1, 0), (-.75, .32, .07, .12, 0)]
wx = (fbm(N, N, 3, 4, 71) - .5) * .28; wy = (fbm(N, N, 3, 4, 73) - .5) * .28
edge = fbm(N, N, 9, 5, 11)
mare = np.zeros((N, N))
for mx, my, a, b, rot in MARIA:
    t = np.radians(rot); dx = x + wx - mx; dy = y + wy - my
    px = dx * np.cos(t) + dy * np.sin(t); py = -dx * np.sin(t) + dy * np.cos(t)
    q = (px / (a * .95)) ** 2 + (py / (b * .95)) ** 2
    mare = np.maximum(mare, np.clip((1.05 - q - (edge - .5) * 1.2) * 2.4, 0, 1))
mare = blur(mare, 6) * (.7 + fbm(N, N, 10, 4, 91) * .5)
hgt *= (1 - mare * .75)
high = fbm(N, N, 5, 6, 21)
albedo = .72 + (high - .5) * .24 - mare * .3 + alb
# Tycho's rays (bottom) and Copernicus's (left of centre)
for tx, ty, n, L in [(-.12, .64, 22, 1.2), (-.3, -.05, 14, .45)]:
    ang = np.arctan2(y - ty, x - tx); dist = np.sqrt((x - tx) ** 2 + (y - ty) ** 2)
    rays = np.zeros((N, N))
    for k in range(n):
        a0 = R.uniform(-np.pi, np.pi); w = R.uniform(.03, .09)
        da = np.angle(np.exp(1j * (ang - a0)))
        rays += np.exp(-(da / w) ** 2) * np.exp(-dist / (L * R.uniform(.4, 1)))
    albedo += blur(np.clip(rays, 0, 1), 2) * .1 * (1 - mare * .5)
    albedo += .25 * np.exp(-(dist / .025) ** 2)
fine = fbm(N, N, 40, 3, 41)
albedo = np.clip(albedo + (fine - .5) * .08, .2, 1)
# light: almost from the viewer, a little from the upper left, so relief shows
gy, gx = np.gradient(blur(hgt, .8))
fade = np.clip(z, 0, 1) ** 1.2
nx = x - gx * 3.2 * fade; ny = y - gy * 3.2 * fade; nz = z.copy(); nn = np.sqrt(nx * nx + ny * ny + nz * nz) + 1e-9
nx, ny, nz = nx / nn, ny / nn, nz / nn
L = np.array([-.12, -.1, .99]); L /= np.linalg.norm(L)
mu0 = np.clip(nx * L[0] + ny * L[1] + nz * L[2], 0, 1); mu = np.clip(nz, 0.02, 1)
ls = mu0 / (mu0 + mu + 1e-6) * 2          # Lommel-Seeliger: the real Moon barely darkens at the edge
shade = .88 * ls + .12 * mu0
lum = np.clip(albedo * shade * 1.12, 0, 1)
lum = np.clip((lum - .12) / .88, 0, 1) ** 1.08
rgb = np.dstack([lum * 1.0, lum * .985, lum * .955])
alpha = np.clip((1 - np.sqrt(r2)) * N / 2.2, 0, 1) * disc
save(rgb, sys.argv[1], alpha=alpha, q=84, size=(512, 512))
