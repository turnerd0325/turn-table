"""Real-looking Earth globes for the space games, from Natural Earth coastlines (public domain,
world-atlas land-50m). Usage: python3 earth.py OUT.webp SIZE LON0 LAT0
  LON0/LAT0 = the point at the middle of the disc (90 = seen from above the North Pole).
Fully sunlit; the games draw the night side themselves."""
import json, sys, os, numpy as np
from PIL import Image, ImageDraw
from common import *

out, size, lon0, lat0 = sys.argv[1], int(sys.argv[2]), float(sys.argv[3]), float(sys.argv[4])
MW, MH = 2048, 1024
here = os.path.dirname(os.path.abspath(__file__))
geo = json.load(open(os.path.join(here, 'land-50m.geojson')))
mask = Image.new('L', (MW, MH), 0); dr = ImageDraw.Draw(mask)
def px(c): return ((c[0] + 180) / 360 * MW, (90 - c[1]) / 180 * MH)
for f in geo['features']:
    g = f['geometry']; polys = g['coordinates'] if g['type'] == 'MultiPolygon' else [g['coordinates']]
    for poly in polys:
        for k, ring in enumerate(poly):
            un = [list(ring[0])]                       # unwrap rings that cross the 180th meridian
            for a, b in zip(ring, ring[1:]):
                d = b[0] - a[0]; d -= 360 * round(d / 360); un.append([un[-1][0] + d, b[1]])
            span = un[-1][0] - un[0][0]
            if abs(span) > 300:                        # a ring round a pole (Antarctica): close it over the pole
                pole = -90 if min(c[1] for c in un) < -60 else 90
                un += [[un[-1][0], pole], [un[0][0], pole]]
            if len(un) > 2:
                for off in (-360, 0, 360): dr.polygon([px((c[0] + off, c[1])) for c in un], fill=0 if k else 255)
land = np.asarray(mask, float) / 255
lat = np.linspace(90, -90, MH)[:, None] * np.ones((1, MW)); lonm = np.linspace(-180, 180, MW)[None, :] * np.ones((MH, 1))
inland = blur(land, 40)                      # how far from the sea (deserts lie inland)
coast = blur(land, 6)
alat = np.abs(lat)
n1 = fbm(MH, MW, 12, 5, 7); n2 = fbm(MH, MW, 30, 4, 9)
# biomes by latitude + distance from the sea
green = np.array([.18, .33, .14]); dark = np.array([.1, .24, .1]); temp = np.array([.27, .38, .2])
desert = np.array([.72, .6, .42]); steppe = np.array([.5, .47, .3]); tundra = np.array([.45, .45, .38]); ice = np.array([.93, .95, .97])
def band(c, w): return np.exp(-((alat - c) / w) ** 2)
dry = np.clip(band(24, 9) * (inland * 1.6 - .25) + (n1 - .5) * .5, 0, 1)
col = (temp * band(48, 14)[..., None] + dark * band(2, 13)[..., None] + green * band(20, 10)[..., None] + tundra * band(66, 6)[..., None])
col = col / np.maximum(col.sum(2, keepdims=True) / np.array([.27, .38, .2]).sum(), 1e-3) * 1.0
col = col * (1 - dry[..., None]) + (desert * dry[..., None] * (.8 + n2[..., None] * .4) + steppe * (dry[..., None] * (1 - dry[..., None])) * 1.2)
icy = np.clip((alat - 70) / 6, 0, 1) + (lat < -62) * 1.0 + ((lonm > -60) & (lonm < -15) & (lat > 60)) * 1.0   # Antarctica, Greenland
icy = np.clip(icy, 0, 1)
col = col * (1 - icy[..., None]) + ice * icy[..., None]
col *= (.85 + n2[..., None] * .3)
deep = np.array([.02, .09, .22]); shelf = np.array([.08, .3, .45])
sea = deep * (1 - coast[..., None] * 1.4).clip(0, 1) + shelf * (coast[..., None] * 1.4).clip(0, 1) * (1 - land[..., None])
sea = sea * (.9 + n1[..., None] * .2)
tex = col * land[..., None] + sea * (1 - land[..., None])
# clouds: streaky mid-latitude storms + the equatorial band
cn = fbm(MH, MW, 20, 6, 21); cr = ridged(MH, MW, 12, 5, 23)
cl = np.clip((cn * .7 + cr * .5 - .7 + band(55, 14) * .16 + band(5, 6) * .12 - band(25, 8) * .14 + .05) * 3.2, 0, 1) * .88 * np.clip((82 - alat) / 12, 0, 1)
# globe
s = size * 2; y, x = np.mgrid[-1:1:s * 1j, -1:1:s * 1j]; r2 = x * x + y * y; disc = r2 <= 1
z = np.sqrt(np.clip(1 - r2, 0, 1)); la0, lo0 = np.radians(lat0), np.radians(lon0)
# inverse orthographic projection
rho = np.sqrt(r2); c = np.arcsin(np.clip(rho, 0, 1))
latp = np.arcsin(np.clip(np.cos(c) * np.sin(la0) + (-y) * np.sin(c) * np.cos(la0) / np.maximum(rho, 1e-9), -1, 1))
lonp = lo0 + np.arctan2(x * np.sin(c), rho * np.cos(c) * np.cos(la0) + y * np.sin(c) * np.sin(la0))
lonp = (np.degrees(lonp) + 180) % 360 - 180; latd = np.degrees(latp)
iy = np.clip(((90 - latd) / 180 * MH).astype(int), 0, MH - 1); ix = np.clip(((lonp + 180) / 360 * MW).astype(int), 0, MW - 1)
g = tex[iy, ix]; cc = cl[iy, ix][..., None]
g = g * (1 - cc) + np.array([.96, .97, 1.0]) * cc
light = .55 + .45 * z ** .6
g = g * light[..., None]
haze = np.clip(1 - z, 0, 1) ** 2.2
g = g * (1 - haze[..., None] * .55) + np.array([.45, .65, .95]) * haze[..., None] * .55
alpha = np.clip((1 - np.sqrt(r2)) * s / 2.4, 0, 1) * disc
save(np.clip(g, 0, 1), out, alpha=alpha, q=84, size=(size, size))
