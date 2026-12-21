import json,pathlib
here=pathlib.Path(__file__).parent
t=(here/'template.html').read_text()
g=json.loads((here/'games.json').read_text())
order={'life':0,'phys':1,'chem':2,'earth':3}

g.sort(key=lambda x:order[x['subj']])
import re
stats=json.loads((here/'stats.json').read_text())
def _std(x):
    out=set()
    for tok in x['std'].split('\u00b7'):
        m=re.match(r'^(?:MS-)?([A-Z]+)(\d)-(\d)$',tok.strip())
        if m and not tok.strip().startswith('HS-'): out.add(m.group(1)+m.group(2)+'-'+m.group(3))
    return out
n_std=len(set().union(*[_std(x) for x in g]))
n_tests=sum(1 for x in g if x.get('test',True))
SD=json.loads((here/'standards.json').read_text())
NY={'PS1-7','PS1-8','PS3-6'}
def _games_for(code):
    return [x['name'] for x in g if code in _std(x)]
def _li(code):
    if code=='PS1-1':
        gl='<b>Atom Builder</b>, <b>Compound Lab</b>, Speed Find <em>(supports)</em>, Element Trivia <em>(supports)</em>, Explore the Table <em>(supports)</em>'
    else:
        gl=', '.join('<b>'+n+'</b>' for n in _games_for(code))
    ny=code in NY
    return f'        <li><span class="nchip{" ny" if ny else ""}"><b>{"NYSSLS" if ny else "NGSS"}</b> MS-{code}</span><span class="ntx">{SD[code]}<small>{gl}</small></span></li>'
_all=sorted(set().union(*[_std(x) for x in g]),key=lambda c:(c.split('-')[0][:-1],int(c.split('-')[0][-1]),int(c.split('-')[1])))
_sec=lambda pre:[c for c in _all if re.match(pre+r'\d',c)]
for c in _all: assert c in SD, 'missing standard text: '+c
def _ul(lst):return '<ul>\n'+'\n'.join(_li(c) for c in lst)+'\n      </ul>'
ps,ls,es=_sec('PS'),_sec('LS'),_sec('ESS')
ngss=(f'      <div class="ngss-col"><h3><i style="background:var(--phys)"></i>Physical Science <small>{len(ps)} standards</small></h3>'+_ul(ps)+'</div>\n'
      f'      <div class="ngss-col"><h3><i style="background:var(--life)"></i>Life Science <small>{len(ls)} standards</small></h3>'+_ul(ls)+'\n'
      f'      <h3><i style="background:var(--earth)"></i>Earth and Space Science <small>{len(es)} standards</small></h3>'+_ul(es))
t=t.replace('{{NGSS_GRID}}',ngss)
t=(t.replace('{{N_GAMES}}',str(len(g))).replace('{{N_STD}}',str(n_std)).replace('{{N_TESTS}}',str(n_tests))
    .replace('{{STUDENTS}}',stats['students']).replace('{{STUDENTS_LABEL}}',stats['students_label']))
print('standards',n_std,'tests',n_tests,'students',stats['students'])
import sys;sys.path.insert(0,str(here));from pages import slug as _slug
t=t.replace('{{GAMES}}',json.dumps([{**{k:x[k] for k in ('subj','name','std','desc','svg')},'slug':_slug(x['name'])} for x in g]))
import sys;sys.path.insert(0,str(here));import seo;t=seo.apply(t,g)
t=t.replace('{{BASE}}','welcome/')
out=here.parent.parent/'index.html';out.write_text(t)
stub=here.parent.parent/'welcome'/'index.html'
stub.write_text('<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Turn-Table</title><meta name="robots" content="noindex"><link rel="canonical" href="https://turntable.thesciencehooklab.com/"><meta http-equiv="refresh" content="0;url=/"><script>location.replace("/"+location.search+location.hash)</script></head><body><a href="/">Turn-Table</a></body></html>\n')
print('games',len(g),'bytes',len(t))
import pages;print('seo pages',pages.build(g,SD))
