/* ================= LIFE: BONE DETECTIVE (MS-LS4-2 · LS4-3) =================
   "Same bones, different jobs." A natural history lab with three kinds of evidence for shared ancestry:

   BONES: real limb skeletons side by side (arm, cat leg, whale flipper, bat wing, bird wing, frog, horse,
     butterfly). Students PREDICT whether the limbs share bones, then find the same bone in every limb.
     Checking colors every bone by type so the pattern jumps out. Then sort homologous from analogous.
   FOSSILS: order early whale fossils by their legs and nostrils, predict where to dig for a fish with
     wrist bones (the Tiktaalik story), and predict a missing horse foot from the pattern in the rocks.
   EMBRYOS: compare early embryos of a fish, a chicken and a human, sort embryos by stage, and build an
     evidence case for the whale's closest living relative.

   Pre/Post-Test (levels 2, 5, 8): one try, scored on the choices and the prediction. No timers. */

SUBJ_GAMES.life.push('bones');SUBJ_OF.bones='life';
Object.assign(ART.P,{bone:'<path d="M7.5 4.5a2.4 2.4 0 0 0-3 3l1.3 1.3-.6.6a2.4 2.4 0 1 0 3.4 3.4l6.4-6.4a2.4 2.4 0 1 0 3.4-3.4l.6-.6-1.3-1.3a2.4 2.4 0 0 0-3-3" transform="translate(1 4)"/><path d="M5 19l14-14"/>'});

const BN_W=760,BN_H=420;
const BN_GRP={hum:['Upper arm bone','#e5484d'],ru:['Lower arm bones','#2f7ae0'],car:['Wrist bones','#e0a21a'],dig:['Finger bones','#1f9d55']};
const BN_IVORY='#f4ead2',BN_BSTK='#8a7a5a';

/* ---------------- limb skeletons (each in a 180 x 320 box) ---------------- */
const BN_LIMB={
  human:{n:'Human arm',job:'grabbing',skin:'M66 6C82 2 104 2 116 8L118 132C118 150 122 214 120 244C128 262 134 286 126 304C116 318 96 330 84 326C70 322 52 304 44 292C38 282 58 262 62 250C58 214 62 150 64 132Z',sk:'#f2c7a8',
    hum:[90,14,90,128,15],ru:[[80,138,74,236,9],[101,138,106,236,9]],car:[[76,250,6],[90,247,6],[104,250,6],[82,262,6],[98,262,6]],
    dig:[[[70,262],[56,280],[48,296]],[[80,272],[76,294],[74,312]],[[90,274],[90,298],[90,318]],[[100,272],[104,294],[106,312]],[[109,266],[118,284],[122,300]]],dw:6},
  cat:{n:'Cat leg',job:'walking',skin:'M74 4C92 0 116 6 120 20L112 120C110 160 108 210 108 238C118 252 122 288 116 302C104 312 78 312 64 302C58 286 66 258 74 240C74 210 76 160 78 120Z',sk:'#d8b48a',
    hum:[92,14,100,110,14],ru:[[92,120,84,232,8],[106,118,98,232,8]],car:[[84,244,6],[96,244,6],[90,255,6]],
    dig:[[[78,262],[72,284],[70,296]],[[86,264],[84,290],[84,304]],[[96,264],[98,290],[98,304]],[[104,262],[110,284],[112,296]],[[76,250],[66,262]]],dw:6},
  whale:{n:'Whale flipper',job:'swimming',skin:'M70 4C120 4 134 60 136 140C140 220 112 318 90 318C66 318 44 222 44 150C44 70 52 4 70 4Z',sk:'#7a94b8',
    hum:[90,16,92,80,24],ru:[[80,92,74,136,14],[104,92,110,136,14]],car:[[76,150,7],[90,148,7],[104,150,7],[84,162,6],[98,162,6]],
    dig:[[[70,170],[62,196],[56,220]],[[80,174],[76,206],[72,238],[70,266],[70,288]],[[90,176],[90,210],[90,244],[90,276],[90,306]],[[100,174],[104,206],[108,236],[110,262]],[[110,170],[118,196],[122,218]]],dw:7},
  bat:{n:'Bat wing',job:'flying',skin:'M14 14L104 160L170 150L180 272C162 282 150 300 146 318C122 300 102 312 86 314C58 262 28 160 4 60Z',sk:'#9a7a8a',
    hum:[28,20,66,96,10],ru:[[70,104,118,186,7],[66,110,108,186,3]],car:[[120,194,5],[129,190,5],[124,203,5]],
    dig:[[[118,186],[110,170],[104,160]],[[129,192],[152,170],[170,152]],[[132,198],[160,220],[176,248],[178,272]],[[128,204],[140,248],[146,290],[146,316]],[[122,206],[110,250],[96,290],[86,312]]],dw:4},
  bird:{n:'Bird wing',job:'flying',skin:'',sk:'#c8d0e0',feather:true,
    hum:[40,20,72,100,10],ru:[[76,108,112,188,8],[70,112,104,190,5]],car:[[116,196,6],[110,205,5]],
    dig:[[[114,198],[102,214]],[[120,204],[136,236],[148,268],[152,290]],[[114,210],[122,238]]],dw:5},
  frog:{n:'Frog front leg',job:'hopping',skin:'M72 8C90 4 110 6 114 16L110 120C110 170 112 200 112 216C124 232 136 270 128 290C112 300 70 304 52 290C48 270 64 232 72 216C72 200 74 170 74 120Z',sk:'#8ac06a',
    hum:[90,20,92,110,12],ru:[[92,118,90,210,13]],car:[[82,222,6],[96,222,6],[90,233,5]],
    dig:[[[80,240],[66,264],[58,284]],[[86,244],[80,272],[76,296]],[[96,244],[100,272],[104,296]],[[102,240],[116,262],[124,282]]],dw:5},
  horse:{n:'Horse front leg',job:'running',skin:'M70 2C92 0 118 4 122 16L114 90C112 140 110 186 110 206C112 240 108 280 106 296L112 318H74L80 296C78 280 74 240 76 206C76 186 74 140 72 90Z',sk:'#a8784a',
    hum:[92,10,100,80,18],ru:[[96,88,92,190,14],[106,90,104,130,5]],car:[[86,202,7],[100,202,7],[93,214,6]],
    dig:[[[93,222],[93,282],[93,298],[93,310]],[[84,224],[84,252]],[[102,224],[102,252]]],dw:11,hoof:true},
  penguin:{n:'Penguin flipper',job:'swimming',skin:'M60 10C90 4 104 20 104 60C108 140 124 220 118 280C114 306 104 312 98 290C86 240 70 180 62 120C56 70 48 20 60 10Z',sk:'#3a4a6a',
    hum:[70,24,82,92,14],ru:[[84,100,98,168,11],[74,102,86,170,8]],car:[[98,180,7],[88,184,6]],dig:[[[98,190],[106,236],[110,274]],[[88,192],[90,222]]],dw:7},
  bug:{n:'Butterfly wing',job:'flying',skin:'',sk:'#f2a640',bug:true}
};
/* ---------------- levels ---------------- */
const BN_LEVELS=[
  /* Pack 1: Same bones, different jobs */
  {name:'Four limbs',kind:'bones',limbs:['human','cat','whale','bat'],target:'hum',
   q:{t:'Do a whale flipper, a bat wing and a cat leg have the same bones as your arm?',o:[['same','Yes, the same bones in different shapes'],['diff','No, each has its own kind of bones'],['bat','Only the cat. Wings and flippers are different']]},ans:'same',
   story:'Four limbs from four animals. Predict whether they share bones, then tap the upper arm bone in every limb.',
   clue:'The upper arm bone is the single long bone closest to the body.',
   fact:'Scientists call bones like these homologous: the same bones, inherited from a shared ancestor, reshaped for different jobs.'},
  {name:'Finger bones',kind:'bones',limbs:['bird','frog','horse','bug'],target:'dig',
   q:{t:'Which of these limbs has NO finger bones?',o:[['bug','The butterfly wing'],['horse','The horse leg'],['bird','The bird wing']]},ans:'bug',
   story:'Find the finger bones in each limb. Careful: if a limb has no bones at all, mark it.',
   clue:'Finger bones are the small bones at the end of the limb, past the wrist. Some animals have very few left.',
   fact:'A horse stands on one giant finger: its hoof is a huge fingernail. Two thin "splint" bones are all that is left of two more fingers.'},
  {name:'Same job, different build',kind:'sort',
   cards:{bat:{n:'Bat wing',bin:'arm',limb:'bat'},bird:{n:'Bird wing',bin:'arm',limb:'bird'},dol:{n:'Dolphin flipper',bin:'arm',limb:'whale'},pen:{n:'Penguin flipper',bin:'arm',limb:'penguin'},
     bug:{n:'Insect wing',bin:'diff',limb:'bug'},shark:{n:'Shark fin',bin:'diff',shark:true}},
   q:{t:'What does having the same bones tell us about two animals?',o:[['anc','They share a common ancestor'],['job','They do the same job'],['place','They live in the same place']]},ans:'anc',
   story:'Tap each card to sort it: does it have the same bones as your arm, or does it do a job like flying or swimming with a different build?',
   clue:'Ignore the job. Look inside: upper arm, lower arm, wrist, fingers?',
   fact:'Wings evolved separately in insects, birds and bats. Same job, different build: scientists call that analogous.'},
  /* Pack 2: Clues in fossils */
  {name:'Walking whales',kind:'order',show:['rod','pak','dor','amb'],
   fos:{pak:{n:'Pakicetus',age:50,legF:1,legH:1,nos:.05,len:.9},amb:{n:'Ambulocetus',age:49,legF:.85,legH:1.1,nos:.12,len:1.05},rod:{n:'Rodhocetus',age:47,legF:.55,legH:.5,nos:.35,len:1.15},dor:{n:'Dorudon',age:40,flip:true,legH:.14,nos:.7,len:1.3,fluke:true}},
   q:{t:'Whales came from land animals. What will happen to the back legs over time?',o:[['shrink','They shrink'],['grow','They grow bigger'],['same','They stay the same']]},ans:'shrink',
   story:'Four early whale fossils. Predict how the back legs change, then tap them in order from oldest to youngest, using the legs and the nostril.',
   clue:'Modern whales have no back legs and breathe through a blowhole on top of the head.',
   fact:'Modern whales still have tiny hip bones buried in their bodies, left over from their four-legged ancestors.'},
  {name:'Where to dig',kind:'dig',layers:[{age:365,n:'Four-legged animals'},{age:375,n:'Nothing found yet'},{age:385,n:'Fish only'}],
   feats:{wrist:['Fins with wrist bones',1],neck:['A neck',1],lung:['Gills and lungs',1],feath:['Feathers',0],hoof:['Hooves',0]},pick:3,
   q:{t:'Fish came before four-legged animals. Which rock layer should we dig in to find a fish with leg-like fins?',o:[[0,'365 million years old'],[1,'375 million years old'],[2,'385 million years old']]},ans:1,
   story:'You’re in the Arctic, looking for a link between fish and four-legged animals. Predict which rock layer to dig in, and choose 3 features you expect it to have.',
   clue:'An in-between animal should be found in rock with an in-between age.',
   fact:'In 2004, scientists used exactly this prediction to find Tiktaalik in 375-million-year-old rock in the Canadian Arctic.'},
  {name:'Horse toes',kind:'feet',
   line:[{age:55,n:'Eohippus',t:[.75,1,1,.75]},{age:35,n:'Mesohippus',t:[.85,1,.85]},{age:20,n:'?'},{age:5,n:'Pliohippus',t:[.22,1,.22]},{age:0,n:'Horse today',t:[.15,1,.15],hoof:true}],
   cands:{A:[.5,1,.5],B:[.9,1,.95,.9,.8],C:[0,1,0]},cans:'A',
   q:{t:'What pattern do the horse feet show over time?',o:[['fewer','The side toes shrink'],['more','More toes grow'],['none','No pattern']]},ans:'fewer',
   story:'Five horse feet from five rock layers. One is missing. Predict the pattern, then pick the foot that belongs in the 20-million-year-old layer.',
   clue:'The missing foot should fit between the 35-million-year-old foot and the 5-million-year-old foot.',
   fact:'The fossil horse from 20 million years ago, Merychippus, stood on its middle toe. Its side toes no longer touched the ground.'},
  /* Pack 3: Clues in embryos */
  {name:'Early embryos',kind:'embryo',sp:['chick','fish','human'],
   feats:{tail:['A tail',1],arch:['Gill-like pouches in the neck',1],back:['A backbone forming',1],fur:['Hair',0],feath:['Feathers',0],fin:['Fins',0]},pick:3,
   q:{t:'Which look more alike: these animals as embryos or as adults?',o:[['emb','As embryos'],['adult','As adults'],['same','Just as alike either way']]},ans:'emb',
   story:'Three early embryos. One will hatch from an egg as a chick, one will be a fish, and one will be a human baby. Predict, then choose 3 features all three share.',
   clue:'Look along the back, the neck and the end of the body.',
   fact:'Human embryos have a tail and gill-like pouches for a few weeks. The pouches become parts of the jaw, ear and throat.'},
  {name:'Embryo lineup',kind:'match',sp:['fish','chick','human'],
   q:{t:'Which stage will be hardest to tell apart?',o:[['early','The earliest stage'],['mid','The middle stage'],['late','The latest stage']]},ans:'early',
   story:'Nine embryo pictures got mixed up. Put each one in its row (fish, chicken, human) and its stage. Tap a picture, then tap its spot.',
   clue:'Start with the latest stage. Then look for small clues: a big yolk ball means fish, a huge eye means chick, a big head means human.',
   fact:'Embryos of related animals look most alike early on and grow more different as they develop.'},
  {name:'The whale case',kind:'case',
   claims:[['hippo','Hippos and other hoofed mammals'],['shark','Sharks'],['octo','Octopuses']],ans:'hippo',
   ev:{fing:['Whale flippers have arm, wrist and finger bones, like a hippo’s leg',1],buds:['Whale embryos grow back leg buds that later disappear',1],ankle:['Early whale fossils have the same double-knob ankle bone as hippos',1],
     shape:['Whales and sharks both have a smooth, torpedo shape',0],ocean:['Whales and sharks both live in the ocean',0],fins:['Whales and sharks both have a fin on the back',0]},pick:3,
   story:'Is a whale more closely related to a shark or to a hippo? Make your claim, then choose the 3 strongest pieces of evidence.',
   clue:'The strongest evidence shows shared bones or shared development, not a shared job or home.',
   fact:'DNA confirms what bones and embryos suggested: hippos are whales’ closest living relatives.'}
];
const BN_PACKS={0:'Same bones, different jobs · LS4-2',3:'Clues in fossils · LS4-2',6:'Clues in embryos · LS4-3'};

/* ---------------- painting helpers ---------------- */
const bnLG=(id,a,b,v)=>`<linearGradient id="${id}" x1="0" y1="0" x2="${v?0:1}" y2="${v?1:0}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const bnPill=(x,y,txt,o)=>{o=o||{};const fs=o.fs||15,w=Math.round(txt.length*fs*.56+18),ax=o.anchor==='middle'?x-w/2:o.anchor==='end'?x-w:x;
  return `<g pointer-events="none"><rect x="${ax}" y="${y-fs-4}" width="${w}" height="${fs+12}" rx="${(fs+12)/2}" fill="${o.bg||'#fff'}" opacity="${o.op||.95}"/><text x="${ax+w/2}" y="${y+1}" text-anchor="middle" font-size="${fs}" font-weight="900" fill="${o.fg||'#1b2a4a'}">${txt}</text></g>`;};
const bnTxt=(x,y,txt,fs,col,anc)=>`<text x="${x}" y="${y}" text-anchor="${anc||'start'}" font-size="${fs}" font-weight="900" fill="${col||'#fff'}" stroke="#14213d" stroke-width="4" stroke-linejoin="round" paint-order="stroke" pointer-events="none">${txt}</text>`;
const bnBone=(x1,y1,x2,y2,w,c,stk)=>{const r=w*.62;return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stk||BN_BSTK}" stroke-width="${w+3}" stroke-linecap="round"/><circle cx="${x1}" cy="${y1}" r="${r+1.5}" fill="${stk||BN_BSTK}"/><circle cx="${x2}" cy="${y2}" r="${r+1.5}" fill="${stk||BN_BSTK}"/><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/><circle cx="${x1}" cy="${y1}" r="${r}" fill="${c}"/><circle cx="${x2}" cy="${y2}" r="${r}" fill="${c}"/><line x1="${x1+(x2-x1)*.15}" y1="${y1+(y2-y1)*.15}" x2="${x1+(x2-x1)*.85}" y2="${y2+(y2-y1)*0-(y2-y1)*.15}" stroke="#fff" stroke-opacity=".35" stroke-width="${Math.max(1.4,w*.25)}" stroke-linecap="round" transform="translate(${-w*.18} 0)"/>`;};
const bnLab=`<defs>${bnLG('bnlab','#1d2a48','#101a30',true)}<pattern id="bngrid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="#fff" stroke-opacity=".06"/></pattern><radialGradient id="bnvig" cx=".5" cy=".45" r=".78"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></radialGradient>${bnLG('bnslab','#cdbb98','#a8936c',true)}${bnLG('bnegg','#fff8ea','#efe2c6',true)}</defs><rect width="${BN_W}" height="${BN_H}" fill="url(#bnlab)"/><rect width="${BN_W}" height="${BN_H}" fill="url(#bngrid)"/>`;
const bnVig=`<rect width="${BN_W}" height="${BN_H}" fill="url(#bnvig)" pointer-events="none"/>`;

/* one limb, drawn in its 180 x 320 box. col(group) gives each group's fill; z(group) gives a tap id */
function bnLimb(key,col,z,sc){const L=BN_LIMB[key];let t='';sc=sc||1;
  if(L.bug){t+=`<g ${z?z('wing'):''}><path d="M46 70C80 30 140 6 172 20C178 70 160 128 132 150C104 166 70 164 48 156Z" fill="#f2a640" stroke="#6a3a08" stroke-width="3.4"/>
      <path d="M48 170C90 168 150 182 160 220C166 262 130 300 96 304C70 306 54 276 48 236Z" fill="#f6b85a" stroke="#6a3a08" stroke-width="3.4"/>
      <path d="M48 156L60 40M48 156L110 40M48 156L160 40M48 156L170 90M48 156L140 146M48 170L150 200M48 170L150 260M48 170L100 300M48 170L66 296" stroke="#6a3a08" stroke-width="2" fill="none" opacity=".7"/>
      <path d="M150 24C170 40 176 70 168 98" stroke="#2a1a08" stroke-width="12" fill="none" opacity=".85"/><g fill="#fff"><circle cx="160" cy="44" r="3.4"/><circle cx="168" cy="64" r="3"/><circle cx="162" cy="84" r="3"/></g>
      <circle cx="120" cy="246" r="12" fill="#2a1a08"/><circle cx="120" cy="246" r="5" fill="#7ad0ff"/>
      <ellipse cx="42" cy="160" rx="8" ry="110" fill="#3a2a1a"/><circle cx="42" cy="44" r="10" fill="#3a2a1a"/><path d="M38 36q-10-20-4-32M46 36q6-22 18-28" stroke="#3a2a1a" stroke-width="2.4" fill="none"/></g>`;return t;}
  if(L.feather)t+=`<g opacity=".9">${[[60,60,140,150],[90,110,168,200],[120,170,176,250],[140,200,176,300],[150,230,160,318],[120,190,120,310],[96,150,84,290],[70,110,52,250]].map(([x1,y1,x2,y2])=>`<path d="M${x1} ${y1}Q${(x1+x2)/2+14} ${(y1+y2)/2} ${x2} ${y2}Q${(x1+x2)/2-6} ${(y1+y2)/2+8} ${x1} ${y1}Z" fill="#dde4f2" stroke="#8a96b0" stroke-width="2"/>`).join('')}</g>`;
  else t+=`<path d="${L.skin}" fill="${L.sk}" opacity=".42" stroke="${L.sk}" stroke-width="3"/>`;
  const g=(grp,inner)=>`<g ${z?z(grp):''} class="bng">${inner}</g>`;
  t+=g('hum',bnBone(...L.hum,col('hum')));
  t+=g('ru',L.ru.map(b=>bnBone(...b,col('ru'))).join(''));
  t+=g('car',L.car.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r+1.5}" fill="${BN_BSTK}"/><circle cx="${x}" cy="${y}" r="${r}" fill="${col('car')}"/>`).join(''));
  let d='';L.dig.forEach(p=>{for(let i=1;i<p.length;i++)d+=bnBone(p[i-1][0],p[i-1][1],p[i][0],p[i][1],L.dw*(i===1?1:.86),col('dig'));});
  if(L.hoof)d+=`<path d="M78 306h30l6 14H72z" fill="#3a2a1a" stroke="#1a0e06" stroke-width="2"/>`;
  t+=g('dig',d);return t;}

/* a light version (plain lines) for the menu thumbnail */
function bnLite(k){const L=BN_LIMB[k],c=g=>BN_GRP[g][1],ln=(x1,y1,x2,y2,w,g)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c(g)}" stroke-width="${w}" stroke-linecap="round"/>`;
  let t=`<path d="${L.skin}" fill="${L.sk}" opacity=".45"/>`+ln(...L.hum,'hum')+L.ru.map(b=>ln(...b,'ru')).join('')+L.car.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c('car')}"/>`).join('');
  L.dig.forEach(p=>{for(let i=1;i<p.length;i++)t+=ln(p[i-1][0],p[i-1][1],p[i][0],p[i][1],L.dw,'dig');});return t;}
/* shark fin and penguin flipper, for the sorting cards */
const bnShark=`<path d="M40 300C70 220 100 110 150 20C150 120 160 220 176 300Z" fill="#8a9ab8" stroke="#4a5a78" stroke-width="3"/>${[...Array(9)].map((_,i)=>`<path d="M${62+i*12} 292L${100+i*6} ${120+i*10}" stroke="#d8e0ec" stroke-width="3"/>`).join('')}<path d="M40 300h136" stroke="#4a5a78" stroke-width="4"/>`;

/* ---------------- fossils ---------------- */
function bnWhaleFos(f,ox,oy,show){const len=f.len,sk0=24,sk1=92,y=56,end=Math.min(336,sk1+200*len);let t='';
  t+=`<path d="M${sk0} ${y+2}L${sk0+30} ${y-10}Q${sk1-6} ${y-18} ${sk1} ${y-2}L${sk1} ${y+10}Q${sk0+40} ${y+20} ${sk0} ${y+8}Z" fill="${BN_IVORY}" stroke="${BN_BSTK}" stroke-width="2.4"/><path d="M${sk0+4} ${y+8}Q${sk0+40} ${y+26} ${sk1-8} ${y+14}" stroke="${BN_BSTK}" stroke-width="2.4" fill="none"/><circle cx="${sk1-18}" cy="${y-4}" r="5" fill="#5a4a32"/>`;
  const nx=sk0+4+f.nos*(sk1-sk0-26),ny=y-(f.nos>.5?14:6+f.nos*14);
  t+=`<circle cx="${nx}" cy="${ny}" r="9" fill="#ffb84a" opacity=".55"/><ellipse cx="${nx}" cy="${ny}" rx="4" ry="3" fill="#2a1a0a"/>`;
  for(let x=sk1+6;x<end;x+=10){const yy=y+Math.sin((x-sk1)/90)*6;t+=`<rect x="${x-4}" y="${yy-5}" width="8" height="10" rx="3" fill="${BN_IVORY}" stroke="${BN_BSTK}" stroke-width="1.6"/>`;}
  for(let i=0;i<8;i++){const x=sk1+18+i*11;t+=`<path d="M${x} ${y+6}q${-8} 18 ${-2} ${30-i}" stroke="${BN_BSTK}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M${x} ${y+6}q${-8} 18 ${-2} ${30-i}" stroke="${BN_IVORY}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;}
  const fx=sk1+22;if(f.flip)t+=bnBone(fx,y+12,fx+6,y+36,9,BN_IVORY)+`<ellipse cx="${fx+14}" cy="${y+56}" rx="12" ry="22" fill="${BN_IVORY}" stroke="${BN_BSTK}" stroke-width="2" transform="rotate(-20 ${fx+14} ${y+56})"/>`;
  else{const a=40*f.legF,b=34*f.legF;t+=bnBone(fx,y+12,fx-4,y+12+a,8,BN_IVORY)+bnBone(fx-4,y+12+a,fx,y+12+a+b,6,BN_IVORY)+bnBone(fx,y+12+a+b,fx+12,y+14+a+b,4,BN_IVORY);}
  const hx=sk1+(end-sk1)*.62;if(f.legH>.3){const a=40*f.legH,b=36*f.legH;t+=`<ellipse cx="${hx}" cy="${y+8}" rx="10" ry="7" fill="${BN_IVORY}" stroke="${BN_BSTK}" stroke-width="2"/>`+bnBone(hx,y+12,hx+6,y+12+a,9,BN_IVORY)+bnBone(hx+6,y+12+a,hx,y+12+a+b,7,BN_IVORY)+bnBone(hx,y+12+a+b,hx+16*f.legH,y+16+a+b,5,BN_IVORY);}
  else t+=bnBone(hx,y+16,hx+8,y+24,4,BN_IVORY)+bnBone(hx+8,y+24,hx+12,y+30,3,BN_IVORY);
  if(f.fluke)t+=`<path d="M${end-6} ${y}l18 -16 6 4 -10 12 10 12 -6 4z" fill="${BN_IVORY}" stroke="${BN_BSTK}" stroke-width="2"/>`;
  return `<g transform="translate(${ox} ${oy})">${t}</g>`;}
function bnFoot(t,x,y,s,o){o=o||{};const n=t.length,sp=18,c=(n-1)/2;let g='';
  g+=bnBone(0,-120,0,-58,14,BN_IVORY);
  t.forEach((v,i)=>{if(v<=0)return;const dx=(i-c)*sp,main=v===1,ln=main?56:56*v;g+=bnBone(dx*.4,-50,dx,-50+ln*.62,main?11:7,BN_IVORY);if(v>.3||main)g+=bnBone(dx,-50+ln*.62,dx*1.1,-50+ln,main?9:6,BN_IVORY);});
  if(o.hoof)g+=`<path d="M-12 2h24l6 12h-36z" fill="#3a2a1a"/>`;
  return `<g transform="translate(${x} ${y}) scale(${s})">${g}</g>`;}
function bnFish(x,y,s,op){return `<g transform="translate(${x} ${y}) scale(${s})" opacity="${op==null?1:op}"><path d="M0 0q30-16 66-4l16-12-2 16 2 16-16-12q-36 12-66-4z" fill="none" stroke="${BN_IVORY}" stroke-width="3"/>${[12,22,32,42,52].map(xx=>`<path d="M${xx} -8v16" stroke="${BN_IVORY}" stroke-width="2"/>`).join('')}<circle cx="8" cy="-2" r="2.6" fill="${BN_IVORY}"/></g>`;}
function bnTetra(x,y,s){return `<g transform="translate(${x} ${y}) scale(${s})" stroke="${BN_IVORY}" stroke-width="3" fill="none"><path d="M0 0q20-8 40-2t40 6 30 -6"/><path d="M-12 -2l12-6 6 8z" fill="${BN_IVORY}"/><path d="M20 -4l-6 14 -6 2M24 -4l6 14 6 2M62 2l-6 14-6 2M66 2l6 14 6 2"/></g>`;}
function bnTik(x,y,s){return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0l30-12q20-4 30 4l40 2q40 0 70 10l20-8-6 14 6 14-20-8q-40 8-90 0l-40 2q-14 4-30-4z" fill="${BN_IVORY}" stroke="${BN_BSTK}" stroke-width="2.4"/><circle cx="34" cy="-4" r="3.4" fill="#5a4a32"/>
  <g>${bnBone(70,10,82,32,7,BN_IVORY)}${bnBone(82,32,96,40,5,BN_IVORY)}${bnBone(96,40,104,48,4,BN_IVORY)}${bnBone(96,40,110,42,4,BN_IVORY)}</g><path d="M74 8q30 30 44 40" stroke="#ffb84a" stroke-width="2.4" fill="none" stroke-dasharray="4 4"/></g>`;}

/* ---------------- embryos (120 x 120 box) ---------------- */
function bnChain(pts,fill,stk){return pts.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r+2.2}" fill="${stk}"/>`).join('')+pts.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`).join('');}
function bnEmb(sp,st,x,y,s){const F='#f6c9b5',K='#b57a66';let t='';
  const arches=(ax,ay)=>`<path d="M${ax} ${ay}q-6 4-2 10M${ax+1} ${ay+9}q-6 4-2 10M${ax+3} ${ay+18}q-6 4-2 10" stroke="${K}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
  const som=(pts)=>pts.map(([px,py])=>`<path d="M${px} ${py}l4 -3" stroke="${K}" stroke-width="1.8"/>`).join('');
  if(st===0){const big=sp==='human'?23:sp==='chick'?20:18;
    if(sp==='fish')t+=`<circle cx="50" cy="76" r="24" fill="#ffd36a" stroke="#c99a10" stroke-width="2.4"/>`;
    if(sp==='chick')t+=`<circle cx="40" cy="92" r="6" fill="#ffd36a" stroke="#c99a10" stroke-width="2"/>`;
    t+=bnChain([[70,36,big],[82,60,15],[76,80,13],[62,94,11],[46,98,9],[34,92,7],[28,82,5],[31,73,3.4]],F,K)+arches(60,50)+som([[94,58],[90,74],[80,88],[66,98],[50,102]]);
    t+=`<circle cx="76" cy="30" r="${sp==='chick'?6:3}" fill="#3a2a2a"/>`;}
  else if(st===1){
    if(sp==='fish')t+=`<circle cx="46" cy="74" r="16" fill="#ffd36a" stroke="#c99a10" stroke-width="2.4"/><path d="M60 48q30-6 54 6q-24 14-54 14" fill="#e8f4ff" stroke="#8aa4c8" stroke-width="2" opacity=".85"/>`+bnChain([[28,54,14],[44,56,13],[60,58,11],[76,59,9],[90,60,7],[104,61,4.5]],F,K)+arches(36,60).replace(/q-6 4-2 10/g,'q4 -2 8 4')+`<circle cx="24" cy="50" r="4.6" fill="#3a2a2a"/>`;
    else if(sp==='chick')t+=bnChain([[60,40,24],[80,64,15],[74,84,13],[58,96,10],[42,96,7],[32,88,5]],F,K)+`<circle cx="62" cy="34" r="11" fill="#3a2a2a"/><circle cx="58" cy="30" r="3" fill="#fff"/><path d="M36 42l-10 4 10 4z" fill="#e0a21a"/><ellipse cx="92" cy="66" rx="9" ry="5" fill="${F}" stroke="${K}" stroke-width="2"/><ellipse cx="66" cy="104" rx="8" ry="5" fill="${F}" stroke="${K}" stroke-width="2"/>`;
    else t+=bnChain([[56,42,28],[80,70,15],[74,88,13],[60,98,10],[46,98,6],[38,92,3.4]],F,K)+`<circle cx="52" cy="38" r="3.4" fill="#3a2a2a"/><path d="M90 62q14 4 10 16" stroke="${K}" stroke-width="2.4" fill="${F}"/><ellipse cx="96" cy="70" rx="8" ry="10" fill="${F}" stroke="${K}" stroke-width="2"/><ellipse cx="70" cy="106" rx="9" ry="6" fill="${F}" stroke="${K}" stroke-width="2"/>`;}
  else{
    if(sp==='fish')t+=`<path d="M14 60Q40 34 84 50L106 36L100 60L106 84L84 70Q40 86 14 60Z" fill="#a8d4ec" stroke="#4a7aa8" stroke-width="2.6"/><path d="M44 46q10-14 24-6M48 74q8 10 20 4" fill="#a8d4ec" stroke="#4a7aa8" stroke-width="2"/><circle cx="28" cy="56" r="5" fill="#1b2a4a"/><path d="M46 48v24M58 46v28M70 48v24" stroke="#4a7aa8" stroke-width="2" opacity=".6"/><circle cx="50" cy="84" r="6" fill="#ffd36a" stroke="#c99a10" stroke-width="2"/>`;
    else if(sp==='chick')t+=`<circle cx="66" cy="72" r="32" fill="#f6dc8a" stroke="#b8902a" stroke-width="2.6"/><circle cx="46" cy="44" r="20" fill="#f6dc8a" stroke="#b8902a" stroke-width="2.6"/><circle cx="42" cy="40" r="8" fill="#1b2a4a"/><circle cx="39" cy="37" r="2.4" fill="#fff"/><path d="M28 48l-14 6 14 4z" fill="#e0a21a" stroke="#9a6a0a" stroke-width="1.6"/><path d="M70 58q26 6 22 34q-18-4-22-34z" fill="#efcf74" stroke="#b8902a" stroke-width="2"/><path d="M58 100l-6 12M66 102l2 12" stroke="#e0a21a" stroke-width="3"/>${[[56,70],[76,82],[60,88],[82,64]].map(([a,b])=>`<path d="M${a} ${b}l4 -4" stroke="#b8902a" stroke-width="2"/>`).join('')}`;
    else t+=`<ellipse cx="70" cy="80" rx="26" ry="30" fill="${F}" stroke="${K}" stroke-width="2.6"/><circle cx="52" cy="42" r="27" fill="${F}" stroke="${K}" stroke-width="2.6"/><path d="M38 44q4 3 8 0" stroke="${K}" stroke-width="2.4" fill="none"/><path d="M64 42q6 2 4 8" stroke="${K}" stroke-width="2.4" fill="none"/><path d="M54 70q-10 14 4 22" stroke="${K}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M80 96q-10 14-26 12" stroke="${K}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M54 70q-10 14 4 22" stroke="${F}" stroke-width="2.6" fill="none"/><path d="M80 96q-10 14-26 12" stroke="${F}" stroke-width="4" fill="none"/>`;}
  return `<g transform="translate(${x} ${y}) scale(${s})">${t}</g>`;}
const BN_SPN={fish:'Fish',chick:'Chicken',human:'Human'};
function bnAdult(sp,x,y,s){if(sp==='fish')return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0q30-18 64-4l16-12-2 16 2 16-16-12q-34 12-64-4z" fill="#6aa8d8" stroke="#2a5a8a" stroke-width="2.4"/><circle cx="12" cy="-3" r="3" fill="#1b2a4a"/></g>`;
  if(sp==='chick')return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="30" cy="0" rx="26" ry="18" fill="#fff" stroke="#8a7a5a" stroke-width="2.4"/><circle cx="6" cy="-16" r="11" fill="#fff" stroke="#8a7a5a" stroke-width="2.4"/><path d="M-4 -16l-8 3 8 3z" fill="#e0a21a"/><path d="M2 -27q4-6 8 0" fill="#e5484d"/><circle cx="4" cy="-18" r="2" fill="#1b2a4a"/><path d="M24 18v10M36 18v10" stroke="#e0a21a" stroke-width="3"/></g>`;
  const lm=d=>`<path d="${d}" stroke="#8a5a3a" stroke-width="8" stroke-linecap="round" fill="none"/><path d="${d}" stroke="#f2c7a8" stroke-width="4.4" stroke-linecap="round" fill="none"/>`;
  return `<g transform="translate(${x} ${y}) scale(${s})">${lm('M14 -12l-10 14M26 -12l10 14')}${lm('M16 12l-4 20M24 12l4 20')}<rect x="10" y="-18" width="20" height="32" rx="7" fill="#4a7ad8" stroke="#2a4a8a" stroke-width="2.4"/><circle cx="20" cy="-28" r="10" fill="#f2c7a8" stroke="#8a5a3a" stroke-width="2.4"/><path d="M11 -32q9-10 18 0" fill="#5a3a1a"/></g>`;}

/* ---------------- board ---------------- */
const bnPanX=i=>10+i*188;
function bnArt(G){const S=G.st,L=G.L,T=S.res?(S.t||0):0,R=S.res&&T>=1;let t=bnLab;
  if(L.kind==='bones'){L.limbs.forEach((k,i)=>{const x=bnPanX(i),pick=S.pick[i],B=BN_LIMB[k];
      const col=g=>R?BN_GRP[g][1]:(pick===g?'#ffe066':BN_IVORY);
      t+=`<rect x="${x}" y="8" width="176" height="404" rx="14" fill="#fff" fill-opacity=".05" stroke="${pick?'#ffe066':'#3a4a6a'}" stroke-width="${pick?3:2}"/>`;
      t+=`<g transform="translate(${x-2} 36) scale(.98 1.02)">${bnLimb(k,col,g=>`data-z="p${i}:${g}" role="button" tabindex="0" aria-label="${B.n}: ${g==='wing'?'wing':BN_GRP[g][0].toLowerCase()}"`)}</g>`;
      t+=bnPill(x+88,30,B.n,{anchor:'middle',fs:14});
      const none=pick==='none';t+=`<g data-z="p${i}:none" role="button" tabindex="0" aria-label="${B.n}: no bones here" class="bnz"><rect x="${x+30}" y="380" width="116" height="26" rx="13" fill="${none?'#ffe066':'#24345a'}" stroke="${none?'#a8820a':'#5a6a8a'}" stroke-width="2"/><text x="${x+88}" y="398" text-anchor="middle" font-size="13" font-weight="900" fill="${none?'#3a2a0a':'#dbe6ff'}">No bones here</text></g>`;
      if(R){const ok=(pick===L.target&&!B.bug)||(B.bug&&pick==='none');t+=`<g transform="translate(${x+160} 30)"><circle r="13" fill="${ok?'#1f9d55':'#e5484d'}"/><text y="6" text-anchor="middle" font-size="16" font-weight="900" fill="#fff">${ok?'✓':'✗'}</text></g>`;}});}
  else if(L.kind==='sort'){const ids=Object.keys(L.cards);
    t+=`<rect x="10" y="300" width="366" height="112" rx="14" fill="#1f9d55" fill-opacity=".16" stroke="#3fc07c" stroke-width="2.5" stroke-dasharray="8 5"/><rect x="384" y="300" width="366" height="112" rx="14" fill="#e07a1a" fill-opacity=".16" stroke="#f0a64a" stroke-width="2.5" stroke-dasharray="8 5"/>
      ${bnTxt(193,330,'Same bones as your arm',16,'#bff5c6','middle')}${bnTxt(567,330,'Same job, different build',16,'#ffd9a8','middle')}`;
    const slot={arm:0,diff:0};
    ids.forEach((id,i)=>{const c=L.cards[id],b=S.bin[id];let x,y,sc=.55;
      if(b){x=b==='arm'?18+slot.arm*88:392+slot.diff*88;y=338;slot[b]++;sc=.17;}else{x=14+i*124;y=10;}
      const w=b?82:118,hh=b?68:268,ok=R?(b===c.bin):null;
      t+=`<g data-z="c${id}" role="button" tabindex="0" aria-label="${c.n}${b?(b==='arm'?', sorted: same bones':', sorted: different build'):''}" class="bnz"><rect x="${x}" y="${y}" width="${w}" height="${hh}" rx="12" fill="#24345a" stroke="${R?(ok?'#3fc07c':'#e5484d'):b?'#ffe066':'#5a6a8a'}" stroke-width="${R||b?3:2}"/>
        <g transform="translate(${x+(w-180*sc)/2} ${y+(b?6:26)}) scale(${sc} ${c.squash?sc*.62:sc})">${c.shark?bnShark:bnLimb(c.limb,g=>R&&c.bin==='arm'?BN_GRP[g][1]:BN_IVORY,null)}</g>
        ${b?bnTxt(x+w/2,y+hh-6,c.n,11,'#fff','middle'):bnTxt(x+w/2,y+hh-14,c.n,13,'#fff','middle')}</g>`;
});
    t+=ids.some(id=>!S.bin[id])?bnTxt(380,293,'Tap a card to sort it. Tap again to move it.',13,'#9fb4d8','middle'):'';}
  else if(L.kind==='order'){const pos=[[12,12],[388,12],[12,178],[388,178]];
    L.show.forEach((id,i)=>{const f=L.fos[id],[x,y]=pos[i],n=S.ord.indexOf(id);
      t+=`<g data-z="f${id}" role="button" tabindex="0" aria-label="Fossil ${f.n}${n>=0?', number '+(n+1):''}" class="bnz"><rect x="${x}" y="${y}" width="360" height="158" rx="14" fill="url(#bnslab)" stroke="${n>=0?'#ffe066':'#6a5a3a'}" stroke-width="${n>=0?4:2}"/>
        ${[...Array(14)].map((_,k)=>`<circle cx="${x+((k*67)%340)+10}" cy="${y+((k*41)%140)+10}" r="${2+k%3}" fill="#8a7650" opacity=".4"/>`).join('')}${bnWhaleFos(f,x,y+10)}
        ${bnPill(x+12,y+148,f.n+(R?' · '+f.age+' million years ago':''),{fs:13,bg:'#1b2a4a',fg:'#fff'})}
        ${n>=0?`<g transform="translate(${x+336} ${y+24})"><circle r="16" fill="#ffe066" stroke="#7a5a0a" stroke-width="2.5"/><text y="6" text-anchor="middle" font-size="17" font-weight="900" fill="#3a2a0a">${n+1}</text></g>`:''}</g>`;});
    t+=`<rect x="12" y="344" width="736" height="66" rx="12" fill="#0f1830"/>${bnTxt(24,366,'Oldest',13,'#9fb4d8')}${bnTxt(736,366,'Youngest',13,'#9fb4d8','end')}<path d="M90 362H670" stroke="#5a6a8a" stroke-width="3" marker-end="url(#rp-ah)"/>`;
    [0,1,2,3].forEach(k=>{const id=S.ord[k];t+=`<rect x="${40+k*178}" y="374" width="160" height="30" rx="15" fill="${id?'#ffe066':'#24345a'}" stroke="#5a6a8a" stroke-width="2" stroke-dasharray="${id?'':'5 4'}"/><text x="${120+k*178}" y="395" text-anchor="middle" font-size="14" font-weight="900" fill="${id?'#3a2a0a':'#8fa4cc'}">${k+1}. ${id?L.fos[id].n:'…'}</text>`;});}
  else if(L.kind==='dig'){t+=`<defs>${bnLG('bnsk5','#9fd0f0','#e8f4fa',true)}</defs><rect width="${BN_W}" height="110" fill="url(#bnsk5)"/><path d="M0 96l80-40 60 30 90-50 110 60 90-30 130 40 100-26 100 30V110H0z" fill="#fff"/><path d="M0 104h760v10H0z" fill="#e8eef4"/>${bnTxt(16,30,'Ellesmere Island, Canada',15,'#fff')}`;
    const cols=[['#b89a70','#a0825a'],['#a88a62','#8f7250'],['#94785a','#7a6248']];
    L.layers.forEach((ly,i)=>{const y=114+i*100,on=S.layer===i;t+=`<g data-z="l${i}" role="button" tabindex="0" aria-label="Rock ${ly.age} million years old: ${ly.n}" class="bnz"><rect x="0" y="${y}" width="${BN_W}" height="100" fill="${cols[i][0]}"/><path d="M0 ${y+100}q190-8 380 0t380 0" stroke="${cols[i][1]}" stroke-width="6" fill="none"/>${on?`<rect x="3" y="${y+3}" width="${BN_W-6}" height="94" fill="none" stroke="#ffe066" stroke-width="5"/>`:''}
      ${bnPill(16,y+28,ly.age+' million years old',{fs:14})}${bnTxt(16,y+56,(R&&i===1&&S.layer===1)?'Tiktaalik found here!':ly.n,13,'#fff')}
      ${i===0?bnTetra(320,y+56,1)+bnTetra(560,y+40,.8):i===2?bnFish(300,y+50,1)+bnFish(520,y+60,.9)+bnFish(640,y+34,.7):(R&&S.layer===1?bnTik(330,y+40,1.25):`<text x="440" y="${y+62}" text-anchor="middle" font-size="40" font-weight="900" fill="#fff" opacity=".35">?</text>`)}</g>`;});
    if(S.layer!=null&&T>0){const y=114+S.layer*100;t+=`<g transform="translate(${250+T*60} ${y+30})"><path d="M0 0l20 -30 8 4-16 30z" fill="#7a8aa8" stroke="#3a4a6a" stroke-width="2"/><path d="M-6 6l12-8 20 30-12 8z" fill="#5a6a8a"/></g>`;}}
  else if(L.kind==='feet'){t+=`<rect x="10" y="10" width="740" height="210" rx="14" fill="url(#bnslab)"/>`;
    L.line.forEach((f,i)=>{const x=82+i*148,miss=!f.t,show=miss?(R&&S.cand?L.cands[S.cand]:null):f.t;
      t+=`<rect x="${x-62}" y="22" width="124" height="186" rx="10" fill="#000" fill-opacity=".08" stroke="${miss?'#ffe066':'#8a7650'}" stroke-width="${miss?3:1.5}" stroke-dasharray="${miss?'7 5':''}"/>`;
      if(show)t+=bnFoot(show,x,168,.92,{hoof:f.hoof});else if(miss)t+=`<text x="${x}" y="128" text-anchor="middle" font-size="44" font-weight="900" fill="#7a5a0a" opacity=".6">?</text>`;
      t+=`<path d="M${x-50} 170h100" stroke="#5a4a32" stroke-width="3"/>${bnPill(x,198,f.age?f.age+' million yrs':'Today',{anchor:'middle',fs:13,bg:'#1b2a4a',fg:'#fff'})}${bnTxt(x,44,miss?'Missing':f.n,13,'#fff','middle')}`;});
    t+=bnTxt(380,248,'Pick the foot that belongs in the 20-million-year-old layer',15,'#dbe6ff','middle');
    Object.keys(L.cands).forEach((k,i)=>{const x=150+i*230,on=S.cand===k,ok=R?(k===L.cans):null;t+=`<g data-z="o${k}" role="button" tabindex="0" aria-label="Foot ${k}" class="bnz"><rect x="${x-90}" y="262" width="180" height="150" rx="14" fill="url(#bnslab)" stroke="${R&&on?(ok?'#3fc07c':'#e5484d'):on?'#ffe066':'#6a5a3a'}" stroke-width="${on?4:2}"/>${bnFoot(L.cands[k],x,392,.85)}<path d="M${x-60} 394h120" stroke="#5a4a32" stroke-width="3"/>${bnPill(x-74,290,k,{fs:16,bg:on?'#ffe066':'#1b2a4a',fg:on?'#3a2a0a':'#fff'})}</g>`;});}
  else if(L.kind==='embryo'){L.sp.forEach((sp,i)=>{const x=14+i*248;t+=`<rect x="${x}" y="12" width="236" height="396" rx="16" fill="url(#bnegg)"/>${bnEmb(sp,0,x+8,60,1.84)}${bnPill(x+118,40,R?BN_SPN[sp]+' embryo':'Embryo '+(i+1),{anchor:'middle',fs:15,bg:'#1b2a4a',fg:'#fff'})}`;
      if(R)t+=`<rect x="${x+20}" y="304" width="196" height="92" rx="12" fill="#fff" stroke="#d5deee" stroke-width="2"/>${bnAdult(sp,x+86,sp==='human'?370:356,sp==='human'?1.1:1)}${bnTxt(x+118,322,'grows up into',12,'#5a6785','middle').replace('stroke="#14213d"','stroke="#fff"')}`;
});
    if(R)t+=`<g pointer-events="none">${L.sp.map((sp,i)=>{const x=14+i*248+8;return `<path d="M${x+30*1.84} ${60+78*1.84}L${x+18} 262" stroke="#e07a1a" stroke-width="3"/>${bnTxt(x+4,280,'tail',14,'#ffb84a')}<path d="M${x+57*1.84} ${60+60*1.84}L${x+36} 148" stroke="#e07a1a" stroke-width="3"/>${bnTxt(x+2,140,'pouches',14,'#ffb84a')}`;}).join('')}</g>`;}
  else if(L.kind==='match'){const cx=a=>200+a*186,ry=r=>30+r*90;
    L.sp.forEach((sp,r)=>{t+=bnPill(16,ry(r)+46,BN_SPN[sp],{fs:15});});['Early','Middle','Late'].forEach((n,a)=>{t+=bnTxt(cx(a)+85,22,n+' stage',14,'#dbe6ff','middle');});
    for(let r=0;r<3;r++)for(let a=0;a<3;a++){const sid=`${r}${a}`,cid=S.place[sid],ok=R&&cid?(cid===sid):null;
      t+=`<g data-z="s${sid}" role="button" tabindex="0" aria-label="${BN_SPN[L.sp[r]]}, ${['early','middle','late'][a]} stage${cid?', filled':''}" class="bnz"><rect x="${cx(a)}" y="${ry(r)}" width="170" height="82" rx="12" fill="${cid?'#fff8ea':'#24345a'}" stroke="${R&&cid?(ok?'#3fc07c':'#e5484d'):S.sel&&!cid?'#ffe066':'#5a6a8a'}" stroke-width="${R?3.5:2}" stroke-dasharray="${cid?'':'6 4'}"/>${cid?bnEmb(L.sp[+cid[0]],+cid[1],cx(a)+49,ry(r)+5,.6):`<text x="${cx(a)+85}" y="${ry(r)+50}" text-anchor="middle" font-size="13" font-weight="800" fill="#8fa4cc">${['early','middle','late'][a]}</text>`}</g>`;}
    const tray=S.deck.filter(c=>!Object.values(S.place).includes(c));
    t+=`<rect x="10" y="304" width="740" height="108" rx="14" fill="#0f1830"/>${tray.length?'':bnTxt(380,364,'All placed. Check your lineup.',15,'#9fb4d8','middle')}`;
    tray.forEach((c,i)=>{const x=18+i*82,on=S.sel===c;t+=`<g data-z="k${c}" role="button" tabindex="0" aria-label="Embryo picture ${i+1}" class="bnz"><rect x="${x}" y="312" width="76" height="92" rx="10" fill="#fff8ea" stroke="${on?'#ffe066':'#5a6a8a'}" stroke-width="${on?4:2}"/>${bnEmb(L.sp[+c[0]],+c[1],x+4,322,.6)}</g>`;});}
  else if(L.kind==='case'){const an=[['whale','Whale','#5a7aa8'],['hippo','Hippo','#8a6a7a'],['shark','Shark','#6a8aa8']];
    an.forEach(([k,n,c],i)=>{const x=14+i*248;t+=`<rect x="${x}" y="10" width="236" height="140" rx="14" fill="#24345a"/>${bnPill(x+118,34,n,{anchor:'middle',fs:15})}`;
      if(k==='whale')t+=`<path d="M${x+30} 96q60-40 150-14l26-20-4 26 6 22-26-16q-80 30-152 2z" fill="${c}" stroke="#2a3a5a" stroke-width="2.4"/><circle cx="${x+52}" cy="80" r="3" fill="#1b2a4a"/>`;
      else if(k==='hippo')t+=`<path d="M${x+64} 84q30-30 90-22q34 6 40 34q2 20-12 24v14h-14v-12h-56v12h-14v-14q-16-4-20-12z" fill="${c}" stroke="#4a3a4a" stroke-width="2.4"/><path d="M${x+76} 72q-22-6-42 4q-12 8-8 24q4 14 22 14q22 0 34-10z" fill="${c}" stroke="#4a3a4a" stroke-width="2.4"/><circle cx="${x+64}" cy="76" r="3" fill="#1b2a4a"/><circle cx="${x+34}" cy="84" r="2.4" fill="#3a2a3a"/><path d="M${x+70} 66l4 -8 6 8" fill="${c}" stroke="#4a3a4a" stroke-width="2"/><path d="M${x+30} 102q14 6 30 0" stroke="#3a2a3a" stroke-width="2" fill="none"/>`;
      else t+=`<path d="M${x+26} 96q50-30 130-18l20-22v22l30-14-10 26 10 26-30-14v8q-80 26-150-14z" fill="${c}" stroke="#2a3a5a" stroke-width="2.4"/><path d="M${x+104} 76l14-28 10 26z" fill="${c}" stroke="#2a3a5a" stroke-width="2"/>`;});
    const ids=Object.keys(L.ev);ids.forEach((id,i)=>{const x=14+(i%3)*248,y=162+Math.floor(i/3)*128,on=S.ev.includes(id),good=L.ev[id][1],ok=R&&on?good:null;
      const words=L.ev[id][0].split(' ');let lines=[''],k=0;words.forEach(w=>{if((lines[k]+' '+w).length>24){lines.push('');k++;}lines[k]=(lines[k]+' '+w).trim();});
      t+=`<g data-z="e${id}" role="button" tabindex="0" aria-label="${L.ev[id][0]}" class="bnz"><rect x="${x}" y="${y}" width="236" height="118" rx="14" fill="${on?'#fff8d6':'#fff'}" stroke="${R&&on?(ok?'#1f9d55':'#e5484d'):on?'#e0a21a':'#c5cede'}" stroke-width="${on?4:2}"/>
        ${lines.map((ln,j)=>`<text x="${x+14}" y="${y+28+j*20}" font-size="15" font-weight="800" fill="#1b2a4a">${ln}</text>`).join('')}${on?`<g transform="translate(${x+218} ${y+100})"><circle r="11" fill="#e0a21a"/><text y="5" text-anchor="middle" font-size="14" font-weight="900" fill="#fff">✓</text></g>`:''}</g>`;});}
  return t+bnVig;}

function bnBuild(G){const S=G.st,svg=ngSvg(BN_W,BN_H,'','ngsvg bnsvg','Bone Detective lab');S.svg=svg;
  svg.addEventListener('click',e=>{const n=e.target.closest&&e.target.closest('[data-z]');if(n)bnTap(n.dataset.z);});
  svg.addEventListener('keydown',e=>{const n=e.target.closest&&e.target.closest('[data-z]');if(n&&(e.key==='Enter'||e.key===' ')){e.preventDefault();const k=n.dataset.z;bnTap(k);setTimeout(()=>{const m=G.st.svg.querySelector(`[data-z="${k}"]`);if(m)m.focus();},0);}});
  bnStatic(G);return h('div',{class:'bnboard'},svg);}
function bnStatic(G){if(G.st.svg){if(typeof rpDefs==='function')rpDefs();G.st.svg.innerHTML=bnArt(G);}}
function bnTap(k){const S=G.st,L=G.L;if(S.busy||G.done)return;const c=k[0],v=k.slice(1);
  if(c==='p'){const [i,g]=v.split(':');S.pick[+i]=S.pick[+i]===g?null:g;}
  else if(c==='c'){const b=S.bin[v];S.bin[v]=!b?'arm':b==='arm'?'diff':null;}
  else if(c==='f'){S.ord=S.ord.includes(v)?S.ord.filter(x=>x!==v):S.ord.length<4?S.ord.concat(v):S.ord;}
  else if(c==='l')S.layer=+v;
  else if(c==='o')S.cand=v;
  else if(c==='k')S.sel=S.sel===v?null:v;
  else if(c==='s'){if(S.place[v]){if(!S.sel){S.sel=S.place[v];delete S.place[v];}else{const old=S.place[v];S.place[v]=S.sel;S.sel=old;}}else if(S.sel){S.place[v]=S.sel;S.sel=null;}}
  else if(c==='e'){S.ev=S.ev.includes(v)?S.ev.filter(x=>x!==v):S.ev.length<L.pick?S.ev.concat(v):S.ev;}
  else return;S.res=null;S.t=null;S.msg=null;S.mark=null;ngRender();}

/* ---------------- right column ---------------- */
function bnRight(G){const S=G.st,L=G.L,R=S.res&&S.t>=1,card=(t,sm,...k)=>h('div',{class:'bncard'},h('div',{class:'bncht'},h('b',null,t),sm?h('small',null,sm):null),...k),note=t=>h('p',{class:'bnnote'},...ngRich(t));
  const key=()=>card('Bone key',R?'colored after checking':'',h('div',{class:'bnkey'},...Object.keys(BN_GRP).map(g=>h('span',null,h('i',{style:`background:${R?BN_GRP[g][1]:BN_IVORY}`}),BN_GRP[g][0]))));
  if(L.kind==='bones')return h('div',{class:'bncol'},card('Find',`${L.limbs.filter((_,i)=>S.pick[i]).length} of 4 marked`,note(L.target==='hum'?'Tap the **upper arm bone** in each limb. It joins the shoulder.':'Tap the **finger bones** in each limb, or **No bones here** if there are none.')),key());
  if(L.kind==='sort')return h('div',{class:'bncol'},card('Sorted',`${Object.values(S.bin).filter(Boolean).length} of 6`,note('Tap once: **same bones as your arm**. Tap twice: **same job, different build**. Tap again to unsort.')),key());
  if(L.kind==='order')return h('div',{class:'bncol'},card('What to look at',null,note('**Back legs**: big walking legs, or small?'),note('**Nostril** (orange ring): at the tip of the snout, or farther back on top?')),R?card('Real ages',null,note(L.show.map(id=>L.fos[id]).sort((a,b)=>b.age-a.age).map(f=>`${f.n}: ${f.age} million years`).join(' · '))):null);
  if(L.kind==='dig')return h('div',{class:'bncol'},card('The rocks',null,note('Deeper rock is older. Fish fossils are in the oldest layer. Four-legged animals are in the youngest.')),card('Features',`${S.feats.length} of ${L.pick} chosen`,note('Choose what an in-between animal should have.')));
  if(L.kind==='feet')return h('div',{class:'bncol'},card('Read the feet',null,note('Count the toes. Which ones touch the ground? How big are the side toes?')),R?card('Merychippus',null,note('20 million years ago, it stood on its middle toe. Its side toes didn’t reach the ground.')):null);
  if(L.kind==='embryo')return h('div',{class:'bncol'},card('Features',`${S.feats.length} of ${L.pick} chosen`,note('Pick features that **all three** embryos have.')),R?card('Labels',null,note('The orange lines point to the **tail** and the **gill-like pouches**.')):null);
  if(L.kind==='match'){const n=Object.keys(S.place).length;return h('div',{class:'bncol'},card('Placed',`${n} of 9`,note('Tap a picture in the tray, then tap its spot. Tap a placed picture to pick it back up.')),card('Clues',null,note('**Fish**: big yellow yolk ball. **Chicken**: huge eye. **Human**: big head.')));}
  return h('div',{class:'bncol'},card('Evidence',`${S.ev.length} of ${L.pick} chosen`,note('Tap 3 evidence cards. The best evidence shows shared bones or shared development.')),R?card('Why',null,note('Shared shape and home come from the same job (swimming), not from a shared ancestor.')):null);}

/* ---------------- side ---------------- */
function bnSide(G){const S=G.st,L=G.L,lock=S.busy||G.done,out=[];let n=1;
  const step=(t,sm)=>h('div',{class:'osl'},h('span',{class:'stepchip'},String(n++)),t,sm?h('small',null,sm):null);
  const reset=()=>{S.res=null;S.t=null;S.mark=null;S.msg=null;};
  const q=(t,opts,key,cls)=>h('div',{class:'sfq'},h('b',null,t),ngChoices(opts,S[key],v=>{S[key]=v;reset();ngRender();},{cls,locked:lock,label:t,mark:S.mark&&S.mark[key]?{[S[key]]:S.mark[key]}:null}));
  const multi=(feats,key)=>h('div',{class:'bnchips'},...Object.keys(feats).map(k=>{const on=S[key].includes(k),mk=S.mark&&S.mark.feats?S.mark.feats[k]:null;
    return h('button',{type:'button',class:'bnchip'+(on?' on':'')+(mk?' '+mk:''),disabled:lock||(!on&&S[key].length>=L.pick),'aria-pressed':on?'true':'false',onclick:()=>{S[key]=on?S[key].filter(x=>x!==k):S[key].concat(k);reset();ngRender();}},feats[k][0]);}));
  const go=(lab,ok)=>ngBtn([I('eye'),S.busy?' Checking…':' '+lab],bnRun,'good',{disabled:lock||!ok,style:'width:100%;font-size:17px'});
  out.push(step('Predict'));out.push(q(L.q?L.q.t:'Which animal is the whale’s closest living relative?',L.q?ngMix(L.q.o):ngMix(L.claims),'top','col'));
  if(L.kind==='bones'){out.push(step(L.target==='hum'?'Find the upper arm bone':'Find the finger bones','in all 4 limbs'));out.push(go('Check the bones',S.top&&L.limbs.every((_,i)=>S.pick[i])));}
  else if(L.kind==='sort'){out.push(step('Sort all 6 cards','on the board'));out.push(go('Check my sort',S.top&&Object.keys(L.cards).every(k=>S.bin[k])));}
  else if(L.kind==='order'){out.push(step('Tap the fossils','oldest first'));out.push(ngBtn([I('x'),' Clear order'],()=>{S.ord=[];reset();ngRender();},'ghost',{disabled:lock||!S.ord.length}));out.push(go('Check the order',S.top&&S.ord.length===4));}
  else if(L.kind==='dig'){out.push(step('Choose 3 features'));out.push(multi(L.feats,'feats'));out.push(step('Tap the layer','on the board'));out.push(go('Dig!',S.top!=null&&S.feats.length===L.pick&&S.layer!=null));}
  else if(L.kind==='feet'){out.push(step('Pick the missing foot','A, B or C'));out.push(go('Check the foot',S.top&&S.cand));}
  else if(L.kind==='embryo'){out.push(step('Choose 3 shared features'));out.push(multi(L.feats,'feats'));out.push(go('Check',S.top&&S.feats.length===L.pick));}
  else if(L.kind==='match'){out.push(step('Place all 9 pictures','on the board'));out.push(go('Check my lineup',S.top&&Object.keys(S.place).length===9));}
  else{out.push(step('Choose 3 evidence cards','on the board'));out.push(go('Check my case',S.top&&S.ev.length===L.pick));}
  return out;}

/* ---------------- check ---------------- */
const bnList=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a[a.length-1];
const bnWait=ms=>new Promise(r=>setTimeout(r,ms));
async function bnRun(){const S=G.st;if(S.busy||G.done)return;S.res={};if(ngT()){S.t=1;return bnCheck();}
  const key=G.key,lv=G.i,alive=()=>G&&G.key===key&&G.i===lv&&G.st===S;S.busy=true;S.t=0;ngRender();
  for(let f=1;f<=12;f++){if(!Art.reduced())await bnWait(60);if(!alive())return;S.t=f/12;bnStatic(G);}S.busy=false;bnCheck();}
function bnCheck(){const S=G.st,L=G.L,lines=[],say=(ok,t)=>lines.push(h('div',null,ok?'✓ ':'✗ ',...ngRich(t)));let design=true,pred,frac;S.mark={};S.t=1;
  const ansOk=Array.isArray(L.ans)?L.ans.includes(S.top):S.top===L.ans;pred=ansOk;S.mark.top=ansOk?'ok':'no';
  if(L.kind==='bones'){const bad=L.limbs.filter((k,i)=>BN_LIMB[k].bug?S.pick[i]!=='none':S.pick[i]!==L.target);design=!bad.length;
    if(L.target==='hum'){say(pred,pred?'All four limbs have the **same set of bones**: one upper arm bone, two lower arm bones, wrist bones and finger bones.':S.top==='diff'?'They have **the same bones**, just reshaped. The colors show it: every limb has the same four groups.':'The bat wing and the whale flipper have arm bones too. The **bat’s wing is a hand** with very long fingers.');
      say(design,design?'You found the **upper arm bone** in every limb.':bnList(bad.map(k=>{const i=L.limbs.indexOf(k),p=S.pick[i];return `in the **${BN_LIMB[k].n.toLowerCase()}** you marked ${p==='none'?'“no bones”':'the '+BN_GRP[p][0].toLowerCase()}`;})).replace(/^in/,'In')+'. The upper arm bone is the one long bone closest to the body, at the shoulder.');}
    else{say(pred,pred?'The **butterfly wing** has no bones at all. It is made of thin layers held up by veins.':S.top==='horse'?'A horse still has finger bones. It stands on **one giant finger**.':'A bird wing still has finger bones: three small ones, joined together.');
      say(design,design?'You found the finger bones in the bird, frog and horse, and saw that the butterfly has none.':(()=>{const b1=bad.filter(k=>!BN_LIMB[k].bug),b2=bad.filter(k=>BN_LIMB[k].bug);return (b1.length?`Look again at the ${bnList(b1.map(k=>'**'+BN_LIMB[k].n.toLowerCase()+'**'))}: the finger bones are past the wrist, at the end of the limb. Even a horse has one. `:'')+(b2.length?'The **butterfly wing** has no bones at all. Mark it **No bones here**.':'');})());}
    frac=(pred+design)/2;}
  else if(L.kind==='sort'){const ids=Object.keys(L.cards),bad=ids.filter(k=>S.bin[k]!==L.cards[k].bin);design=!bad.length;
    say(pred,pred?'Same bones point to a **common ancestor**.':S.top==='job'?'Doing the same job doesn’t mean sharing bones. Insect wings and bat wings both fly but are built differently.':'Where an animal lives doesn’t decide its bones. Sharks and dolphins share the ocean but not their fin bones.');
    say(design,design?'All 6 sorted. Bat, bird, dolphin and penguin limbs are arms. The insect wing and shark fin just do a similar job.':(()=>{const a=bad.filter(k=>L.cards[k].bin==='arm'),d=bad.filter(k=>L.cards[k].bin==='diff'),nm=ks=>bnList(ks.map(k=>'**'+L.cards[k].n.toLowerCase()+'**'));return (a.length?`The ${nm(a)} ${a.length>1?'have':'has'} arm, wrist and finger bones inside, even though ${a.length>1?'they swim or fly':'it '+(a[0]==='dol'||a[0]==='pen'?'swims':'flies')}. `:'')+(d.length?`The ${nm(d)} ${d.length>1?'do':'does'} a similar job, but ${d.length>1?'have':'has'} no arm bones inside.`:'');})());frac=(pred+design)/2;}
  else if(L.kind==='order'){const o=S.ord,first=o.slice(0,2).sort().join(),okO=first==='amb,pak'&&o[2]==='rod'&&o[3]==='dor';design=okO;
    say(pred,pred?'Right: the **back legs shrink** as whales moved into water.':'The back legs **shrank** over millions of years. Modern whales have only tiny hip bones left.');
    say(okO,okO?'Correct order. Legs get smaller and the **nostril moves back** toward the blowhole.':`Not yet. ${o[3]!=='dor'?'**Dorudon** has tiny back legs and a nostril on top, so it is the youngest. ':''}${o[2]!=='rod'&&o[3]==='dor'?'**Rodhocetus** has shorter legs than Pakicetus and Ambulocetus, so it comes after them. ':''}${first!=='amb,pak'?'The two with big walking legs and a nostril at the snout tip are the oldest. ':''}`);frac=(pred+okO)/2;}
  else if(L.kind==='dig'){const okL=S.layer===1,good=S.feats.filter(k=>L.feats[k][1]).length,okF=good===L.pick;design=okL&&okF;S.mark.feats={};S.feats.forEach(k=>S.mark.feats[k]=L.feats[k][1]?'ok':'no');
    pred=S.top===1;S.mark.top=pred?'ok':'no';
    say(pred&&okL,pred&&okL?'You dug in **375-million-year-old** rock, between the fish and the four-legged animals, and found **Tiktaalik**.':S.layer===0?'The 365-million-year-old rock already has four-legged animals. The in-between animal should be **older** than that.':S.layer===2?'The 385-million-year-old rock has only fish. The in-between animal should be **younger** than that.':'Your prediction and your dig don’t match. Dig where you predicted.');
    say(okF,okF?'Tiktaalik had **fins with wrist bones, a neck, and gills and lungs**: part fish, part four-legged animal.':`${bnList(S.feats.filter(k=>!L.feats[k][1]).map((k,i)=>i?L.feats[k][0].toLowerCase():L.feats[k][0]))} came much later. Feathers appear with birds, and hooves with mammals.`);frac=((pred&&okL?1:0)+(okF?1:0))/2;}
  else if(L.kind==='feet'){const okC=S.cand===L.cans;design=okC;
    say(pred,pred?'Over time, the **side toes shrink** and the middle toe takes the weight.':'Look left to right: the side toes get **smaller and smaller**. That is the pattern.');
    say(okC,okC?'Foot **A**: three toes, with small side toes that don’t reach the ground. It fits between 35 and 5 million years.':S.cand==='B'?'Foot **B** has 5 toes: more than the oldest horse. It breaks the pattern.':'Foot **C** has no side toes at all, but even the 5-million-year-old horse still has splints. It skips ahead of the pattern.');frac=(pred+okC)/2;}
  else if(L.kind==='embryo'){const good=S.feats.filter(k=>L.feats[k][1]).length,okF=good===L.pick;design=okF;S.mark.feats={};S.feats.forEach(k=>S.mark.feats[k]=L.feats[k][1]?'ok':'no');
    say(pred,pred?'The **embryos** look far more alike than the adults. That is evidence of shared ancestry.':'The adults look very different, but the **embryos** are hard to tell apart.');
    say(okF,okF?'All three have a **tail, gill-like pouches and a forming backbone**.':`${bnList(S.feats.filter(k=>!L.feats[k][1]).map((k,i)=>i?L.feats[k][0].toLowerCase():L.feats[k][0]))} show up later, in only one kind of animal. Early on, all three share the same body plan.`);frac=(pred+okF)/2;
    S.res.feats=true;}
  else if(L.kind==='match'){const bad=Object.keys(S.place).filter(s=>S.place[s]!==s);design=!bad.length;
    say(pred,pred?'The **earliest stage** is the hardest. Early embryos share the same body plan.':'The **earliest stage** is the hardest to tell apart. The late stage is easy, because the animals have grown different.');
    say(design,design?'All 9 in the right place.':`${bad.length} picture${bad.length>1?'s are':' is'} in the wrong spot (red). ${bad.some(s=>s[1]==='0')?'For the earliest ones, look at the yolk, the eye and the head size.':'Start from the latest stage and work back.'}`);frac=(pred+design)/2;}
  else{const good=S.ev.filter(k=>L.ev[k][1]).length,okE=good===L.pick;design=okE;S.mark.top=pred?'ok':'no';
    say(pred,pred?'Claim: whales are most closely related to **hippos** and other hoofed mammals.':S.top==='shark'?'Sharks look like whales because both swim, but their bones are different. That shape is **analogous**, not shared ancestry.':'Octopuses don’t even have bones. Whales have a full mammal skeleton.');
    say(okE,okE?'Strong case: **shared bones, a shared ankle bone and leg buds** in the embryo.':`${S.ev.filter(k=>!L.ev[k][1]).map(k=>'“'+L.ev[k][0].replace(/^Whales and sharks both /,'both ')+'”').join(' and ')} ${S.ev.filter(k=>!L.ev[k][1]).length>1?'are':'is'} about the job or the home, not shared ancestry.`);frac=(pred+okE)/2;}
  if(ngT())return ngTDone(frac);G.tries++;
  if(design&&pred){G.detail={mistakes:G.miss};S.msg=['ok',lines];fx.pop({icon:'bone',text:'Case solved!',kind:'great'});ngRender();ngWin(ngStars(G.miss,0,1),G.miss?`${G.miss} mistake${G.miss>1?'s':''} along the way.`:'No mistakes!');return;}
  if(design&&!pred){G.detail={mistakes:G.miss,prediction:'off'};S.msg=['ok',lines];ngRender();ngWin(ngStars(G.miss+1,0,1),'Your evidence was right, but your prediction was off, so this costs a star.');return;}
  G.miss++;S.msg=['no',lines];fx.pop({icon:'bone',text:'Not yet. Read why.',kind:'oops'});ngRender();ngSay('Read the ✗ lines, fix your answer, then check again.','alert','.bnright');}

/* ---------------- definition ---------------- */
ngDef({key:'bones',name:'Bone Detective',ic:'bone',std:'MS-LS4-2 · LS4-3',subj:'life',cap3:true,wide:true,winDelay:900,
  short:'Find the same bones in a bat wing, a whale flipper and your arm, read whale and horse fossils, and compare embryos to uncover shared ancestors.',
  menuDesc:'Work the natural history lab. Find the same bones hiding in wings, flippers and legs, order walking-whale fossils, predict where to dig for a fish with wrists, line up embryos, and build the case for the whale’s closest relative.',
  intro:'You’re a bone detective. **Predict** first, then look for the evidence: bones, fossils and embryos all leave clues to shared ancestors.',
  how:['**Predict**, then tap the board to find, sort or order the evidence.','**Check** it. A wrong answer is a mistake and a wrong prediction costs a star.','No mistakes earns 3 stars.'],
  levels:BN_LEVELS,packs:BN_PACKS,
  cheer:['Case solved!','Sharp eyes!','Bone expert!'],
  thumb:()=>ngWrap('bn','#1d2a48',`<rect width="320" height="180" fill="#1d2a48"/>
    ${[['human',18],['bat',108],['whale',206]].map(([k,x])=>`<g transform="translate(${x} 14) scale(.48)">${bnLite(k)}</g>`).join('')}`),
  mini:L=>h('span',{class:'wjmini'},I(L.kind==='embryo'||L.kind==='match'?'eye':'bone')),
  start(G){const L=G.L,deck=[];if(L.kind==='match'){for(let r=0;r<3;r++)for(let a=0;a<3;a++)deck.push(`${r}${a}`);deck.sort(()=>Math.random()-.5);}
    G.st={res:null,t:null,mark:null,msg:null,busy:false,svg:null,top:null,pick:{},bin:{},ord:[],layer:null,feats:[],cand:null,sel:null,place:{},deck,ev:[]};},
  hud(G){return {label:'Mistakes',val:G.miss,target:'3 ★ = no mistakes, prediction right'};},
  render(G,main,side){const S=G.st;
    if(!S.svg||!S.svg.isConnected)ngRC(main,h('div',{class:'bnmain'},h('div',{class:'bnleft'},bnBuild(G)),h('div',{class:'bnright'},bnRight(G),S.msg?h('div',{class:'ppmsg bnmsg '+S.msg[0]},...S.msg[1]):null)));
    else{bnStatic(G);const R=main.querySelector('.bnright');if(R)ngRC(R,bnRight(G),S.msg?h('div',{class:'ppmsg bnmsg '+S.msg[0]},...S.msg[1]):null);}
    ngRC(side,...bnSide(G));if(S.msg||S.busy||G.done)return;const L=G.L,say=(t,at)=>ngSay(t,null,at);
    if(S.top==null)return say('**Step 1:** Make your prediction.','#ngSide .sfq');
    if(L.kind==='bones'&&!L.limbs.every((_,i)=>S.pick[i]))return say(L.target==='hum'?'**Step 2:** Tap the upper arm bone in each limb.':'**Step 2:** Tap the finger bones in each limb, or No bones here.','.bnleft');
    if(L.kind==='sort'&&!Object.keys(L.cards).every(k=>S.bin[k]))return say('**Step 2:** Tap each card to sort it.','.bnleft');
    if(L.kind==='order'&&S.ord.length<4)return say('**Step 2:** Tap the fossils from oldest to youngest.','.bnleft');
    if((L.kind==='dig'||L.kind==='embryo')&&S.feats.length<L.pick)return say('**Step 2:** Choose 3 features.','#ngSide .bnchips');
    if(L.kind==='dig'&&S.layer==null)return say('**Step 3:** Tap the rock layer to dig in.','.bnleft');
    if(L.kind==='feet'&&!S.cand)return say('**Step 2:** Tap the foot that belongs in the missing layer.','.bnleft');
    if(L.kind==='match'&&Object.keys(S.place).length<9)return say('**Step 2:** Tap a picture, then tap its spot.','.bnleft');
    if(L.kind==='case'&&S.ev.length<L.pick)return say('**Step 2:** Tap the 3 strongest evidence cards.','.bnleft');
    say('**Last step:** Press the green button to check.','#ngSide .btn.good');},
  hints(G){const L=G.L;
    if(L.kind==='bones')return [L.clue,L.target==='hum'?'In the bat, the upper arm bone runs from the body toward the bend in the wing.':'The horse’s finger is the long bone down to the hoof.',L.target==='hum'?'Every limb has the same bones. Tap the **top bone** in each, the one at the shoulder.':'Tap the bones **past the wrist** in the bird, frog and horse. Mark the **butterfly** as No bones here.'];
    if(L.kind==='sort')return [L.clue,'Penguin flippers are wings. Dolphin flippers are arms.','**Same bones**: bat, bird, dolphin, penguin. **Different build**: insect wing, shark fin.'];
    if(L.kind==='order')return [L.clue,'Two fossils have big walking legs and a nostril at the snout tip.','Order: **Pakicetus, Ambulocetus, Rodhocetus, Dorudon**.'];
    if(L.kind==='dig')return [L.clue,'Fish came before four-legged animals, so the link sits in between: 375 million years.','Dig in **375-million-year-old** rock. Expect **fins with wrist bones, a neck, and gills and lungs**.'];
    if(L.kind==='feet')return [L.clue,'The missing foot should still have side toes, but smaller ones.','Pick foot **A**: three toes with small side toes.'];
    if(L.kind==='embryo')return [L.clue,'Hair, feathers and fins only show up in one kind of animal, and later.','Choose **a tail, gill-like pouches and a backbone forming**.'];
    if(L.kind==='match')return [L.clue,'Late: the fish fry, the chick and the baby are easy. Middle: fins and yolk (fish), wing buds and a big eye (chick), arm paddles and a big head (human).','Early: the one on a **big yolk ball** is the fish, the one with the **huge eye** is the chicken, and the one with the **biggest head** is the human.'];
    return [L.clue,'Shape, fins and home all come from swimming.','Claim **hippos**. Evidence: **finger bones, leg buds in the embryo, and the ankle bone**.'];},
  onHint(G){}
});

SC_BANK.push(
SQ('bn1','bones','A bat wing and a human arm have the same bones. What does that suggest?',[
 [['same bones','bones','homolog*'],'You named the shared bones. Great!',['What do the two limbs have in common?','The same set of bones.','Say "...they have the same bones..."']],
 [['ancestor','related','common'],'You named the shared ancestor. Excellent!',['What does sharing bones tell us?','They came from a shared ancestor.','Say "...so they share a common ancestor."']]],
 'They have the same bones in different shapes, so bats and humans share a common ancestor.','Same bones suggest that...'),
SQ('bn2','bones','How do whale fossils show that whales came from land animals?',[
 [['leg*'],'You used the legs. Great!',['What happens to the back legs in the fossils?','They get smaller over time.','Say "...the back legs get smaller over time..."']],
 [['nostril*','blowhole','time','older','younger'],'You used the order in time. Excellent!',['What else changes?','The nostril moves back toward the top of the head.','Say "...and the nostril moves to the top of the head."']]],
 'In older fossils the back legs are big walking legs. Over time the legs get smaller and the nostril moves back to become a blowhole.','Whale fossils show this because...'),
SQ('bn3','bones','Early embryos of fish, chickens and humans look alike. What does that show?',[
 [['tail','pouch*','gill*','alike','similar','same'],'You named what they share. Great!',['What features do they share?','A tail and gill-like pouches.','Say "...they all have a tail and gill-like pouches..."']],
 [['ancestor','related','common'],'You connected it to ancestry. Excellent!',['What does that similarity suggest?','A shared ancestor.','Say "...so they share a common ancestor."']]],
 'Their early embryos all have a tail and gill-like pouches, which shows they share a common ancestor.','The embryos show that...')
);
