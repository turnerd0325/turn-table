/* Turn-Table "Getting started" checklist for trial teachers.
   Drop-in for the teacher dashboard in /play/. Teacher pages only: nothing here runs on a student screen.
   Every threshold and price comes from the backend (tt_gs_config), so there is nothing to edit in this file.

   Use:  TTGettingStarted.mount(containerElement, { rpc, me, classId, siteHost, actions })
     rpc(fn, args)  the page's existing rpc() helper
     me             TA.me (teacher + classes, from tt_a_me)
     classId        the class currently selected on the dashboard
     siteHost       address students type, for the poster (defaults to location.host + /play; the site root is the teacher landing page)
     actions        { newClass(), classGames(), showCode() }  existing dashboard functions                     */
(function (global) {
  'use strict';

  var LAST = null; /* last status drawn, so a dashboard redraw does not blink */
  var CSS = [
    '.gs{margin:0 0 16px;display:grid;grid-template-columns:minmax(0,1fr) minmax(280px,340px);gap:16px;align-items:start}',
    '@media (max-width:980px){.gs{grid-template-columns:minmax(0,1fr)}}',
    '.gs-card{background:var(--card,#fff);border-radius:16px;border:1px solid rgba(18,40,59,.06);box-shadow:var(--tt-shadow,0 2px 10px rgba(20,33,61,.08));padding:24px 26px;color:var(--ink,#1b2433);min-width:0}',
    '@media (max-width:720px){.gs-card{padding:18px 16px}}',
    
    '.gs-head{display:flex;align-items:baseline;justify-content:space-between;gap:12px;flex-wrap:wrap;margin:0 0 4px}',
    '.gs-head{align-items:center}',
    '.gs-head h2{margin:0;font-size:24px}',
    '.gs-count{color:var(--tt-teal-ink,#5b6b86);background:var(--tt-teal-tint,#f1f4fa);border-radius:999px;padding:4px 12px;font-size:13px;font-weight:600}',
    '.gs-lead{color:var(--muted,#5b6b86);margin:0 0 16px;max-width:64ch}',
    '.gs-steps{list-style:none;margin:0;padding:0}',
    '.gs-step{position:relative;display:grid;grid-template-columns:28px minmax(0,1fr);column-gap:14px;padding:0 0 18px}',
    '.gs-step:last-child{padding-bottom:0}',
    '.gs-step::before{content:"";position:absolute;left:13px;top:30px;bottom:2px;width:2px;background:var(--line,#d5deee)}',
    '.gs-step:last-child::before{display:none}',
    '.gs-step.done::before{background:var(--accent,#2f6bff)}',
    '.gs-dot{width:28px;height:28px;border-radius:50%;border:2px solid var(--line,#d5deee);background:#fff;color:var(--muted,#5b6b86);display:flex;align-items:center;justify-content:center;font-size:14px;font-weight:700;transition:background-color .3s ease,border-color .3s ease,color .3s ease}',
    '.gs-step.current .gs-dot{border-color:var(--accent,#2f6bff);color:var(--accent,#2f6bff)}',
    '.gs-step.done .gs-dot{background:var(--accent,#2f6bff);border-color:var(--accent,#2f6bff);color:#fff}',
    '.gs-dot svg{width:14px;height:14px;display:block}',
    '.gs-body{min-width:0;padding-top:2px}',
    '.gs-title{margin:0;font-size:17px;font-weight:700;line-height:1.35}',
    '.gs-step.locked .gs-title,.gs-step.locked .gs-text{color:var(--muted,#5b6b86)}',
    '.gs-step.locked .gs-dot{background:#f4f7fc}',
    '.gs-text{margin:4px 0 0;color:var(--muted,#5b6b86);font-size:15px;line-height:1.5;max-width:64ch}',
    '.gs-state{margin:6px 0 0;font-size:14px;font-weight:600;color:var(--ink,#1b2433)}',
    '.gs-step.current .gs-body{background:var(--tt-teal-tint,#f4f7fe);border:1px solid var(--tt-teal-line,#d5deee);border-radius:14px;padding:14px 18px 16px;margin-top:-6px}',
    '.gs-step.done .gs-dot svg{animation:gsCheck .35s ease both}',
    '@keyframes gsCheck{from{opacity:0;transform:scale(.5)}to{opacity:1;transform:none}}',
    '@media (prefers-reduced-motion:reduce){.gs-step.done .gs-dot svg{animation:none}}',
    '.gs-row{margin:12px 0 0;display:flex;flex-wrap:wrap;gap:8px;align-items:center}',
    '.gs-link{text-align:left;font:inherit;font-size:14px;font-weight:600;background:none;border:0;padding:4px 0;color:var(--accent,#2f6bff);text-decoration:underline;text-underline-offset:3px;cursor:pointer}',
    '.gs-form{margin:14px 0 0;display:grid;gap:14px;max-width:640px}',
    '.gs-form label{display:block;font-weight:700;font-size:15px;margin:0 0 6px}',
    '.gs-form textarea{font:inherit;width:100%;min-height:84px;padding:10px 12px;border:2px solid var(--line,#d5deee);border-radius:10px;background:#fff;color:inherit;resize:vertical}',
    '.gs-form textarea:focus{border-color:var(--accent,#2f6bff);outline:none}',
    '.gs-form textarea:focus-visible,.gs-form input:focus-visible,.gs-link:focus-visible,.gs button:focus-visible,.gs-print button:focus-visible{outline:3px solid #ffb703;outline-offset:2px}',
    '.gs-hint{margin:6px 0 0;font-size:14px;line-height:1.5;color:var(--muted,#5b6b86)}',
    '.gs-check{display:flex;gap:10px;align-items:flex-start;font-size:15px}',
    '.gs-check input{width:18px;height:18px;margin:2px 0 0;flex:none}',
    '.gs-note{margin:0;padding:12px 14px;border-left:3px solid var(--line,#d5deee);background:#f7f9fd;border-radius:0 10px 10px 0;font-size:14px;line-height:1.5;color:var(--ink,#1b2433)}',
    '.gs-err{margin:0;font-size:14px;font-weight:600;color:var(--bad,#d64545);min-height:20px}',
    '.gs-price{position:relative;overflow:hidden}',
    '.gs-price::before{content:"";position:absolute;left:0;right:0;top:0;height:4px;background:linear-gradient(90deg,var(--tt-orange,#f5b700),#f2b27a)}',
    '.gs-price h3{margin:0 0 12px;font-size:13px;font-weight:600;letter-spacing:.1em;text-transform:uppercase;color:var(--muted,#5b6b86)}',
    '.gs-amounts{display:flex;flex-wrap:wrap;align-items:baseline;gap:6px 14px;margin:0 0 14px;padding:0 0 14px;border-bottom:1px solid var(--line,#d5deee)}',
    '.gs-now{color:var(--muted,#5b6b86);font-size:15px}',
    '.gs-now s{text-decoration-thickness:1px}',
    '.gs-new{font-family:var(--tt-display,inherit);font-size:44px;font-weight:600;line-height:1;letter-spacing:-.02em;color:var(--navy,#14213d)}',
    '.gs-new small{font-family:Inter,system-ui,sans-serif;font-size:15px;font-weight:500;letter-spacing:0;color:var(--muted,#5b6b86)}',
    '.gs-price p{margin:0 0 6px;font-size:15px;line-height:1.55;max-width:64ch}',
    '.gs-price p.gs-fine{color:var(--muted,#5b6b86);font-size:14px;margin:0}',
    '.gs-print{position:fixed;inset:0;z-index:1000;background:rgba(20,33,61,.55);overflow:auto;padding:24px 12px}',
    '.gs-sheet{background:#fff;color:#111;max-width:760px;margin:0 auto;border-radius:12px;padding:40px 44px;font-family:Georgia,"Times New Roman",serif}',
    '.gs-sheet h1{font-size:30px;margin:0 0 6px}',
    '.gs-sheet h2{font-size:18px;margin:26px 0 8px}',
    '.gs-sheet p{font-size:16px;line-height:1.55;margin:0 0 10px}',
    '.gs-sheet .gs-meta{color:#444;font-size:15px}',
    '.gs-sheet table{width:100%;border-collapse:collapse;font-size:16px;margin:8px 0 0}',
    '.gs-sheet th,.gs-sheet td{text-align:left;padding:9px 8px;border-bottom:1px solid #cfd6e2}',
    '.gs-sheet td.n,.gs-sheet th.n{text-align:right;font-variant-numeric:tabular-nums}',
    '.gs-poster{text-align:center}',
    '.gs-poster .gs-pcode{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:96px;font-weight:700;letter-spacing:.08em;margin:26px 0;padding:22px 10px;border:3px solid #111;border-radius:14px;overflow-wrap:anywhere}',
    '.gs-poster .gs-paddr{font-size:30px;font-weight:700;margin:6px 0 20px;overflow-wrap:anywhere}',
    '.gs-poster ol{display:inline-block;text-align:left;font-size:20px;line-height:1.7;margin:0;padding-left:24px}',
    '.gs-pbar{max-width:760px;margin:0 auto 12px;display:flex;gap:8px;justify-content:flex-end}',
    '@media (max-width:560px){.gs-card{padding:16px}.gs-sheet{padding:24px 18px}.gs-poster .gs-pcode{font-size:56px}.gs-row .btn{width:100%}}',
    '@media (prefers-reduced-motion:reduce){.gs-dot{transition:none}}',
    '@media print{body>*:not(.gs-print){display:none!important}.gs-print{position:static;background:none;padding:0;overflow:visible}.gs-pbar{display:none!important}.gs-sheet{max-width:none;border-radius:0;padding:0}}'
  ].join('\n');

  function css() {
    if (document.getElementById('gsCss')) return;
    var s = document.createElement('style'); s.id = 'gsCss'; s.textContent = CSS; document.head.appendChild(s);
  }
  function el(tag, props) {
    var e = document.createElement(tag), k, i, c;
    for (k in (props || {})) {
      var v = props[k];
      if (k === 'class') e.className = v;
      else if (k.slice(0, 2) === 'on') e.addEventListener(k.slice(2), v);
      else if (v === true) e.setAttribute(k, '');
      else if (v !== false && v != null) e.setAttribute(k, v);
    }
    for (i = 2; i < arguments.length; i++) {
      c = arguments[i];
      (Array.isArray(c) ? c : [c]).forEach(function (x) {
        if (x == null || x === false) return;
        e.appendChild(x.nodeType ? x : document.createTextNode(String(x)));
      });
    }
    return e;
  }
  function check() {
    var s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    s.setAttribute('viewBox', '0 0 16 16'); s.setAttribute('aria-hidden', 'true');
    var p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    p.setAttribute('d', 'M3 8.5l3.2 3.2L13 5'); p.setAttribute('fill', 'none'); p.setAttribute('stroke', 'currentColor');
    p.setAttribute('stroke-width', '2.2'); p.setAttribute('stroke-linecap', 'round'); p.setAttribute('stroke-linejoin', 'round');
    s.appendChild(p); return s;
  }
  function usd(n) { return '$' + n; }
  function day(d) { return d ? new Date(d).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' }) : ''; }
  function gameName(k) { k = String(k || ''); return k ? k.charAt(0).toUpperCase() + k.slice(1) : 'Game'; }
  function btn(text, fn, cls) { return el('button', { class: 'btn ' + (cls || ''), type: 'button', onclick: fn }, text); }

  /* ---------- printable pages ---------- */
  function sheet(title, content) {
    var prev = document.activeElement;
    var wrap = el('div', { class: 'gs-print', role: 'dialog', 'aria-modal': 'true', 'aria-label': title });
    function close() { document.removeEventListener('keydown', key); wrap.remove(); if (prev && prev.focus) prev.focus(); }
    function key(e) { if (e.key === 'Escape') close(); }
    var printBtn = btn('Print', function () { global.print(); });
    wrap.appendChild(el('div', { class: 'gs-pbar' }, printBtn, btn('Close', close, 'ghost')));
    wrap.appendChild(el('div', { class: 'gs-sheet' }, content));
    document.addEventListener('keydown', key);
    document.body.appendChild(wrap);
    printBtn.focus();
  }
  function poster(o, cls) {
    var host = o.siteHost || global.location.host + '/play';
    sheet('Class join-code poster', el('div', { class: 'gs-poster' },
      el('h1', null, cls.name),
      el('p', { class: 'gs-meta' }, 'Join our class on Turn-Table'),
      el('div', { class: 'gs-paddr' }, host),
      el('p', null, 'Class code'),
      el('div', { class: 'gs-pcode' }, cls.code),
      el('ol', null,
        el('li', null, 'Open ' + host),
        el('li', null, 'Choose "I\'m new here"'),
        el('li', null, 'Type the class code'),
        el('li', null, 'Pick a nickname, never your full name'),
        el('li', null, 'Pick a 4-digit PIN you will remember'))));
  }
  function summary(o, onErr) {
    o.rpc('tt_a_gs_summary', {}).then(function (r) {
      if (!r || !r.ok) return onErr();
      var range = r.from ? day(r.from) + ' to ' + day(r.to) : 'No games played yet';
      sheet('Class summary', el('div', null,
        el('h1', null, 'Turn-Table class summary'),
        el('p', { class: 'gs-meta' }, [r.teacher, r.school].filter(Boolean).join(' · ')),
        el('p', { class: 'gs-meta' }, 'Prepared ' + day(Date.now())),
        el('h2', null, 'Use so far'),
        el('table', null,
          el('tr', null, el('th', null, 'Students joined'), el('td', { class: 'n' }, r.students)),
          el('tr', null, el('th', null, 'Games played'), el('td', { class: 'n' }, r.games_played)),
          el('tr', null, el('th', null, 'Live class games hosted'), el('td', { class: 'n' }, r.live_games)),
          el('tr', null, el('th', null, 'Active classes'), el('td', { class: 'n' }, r.classes)),
          el('tr', null, el('th', null, 'Date range'), el('td', { class: 'n' }, range))),
        el('p', { class: 'gs-meta', style: 'margin-top:22px' }, 'This summary contains counts only. No student names or other student information are included.')));
    }).catch(onErr);
  }
  function results(o, cls, onErr) {
    o.rpc('tt_a_gs_results', { p_class: cls ? cls.id : null }).then(function (r) {
      if (!r || !r.ok) return onErr();
      var rows = r.rows || [];
      sheet('Class results', el('div', null,
        el('h1', null, 'Turn-Table class results'),
        el('p', { class: 'gs-meta' }, (cls ? cls.name : 'All classes') + ' · prepared ' + day(Date.now())),
        el('table', null,
          el('tr', null, el('th', null, 'Game'), el('th', { class: 'n' }, 'Games played'), el('th', { class: 'n' }, 'Students'), el('th', { class: 'n' }, 'Average score')),
          rows.length ? rows.map(function (x) {
            return el('tr', null, el('td', null, gameName(x.game)), el('td', { class: 'n' }, x.plays), el('td', { class: 'n' }, x.students), el('td', { class: 'n' }, x.avg));
          }) : el('tr', null, el('td', { colspan: 4 }, 'No games played yet.'))),
        el('p', { class: 'gs-meta', style: 'margin-top:22px' }, 'Averages are across all levels of a game. For timed games the score is a time in seconds, so lower is faster. No student names are included.')));
    }).catch(onErr);
  }

  /* ---------- the card ---------- */
  function mount(root, o) {
    css();
    o = o || {}; var A = o.actions || {};
    var open = false, busy = false, err = '', draft = { worked: '', not: '', quote: '', pub: false };
    root.classList.add('gs');

    function classes() { return ((o.me && o.me.classes) || []).filter(function (c) { return !c.archived; }); }
    function curClass() { var k = classes(); return k.filter(function (c) { return c.id === o.classId; })[0] || k[0] || null; }
    function call(fn) { return function () { if (typeof fn === 'function') fn(); }; }

    var who = String((o.me && o.me.teacher && (o.me.teacher.id || o.me.teacher.email || o.me.teacher.name)) || '');
    function load() {
      return o.rpc('tt_a_gs_status', {}).then(function (s) { draw(s && s.ok && s.show ? s : null); })
        .catch(function () { draw(null); });
    }

    function draw(S) {
      LAST = { who: who, s: S };
      root.replaceChildren();
      root.hidden = !S;
      if (!S) return;
      var C = S.config, N = S.counts, st = S.steps, cur = S.current_step, P = S.prices;
      var doneN = [st.create_class, st.whole_class, st.own_play, st.feedback].filter(Boolean).length;
      var failed = function () { err = 'That did not work. Try again.'; draw(S); };

      function step(n, done, title, text, state, action, reward) {
        var isCur = cur === n, locked = !done && !isCur;
        return el('li', { class: 'gs-step' + (done ? ' done' : isCur ? ' current' : ' locked'), 'aria-current': isCur ? 'step' : null },
          el('div', { class: 'gs-dot', 'aria-hidden': 'true' }, done ? check() : n),
          el('div', { class: 'gs-body' },
            el('h3', { class: 'gs-title' }, title,
              el('span', { style: 'position:absolute;left:-9999px' }, done ? ' (complete)' : isCur ? ' (current step)' : ' (not available yet)')),
            el('p', { class: 'gs-text' }, text),
            !done && state ? el('p', { class: 'gs-state' }, state) : null,
            isCur && action ? action : null,
            done && reward ? el('div', { class: 'gs-row' }, reward) : null,
            locked && n === 4 ? el('p', { class: 'gs-hint' }, 'Available once steps 1 to 3 are complete.') : null));
      }

      var form = null;
      if (cur === 4) {
        if (!open) {
          form = el('div', { class: 'gs-row' }, btn('Share feedback', function () { open = true; draw(S); var f = root.querySelector('#gsWorked'); if (f) f.focus(); }));
        } else {
          var w = el('textarea', { id: 'gsWorked', maxlength: 2000, required: true }); w.value = draft.worked;
          var d = el('textarea', { id: 'gsNot', maxlength: 2000, required: true }); d.value = draft.not;
          var q = el('textarea', { id: 'gsQuote', maxlength: 600, 'aria-describedby': 'gsQuoteHint' }); q.value = draft.quote;
          var p = el('input', { type: 'checkbox', id: 'gsPub' }); p.checked = draft.pub;
          var keep = function () { draft = { worked: w.value, not: d.value, quote: q.value, pub: p.checked }; };
          form = el('form', { class: 'gs-form', novalidate: true, onsubmit: function (e) {
              e.preventDefault(); keep();
              if (busy) return;
              if (!draft.worked.trim() || !draft.not.trim()) { err = 'Please answer the first two questions.'; draw(S); return; }
              busy = true; err = ''; draw(S);
              o.rpc('tt_a_gs_feedback', { p_worked: draft.worked, p_did_not_work: draft.not, p_student_quote: draft.quote.trim() || null, p_publish_ok: draft.pub })
                .then(function (r) {
                  busy = false;
                  if (r && r.ok) { open = false; draw(r.show ? r : null); return; }
                  if (r && r.error === 'done') { load(); return; }
                  err = r && r.error === 'steps' ? 'Steps 1 to 3 need to be complete first.' : r && r.error === 'text' ? 'Please answer the first two questions.' : 'That did not work. Try again.';
                  draw(S);
                }).catch(function () { busy = false; failed(); });
            } },
            el('p', { class: 'gs-note' }, 'Any honest feedback earns the same reward, including criticism.'),
            el('div', null, el('label', { for: 'gsWorked' }, 'What worked'), w),
            el('div', null, el('label', { for: 'gsNot' }, 'What did not work'), d),
            el('div', null, el('label', { for: 'gsQuote' }, 'Something a student said (optional)'), q,
              el('p', { class: 'gs-hint', id: 'gsQuoteHint' }, 'Write what a student actually said, in your own words. Do not include a name, the school, or anything that identifies a student.')),
            el('div', { class: 'gs-check' }, p, el('label', { for: 'gsPub', style: 'font-weight:400;margin:0' }, 'You may publish my feedback anonymously (optional)')),
            el('p', { class: 'gs-hint', style: 'margin:0' }, 'Feedback is collected from trial users who receive a price reduction for sharing it.'),
            el('p', { class: 'gs-err', role: 'alert' }, err),
            el('div', { class: 'gs-row', style: 'margin:0' },
              el('button', { class: 'btn', type: 'submit', disabled: busy }, busy ? 'Sending' : 'Send feedback'),
              el('button', { class: 'gs-link', type: 'button', onclick: function () { keep(); open = false; err = ''; draw(S); } }, 'Not now')));
        }
      }

      var cls = curClass();
      var steps = el('ol', { class: 'gs-steps' },
        step(1, st.create_class, 'Create your class',
          'A class gives your students a join code. One class is enough to begin.', null,
          el('div', { class: 'gs-row' }, btn('Create a class', call(A.newClass))),
          cls ? el('button', { class: 'gs-link', type: 'button', onclick: function () { poster(o, cls); } }, 'Print the join-code poster for ' + cls.name) : null),
        step(2, st.whole_class, 'Run it with your whole class',
          'Put the class code on the board so students can join, then host one live class game together.',
          Math.min(N.students, C.STEP2_MIN_STUDENTS) + ' of ' + C.STEP2_MIN_STUDENTS + ' students joined · ' + Math.min(N.live_games, C.STEP2_MIN_LIVE_GAMES) + ' of ' + C.STEP2_MIN_LIVE_GAMES + ' live class game hosted',
          el('div', { class: 'gs-row' }, N.students < C.STEP2_MIN_STUDENTS ? btn('Show the class code', call(A.showCode)) : btn('Open Class Games', call(A.classGames))),
          el('button', { class: 'gs-link', type: 'button', onclick: function () { summary(o, failed); } }, 'Print the class summary for your administrator')),
        step(3, st.own_play, 'Let students play on their own',
          'Give students time to play by themselves, in class or at home. This step is complete when ' + C.STEP3_MIN_STUDENTS + ' students each have ' + C.STEP3_MIN_PLAYS + ' or more scores.',
          Math.min(N.students_played, C.STEP3_MIN_STUDENTS) + ' of ' + C.STEP3_MIN_STUDENTS + ' students with ' + C.STEP3_MIN_PLAYS + ' or more scores',
          el('div', { class: 'gs-row' }, btn('Show the class code', call(A.showCode))),
          el('button', { class: 'gs-link', type: 'button', onclick: function () { results(o, cls, failed); } }, 'Print the class results report')),
        step(4, st.feedback, 'Share honest feedback',
          st.feedback ? 'Thank you. Your feedback was received.' : 'Three short questions about what worked and what did not.', null, form, null));

      root.appendChild(el('section', { class: 'gs-card', 'aria-labelledby': 'gsTitle' },
        el('div', { class: 'gs-head' },
          el('h2', { id: 'gsTitle' }, 'Getting started'),
          el('span', { class: 'gs-count' }, doneN + ' of 4 complete')),
        el('p', { class: 'gs-lead' }, S.all_done ? 'All four steps are complete.' : 'Four steps to see how Turn-Table works with your own students.'),
        cur !== 4 && err ? el('p', { class: 'gs-err', role: 'alert' }, err) : null,
        steps,
        S.all_done ? el('div', { class: 'gs-row' }, btn('Dismiss', function () {
          o.rpc('tt_a_gs_dismiss', {}).then(function (r) { draw(r && r.ok && r.show ? r : null); }).catch(failed);
        }, 'ghost sm')) : null));

      var locked = S.locked_price;
      root.appendChild(el('section', { class: 'gs-card gs-price', 'aria-labelledby': 'gsPriceTitle' },
        el('h3', { id: 'gsPriceTitle' }, 'Your locked-in price'),
        el('div', { class: 'gs-amounts' },
          el('span', { class: 'gs-new' }, usd(locked != null ? locked : P.standard), el('small', null, ' per year')),
          el('span', { class: 'gs-now' }, 'Current price ', el('s', null, usd(P.current) + ' per year'))),
        locked != null
          ? el('p', null, 'Your yearly price is locked in at ' + usd(locked) + ' for as long as you stay subscribed.')
          : el('p', null, 'Complete the four steps and your yearly price is locked in at ' + usd(P.standard) + ' for as long as you stay subscribed. Add something a student said and it drops to ' + usd(P.with_quote) + '.'),
        el('p', { class: 'gs-fine' }, 'We apply it to your plan within one business day.')));
    }

    if (LAST && LAST.who === who && LAST.s) draw(LAST.s);
    return load();
  }

  global.TTGettingStarted = { mount: mount };
})(window);
