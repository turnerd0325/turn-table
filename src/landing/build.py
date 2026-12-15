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
t=(t.replace('{{N_GAMES}}',str(len(g))).replace('{{N_STD}}',str(n_std)).replace('{{N_TESTS}}',str(n_tests))
    .replace('{{STUDENTS}}',stats['students']).replace('{{STUDENTS_LABEL}}',stats['students_label']))
print('standards',n_std,'tests',n_tests,'students',stats['students'])
t=t.replace('{{GAMES}}',json.dumps([{k:x[k] for k in ('subj','name','std','desc','svg')} for x in g]))
import sys;sys.path.insert(0,str(here));import seo;t=seo.apply(t,g)
t=t.replace('{{BASE}}','welcome/')
out=here.parent.parent/'index.html';out.write_text(t)
stub=here.parent.parent/'welcome'/'index.html'
stub.write_text('<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Turn-Table</title><meta name="robots" content="noindex"><link rel="canonical" href="https://turntable.thesciencehooklab.com/"><meta http-equiv="refresh" content="0;url=/"><script>location.replace("/"+location.search+location.hash)</script></head><body><a href="/">Turn-Table</a></body></html>\n')
print('games',len(g),'bytes',len(t))
