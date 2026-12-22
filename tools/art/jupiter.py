"""Jupiter: cloud belts and zones with turbulent edges and the Great Red Spot. 256 x 256, transparent."""
import numpy as np, sys
from common import *
N = 512; y, x = np.mgrid[-1:1:N * 1j, -1:1:N * 1j]; r2 = x * x + y * y; disc = r2 <= 1
z = np.sqrt(np.clip(1 - r2, 0, 1)); lat = np.arcsin(np.clip(y, -1, 1)); lon = np.arctan2(x, np.maximum(z, 1e-6))
turb = fbm(N, N, 8, 5, 3); sw = (fbm(N, N, 4, 3, 5) - .5) * .25
v = lat + (turb - .5) * .09 + sw * np.cos(lat * 6) * .3
bands = [(-1.6, (196, 170, 140)), (-1.1, (180, 150, 120)), (-.75, (214, 190, 160)), (-.5, (160, 112, 80)), (-.3, (230, 214, 190)), (-.08, (204, 170, 130)),
         (.1, (236, 222, 200)), (.28, (168, 118, 84)), (.46, (222, 200, 172)), (.7, (176, 140, 110)), (1.0, (204, 184, 160)), (1.6, (170, 150, 130))]
col = ramp(v, bands)
fine = fbm(N, N, 30, 3, 9); col *= (.9 + fine[..., None] * .2)
# Great Red Spot
gx, gy = .3, .36; d = ((x - gx) / .2) ** 2 + ((y - gy) / .11) ** 2
spot = np.clip(1.2 - d, 0, 1) ** .8
col = col * (1 - spot[..., None] * .7) + np.array([.72, .36, .24]) * spot[..., None] * .7
light = (.25 + .75 * np.clip(z, 0, 1) ** .5)          # limb darkening
col *= light[..., None]
alpha = np.clip((1 - np.sqrt(r2)) * N / 2.2, 0, 1) * disc
save(np.clip(col, 0, 1), sys.argv[1], alpha=alpha, q=84, size=(256, 256))
