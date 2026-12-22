"""Tileable photo-like rock textures (256 x 256) for the Earth games' cliffs and cutaways.
python3 tools/art/rocktex.py  ->  play/art/rock-<kind>.webp
Each texture is a height field lit from the upper left, coloured by the rock's own ramp,
so bedding, grains and pebbles read as real relief rather than flat dots."""
import os, sys
import numpy as np
sys.path.insert(0, os.path.dirname(__file__))
from common import rng, fbm, ridged, ramp, save

N = 256
OUT = os.path.join(os.path.dirname(__file__), '..', '..', 'play', 'art')

def wblur(a, s):
    """Gaussian blur with wrap-around edges, so the tile stays seamless."""
    f = np.fft.fftfreq(a.shape[0])[:, None] ** 2 + np.fft.fftfreq(a.shape[1])[None, :] ** 2
    return np.real(np.fft.ifft2(np.fft.fft2(a) * np.exp(-2 * (np.pi * s) ** 2 * f)))

def shade(h, k=3.0, sun=(-1, -1.3, 1.2)):
    gy = (np.roll(h, -1, 0) - np.roll(h, 1, 0)) * .5 * k; gx = (np.roll(h, -1, 1) - np.roll(h, 1, 1)) * .5 * k
    n = np.dstack([-gx, -gy, np.ones_like(h)]); n /= np.linalg.norm(n, axis=2, keepdims=True)
    s = np.array(sun, float); s /= np.linalg.norm(s)
    return np.clip((n * s).sum(2), 0, 1)

def speck(seed, amt):
    return (rng(seed).random((N, N)) - .5) * amt

def lit(col, h, k=3.0, amb=.55, gain=.62):
    L = shade(h, k); return np.clip(col * (amb + gain * L)[..., None], 0, 1)

yy, xx = np.mgrid[0:N, 0:N] / N

def band(freq, seed, wob=.04, cells=3):
    """Horizontal bedding that wobbles a little, as an array of phases 0..1 (seamless)."""
    w = fbm(N, N, cells, 3, seed) - .5
    return (yy * freq + w * wob) % 1.0

def sand():
    v = fbm(N, N, 6, 6, 11); g = speck(12, .3) + wblur(speck(13, 1), .8) * .8
    ph = band(4, 14, .5); cross = ((yy * 8 + xx * 2.4 + (fbm(N, N, 2, 2, 15) - .5) * .8) % 1)
    lay = .5 + .5 * np.sin(ph * 2 * np.pi); pit = wblur((rng(16).random((N, N)) > .995).astype(float), 1.5)
    h = v * .6 + g * .3 + lay * .08 + (cross < .06) * .04 - pit * 2.5
    col = ramp(v * .6 + lay * .25 + g * .3 + .05, [(0, (164, 112, 58)), (.35, (198, 146, 82)), (.6, (222, 178, 112)), (.85, (236, 204, 146)), (1.1, (246, 222, 172))])
    col *= (1 - .07 * (cross < .06) - .25 * np.clip(pit * 6, 0, 1))[..., None]
    return lit(col, wblur(h, .6), 5)

def shale():
    ph = band(18, 21, 1.2, 2); lam = .5 + .5 * np.sin(ph * 2 * np.pi)
    v = fbm(N, N, 3, 4, 22); crack = (ph > .93) & (fbm(N, N, 8, 2, 23) > .45)
    h = lam * .35 + v * .4 + speck(24, .06) - crack * .4
    col = ramp(v * .55 + lam * .3 + .1, [(0, (66, 66, 66)), (.4, (102, 100, 96)), (.7, (132, 129, 122)), (1, (160, 156, 148))])
    col *= (1 - .35 * crack)[..., None]
    return lit(col, wblur(h, .6), 6)

def lime():
    v = fbm(N, N, 4, 5, 31); r = rng(32)
    rows = 2; wy = (fbm(N, N, 3, 3, 35) - .5) * .25; bed = (yy * rows + wy) % 1.0; row = np.floor(yy * rows + wy).astype(int) % rows
    off = r.random(rows); wx = (fbm(N, N, 4, 3, 36) - .5) * .18; jx = (xx * 1 + off[row] + wx) % 1.0
    ragged = .6 + 1.2 * fbm(N, N, 10, 2, 33)
    joint = (np.minimum(bed, 1 - bed) < .012 * ragged) | ((np.minimum(jx, 1 - jx) < .007 * ragged) & (fbm(N, N, 3, 2, 37) > .4))
    pits = wblur((r.random((N, N)) > .9985).astype(float), .9); fos = wblur((r.random((N, N)) > .9993).astype(float), 3)
    h = v * .5 + speck(34, .08) - joint * .55 - pits * 3 - (fos > .004) * .08
    mot = fbm(N, N, 3, 4, 38)
    col = ramp(v * .5 + mot * .4, [(0, (140, 144, 146)), (.35, (176, 178, 176)), (.6, (202, 202, 196)), (.85, (222, 220, 210)), (1, (232, 228, 214))])
    col *= (1 - .45 * joint - .3 * np.clip(pits * 8, 0, 1))[..., None]
    return lit(col, wblur(h, .7), 5)

def silt():
    ph = band(9, 51, 1.0); lam = .5 + .5 * np.sin(ph * 2 * np.pi); v = fbm(N, N, 4, 5, 52)
    h = v * .5 + lam * .15 + speck(53, .12)
    col = ramp(v * .6 + lam * .25 + .1, [(0, (130, 98, 72)), (.45, (170, 136, 104)), (.75, (196, 164, 130)), (1, (214, 188, 156))])
    return lit(col, wblur(h, .6), 5)

def coal():
    ph = band(14, 61, 1.0, 2); lam = .5 + .5 * np.sin(ph * 2 * np.pi); v = fbm(N, N, 3, 4, 62)
    cleat = np.minimum(((xx * 5 + (fbm(N, N, 3, 2, 63) - .5) * .6) % 1), 1) < .02
    h = lam * .3 + v * .3 - cleat * .4 + speck(64, .05)
    col = ramp(v * .5 + lam * .3, [(0, (14, 14, 16)), (.5, (34, 33, 34)), (.8, (58, 56, 56)), (1, (88, 86, 84))])
    sheen = np.clip((lam - .82) * 6, 0, 1) * (v > .5)
    col = col + sheen[..., None] * .22
    return lit(col, wblur(h, .5), 7, .6, .5)

def cong():
    r = rng(41); h = fbm(N, N, 5, 5, 42) * .3 + speck(43, .12); base = sand() * .9
    col = base.copy(); pal = np.array([(221, 200, 166), (143, 124, 107), (169, 101, 63), (236, 227, 210), (111, 106, 100), (196, 154, 108), (92, 86, 82)]) / 255
    for i in range(110):
        cx, cy = r.random(2) * N; rx = 3.5 + r.random() ** 1.6 * 11; ry = rx * (.55 + r.random() * .35); a = r.random() * np.pi
        dx = (np.arange(N)[None, :] - cx + N / 2) % N - N / 2; dy = (np.arange(N)[:, None] - cy + N / 2) % N - N / 2
        u = (dx * np.cos(a) + dy * np.sin(a)) / rx; w = (-dx * np.sin(a) + dy * np.cos(a)) / ry; d = u * u + w * w
        m = d < 1; dome = np.sqrt(np.clip(1 - d, 0, 1))
        h = np.where(m, np.maximum(h, .35 + dome * .55), h)
        c = pal[i % len(pal)] * (.85 + .3 * r.random()); tex = (fbm(N, N, 6, 2, 100 + i) - .5) * .18
        col[m] = np.clip(c[None, :] + tex[m][:, None], 0, 1)
    return lit(col, wblur(h, .9), 9, .5, .7)

def magma():
    v = fbm(N, N, 4, 5, 71); cr = ridged(N, N, 4, 4, 72)
    hot = np.clip((cr - .55) * 3, 0, 1)
    crust = ramp(v, [(0, (40, 18, 14)), (.5, (70, 30, 22)), (1, (104, 46, 30))])
    glow = ramp(hot + v * .3, [(0, (150, 30, 10)), (.4, (226, 74, 16)), (.8, (255, 150, 40)), (1.2, (255, 232, 150))])
    h = (1 - hot) * .6 + v * .3
    col = lit(crust, wblur(h, .7), 6, .55, .6)
    return np.clip(col * (1 - hot[..., None]) + glow * hot[..., None], 0, 1)

def granite():
    r = rng(81); v = fbm(N, N, 5, 4, 82)
    q = wblur(r.random((N, N)), 1.2); k = wblur(r.random((N, N)), 1.6); b = wblur(r.random((N, N)), .9)
    col = np.ones((N, N, 3)) * np.array([212, 196, 186]) / 255
    pink = k > np.quantile(k, .62); dark = b > np.quantile(b, .84); grey = q > np.quantile(q, .7)
    col[grey] = np.array([168, 166, 166]) / 255; col[pink] = np.array([214, 150, 132]) / 255; col[dark] = np.array([36, 34, 36]) / 255
    col *= (.9 + .2 * v)[..., None]
    return lit(col, wblur(v * .3 + speck(83, .2), .6), 5, .6, .5)

def basalt():
    v = fbm(N, N, 5, 5, 91); ves = wblur((rng(92).random((N, N)) > .993).astype(float), 1.2)
    h = v * .5 + speck(93, .1) - ves * 4
    col = ramp(v * .8, [(0, (30, 31, 34)), (.5, (52, 53, 56)), (1, (80, 80, 82))])
    col *= (1 - .6 * np.clip(ves * 6, 0, 1))[..., None]
    return lit(col, wblur(h, .6), 6, .6, .55)

KINDS = dict(sand=sand, shale=shale, lime=lime, silt=silt, coal=coal, cong=cong, magma=magma, granite=granite, basalt=basalt)
if __name__ == '__main__':
    for k in (sys.argv[1:] or KINDS):
        save(KINDS[k](), os.path.join(OUT, f'rock-{k}.webp'), q=80)
