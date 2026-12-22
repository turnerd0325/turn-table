/* ================= EARTH 6: EARTH ENGINE (MS-ESS2-1, ESS2-2) =================
   "Run the rock cycle." A cutaway of Earth's crust: ocean floor, a volcano over a magma chamber,
   a beach, river layers and a mountain. A geologist's client orders a rock. Early orders name it;
   later ones only describe it (crystal size, layers, bands, glassy...), so students must work
   out WHICH rock it is from its texture. They route a sample through process cards (weather and
   erode, settle, compact, push deep, heat and squeeze, melt, cool slowly, erupt, quench, uplift)
   and tag each with the energy that drives it: the Sun (surface processes) or Earth's internal
   heat. Each card costs geologic time. Later orders have a time limit (ESS2-2: processes act
   over very different time scales: an eruption takes days, uplift takes tens of millions of years).
   Shares the plan strip, deck and mission styles with Water's Journey (wj* classes).
   Pre/Post-Test (levels 2, 5, 8): one run, scored on the route and the energy tags. */

SUBJ_GAMES.earth.push('rocks');SUBJ_OF.rocks='earth';
Object.assign(ART.P,{rock:'<path d="M4 16l3-7 6-4 6 3 2 7-4 5H8z"/><path d="M7 9l5 3 7-4M12 12l-1 8"/>'});

const RK_R={
  granite:{n:'Granite',f:'ign'},basalt:{n:'Basalt',f:'ign'},obsidian:{n:'Obsidian',f:'ign'},
  sandstone:{n:'Sandstone',f:'sed'},shale:{n:'Shale',f:'sed'},
  quartzite:{n:'Quartzite',f:'met'},slate:{n:'Slate',f:'met'},schist:{n:'Schist',f:'met'},gneiss:{n:'Gneiss',f:'met'},
  sediment:{n:'Sediment',f:'loose'},sand:{n:'Sand',f:'loose'},mud:{n:'Mud',f:'loose'},magma:{n:'Magma',f:'melt'}
};
const RK_FAM={ign:['Igneous','#d9542b'],sed:['Sedimentary','#c79a3c'],met:['Metamorphic','#7a5cc8'],loose:['Loose pieces','#8a7a62'],melt:['Melted rock','#ff6a1a']};
const RK_META={sandstone:'quartzite',shale:'slate',slate:'schist',schist:'gneiss',granite:'gneiss',basalt:'schist'};
/* where the sample sits on the board */
const RK_AT={
  mtn:{x:640,y:112,d:'surface',n:'on the mountain'},volcano:{x:318,y:150,d:'surface',n:'on the volcano'},
  river:{x:540,y:200,d:'loose',n:'in the river'},beach:{x:424,y:214,d:'loose',n:'on the beach'},seafloor:{x:110,y:290,d:'loose',n:'on the deep sea floor'},
  layerL:{x:452,y:262,d:'shallow',n:'in the layers under the beach'},layerS:{x:120,y:330,d:'shallow',n:'under the sea floor'},
  deep:{x:560,y:362,d:'deep',n:'deep in the crust'},magma:{x:262,y:362,d:'magma',n:'in the magma chamber'}
};
const RK_DRV={sun:{n:'Sun (surface)',c:'#f0a020'},heat:{n:'Earth’s heat (inside)',c:'#e0432a'}};
const RK_DI={sun:WJ_DI.sun,
  heat:'<path d="M12 2.5c1 4 5 5.5 5 10.5a5 5 0 0 1-10 0c0-2.4 1.4-3.6 2.2-5 .5 1.6 1.3 2.3 2.3 2.6C11 8.6 11 5.6 12 2.5z" fill="#ff7a2a" stroke="#c2410c" stroke-width="1.4"/><path d="M12 13c1.2 1.4 2 2.4 2 3.6a2 2 0 0 1-4 0c0-1.2.8-2.2 2-3.6z" fill="#ffd24a"/>'};
const RK_C={
  erode:{n:'Weather & erode',d:'sun',t:2,s:'Breaks surface rock into bits and carries them away.',
    ic:'<path d="M4 18l4-8 5-3 5 4 2 7z" fill="#a8a29a" stroke="#6a6258" stroke-width="1.3"/><path d="M15 6c1.5-1.6 3-1.6 4.5 0M17 3c1-1 2-1 3 0" stroke="#4aa3ff" stroke-width="1.6" fill="none" stroke-linecap="round"/><circle cx="20" cy="19" r="1.2" fill="#8a7a62"/><circle cx="22" cy="17" r=".9" fill="#8a7a62"/>',
    why:'Weathering and erosion are powered by the Sun: it drives the wind, rain, rivers and freeze-thaw that break and move rock, with gravity pulling the pieces downhill.'},
  beach:{n:'Settle on a beach',d:'sun',t:.1,s:'Sand-sized pieces drop where water slows near shore.',
    ic:'<path d="M2 17c4-3 8-3 12 0s6 2 8 1v4H2z" fill="#f0d08a"/><circle cx="7" cy="19" r=".9" fill="#b58a3a"/><circle cx="12" cy="20" r=".9" fill="#b58a3a"/><path d="M14 5c-3 0-5 2-5 4h10c0-2-2-4-5-4z" fill="#e85a4a"/><path d="M14 9v8" stroke="#6a4a2a" stroke-width="1.4"/>',
    why:'Rivers carry the pieces because the Sun runs the water cycle; when the water slows, gravity lets them settle.'},
  sea:{n:'Settle in the deep sea',d:'sun',t:.1,s:'Tiny mud particles sink in calm, deep water.',
    ic:'<rect x="2" y="3" width="20" height="18" rx="2" fill="#1f5fa8"/><path d="M2 17h20v4H2z" fill="#7a6248"/><circle cx="8" cy="10" r=".9" fill="#c9b08a"/><circle cx="13" cy="13" r=".9" fill="#c9b08a"/><circle cx="16" cy="8" r=".9" fill="#c9b08a"/>',
    why:'The mud got to the sea in Sun-powered rivers, then slowly sank under gravity.'},
  compact:{n:'Compact & cement',d:'sun',t:10,s:'Piled-up layers press the bits together into rock.',
    ic:'<rect x="3" y="12" width="18" height="3" fill="#e2c27a"/><rect x="3" y="15" width="18" height="3" fill="#c79a3c"/><rect x="3" y="18" width="18" height="3" fill="#a87a2a"/><path d="M12 2v7M8.5 6 12 9.5 15.5 6" fill="none" stroke="#5a6785" stroke-width="2" stroke-linecap="round"/>',
    why:'New layers keep piling on top (delivered by Sun-powered erosion), and their weight squeezes and cements the layers below into rock.'},
  bury:{n:'Push deep',d:'heat',t:20,s:'Plate motion drags rock deep underground.',
    ic:'<path d="M2 8h20" stroke="#7cbf4e" stroke-width="3"/><path d="M4 9l10 10" stroke="#8a7a62" stroke-width="5" stroke-linecap="round"/><path d="M15 15l1 5-5-1" fill="none" stroke="#c2410c" stroke-width="2" stroke-linecap="round"/><path d="M14 9h8" stroke="#a8a29a" stroke-width="5"/>',
    why:'Plates move because heat flows out of Earth’s hot interior. That is Earth’s internal heat at work, not the Sun.'},
  meta:{n:'Heat & squeeze',d:'heat',t:10,s:'Deep heat and pressure change a rock without melting it.',
    ic:'<rect x="6" y="8" width="12" height="8" rx="2" fill="#9a8ad8" stroke="#5a3ea8" stroke-width="1.4"/><path d="M8 11c2-1 3 1 4 0s3-1 4 0M8 13.6c2-1 3 1 4 0s3-1 4 0" stroke="#fff" stroke-width="1.2" fill="none"/><path d="M2 12h3M19 12h3M12 2v4M12 18v4" stroke="#e0432a" stroke-width="2" stroke-linecap="round"/>',
    why:'Metamorphism needs the heat and pressure deep inside Earth. That energy comes from Earth’s interior.'},
  melt:{n:'Melt',d:'heat',t:5,s:'Deep rock gets hot enough to melt into magma.',
    ic:'<path d="M5 10c0-3 3-5 7-5s7 2 7 5v3c0 3-2 2-3 5s-2 3-3 0-1-2-3-1-3 1-3-2-2-2-2-5z" fill="#ff7a2a" stroke="#c2410c" stroke-width="1.4"/><circle cx="10" cy="10" r="1.4" fill="#ffd24a"/>',
    why:'Melting uses heat from Earth’s interior. Rock only gets this hot deep underground.'},
  cool:{n:'Cool slowly underground',d:'heat',t:1,s:'Magma cools for thousands of years inside the crust.',
    ic:'<rect x="4" y="6" width="16" height="12" rx="3" fill="#e9c3b4" stroke="#8a5a4a" stroke-width="1.3"/><rect x="6" y="8" width="4" height="4" fill="#f4f0ea"/><rect x="12" y="9" width="5" height="3" fill="#2a2a2a"/><rect x="9" y="13" width="5" height="3" fill="#d98a7a"/>',
    why:'The magma’s heat came from Earth’s interior. As that heat slowly leaks away, big crystals have time to grow.'},
  erupt:{n:'Erupt as lava',d:'heat',t:0,s:'Magma bursts out and cools fast in the air.',
    ic:'<path d="M3 21l6-12h6l6 12z" fill="#6a5a4a"/><path d="M9 9l1.5-2h3L15 9z" fill="#ff7a2a"/><path d="M12 6c-1-2 0-3 1-4M10 5c-1-1-1-2 0-3M14 5c1-1 1-2 0-3" stroke="#ff7a2a" stroke-width="1.6" fill="none" stroke-linecap="round"/><path d="M11 9l-2 6" stroke="#ff7a2a" stroke-width="2"/>',
    why:'Eruptions are driven by Earth’s internal heat pushing hot magma up.'},
  quench:{n:'Quench in water',d:'heat',t:0,s:'Lava hits cold water and freezes in seconds.',
    ic:'<path d="M3 15c3-2 6-2 9 0s6 2 9 0v6H3z" fill="#4aa3ff"/><path d="M8 4l4 7 4-7z" fill="#ff7a2a"/><path d="M8 13c1-1 2-1 3 0M13 12c1-1 2-1 3 0" stroke="#fff" stroke-width="1.4" fill="none" stroke-linecap="round"/>',
    why:'The lava’s heat came from Earth’s interior. It just loses it extremely fast, so no crystals can grow.'},
  uplift:{n:'Uplift',d:'heat',t:30,s:'Colliding plates raise deep rock into mountains.',
    ic:'<path d="M2 20l7-12 4 5 3-4 6 11z" fill="#8a9a7a" stroke="#4f5d45" stroke-width="1.3"/><path d="M12 22V14M9 17l3-3 3 3" fill="none" stroke="#c2410c" stroke-width="2" stroke-linecap="round"/>',
    why:'Mountain building is driven by plate motion, which is powered by Earth’s internal heat.'}
};
const RK_ALL=['erode','beach','sea','compact','bury','meta','melt','cool','erupt','quench','uplift'];
const rkSolid=r=>RK_R[r].f!=='loose'&&RK_R[r].f!=='melt';

function rkStep(st,c){
  const r=st.r,A=RK_AT[st.at],d=A.d,R=RK_R[r];
  const buried='It’s buried underground. Wind, water and ice only wear away rock at the surface. **Uplift** it first.';
  switch(c){
    case 'erode':
      if(d==='surface')return {to:{r:'sediment',at:'river'}};
      if(R.f==='loose')return {err:'It’s already loose sediment. It needs to settle and become rock first.'};
      if(r==='magma')return {err:'Magma is melted rock deep underground. Erosion only works on solid rock at the surface.'};
      return {err:buried};
    case 'beach': case 'sea':
      if(r==='sediment')return {to:c==='beach'?{r:'sand',at:'beach'}:{r:'mud',at:'seafloor'}};
      if(r==='sand'||r==='mud')return {err:'It has already settled. Now the layer needs to be pressed into rock.'};
      return {err:'Only loose sediment carried by water can settle. Your sample is '+R.n.toLowerCase()+' '+A.n+'.'};
    case 'compact':
      if(r==='sand')return {to:{r:'sandstone',at:'layerL'}};if(r==='mud')return {to:{r:'shale',at:'layerS'}};
      if(r==='sediment')return {err:'The sediment is still moving in the river. It has to **settle** into a layer before it can be compacted.'};
      return {err:'Only settled sand or mud gets pressed and cemented into new rock. Your sample is already '+(r==='magma'?'melted':'solid rock')+'.'};
    case 'bury':
      if(R.f==='loose')return {err:'Loose sediment must be **compacted** into rock before plates can drag it deep.'};
      if(r==='magma')return {err:'It’s already melted, deeper than deep! Magma rises or cools; it isn’t pushed down.'};
      if(d==='deep')return {err:'Your rock is already deep in the crust.'};
      return {to:{r,at:'deep'}};
    case 'meta':
      if(R.f==='loose'||r==='magma')return {err:'Only solid rock can be changed by heat and pressure. Your sample is '+R.n.toLowerCase()+'.'};
      if(d!=='deep')return {err:'Metamorphism needs the heat and pressure found **deep** underground. Your rock is '+A.n+'. Push it deep first.'};
      if(r==='gneiss')return {err:'Gneiss is as changed as rock gets. Any more heat and it **melts**.'};
      if(!RK_META[r])return {err:`${R.n} won’t turn into a new rock type in this model. More heat would melt it.`};
      return {to:{r:RK_META[r],at:'deep'}};
    case 'melt':
      if(r==='magma')return {err:'It’s already magma.'};
      if(R.f==='loose')return {err:'Loose sediment near the surface is far too cool to melt.'};
      if(d!=='deep')return {err:`Rock ${A.n} is far too cool to melt. It has to be pushed **deep**, where Earth’s heat is.`};
      return {to:{r:'magma',at:'magma'}};
    case 'cool': case 'erupt': case 'quench':
      if(r!=='magma')return {err:'Only magma (melted rock) can cool into igneous rock. Your sample is '+R.n.toLowerCase()+'.'};
      return {to:c==='cool'?{r:'granite',at:'deep'}:c==='erupt'?{r:'basalt',at:'volcano'}:{r:'obsidian',at:'volcano'}};
    case 'uplift':
      if(d==='surface')return {err:'Your rock is already at the surface.'};
      if(R.f==='loose')return {err:'Loose sediment isn’t rock yet. Compact it first.'};
      if(r==='magma')return {err:'Magma doesn’t get uplifted. It erupts, or cools into rock first.'};
      return {to:{r,at:'mtn'}};
  }
  return {err:'That can’t happen here.'};
}
const rkKey=s=>s.r+'@'+s.at;
const rkDone=(L,s)=>s.r===L.goal&&(!L.surface||RK_AT[s.at].d==='surface');
function rkSim(L,route){
  let st={r:L.start,at:L.at};const steps=[];let my=0;
  for(let k=0;k<route.length;k++){const x=rkStep(st,route[k].c);if(x.err)return {steps,fail:k,err:x.err,st,my};steps.push([st,x.to]);st=x.to;my+=RK_C[route[k].c].t;}
  return {steps,fail:-1,st,my};
}
function rkSolve(L){
  const must=L.must||[];let q=[[{r:L.start,at:L.at},[],0,'']];const best={};
  for(let d=0;d<=10;d++){const nq=[];
    for(const [st,path,my,fm] of q){
      if(rkDone(L,st)&&(!L.limit||my<=L.limit)&&must.every(f=>fm.includes(f)))return path;
      const key=rkKey(st)+'|'+fm;if(best[key]!=null&&best[key]<=my)continue;best[key]=my;
      L.deck.forEach(c=>{const x=rkStep(st,c);if(!x.to)return;const f=RK_R[x.to.r].f,nf=must.includes(f)&&!fm.includes(f)?[...fm.split(',').filter(Boolean),f].sort().join(','):fm;
        if(L.limit&&my+RK_C[c].t>L.limit)return;nq.push([x.to,[...path,c],my+RK_C[c].t,nf]);});}
    q=nq;}
  return null;
}
const rkFams=(L,route)=>{const sim=rkSim(L,route);return new Set(sim.steps.map(s=>RK_R[s[1].r].f));};

const RK_PACKS={0:'Make a Rock',3:'Mystery Orders',6:'Deep Time'};
const RK_LEVELS=[
  {name:'Mountain to lava',start:'granite',at:'mtn',goal:'basalt',named:true,deck:['erode','bury','melt','cool','erupt','uplift'],
   story:'A volcano museum wants a fresh basalt sample, made from granite off this mountain.',
   intro:'Build the trip from cards, then tag each card with its energy source: the **Sun** (surface processes) or **Earth’s heat** (inside). Press Run.',
   clue:'Basalt is a lava rock. To get lava you need magma. Where can rock get hot enough to melt?',fact:'Basalt is the most common rock on Earth’s surface. The whole ocean floor is made of it.'},
  {name:'Beach to stone',start:'granite',at:'mtn',goal:'sandstone',named:true,deck:['erode','beach','sea','compact','bury','melt'],
   story:'Turn the granite mountain into sandstone, the rock used in many old buildings.',
   clue:'Sandstone is made of sand grains. Where do sand grains pile up?',fact:'Most sand is tiny grains of quartz worn out of granite. The Adirondacks are slowly being worn into sand this way.'},
  {name:'Mud to slate',start:'basalt',at:'volcano',goal:'slate',named:true,deck:['erode','beach','sea','compact','bury','meta','melt','uplift'],
   story:'A roofer needs slate. Start with basalt from the volcano.',
   clue:'Slate is shale that was changed by heat and pressure. Shale is made of tiny mud particles.',fact:'Slate splits into thin flat sheets, which is why it’s used for roofs. Upstate New York’s Slate Valley has quarried it since the 1800s.'},
  {name:'The crystal order',start:'shale',at:'layerS',goal:'granite',deck:['erode','compact','bury','meta','melt','cool','erupt','uplift'],
   order:['Large crystals you can see without a magnifier','Speckled pink, white and black','Crystals interlock with no gaps or layers'],
   story:'A countertop company sent an order. They didn’t say the rock’s name.',
   clue:'Big crystals mean the magma cooled very slowly, so the crystals had a long time to grow.',fact:'Granite cools so slowly underground that it can take thousands to millions of years to harden.'},
  {name:'The glass order',start:'sandstone',at:'layerL',goal:'obsidian',deck:['erode','bury','meta','melt','cool','erupt','quench','uplift'],
   order:['Black and shiny, like glass','No crystals at all','Breaks with razor-sharp curved edges'],
   story:'A toolmaker wants a rock for super-sharp blades. Make it from this buried sandstone.',
   clue:'No crystals at all means the lava cooled so fast that crystals had no time to form.',fact:'Obsidian edges can be sharper than steel scalpels. Ancient people used it for arrowheads and knives.'},
  {name:'The striped order',start:'granite',at:'mtn',goal:'gneiss',surface:true,deck:['erode','beach','compact','bury','meta','melt','cool','uplift'],
   order:['Light and dark minerals in wavy stripes (bands)','Formed under great heat and pressure, but never melted','Must be found at the surface on a mountain'],
   story:'A geologist wants a banded rock that she can collect on a mountain hike.',
   clue:'Bands form when a rock is squeezed and heated deep underground. Then something has to bring it back up.',fact:'Some of the oldest rocks in the Adirondacks are gneiss more than a billion years old, raised up from deep in the crust.'},
  {name:'Granite in a hurry',start:'basalt',at:'volcano',goal:'granite',surface:true,limit:60,deck:['erode','sea','compact','bury','meta','melt','cool','erupt','uplift'],
   order:['Large interlocking crystals, speckled pink, white and black','Must be on the mountain within 60 million years'],
   story:'Make granite from basalt and get it up a mountain, fast (for geology).',
   clue:'Look at the time on each card. Uplift is slow, so skip any detours on the way.',fact:'Uplift is slow: mountains rise only a few millimeters a year. Over 30 million years that adds up to kilometers.'},
  {name:'Shiny schist',start:'sediment',at:'river',goal:'schist',limit:60,deck:['beach','sea','compact','bury','meta','melt','cool','uplift'],
   order:['Shiny flakes of mica that sparkle','Thin wavy layers','Made from mud, then changed twice by heat and pressure','Ready within 60 million years'],
   story:'A jeweler wants a sparkly rock. Start from sediment in the river.',
   clue:'Mud becomes shale. Heat and squeeze shale once and it becomes slate; again, and it becomes schist.',fact:'As slate is heated more, its tiny mica crystals grow bigger and shinier. That sparkle is how geologists spot schist.'},
  {name:'The full cycle',start:'granite',at:'mtn',goal:'granite',surface:true,limit:100,must:['sed','met'],deck:RK_ALL,max:10,
   order:['Start and end as granite on the mountain','Become a sedimentary rock AND a metamorphic rock along the way','Under 100 million years'],
   story:'The ultimate tour: one sample goes through the whole rock cycle and comes home.',
   clue:'Granite to sediment to sedimentary rock, then deep for heat and pressure, then melt, cool slowly and come back up.',fact:'Earth’s rocks have been recycled again and again. The atoms in your granite countertop may have been sand, mud and magma before.'}
];
RK_LEVELS.forEach(L=>{const s=rkSolve(L);L.sol=s;L.par=s?s.length:6;L.parMy=s?s.reduce((a,c)=>a+RK_C[c].t,0):0;if(!L.max)L.max=Math.min(10,L.par+4);});
const rkMy=v=>v===0?'days':v<1?'< 1 My':Math.round(v*10)/10+' My';

/* ---- art ---- */
function rkRock(r,s){
  s=s||1;const sc=`transform="scale(${s})"`;
  const body='M-15 7 L-12 -6 L-3 -12 L9 -10 L15 -2 L13 9 L2 13 L-10 12Z';
  const clip=`<clipPath id="rkc${r}"><path d="${body}"/></clipPath>`;
  const spk=(cols,n,sz,seed)=>{let t='',x=seed||7;for(let i=0;i<n;i++){x=(x*73+19)%997;const px=(x%30)-15,py=((x>>3)%26)-13;t+=`<rect x="${px}" y="${py}" width="${sz}" height="${sz*.8}" fill="${cols[i%cols.length]}" transform="rotate(${x%90} ${px} ${py})"/>`;}return t;};
  const band=(cols,w)=>cols.map((c,i)=>`<path d="M-18 ${-12+i*w} q9 -3 18 0 t18 0 v${w} q-9 3 -18 0 t-18 0z" fill="${c}"/>`).join('');
  const layer=(cols,w)=>cols.map((c,i)=>`<rect x="-18" y="${-13+i*w}" width="36" height="${w}" fill="${c}"/>`).join('');
  const shade=`<path d="${body}" fill="none" stroke="#2a2420" stroke-width="1.6"/><path d="M-12 -6 L-3 -12 L9 -10" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="1.6"/><path d="M13 9 L2 13 L-10 12" fill="none" stroke="#000" stroke-opacity=".25" stroke-width="2"/>`;
  const fill={
    granite:`<path d="${body}" fill="#e7c7b8"/>${spk(['#2a2a2a','#f7f3ee','#d98a7a','#2a2a2a'],34,4.2)}`,
    basalt:`<path d="${body}" fill="#4a4a52"/>${spk(['#5e5e68','#3a3a40'],40,1.4,3)}`,
    obsidian:`<path d="${body}" fill="#111116"/><path d="M-9 -4 q6-6 14-5" stroke="#8a9ab8" stroke-width="2" fill="none" opacity=".7"/><path d="M-6 6 q6 3 12 -1" stroke="#5a6785" stroke-width="1.2" fill="none" opacity=".6"/>`,
    sandstone:`<g clip-path="url(#rkc${r})">${layer(['#e8c98a','#d9b06a','#edd29a','#c99a52','#e2bf7a'],5.4)}${spk(['#b58a3a','#f4e2b8'],30,1.2,11)}</g>`,
    shale:`<g clip-path="url(#rkc${r})">${layer(['#7a7a74','#8a8a82','#6a6a64','#90908a','#74746e','#82827a','#6e6e68'],3.8)}</g>`,
    quartzite:`<path d="${body}" fill="#f1ece6"/>${spk(['#e2d6cc','#fff','#d8cfc6'],36,2.2,5)}`,
    slate:`<g clip-path="url(#rkc${r})">${layer(['#4a5266','#525a70','#444c60','#56607a','#485064','#505870','#464e62'],3.8)}</g>`,
    schist:`<g clip-path="url(#rkc${r})">${band(['#9aa0ac','#c8ccd6','#8a909c','#d6dae2','#9aa0ac','#c0c6d0'],4.6)}${spk(['#fff','#eef2ff'],14,1.6,9)}</g>`,
    gneiss:`<g clip-path="url(#rkc${r})">${band(['#2a2a2e','#ece6de','#3a3a3e','#f4eee6','#2e2e32','#e2dcd4'],4.6)}</g>`,
    sediment:`<circle cx="-7" cy="4" r="5" fill="#a8a29a" stroke="#6a6258"/><circle cx="4" cy="6" r="4" fill="#c9b08a" stroke="#8a7a62"/><circle cx="-1" cy="-3" r="4.4" fill="#8a8278" stroke="#5a5248"/><circle cx="9" cy="-2" r="3" fill="#d8c8a8" stroke="#8a7a62"/><circle cx="-11" cy="-4" r="2.4" fill="#b8b0a6"/>`,
    sand:`<path d="M-16 10 q16 -22 32 0z" fill="#f0d08a" stroke="#b58a3a" stroke-width="1.4"/>${spk(['#b58a3a','#fff4d8'],18,1.2,4).replace(/<rect/g,'<rect clip-path="none"')}`,
    mud:`<path d="M-16 8 q-2 -12 8 -14 q8 -6 16 0 q10 2 8 14z" fill="#7a5a3a" stroke="#4a3420" stroke-width="1.4"/><path d="M-8 -2 q4-2 8 0" stroke="#a07a52" stroke-width="1.6" fill="none"/>`,
    magma:`<path d="M-15 6 q-2 -14 9 -16 q9 -6 17 1 q8 6 4 16 q-6 6 -16 5 q-12 2 -14 -6z" fill="#ff6a1a" stroke="#b8300a" stroke-width="1.6"/><circle cx="-4" cy="-3" r="4" fill="#ffd24a"/><circle cx="6" cy="3" r="2.6" fill="#ffb21e"/>`
  }[r];
  const loose=RK_R[r].f==='loose'||r==='magma';
  return `<g ${sc}><defs>${clip}</defs>${loose?'':`<ellipse cx="0" cy="13" rx="15" ry="3.5" fill="#000" opacity=".2"/>`}${fill}${loose?'':shade}</g>`;
}
function rkBoardSvg(L){
  let t=`<defs><linearGradient id="rkSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7cbcef"/><stop offset="1" stop-color="#d7ecfb"/></linearGradient>
    <linearGradient id="rkHot" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a0704a"/><stop offset=".45" stop-color="#8a4a2a"/><stop offset="1" stop-color="#c2410c"/></linearGradient>
    <radialGradient id="rkMag"><stop offset="0" stop-color="#ffe27a"/><stop offset=".45" stop-color="#ff8a2a"/><stop offset="1" stop-color="#c2300a"/></radialGradient>
    <linearGradient id="rkSea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a86d8"/><stop offset="1" stop-color="#0c3a74"/></linearGradient></defs>
    <rect width="760" height="400" fill="url(#rkSky)"/><circle cx="470" cy="38" r="18" fill="#ffd84a" stroke="#ffb21e" stroke-width="3"/>
    <rect y="200" width="760" height="200" fill="url(#rkHot)"/>`;
  /* sea + deep floor */
  t+=`<path d="M0 200 H210 L196 220 L170 268 L150 300 H0Z" fill="url(#rkSea)"/><path d="M0 300 H150 L160 286 L0 286Z" fill="#7a5a3a" opacity=".0"/>
    <path d="M0 300 H152 L170 270 L196 222" fill="none" stroke="#6a4a2a" stroke-width="3"/>
    <rect x="0" y="300" width="160" height="46" fill="#5a5048"/>${[0,1,2,3].map(i=>`<path d="M0 ${308+i*10} H158" stroke="#6e645a" stroke-width="2"/>`).join('')}
    <path d="M10 214q12-5 24 0t24 0M80 236q12-5 24 0t24 0" fill="none" stroke="#9fd3ff" stroke-width="2" opacity=".6"/>`;
  /* sedimentary layers under the land */
  const lay=['#d9b06a','#c49a5a','#e2c27a','#b5894a'];
  lay.forEach((c,i)=>{t+=`<path d="M380 ${232+i*12} C470 ${228+i*12} 560 ${236+i*12} 760 ${230+i*12} V${244+i*12} C560 ${250+i*12} 470 ${242+i*12} 380 ${246+i*12}Z" fill="${c}"/>`;});
  /* magma chamber, conduit, volcano */
  t+=`<ellipse cx="262" cy="362" rx="70" ry="30" fill="url(#rkMag)" class="rkglow"/><path d="M256 334 L264 150 L272 334Z" fill="#ff7a2a"/>
    <path d="M200 200 L252 112 L278 112 L336 200Z" fill="#5a4a3e"/><path d="M252 112 L278 112 L272 124 L258 124Z" fill="#ff6a1a"/><path d="M264 124 L262 160 M270 124 L278 170" stroke="#ff7a2a" stroke-width="4" stroke-linecap="round"/>`;
  /* land, beach, river, mountain */
  t+=`<path d="M336 200 H360 C380 204 410 212 440 212 L470 206 H760 V230 C560 236 470 228 380 232 Z" fill="#7cbf4e"/>
    <path d="M360 200 C380 206 410 214 440 214 L452 214 L440 222 L380 222 Z" fill="#f0d08a"/>
    <path d="M520 198 L600 110 L640 70 L668 96 L700 80 L760 140 V206 H520Z" fill="#8a9a7a"/><path d="M630 82 L640 70 L668 96 L656 92 L646 98Z" fill="#f4fbff"/>
    <path d="M700 80 L760 140 V206 H690Z" fill="#000" opacity=".12"/>
    <path d="M600 130 C580 160 560 184 520 198 C490 204 470 208 452 214" fill="none" stroke="#4aa3ff" stroke-width="5" stroke-linecap="round"/>`;
  /* rendered cutaway (tools/art/cutaway.py, drawn to these same shapes); the shapes above show while it loads */
  t+=`<image href="art/rocks-cutaway.webp" width="760" height="400" preserveAspectRatio="none"/>
    <ellipse cx="262" cy="362" rx="72" ry="31" fill="url(#rkMag)" opacity=".28" class="rkglow"/>
    <path d="M262 108 q-10 -20 4 -34 q-6 -16 10 -22" fill="none" stroke="#b8bec8" stroke-width="12" stroke-linecap="round" opacity=".4" class="rksmoke"/>`;
  /* labels */
  const lab=(x,y,s,c)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="10" font-weight="900" fill="${c||'#fff'}" opacity=".95" stroke="${c&&c.startsWith('#5a')?'#fff6e0':'#1a1208'}" stroke-opacity=".55" stroke-width="2.4" paint-order="stroke" class="rklab">${s}</text>`;
  t+=lab(70,246,'OCEAN')+lab(70,362,'DEEP SEA FLOOR','#ffe0c8')+lab(262,396,'MAGMA CHAMBER','#fff3c4')+lab(600,392,'DEEP CRUST: HOT, HIGH PRESSURE','#ffe0c8')+lab(570,276,'SEDIMENT LAYERS','#5a3a10')+lab(408,196,'BEACH','#5a3a10');
  /* depth scale */
  t+=`<g class="rkdepth"><path d="M748 206 V392" stroke="#fff" stroke-width="2" opacity=".6"/><text x="742" y="218" text-anchor="end" font-size="9" font-weight="800" fill="#fff">surface</text><text x="742" y="392" text-anchor="end" font-size="9" font-weight="800" fill="#fff">~20 km</text></g>`;
  /* goal pin: only when the goal place is known (surface) */
  t+=`<g class="wjfx"></g><g class="wjdrop"></g>`;
  t+=`<g transform="translate(16 24)" class="rkclock"><rect width="150" height="30" rx="15" fill="#12283b" fill-opacity=".85"/><circle cx="16" cy="15" r="9" fill="none" stroke="#f4b13a" stroke-width="2"/><path d="M16 15 V9 M16 15 l4 3" stroke="#f4b13a" stroke-width="2" stroke-linecap="round" class="rkhand"/><text x="32" y="19.5" font-size="12" font-weight="900" fill="#fff" class="rkmy">0 million years</text></g>`;
  return ngSvg(760,400,t,'ngsvg wjsvg rksvg','Cutaway of Earth’s crust with a volcano, beach, sediment layers, mountain and magma chamber');
}
function rkBuild(G){
  const S=G.st,svg=rkBoardSvg(G.L);
  S.svg=svg;S.fx=svg.querySelector('.wjfx');S.dropG=svg.querySelector('.wjdrop');S.myT=svg.querySelector('.rkmy');S.hand=svg.querySelector('.rkhand');
  S.wrap=h('div',{class:'wjwrap'},svg,S.stripBox=h('div',{class:'wjstripbox'}));
  rkPut(S,{r:G.L.start,at:G.L.at});rkClock(S,0);
}
function rkPut(S,st,x,y){
  const A=RK_AT[st.at];S.dropG.setAttribute('transform',`translate(${x!=null?x:A.x} ${y!=null?y:A.y})`);
  if(S.shownR!==st.r){S.shownR=st.r;const F=RK_FAM[RK_R[st.r].f];
    S.dropG.innerHTML=`<g class="wjbob">${rkRock(st.r,1.5)}<g transform="translate(0 30)"><rect x="-38" y="-9" width="76" height="17" rx="8.5" fill="#fff" stroke="${F[1]}" stroke-width="2"/><text y="3.5" text-anchor="middle" font-size="10.5" font-weight="900" fill="#12283b">${RK_R[st.r].n}</text></g></g>`;}
}
function rkClock(S,my){S.myT.textContent=(my<1&&my>0?'< 1':Math.round(my*10)/10)+' million years';}
function rkFx(S,kind,x,y){
  const g=document.createElementNS(WJ_NS,'g');
  if(kind==='sun')g.innerHTML=`<path d="M470 52 L${x} ${y}" stroke="#ffd24a" stroke-width="7" stroke-linecap="round" opacity=".5"/><path d="M470 52 L${x} ${y}" stroke="#fff6b8" stroke-width="2.5" stroke-dasharray="8 10" class="wjbeam2"/>`;
  else if(kind==='heat')g.innerHTML=`<circle cx="${x}" cy="${y}" r="30" fill="#ff6a1a" opacity=".35" class="wjcool"/><g transform="translate(${x+30} ${y-22}) scale(1.1)">${RK_DI.heat.replace(/<path/g,'<path transform="translate(-12 -12)"')}</g>`;
  else g.innerHTML=`<circle cx="${x}" cy="${y}" r="28" fill="#ff4d4d" fill-opacity=".18" stroke="#e03a3a" stroke-width="3"/><path d="M${x+21} ${y-35}l18 18M${x+39} ${y-35}l-18 18" stroke="#e03a3a" stroke-width="4" stroke-linecap="round"/>`;
  S.fx.append(g);return g;
}
function rkReset(S,L){S.failAt=-1;S.msg=null;S.fx.replaceChildren();rkPut(S,{r:L.start,at:L.at});rkClock(S,0);}

async function rkRun(){
  const S=G.st,L=G.L;if(S.busy||G.done||!S.route.length)return;
  if(S.route.some(r=>!r.d)){S.msg=['no','Tag every card with its energy source (the Sun or Earth’s heat) before you run.'];ngRender();return;}
  const sim=rkSim(L,S.route),reached=sim.fail<0&&rkDone(L,sim.st),inTime=!L.limit||sim.my<=L.limit,fams=rkFams(L,S.route),mustOk=(L.must||[]).every(f=>fams.has(f));
  const badD=S.route.map((r,k)=>r.d!==RK_C[r.c].d?k:-1).filter(k=>k>=0);
  if(ngT()){const n=S.route.length,ok=sim.fail<0?n:sim.fail,route=reached&&inTime&&mustOk?1:Math.min(.5,ok/Math.max(L.par,n)*.5);return ngTDone(.6*route+.4*(n-badD.length)/n);}
  S.busy=true;S.msg=null;S.bad={};S.failAt=-1;S.fx.replaceChildren();ngRender();
  const key=G.key,lvl=G.i,alive=()=>G&&G.key===key&&G.i===lvl&&S===G.st,still=Art.reduced();
  rkPut(S,{r:L.start,at:L.at});let my=0;rkClock(S,0);
  for(let k=0;k<sim.steps.length;k++){
    if(!alive())return;S.at=k;wjStripMark(S);
    const [a,b]=sim.steps[k],A=RK_AT[a.at],B=RK_AT[b.at],C=RK_C[S.route[k].c],e=rkFx(S,C.d,A.x,A.y),m0=my;my+=C.t;
    if(!still){await Art.tween({dur:900,ease:'inOutCubic',step:v=>{rkPut(S,v<.5?a:b,A.x+(B.x-A.x)*v,A.y+(B.y-A.y)*v-Math.sin(v*Math.PI)*18);rkClock(S,m0+(my-m0)*v);if(S.hand)S.hand.setAttribute('transform',`rotate(${(m0+(my-m0)*v)*12} 16 15)`);}}).done;
      await new Promise(r=>setTimeout(r,160));}
    e.remove();rkPut(S,b);rkClock(S,my);
  }
  if(!alive())return;S.busy=false;S.at=-1;
  const bad=(m,pop)=>{G.tries++;G.miss++;S.msg=['no',m];fx.pop({icon:'rock',text:pop,kind:'oops'});ngRender();ngSay(m,'alert');};
  if(sim.fail>=0){const A=RK_AT[sim.st.at];rkFx(S,'bad',A.x,A.y);if(!still)Art.shake(S.svg);S.failAt=sim.fail;
    return bad(`Step ${sim.fail+1} (**${RK_C[S.route[sim.fail].c].n}**) can’t happen. ${sim.err}`,'Stuck! Read why.');}
  if(!reached){const R=RK_R[sim.st.r];
    const tx={granite:'large crystals, because magma cooled slowly underground',basalt:'tiny crystals, because lava cooled fast at the surface',obsidian:'no crystals at all (glass), because lava cooled in seconds',sandstone:'cemented sand grains in layers',shale:'thin layers of hardened mud',quartzite:'tightly fused sand grains, changed by heat',slate:'flat sheets, changed from shale by heat and pressure',schist:'shiny wavy layers of mica',gneiss:'light and dark bands from intense heat and pressure'}[sim.st.r];
    return bad(sim.st.r===L.goal?`You made ${R.n}, but it’s ${RK_AT[sim.st.at].n}. The order says it has to be at the surface.`:
      `You made **${R.n}** (${RK_FAM[R.f][0].toLowerCase()})${tx?': '+tx:''}. That doesn’t match the order. Read the clues again.`,'Wrong rock!');}
  if(!inTime)return bad(`Right rock, but it took ${Math.round(sim.my)} million years. The limit is ${L.limit}. Look at the time on each card and cut the detour.`,'Too slow!');
  if(!mustOk)return bad('Right rock, but the order says it has to become a **sedimentary** and a **metamorphic** rock along the way.','Missed a stop!');
  if(badD.length){badD.forEach(k=>{S.bad[k]=1;});const r=S.route[badD[0]],C=RK_C[r.c];
    return bad(`Great route! But ${badD.length===1?'one energy tag is':badD.length+' energy tags are'} wrong. **${C.n}** is powered by **${RK_DRV[C.d].n}**. ${C.why} Fix the red tags and run again.`,'Check the energy tags!');}
  G.tries++;const n=S.route.length,over=n>L.par;let st=ngStars(G.miss,0,1);if(over)st=Math.min(st,2);
  S.msg=['ok',`Order filled: **${RK_R[L.goal].n}** in ${rkMy(sim.my)}${over?`. A shorter route takes ${L.par} moves.`:'.'}`];
  G.detail={moves:n,par:L.par,mistakes:G.miss,my:Math.round(sim.my)};
  if(!still){const A=RK_AT[sim.st.at],r=S.svg.getBoundingClientRect();Art.burst(r.left+A.x/760*r.width,r.top+A.y/400*r.height,{n:28,colors:['#f4b13a','#fff','#d9542b','#7a5cc8']});}
  ngRender();ngWin(st,[`It’s **${RK_R[L.goal].n}**! ${n} moves (par ${L.par}), ${rkMy(sim.my)} of geologic time. `,G.miss?`${G.miss} mistake${G.miss>1?'s':''} along the way.`:'No mistakes!']);
}

function rkStrip(G){
  const S=G.st,L=G.L,lock=S.busy||G.done;
  const slots=S.route.map((r,k)=>{const C=RK_C[r.c];
    return h('div',{class:'wjslot'+(S.failAt===k?' fail':'')+(S.bad[k]?' badd':'')+(S.at===k?' now':'')},h('span',{class:'wjn'},k+1),
      h('button',{type:'button',class:'wjsc',disabled:lock,title:'Remove this card','aria-label':`Step ${k+1}: ${C.n}. Click to remove.`,onclick:()=>{S.route.splice(k,1);S.bad={};rkReset(S,L);ngRender();}},
        wjIco(C.ic,22),h('b',null,C.n),h('i',{class:'wjx'},'×')),
      h('div',{class:'wjdrv',role:'group','aria-label':`What powers step ${k+1}?`},...['sun','heat'].map(d=>
        h('button',{type:'button',class:'wjdb'+(r.d===d?' on':''),disabled:lock,title:RK_DRV[d].n,'aria-label':RK_DRV[d].n,'aria-pressed':r.d===d?'true':'false',style:`--dc:${RK_DRV[d].c}`,
          onclick:()=>{r.d=d;delete S.bad[k];S.msg=null;ngRender();}},wjIco(RK_DI[d],16)))));});
  const empty=[];for(let k=S.route.length;k<L.max;k++)empty.push(h('div',{class:'wjslot empty'},h('span',{class:'wjn'},k+1)));
  const my=S.route.reduce((a,r)=>a+RK_C[r.c].t,0);
  ngRC(S.stripBox,h('div',{class:'wjstripl'},h('b',null,'Your route'),h('small',null,`${S.route.length}/${L.max} moves · par ${L.par} · ${my?rkMy(my):'0 My'}${L.limit?' of '+L.limit+' My':''}`),
      h('span',{class:'wjkey'},wjIco(RK_DI.sun,14),'Sun (surface)',wjIco(RK_DI.heat,14),'Earth’s heat (inside)')),
    h('div',{class:'wjstrip'},...slots,...empty));
}
function rkSide(G){
  const S=G.st,L=G.L,lock=S.busy||G.done,full=S.route.length>=L.max,ready=S.route.length&&S.route.every(r=>r.d);
  const sw=r=>svgEl(`<svg viewBox="-20 -18 40 36" width="34" height="30" aria-hidden="true">${rkRock(r)}</svg>`);
  return [
    h('div',{class:'wjmis rkord'},
      h('div',{class:'wjmrow'},h('span',{class:'wjmk'},'START'),h('span',{class:'wjmi'},sw(L.start)),h('b',null,RK_R[L.start].n),h('small',null,RK_AT[L.at].n)),
      L.named?h('div',{class:'wjmrow'},h('span',{class:'wjmk g'},'MAKE'),h('span',{class:'wjmi'},sw(L.goal)),h('b',null,RK_R[L.goal].n),L.surface?h('small',null,'at the surface'):null):
        h('div',{class:'rkmyst'},h('div',{class:'wjmrow'},h('span',{class:'wjmk g'},'ORDER'),h('b',null,G.done?'It’s '+RK_R[L.goal].n+'!':'Mystery rock')),h('ul',null,...L.order.map(o=>h('li',null,o)))),
      L.limit&&L.named?h('div',{class:'wjmust'},'Time limit: ',h('b',null,L.limit+' million years')):null),
    h('div',{class:'osl'},h('span',{class:'stepchip'},'1'),'Add cards in order',h('small',null,'Time cost on each card')),
    h('div',{class:'wjdeck'+(L.deck.length>6?' compact':'')},...L.deck.map(c=>{const C=RK_C[c];
      return h('button',{type:'button',class:'wjcard',disabled:lock||full,title:C.s,onclick:()=>{S.route.push({c,d:null});rkReset(S,L);ngRender();}},
        wjIco(C.ic,26),h('span',null,h('b',null,C.n,h('em',{class:'rkt'},rkMy(C.t))),h('small',null,C.s)));})),
    h('div',{class:'osl'},h('span',{class:'stepchip'},'2'),'Tag each move’s energy',h('small',null,'Under each card in your route')),
    S.msg?h('div',{class:'ppmsg '+S.msg[0]},...ngRich(S.msg[1])):null,
    h('div',{class:'wjbtns'},ngBtn('Clear',()=>{S.route=[];S.bad={};rkReset(S,L);ngRender();},'ghost',{disabled:lock||!S.route.length}),
      ngBtn([I('play'),S.busy?' Running…':' Run the rock cycle'],rkRun,'good',{disabled:lock||!ready,style:'flex:1;font-size:16px'}))
  ];
}

ngDef({key:'rocks',name:'Earth Engine',ic:'rock',std:'MS-ESS2-1 · ESS2-2',subj:'earth',cap3:true,wide:true,winDelay:900,
  short:'Run the rock cycle: route a sample to fill rock orders, powered by the Sun or Earth’s heat.',
  menuDesc:'Fill rock orders by routing a sample through the rock cycle: erosion, layers, heat and pressure, melting and eruptions. Tag what powers each step and beat the clock of geologic time.',
  intro:'Clients order rocks. Some name the rock; others only describe it, so you must figure out which rock fits. Plan the route with process cards, tag each step’s energy (the **Sun** or **Earth’s heat**), then press Run and watch millions of years go by.',
  how:['**Read the order.** If it only lists clues, work out which rock it is (crystal size, layers, bands, glassy?).','**Tap cards** to build the route, then tag each move’s energy source: the **Sun** (surface) or **Earth’s heat** (inside).','Press **Run**. Impossible moves stop the sample and explain why. Watch the time limits. Match par for 3 stars.'],
  levels:RK_LEVELS,packs:RK_PACKS,
  cheer:['Rock star!','Geology genius!','Order filled!'],
  thumb:()=>ngWrap('rk','#7a3a1a',`<rect width="320" height="90" fill="#7cbcef"/><rect y="90" width="320" height="90" fill="#8a4a2a"/><ellipse cx="110" cy="160" rx="54" ry="20" fill="#ff8a2a"/><path d="M70 92 L102 40 L120 40 L150 92Z" fill="#5a4a3e"/><path d="M102 40 L120 40 L116 48 L106 48Z" fill="#ff6a1a"/>
    <path d="M190 92 L240 36 L262 52 L320 20 V92Z" fill="#8a9a7a"/><rect x="170" y="96" width="150" height="10" fill="#d9b06a"/><rect x="170" y="106" width="150" height="10" fill="#c49a5a"/>
    <g transform="translate(60 130) scale(1.8)">${rkRock('granite')}</g><g transform="translate(210 140) scale(1.8)">${rkRock('gneiss')}</g><g transform="translate(270 140) scale(1.6)">${rkRock('obsidian')}</g>`),
  mini:L=>h('span',{class:'wjmini'},svgEl(`<svg viewBox="-20 -18 40 36" width="20" height="18" aria-hidden="true">${rkRock(L.start)}</svg>`),h('span',null,'→'),L.named?svgEl(`<svg viewBox="-20 -18 40 36" width="20" height="18" aria-hidden="true">${rkRock(L.goal)}</svg>`):h('b',null,'?')),
  start(G){G.st={route:[],busy:false,msg:null,bad:{},failAt:-1,at:-1,shownR:null};rkBuild(G);},
  hud(G){return {label:'Mistakes',val:G.miss,target:`3 ★ = no mistakes and par (${G.L.par} moves)`};},
  render(G,main,side){
    const S=G.st;if(main.children[0]!==S.wrap||main.children.length!==1)ngRC(main,S.wrap);
    rkStrip(G);ngRC(side,...rkSide(G));
    if(!S.msg&&!S.busy&&!G.done){const S2=S;!S2.route.length?ngSay(G.L.named?'**Step 1:** Find your sample on the map. Then tap the card that changes it first.':'**Step 1:** Read the order clues. Which rock are they describing? Then tap your first card.',null,G.L.named?'.wjdeck':'.rkmyst'):S2.route.some(r=>!r.d)?ngSay('**Step 2:** Under each card in your route, tap what powers it: the **Sun** or **Earth’s heat**.',null,'.wjslot:not(.empty) .wjdrv'):ngSay('**Step 3:** Ready? Press **Run the rock cycle**.',null,'#ngSide .btn.good');}
  },
  hints(G){const L=G.L;
    return [L.clue,'Surface processes (weathering, erosion, settling, compacting) are powered by the **Sun** (with gravity). Pushing deep, heat and squeeze, melting, cooling magma, eruptions and uplift are powered by **Earth’s heat**.',
      `${L.named?'':'The order is **'+RK_R[L.goal].n+'**. '}One ${L.par}-move route: ${L.sol.map(c=>'**'+RK_C[c].n+'**').join(' → ')}.`];}
});

SC_BANK.push(
SQ('rk1','rocks','Why does granite have large crystals but basalt has tiny crystals?',[
 [['slow*','long','underground','inside'],'You said granite cools slowly underground. Good!',['Where does granite cool, and how fast?','Slowly, underground.','Say "Granite cools slowly underground..."']],
 [['fast*','quick*','surface','lava','air'],'You said basalt cools fast. Great!',['How fast does lava cool at the surface?','Quickly.','Say "...basalt cools quickly at the surface..."']],
 [['time','grow*'],'You explained crystal growth. Excellent!',['Why does cooling speed change crystal size?','Slow cooling gives crystals more time to grow.','Say "...so the crystals have more time to grow."']]],
 'Granite cools slowly underground, so its crystals have time to grow, but basalt lava cools quickly at the surface.','Granite has larger crystals because...'),
SQ('rk2','rocks','What two energy sources drive the rock cycle?',[
 [['sun*','solar'],'You named the Sun. Good!',['What powers weathering and erosion at the surface?','The Sun.','Say "...the Sun..."']],
 [['earth*','inside','interior','internal','core','mantle'],'You named Earth’s internal heat. Great!',['What powers melting and plate motion?','Heat from inside Earth.','Say "...heat from Earth’s interior."']]],
 'The rock cycle is driven by energy from the Sun and heat from Earth’s interior.','The rock cycle is driven by...'),
SQ('rk3','rocks','How does shale turn into slate?',[
 [['heat*','hot','temperature'],'You mentioned heat. Good!',['What deep-Earth condition changes the shale?','Heat.','Use the word "heat."']],
 [['pressure','squeez*','press*'],'You mentioned pressure. Great!',['What else happens to rock deep underground?','It is squeezed by pressure.','Use the word "pressure."']]],
 'Deep underground, heat and pressure change shale into the metamorphic rock slate without melting it.','Shale turns into slate when...')
);
