"""Static pages for search engines and AI assistants: one page per game, one per subject,
one per standard, plus /games/ and /standards/ hubs and the sitemap. Called from build.py.
Plain HTML that reads fully without JavaScript, so every crawler sees the whole page."""
import html, json, re, pathlib, datetime
from game_pages import P, SUBJECTS, KEYS
from urllib.parse import quote

SITE = 'https://turntable.thesciencehooklab.com'
ROOT = pathlib.Path(__file__).resolve().parent.parent.parent
TODAY = datetime.date.today().isoformat()
NY = {'PS1-7', 'PS1-8', 'PS3-6'}
FREE = {'Speed Find', 'Cell Shop', 'Moonwatch'}
SUBJ_ORDER = ['life', 'phys', 'chem', 'earth']
E = html.escape

def slug(name):
    s = name.lower().replace('&', ' and ').replace('’', '').replace("'", '')
    return re.sub(r'[^a-z0-9]+', '-', s).strip('-')

def std_codes(g):
    out = []
    for tok in g['std'].split('\u00b7'):
        m = re.match(r'^(?:MS-)?([A-Z]+)(\d)-(\d)$', tok.strip())
        if m and not tok.strip().startswith('HS-'):
            c = m.group(1) + m.group(2) + '-' + m.group(3)
            if c not in out: out.append(c)
    return out

def std_key(c):
    a, b = c.split('-')
    return ({'PS': 0, 'LS': 1, 'ESS': 2}[a[:-1]], int(a[-1]), int(b))

def std_slug(c): return 'ms-' + c.lower()
def std_org(c): return 'NYSSLS' if c in NY else 'NGSS'

CSS = """
@font-face{font-family:"Bricolage";src:url(/welcome/fonts/bricolage.woff2) format("woff2");font-weight:200 800;font-display:swap}
@font-face{font-family:"Figtree";src:url(/welcome/fonts/figtree.woff2) format("woff2");font-weight:300 900;font-display:swap}
:root{--night:#071330;--ink:#14213d;--mut:#55617a;--line:#e3e8f2;--mist:#f4f7fc;--life:#3fc07c;--phys:#4f95ff;--chem:#a77bff;--earth:#f0a64a;--go:#ffcf3f}
*{box-sizing:border-box}body{margin:0;font:17px/1.6 Figtree,system-ui,sans-serif;color:var(--ink);background:#fff}
a{color:#2153d6}h1,h2,h3{font-family:Bricolage,Figtree,system-ui,sans-serif;line-height:1.15;margin:0 0 .5em}
h1{font-size:clamp(30px,4.4vw,46px)}h2{font-size:26px;margin-top:1.6em}h3{font-size:19px}
.top{background:var(--night);color:#fff}.top .in{max-width:1120px;margin:0 auto;padding:14px 20px;display:flex;gap:18px;align-items:center;flex-wrap:wrap}
.top a{color:#fff;text-decoration:none;font-weight:600;font-size:15px}.top .brand{font-family:Bricolage,sans-serif;font-size:21px;font-weight:800;margin-right:auto}
.top .cta{background:var(--go);color:var(--night);padding:8px 14px;border-radius:999px}
.wrap{max-width:1120px;margin:0 auto;padding:0 20px}.crumbs{font-size:14px;color:var(--mut);margin:22px 0 10px}.crumbs a{color:var(--mut)}
.hero{display:grid;grid-template-columns:1.1fr 1fr;gap:36px;align-items:center;margin-bottom:10px}
.hero .shot{border-radius:16px;overflow:hidden;border:1px solid var(--line);box-shadow:0 18px 40px rgba(7,19,48,.16);background:#0f1d42}
.hero .shot img,.hero .shot svg{display:block;width:100%;height:auto}
.kicker{font-weight:800;font-size:14px;letter-spacing:.06em;text-transform:uppercase;margin:0 0 8px}
.lead{font-size:19px;color:#2a3654}.chips{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0}
.chip{font-size:13px;font-weight:700;padding:4px 10px;border-radius:999px;background:var(--mist);border:1px solid var(--line);text-decoration:none;color:var(--ink)}
.btns{display:flex;gap:12px;flex-wrap:wrap;margin:18px 0}.btn{display:inline-block;padding:12px 20px;border-radius:999px;font-weight:800;text-decoration:none}
.btn.go{background:var(--go);color:var(--night)}.btn.ghost{border:2px solid var(--ink);color:var(--ink)}
.note{font-size:14px;color:var(--mut)}.cols{display:grid;grid-template-columns:1fr 1fr;gap:30px}
.box{background:var(--mist);border:1px solid var(--line);border-radius:14px;padding:18px 22px;margin:14px 0}
ul.std{list-style:none;padding:0}ul.std li{margin:0 0 10px}.code{font-weight:800;white-space:nowrap}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:18px;margin:16px 0 8px}
.card{display:block;text-decoration:none;color:var(--ink);border:1px solid var(--line);border-radius:14px;overflow:hidden;background:#fff;transition:transform .15s}
.card:hover{transform:translateY(-3px)}.card .art{aspect-ratio:16/9;overflow:hidden;background:#0f1d42}.card .art svg{width:100%;height:100%;display:block}
.card .tx{padding:12px 14px}.card b{display:block;font-size:17px}.card small{display:block;color:var(--mut);font-size:13.5px;line-height:1.45;margin-top:4px}
.card .s{font-size:12px;font-weight:800;color:var(--mut)}
.subj-life{color:#14824a}.subj-phys{color:#1f5fd0}.subj-chem{color:#6c3fd0}.subj-earth{color:#b86a06}
.faq dt{font-weight:800;margin-top:14px}.faq dd{margin:4px 0 0}
footer{background:var(--night);color:#c9d3ea;margin-top:60px;padding:30px 0;font-size:14px}footer a{color:#fff}
.gcr{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;margin:0 0 14px}
.gcr a{display:inline-flex;align-items:center;gap:10px;padding:6px 16px 6px 6px;border:1px solid #dadce0;border-radius:999px;background:#fff;color:#3c4043;font-weight:700;font-size:15px;text-decoration:none}
.gcr a:hover{background:#f6f8fc;border-color:#c4c7cc}.gcr a:focus-visible{outline:3px solid #1a73e8;outline-offset:2px}.gcr img{width:32px;height:32px;display:block}
.gcr .note{flex:1 1 220px;margin:0;line-height:1.4}
@media(max-width:820px){.hero,.cols{grid-template-columns:1fr}}
"""

def head(title, desc, path, ld, img=None):
    img = img or SITE + '/welcome/img/og-turntable.jpg'
    return (f'<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1">\n'
            f'<title>{E(title)}</title>\n<meta name="description" content="{E(desc)}">\n'
            f'<link rel="canonical" href="{SITE}{path}">\n<meta name="robots" content="index,follow,max-image-preview:large">\n'
            f'<link rel="icon" href="/icon.svg" type="image/svg+xml">\n'
            f'<meta property="og:type" content="website"><meta property="og:site_name" content="Turn-Table">\n'
            f'<meta property="og:title" content="{E(title)}"><meta property="og:description" content="{E(desc)}">\n'
            f'<meta property="og:url" content="{SITE}{path}"><meta property="og:image" content="{E(img)}">\n'
            f'<meta name="twitter:card" content="summary_large_image">\n'
            '<script type="application/ld+json">' + json.dumps({"@context": "https://schema.org", "@graph": ld}, ensure_ascii=False).replace('</', '<\\/') + '</script>\n'
            f'<style>{CSS}</style>\n</head>\n<body>\n'
            '<header class="top"><div class="in"><a class="brand" href="/">Turn-Table™</a>'
            '<a href="/games/">All games</a><a href="/standards/">Standards</a><a href="/#pricing">Pricing</a>'
            '<a href="/play/">Student sign-in</a><a class="cta" href="/play/?teacher=new">Free 7-day trial</a></div></header>\n<main class="wrap">\n')

FOOT = ('</main>\n<footer><div class="wrap"><p><b>Turn-Table</b> is over 40 standards-aligned science study and learning games for middle school (grades 6 to 8), '
        'built by Dennis Turner, a 7th grade science teacher in New York. Teachers in 34 states have tried Turn-Table. A <a href="https://thesciencehooklab.com">Science Hook Lab</a> product.</p>'
        '<p><a href="/">Home</a> · <a href="/games/">All games</a> · <a href="/standards/">Standards</a> · <a href="/privacy/">Privacy and student data</a> · '
        '<a href="/terms/">Terms</a> · <a href="/refund/">Refunds</a></p></div></footer>\n</body>\n</html>\n')

def crumbs(items):
    parts = [f'<a href="{u}">{E(n)}</a>' if u else E(n) for n, u in items]
    ld = {"@type": "BreadcrumbList", "itemListElement": [
        {"@type": "ListItem", "position": i + 1, "name": n, **({"item": SITE + u} if u else {})} for i, (n, u) in enumerate(items)]}
    return '<nav class="crumbs" aria-label="Breadcrumb">' + ' › '.join(parts) + '</nav>\n', ld

ORG = {"@type": "Organization", "@id": "https://thesciencehooklab.com/#org", "name": "The Science Hook Lab", "url": "https://thesciencehooklab.com"}
APP = {"@type": "WebApplication", "@id": SITE + "/#app", "name": "Turn-Table", "url": SITE + "/"}
AUTHOR = {"@type": "Person", "name": "Dennis Turner", "jobTitle": "Middle school science teacher"}

def card(g):
    s = g['subj']
    return (f'<a class="card" href="/games/{slug(g["name"])}/"><div class="art">{g["svg"]}</div><div class="tx">'
            f'<span class="s subj-{s}">{E(SUBJECTS[s]["name"])} · {E(g["std"])}</span><b>{E(g["name"])}</b>'
            f'<small>{E(P[g["name"]]["topic"])}</small></div></a>')

def shot(g):
    p = P[g['name']]
    if p.get('img'):
        return f'<img src="{p["img"]}" alt="{E(g["name"])} screenshot: {E(p["topic"])}">', SITE + p['img']
    return g['svg'].replace('aria-hidden="true"', f'aria-label="{E(g["name"])} game art"'), None

CLASSROOM_ICON = 'https://www.gstatic.com/classroom/logo_square_48.svg'   # Google's own icon, unchanged (share button guidelines)

def go_path(g): return f'/play/go/{slug(g["name"])}/'

def share(g):
    """Share to Google Classroom: Google's documented share link (classroom.google.com/share?url=...).
    Only the game's link goes to Classroom. No Google script runs on our page and nothing comes back to Turn-Table."""
    u = 'https://classroom.google.com/share?url=' + quote(SITE + go_path(g), safe='')
    return (f'<div class="gcr"><a href="{u}" target="_blank" rel="noopener" aria-label="Share {E(g["name"])} to Google Classroom (opens Google Classroom)">'
            f'<img src="{CLASSROOM_ICON}" width="32" height="32" alt="">Share to Google Classroom</a>'
            f'<p class="note">Posts a link to {E(g["name"])} in your class. Students log in with your class code and it opens. No student data comes to Turn-Table.</p></div>')

def go_page(g, img_url):
    """The page the shared link points to: a title and picture for Classroom's link preview, then straight into the game."""
    k, name = KEYS[g['name']], E(g['name'])
    dest = f'/play/?game={k}'
    img = img_url or SITE + '/welcome/img/og-turntable.jpg'
    return ('<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1">\n'
            f'<title>{name} | Turn-Table</title>\n<meta name="robots" content="noindex,follow">\n'
            f'<meta name="description" content="Play {name} on Turn-Table. Log in with your class code, nickname and PIN.">\n'
            '<meta property="og:type" content="website">\n<meta property="og:site_name" content="Turn-Table">\n'
            f'<meta property="og:title" content="{name} | Turn-Table">\n'
            f'<meta property="og:description" content="Log in with your class code, nickname and PIN, and {name} opens.">\n'
            f'<meta property="og:url" content="{SITE}{go_path(g)}">\n<meta property="og:image" content="{img}">\n'
            f'<meta http-equiv="refresh" content="0;url={dest}">\n'
            f'<script>location.replace("{dest}")</script>\n</head>\n<body><p><a href="{dest}">Open {name} on Turn-Table</a></p></body>\n</html>\n')

def trim(s, n=158):
    if len(s) <= n: return s
    return s[:n].rsplit(' ', 1)[0].rstrip(',;:') + '…'

def write(path, text):
    f = ROOT / path.strip('/') / 'index.html'
    f.parent.mkdir(parents=True, exist_ok=True)
    f.write_text(text)

def build(games, SD):
    for g in games:
        assert g['name'] in P, 'missing page words for ' + g['name']
        assert g['name'] in KEYS, 'missing app key for ' + g['name']
    byname = {g['name']: g for g in games}
    std_games = {}
    for g in games:
        for c in std_codes(g): std_games.setdefault(c, []).append(g)
    urls = ['/games/', '/standards/']

    # ---------- one page per game ----------
    for g in games:
        p, s, codes = P[g['name']], g['subj'], std_codes(g)
        path = f'/games/{slug(g["name"])}/'
        subj = SUBJECTS[s]
        title = f'{p["topic"]} | {g["name"]}'
        desc = trim(f'{g["name"]}: {p["lead"].split(". ")[0].rstrip(".")}. Grades 6-8, {g["std"]}. Built for Chromebooks.')
        img_html, img_url = shot(g)
        c_html, c_ld = crumbs([('Turn-Table', '/'), ('Games', '/games/'), (subj['name'], f'/games/{subj["slug"]}/'), (g['name'], None)])
        align = [{"@type": "AlignmentObject", "alignmentType": "teaches", "educationalFramework": std_org(c),
                  "targetName": "MS-" + c, "targetDescription": SD[c], "targetUrl": f'{SITE}/standards/{std_slug(c)}/'} for c in codes]
        lr = {"@type": "LearningResource", "@id": SITE + path + "#game", "name": g['name'], "url": SITE + path,
              "description": p['lead'], "learningResourceType": ["Educational game", "Interactive simulation"],
              "educationalLevel": "Grades 6-8 (middle school)", "audience": {"@type": "EducationalAudience", "educationalRole": "student"},
              "teaches": [x for x in p['learn']], "educationalAlignment": align, "inLanguage": "en-US",
              "isPartOf": {"@id": APP["@id"]}, "author": AUTHOR, "publisher": {"@id": ORG["@id"]},
              "isAccessibleForFree": g['name'] in FREE, **({"image": img_url} if img_url else {})}
        rel = sorted([x for x in games if x is not g and x['subj'] == s],
                     key=lambda x: (-len(set(std_codes(x)) & set(codes)), games.index(x)))[:4]
        std_li = ''.join(f'<li><a class="code" href="/standards/{std_slug(c)}/">{std_org(c)} MS-{c}</a>: {E(SD[c])}</li>' for c in codes)
        if not codes: std_li = '<li>Science practice 7: engaging in argument from evidence, with cases across life, physical and Earth science.</li>'
        hs = [t.strip() for t in g['std'].split('\u00b7') if t.strip().startswith('HS-')]
        test = g.get('test', True)
        b = c_html
        b += (f'<section class="hero"><div><p class="kicker subj-{s}">{E(subj["name"])} · Grades 6 to 8</p>'
              f'<h1>{E(g["name"])}: {E(p["topic"])}</h1><p class="lead">{E(p["lead"])}</p>'
              '<div class="chips">' + ''.join(f'<a class="chip" href="/standards/{std_slug(c)}/">{std_org(c)} MS-{c}</a>' for c in codes)
              + ''.join(f'<span class="chip">{E(h)} review</span>' for h in hs) + '<span class="chip">Runs in any browser</span><span class="chip">Built for Chromebooks</span></div>'
              '<div class="btns"><a class="btn go" href="/play/?teacher=new">Try it free for 7 days</a><a class="btn ghost" href="/#pricing">See pricing</a></div>'
              + ('<p class="note">One of the 3 games in Turn-Table’s free version.</p>' if g['name'] in FREE else '')
              + share(g)
              + f'</div><div class="shot">{img_html}</div></section>\n')
        b += '<div class="cols"><div><h2>What students practice</h2><ul>' + ''.join(f'<li>{E(x)}</li>' for x in p['learn']) + '</ul>'
        if p.get('packs'): b += '<h2>How the levels build</h2><ul>' + ''.join(f'<li>{E(x)}</li>' for x in p['packs']) + '</ul>'
        b += '</div><div>'
        if p.get('miss'): b += '<h2>When a student gets it wrong</h2>' + ''.join(f'<p>{E(x)}</p>' for x in p['miss'])
        b += f'<h2>Standards</h2><ul class="std">{std_li}</ul></div></div>\n'
        if g['name'] != 'Explore the Table': b += ('<h2>Why it’s different</h2><p>Most review games ask a couple of science questions, then reward students with game time that has nothing to do with science. '
              f'In Turn-Table, the game is the science: in {E(g["name"])}, every move is a science decision, so students can only win by understanding it.</p>\n')
        b += ('<h2>Using it in class</h2><div class="box"><ul>'
              '<li>Students sign in on a Chromebook with a nickname, a 4-digit PIN and your class code. No student email or real name.</li>'
              '<li>Every move is a science decision. Students predict first, and misses explain the science instead of just marking it wrong.</li>'
              + ('<li>Run a Pre-Test before the unit and a Post-Test after it to see each student’s growth.</li>' if test else '')
              + '<li>Switch the game on or off for each class, assign it with an optional due date, and see every student’s scores on your dashboard.</li>'
              + f'<li>Use Turn-Table with Google Classroom: the Share to Google Classroom button posts a link to {E(g["name"])}. Students open it, log in with your class code, and the game opens.</li>'
              '</ul></div>\n')
        b += (f'<h2>More {E(subj["name"].lower())} games</h2><div class="grid">' + ''.join(card(x) for x in rel) + '</div>'
              f'<p><a href="/games/{subj["slug"]}/">See all {E(subj["name"].lower())} games</a> · <a href="/games/">See all science study and learning games</a></p>\n')
        b += ('<h2>Questions teachers ask</h2><dl class="faq">'
              f'<dt>What grade is {E(g["name"])} for?</dt><dd>Middle school science, grades 6 to 8. It is built on '
              + (', '.join(f'{std_org(c)} MS-{c}' for c in codes) or 'science practice 7') + '.</dd>'
              f'<dt>Is {E(g["name"])} free?</dt><dd>Teachers can try every Turn-Table game free for 7 days. After that it is part of a Turn-Table membership, which covers every game. '
              + ('It is also one of the 3 games in the free version. ' if g['name'] in FREE else '') + '<a href="/#pricing">See pricing</a>.</dd>'
              '<dt>Do students need to install anything?</dt><dd>No. It runs in the browser on Chromebooks, laptops and tablets.</dd>'
              f'<dt>Does {E(g["name"])} work with Google Classroom?</dt><dd>Yes. The Share to Google Classroom button on this page posts a link to {E(g["name"])} in your class. '
              'Students open it, log in with your class code, nickname and PIN, and the game opens. Turn-Table does not connect to your Classroom roster, so no student names or accounts come to Turn-Table.</dd></dl>\n')
        ld = [ORG, APP, lr, c_ld]
        write(path, head(title, desc, path, ld, img_url) + b + FOOT)
        urls.append(path)
        write(go_path(g), go_page(g, img_url))   # not in the sitemap: noindex link page

    # ---------- subject pages ----------
    for s in SUBJ_ORDER:
        subj, gs = SUBJECTS[s], [g for g in games if g['subj'] == s]
        path = f'/games/{subj["slug"]}/'
        c_html, c_ld = crumbs([('Turn-Table', '/'), ('Games', '/games/'), (subj['name'], None)])
        codes = sorted({c for g in gs for c in std_codes(g)}, key=std_key)
        il = {"@type": "ItemList", "name": subj['h1'], "itemListElement": [
            {"@type": "ListItem", "position": i + 1, "url": f'{SITE}/games/{slug(g["name"])}/', "name": g['name']} for i, g in enumerate(gs)]}
        b = c_html + (f'<h1>{E(subj["h1"])}</h1><p class="lead">{len(gs)} games. {E(subj["blurb"])} Students predict, build and test, '
                      'and the game explains the science when a move is wrong.</p>'
                      '<div class="btns"><a class="btn go" href="/play/?teacher=new">Try every game free for 7 days</a></div>'
                      '<div class="grid">' + ''.join(card(g) for g in gs) + '</div>')
        b += '<h2>Standards covered</h2><ul class="std">' + ''.join(
            f'<li><a class="code" href="/standards/{std_slug(c)}/">{std_org(c)} MS-{c}</a>: {E(SD[c])}</li>' for c in codes) + '</ul>'
        b += '<p>' + ' · '.join(f'<a href="/games/{SUBJECTS[o]["slug"]}/">{E(SUBJECTS[o]["name"])} games</a>' for o in SUBJ_ORDER if o != s) + '</p>'
        write(path, head(f'{subj["h1"]} (NGSS) | Turn-Table', trim(f'{len(gs)} standards-aligned {subj["name"].lower()} games for grades 6 to 8. {subj["blurb"]}'), path, [ORG, APP, il, c_ld]) + b + FOOT)
        urls.append(path)

    # ---------- games hub ----------
    path = '/games/'
    c_html, c_ld = crumbs([('Turn-Table', '/'), ('Games', None)])
    il = {"@type": "ItemList", "name": "Turn-Table middle school science games", "itemListElement": [
        {"@type": "ListItem", "position": i + 1, "url": f'{SITE}/games/{slug(g["name"])}/', "name": g['name']} for i, g in enumerate(games)]}
    b = c_html + (f'<h1>Over 40 Science Study and Learning Games and Interactive Simulations for Middle School</h1>'
                  f'<p class="lead">Most review games ask a couple of science questions, then reward students with game time that has nothing to do with science. In Turn-Table, the game is the science: students predict, build and test, '
                  f'and every wrong move explains the science. All {len(games)} games are built on middle school NGSS standards and together cover {len(std_games)} of them. Teachers in 34 states have tried Turn-Table.</p>'
                  '<div class="btns"><a class="btn go" href="/play/?teacher=new">Try every game free for 7 days</a><a class="btn ghost" href="/standards/">Find a game by standard</a></div>')
    for s in SUBJ_ORDER:
        subj, gs = SUBJECTS[s], [g for g in games if g['subj'] == s]
        b += (f'<h2 id="{subj["slug"]}"><a href="/games/{subj["slug"]}/" style="color:inherit;text-decoration:none">{E(subj["name"])}</a> <small class="note">{len(gs)} games</small></h2>'
              '<div class="grid">' + ''.join(card(g) for g in gs) + '</div>')
    write(path, head(f'Over 40 Middle School Science Study and Learning Games (NGSS) | Turn-Table',
                     trim(f'Over 40 science study and learning games and simulations for grades 6 to 8, covering {len(std_games)} NGSS standards. Teachers in 34 states have tried Turn-Table.'),
                     path, [ORG, APP, il, c_ld]) + b + FOOT)

    # ---------- one page per standard ----------
    codes = sorted(std_games, key=std_key)
    for c in codes:
        path = f'/standards/{std_slug(c)}/'
        gs = std_games[c]
        org = std_org(c)
        c_html, c_ld = crumbs([('Turn-Table', '/'), ('Standards', '/standards/'), ('MS-' + c, None)])
        dt = {"@type": "DefinedTerm", "name": "MS-" + c, "description": SD[c], "inDefinedTermSet": "Next Generation Science Standards (NGSS)" if org == 'NGSS' else "New York State P-12 Science Learning Standards (NYSSLS)"}
        il = {"@type": "ItemList", "name": f'Games for MS-{c}', "itemListElement": [
            {"@type": "ListItem", "position": i + 1, "url": f'{SITE}/games/{slug(g["name"])}/', "name": g['name']} for i, g in enumerate(gs)]}
        b = c_html + (f'<p class="kicker">{org} middle school standard</p><h1>MS-{c} Games and Simulations</h1>'
                      f'<p class="lead"><b>In plain words:</b> {E(SD[c])}.</p>')
        if org == 'NYSSLS':
            b += '<p class="note">This is one of three New York (NYSSLS) middle school standards that NGSS does not have.</p>'
        if c == 'PS1-1':
            b += '<p class="note">Atom Builder and Compound Lab are built on this standard. Speed Find, Element Trivia and Explore the Table support it.</p>'
        for g in gs:
            p = P[g['name']]
            b += (f'<div class="box"><h3><a href="/games/{slug(g["name"])}/">{E(g["name"])}</a> <small class="note">{E(g["std"])}</small></h3>'
                  f'<p>{E(p["lead"])}</p><p><a href="/games/{slug(g["name"])}/">See how {E(g["name"])} teaches it</a></p></div>')
        nb = [x for x in codes if x.split('-')[0] == c.split('-')[0] and x != c]
        if nb: b += '<h2>Related standards</h2><ul class="std">' + ''.join(f'<li><a class="code" href="/standards/{std_slug(x)}/">MS-{x}</a>: {E(SD[x])}</li>' for x in nb) + '</ul>'
        b += '<div class="btns"><a class="btn go" href="/play/?teacher=new">Try it free for 7 days</a><a class="btn ghost" href="/standards/">All standards</a></div>'
        names = ', '.join(g['name'] for g in gs)
        write(path, head(f'MS-{c} Games and Simulations ({org}, Middle School) | Turn-Table', trim(f'{org} MS-{c} ({SD[c]}) for grades 6 to 8: {names}. Interactive Turn-Table games where students predict, build and test.'),
                         path, [ORG, APP, dt, il, c_ld]) + b + FOOT)
        urls.append(path)

    # ---------- standards hub ----------
    path = '/standards/'
    c_html, c_ld = crumbs([('Turn-Table', '/'), ('Standards', None)])
    b = c_html + (f'<h1>Science Games by NGSS Standard: Middle School</h1><p class="lead">Turn-Table covers {len(codes)} middle school standards: '
                  'every NGSS middle school life, physical, and Earth and space science standard, plus New York’s three extra ones (MS-PS1-7, MS-PS1-8 and MS-PS3-6). '
                  'Pick a standard to see the games built on it.</p>')
    for pre, name in (('PS', 'Physical Science'), ('LS', 'Life Science'), ('ESS', 'Earth and Space Science')):
        cs = [c for c in codes if re.match(pre + r'\d', c)]
        b += f'<h2>{name}</h2><ul class="std">' + ''.join(
            f'<li><a class="code" href="/standards/{std_slug(c)}/">{std_org(c)} MS-{c}</a>: {E(SD[c])}. <small class="note">'
            + ', '.join(f'<a href="/games/{slug(g["name"])}/">{E(g["name"])}</a>' for g in std_games[c]) + '</small></li>' for c in cs) + '</ul>'
    write(path, head(f'Middle School Science Games by NGSS Standard ({len(codes)} standards) | Turn-Table',
                     trim(f'Find a middle school science game for each NGSS standard. Turn-Table covers {len(codes)} middle school standards in life, physical, and Earth and space science.'),
                     path, [ORG, APP, c_ld]) + b + FOOT)

    # ---------- sitemap ----------
    T = TODAY
    rows = [('/', T, '1.0'), ('/games/', T, '0.9'), ('/standards/', T, '0.8')]
    rows += [(u, T, '0.8') for u in urls if u.startswith('/games/') and u != '/games/']
    rows += [(u, T, '0.6') for u in urls if u.startswith('/standards/') and u != '/standards/']
    rows += [('/schools/', '2026-12-27', '0.7')]
    rows += [('/privacy/', '2026-11-22', '0.5'), ('/terms/', '2026-11-22', '0.3'), ('/refund/', '2026-11-22', '0.3')]
    xml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + ''.join(
        f'  <url><loc>{SITE}{u}</loc><lastmod>{lm}</lastmod><priority>{pr}</priority></url>\n' for u, lm, pr in rows) + '</urlset>\n'
    (ROOT / 'sitemap.xml').write_text(xml)
    return len(urls) + 1
