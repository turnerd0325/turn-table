/* Turn-Table: open one game from a shared link (used by the Share to Google Classroom button).
   A link like /play/?game=crash remembers "crash" for this browser tab, takes it out of the address bar,
   and opens that game the first time the student menu shows (after the student signs in as usual).
   Nothing is sent anywhere and nothing about the student is read: it is only a game name kept in sessionStorage.
   The menu calls TTShareLink.afterMenu(api) each time it is drawn (src/ng/wire.js). The app's code lives in its own
   scope, so the menu hands over what is needed: api = { open(key), locked(key), pop(options) }. */
(function (global) {
  'use strict';
  var KEY = 'tt_share_game', MAX_AGE = 2 * 60 * 60 * 1000;   /* forget an unused link after 2 hours */
  var NAMES = {
    speed: 'Speed Find', trivia: 'Element Trivia', explore: 'Explore the Table', lab: 'Compound Lab', atom: 'Atom Builder',
    balance: 'Balance It', diner: 'Atom Diner', sep: 'Separation Station', evidence: 'Evidence Lab', laser: 'Laser Maze',
    blackout: 'Blackout!', coaster: 'Coaster Architect', courier: 'Space Courier', frozen: 'Keep It Frozen', fields: 'Field Golf',
    waves: 'Wave Tuner', cell: 'Cell Shop', ripple: 'Ripple', pup: 'Pup Predictor', drift: 'Island Drift', moon: 'Moonwatch',
    strata: 'Deep Time', pangaea: 'Pangaea Rebuild', weather: 'Weather Desk', casefile: 'Case Files', water: 'Water\u2019s Journey',
    rocks: 'Earth Engine', sunfac: 'Sun Factory', siege: 'Siege Lab', gravity: 'Gravity & Scale', ppen: 'Particle Pen',
    codeblue: 'Code Blue', ecoeng: 'Ecosystem Engineer', breeder: 'Breeder\u2019s Choice', steward: 'Planet Steward',
    hazard: 'Hazard HQ', bones: 'Bone Detective', prospect: 'Prospector', matlab: 'Material Lab', signal: 'Signal Station', crash: 'Crash Lab'
  };
  function read() {
    try {
      var o = JSON.parse(sessionStorage.getItem(KEY) || 'null');
      if (!o || !NAMES[o.k] || Date.now() - o.t > MAX_AGE) { sessionStorage.removeItem(KEY); return null; }
      return o.k;
    } catch (e) { return null; }
  }
  function clear() { try { sessionStorage.removeItem(KEY); } catch (e) {} }

  /* 1. on load: keep ?game=<key> and tidy the address bar (other parts of the address stay as they were) */
  try {
    var sp = new URLSearchParams(location.search), k = (sp.get('game') || '').toLowerCase();
    if (sp.has('game')) {
      if (NAMES[k]) sessionStorage.setItem(KEY, JSON.stringify({ k: k, t: Date.now() }));
      sp.delete('game');
      var q = sp.toString();
      history.replaceState(history.state, '', location.pathname + (q ? '?' + q : '') + location.hash);
    }
  } catch (e) {}

  /* 2. on the student sign-in screen: say which game will open */
  function note() {
    var g = read(), body = document.querySelector('#s-login .lgn-s .lgn-body');
    if (!body) return;
    var el = document.getElementById('lgnShare');
    if (!g) { if (el) el.remove(); return; }
    if (!el) {
      el = document.createElement('p'); el.id = 'lgnShare'; el.className = 'lgn-share'; el.setAttribute('role', 'status');
      el.style.cssText = 'margin:0 0 10px;padding:8px 12px;border-radius:10px;background:#fff6d6;border:1px solid #f2c94c;color:#3a2a00;font-size:.92rem;line-height:1.35';
      body.insertBefore(el, body.firstChild);
    }
    el.textContent = '';
    var b = document.createElement('b'); b.textContent = NAMES[g];
    el.append('Your teacher shared ', b, '. Log in and it opens right away.');
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', note); else note();

  /* 3. after the student menu is drawn: open the game once (or say it is locked) */
  function afterMenu(api) {
    var g = read();
    if (!g) return;
    var menu = document.getElementById('s-menu');
    if (!menu || menu.hidden) return;
    clear(); note();
    try {
      if (!api) return;
      if (api.locked(g)) {
        var t = document.querySelector('.ptile[data-k="' + g + '"]') || document.getElementById('menuHello');
        if (t) api.pop({ icon: 'lock', text: NAMES[g] + ' is locked for now. Ask your teacher!', kind: 'try', at: t });
        return;
      }
      api.open(g);
    } catch (e) { console.error(e); }
  }

  global.TTShareLink = { afterMenu: afterMenu, pending: read, names: NAMES };
})(window);
