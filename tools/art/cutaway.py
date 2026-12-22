"""Earth Engine's crust cutaway, drawn to the board's own geometry (760 x 400 units) at 2x.
python3 tools/art/cutaway.py  ->  play/art/rocks-cutaway.webp
Every shape below copies a path in src/ng/rocks.js rkBoardSvg, so the rock pins and labels
the game draws on top still land on the right place."""
import os, sys
import numpy as np
from PIL import Image, ImageDraw
sys.path.insert(0, os.path.dirname(__file__))
from common import fbm, ridged, blur, ramp, save, rng

ART = os.path.join(os.path.dirname(__file__), '..', '..', 'play', 'art')
S = 2; W, H = 760 * S, 400 * S
yy, xx = np.mgrid[0:H, 0:W] / S

def bez(p0, p1, p2, p3, n=24):
    t = np.linspace(0, 1, n)[:, None]; p0, p1, p2, p3 = map(np.array, (p0, p1, p2, p3))
    return [tuple(q) for q in ((1 - t) ** 3 * p0 + 3 * (1 - t) ** 2 * t * p1 + 3 * (1 - t) * t * t * p2 + t ** 3 * p3)]

def mask(poly, blur_r=.6):
    im = Image.new('L', (W, H), 0); ImageDraw.Draw(im).polygon([(x * S, y * S) for x, y in poly], fill=255)
    m = np.asarray(im, float) / 255
    return blur(m, blur_r) if blur_r else m

def line_mask(pts, width):
    im = Image.new('L', (W, H), 0); ImageDraw.Draw(im).line([(x * S, y * S) for x, y in pts], fill=255, width=int(width * S), joint='curve')
    return blur(np.asarray(im, float) / 255, .8)

def tile(name, scale=1.0):
    t = np.asarray(Image.open(os.path.join(ART, f'rock-{name}.webp')).convert('RGB'), float) / 255
    sz = int(t.shape[0] * scale); t = np.asarray(Image.fromarray((t * 255).astype(np.uint8)).resize((sz, sz), Image.LANCZOS), float) / 255
    reps = (H // sz + 1, W // sz + 1, 1); return np.tile(t, reps)[:H, :W]

def shade_from(m, r, k, noise):
    h = (blur(m, r) + blur(m, r * 3) + blur(m, r * 7)) / 3 + noise
    gy, gx = np.gradient(h * k * 6)
    n = np.dstack([-gx, -gy, np.ones_like(h)]); n /= np.linalg.norm(n, axis=2, keepdims=True)
    s = np.array([-1, -1.1, 1.3]); s /= np.linalg.norm(s)
    return np.clip((n * s).sum(2), 0, 1)

def over(base, col, m):
    m = m[..., None] if m.ndim == 2 else m
    return base * (1 - m) + col * m

def render():
    # sky
    sky = np.asarray(Image.open(os.path.join(ART, 'sky-day.webp')).convert('RGB').resize((W, int(W / 2)), Image.LANCZOS), float)[:H] / 255
    img = np.zeros((H, W, 3)); img[:sky.shape[0]] = sky[:H]
    hills = Image.open(os.path.join(ART, 'hills-far.webp')).convert('RGBA').resize((W, 150 * S), Image.LANCZOS)
    ha = np.asarray(hills, float) / 255; top = 92 * S
    img[top:top + ha.shape[0]] = over(img[top:top + ha.shape[0]], ha[..., :3], ha[..., 3] * .85)

    # crust: dark rock that warms and glows with depth
    depth = np.clip((yy - 200) / 200, 0, 1)
    warm = ramp(depth, [(0, (112, 88, 68)), (.4, (112, 68, 44)), (.75, (140, 56, 28)), (1, (190, 66, 20))])
    n = fbm(H, W, 8, 6, 5, tile=False); st = fbm(H, W, 3, 3, 4, tile=False)
    strata = .5 + .5 * np.sin((yy / 9 + (st - .5) * 6) * 2 * np.pi)
    crk = np.clip(ridged(H, W, 14, 3, 7) - .82, 0, 1) * 4
    cr = warm * (.72 + .34 * n[..., None] + .035 * strata[..., None] - .3 * crk[..., None]) + (tile('basalt', 1.6) - .2) * .12
    glow = np.clip((depth - .55) * 2, 0, 1) * np.clip(ridged(H, W, 9, 3, 6) * 1.6 - .5, 0, 1)
    cr = over(cr, np.array([1, .55, .15]), glow * .55)
    under = (yy >= 200).astype(float)
    img = over(img, cr, blur(under, .6))

    # ocean
    sea = mask([(0, 200), (210, 200), (196, 220), (170, 268), (150, 300), (0, 300)])
    d = np.clip((yy - 200) / 100, 0, 1)
    water = ramp(d, [(0, (52, 140, 200)), (.35, (28, 96, 160)), (1, (8, 40, 86))])
    caust = np.clip(fbm(H, W, 40, 3, 8, tile=False) - .55, 0, 1) * .8 * (1 - d) ** 3
    water = water + caust[..., None] * np.array([.35, .55, .6])
    surf = np.exp(-((yy - 201) / 1.6) ** 2)
    water = over(water, np.array([.85, .95, 1]), surf * .8)
    img = over(img, water, sea)
    # sea floor sediment rim and the deep sea floor (layered basalt)
    rim = line_mask([(0, 300), (152, 300), (170, 270), (196, 222), (210, 200)], 4.5)
    img = over(img, tile('silt', .8) * .75, rim)
    floor = mask([(0, 300), (160, 300), (160, 346), (0, 346)])
    lam = .5 + .5 * np.sin((yy - 300) / 46 * 4 * 2 * np.pi + (fbm(H, W, 4, 2, 9, tile=False) - .5) * 3)
    fl = tile('basalt', 1.0) * (.85 + .25 * lam[..., None]) + np.array([.04, .03, .02])
    img = over(img, fl, floor * .95)

    # sediment layers under the land
    cols = ['sand', 'silt', 'sand', 'shale']
    tint = [np.array([1.02, 1, .96]), np.array([1, .96, .9]), np.array([1.06, 1.02, .92]), np.array([.95, .9, .82])]
    for i, (k, tn) in enumerate(zip(cols, tint)):
        topc = bez((380, 232 + i * 12), (470, 228 + i * 12), (560, 236 + i * 12), (760, 230 + i * 12))
        botc = bez((760, 244 + i * 12), (560, 250 + i * 12), (470, 242 + i * 12), (380, 246 + i * 12))
        m = mask(topc + botc, .5)
        lay = np.clip(tile(k, .7) * tn, 0, 1)
        img = over(img, lay, m)
        img = over(img, np.array([.2, .14, .08]), m * np.exp(-((yy - (232 + i * 12 + 13)) / 1.2) ** 2) * .0)
    # edge fade so the layers sink into the crust at the left
    # magma chamber and conduit
    mc = np.clip(1 - (((xx - 262) / 70) ** 2 + ((yy - 362) / 30) ** 2), 0, 1)
    mag = tile('magma', 1.0)
    hot = ramp(mc, [(0, (190, 40, 10)), (.4, (250, 110, 20)), (.8, (255, 210, 90)), (1, (255, 246, 190))])
    img = over(img, mag * .35 + hot * .75, np.clip(mc * 4, 0, 1))
    halo = np.clip(1 - (((xx - 262) / 110) ** 2 + ((yy - 362) / 55) ** 2), 0, 1) ** 1.5
    img = img + halo[..., None] * np.array([.5, .18, .02]) * .6
    cond = mask([(256, 334), (264, 150), (272, 334)], .8)
    core = np.clip(1 - np.abs(xx - 264) / (4 + (yy - 150) / 184 * 4), 0, 1)
    img = over(img, ramp(core, [(0, (210, 60, 10)), (.6, (255, 150, 40)), (1, (255, 236, 160))]), cond)

    # volcano: dark basalt cone, lit from the upper left, with old lava flows
    vol = mask([(200, 200), (252, 112), (278, 112), (336, 200)], .8)
    vn = ridged(H, W, 18, 4, 12) * .08 + fbm(H, W, 30, 3, 13, tile=False) * .04
    gul = np.asarray(Image.fromarray(fbm(40, W, 90, 3, 22, tile=False).astype(np.float32), 'F').resize((W, H), Image.BILINEAR))
    side = np.clip(.62 + (265 - xx) / 70 * .42, .15, 1)
    vs = np.clip(side + (gul - .5) * .7 + (vn - .05) * 2, 0, 1)
    vcn = fbm(H, W, 30, 4, 23, tile=False)
    vc = ramp(vcn, [(0, (58, 50, 46)), (.5, (92, 80, 72)), (1, (128, 112, 98))])
    img = over(img, np.clip(vc * (.35 + 1.05 * vs[..., None]), 0, 1), vol)
    crater = mask([(252, 112), (278, 112), (272, 124), (258, 124)], .6)
    img = over(img, np.array([1, .45, .1]) + (fbm(H, W, 40, 2, 14, tile=False)[..., None] - .5) * .4, crater)
    w1 = [(264 + np.sin(t * 7) * 1.6, 124 + t * 36) for t in np.linspace(0, 1, 20)]
    w2 = [(270 + t * 8 + np.sin(t * 9) * 1.8, 124 + t * 46) for t in np.linspace(0, 1, 20)]
    lava = np.clip(line_mask(w1, 3.2) + line_mask(w2, 3.2), 0, 1); halo = np.clip(blur(lava, 6) * 2, 0, 1)
    img = img + halo[..., None] * np.array([.45, .16, .02]) * .7
    img = over(img, np.array([1, .62, .2]), lava * .95)

    # land, beach, mountain
    land = mask([(336, 200), (360, 200)] + bez((360, 200), (380, 204), (410, 212), (440, 212)) + [(470, 206), (760, 206), (760, 230)] + bez((760, 230), (560, 236), (470, 228), (380, 232)), .7)
    gr = np.asarray(Image.new('RGB', (1, 1)), float)
    grass = ramp(fbm(H, W, 60, 4, 15, tile=False), [(0, (60, 110, 40)), (.5, (92, 148, 56)), (1, (140, 182, 82))])
    grass *= (1 - .3 * np.clip((yy - 206) / 26, 0, 1))[..., None]
    img = over(img, grass, land)
    soil = land * np.clip((yy - 214) / 8, 0, 1)
    img = over(img, tile('silt', .8) * .8, soil * .7)
    beach = mask(bez((360, 200), (380, 206), (410, 214), (440, 214)) + [(452, 214), (440, 222), (380, 222)], .7)
    img = over(img, tile('sand', .6) * np.array([1.08, 1.04, .98]), beach)
    mt = mask([(520, 198), (600, 110), (640, 70), (668, 96), (700, 80), (760, 140), (760, 206), (520, 206)], .8)
    mn = ridged(H, W, 22, 5, 16) * .12 + fbm(H, W, 40, 3, 17, tile=False) * .05
    ms = shade_from(mt, 18, 12, mn)
    rn = fbm(H, W, 24, 5, 18, tile=False); rr = ridged(H, W, 16, 4, 21)
    rock = ramp(rn * .6 + rr * .5, [(0, (82, 80, 74)), (.4, (118, 114, 104)), (.7, (150, 144, 132)), (1, (178, 172, 160))])
    veg = np.clip((yy - 150) / 40, 0, 1) * np.clip(fbm(H, W, 50, 3, 19, tile=False) * 1.6 - .3, 0, 1)
    rock = over(rock, np.array([.24, .36, .2]), veg * .85)
    mcol = np.clip(rock * (.4 + .95 * ms[..., None]), 0, 1)
    snow = mt * np.clip((112 - yy) / 6 + (fbm(H, W, 30, 3, 20, tile=False) - .5) * 3, 0, 1)
    mcol = over(mcol, np.clip(np.array([.95, .97, 1]) * (.7 + .4 * ms[..., None]), 0, 1), snow)
    img = over(img, mcol, mt)
    # river: from the mountain to the sea
    rv = line_mask(bez((600, 130), (580, 160), (560, 184), (520, 198)) + bez((520, 198), (490, 204), (470, 208), (452, 214)), 4.6)
    img = over(img, np.array([.22, .5, .78]), rv * .95)
    img = over(img, np.array([.75, .9, 1]), line_mask(bez((598, 132), (578, 160), (558, 184), (520, 196)), 1.2) * .5)
    return np.clip(img, 0, 1)

if __name__ == '__main__':
    save(render(), os.path.join(ART, 'rocks-cutaway.webp'), q=80)
