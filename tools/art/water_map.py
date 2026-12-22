"""Water's Journey board: ocean, Hudson Valley farmland with a soil cutaway and aquifer, Adirondack peaks.
python3 tools/art/water_map.py  ->  play/art/water-map.webp
Shapes copy src/ng/water.js wjBoardSvg, so the drop, goal and thermometers still sit on the right spots."""
import os, sys
import numpy as np
from PIL import Image
sys.path.insert(0, os.path.dirname(__file__))
from common import fbm, ridged, blur, ramp, save
from cutaway import W, H, S, xx, yy, bez, mask, line_mask, tile, over, ART

def render():
    sky = np.asarray(Image.open(os.path.join(ART, 'sky-day.webp')).convert('RGB').resize((W, H), Image.LANCZOS), float) / 255
    img = sky.copy()
    hills = np.asarray(Image.open(os.path.join(ART, 'hills-far.webp')).convert('RGBA').resize((W, 120 * S), Image.LANCZOS), float) / 255
    top = 214 * S; img[top:top + hills.shape[0]] = over(img[top:top + hills.shape[0]], hills[..., :3], hills[..., 3] * .8)

    # far Adirondack range, hazy blue
    far = mask([(520, 300), (590, 190), (620, 214), (700, 120), (760, 150), (760, 300)], .8)
    fn = ridged(H, W, 20, 4, 31)
    fcol = ramp(fn, [(0, (128, 148, 172)), (1, (176, 192, 212))]) * np.clip(.85 + (650 - xx) / 300, .7, 1.1)[..., None]
    img = over(img, np.clip(fcol, 0, 1), far * .9)

    # ocean (left), in cross-section down to the bottom of the board
    sea = mask([(0, 302)] + bez((0, 302), (40, 296), (80, 308), (120, 302)) + bez((120, 302), (160, 296), (190, 296), (214, 304)) + [(214, 400), (0, 400)])
    d = np.clip((yy - 300) / 100, 0, 1)
    water = ramp(d, [(0, (58, 146, 204)), (.3, (30, 100, 164)), (1, (10, 46, 96))])
    glint = np.clip(fbm(H, W, 50, 3, 32, tile=False) - .58, 0, 1) * 2.5 * np.exp(-((yy - 304) / 10) ** 2)
    water = water + glint[..., None] * .12 + np.exp(-((yy - 303) / 1.5) ** 2)[..., None] * .25
    img = over(img, np.clip(water, 0, 1), sea)

    # farmland surface, then the soil cutaway below it
    land = mask([(206, 306)] + bez((206, 306), (240, 300), (300, 304), (340, 308)) + bez((340, 308), (420, 312), (470, 306), (492, 300)) + [(760, 300), (760, 400), (206, 400)], .7)
    gn = fbm(H, W, 70, 4, 33, tile=False)
    rows = .5 + .5 * np.sin((xx * .9 + yy * 3.2) / 3)  # field rows seen at a low angle
    grass = ramp(gn * .8 + rows * .15, [(0, (66, 112, 42)), (.5, (100, 150, 58)), (1, (150, 186, 86))])
    img = over(img, grass, land)
    topsoil = land * np.clip((yy - 324) / 3, 0, 1)
    ts = ramp(fbm(H, W, 50, 4, 45, tile=False), [(0, (52, 36, 24)), (1, (96, 68, 44))])
    img = over(img, ts, topsoil)
    sub = land * np.clip((yy - 335) / 2, 0, 1)
    from common import rng
    sn = fbm(H, W, 30, 5, 34, tile=False); sp = (rng(43).random((H, W)) - .5) * .1
    sb = ramp(sn + sp + np.clip((yy - 340) / 60, 0, 1) * .25, [(0, (108, 74, 46)), (.5, (140, 100, 64)), (1, (168, 128, 86))])
    stones = blur((rng(44).random((H, W)) > .9975).astype(float), 1.6) * 9
    sb = over(sb, np.array([.55, .5, .44]), np.clip(stones, 0, 1) * .8)
    img = over(img, np.clip(sb, 0, 1), sub)
    img = over(img, np.array([.3, .2, .12]), land * np.exp(-((yy - 336.5) / 1.2) ** 2) * .5)
    roots = np.clip(ridged(H, W, 40, 2, 35) - .86, 0, 1) * 5 * np.clip((336 - yy) / 10 + 1, 0, 1) * (yy > 322) * (yy < 340)
    img = over(img, np.array([.22, .15, .1]), land * roots * .6)
    # aquifer: water-filled gravel
    aq = mask([(300, 352), (500, 352), (500, 394), (300, 394)], .6)
    gr = tile('cong', .55) * np.array([.62, .74, .86]) + np.array([.0, .04, .1])
    img = over(img, np.clip(gr, 0, 1), aq)
    edge = np.clip(aq - blur(aq, 2.5), 0, 1) * 3
    img = over(img, np.array([.18, .3, .44]), np.clip(edge, 0, 1) * .8)

    # Adirondack peak with forest on its lower slopes and a snow cap
    mt = mask([(470, 320), (560, 250), (610, 205), (662, 108), (700, 160), (760, 196), (760, 326), (470, 326)], .8)
    rn = fbm(H, W, 26, 5, 36, tile=False); rr = ridged(H, W, 18, 4, 37)
    gul = np.asarray(Image.fromarray(fbm(50, W, 110, 3, 38, tile=False).astype(np.float32), 'F').resize((W, H), Image.BILINEAR))
    side = np.clip(.7 + (662 - xx) / 120 * .25 - np.clip((xx - 662) / 60, 0, 1) * .3, .2, 1.1)
    lit = np.clip(side + (gul - .5) * .5 + (rr - .5) * .35, 0, 1.2)
    rock = ramp(rn * .6 + rr * .4, [(0, (88, 86, 78)), (.5, (126, 122, 110)), (1, (164, 158, 144))])
    fo = fbm(H, W, 150, 3, 39, tile=False) * .7 + fbm(H, W, 20, 3, 46, tile=False) * .5
    forest = ramp(fo, [(0, (26, 54, 30)), (.5, (44, 82, 46)), (.8, (70, 108, 58)), (1.2, (110, 124, 70))])
    fmask = np.clip((yy - (176 + (xx - 600) * .25)) / 26 + (fbm(H, W, 18, 3, 40, tile=False) - .5) * 1.6, 0, 1)
    mcol = over(rock, forest, fmask)
    mcol = np.clip(mcol * (.35 + .8 * lit[..., None]), 0, 1)
    snow = mt * np.clip((152 - yy) / 5 + (fbm(H, W, 28, 3, 41, tile=False) - .5) * 4, 0, 1)
    mcol = over(mcol, np.clip(np.array([.93, .96, 1]) * (.72 + .3 * lit[..., None]), 0, 1), snow)
    img = over(img, mcol, mt)

    # lake and river (the game draws its own flowing dash on top)
    lake = mask(bez((520, 268), (530, 256), (568, 254), (582, 266)) + bez((582, 266), (574, 276), (528, 278), (520, 268)), .7)
    lw = ramp(np.clip((yy - 256) / 20, 0, 1), [(0, (86, 160, 214)), (1, (34, 100, 164))]) + np.clip(fbm(H, W, 60, 2, 42, tile=False) - .6, 0, 1)[..., None] * .5
    img = over(img, np.clip(lw, 0, 1), lake)
    img = over(img, np.array([.24, .3, .2]), np.clip(blur(lake, 3) - lake, 0, 1) * 1.4)
    rp = bez((524, 270), (500, 292), (470, 300), (430, 306)) + bez((430, 306), (380, 312), (330, 312), (290, 322)) + bez((290, 322), (262, 328), (236, 328), (210, 318))
    bank = line_mask(rp, 10); img = over(img, np.array([.36, .3, .2]), np.clip(bank, 0, 1) * .55)
    rv = line_mask(rp, 6.4); img = over(img, np.array([.2, .5, .78]), rv)
    img = over(img, np.array([.7, .88, 1]), line_mask(rp, 1.6) * .35)
    return np.clip(img, 0, 1)

if __name__ == '__main__':
    save(render(), os.path.join(ART, 'water-map.webp'), q=80)
