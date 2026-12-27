/* ===================== REALISM KIT (src/ng/real.js) =====================
   One art direction for every game: "illustrated realism". Think a museum exhibit or a
   nature-documentary graphic, not a cartoon.
     * one light for every scene: the sun / lamp is up and to the LEFT, so every object is
       lighter on its top-left and darker on its bottom-right, and drops a soft shadow down-right;
     * no thick black outlines: shapes are separated by light and shadow, edges are thin and a
       darker shade of the object's own colour;
     * real materials: painted metal with a clear-coat reflection, glass that reflects the sky,
       rubber, alloy rims, brushed steel, concrete, asphalt, grass, rock, wood, water;
     * atmosphere: skies get lighter and hazier toward the horizon, far hills are bluer and paler;
     * fine texture: small tiling noise tiles (made once on a canvas, about 20 KB in memory),
       never live SVG noise filters, so it stays fast on school Chromebooks.

   Everything is shared from one hidden <svg id="rk-defs">, so a game's board can repaint every
   animation frame without rebuilding gradients. Call RK.init() once (done on load below).

   RK.defs ids (fill="url(#...)"):
     overlays on any shape  rk-lit (top light / bottom shade)  rk-paint (glossy car paint)  rk-litH (left light)  rk-sph (ball)
                            rk-cyl (rod / tyre side)  rk-gloss (clear-coat streak)  rk-ao (soft contact shadow)
     materials              rk-glass  rk-chrome  rk-steel  rk-rubber  rk-rim  rk-lamp  rk-tail  rk-cloud  rk-cloudS
     skies + water          rk-sky-day  rk-sky-storm  rk-sky-dusk  rk-sky-night  rk-sea  rk-river  rk-haze
     texture tiles          rk-t-grain  rk-t-asphalt  rk-t-concrete  rk-t-grass  rk-t-rock  rk-t-soil  rk-t-wood  rk-t-foam  rk-t-ripple
                            rk-u-grain  rk-u-rock  rk-u-grass  (same tiles for art drawn in a unit box and scaled up)
   RK.* helpers return SVG markup strings:
     RK.shadow(x,y,rx,ry,op)            soft contact shadow
     RK.tex(d|rect, kind, op)            texture laid over a path ("M..") or [x,y,w,h]
     RK.sky(w,h,kind,{horizon,sun})      sky with haze at the horizon and an optional sun glow
     RK.cloud(x,y,s,{storm,op})          a volumetric cumulus cloud
     RK.ridge(w,y,amp,seed,col,{haze,h}) a hill / mountain line (filled down to h)
     RK.tree(x,y,s,{col}) RK.pine(x,y,s,{col}) RK.reeds(x,y,n)
     RK.house(x,y,s,{roof,wall,stilt,wet,shut,broken})
     RK.car(x,y,{col,flip,s}) RK.truck(x,y,{col,s,label}) RK.wheel(x,y,r)
     RK.stars(w,h,n,seed,{maxY})
     RK.shade(hex, amt)                  lighten (+) / darken (-) a colour */
const RK = (() => {
  const NS = 'http://www.w3.org/2000/svg';
  const f = n => (+n).toFixed(1);
  const shade = (hex, amt) => {
    if (!/^#[0-9a-f]{6}$/i.test(hex)) return hex;
    const n = parseInt(hex.slice(1), 16), c = v => Math.max(0, Math.min(255, Math.round(v + (amt > 0 ? (255 - v) * amt : v * amt))));
    return '#' + [n >> 16, n >> 8 & 255, n & 255].map(c).map(v => v.toString(16).padStart(2, '0')).join('');
  };
  const rnd = s => { s = (s >>> 0) || 7; return () => (s = (s * 16807) % 2147483647) / 2147483647; };

  /* ---------- texture tiles (seamless value noise, drawn once) ---------- */
  function noise(sz, cells, seed) {        /* tileable smooth noise in 0..1 */
    const r = rnd(seed), g = [];
    for (let i = 0; i < cells * cells; i++) g.push(r());
    const at = (x, y) => g[((y % cells + cells) % cells) * cells + ((x % cells + cells) % cells)];
    const sm = t => t * t * (3 - 2 * t), out = new Float32Array(sz * sz), k = cells / sz;
    for (let y = 0; y < sz; y++) for (let x = 0; x < sz; x++) {
      const gx = x * k, gy = y * k, x0 = Math.floor(gx), y0 = Math.floor(gy), tx = sm(gx - x0), ty = sm(gy - y0);
      const a = at(x0, y0) + (at(x0 + 1, y0) - at(x0, y0)) * tx, b = at(x0, y0 + 1) + (at(x0 + 1, y0 + 1) - at(x0, y0 + 1)) * tx;
      out[y * sz + x] = a + (b - a) * ty;
    }
    return out;
  }
  function fbm(sz, oct, seed) { const o = new Float32Array(sz * sz); let amp = 1, tot = 0;
    for (let i = 0; i < oct; i++) { const n = noise(sz, 4 << i, seed + i * 31); for (let j = 0; j < o.length; j++) o[j] += n[j] * amp; tot += amp; amp *= .55; }
    for (let j = 0; j < o.length; j++) o[j] /= tot; return o; }
  /* each tile: transparent pixels, light and dark specks, laid over the object's own colour */
  function tile(kind) {
    const sz = 128, c = document.createElement('canvas'); c.width = c.height = sz;
    const x = c.getContext('2d'); if (!x) return '';
    const im = x.createImageData(sz, sz), d = im.data, r = rnd(kind.length * 977 + 13);
    const put = (i, v, a) => { d[i * 4] = d[i * 4 + 1] = d[i * 4 + 2] = v; d[i * 4 + 3] = Math.max(0, Math.min(255, a)); };
    const put3 = (i, rr, gg, bb, a) => { d[i * 4] = rr; d[i * 4 + 1] = gg; d[i * 4 + 2] = bb; d[i * 4 + 3] = Math.max(0, Math.min(255, a)); };
    const N = sz * sz;
    if (kind === 'grain') for (let i = 0; i < N; i++) { const v = r(); put(i, v > .5 ? 255 : 0, Math.abs(v - .5) * 44); }
    else if (kind === 'asphalt') { const b = fbm(sz, 3, 5); for (let i = 0; i < N; i++) { const v = r(), m = (b[i] - .5) * 90;
      if (v > .975) put(i, 225, 70 + r() * 60); else if (v < .04) put(i, 0, 90); else put(i, m > 0 ? 255 : 0, Math.abs(m) * .35 + r() * 14); } }
    else if (kind === 'concrete') { const b = fbm(sz, 4, 9); for (let i = 0; i < N; i++) { const m = (b[i] - .5) * 2, v = r();
      put(i, m > 0 ? 255 : 0, Math.abs(m) * 46 + (v > .985 ? 70 : v * 14)); } }
    else if (kind === 'rock') { const b = fbm(sz, 5, 21); for (let i = 0; i < N; i++) { const m = (b[i] - .5) * 2.4; put(i, m > 0 ? 255 : 0, Math.abs(m) * 95 + r() * 18); } }
    else if (kind === 'soil') { const b = fbm(sz, 4, 33); for (let i = 0; i < N; i++) { const m = (b[i] - .5) * 2, v = r();
      if (v > .97) put3(i, 255, 240, 210, 110); else put(i, m > 0 ? 255 : 0, Math.abs(m) * 60 + v * 30); } }
    else if (kind === 'grass') { const b = fbm(sz, 3, 41); for (let i = 0; i < N; i++) { const m = (b[i] - .5) * 2; put3(i, m > 0 ? 220 : 10, m > 0 ? 255 : 40, m > 0 ? 140 : 0, Math.abs(m) * 70); }
      x.putImageData(im, 0, 0);
      for (let k = 0; k < 520; k++) { const px = r() * sz, py = r() * sz, h = 3 + r() * 6, lt = r() > .5;
        x.strokeStyle = lt ? `rgba(225,255,170,${.18 + r() * .25})` : `rgba(10,45,5,${.18 + r() * .25})`; x.lineWidth = .9;
        for (const ox of [0, -sz, sz]) for (const oy of [0, -sz, sz]) { x.beginPath(); x.moveTo(px + ox, py + oy); x.lineTo(px + ox + (r() - .5) * 2.4, py + oy - h); x.stroke(); } }
      return c.toDataURL('image/png'); }
    else if (kind === 'wood') { const b = fbm(sz, 3, 55); for (let y = 0; y < sz; y++) for (let xx = 0; xx < sz; xx++) { const i = y * sz + xx,
      v = Math.sin((y + b[i] * 26) * .55) * .5 + .5; put(i, v > .5 ? 255 : 0, Math.abs(v - .5) * 80 + r() * 10); } }
    else if (kind === 'foam') { for (let i = 0; i < N; i++) put(i, 255, r() * 18);
      x.putImageData(im, 0, 0); for (let k = 0; k < 160; k++) { const px = r() * sz, py = r() * sz, rr = .8 + r() * 2.2;
        x.fillStyle = `rgba(0,20,30,${.18 + r() * .22})`; for (const ox of [0, -sz, sz]) for (const oy of [0, -sz, sz]) { x.beginPath(); x.arc(px + ox, py + oy, rr, 0, 6.3); x.fill(); } }
      return c.toDataURL('image/png'); }
    else if (kind === 'ripple') { x.clearRect(0, 0, sz, sz); for (let k = 0; k < 70; k++) { const px = r() * sz, py = r() * sz, w = 6 + r() * 18;
      x.strokeStyle = `rgba(255,255,255,${.12 + r() * .3})`; x.lineWidth = .8 + r(); for (const ox of [0, -sz, sz]) for (const oy of [0, -sz, sz]) { x.beginPath(); x.moveTo(px + ox, py + oy); x.quadraticCurveTo(px + ox + w / 2, py + oy - 1.6, px + ox + w, py + oy); x.stroke(); } }
      return c.toDataURL('image/png'); }
    x.putImageData(im, 0, 0);
    return c.toDataURL('image/png');
  }
  /* rendered art (play/art/*.webp) each game uses: fetched when that game's setup screen opens, so the
     page itself loads none of it and a board that repaints every frame never waits on a picture */
  const ART = { crash: ['crash-hall', 'truck', 'car'], hazard: ['valley', 'volcano', 'school'],
    moon: ['moon', 'space', 'earth-np', 'earth-am'], gravity: ['jupiter', 'earth-am', 'moon', 'space'], courier: ['space', 'earth-am'],
    rocks: ['rocks-cutaway'], water: ['water-map'], steward: ['steward-valley'],
    ripple: ['rp-meadow', 'rp-meadow-dry', 'rp-pond', 'rp-forest', 'rp-autumn', 'rp-park', 'rp-lake'], weather: ['map-land', 'map-sea', 'sky-day', 'hills-far'], pangaea: ['map-land', 'map-sea'],
    siege: ['sky-day', 'hills-far'], waves: ['sky-day', 'map-sea'], frozen: ['sky-day', 'hills-far'], breeder: ['sky-day', 'hills-far', 'rp-meadow'],
    prospect: ['map-land', 'rock-basalt', 'rock-granite', 'rock-sand', 'rock-lime', 'rock-silt', 'rock-shale', 'rock-coal', 'rock-cong'],
    ecoeng: ['rp-meadow', 'rp-meadow-dry', 'rp-pond', 'rp-park'],
    strata: ['sky-day', 'hills-far', 'rock-sand', 'rock-shale', 'rock-lime', 'rock-cong', 'rock-silt', 'rock-coal', 'rock-magma'] };
  const KEEP = {};
  function load(key) { (ART[key] || []).forEach(n => { if (KEEP[n]) return; const im = new Image(); im.decoding = 'async'; im.src = 'art/' + n + '.webp'; KEEP[n] = im; }); }
  const TILES = ['grain', 'asphalt', 'concrete', 'grass', 'rock', 'soil', 'wood', 'foam', 'ripple'];

  /* ---------- shared definitions ---------- */
  const lin = (id, stops, x2 = 0, y2 = 1, ex = '') => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}"${ex}>${stops.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}"${a !== undefined ? ` stop-opacity="${a}"` : ''}/>`).join('')}</linearGradient>`;
  const rad = (id, stops, cx = .5, cy = .5, r = .5, ex = '') => `<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}"${ex}>${stops.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}"${a !== undefined ? ` stop-opacity="${a}"` : ''}/>`).join('')}</radialGradient>`;
  function defsMarkup() {
    let t = '';
    t += lin('rk-lit', [[0, '#fff', .34], [.3, '#fff', .06], [.62, '#000', 0], [1, '#000', .34]]);
    t += lin('rk-paint', [[0, '#fff', .5], [.1, '#fff', .16], [.44, '#fff', .04], [.5, '#000', .3], [.54, '#fff', .12], [.62, '#000', .05], [1, '#000', .42]]);   /* car paint: sky above, horizon line, floor below */
    t += lin('rk-litH', [[0, '#fff', .22], [.45, '#fff', 0], [1, '#000', .3]], 1, 0);
    t += rad('rk-sph', [[0, '#fff', .6], [.28, '#fff', .12], [.62, '#000', .05], [1, '#000', .55]], .34, .3, .78);
    t += lin('rk-cyl', [[0, '#000', .42], [.22, '#fff', .3], [.38, '#fff', .05], [.75, '#000', .2], [1, '#000', .5]], 1, 0);
    t += lin('rk-gloss', [[0, '#fff', 0], [.42, '#fff', 0], [.5, '#fff', .5], [.58, '#fff', 0], [1, '#fff', 0]], 1, .25);
    t += rad('rk-ao', [[0, '#000', .55], [.55, '#000', .28], [1, '#000', 0]]);
    t += lin('rk-glass', [[0, '#e9f6ff'], [.38, '#9dc6e6'], [.52, '#5a7f9f'], [.56, '#3a5670'], [1, '#6f90ac']], .25, 1);
    t += lin('rk-chrome', [[0, '#f6f8fb'], [.42, '#a4adb8'], [.5, '#4e5660'], [.62, '#8b949e'], [1, '#e9edf2']]);
    t += lin('rk-steel', [[0, '#d7dde3'], [.5, '#9ea7b1'], [1, '#6c7580']]);
    t += rad('rk-rubber', [[.6, '#3a3d43'], [.8, '#1f2125'], [.93, '#2c2f34'], [1, '#141518']]);
    t += rad('rk-rim', [[0, '#f2f5f8'], [.35, '#c3cad2'], [.7, '#8a939d'], [1, '#d9dee4']], .42, .38, .62);
    t += rad('rk-lamp', [[0, '#fffdf2'], [.5, '#fff1b8'], [1, '#ffd36a']]);
    t += rad('rk-tail', [[0, '#ff9a8a'], [.6, '#d0262a'], [1, '#7a0f14']]);
    t += rad('rk-glowW', [[0, '#fff8dc', .9], [.4, '#ffeeb0', .35], [1, '#ffe08a', 0]]);
    t += rad('rk-cloud', [[0, '#ffffff'], [.5, '#f1f4f8'], [.8, '#cfd8e3'], [1, '#aab7c8']], .42, .3, .7);
    t += rad('rk-cloudS', [[0, '#b9c1cc'], [.55, '#8b95a3'], [1, '#55606f']], .42, .3, .7);
    t += lin('rk-sky-day', [[0, '#2d6bb5'], [.45, '#5f9ad6'], [.8, '#a9cdec'], [1, '#e4eff6']]);
    t += lin('rk-sky-storm', [[0, '#3d4655'], [.6, '#6b7686'], [1, '#a4adb8']]);
    t += lin('rk-sky-dusk', [[0, '#1d2550'], [.45, '#5a4a7a'], [.78, '#d0806a'], [1, '#f4c08a']]);
    t += lin('rk-sky-night', [[0, '#03061a'], [.6, '#0c1840'], [1, '#22356e']]);
    t += lin('rk-sea', [[0, '#3a8fc4'], [.3, '#1f6aa2'], [1, '#0a2f58']]);
    t += lin('rk-river', [[0, '#5aaee0'], [.45, '#2f7fbe'], [1, '#1c5a92']]);
    t += lin('rk-haze', [[0, '#fff', 0], [1, '#eaf2f8', .65]]);
    TILES.forEach(k => { t += `<pattern id="rk-t-${k}" patternUnits="userSpaceOnUse" width="128" height="128"><image id="rk-i-${k}" width="128" height="128" preserveAspectRatio="none"/></pattern>`; });
    /* the same tiles for art drawn in a unit box and scaled up (planets drawn with scale(r)) */
    ['grain', 'rock', 'grass'].forEach(k => { t += `<pattern id="rk-u-${k}" patternUnits="userSpaceOnUse" width="1.4" height="1.4"><image class="rk-u-${k}" width="1.4" height="1.4" preserveAspectRatio="none"/></pattern>`; });
    return `<defs>${t}</defs>`;
  }
  function init() {
    if (document.getElementById('rk-defs')) return;
    const d = document.createElementNS(NS, 'svg');
    d.id = 'rk-defs'; d.setAttribute('aria-hidden', 'true'); d.setAttribute('focusable', 'false');
    d.setAttribute('style', 'position:absolute;width:0;height:0;overflow:hidden;pointer-events:none');
    d.innerHTML = defsMarkup();
    (document.body || document.documentElement).appendChild(d);
    /* rendered art (play/art/*.webp): fetch and decode early so a board that repaints every frame never flickers */
    /* textures: made after first paint so they never slow the page load */
    const make = () => TILES.forEach(k => { const im = document.getElementById('rk-i-' + k); if (!im) return;
      try { const u = tile(k); if (u) { [im, ...document.querySelectorAll('.rk-u-' + k)].forEach(e => { e.setAttribute('href', u); e.setAttributeNS('http://www.w3.org/1999/xlink', 'href', u); }); } } catch (e) {} });
    if (window.requestIdleCallback) requestIdleCallback(make, { timeout: 600 }); else setTimeout(make, 60);
  }

  /* ---------- helpers ---------- */
  const shadow = (x, y, rx, ry, op) => `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(rx)}" ry="${f(ry)}" fill="url(#rk-ao)" opacity="${op == null ? .8 : op}" pointer-events="none"/>`;
  const tex = (shape, kind, op, ex) => Array.isArray(shape)
    ? `<rect x="${shape[0]}" y="${shape[1]}" width="${shape[2]}" height="${shape[3]}" fill="url(#rk-t-${kind})" opacity="${op == null ? 1 : op}" pointer-events="none"${ex || ''}/>`
    : `<path d="${shape}" fill="url(#rk-t-${kind})" opacity="${op == null ? 1 : op}" pointer-events="none"${ex || ''}/>`;
  function sky(w, h, kind, o) {
    o = o || {}; const hz = o.horizon == null ? h : o.horizon;
    let t = `<rect width="${w}" height="${h}" fill="url(#rk-sky-${kind || 'day'})"/>`;
    if (o.sun) { const [sx, sy, sr] = o.sun; t += `<circle cx="${sx}" cy="${sy}" r="${sr * 5}" fill="url(#rk-glowW)" opacity=".55"/><circle cx="${sx}" cy="${sy}" r="${sr}" fill="#fffbea"/>`; }
    if (kind !== 'night') t += `<rect y="${f(hz - Math.min(hz, 110))}" width="${w}" height="${f(Math.min(hz, 110))}" fill="url(#rk-haze)" opacity="${kind === 'storm' ? .35 : .75}"/>`;
    return t;
  }
  function cloud(x, y, s, o) {
    o = o || {}; const g = o.storm ? 'rk-cloudS' : 'rk-cloud', P = [[-34, 4, 20], [-14, -8, 24], [10, -16, 27], [34, -4, 21], [52, 6, 15], [-50, 9, 13], [14, 6, 22]];
    return `<g transform="translate(${f(x)} ${f(y)}) scale(${s})" opacity="${o.op == null ? .96 : o.op}" pointer-events="none"><ellipse cx="2" cy="22" rx="62" ry="9" fill="${o.storm ? '#2a313c' : '#7f8fa6'}" opacity=".18"/>${P.map(([a, b, r]) => `<circle cx="${a}" cy="${b}" r="${r}" fill="url(#${g})"/>`).join('')}<path d="M-62 18Q0 30 66 16" stroke="${o.storm ? '#4a5462' : '#b4c0cf'}" stroke-width="6" stroke-linecap="round" opacity=".45" fill="none"/></g>`;
  }
  function ridge(w, y, amp, seed, col, o) {
    o = o || {}; const r = rnd(seed), H = o.h || (y + 300), step = o.step || 24; let d = `M0 ${f(y)}`, v = 0;
    for (let x = step; x <= w + step; x += step) { v = v * .55 + (r() - .5) * 2; d += `L${x} ${f(y + v * amp)}`; }
    d += `L${w + step} ${H}L0 ${H}Z`;
    return `<path d="${d}" fill="${col}"/>` + (o.tex ? tex(d, o.tex, o.texOp || .5) : '') + (o.haze ? `<path d="${d}" fill="#dfe9f2" opacity="${o.haze}"/>` : '');
  }
  function tree(x, y, s, o) {
    o = o || {}; const c = o.col || '#3f8f45', dk = shade(c, -.38), lt = shade(c, .22), B = [[-9, -22, 10], [8, -24, 10], [0, -32, 11], [-4, -18, 9], [6, -15, 8], [-11, -30, 7], [11, -33, 6]];
    return `<g transform="translate(${f(x)} ${f(y)}) scale(${s})" pointer-events="none">${shadow(7, 1, 18, 4.5, .7)}
<path d="M-2.4 0L-1.6 -16Q-5 -21 -8 -22M1.6 -16L2.4 0M0 -16Q3 -22 7 -24" stroke="#4e3621" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M-2.6 0L-1.8 -17h3.6L2.6 0z" fill="#5b3f26"/><path d="M-2.6 0L-1.8 -17h3.6L2.6 0z" fill="url(#rk-cyl)"/>
${B.map(([a, b, r]) => `<circle cx="${a}" cy="${b}" r="${r}" fill="${dk}"/>`).join('')}${B.map(([a, b, r]) => `<circle cx="${a - r * .12}" cy="${b - r * .14}" r="${r * .86}" fill="${c}"/>`).join('')}
${B.slice(0, 4).map(([a, b, r]) => `<circle cx="${a - r * .3}" cy="${b - r * .36}" r="${r * .42}" fill="${lt}" opacity=".75"/>`).join('')}<circle cx="0" cy="-25" r="19" fill="url(#rk-sph)" opacity=".55"/></g>`;
  }
  function pine(x, y, s, o) {
    o = o || {}; const c = o.col || '#2f6e3c', dk = shade(c, -.42), lt = shade(c, .18), T = [[-36, 8], [-26, 11], [-16, 14]];
    return `<g transform="translate(${f(x)} ${f(y)}) scale(${s})" pointer-events="none">${shadow(6, 1, 14, 3.6, .7)}<rect x="-1.8" y="-8" width="3.6" height="9" fill="#4e3621"/>
${T.map(([ty, w]) => `<path d="M0 ${ty}L${w} ${ty + 20}Q0 ${ty + 23} ${-w} ${ty + 20}Z" fill="${dk}"/><path d="M0 ${ty}L${-w} ${ty + 20}Q${-w * .3} ${ty + 21.4} 0 ${ty + 21}Z" fill="${lt}"/><path d="M0 ${ty}L${w * .55} ${ty + 20.6}Q${w * .2} ${ty + 21.6} 0 ${ty + 21}Z" fill="${c}"/>`).join('')}</g>`;
  }
  function reeds(x, y, n) {
    let t = ''; for (let i = 0; i < n; i++) { const xx = x + i * 7, hh = 14 + (i * 37) % 10, c = i % 2 ? '#5a8a2e' : '#7aa63e';
      t += `<path d="M${xx} ${y}q${i % 2 ? 2 : -2} -${hh / 2} ${i % 2 ? -1 : 1} -${hh}" stroke="${c}" stroke-width="2.2" fill="none" stroke-linecap="round"/>` + (i % 3 === 0 ? `<rect x="${xx - 1.8}" y="${y - hh - 7}" width="3.6" height="9" rx="1.8" fill="#6a3f1e"/><rect x="${xx - 1.8}" y="${y - hh - 7}" width="1.6" height="9" rx=".8" fill="#9a6232"/>` : ''); }
    return `<g pointer-events="none">${t}</g>`;
  }
  /* a house in a 3/4 view: lit front, shaded side, two-plane roof, glass windows */
  function house(x, y, s, o) {
    o = o || {}; const roof = o.roof || '#a8483a', wall = o.wall || '#efe2c8', rd = shade(roof, -.35), wd = shade(wall, -.24), st = o.stilt ? -8 : 0;
    const win = (wx, wy) => `<rect x="${wx}" y="${wy}" width="5.4" height="5.4" fill="url(#rk-glass)"/><path d="M${wx + 2.7} ${wy}v5.4M${wx} ${wy + 2.7}h5.4" stroke="#fff" stroke-width=".6" opacity=".85"/><rect x="${wx - .5}" y="${wy + 5.2}" width="6.4" height="1" fill="#fff" opacity=".8"/>`;
    let t = `<g transform="translate(${f(x)} ${f(y)}) scale(${s})" pointer-events="none">${shadow(6, 1, 22, 4.5, .75)}`;
    if (o.stilt) t += `<path d="M-11 0v-8M10 0v-8M18 -2v-8" stroke="#5b3f26" stroke-width="2.6"/>`;
    t += `<g transform="translate(0 ${st})"><path d="M13 -16L21 -20V-4L13 0z" fill="${wd}"/>` + tex('M13 -16L21 -20V-4L13 0z', 'grain', .6) +
      `<rect x="-13" y="-16" width="26" height="16" fill="${wall}"/>` + tex([-13, -16, 26, 16], 'grain', .7) + `<rect x="-13" y="-16" width="26" height="16" fill="url(#rk-lit)" opacity=".55"/>`;
    if (o.broken) t += `<path d="M-16 -15L-1 -28 17 -15z" fill="#5e544a" transform="rotate(14 6 -20)"/><path d="M-6 -16l5 6-3 4 4 6" stroke="#2a1f14" stroke-width="1.2" fill="none"/>`;
    else t += `<path d="M-16 -15L-1 -29 13 -17.5 21 -21 7 -33z" fill="${rd}"/><path d="M-16 -15L-1 -29 13 -15z" fill="${roof}"/><path d="M-1 -29L13 -17.5 21 -21 7 -33z" fill="${shade(roof, -.18)}"/>` +
      `<path d="M-16 -15L-1 -29 13 -15z" fill="url(#rk-lit)" opacity=".6"/><g stroke="${rd}" stroke-width=".7" opacity=".7"><path d="M-12 -18.6h20M-8 -22.4h12M-4.6 -25.6h6"/></g><rect x="6" y="-31" width="3.6" height="8" fill="#8a5a44"/><rect x="5.6" y="-31.6" width="4.4" height="1.4" fill="#5e3a2a"/>`;
    t += `<rect x="-3.2" y="-9.5" width="6.4" height="9.5" fill="#6e4126"/><rect x="-3.2" y="-9.5" width="6.4" height="9.5" fill="url(#rk-litH)"/><circle cx="1.8" cy="-4.6" r=".6" fill="#e8c76a"/>` + win(-10.4, -12.6) + win(5, -12.6);
    if (o.shut) t += `<g fill="#2f4f7a"><rect x="-12.4" y="-13" width="1.8" height="6.4"/><rect x="-4.6" y="-13" width="1.8" height="6.4"/><rect x="3.2" y="-13" width="1.8" height="6.4"/><rect x="10.8" y="-13" width="1.8" height="6.4"/></g>`;
    t += `</g>`;
    if (o.wet) t += `<path d="M-16 -10h38v11h-38z" fill="#3c7fb8" opacity=".74"/><path d="M-16 -10q7-2.4 13 0t13 0 12 0" stroke="#e3f4ff" stroke-width="1.3" fill="none"/>` + tex('M-16 -10h38v11h-38z', 'ripple', .7);
    return t + '</g>';
  }
  function wheel(x, y, r, o) {
    o = o || {}; const sp = o.spokes == null ? 5 : o.spokes, rr = r * .58;
    let t = `<g transform="translate(${f(x)} ${f(y)})"><circle r="${r}" fill="url(#rk-rubber)"/><circle r="${f(r * .97)}" fill="none" stroke="#000" stroke-opacity=".35" stroke-width="${f(r * .06)}"/>`;
    t += `<circle r="${f(rr)}" fill="url(#rk-rim)"/>`;
    if (sp) { let d = ''; for (let i = 0; i < sp; i++) { const a = i * 2 * Math.PI / sp + (o.rot || 0) * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a), w = .2;
      const p = (k, ang) => `${f(Math.cos(ang) * k)} ${f(Math.sin(ang) * k)}`; d += `M${p(rr * .3, a - w * 1.4)}L${p(rr * .92, a - w * .7)}L${p(rr * .92, a + w * .7)}L${p(rr * .3, a + w * 1.4)}Z`; void ca; void sa; }
      t += `<circle r="${f(rr * .92)}" fill="#3a4048"/><path d="${d}" fill="url(#rk-rim)"/>`; }
    t += `<circle r="${f(rr * .26)}" fill="#cfd5dc"/><circle r="${f(rr * .26)}" fill="url(#rk-sph)"/><circle r="${f(rr)}" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="${f(r * .05)}"/></g>`;
    return t;
  }
  /* a modern hatchback / sedan in side view, nose to the RIGHT (flip turns it round), wheels on y */
  function car(x, y, o) {
    o = o || {}; const c = o.col || '#c8202a', s = o.s || 1, dk = shade(c, -.45), md = shade(c, -.2);
    const body = 'M-74 -10C-75 -20 -72 -27 -63 -30L-44 -34C-34 -48 -22 -58 -2 -59L22 -58C36 -56 46 -46 56 -36L66 -34C74 -32 78 -26 77 -16L76 -6C75 -2 72 0 68 0H-70C-73 0 -74 -4 -74 -10Z';
    const glass = 'M-38 -35C-30 -47 -20 -53 -4 -54L20 -53C31 -51 40 -43 48 -35Z';
    let t = `<g transform="translate(${f(x)} ${f(y)}) scale(${o.flip ? -s : s} ${s})">${shadow(2, 1, 86, 7, .9)}`;
    t += `<path d="${body}" fill="${c}"/><path d="${body}" fill="url(#rk-paint)"/>`;
    t += `<path d="M-74 -12H77" stroke="${dk}" stroke-width="7" opacity=".55"/><path d="M-73 -8C-40 -7 40 -7 76 -8L75 -4C40 -3 -40 -3 -73 -4Z" fill="#1d2026" opacity=".75"/>`;
    t += `<path d="${glass}" fill="url(#rk-glass)"/><path d="M8 -54L6 -35" stroke="${dk}" stroke-width="4"/><path d="M-38 -35C-30 -47 -20 -53 -4 -54" stroke="${md}" stroke-width="2" fill="none"/>`;
    t += `<path d="M-30 -38L-8 -52L2 -52L-22 -36Z" fill="#fff" opacity=".28"/><path d="M14 -51L24 -51L12 -37L4 -37Z" fill="#fff" opacity=".18"/>`;
    t += `<path d="M-60 -27C-20 -32 30 -32 66 -27" stroke="#fff" stroke-width="1.6" opacity=".55" fill="none"/><path d="M-66 -23C-20 -26 30 -26 72 -22" stroke="${dk}" stroke-width=".9" opacity=".6" fill="none"/>`;
    t += `<path d="M4 -34V-8M-42 -33L-44 -10" stroke="${dk}" stroke-width="1.1" opacity=".8"/><rect x="-12" y="-27" width="9" height="2.4" rx="1.2" fill="${dk}"/><rect x="28" y="-27" width="9" height="2.4" rx="1.2" fill="${dk}"/>`;
    t += `<path d="M40 -37h9l1 5h-9z" fill="${md}"/><path d="M63 -29C70 -29 75 -26 76 -21L66 -22Z" fill="url(#rk-lamp)"/><path d="M-74 -24C-73 -28 -70 -29 -66 -29L-66 -21L-74 -20Z" fill="url(#rk-tail)"/>`;
    t += `<path d="M-64 -1A16 16 0 0 1 -26 -1" fill="#14161a"/><path d="M28 -1A16 16 0 0 1 66 -1" fill="#14161a"/>`;
    t += `<path d="${body}" fill="url(#rk-gloss)" opacity=".35"/>`;
    t += wheel(-45, 0, 15.5, { rot: o.rot }) + wheel(47, 0, 15.5, { rot: o.rot }) + '</g>';
    return t;
  }
  /* a box truck in side view, cab to the RIGHT, wheels on y */
  function truck(x, y, o) {
    o = o || {}; const c = o.col || '#2b66c6', s = o.s || 1, dk = shade(c, -.45);
    let t = `<g transform="translate(${f(x)} ${f(y)}) scale(${s})">${shadow(-6, 1, 140, 9, .9)}`;
    t += `<rect x="-128" y="-104" width="156" height="86" rx="3" fill="#e9edf1"/>` + tex([-128, -104, 156, 86], 'grain', .35) +
      `<g stroke="#b9c1ca" stroke-width="1.3">${[...Array(12)].map((_, i) => `<path d="M${-120 + i * 13} -102v82"/>`).join('')}</g><rect x="-128" y="-104" width="156" height="86" rx="3" fill="url(#rk-lit)" opacity=".8"/>` +
      `<rect x="-128" y="-104" width="156" height="5" fill="#cdd3da"/><rect x="-128" y="-22" width="156" height="5" fill="#9aa3ad"/>`;
    if (o.label) t += `<text x="-50" y="-55" text-anchor="middle" font-size="17" font-weight="900" fill="#1f2937">${o.label}</text>`;
    t += `<path d="M30 -16V-86C30 -89 32 -90 35 -90H62C67 -90 70 -88 72 -84L90 -56L98 -50C101 -48 102 -45 102 -42V-16Z" fill="${c}"/><path d="M30 -16V-86C30 -89 32 -90 35 -90H62C67 -90 70 -88 72 -84L90 -56L98 -50C101 -48 102 -45 102 -42V-16Z" fill="url(#rk-paint)"/>`;
    t += `<path d="M40 -84H63C66 -84 67 -83 68 -81L84 -56H40Z" fill="url(#rk-glass)"/><path d="M52 -82L62 -82L48 -58L40 -58Z" fill="#fff" opacity=".22"/><path d="M58 -56V-20" stroke="${dk}" stroke-width="1.2"/><rect x="44" y="-50" width="9" height="2.4" rx="1.2" fill="${dk}"/>`;
    t += `<rect x="96" y="-40" width="7" height="10" rx="2" fill="url(#rk-lamp)"/><rect x="94" y="-26" width="10" height="9" rx="2" fill="#2a2e35"/><path d="M32 -64H28V-54H32" fill="#2a2e35"/>`;
    t += `<rect x="-134" y="-20" width="240" height="10" rx="2" fill="#2a2e35"/><rect x="-134" y="-20" width="240" height="10" rx="2" fill="url(#rk-lit)" opacity=".6"/><rect x="-132" y="-17" width="6" height="7" fill="url(#rk-tail)"/>`;
    t += `<rect x="-118" y="-12" width="86" height="6" fill="#121417"/><path d="M45 -10A21 21 0 0 1 87 -10" fill="#121417"/><rect x="-28" y="-12" width="6" height="14" rx="1" fill="#1b1e23"/>`;
    t += wheel(-93, 0, 17.5, { rot: o.rot }) + wheel(-57, 0, 17.5, { rot: o.rot }) + wheel(66, 0, 17.5, { rot: o.rot }) + '</g>';
    return t;
  }
  function stars(w, h, n, seed, o) {
    o = o || {}; const r = rnd(seed || 7), C = ['#ffffff', '#ffffff', '#dfe8ff', '#fff3dc', '#cfe0ff', '#ffe4c8']; let t = '';
    for (let i = 0; i < n; i++) { const x = r() * w, y = r() * (o.maxY || h), big = r() < .07, rr = big ? 1.3 + r() * .7 : .35 + r() * .7, a = (.35 + r() * .65).toFixed(2), c = C[Math.floor(r() * C.length)];
      t += `<circle cx="${f(x)}" cy="${f(y)}" r="${rr.toFixed(2)}" fill="${c}" opacity="${a}"/>`;
      if (big) t += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(rr * 4)}" fill="url(#rk-glowW)" opacity=".35"/><path d="M${f(x - rr * 4)} ${f(y)}h${f(rr * 8)}M${f(x)} ${f(y - rr * 4)}v${f(rr * 8)}" stroke="${c}" stroke-width=".5" opacity=".5"/>`; }
    return `<g pointer-events="none">${t}</g>`;
  }
  return { init, load, ART, shade, shadow, tex, sky, cloud, ridge, tree, pine, reeds, house, wheel, car, truck, stars, rnd };
})();
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => RK.init()); else RK.init();
