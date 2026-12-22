"""Seamless tiles for maps and bark (512 x 512).
python3 tools/art/maptiles.py  ->  play/art/map-land.webp, map-sea.webp, bark-light.webp, bark-dark.webp
map-land: an aerial view of farms and forest with soft relief, pale enough for labels on top.
map-sea: deep ocean with a faint swell.  bark-*: lichen-covered tree bark, clean and soot-darkened."""
import os, sys
import numpy as np
sys.path.insert(0, os.path.dirname(__file__))
from common import fbm, ridged, ramp, save, rng
from rocktex import wblur, shade

N = 512; ART = os.path.join(os.path.dirname(__file__), '..', '..', 'play', 'art')
yy, xx = np.mgrid[0:N, 0:N] / N

def land():
    h = fbm(N, N, 4, 6, 201) * .7 + ridged(N, N, 3, 4, 202) * .3
    L = shade(wblur(h, 1.5), 60, sun=(-1, -1.2, 1.0))
    forest = fbm(N, N, 6, 5, 203); fields = fbm(N, N, 24, 2, 204)
    fcol = ramp(fields, [(0, (196, 204, 150)), (.4, (214, 214, 160)), (.7, (190, 206, 140)), (1, (222, 210, 168))])
    wcol = ramp(fbm(N, N, 60, 3, 205), [(0, (108, 140, 88)), (1, (142, 168, 108))])
    m = np.clip((forest - .52) * 8, 0, 1)
    c = fcol * (1 - m[..., None]) + wcol * m[..., None]
    return np.clip(c * (.78 + .32 * L[..., None]), 0, 1)

def sea():
    d = fbm(N, N, 3, 4, 211); sw = .5 + .5 * np.sin((yy * 8 + xx * 3 + (fbm(N, N, 4, 3, 212) - .5) * 1.2) * 2 * np.pi)
    c = ramp(d, [(0, (34, 92, 160)), (.5, (44, 112, 182)), (1, (58, 132, 198))])
    return np.clip(c * (.94 + .1 * sw[..., None]) + (fbm(N, N, 40, 2, 213)[..., None] - .5) * .05, 0, 1)

def vstretch(a, k):
    from PIL import Image
    return np.asarray(Image.fromarray(a.astype(np.float32), 'F').resize((N, N), Image.BICUBIC))

def bark(dark):
    """Oak-like bark: a net of long vertical furrows between raised plates, with pale lichen."""
    cr = vstretch(ridged(N // 5, N, 9, 4, 222), 5)          # long, branching cracks
    pl = vstretch(fbm(N // 3, N, 14, 4, 223), 3)
    h = (1 - cr) * .25 + pl * .35 + (rng(224).random((N, N)) - .5) * .06
    h = np.where(cr > .5, h - (cr - .5) * 1.4, h)
    L = shade(wblur(h, .8), 7, sun=(-1, -.5, 1.1))
    base = ramp(pl, [(0, (98, 92, 82)), (.5, (128, 122, 108)), (1, (156, 150, 134))])
    lich = np.clip((fbm(N, N, 9, 4, 225) - .48) * 4, 0, 1) * np.clip((fbm(N, N, 50, 2, 226) - .3) * 3, 0, 1)
    lcol = ramp(fbm(N, N, 30, 2, 227), [(0, (170, 184, 152)), (1, (210, 218, 190))])
    c = base * (1 - lich[..., None]) + lcol * lich[..., None]
    c = c * (.5 + .65 * L[..., None]) * (1 - .6 * np.clip((cr - .5) * 2.5, 0, 1))[..., None]
    if dark:
        c = c * (.24 + .1 * fbm(N, N, 6, 3, 228))[..., None] + np.array([.045, .04, .035])
    return np.clip(c, 0, 1)

def birch():
    """Pale birch bark: chalky white with dark horizontal lenticels and grey streaks."""
    base = ramp(vstretch(fbm(N // 6, N, 20, 3, 231), 6), [(0, (214, 208, 194)), (.5, (232, 228, 218)), (1, (242, 240, 232))])
    r = rng(232); img = base.copy()
    lent = np.zeros((N, N))
    for _ in range(80):
        x, y = r.random() * N, r.random() * N; l = 8 + r.random() * 36; w = 1 + r.random() * 2.6
        dx = (np.arange(N)[None, :] - x + N / 2) % N - N / 2; dy = (np.arange(N)[:, None] - y + N / 2) % N - N / 2
        lent = np.maximum(lent, np.clip(1 - (dx / l) ** 2 - (dy / w) ** 2, 0, 1))
    img = img * (1 - .78 * np.clip(lent * 3, 0, 1)[..., None]) + np.array([.18, .16, .14]) * .0
    lich = np.clip((fbm(N, N, 8, 4, 233) - .52) * 4, 0, 1) * .5
    img = img * (1 - lich[..., None]) + np.array([.78, .8, .72]) * lich[..., None]
    L = shade(wblur(fbm(N, N, 30, 3, 234) * .2 - lent * .4, .8), 5)
    return np.clip(img * (.82 + .25 * L[..., None]), 0, 1)

if __name__ == '__main__':
    save(land(), os.path.join(ART, 'map-land.webp'), q=78)
    save(sea(), os.path.join(ART, 'map-sea.webp'), q=78)
    save(bark(False), os.path.join(ART, 'bark-light.webp'), q=78)
    save(bark(True), os.path.join(ART, 'bark-dark.webp'), q=78)
    save(birch(), os.path.join(ART, 'bark-birch.webp'), q=78)
