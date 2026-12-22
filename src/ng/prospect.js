/* ================= EARTH: PROSPECTOR (MS-ESS3-1) =================
   "Resources are where the Earth put them." A survey company searching for copper, oil, groundwater,
   gold and coal, three kinds of level:

   WHERE IT FORMS: a geology map and two cross sections. Students PREDICT where a resource collects from
     how it formed (hot water from cooled magma, oil floating up into a dome, water filling the spaces in
     sand), then place drills and wells. The drill cores show what was really there.
   READING THE ROCKS: gold settling where a river slows, coal in an ancient swamp layer, and a world map
     where each region's past decides which resource it has.
   MAKING IT LAST: an aquifer budget and a copper mine. Resources took thousands to millions of years to
     form; students predict how long they last and plan to stretch them.

   Pre/Post-Test (levels 2, 5, 8): one try, scored on the choices and the prediction. No timers. */

SUBJ_GAMES.earth.push('prospect');SUBJ_OF.prospect='earth';
Object.assign(ART.P,{pickaxe:'<path d="M4 7.5C9 3 15 3 20 7.5"/><path d="M12 5.5 5 20"/><path d="M10.5 4.6l3 1.6"/>'});

const MN_W=760,MN_H=420;

/* ---------------- levels ---------------- */
const MN_CU=[{x:150,y:118,g:.7},{x:262,y:196,g:1.3},{x:318,y:262,g:.9},{x:196,y:300,g:.25},{x:470,y:150,g:.02},{x:578,y:300,g:.01},{x:92,y:366,g:.03},{x:660,y:118,g:.02}];
const MN_LEVELS=[
  /* Pack 1: Where it forms */
  {name:'Copper hunt',kind:'map',res:'cu',pick:3,need:2,spots:MN_CU,
   q:{t:'Copper ore forms when hot water from cooled magma leaves metal in cracks. Where should you drill?',o:[['magma','Near the old volcanoes and cooled magma'],['river','In the river delta'],['even','Anywhere. Copper is spread evenly']]},ans:'magma',
   story:'A mining company hired you. Read the geology map, predict where copper ore formed, then place 3 drills. Hit ore with at least 2.',
   clue:'The pink rock is cooled magma. The thin orange lines are cracks where hot water left metals behind.',
   fact:'Most of the world’s copper comes from “porphyry” deposits: rock around old magma chambers, mostly in mountain chains like the Andes.'},
  {name:'Oil trap',kind:'oil',wells:[120,250,380,510,640],ans2:2,
   q:{t:'Oil is lighter than water. Where will it collect in the sandstone?',o:[['top','At the top of the dome, under the shale'],['bottom','At the bottom of the sandstone'],['all','Spread through all the rock']]},ans:'top',
   story:'Tiny sea creatures buried 100 million years ago turned into oil in the dark shale. Predict where the oil collected, then choose 1 well.',
   clue:'Oil floats up through the sandstone until the shale above it blocks the way.',
   fact:'Oil and gas collect in “traps”, like domes of rock under a seal. Without a trap, oil leaks away to the surface over millions of years.'},
  {name:'Find water',kind:'water',wells:{A:{x:150,gy:100,d:160,n:'Hilltop well, 30 m'},B:{x:360,gy:153,d:250,n:'Valley well, 45 m'},C:{x:600,gy:135,d:330,n:'Granite well, 70 m'},D:{x:470,gy:171,d:192,n:'Riverbank well, 10 m'}},ans2:'B',
   q:{t:'Where is groundwater stored?',o:[['pores','In tiny spaces between grains of sand and gravel'],['lake','In big underground lakes'],['granite','Inside solid granite']]},ans:'pores',
   story:'A town needs a new well. Predict where groundwater is stored, then pick the well that will fill with water.',
   clue:'Water fills the spaces in the sand and gravel below the blue water table. Clay and granite let little water through.',
   fact:'Groundwater collects in layers called aquifers. Sand and gravel can be up to one-third empty space, all of it filled with water.'},
  /* Pack 2: Reading the rocks */
  {name:'Gold in the river',kind:'river',pick:3,spots:{A:{x:258,y:132,ok:1,why:'inside a bend'},B:{x:405,y:66,ok:0,why:'on the outside of a bend, where water runs fast'},C:{x:150,y:110,ok:0,why:'in the fast middle of the river'},D:{x:672,y:214,ok:1,why:'behind a big boulder'},E:{x:506,y:296,ok:1,why:'in the slow pool below the rapids'},F:{x:484,y:214,ok:0,why:'in the rapids'}},
   q:{t:'Gold is 19 times heavier than water. Where in a river does it settle?',o:[['slow','Where the water slows down'],['fast','Where the water is fastest'],['top','It floats on top']]},ans:'slow',
   story:'Gold washed out of the mountains long ago. Predict where it settled, then choose 3 spots to pan.',
   clue:'Fast water carries heavy grains along. When the water slows, they drop.',
   fact:'Gold rush miners found “placer” gold in gravel at river bends and behind rocks, where heavy grains settled out.'},
  {name:'Coal layer',kind:'column',ans2:3,layers:[['Glacier gravel','Rounded stones mixed with clay','#b9b2a0'],['Volcanic ash','Fine gray ash, no fossils','#9aa0a8'],['Desert sandstone','Red sand, wind ripples','#d48a5a'],['Swamp shale','Fern and tree fossils','#5a5a4a'],['Sea limestone','Shell fossils','#d8d0b8'],['Granite','Cooled magma, no fossils','#c8a0a0']],
   q:{t:'Coal formed from…',o:[['plants','Plants buried in ancient swamps'],['shell','Sea shells pressed together'],['magma','Cooled magma']]},ans:'plants',
   story:'A rock core shows six layers. Predict what coal formed from, then choose the layer to mine.',
   clue:'Look for the layer that was once a swamp full of plants.',
   fact:'Most coal formed about 300 million years ago from giant swamp forests. It takes millions of years to make one coal seam.'},
  {name:'Uneven Earth',kind:'world',res:['coal','oil','cu','water'],regions:{A:{n:'Region A',hist:'Swamp forests 300 million years ago',ans:'coal'},B:{n:'Region B',hist:'An old sea floor, folded into domes',ans:'oil'},C:{n:'Region C',hist:'Where two plates meet, old volcanoes',ans:'cu'},D:{n:'Region D',hist:'A wide valley filled with sand and gravel',ans:'water'}},
   q:{t:'Why don’t all countries have oil?',o:[['past','Oil only formed where the right things happened long ago'],['used','Some countries used theirs up last year'],['luck','Oil appears at random']]},ans:'past',
   story:'Each region had a different past. Predict why resources are uneven, then match each resource to the region where it formed.',
   clue:'Copper with magma, oil with old seas, coal with swamps, water with sand and gravel.',
   fact:'Resources are uneven because the processes that made them happened in some places and not others. That’s why countries trade.'},
  /* Pack 3: Making it last */
  {name:'Aquifer budget',kind:'budget',res:'water',store:900,inflow:20,use:50,goal:'stable',
   acts:{leak:{n:'Fix leaky pipes',d:'Town water loss drops.',fx:-8},flow:{n:'Low-flow showers and toilets',d:'Homes use less.',fx:-7},drip:{n:'Drip watering on farms',d:'Water goes to the roots only.',fx:-12},rain:{n:'Rain gardens',d:'More rain soaks into the ground.',fx:0,inc:5},golf:{n:'New golf course',d:'Thirsty grass, all summer.',fx:6}},
   story:'The aquifer holds 900 units. Rain refills 20 units a year, and the town pumps 50. Predict how many years it lasts, then make a plan so it never runs dry.',
   clue:'The aquifer shrinks by pumping minus refill each year. It stays steady when the town pumps no more than refills.',
   fact:'Parts of the High Plains (Ogallala) aquifer under eight U.S. states are being pumped far faster than rain refills them.'},
  {name:'Copper for how long?',kind:'budget',res:'cu',store:600,inflow:0,use:30,goal:50,
   acts:{rec20:{n:'Recycle 20% of old copper',d:'Less needs mining.',fx:-6,grp:'rec'},rec40:{n:'Recycle 40% of old copper',d:'Less needs mining.',fx:-12,grp:'rec'},rec60:{n:'Recycle 60% of old copper',d:'Less needs mining.',fx:-18,grp:'rec'},alu:{n:'Use aluminum for power lines',d:'A cheaper metal does the job.',fx:-5},phones:{n:'Sell twice as many phones',d:'Each has a little copper.',fx:3}},
   story:'The mine holds 600 thousand tons of copper. The country uses 30 thousand tons a year. Plan so the mine lasts at least 50 years, and predict how long it lasts.',
   clue:'Years = copper in the mine ÷ copper mined each year. Recycled copper doesn’t need mining.',
   fact:'Copper can be recycled again and again without wearing out. About a third of the copper used today is recycled.'},
  {name:'Survey a new valley',kind:'survey',
   spots:[{x:120,y:110,cu:1},{x:200,y:170,cu:1},{x:330,y:120},{x:480,y:120,oil:1},{x:650,y:180},{x:420,y:300,water:1},{x:600,y:300,water:1},{x:260,y:330},{x:690,y:90}],
   q:{t:'Which of these resources can refill the fastest?',o:[['water','Groundwater: years to centuries'],['oil','Oil: millions of years'],['cu','Copper: millions of years']]},ans:'water',
   story:'Your last job: survey a whole valley. Place one marker each for copper, oil and groundwater, using everything you’ve learned.',
   clue:'Copper by the old volcano, oil under the dome-shaped ridge, water in the sand and gravel valley.',
   fact:'Groundwater can refill in years to centuries. Copper ore and oil take millions of years, so on a human timescale they are nonrenewable.'}
];
const MN_PACKS={0:'Where it forms · ESS3-1',3:'Reading the rocks · ESS3-1',6:'Making it last · ESS3-1'};
const MN_SH={cu:'Cu',oil:'Oil',water:'Water',coal:'Coal',gold:'Au'};
const MN_RES={cu:['Copper','#d8742a'],oil:['Oil','#2a2a2a'],water:['Groundwater','#2f7ae0'],coal:['Coal','#4a4a4a'],gold:['Gold','#e0b020']};

/* ---------------- models ---------------- */
function mnBudget(L,acts){let use=L.use,inc=L.inflow;(acts||[]).forEach(k=>{const A=L.acts[k];use+=A.fx;inc+=A.inc||0;});
  const net=use-inc,years=net<=0?Infinity:Math.round(L.store/net);return {use,inc,net,years,ok:L.goal==='stable'?net<=0:years>=L.goal};}
function mnSolve(L){const keys=Object.keys(L.acts);let best=null;for(let m=0;m<(1<<keys.length);m++){const s=keys.filter((k,i)=>m&(1<<i));if(s.filter(k=>L.acts[k].grp==='rec').length>1)continue;const r=mnBudget(L,s);if(r.ok&&(!best||s.length<best.s.length))best={s,r};}return best;}
const MN_DOME=x=>-100*Math.exp(-Math.pow((x-380)/170,2));

/* ---------------- painting helpers ---------------- */
const mnLG=(id,a,b,v)=>`<linearGradient id="${id}" x1="0" y1="0" x2="${v?0:1}" y2="${v?1:0}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const mnPill=(x,y,txt,o)=>{o=o||{};const fs=o.fs||15,w=Math.round(txt.length*fs*.56+18),ax=o.anchor==='middle'?x-w/2:o.anchor==='end'?x-w:x;
  return `<g pointer-events="none"><rect x="${ax}" y="${y-fs-4}" width="${w}" height="${fs+12}" rx="${(fs+12)/2}" fill="${o.bg||'#fff'}" opacity="${o.op||.95}"/><text x="${ax+w/2}" y="${y+1}" text-anchor="middle" font-size="${fs}" font-weight="900" fill="${o.fg||'#1b2a4a'}">${txt}</text></g>`;};
const mnTxt=(x,y,txt,fs,col,anc)=>`<text x="${x}" y="${y}" text-anchor="${anc||'start'}" font-size="${fs}" font-weight="900" fill="${col||'#fff'}" stroke="#14213d" stroke-width="4" stroke-linejoin="round" paint-order="stroke" pointer-events="none">${txt}</text>`;
const mnVigD=`<radialGradient id="mnvig" cx=".5" cy=".45" r=".78"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".26"/></radialGradient>`;
const mnVig=`<rect width="${MN_W}" height="${MN_H}" fill="url(#mnvig)" pointer-events="none"/>`;
const mnTree=(x,y,s,c)=>`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-2.4" y="-11" width="4.8" height="13" fill="#6b4a2a"/><circle cy="-18" r="11" fill="${c||'#3f8f45'}"/><circle cx="-4" cy="-22" r="5" fill="#fff" opacity=".14"/></g>`;
const mnHouse=(x,y,s,roof)=>`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-12" y="-14" width="24" height="14" fill="#f4e6cc" stroke="#6a5038" stroke-width="1.4"/><path d="M-15 -13L0 -25 15 -13z" fill="${roof||'#b5483a'}" stroke="#5a2a1a" stroke-width="1.4"/><rect x="-3" y="-8" width="6" height="8" fill="#7a4a2a"/></g>`;
const mnDots=(x,y,w,hh,col,n,seed)=>{let s=seed||5,t='';const r=()=>(s=(s*9301+49297)%233280)/233280;for(let i=0;i<n;i++)t+=`<circle cx="${(x+r()*w).toFixed(0)}" cy="${(y+r()*hh).toFixed(0)}" r="${(1.2+r()*1.8).toFixed(1)}" fill="${col}"/>`;return t;};
const mnRig=(x,y,on,col)=>`<g transform="translate(${x} ${y})"><path d="M-12 0L0 -34 12 0" fill="none" stroke="${on?'#1b2a4a':'#fff'}" stroke-width="3.4"/><path d="M-8 -12h16M-5 -22h10" stroke="${on?'#1b2a4a':'#fff'}" stroke-width="2.4"/><circle cy="-36" r="4" fill="${col||'#e5484d'}"/></g>`;
const mnSpot=(x,y,on,lab,z,aria)=>`<g data-z="${z}" role="button" tabindex="0" aria-label="${aria}" class="mnz" transform="translate(${x} ${y})"><circle r="${on?17:14}" fill="${on?'#ffe066':'#fff'}" fill-opacity="${on?1:.88}" stroke="#a8820a" stroke-width="3.4" stroke-dasharray="${on?'':'5 4'}"/><text y="6" text-anchor="middle" font-size="15" font-weight="900" fill="#7a5a0a">${lab}</text></g>`;

/* rendered rock and land tiles (tools/art/rocktex.py, maptiles.py) as SVG patterns */
const MN_TEX={land:['map-land',260],bas:['rock-basalt',110],gra:['rock-granite',100],sand:['rock-sand',120],lime:['rock-lime',140],silt:['rock-silt',120],shale:['rock-shale',110],coal:['rock-coal',110],cong:['rock-cong',100]};
const mnTexDefs=()=>Object.entries(MN_TEX).map(([k,[f,z]])=>`<pattern id="mnT-${k}" width="${z}" height="${z}" patternUnits="userSpaceOnUse"><image href="art/${f}.webp" width="${z}" height="${z}"/></pattern>`).join('');
const mnOv=(d,k,op)=>`<path d="${d}" fill="url(#mnT-${k})" opacity="${op}" pointer-events="none"/>`;
/* the geology map shared by copper hunt and the final survey */
function mnGeoMap(kind){let t=`<defs>${mnTexDefs()}${mnLG('mngr','#b6d49a','#e2dcae',true)}${mnVigD}<radialGradient id="mnmag" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#e8a8b0"/><stop offset="1" stop-color="#d48898"/></radialGradient>${mnLG('mnriv','#4fb3e8','#1f6fb8')}</defs><rect width="${MN_W}" height="${MN_H}" fill="url(#mngr)"/><rect width="${MN_W}" height="${MN_H}" fill="url(#mnT-land)" opacity=".72"/>`;
  if(kind==='cu'){
    t+=`<path d="M0 0h360q-40 60-110 70t-120 70-130 30z" fill="#9a8a7a" opacity=".55"/>`+mnOv('M0 0h360q-40 60-110 70t-120 70-130 30z','bas',.55);
    [[60,96,1],[130,70,1.2],[210,52,.9],[290,44,1]].forEach(([x,y,s])=>{t+=`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-40 30L-8 -24h16L40 30z" fill="#7a6a5a" stroke="#4a3a2a" stroke-width="2"/><path d="M-8 -24h16l-4 8h-8z" fill="#3a2a1a"/><path d="M-12 -14l-10 24M10 -14l12 26" stroke="#4a3a2a" stroke-width="2" opacity=".5"/></g>`;});
    t+=`<path d="M180 170q60-30 130 0t40 120-120 40-70-90z" fill="url(#mnmag)" stroke="#a85a6a" stroke-width="3"/>${mnOv('M180 170q60-30 130 0t40 120-120 40-70-90z','gra',.7)}`;
    t+=`<g stroke="#e07a1a" stroke-width="3" fill="none" stroke-linecap="round">${['M300 190l40-30 30-6','M330 250l50 10 30 30','M200 240l-50 -20','M260 300l10 50','M160 160l-20 -30','M320 300l40 40'].map(d=>`<path d="${d}"/>`).join('')}</g>`;
    t+=`<path d="M380 60h380v230h-120q-120-20-260 40z" fill="#e8d4a0" opacity=".85"/>${mnOv('M380 60h380v230h-120q-120-20-260 40z','sand',.75)}`;
    t+=`<path d="M420 330q100-30 200-20t140-10V420H420z" fill="#d4d4cc"/>${mnOv('M420 330q100-30 200-20t140-10V420H420z','lime',.8)}${[440,520,600,690].map(x=>`<path d="M${x} 360q20-20 40 0" fill="none" stroke="#a8a8a0" stroke-width="3"/>`).join('')}`;
    t+=`<path d="M0 330q60 10 110 40t60 50" stroke="url(#mnriv)" stroke-width="18" fill="none"/><path d="M110 370q-30 20-60 50M110 370q20 20 30 50" stroke="#4fb3e8" stroke-width="8" fill="none"/><path d="M0 420V360q40 20 90 40t60 20z" fill="#c8dca0" opacity=".7"/>${mnOv('M0 420V360q40 20 90 40t60 20z','silt',.5)}`;
    t+=mnTree(420,250,1)+mnTree(700,240,1.1)+mnTree(30,250,1)+mnHouse(620,200,1)+mnHouse(645,206,.9,'#3a6aa8');
    t+=mnPill(20,26,'Old volcanoes',{fs:14})+mnPill(212,334,'Cooled magma',{fs:13,bg:'#a85a6a',fg:'#fff'})+mnPill(600,86,'Sandstone',{fs:14})+mnPill(560,350,'Limestone',{fs:14})+mnPill(20,400,'River delta',{fs:14});}
  else{
    t+=`<g transform="translate(150 140)"><path d="M-110 70L-20 -60h40L110 70z" fill="#7a6a5a" stroke="#4a3a2a" stroke-width="2.4"/><path d="M-110 70L-20 -60h40L110 70z" fill="url(#mnT-bas)" opacity=".6"/><path d="M-110 70L-20 -60h40L110 70z" fill="url(#rk-litH)"/><path d="M-20 -60h40l-6 12h-28z" fill="#3a2a1a"/></g><path d="M80 170q60 -10 120 20" stroke="#e07a1a" stroke-width="3" fill="none"/><path d="M100 120q-30 40-10 80" stroke="#e07a1a" stroke-width="3" fill="none"/>`;
    t+=`<g fill="none" stroke-width="10" stroke-linecap="round">${[0,1,2,3].map(i=>`<path d="M${400-i*20} ${170-i*16}q80-${70-i*8} 160 0" stroke="${['#c8b48a','#a89670','#c8b48a','#a89670'][i]}"/>`).join('')}</g>`;
    t+=`<path d="M300 260q160-40 320 -10t140 10V420H300z" fill="#e6d8b0"/>${mnOv('M300 260q160-40 320 -10t140 10V420H300z','cong',.6)}<path d="M290 250q150 40 300 20t170 10" stroke="url(#mnriv)" stroke-width="16" fill="none"/>`;
    t+=mnTree(40,330,1)+mnTree(80,360,1.2)+mnTree(240,380,1)+mnTree(720,200,1.1)+mnHouse(660,250,1)+mnHouse(690,256,.9,'#3a6aa8');
    t+=mnPill(70,40,'Old volcano',{fs:14})+mnPill(430,66,'Dome-shaped ridge',{fs:14})+mnPill(420,404,'Sand and gravel valley',{fs:14});}
  return t;}

/* ---------------- board ---------------- */
function mnArt(G){const S=G.st,L=G.L,T=S.res?(S.t||0):0,R=S.res&&T>=1;let t='';
  if(L.kind==='map'){t+=mnGeoMap('cu');
    L.spots.forEach((p,i)=>{const on=S.picks.includes(i);t+=mnSpot(p.x,p.y,on,String(i+1),'s'+i,`Drill spot ${i+1}`);
      if(on&&T>0){const k=Math.min(1,T*1.3),hit=p.g>=.5;t+=mnRig(p.x+20,p.y,R&&hit,R?(hit?'#1f9d55':'#e5484d'):'#e5484d')+`<rect x="${p.x+30}" y="${p.y-30}" width="10" height="${40*k}" rx="3" fill="${R?(hit?'#d8742a':'#b8b0a0'):'#9a9284'}" stroke="#3a2a1a" stroke-width="1.4"/>`;
        if(R)t+=mnPill(p.x+46,p.y-6,hit?`ore ${p.g}%`:`${p.g}%`,{fs:12,bg:hit?'#d8742a':'#5a6270',fg:'#fff'});}});
    t+=mnPill(560,30,'Ore = 0.5% copper or more',{fs:13});}
  else if(L.kind==='oil'){t+=`<defs>${mnLG('mnsk2','#9fd0f0','#e8f4fa',true)}${mnVigD}${mnTexDefs()}<pattern id="mnsand" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="#e8c870"/><circle cx="3" cy="3" r="1.6" fill="#c8a040"/><circle cx="9" cy="8" r="1.4" fill="#c8a040"/></pattern></defs><rect width="${MN_W}" height="90" fill="url(#mnsk2)"/>`;
    const C=195,lay=(y0,th,fill)=>{let top='',bot='';for(let x=0;x<=MN_W;x+=20){top+=`${x?'L':'M'}${x} ${(y0+MN_DOME(x)).toFixed(1)}`;}for(let x=MN_W;x>=0;x-=20)bot+=`L${x} ${(y0+th+MN_DOME(x)).toFixed(1)}`;return `<path d="${top}${bot}Z" fill="${fill}"/>`;};
    t+=`<rect y="80" width="${MN_W}" height="340" fill="#8a6a4a"/><rect y="80" width="${MN_W}" height="340" fill="url(#mnT-silt)" opacity=".7"/>`+lay(200,60,'#7a7a82')+lay(200,60,'url(#mnT-shale)')+lay(260,60,'url(#mnsand)')+lay(260,60,'url(#mnT-sand)')+lay(320,70,'#2e2e34')+lay(320,70,'url(#mnT-coal)')+lay(390,80,'#5a4a5a')+lay(390,80,'url(#mnT-gra)').replace('/>',' opacity=".55"/>');
    t+=`<path d="M0 80h760v14H0z" fill="#7aa85a"/>`;
    /* oil and water in the sandstone */
    let oil='';for(let x=200;x<=560;x+=4){const y=260+MN_DOME(x);if(y<C-3)oil+=`<rect x="${x}" y="${(y+2).toFixed(1)}" width="4.4" height="${(C-y-2).toFixed(1)}" fill="#1a1a1a" opacity=".85"/>`;}t+=oil+`<path d="M250 ${C}H510" stroke="#2f7ae0" stroke-width="2" stroke-dasharray="5 4"/>`;
    t+=mnTxt(14,236,'Shale (seal)',14,'#fff')+mnTxt(14,296,'Sandstone (full of tiny spaces)',14,'#fff')+mnTxt(14,362,'Dark shale: buried sea life became oil',14,'#ffd9a8')+mnTxt(14,412,'Older rock',14,'#dbe6ff');
    t+=`<g opacity=".9">${[[300,360],[420,352],[520,370],[200,376]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3" fill="#ffd36a"/><path d="M${x} ${y-4}q4 -10 0 -20" stroke="#ffd36a" stroke-width="2" fill="none" stroke-dasharray="3 3"/>`).join('')}</g>`;
    L.wells.forEach((x,i)=>{const on=S.well===i,dep=Math.min(1,T*1.2),yb=260+MN_DOME(x)+16;t+=`<g data-z="w${i}" role="button" tabindex="0" aria-label="Well ${i+1}" class="mnz">${mnRig(x,82,on,on?'#e5484d':'#fff')}<rect x="${x-16}" y="40" width="32" height="44" fill="#000" fill-opacity="0"/>${mnPill(x,64,String(i+1),{anchor:'middle',fs:13,bg:on?'#ffe066':'#1b2a4a',fg:on?'#3a2a0a':'#fff'})}</g>`;
      if(on&&T>0)t+=`<path d="M${x} 84V${84+(yb-84)*dep}" stroke="#1b2a4a" stroke-width="4"/>`;
      if(on&&R){const res=i===L.ans2?'Oil!':'Salty water';t+=mnPill(x,yb+30,res,{anchor:'middle',fs:14,bg:i===L.ans2?'#1b1b1b':'#2f7ae0',fg:'#fff'});if(i===L.ans2)t+=`<path d="M${x} 80q-10-30 0-50q10 20 0 50" fill="#1b1b1b"/>`;}});}
  else if(L.kind==='water'){t+=`<defs>${mnTexDefs()}${mnLG('mnsk3','#9fd0f0','#e8f4fa',true)}${mnVigD}<pattern id="mnaq" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="#e2cc8a"/><circle cx="3" cy="3" r="2" fill="#b8a060"/><circle cx="9" cy="9" r="2.2" fill="#c8b070"/></pattern><pattern id="mnaqw" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="#8ac0e8"/><circle cx="3" cy="3" r="2" fill="#b8a060"/><circle cx="9" cy="9" r="2.2" fill="#c8b070"/></pattern></defs><rect width="${MN_W}" height="${MN_H}" fill="url(#mnsk3)"/>`;
    const ground='M0 150Q150 60 300 130T560 150T760 140';
    const dry='M0 175Q150 120 300 165T560 178T760 170V230Q600 236 520 230T300 222T0 215z',wet='M0 200Q200 186 360 196T760 196V300Q560 300 520 296T380 290T0 300z',gran='M480 310L620 186L760 176V420H470z',sh='M0 300Q380 290 480 310L470 420H0z',clay='M400 174q50 -4 110 4v26q-60 -8-110-4z';
    t+=`<path d="${ground}V420H0z" fill="#8a6a4a"/>${mnOv(ground+'V420H0z','silt',.75)}<path d="${ground}" stroke="#5f9a40" stroke-width="10" fill="none"/>`;
    t+=`<path d="${dry}" fill="url(#mnaq)"/>${mnOv(dry,'cong',.85)}`;
    t+=`<path d="${wet}" fill="url(#mnaqw)"/>${mnOv(wet,'cong',.6)}<path d="${wet}" fill="#3f8fd8" opacity=".28"/><path d="${gran}" fill="#c8a0a0"/>${mnOv(gran,'gra',.85)}`;
    t+=`<path d="${sh}" fill="#b89a8a"/>${mnOv(sh,'shale',.8)}<path d="${clay}" fill="#8a8a92"/>${mnOv(clay,'silt',.5)}${mnTxt(412,194,'clay',13,'#fff')}`;
    t+=`<path d="M0 200Q200 186 360 196T760 196" stroke="#1f6fd0" stroke-width="3" stroke-dasharray="10 6" fill="none"/>${mnTxt(16,192,'water table',13,'#bfe8ff')}`;
    t+=mnTxt(16,250,'Sand and gravel (aquifer)',14,'#fff')+mnTxt(16,350,'Shale',14,'#fff')+mnTxt(640,330,'Granite',14,'#fff');
    t+=`<path d="M430 150q30 -6 60 0" stroke="#4fb3e8" stroke-width="10" fill="none"/>`+mnTree(60,128,1)+mnTree(230,96,1.1)+mnHouse(300,128,1)+mnHouse(330,134,.9,'#3a6aa8')+mnTree(700,138,1);
    Object.keys(L.wells).forEach(k=>{const w=L.wells[k],on=S.well===k,gy=w.gy,dep=Math.min(1,T*1.2);
      t+=`<g data-z="w${k}" role="button" tabindex="0" aria-label="${w.n}" class="mnz">${mnRig(w.x,gy,on,on?'#e5484d':'#fff')}<path d="M${w.x} ${gy}V${w.d}" stroke="${on?'#1b2a4a':'#fff'}" stroke-width="${on?5:3}" stroke-dasharray="${on?'':'6 5'}" opacity="${on?1:.8}"/>${mnPill(w.x,gy-44,k,{anchor:'middle',fs:14,bg:on?'#ffe066':'#1b2a4a',fg:on?'#3a2a0a':'#fff'})}</g>`;
      if(on&&R){const ok=k===L.ans2;t+=mnPill(w.x,w.d+30,ok?'Water!':k==='A'?'Dry: above the water table':k==='C'?'A trickle: granite':'Dry: clay',{anchor:'middle',fs:13,bg:ok?'#1f6fd0':'#5a6270',fg:'#fff'});}});}
  else if(L.kind==='river'){t+=`<defs>${mnLG('mnrv','#5ab8e8','#2a7ac0')}${mnVigD}</defs><rect width="${MN_W}" height="${MN_H}" fill="#9cc87a"/>${mnDots(0,0,760,420,'#7aa85a',120,7)}`;
    const riv='M-10 60C120 40 200 200 300 140S420 60 470 140S420 300 520 290S650 180 770 230';
    t+=`<path d="${riv}" stroke="#c8b48a" stroke-width="70" fill="none" stroke-linecap="round"/><path d="${riv}" stroke="url(#mnrv)" stroke-width="48" fill="none" stroke-linecap="round"/><path d="${riv}" stroke="#e6f6ff" stroke-width="3" stroke-dasharray="14 18" fill="none" opacity=".75"/>`;
    t+=`<ellipse cx="508" cy="292" rx="46" ry="30" fill="#3a8fd0" stroke="#c8b48a" stroke-width="8"/><ellipse cx="508" cy="292" rx="30" ry="16" fill="#2a6fb0" opacity=".6"/>${mnTxt(560,330,'deep pool',13,'#fff')}<g transform="translate(646 232)"><ellipse rx="20" ry="14" fill="#8a8a92" stroke="#4a4a52" stroke-width="2.4"/><ellipse cx="-5" cy="-4" rx="8" ry="4" fill="#fff" opacity=".3"/></g>${mnTxt(640,262,'boulder',13,'#fff','middle')}<g>${[[474,168],[490,176],[472,190],[492,196],[478,236],[494,242]].map(([x,y])=>`<path d="M${x} ${y}q6-7 12 0" stroke="#fff" stroke-width="3" fill="none"/>`).join('')}</g>${mnTxt(512,190,'rapids',13,'#fff')}`;
    t+=`<path d="M-20 0h220l-60 30-80-6z" fill="#8a7a6a"/>${mnTxt(16,22,'Mountains: where the gold came from',13,'#fff')}`;
    t+=mnTree(60,200,1)+mnTree(100,330,1.2)+mnTree(350,330,1)+mnTree(620,100,1.1)+mnTree(720,330,1);
    Object.keys(L.spots).forEach(k=>{const p=L.spots[k],on=S.picks.includes(k);t+=mnSpot(p.x,p.y,on,k,'s'+k,`Panning spot ${k}`);
      if(R&&on)t+=mnPill(p.x,p.y+34,p.ok?'gold!':'no gold',{anchor:'middle',fs:12,bg:p.ok?'#e0b020':'#5a6270',fg:p.ok?'#3a2a0a':'#fff'});});
    if(T>0&&T<1)t+=`<g opacity="${1-T}">${[0,1,2,3,4,5].map(i=>`<circle cx="${60+T*640+i*14}" cy="${70+Math.sin(T*6+i)*40}" r="3" fill="#ffd23f"/>`).join('')}</g>`;}
  else if(L.kind==='column'){t+=`<defs>${mnVigD}</defs><rect width="${MN_W}" height="${MN_H}" fill="#1d2a48"/>`;
    L.layers.forEach(([n,d,c],i)=>{const y=14+i*66,on=S.layer===i;t+=`<g data-z="l${i}" role="button" tabindex="0" aria-label="${n}: ${d}" class="mnz"><rect x="80" y="${y}" width="200" height="62" fill="${c}" stroke="${on?'#ffe066':'#14213d'}" stroke-width="${on?5:2}"/>${mnDots(84,y+4,190,54,'#000',14,i+3).replace(/fill="#000"/g,'fill="#000" opacity=".12"')}
      <rect x="300" y="${y+6}" width="440" height="50" rx="10" fill="${on?'#fff8d6':'#fff'}" stroke="${on?'#e0a21a':'#c5cede'}" stroke-width="${on?3:1.5}"/><text x="316" y="${y+28}" font-size="16" font-weight="900" fill="#1b2a4a">${n}</text><text x="316" y="${y+48}" font-size="13" font-weight="700" fill="#5a6785">${d}</text>
      ${i===3?`<g transform="translate(220 ${y+30})" stroke="#2a3a22" stroke-width="2" fill="none"><path d="M0 18V-18M0 -10l-10 -6M0 -2l-12 -4M0 6l-12 -2M0 -10l10 -6M0 -2l12 -4M0 6l12 -2"/></g>`:i===4?`<g transform="translate(220 ${y+32})" fill="none" stroke="#8a7a5a" stroke-width="2"><path d="M-10 8q10-24 20 0z"/><path d="M-4 8l4-16 4 16"/></g>`:''}</g>`;
      if(R&&on)t+=mnPill(180,y+40,i===L.ans2?'Coal seam!':'No coal',{anchor:'middle',fs:14,bg:i===L.ans2?'#1b1b1b':'#5a6270',fg:'#fff'});});
    t+=mnTxt(40,30,'top',13,'#9fb4d8','middle')+mnTxt(40,404,'bottom',13,'#9fb4d8','middle')+`<path d="M40 40V390" stroke="#5a6a8a" stroke-width="3"/>`;
    if(R&&S.layer===L.ans2)t+=`<rect x="80" y="${14+3*66+40}" width="200" height="14" fill="#111"/>`;}
  else if(L.kind==='world'){t+=`<defs>${mnLG('mnoc','#2f7ac0','#1a4a8a',true)}${mnVigD}</defs><rect width="${MN_W}" height="${MN_H}" fill="url(#mnoc)"/>
      <path d="M40 60q80-40 180-10t120 60-30 110-120 60-120-30-40-110z" fill="#8ab86a"/><path d="M400 40q120-20 220 20t110 120-80 100-150 10-110-90z" fill="#a8c07a"/><path d="M230 300q60-30 140-10t80 60-80 60-120-10z" fill="#c8b07a"/>`;
    const pos={A:[150,150],B:[560,110],C:[330,346],D:[600,260]};
    Object.keys(L.regions).forEach(k=>{const r=L.regions[k],[x,y]=pos[k],got=S.match[k],ok=R&&got?got===r.ans:null;
      t+=`<g data-z="r${k}" role="button" tabindex="0" aria-label="${r.n}: ${r.hist}" class="mnz"><rect x="${x-120}" y="${y-44}" width="240" height="88" rx="14" fill="#fff" fill-opacity=".94" stroke="${R&&got?(ok?'#1f9d55':'#e5484d'):S.sel&&!got?'#ffe066':'#24345a'}" stroke-width="3"/>
        <text x="${x-106}" y="${y-20}" font-size="15" font-weight="900" fill="#1b2a4a">${r.n}</text>${mnWrap(r.hist,26).map((ln,j)=>`<text x="${x-106}" y="${y+j*17}" font-size="13" font-weight="700" fill="#3a4660">${ln}</text>`).join('')}
        ${got?`<g transform="translate(${x+96} ${y-20})"><circle r="16" fill="${MN_RES[got][1]}" stroke="#fff" stroke-width="2"/><text y="5" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">${MN_SH[got]}</text></g>`:''}</g>`;});
    const tray=L.res.filter(r=>!Object.values(S.match).includes(r));
    t+=`<rect x="10" y="388" width="740" height="0" />`;
    tray.forEach((r,i)=>{const x=40+i*130,on=S.sel===r;t+=`<g data-z="t${r}" role="button" tabindex="0" aria-label="${MN_RES[r][0]}" class="mnz"><rect x="${x}" y="364" width="120" height="44" rx="22" fill="${on?'#ffe066':'#fff'}" stroke="${on?'#a8820a':MN_RES[r][1]}" stroke-width="3"/><circle cx="${x+22}" cy="386" r="10" fill="${MN_RES[r][1]}"/><text x="${x+40}" y="391" font-size="14" font-weight="900" fill="#1b2a4a">${MN_RES[r][0]}</text></g>`;});
    if(!tray.length)t+=mnTxt(160,392,'All matched. Check your map.',14,'#dbe6ff','middle');}
  else if(L.kind==='budget'){const b=mnBudget(L,S.acts),yrs=R?b.years:null;t+=`<defs>${mnLG('mnsk7','#9fd0f0','#e8f4fa',true)}${mnVigD}</defs><rect width="${MN_W}" height="${MN_H}" fill="url(#mnsk7)"/>`;
    const cloud=(x,y,sc)=>`<g transform="translate(${x} ${y}) scale(${sc})" fill="#fff"><ellipse rx="34" ry="13"/><ellipse cx="-16" cy="-6" rx="18" ry="13"/><ellipse cx="12" cy="-11" rx="20" ry="16"/></g>`;t+=cloud(560,40,1)+cloud(700,28,.8)+cloud(90,36,.8);
    if(L.res==='water'){t+=`<path d="M0 120Q190 100 380 116T760 112V420H0z" fill="#8a6a4a"/><path d="M0 120Q190 100 380 116T760 112" stroke="#6aa84a" stroke-width="10" fill="none"/>`+mnHouse(120,116,1.4)+mnHouse(160,118,1.2,'#3a6aa8')+mnHouse(200,114,1.3)+`<g>${[0,1,2,3].map(i=>`<path d="M${420+i*70} 116v-24h40v24" fill="#d8c890" stroke="#8a7a4a" stroke-width="2"/>`).join('')}</g>${mnTxt(500,80,'farms',14,'#fff','middle')}`;
      const left=R?(b.net<=0?1:Math.max(0,1-50/Math.max(1,b.years))):1,top=200+(1-left)*120;
      t+=`<rect x="0" y="180" width="${MN_W}" height="200" fill="#e2cc8a"/><rect x="0" y="${top}" width="${MN_W}" height="${380-top}" fill="#4f9fe0" opacity=".85"/><path d="M0 ${top}h760" stroke="#1f6fd0" stroke-width="3" stroke-dasharray="10 6"/>${mnTxt(16,top-8,R?(b.net<=0?'water table holds steady':'water table after 50 years'):'water table today',13,'#1b2a4a').replace('fill="#1b2a4a"','fill="#fff"')}`;
      t+=`<path d="M300 116V${top+40}" stroke="#1b2a4a" stroke-width="5"/>${mnRig(300,116,true,'#2f7ae0')}`;
      t+=`<g>${[100,260,520,660].map(x=>`<path d="M${x} 90v30" stroke="#5a8ad8" stroke-width="2" stroke-dasharray="4 4"/>`).join('')}</g>${mnPill(620,60,`Rain refills ${b.inc} a year`,{anchor:'middle',fs:14,bg:'#2f7ae0',fg:'#fff'})}${mnPill(300,60,`Town pumps ${b.use} a year`,{anchor:'middle',fs:14,bg:'#1b2a4a',fg:'#fff'})}
        <rect y="380" width="${MN_W}" height="40" fill="#b89a8a"/>${mnTxt(16,404,'Aquifer holds 900 units',14,'#fff')}`;}
    else{t+=`<path d="M0 150h760V420H0z" fill="#a8906a"/><path d="M120 150l60 140h300l60-140" fill="#8a7050" stroke="#5a4a32" stroke-width="3"/>${[0,1,2,3].map(i=>`<path d="M${140+i*18} ${170+i*30}h${320-i*36}" stroke="#6a5a42" stroke-width="3"/>`).join('')}
      ${mnTree(40,150,1.2)}${mnTree(70,152,1)}${mnTree(720,152,1.1)}<g transform="translate(470 186)"><rect x="-26" y="-18" width="36" height="16" fill="#f0b020" stroke="#7a5a0a" stroke-width="2"/><rect x="10" y="-14" width="14" height="12" fill="#f0b020" stroke="#7a5a0a" stroke-width="2"/><circle cx="-16" cy="0" r="5" fill="#2a2a2a"/><circle cx="14" cy="0" r="5" fill="#2a2a2a"/><path d="M-24 -18l6-8h20l4 8z" fill="#d8742a"/></g>
      <path d="M300 290l-30-20 50-10 20 30z" fill="#d8742a" stroke="#8a3a10" stroke-width="2"/>${mnTxt(300,316,'copper ore',13,'#ffd9a8','middle')}
      <g transform="translate(630 140)"><rect x="-50" y="-50" width="100" height="50" fill="#5a6a8a"/><path d="M-50 -50l20-20h60l20 20" fill="#3a4a6a"/><circle cx="-20" cy="-20" r="12" fill="none" stroke="#3fc07c" stroke-width="5"/><path d="M-20 -32l6 4-6 4" fill="#3fc07c"/></g>${mnTxt(630,160,'recycling plant',13,'#fff','middle')}
      ${mnPill(160,60,`Mined each year: ${b.use} thousand tons`,{fs:14,bg:'#1b2a4a',fg:'#fff'})}${mnPill(160,100,'In the mine: 600 thousand tons',{fs:14})}`;
      if(R){const lv=Math.min(1,50/Math.max(1,b.years));t+=`<rect x="120" y="340" width="520" height="22" rx="11" fill="#24345a"/><rect x="120" y="340" width="${520*Math.min(1,b.years/60)}" height="22" rx="11" fill="${b.ok?'#1f9d55':'#e5484d'}"/><path d="M${120+520*50/60} 334v34" stroke="#fff" stroke-width="3"/>${mnTxt(120+520*50/60,330,'50-year goal',12,'#fff','middle')}`;}}
    if(R)t+=mnPill(380,240,L.res==='water'?(b.net<=0?'Never runs dry':`Runs dry in ${b.years} years`):`The mine lasts ${b.years} years`,{anchor:'middle',fs:18,bg:b.ok?'#1f9d55':'#e5484d',fg:'#fff'});}
  else if(L.kind==='survey'){t+=mnGeoMap('survey');
    L.spots.forEach((p,i)=>{const r=Object.keys(S.mk).find(k=>S.mk[k]===i);t+=`<g data-z="s${i}" role="button" tabindex="0" aria-label="Survey spot ${i+1}${r?', marked '+MN_RES[r][0]:''}" class="mnz" transform="translate(${p.x} ${p.y})"><circle r="${r?18:13}" fill="${r?MN_RES[r][1]:'#fff'}" fill-opacity="${r?1:.85}" stroke="${R&&r?(p[r]?'#1f9d55':'#e5484d'):'#a8820a'}" stroke-width="${R&&r?5:3}" stroke-dasharray="${r?'':'5 4'}"/><text y="5" text-anchor="middle" font-size="${r?11:14}" font-weight="900" fill="${r?'#fff':'#7a5a0a'}">${r?MN_SH[r]:i+1}</text></g>`;});}
  return t+mnVig;}
const mnWrap=(s,n)=>{const w=s.split(' '),o=[''];w.forEach(x=>{if((o[o.length-1]+' '+x).trim().length>n)o.push('');o[o.length-1]=(o[o.length-1]+' '+x).trim();});return o;};

function mnBuild(G){const S=G.st,svg=ngSvg(MN_W,MN_H,'','ngsvg mnsvg','Survey map');S.svg=svg;
  svg.addEventListener('click',e=>{const n=e.target.closest&&e.target.closest('[data-z]');if(n)mnTap(n.dataset.z);});
  svg.addEventListener('keydown',e=>{const n=e.target.closest&&e.target.closest('[data-z]');if(n&&(e.key==='Enter'||e.key===' ')){e.preventDefault();const k=n.dataset.z;mnTap(k);setTimeout(()=>{const m=G.st.svg.querySelector(`[data-z="${k}"]`);if(m)m.focus();},0);}});
  mnStatic(G);return h('div',{class:'mnboard'},svg);}
function mnStatic(G){if(G.st.svg)G.st.svg.innerHTML=mnArt(G);}
function mnTap(k){const S=G.st,L=G.L;if(S.busy||G.done)return;const c=k[0],v=k.slice(1);
  if(c==='s'&&L.kind==='survey'){const i=+v,cur=Object.keys(S.mk).find(r=>S.mk[r]===i);if(cur)delete S.mk[cur];else if(S.res2)S.mk[S.res2]=i;}
  else if(c==='s'){const id=L.kind==='map'?+v:v,max=L.pick;S.picks=S.picks.includes(id)?S.picks.filter(x=>x!==id):S.picks.length<max?S.picks.concat(id):S.picks;}
  else if(c==='w')S.well=L.kind==='oil'?+v:v;
  else if(c==='l')S.layer=+v;
  else if(c==='t')S.sel=S.sel===v?null:v;
  else if(c==='r'){if(S.match[v]){if(S.sel){const o=S.match[v];S.match[v]=S.sel;S.sel=o;}else{S.sel=S.match[v];delete S.match[v];}}else if(S.sel){S.match[v]=S.sel;S.sel=null;}}
  else return;S.res=null;S.t=null;S.msg=null;S.mark=null;ngRender();}

/* ---------------- right column ---------------- */
function mnRight(G){const S=G.st,L=G.L,R=S.res&&S.t>=1,card=(t,sm,...k)=>h('div',{class:'mncard'},h('div',{class:'mncht'},h('b',null,t),sm?h('small',null,sm):null),...k),note=t=>h('p',{class:'mnnote'},...ngRich(t));
  if(L.kind==='map')return h('div',{class:'mncol'},card('Drills',`${S.picks.length} of ${L.pick} placed`,note('Tap 3 spots on the map. You need ore in at least 2.')),card('How copper ore forms',null,note('Magma deep underground cools into rock. Hot water flowing out of it carries metals and leaves them in cracks.')));
  if(L.kind==='oil')return h('div',{class:'mncol'},card('How oil forms',null,note('Sea life buried in mud gets heated over millions of years and turns into oil. Oil then rises through rock with spaces until something stops it.')),card('Well',S.well!=null?'Well '+(S.well+1):'tap a well'));
  if(L.kind==='water')return h('div',{class:'mncol'},card('Wells',S.well?L.wells[S.well].n:'tap a well',note('A well fills only if its bottom sits in rock that holds water, below the water table.')));
  if(L.kind==='river')return h('div',{class:'mncol'},card('Pan',`${S.picks.length} of ${L.pick} chosen`,note('Tap 3 spots to pan for gold.')),R?card('What happened',null,note(S.picks.map(k=>`**${k}**: ${L.spots[k].why}`).join('. ')+'.')):null);
  if(L.kind==='column')return h('div',{class:'mncol'},card('Rock core',S.layer!=null?L.layers[S.layer][0]:'tap a layer',note('Each layer tells you what this place was like when it formed.')));
  if(L.kind==='world')return h('div',{class:'mncol'},card('Match',`${Object.keys(S.match).length} of 4`,note('Tap a resource at the bottom, then tap the region where it formed.')),card('Clues',null,note('Copper: magma. Oil: old seas. Coal: swamps. Water: sand and gravel.')));
  if(L.kind==='budget'){const b=mnBudget(L,S.acts);return h('div',{class:'mncol'},card(L.res==='water'?'Water budget':'Copper budget','per year',h('table',{class:'mntab'},h('tr',null,h('td',null,L.res==='water'?'Pumped':'Mined'),h('td',null,h('b',null,String(b.use)))),L.res==='water'?h('tr',null,h('td',null,'Refilled by rain'),h('td',null,h('b',null,String(b.inc)))):null,h('tr',null,h('td',null,L.res==='water'?'Lost each year':'Taken from the mine'),h('td',null,h('b',null,String(Math.max(0,b.net))))))),
    card('Goal',null,note(L.goal==='stable'?'The aquifer never runs dry: pump no more than rain refills.':'The mine lasts **at least 50 years**.')));}
  return h('div',{class:'mncol'},card('Markers',`${Object.keys(S.mk).length} of 3 placed`,note('Choose a marker on the right, then tap a spot. Tap a marked spot to clear it.')),card('Clues',null,note('Copper forms near magma, oil under domes, groundwater in sand and gravel.')));}

/* ---------------- side ---------------- */
function mnSide(G){const S=G.st,L=G.L,lock=S.busy||G.done,out=[];let n=1;
  const step=(t,sm)=>h('div',{class:'osl'},h('span',{class:'stepchip'},String(n++)),t,sm?h('small',null,sm):null);
  const reset=()=>{S.res=null;S.t=null;S.mark=null;S.msg=null;};
  const q=(t,opts,key,cls)=>h('div',{class:'sfq'},h('b',null,t),ngChoices(opts,S[key],v=>{S[key]=v;reset();ngRender();},{cls,locked:lock,label:t,mark:S.mark&&S.mark[key]?{[S[key]]:S.mark[key]}:null}));
  const go=(lab,ok)=>ngBtn([I('pickaxe'),S.busy?' Working…':' '+lab],mnRun,'good',{disabled:lock||!ok,style:'width:100%;font-size:17px'});
  if(L.kind==='budget'){const b=mnBudget(L,S.acts);out.push(step('Predict',L.res==='water'?'with no changes':'with your plan'));
    const mx=L.res==='water'?60:100,sl=h('input',{type:'range',min:0,max:mx,step:1,value:S.pred==null?Math.round(mx/2):S.pred,disabled:lock,'aria-label':'Predicted years',class:'mnrange'});
    sl.oninput=()=>{S.pred=+sl.value;reset();ngRender();setTimeout(()=>{const e=document.querySelector('#ngSide .mnrange');if(e)e.focus();},0);};
    out.push(h('div',{class:'mnslide'},h('b',null,L.res==='water'?'Years until the aquifer runs dry, if nothing changes:':'Years the mine will last with your plan:'),h('div',{class:'mnsl'},sl,h('output',null,S.pred==null?'—':S.pred+' yrs'))));
    out.push(step('Choose a plan'));out.push(h('div',{class:'mnacts'},...Object.keys(L.acts).map(k=>{const A=L.acts[k],on=S.acts.includes(k);
      return h('button',{type:'button',class:'mnact'+(on?' on':''),disabled:lock,'aria-pressed':on?'true':'false',onclick:()=>{S.acts=on?S.acts.filter(x=>x!==k):S.acts.filter(x=>!(A.grp&&L.acts[x].grp===A.grp)).concat(k);reset();ngRender();}},h('b',null,A.n,h('span',null,(A.inc?'+'+A.inc+' refill':(A.fx>0?'+':'')+A.fx))),h('small',null,A.d));})));
    out.push(go('Run 50 years',S.pred!=null&&S.acts.length));return out;}
  out.push(step('Predict'));out.push(q(L.q.t,ngMix(L.q.o),'top','col'));
  if(L.kind==='map'){out.push(step('Place 3 drills','on the map'));out.push(go('Drill!',S.top&&S.picks.length===L.pick));}
  else if(L.kind==='oil'){out.push(step('Choose 1 well','tap a rig'));out.push(go('Drill!',S.top&&S.well!=null));}
  else if(L.kind==='water'){out.push(step('Choose 1 well','tap a rig'));out.push(go('Pump!',S.top&&S.well));}
  else if(L.kind==='river'){out.push(step('Choose 3 spots','on the map'));out.push(go('Pan for gold',S.top&&S.picks.length===L.pick));}
  else if(L.kind==='column'){out.push(step('Choose the layer','on the core'));out.push(go('Mine it',S.top&&S.layer!=null));}
  else if(L.kind==='world'){out.push(step('Match all 4','on the map'));out.push(go('Check my map',S.top&&Object.keys(S.match).length===4));}
  else{out.push(step('Pick a marker, then a spot'));out.push(h('div',{class:'mnchips'},...['cu','oil','water'].map(r=>{const on=S.res2===r,placed=S.mk[r]!=null;return h('button',{type:'button',class:'mnchip'+(on?' on':''),disabled:lock,style:`--c:${MN_RES[r][1]}`,'aria-pressed':on?'true':'false',onclick:()=>{S.res2=r;ngRender();}},h('i',null),MN_RES[r][0]+(placed?' ✓':''));})));
    out.push(go('Survey!',S.top&&Object.keys(S.mk).length===3));}
  return out;}

/* ---------------- run and check ---------------- */
const mnWait=ms=>new Promise(r=>setTimeout(r,ms));
async function mnRun(){const S=G.st,L=G.L;if(S.busy||G.done)return;S.res=L.kind==='budget'?mnBudget(L,S.acts):{};if(ngT()){S.t=1;return mnCheck();}
  const key=G.key,lv=G.i,alive=()=>G&&G.key===key&&G.i===lv&&G.st===S;S.busy=true;S.t=0;ngRender();
  for(let f=1;f<=18;f++){if(!Art.reduced())await mnWait(60);if(!alive())return;S.t=f/18;mnStatic(G);}S.busy=false;mnCheck();}
function mnCheck(){const S=G.st,L=G.L,lines=[],say=(ok,t)=>lines.push(h('div',null,ok?'✓ ':'✗ ',...ngRich(t)));let design,pred=true,frac;S.mark={};S.t=1;
  if(L.q){pred=S.top===L.ans;S.mark.top=pred?'ok':'no';}
  if(L.kind==='map'){const hits=S.picks.filter(i=>L.spots[i].g>=.5).length;design=hits>=L.need;
    say(pred,pred?'Copper ore formed **near the cooled magma**, where hot water filled cracks with metal.':S.top==='river'?'Rivers move sand and mud, but copper ore forms where **hot water from magma** fills cracks.':'Copper is not spread evenly. It is concentrated **near old magma**, which is why mines are in only some places.');
    say(design,design?`${hits} of your 3 drills hit ore.`:`${hits?'Only '+hits+' of 3 drills':'None of your drills'} hit ore. ${S.picks.some(i=>L.spots[i].g<.1)?'Sandstone, limestone and delta mud formed in other ways, so they hold almost no copper. ':''}Drill by the cooled magma and its cracks.`);frac=(pred+design)/2;}
  else if(L.kind==='oil'){design=S.well===L.ans2;
    say(pred,pred?'Oil floats up and collects **at the top of the dome**, trapped under the shale.':S.top==='bottom'?'Oil is lighter than water, so it **rises**. It ends up at the top of the sandstone, not the bottom.':'Oil moves through rock until a seal stops it. It collects **at the top of the dome**.');
    say(design,design?'Well 3 hit the top of the dome: **oil!**':`Well ${S.well+1} reached the sandstone ${S.well===0||S.well===4?'far down':'on'} the side of the dome, below the oil. It hit **salty water**, which is heavier, so it sits under the oil.`);frac=(pred+design)/2;}
  else if(L.kind==='water'){design=S.well===L.ans2;
    say(pred,pred?'Groundwater fills the **tiny spaces between grains** of sand and gravel.':S.top==='lake'?'Big underground lakes are rare. Most groundwater sits in the **tiny spaces between grains** of sand and gravel.':'Solid granite has almost no spaces, so it holds very little water.');
    say(design,design?'Well B reaches the sand and gravel **below the water table**. It fills with water.':S.well==='A'?'Well A stops **above the water table**. The spaces there hold air, not water.':S.well==='C'?'Well C is in **granite**, which has almost no spaces. Only a trickle comes up.':'Well D stops in **clay**. Clay’s spaces are too tiny for water to flow out.');frac=(pred+design)/2;}
  else if(L.kind==='river'){const good=S.picks.filter(k=>L.spots[k].ok).length;design=good===L.pick;
    say(pred,pred?'Heavy gold settles **where the water slows down**.':S.top==='fast'?'Fast water **carries** heavy grains along. Gold drops where water slows.':'Gold is far heavier than water. It sinks, it never floats.');
    say(design,design?'All 3 spots had gold: inside the bend, behind the boulder and in the pool below the rapids.':`${S.picks.filter(k=>!L.spots[k].ok).map(k=>`Spot ${k} is ${L.spots[k].why}`).join('. ')}. Gold drops where the water slows.`);frac=(pred+design)/2;}
  else if(L.kind==='column'){design=S.layer===L.ans2;
    say(pred,pred?'Coal formed from **plants buried in ancient swamps**.':S.top==='shell'?'Shells make **limestone**, not coal. Coal is made from plants.':'Magma cools into granite. Coal is made from buried **plants**.');
    say(design,design?'The **swamp shale** with fern fossils holds a coal seam.':`The ${L.layers[S.layer][0].toLowerCase()} has ${L.layers[S.layer][1].toLowerCase()}. Coal forms where a swamp full of plants was buried: look for the **fern and tree fossils**.`);frac=(pred+design)/2;}
  else if(L.kind==='world'){const bad=Object.keys(L.regions).filter(k=>S.match[k]!==L.regions[k].ans);design=!bad.length;
    say(pred,pred?'Oil only formed where **old seas and the right rock** were buried and trapped.':S.top==='used'?'Most countries never had oil at all. The rocks under them formed in **different ways**.':'It isn’t random. Resources form where **certain processes** happened.');
    say(design,design?'All 4 matched. Each resource sits where its process happened.':bad.map(k=>`${L.regions[k].n} (${L.regions[k].hist.toLowerCase()}) has **${MN_RES[L.regions[k].ans][0].toLowerCase()}**.`).join(' '));frac=(pred+design)/2;}
  else if(L.kind==='budget'){const b=S.res,base=mnBudget(L,[]);design=b.ok;
    if(L.res==='water'){pred=Math.abs(S.pred-base.years)<=3;say(pred,pred?`Without changes it runs dry in about **${base.years} years** (900 ÷ 30).`:`You predicted ${S.pred} years. It loses 50 − 20 = 30 a year, so 900 ÷ 30 = **${base.years} years**.`);
      say(design,design?`Your plan pumps ${b.use} and rain refills ${b.inc}, so the aquifer **never runs dry**.`:`The town still pumps ${b.use} but rain refills only ${b.inc}. It runs dry in ${b.years} years. ${S.acts.includes('golf')?'The golf course adds water use. ':''}Pump less, or help more rain soak in, until pumping is no more than the refill.`);}
    else{pred=Math.abs(S.pred-b.years)<=3;say(design,design?`The mine lasts **${b.years} years**. That meets the 50-year goal.`:`The mine lasts only **${b.years} years**. ${S.acts.includes('phones')?'Selling more phones uses more copper. ':''}Recycle more, so less copper is mined.`);
      say(pred,pred?`Your prediction (${S.pred} years) was close.`:`You predicted ${S.pred} years. 600 ÷ ${b.use} = **${b.years}**.`);}
    frac=(pred+design)/2;}
  else{const okR=r=>S.mk[r]!=null&&L.spots[S.mk[r]][r],bad=['cu','oil','water'].filter(r=>!okR(r));design=!bad.length;
    say(pred,pred?'Groundwater can refill in years to centuries. Oil and copper take **millions of years**.':`${MN_RES[S.top][0]} takes **millions of years** to form. Groundwater refills fastest, in years to centuries.`);
    say(design,design?'All 3 markers are in the right places.':bad.map(r=>r==='cu'?'Copper forms **near the old volcano**, where magma and its cracks are.':r==='oil'?'Oil collects **under the dome-shaped ridge**.':'Groundwater sits in the **sand and gravel valley**.').join(' '));frac=(pred+design)/2;}
  if(ngT())return ngTDone(frac);G.tries++;
  if(design){G.detail={mistakes:G.miss,prediction:pred?'close':'off'};S.msg=['ok',lines];fx.pop({icon:'pickaxe',text:'Found it!',kind:'great'});ngRender();ngWin(ngStars(G.miss+(pred?0:1),0,1),[G.miss?`${G.miss} mistake${G.miss>1?'s':''} along the way. `:'No mistakes! ',pred?'':'Your prediction was off, so this costs a star.']);return;}
  G.miss++;S.msg=['no',lines];fx.pop({icon:'pickaxe',text:'Not yet. Read why.',kind:'oops'});ngRender();ngSay('Read the ✗ lines, change your plan, then try again.','alert','.mnright');}

/* ---------------- definition ---------------- */
ngDef({key:'prospect',name:'Prospector',ic:'pickaxe',std:'MS-ESS3-1',subj:'earth',cap3:true,wide:true,winDelay:900,
  short:'Read the rocks to find copper, oil, groundwater, gold and coal, then plan how to make limited resources last.',
  menuDesc:'Run a survey company. Use how each resource formed to predict where it is: copper by old magma, oil under rock domes, water in sand and gravel, gold where rivers slow. Then budget an aquifer and a copper mine so they last.',
  intro:'You’re a prospector. **Predict** where the Earth put each resource, then **drill** to find out. Resources sit where past processes made them.',
  how:['**Predict**, then place drills, wells or markers.','**Drill** to see what is really there. A miss is a mistake.','No mistakes earns 3 stars.'],
  levels:MN_LEVELS,packs:MN_PACKS,
  cheer:['Found it!','Great survey!','Master prospector!'],
  thumb:()=>ngWrap('mn','#5a4a32',`<rect width="320" height="180" fill="#8a6a4a"/><rect width="320" height="50" fill="#9fd0f0"/><path d="M0 50h320v10H0z" fill="#6aa84a"/><path d="M0 110q160-70 320 0v30H0z" fill="#e8c870"/><path d="M60 92q100-50 200 0" stroke="#1a1a1a" stroke-width="16" fill="none" opacity=".85"/><path d="M0 140q160-70 320 0v40H0z" fill="#2e2e34"/>
    <g transform="translate(160 50)"><path d="M-14 0L0 -38 14 0" fill="none" stroke="#1b2a4a" stroke-width="4"/><path d="M-9 -13h18" stroke="#1b2a4a" stroke-width="3"/><path d="M0 0v40" stroke="#1b2a4a" stroke-width="4"/></g><circle cx="70" cy="160" r="8" fill="#d8742a"/><circle cx="250" cy="165" r="7" fill="#e0b020"/>`),
  mini:L=>h('span',{class:'wjmini'},I(L.res==='water'||L.kind==='water'?'drop':'pickaxe')),
  start(G){G.st={res:null,t:null,mark:null,msg:null,busy:false,svg:null,top:null,picks:[],well:null,layer:null,sel:null,match:{},acts:[],pred:null,mk:{},res2:'cu'};},
  hud(G){return {label:'Mistakes',val:G.miss,target:'3 ★ = no mistakes, prediction right'};},
  render(G,main,side){const S=G.st;
    if(!S.svg||!S.svg.isConnected)ngRC(main,h('div',{class:'mnmain'},h('div',{class:'mnleft'},mnBuild(G)),h('div',{class:'mnright'},mnRight(G),S.msg?h('div',{class:'ppmsg mnmsg '+S.msg[0]},...S.msg[1]):null)));
    else{mnStatic(G);const R=main.querySelector('.mnright');if(R)ngRC(R,mnRight(G),S.msg?h('div',{class:'ppmsg mnmsg '+S.msg[0]},...S.msg[1]):null);}
    ngRC(side,...mnSide(G));if(S.msg||S.busy||G.done)return;const L=G.L,say=(t,at)=>ngSay(t,null,at);
    if(L.kind==='budget'){if(S.pred==null)return say('**Step 1:** Predict how many years, using the numbers on the board.','#ngSide .mnslide');if(!S.acts.length)return say('**Step 2:** Choose your plan.','#ngSide .mnacts');return say('**Step 3:** Run 50 years.','#ngSide .btn.good');}
    if(S.top==null)return say('**Step 1:** Make your prediction.','#ngSide .sfq');
    const need=L.kind==='map'?S.picks.length<L.pick:L.kind==='river'?S.picks.length<L.pick:L.kind==='oil'?S.well==null:L.kind==='water'?!S.well:L.kind==='column'?S.layer==null:L.kind==='world'?Object.keys(S.match).length<4:Object.keys(S.mk).length<3;
    if(need)return say('**Step 2:** '+(L.kind==='world'?'Tap a resource, then its region.':L.kind==='survey'?'Pick a marker, then tap a spot on the map.':'Make your choice on the board.'),'.mnleft');
    say('**Step 3:** Press the green button.','#ngSide .btn.good');},
  hints(G){const L=G.L;
    if(L.kind==='map')return [L.clue,'Spots 1, 2 and 3 are on the volcanoes, the magma edge and its cracks.','Drill at spots **1, 2 and 3**.'];
    if(L.kind==='oil')return [L.clue,'Find the highest point of the yellow sandstone.','Choose **well 3**, right over the top of the dome.'];
    if(L.kind==='water')return [L.clue,'Which well ends in the blue part of the sand and gravel?','Choose **well B**, in the valley.'];
    if(L.kind==='river')return [L.clue,'Look for an inside bend, a boulder and a pool.','Pan at **A, D and E**.'];
    if(L.kind==='column')return [L.clue,'Fern fossils mean there were plants here.','Mine the **swamp shale**.'];
    if(L.kind==='world')return [L.clue,'Read each region’s past.','A coal, B oil, C copper, D groundwater.'];
    if(L.kind==='budget'){const s=mnSolve(L);return [L.clue,L.res==='water'?'900 ÷ (50 − 20) = 30 years with no changes. Then cut pumping by 30.':'Recycling 60% cuts mining from 30 to 12 a year.',`One plan that works: **${s.s.map(k=>L.acts[k].n.toLowerCase()).join('**, **')}**${L.res==='water'?'.':` (about ${s.r.years} years).`}`];}
    return [L.clue,'Each marker goes in one of the areas with a label.','Copper at spot **1 or 2**, oil at spot **4**, water at spot **6 or 7**.'];},
  onHint(G){}
});

SC_BANK.push(
SQ('mn1','prospect','Why is copper ore found in only some places?',[
 [['magma','volcan*','hot water'],'You named how it forms. Great!',['What makes copper ore?','Hot water from cooled magma.','Say "...it forms near old magma..."']],
 [['crack*','vein*','only','some places','where'],'You explained the uneven spread. Excellent!',['Why does that make it uneven?','Magma was only under some places.','Say "...so it is only where magma was."']]],
 'Copper ore forms where hot water from cooled magma left metal in cracks, so it is only found where magma was.','Copper ore is found in only some places because...'),
SQ('mn2','prospect','Why does oil collect at the top of a rock dome?',[
 [['light*','float*','rise*'],'You used density. Great!',['Is oil heavier or lighter than water?','Lighter, so it rises.','Say "...oil is lighter than water so it rises..."']],
 [['shale','seal','trap*','block*'],'You named the trap. Excellent!',['What stops it from rising?','The shale above it.','Say "...until the shale traps it."']]],
 'Oil is lighter than water, so it rises through the sandstone until the shale above traps it at the top of the dome.','Oil collects at the top because...'),
SQ('mn3','prospect','Why are oil and copper called nonrenewable?',[
 [['million*','long','slow'],'You named the time. Great!',['How long do they take to form?','Millions of years.','Say "...they take millions of years to form..."']],
 [['use*','faster','run out','human*'],'You compared it to how fast we use them. Excellent!',['How fast do people use them?','Much faster than they form.','Say "...and we use them much faster."']]],
 'They take millions of years to form, and people use them much faster than they can be replaced.','They are nonrenewable because...')
);
