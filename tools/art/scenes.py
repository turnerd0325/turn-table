"""Habitat backdrops shared by Ripple and Ecosystem Engineer (rpScene in src/ng/ripple.js), 760 x 420 units.
python3 tools/art/scenes.py [kind ...]  ->  play/art/rp-<kind>.webp
Each copies the ground lines of its rpScene kind, so the animals and plants the games place still stand on it."""
import os, sys
import numpy as np
from PIL import Image, ImageDraw
sys.path.insert(0, os.path.dirname(__file__))
from common import fbm, ridged, blur, ramp, save, rng

ART = os.path.join(os.path.dirname(__file__), '..', '..', 'play', 'art')
S = 1.5; W, H = int(760 * S), int(420 * S)
yy, xx = np.mgrid[0:H, 0:W] / S

def quad(p0, c, p1, n=30):
    t = np.linspace(0, 1, n)[:, None]; p0, c, p1 = map(np.array, (p0, c, p1))
    return [tuple(q) for q in (1 - t) ** 2 * p0 + 2 * (1 - t) * t * c + t * t * p1]

def qpath(start, segs):
    """SVG 'M start q c e t e t e ...' with absolute points: segs[0] = (c, e), later = e (smooth)."""
    pts = []; p = np.array(start, float); c, e = map(np.array, segs[0]); pts += quad(p, c, e); p = e
    for e in segs[1:]:
        e = np.array(e, float); c = 2 * p - c; pts += quad(p, c, e); p = e
    return pts

def mask(poly, r=.7):
    im = Image.new('L', (W, H), 0); ImageDraw.Draw(im).polygon([(x * S, y * S) for x, y in poly], fill=255)
    return blur(np.asarray(im, float) / 255, r)

def over(b, c, m): return b * (1 - m[..., None]) + c * m[..., None]

def load(name, size):
    im = Image.open(os.path.join(ART, name)); return np.asarray(im.convert('RGBA').resize(size, Image.LANCZOS), float) / 255

def stretch(n, rows):  # noise squashed vertically: reads as grass blades or bark
    return np.asarray(Image.fromarray(n.astype(np.float32), 'F').resize((W, H), Image.BILINEAR))

def hstretch(seed, cells, k=8):  # noise stretched sideways: reads as ripples on water
    n = fbm(H, max(8, W // k), cells, 3, seed, tile=False)
    return np.asarray(Image.fromarray(n.astype(np.float32), 'F').resize((W, H), Image.BILINEAR))

def sky(warm=0.0, autumn=False):
    s = load('sky-day.webp', (W, int(W / 2)))[..., :3]
    if s.shape[0] < H: s = np.concatenate([s, np.repeat(s[-1:], H - s.shape[0], 0)], 0)
    s = s[:H]
    if warm: s = s * (1 - warm) + (s.mean(2, keepdims=True) * np.array([1.12, 1.0, .82])) * warm
    if autumn: s = s * .8 + np.array([1, .86, .66]) * .2
    return s

def far(img, y, h=100, op=.85, tint=None):
    hl = load('hills-far.webp', (W, int(h * S)))
    rgb = hl[..., :3] if tint is None else hl[..., :3] * tint
    t0 = int(y * S); seg = img[t0:t0 + hl.shape[0]]
    img[t0:t0 + hl.shape[0]] = over(seg, rgb[:seg.shape[0]], hl[:seg.shape[0], :, 3] * op)
    return img

def grass(seed, dry=False, y0=170):
    near = np.clip((yy - y0) / 250, 0, 1)
    g = fbm(H, W, 80, 4, seed, tile=False); b = fbm(H, W, 6, 3, seed + 1, tile=False)
    bl = np.clip(stretch(fbm(H // 7, W, 240, 2, seed + 2, tile=False), H // 7) - .5, 0, 1) * 2.4 * near
    if dry: stops = [(0, (150, 116, 54)), (.45, (190, 152, 76)), (.75, (216, 184, 104)), (1.1, (232, 208, 138))]
    else: stops = [(0, (60, 112, 40)), (.45, (92, 148, 54)), (.75, (126, 174, 70)), (1.1, (166, 196, 96))]
    c = ramp(g * (.4 + near * .5) + b * .5, stops) * (1 - .28 * bl[..., None])
    c *= (.88 + .2 * np.clip((yy - y0) / 200, 0, 1))[..., None] if dry else (.92 + .14 * near)[..., None]
    return c

def flowers(img, m, seed, cols, dens=.0016):
    r = rng(seed); pick = (r.random((H, W)) < dens) * m
    for i, c in enumerate(cols):
        sel = blur(pick * (r.random((H, W)) < 1 / len(cols)), .6) * 6
        img = over(img, np.array(c) / 255, np.clip(sel, 0, 1) * .9)
    return img

def canopy(seed, cols, y0, y1, dens=1.0):
    """A band of tree crowns, lit from above, darker at the bottom."""
    n = fbm(H, W, 40, 5, seed, tile=False); big = fbm(H, W, 7, 3, seed + 1, tile=False)
    top = y0 + (big - .5) * 40
    m = np.clip((yy - top) / 3, 0, 1) * (yy < y1)
    crown = np.clip((fbm(H, W, 90, 3, seed + 2, tile=False) - .5) * 2.2 + .5, 0, 1)
    c = ramp(n * .6 + crown * .5, cols) * (1 - .35 * np.clip((yy - y0) / (y1 - y0), 0, 1))[..., None]
    return c, m * dens

def meadow(dry=False):
    img = sky(.35 if dry else 0); img = far(img, 96, 104, .8, np.array([1.08, 1.0, .86]) if dry else None)
    p1 = qpath((0, 170), [((120, 120), (260, 150)), (510, 140), (760, 140)]) + [(760, 420), (0, 420)]
    m1 = mask(p1); g1 = grass(61, dry, 120) * (.92 if not dry else .95) + np.array([.04, .05, .06]) * (1 - dry)
    img = over(img, g1, m1)
    p2 = qpath((0, 200), [((200, 170), (400, 194)), (760, 186)]) + [(760, 420), (0, 420)]
    m2 = mask(p2); img = over(img, grass(63, dry, 180), m2)
    img = over(img, np.array([.16, .24, .1]) if not dry else np.array([.4, .3, .16]), np.clip(blur(m2, 2.5) - m2, 0, 1) * 1.5)
    if dry:
        cr = np.clip(ridged(H, W, 24, 2, 64) - .9, 0, 1) * 8 * (fbm(H, W, 5, 2, 65, tile=False) > .55) * m2
        img = over(img, np.array([.42, .3, .16]), np.clip(cr, 0, 1) * .7)
    else:
        img = flowers(img, m2 * (yy > 214), 66, [(255, 236, 120), (255, 255, 255), (236, 150, 200)], .0012)
    return img

def pond():
    img = sky(); img = far(img, 84, 100, .85)
    b1 = qpath((0, 150), [((60, 116), (120, 136)), (250, 130), (390, 138), (540, 124), (760, 134)]) + [(760, 190), (0, 190)]
    img = over(img, grass(71, False, 120) * .85, mask(b1))
    b2 = qpath((0, 168), [((90, 146), (190, 162)), (380, 162), (580, 158), (760, 164)]) + [(760, 200), (0, 200)]
    img = over(img, grass(72, False, 150) * .78, mask(b2))
    wm = mask(qpath((0, 182), [((190, 168), (380, 182)), (760, 182)]) + [(760, 420), (0, 420)], .8)
    d = np.clip((yy - 182) / 238, 0, 1)
    water = ramp(d, [(0, (92, 168, 180)), (.25, (58, 140, 160)), (.7, (32, 104, 128)), (1, (22, 80, 104))])
    refl = np.flipud(img[:H])[:, :] * 0  # (no mirrored scene: keep it calm and readable)
    rip = np.clip(hstretch(73, 30, 10) - .55, 0, 1) * 1.8 * (1 - d * .6)
    water = water + rip[..., None] * np.array([.3, .4, .42]) * .6 + np.exp(-((yy - 186) / 6) ** 2)[..., None] * .12
    img = over(img, np.clip(water, 0, 1), wm)
    img = over(img, np.array([.2, .26, .14]), np.clip(blur(wm, 3) - wm, 0, 1) * 1.3)
    return img

def forest(autumn=False):
    img = sky(autumn=autumn); img = far(img, 70, 100, .7, np.array([1.1, .95, .8]) if autumn else None)
    cols = [(0, (120, 54, 20)), (.4, (190, 92, 30)), (.7, (226, 150, 52)), (1.1, (240, 196, 96))] if autumn else \
           [(0, (26, 60, 30)), (.4, (44, 92, 46)), (.7, (70, 122, 62)), (1.1, (110, 150, 84))]
    c, m = canopy(81, cols, 104, 214); img = over(img, c * .7 + np.array([.7, .78, .86]) * .3, m)
    r = rng(82); tr = np.zeros((H, W))
    for x0 in np.cumsum(r.uniform(28, 70, 20)) - 10:
        w = r.uniform(1.6, 3.4); tr = np.maximum(tr, np.clip(1 - np.abs(xx - x0 - (yy - 150) * r.uniform(-.04, .04)) / w, 0, 1) * (yy > 140 + r.uniform(0, 30)))
    tr *= (yy < 214)
    img = over(img, np.array([.2, .15, .1]), tr * .35)
    c2, m2 = canopy(83, cols, 126, 200); img = over(img, c2, m2 * np.clip((fbm(H, W, 10, 2, 84, tile=False) - .5) * 8, 0, 1))
    gm = mask(qpath((0, 205), [((190, 183), (380, 201)), (760, 195)]) + [(760, 420), (0, 420)])
    fl = fbm(H, W, 120, 4, 85, tile=False); fb = fbm(H, W, 10, 3, 86, tile=False)
    floor = ramp(fl * .6 + fb * .5, [(0, (98, 56, 24)), (.5, (160, 96, 40)), (.8, (204, 140, 60)), (1.1, (220, 176, 92))]) if autumn else \
            ramp(fl * .6 + fb * .5, [(0, (52, 62, 30)), (.45, (78, 92, 40)), (.75, (104, 112, 52)), (1.1, (130, 128, 70))])
    leaf = np.clip(fbm(H, W, 200, 2, 87, tile=False) - .55, 0, 1) * 3
    floor = floor * (.86 + .3 * leaf[..., None]) * (.85 + .2 * np.clip((yy - 205) / 200, 0, 1))[..., None]
    img = over(img, floor, gm)
    img = over(img, np.array([.12, .1, .06]), np.clip(blur(gm, 3) - gm, 0, 1) * 1.3)
    return img

def park():
    img = sky()
    mt = mask([(0, 150), (90, 70), (150, 110), (240, 20), (350, 120), (420, 70), (530, 150), (620, 90), (760, 190), (760, 220), (0, 220)], .8)
    rn = fbm(H, W, 22, 5, 91, tile=False); rr = ridged(H, W, 16, 4, 92)
    gul = stretch(fbm(40, W, 120, 3, 93, tile=False), 40)
    rock = ramp(rn * .5 + rr * .5, [(0, (96, 104, 120)), (.5, (130, 138, 154)), (1, (170, 176, 190))])
    lit = np.clip(.75 + (gul - .5) * .6 + (rr - .5) * .4, .2, 1.2)
    mcol = rock * lit[..., None]
    snow = np.clip((96 - yy) / 8 + (fbm(H, W, 30, 3, 94, tile=False) - .5) * 4, 0, 1) * mt
    mcol = over(mcol, np.clip(np.array([.94, .96, 1]) * (.75 + .3 * lit[..., None]), 0, 1), snow)
    mcol = mcol * .85 + np.array([.78, .84, .92]) * .15
    img = over(img, mcol, mt)
    c, m = canopy(95, [(0, (22, 52, 34)), (.5, (38, 76, 48)), (1, (64, 104, 70))], 118, 178); img = over(img, c, m)
    gm = mask(qpath((0, 160), [((190, 140), (380, 160)), (754, 154)]) + [(760, 420), (0, 420)])
    img = over(img, grass(96, False, 150), gm)
    img = flowers(img, gm * (yy > 200), 97, [(255, 240, 140), (255, 255, 255)], .0008)
    return img

def lake():
    d = np.clip(yy / 420, 0, 1)
    img = ramp(d, [(0, (98, 196, 226)), (.4, (40, 132, 178)), (1, (14, 70, 116))])
    rays = np.clip(stretch(fbm(8, W, 14, 2, 101, tile=False), 8) - .55, 0, 1) * 1.4 * (1 - d) ** 1.5
    img = img + rays[..., None] * np.array([.4, .5, .5])
    img = img + np.clip(hstretch(102, 40, 12) - .6, 0, 1)[..., None] * .5 * np.exp(-((yy - 8) / 14) ** 2)[..., None]
    sm = mask(qpath((0, 380), [((120, 356), (260, 374)), (520, 364), (760, 368)]) + [(760, 420), (0, 420)])
    sand = ramp(fbm(H, W, 60, 4, 103, tile=False) + (rng(104).random((H, W)) - .5) * .15, [(0, (150, 128, 84)), (.5, (190, 166, 112)), (1, (220, 200, 146))])
    sand = sand * .75 + np.array([.1, .3, .4]) * .25
    img = over(img, sand, sm)
    return np.clip(img, 0, 1)

KINDS = {'meadow': lambda: meadow(False), 'meadow-dry': lambda: meadow(True), 'pond': pond,
         'forest': lambda: forest(False), 'autumn': lambda: forest(True), 'park': park, 'lake': lake}
if __name__ == '__main__':
    for k in (sys.argv[1:] or KINDS):
        save(np.clip(KINDS[k](), 0, 1), os.path.join(ART, f'rp-{k}.webp'), q=78)
