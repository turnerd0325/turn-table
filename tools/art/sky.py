"""Daytime sky with soft cumulus clouds, and a band of far hills on a transparent background.
python3 tools/art/sky.py  ->  play/art/sky-day.webp (1200 x 600), play/art/hills-far.webp (1200 x 220, alpha)
The sky goes behind any outdoor board; the hills band can sit at whatever height a board's horizon is."""
import os, sys
import numpy as np
sys.path.insert(0, os.path.dirname(__file__))
from common import fbm, ridged, blur, ramp, save, rng

OUT = os.path.join(os.path.dirname(__file__), '..', '..', 'play', 'art')
W, H = 1200, 600

def sky():
    y = np.linspace(0, 1, H)[:, None] * np.ones((1, W))
    base = ramp(y, [(0, (52, 112, 186)), (.45, (96, 156, 214)), (.8, (160, 200, 232)), (1, (214, 232, 244))])
    # cumulus: a few soft blobs shaped by noise, flat-ish bottoms, lit from the upper right
    n = fbm(H, W, 7, 6, 3, tile=False); big = fbm(H, W, 3, 3, 4, tile=False)
    band = np.exp(-((y - .3) / .18) ** 2) * .9 + np.exp(-((y - .62) / .1) ** 2) * .55
    d = np.clip((n * .7 + big * .6) * band - .52, 0, 1) * 4.5
    d *= np.clip((y - .08) * 6, 0, 1)
    d = np.clip(d, 0, 1); dens = blur(d, 1.5)
    sh = np.clip(dens - np.roll(blur(d, 6), -8, axis=0) * .9 + np.roll(blur(d, 4), 6, axis=1) * .0, -1, 1)
    lit = np.clip(.78 + .5 * (np.roll(dens, 7, axis=0) - dens) * -1 + .25 * (1 - y), 0, 1)
    cw = ramp(lit, [(0, (150, 164, 184)), (.6, (214, 222, 232)), (.85, (244, 246, 250)), (1, (255, 255, 255))])
    a = np.clip(dens ** .8, 0, 1)[..., None] * .95
    return base * (1 - a) + cw * a

def hills():
    h = 220; x = np.arange(W)
    yy = np.arange(h)[:, None]; haze = np.array((190, 214, 234)) / 255
    out = np.ones((h, W, 3)) * haze; alpha = np.zeros((h, W))
    layers = [(78, 46, 11, (138, 164, 190), .58), (118, 30, 12, (104, 136, 116), .3), (156, 20, 13, (66, 100, 58), 0)]
    for top, amp, seed, col, hz in layers:
        r = rng(seed); prof = np.zeros(W)
        for k, a in ((2, 1), (5, .55), (11, .25), (29, .08)):
            prof += a * np.sin(x / W * k * 2 * np.pi + r.random() * 6.3)
        prof = top - prof / 1.9 * amp
        m = yy >= prof[None, :]
        if hz == 0:   # nearest ridge: a forest of small rounded crowns
            n = fbm(h, W, 140, 3, 77, tile=False); crown = np.clip((n - .5) * 2.4 + .5, 0, 1)
            t = (.72 + .4 * crown) * (1 - .25 * np.clip((yy - prof[None, :]) / 60, 0, 1))
        else:
            n = fbm(h, W, 40, 4, seed + 5, tile=False); t = .9 + (n - .5) * .25
        c = np.array(col)[None, None, :] / 255 * t[..., None]
        c = c * (1 - hz) + haze * hz
        out = np.where(m[..., None], c, out); alpha = np.where(m, 1.0, alpha)
    return out, blur(alpha, .7)

if __name__ == '__main__':
    save(sky(), os.path.join(OUT, 'sky-day.webp'), q=78)
    rgb, a = hills(); save(rgb, os.path.join(OUT, 'hills-far.webp'), alpha=a, q=80)
