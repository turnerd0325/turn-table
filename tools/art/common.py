"""Shared helpers for the baked Turn-Table art (numpy + Pillow only)."""
import numpy as np
from PIL import Image, ImageFilter

def rng(seed): return np.random.default_rng(seed)

def value_noise(h, w, cells, seed, tile=False):
    """Smooth value noise in 0..1 on an h x w grid with about `cells` cells across."""
    r = rng(seed); gy, gx = max(2, int(cells * h / w)), max(2, cells)
    g = r.random((gy + 1, gx + 1))
    if tile: g[-1, :] = g[0, :]; g[:, -1] = g[:, 0]
    y = np.linspace(0, gy, h, endpoint=False); x = np.linspace(0, gx, w, endpoint=False)
    y0 = y.astype(int); x0 = x.astype(int); ty = y - y0; tx = x - x0
    ty = ty * ty * (3 - 2 * ty); tx = tx * tx * (3 - 2 * tx)
    a = g[y0][:, x0]; b = g[y0][:, x0 + 1]; c = g[y0 + 1][:, x0]; d = g[y0 + 1][:, x0 + 1]
    top = a + (b - a) * tx[None, :]; bot = c + (d - c) * tx[None, :]
    return top + (bot - top) * ty[:, None]

def fbm(h, w, cells, octaves, seed, gain=.5, tile=True):
    out = np.zeros((h, w)); amp = 1; tot = 0
    for i in range(octaves):
        out += value_noise(h, w, cells * 2 ** i, seed + 17 * i, tile) * amp; tot += amp; amp *= gain
    return out / tot

def ridged(h, w, cells, octaves, seed):
    out = np.zeros((h, w)); amp = 1; tot = 0
    for i in range(octaves):
        n = 1 - np.abs(value_noise(h, w, cells * 2 ** i, seed + 31 * i, True) * 2 - 1)
        out += n * n * amp; tot += amp; amp *= .5
    return out / tot

def _box(a, r, axis):
    if r < 1: return a
    pad = [(0, 0)] * a.ndim; pad[axis] = (r + 1, r)
    c = np.cumsum(np.pad(a, pad, mode='edge'), axis=axis)
    hi = np.take(c, range(2 * r + 1, c.shape[axis]), axis=axis); lo = np.take(c, range(0, c.shape[axis] - 2 * r - 1), axis=axis)
    return (hi - lo) / (2 * r + 1)

def blur(a, r):
    """Approximate Gaussian blur (three box passes) of a float array, radius r pixels."""
    k = max(0, int(round(r * .9)))
    for _ in range(3):
        for ax in (0, 1): a = _box(a, k, ax)
    return a

def lerp(a, b, t): return a + (b - a) * t

def ramp(v, stops):
    """Colour ramp: stops = [(pos, (r,g,b)), ...] over v (any shape) -> (...,3) floats 0..1."""
    v = np.clip(v, stops[0][0], stops[-1][0]); out = np.zeros(v.shape + (3,))
    for (p0, c0), (p1, c1) in zip(stops, stops[1:]):
        m = (v >= p0) & (v <= p1); t = ((v - p0) / ((p1 - p0) or 1))[m][:, None]
        out[m] = np.array(c0) / 255 * (1 - t) + np.array(c1) / 255 * t
    return out

def hillshade(hgt, sun=(-1, -1, 1.4), scale=1.0):
    gy, gx = np.gradient(hgt * scale)
    n = np.dstack([-gx, -gy, np.ones_like(hgt)]); n /= np.linalg.norm(n, axis=2, keepdims=True)
    s = np.array(sun, float); s /= np.linalg.norm(s)
    return np.clip((n * s).sum(2), 0, 1)

def save(rgb, path, alpha=None, q=82, size=None):
    a = np.clip(rgb * 255, 0, 255).astype(np.uint8)
    im = Image.fromarray(a, 'RGB')
    if alpha is not None: im.putalpha(Image.fromarray(np.clip(alpha * 255, 0, 255).astype(np.uint8), 'L'))
    if size: im = im.resize(size, Image.LANCZOS)
    im.save(path, 'WEBP', quality=q, method=6)
    import os; print(path, im.size, os.path.getsize(path) // 1024, 'KB')
