"""Planet Steward's valley: sky, far hills, two rolling fields and a muddy river bank.
python3 tools/art/steward_town.py  ->  play/art/steward-valley.webp  (760 x 420 units at 2x)
Shapes copy src/ng/steward.js pzTown; the game still draws the river itself on top,
because its colour shows the water quality."""
import os, sys
import numpy as np
from PIL import Image, ImageDraw
sys.path.insert(0, os.path.dirname(__file__))
from common import fbm, ridged, blur, ramp, save, rng

ART = os.path.join(os.path.dirname(__file__), '..', '..', 'play', 'art')
S = 2; W, H = 760 * S, 420 * S
yy, xx = np.mgrid[0:H, 0:W] / S

def quad(p0, c, p1, n=30):
    t = np.linspace(0, 1, n)[:, None]; p0, c, p1 = map(np.array, (p0, c, p1))
    return [tuple(q) for q in (1 - t) ** 2 * p0 + 2 * (1 - t) * t * c + t * t * p1]

def mask(poly, r=.7):
    im = Image.new('L', (W, H), 0); ImageDraw.Draw(im).polygon([(x * S, y * S) for x, y in poly], fill=255)
    return blur(np.asarray(im, float) / 255, r)

def line(pts, w, r=1.0):
    im = Image.new('L', (W, H), 0); ImageDraw.Draw(im).line([(x * S, y * S) for x, y in pts], fill=255, width=int(w * S), joint='curve')
    return blur(np.asarray(im, float) / 255, r)

def over(b, c, m): return b * (1 - m[..., None]) + c * m[..., None]

def render():
    img = np.asarray(Image.open(os.path.join(ART, 'sky-day.webp')).convert('RGB').resize((W, int(W / 2)), Image.LANCZOS), float)[:H] / 255
    img = np.concatenate([img, np.repeat(img[-1:], H - img.shape[0], 0)], 0) if img.shape[0] < H else img
    hl = np.asarray(Image.open(os.path.join(ART, 'hills-far.webp')).convert('RGBA').resize((W, 110 * S), Image.LANCZOS), float) / 255
    t0 = 56 * S; img[t0:t0 + hl.shape[0]] = over(img[t0:t0 + hl.shape[0]], hl[..., :3], hl[..., 3] * .9)

    # far field: patchwork of farm fields and hedgerows, hazy
    p1 = [(0, 150)] + quad((0, 150), (120, 100), (260, 130)) + quad((260, 130), (400, 160), (520, 120)) + quad((520, 120), (640, 80), (760, 130)) + [(760, H / S), (0, H / S)]
    m1 = mask(p1)
    wob = (fbm(H, W, 4, 3, 51, tile=False) - .5) * 30
    u = (xx * .94 + yy * .34 + wob) / 70; v = (-xx * .34 + yy * .94 + wob) / (18 + np.clip(yy - 100, 0, 80) * .15)
    iu, iv = np.floor(u), np.floor(v); hsh = np.sin(iu * 12.99 + iv * 78.23) * 43758.5; hsh -= np.floor(hsh)
    fcol = ramp(hsh + fbm(H, W, 80, 3, 52, tile=False) * .12, [(0, (104, 144, 70)), (.35, (132, 164, 82)), (.6, (170, 176, 96)), (.85, (194, 178, 110)), (1.1, (150, 128, 84))])
    edge = np.minimum(np.minimum(u - iu, 1 - (u - iu)) * 70, np.minimum(v - iv, 1 - (v - iv)) * 20)
    trees = np.clip((fbm(H, W, 140, 2, 53, tile=False) - .5) * 3, 0, 1)
    hedge = np.clip(1.0 - edge, 0, 1) * (hsh > .25)
    fcol = over(fcol, np.array([.2, .32, .18]) * (.8 + .4 * trees[..., None]), hedge * .9)
    fcol = fcol * .9 + np.array([.76, .84, .9]) * .1
    img = over(img, fcol, m1)
    # near meadow
    p2 = [(0, 180)] + quad((0, 180), (190, 150), (380, 174)) + quad((380, 174), (570, 198), (760, 164)) + [(760, H / S), (0, H / S)]
    m2 = mask(p2)
    gn = fbm(H, W, 90, 4, 54, tile=False); gb = fbm(H, W, 6, 3, 55, tile=False)
    near = np.clip((yy - 170) / 250, 0, 1)
    grass = ramp(gn * (.4 + near * .5) + gb * .5, [(0, (70, 124, 46)), (.45, (98, 152, 58)), (.75, (130, 176, 74)), (1.1, (170, 196, 98))])
    blades = np.clip(np.asarray(Image.fromarray(fbm(H // 6, W, 260, 2, 56, tile=False).astype(np.float32), 'F').resize((W, H), Image.BILINEAR)) - .55, 0, 1) * 3 * near
    grass = grass * (1 - .25 * blades[..., None])
    img = over(img, grass, m2)
    img = over(img, np.array([.2, .3, .14]), np.clip(blur(m2, 2) - m2, 0, 1) * 2)   # soft shadow line at the meadow's edge
    # river bank (the river itself is drawn by the game, 34 wide, on this same curve)
    rp = quad((-10, 330), (110, 304), (240, 324)) + quad((240, 324), (370, 344), (500, 312)) + quad((500, 312), (630, 280), (770, 322))
    bank = line(rp, 50, 2.5); mud = ramp(fbm(H, W, 50, 4, 57, tile=False), [(0, (92, 72, 48)), (1, (140, 114, 78))])
    img = over(img, mud, bank * .9)
    img = over(img, np.array([.12, .1, .07]), line(rp, 38, 1.2) * .7)
    return np.clip(img, 0, 1)

if __name__ == '__main__':
    save(render(), os.path.join(ART, 'steward-valley.webp'), q=80)
