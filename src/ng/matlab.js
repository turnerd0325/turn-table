/* ================= CHEM: MATERIAL LAB (MS-PS1-3) =================
   "Every synthetic material starts in the ground, a plant or the ocean." A materials company lab:

   TRACE IT: put the steps from a natural resource to a product in order (oil to a plastic bottle,
     willow bark to aspirin), then match six products to the resources they are made from.
   MAKE IT: test whether a lab reaction made a new substance using characteristic properties, sort
     processes that make a new material from ones that only mix or reshape, and tune a corn-starch
     bioplastic recipe.
   CHOOSE IT: test four materials for a real job (a field-trip water bottle, a hiking jacket, a
     firefighter's suit) and choose the one that meets every need. Facts tie each one to how
     synthetic materials changed people's lives.

   Every level: PREDICT first. Pre/Post-Test (levels 2, 5, 8): one try, scored. No timers. */

SUBJ_GAMES.chem.push('matlab');SUBJ_OF.matlab='chem';

const ML_W=760,ML_H=420;

/* ---------------- levels ---------------- */
const ML_LEVELS=[
  /* Pack 1: Trace it */
  {name:'Plastic bottle',kind:'chain',prod:'bottle',
   steps:[['oil','Crude oil and natural gas are pumped from underground.'],['crack','Heat splits them into small molecules, like ethylene.'],['pellet','A reaction joins small molecules into long chains: plastic pellets.'],['mold','Pellets are melted and blown into bottle shapes.']],
   q:{t:'What natural resource is a plastic water bottle made from?',o:[['oil','Oil and natural gas'],['sand','Sand'],['tree','Trees']]},ans:'oil',
   story:'Trace a plastic bottle back to where it came from. Predict the natural resource, then put the 4 steps in order.',
   clue:'Start underground. The reaction that makes plastic joins small molecules into long chains.',
   fact:'About 4 out of every 100 barrels of oil are used to make plastics. Plastic was rare before the 1950s and is now everywhere.'},
  {name:'Pain reliever',kind:'chain',prod:'pill',
   steps:[['willow','People chewed willow bark to ease pain for thousands of years.'],['flask','Chemists found the pain-relieving chemical in the bark.'],['factory','Factories now make it in a reaction, using chemicals from oil.'],['pill','The aspirin is pressed into pills.']],
   q:{t:'The aspirin in a store today is…',o:[['syn','Synthetic: made in a reaction in a factory'],['bark','Ground-up willow bark'],['farm','Grown on a farm']]},ans:'syn',
   story:'Many medicines started in nature. Predict how aspirin is made today, then put the 4 steps in order.',
   clue:'It starts with a tree. Making it in a factory came last.',
   fact:'Making aspirin in factories, starting in 1899, made it cheap enough for almost everyone. It is still one of the most used medicines on Earth.'},
  {name:'Made from what?',kind:'pair',
   prods:{bag:['Plastic bag','oil'],nylon:['Nylon rope','oil'],glass:['Glass jar','sand'],steel:['Steel beam','ore'],fuel:['Corn fuel (ethanol)','corn'],rayon:['Rayon shirt','tree']},
   srcs:{oil:'Oil and gas',sand:'Sand',ore:'Iron ore',corn:'Corn',tree:'Trees'},
   q:{t:'Every synthetic material starts as…',o:[['nat','A natural resource'],['air','Something made from nothing'],['oil','Only oil']]},ans:'nat',
   story:'Six products from the factory floor. Predict, then match each product to the natural resource it is made from.',
   clue:'Glass needs very hot sand. Rayon is made from wood pulp. Ethanol fuel is made from plants.',
   fact:'Rayon, made from wood in the 1890s, was one of the first synthetic fabrics. It was called “artificial silk.”'},
  /* Pack 2: Make it */
  {name:'New substance?',kind:'props',pick:2,
   tests:{melt:['Melting point',['2 °C','−95 °C','220 °C'],1],sol:['Dissolves in water?',['yes','yes','no'],1],mass:['Total mass',['50 g + 50 g','','100 g'],0],size:['Size of the sample',['small','small','large'],0],temp:['Temperature',['22 °C','22 °C','22 °C'],0]},
   q:{t:'Two clear liquids touch and a white rope forms. Is the rope a new substance?',o:[['yes','Yes, it is a new substance'],['no','No, it is just the liquids mixed'],['cant','You can’t ever tell']]},ans:'yes',
   story:'Liquid A and Liquid B make a nylon rope where they touch. Predict, then choose the 2 tests that best show whether the rope is a new substance.',
   clue:'A new substance has new characteristic properties: ones that don’t depend on how much you have.',
   fact:'Nylon was first made in 1935. Nylon stockings sold out so fast in 1940 that crowds lined up for blocks.'},
  {name:'Make or mix?',kind:'sort',
   cards:{bio:['Corn starch, vinegar and water, heated','new'],wax:['Melting a candle into a new shape','mix'],tire:['Rubber heated with sulfur','new'],salt:['Salt stirred into water','mix'],nylon:['Chemicals from oil reacted into nylon','new'],chip:['Wood chopped into chips','mix']},
   q:{t:'What makes a material synthetic?',o:[['react','It is made by a chemical reaction'],['fact','It is made in a factory'],['shape','Its shape was changed']]},ans:'react',
   story:'Sort six processes. Which ones make a new synthetic material, and which only mix things or change their shape?',
   clue:'A synthetic material is a new substance with new properties. Mixing and reshaping keep the same substances.',
   fact:'Heating rubber with sulfur (“vulcanizing”, 1839) turned sticky natural rubber into tough tires, belts and boots.'},
  {name:'Bioplastic recipe',kind:'recipe',need:['starch','water','vinegar','heat'],ing:{starch:'Corn starch',water:'Water',vinegar:'Vinegar',heat:'Heat it',color:'Food coloring'},target:4,
   q:{t:'What will adding more glycerin do to the plastic?',o:[['bend','Make it bendier'],['hard','Make it harder'],['none','Nothing']]},ans:'bend',
   story:'Make a bendy bioplastic bag from corn starch. Predict what glycerin does, choose the ingredients, and set the glycerin.',
   clue:'Vinegar and heat change the starch. Glycerin slips between the long chains so they slide past each other.',
   fact:'Plastics made from plants, like PLA, can be composted in special facilities. They still need the right conditions to break down.'},
  /* Pack 3: Choose it for people */
  {name:'Field trip bottle',kind:'choose',crit:['Light','Doesn’t break','OK in a hot bus','Can be recycled many times'],
   opts:{glass:['Glass',[0,0,1,1],'Heavy and breaks when dropped.'],pet:['Plastic (PET)',[1,1,1,0],'Light, but each recycling makes weaker plastic.'],pla:['Plant plastic (PLA)',[1,1,0,0],'Softens at about 55 °C, like inside a hot bus.'],alu:['Aluminum',[1,1,1,1],'Light, strong and can be recycled again and again.']},ans2:'alu',
   q:{t:'Which bottle do you predict meets all 4 needs?',o:[['alu','Aluminum'],['pet','Plastic (PET)'],['glass','Glass'],['pla','Plant plastic (PLA)']]},ans:'alu',
   story:'30 kids need water bottles for a hot all-day field trip. Predict, run the tests, then choose the bottle.',
   clue:'Check every need. A bottle that fails even one won’t do.',
   fact:'Aluminum can be recycled forever without getting weaker. A recycled can can be back on a shelf in about 60 days.'},
  {name:'Hiking jacket',kind:'choose',crit:['Keeps rain out','Lets sweat out','Light'],
   opts:{cot:['Cotton',[0,1,1],'Soaks up rain and gets heavy.'],vinyl:['Vinyl raincoat',[1,0,1],'Waterproof, but sweat can’t escape.'],wool:['Wool',[0,1,0],'Warm, but heavy when wet.'],mem:['Membrane fabric',[1,1,1],'Tiny holes: too small for raindrops, big enough for water vapor.']},ans2:'mem',
   q:{t:'Which jacket do you predict keeps a hiker dry from rain AND sweat?',o:[['mem','Membrane fabric'],['vinyl','Vinyl raincoat'],['cot','Cotton'],['wool','Wool']]},ans:'mem',
   story:'A hiker climbs all day in the rain. Predict, test four jackets, then choose one.',
   clue:'Dry means no rain getting in AND no sweat trapped inside.',
   fact:'The first waterproof, breathable membrane fabric was invented in 1969 from a stretched plastic. It changed outdoor gear and firefighting.'},
  {name:'Firefighter suit',kind:'choose',crit:['Doesn’t melt','Doesn’t catch fire','Strong'],
   opts:{nylon:['Nylon',[0,0,1],'Melts and sticks to skin.'],cotton:['Cotton',[1,0,0],'Burns quickly.'],wool:['Wool',[1,1,0],'Chars slowly but tears easily.'],arm:['Aramid fiber',[1,1,1],'Doesn’t melt, chars at over 400 °C and is very strong.']},ans2:'arm',
   q:{t:'Which fabric do you predict will protect a firefighter best?',o:[['arm','Aramid fiber'],['nylon','Nylon'],['wool','Wool'],['cotton','Cotton']]},ans:'arm',
   story:'A firefighter’s suit must survive flames. Predict, test four fabrics, then choose one.',
   clue:'Some synthetic fabrics melt. Others were invented specially to stand up to heat.',
   fact:'Aramid fibers, invented in the 1960s, are used in firefighter suits and bulletproof vests. Chemist Stephanie Kwolek invented the strongest one, Kevlar.'}
];
const ML_PACKS={0:'Trace it · PS1-3',3:'Make it · PS1-3',6:'Choose it for people · PS1-3'};

/* ---------------- icons (about 64 x 64, centered) ---------------- */
function mlIcon(k){const S='stroke="#1b2a4a" stroke-width="2.4" stroke-linejoin="round"';
  const I={
    oil:`<path d="M-22 22L-8 -26h16L22 22" fill="none" ${S}/><path d="M-12 4h24M-16 14h32M-9 -10h18" ${S}/><path d="M-2 -30l12 -6" ${S}/><path d="M18 -4c6 8 10 14 10 18a10 10 0 0 1-20 0c0-4 4-10 10-18z" fill="#2a2a2a" ${S}/>`,
    crack:`<rect x="-10" y="-28" width="20" height="50" rx="6" fill="#a9b6c8" ${S}/><path d="M-10 -14h20M-10 0h20M-10 14h20" ${S}/><path d="M-24 24h48" ${S}/><path d="M-18 -6q-4-6 0-12M18 -6q4-6 0-12" stroke="#e5484d" stroke-width="3" fill="none"/>`,
    pellet:`${[[-14,12],[-2,14],[10,12],[-8,4],[4,4],[-2,-4],[16,4],[-18,2]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="7" ry="5" fill="#9fd8ff" ${S}/>`).join('')}<path d="M-24 20h48" ${S}/>`,
    mold:`<path d="M-8 -28h16v8q10 6 10 18v26q0 6-6 6h-24q-6 0-6-6V-2q0-12 10-18z" fill="#bfe8ff" ${S}/><rect x="-10" y="-34" width="20" height="8" rx="2" fill="#2f7ae0" ${S}/><path d="M-10 4h20M-10 12h20" stroke="#5a8ad8" stroke-width="2"/>`,
    bottle:`<path d="M-8 -28h16v8q10 6 10 18v26q0 6-6 6h-24q-6 0-6-6V-2q0-12 10-18z" fill="#bfe8ff" ${S}/><rect x="-10" y="-34" width="20" height="8" rx="2" fill="#2f7ae0" ${S}/>`,
    willow:`<rect x="-4" y="-2" width="8" height="28" fill="#6b4a2a" ${S}/><circle cy="-14" r="20" fill="#7ab84a" ${S}/>${[-14,-6,2,10].map(x=>`<path d="M${x} -10q2 14 -2 26" stroke="#4f8a2a" stroke-width="3" fill="none"/>`).join('')}`,
    flask:`<path d="M-6 -26h12v16l16 28q4 8-6 8h-32q-10 0-6-8l16-28z" fill="#e8f4ff" ${S}/><path d="M-16 8h32l6 10q2 6-6 6h-32q-8 0-6-6z" fill="#7ad0a0"/><path d="M14 -24l4 -4M20 -16l6 -2" stroke="#e0a21a" stroke-width="3"/>`,
    factory:`<path d="M-26 24V-4l14 -8v8l14 -8v8l14 -8V24z" fill="#c8ccd6" ${S}/><rect x="14" y="-28" width="8" height="24" fill="#8a8f9a" ${S}/><circle cx="20" cy="-32" r="5" fill="#d5d9e0"/><rect x="-18" y="8" width="8" height="8" fill="#ffe066"/><rect x="0" y="8" width="8" height="8" fill="#ffe066"/>`,
    pill:`<rect x="-24" y="-10" width="30" height="16" rx="8" fill="#fff" ${S} transform="rotate(-30)"/><path d="M-9 -10v16" ${S} transform="rotate(-30)"/><circle cx="12" cy="12" r="10" fill="#f6dc8a" ${S}/><path d="M4 12h16" ${S}/>`,
    bag:`<path d="M-20 -10h40l-4 34h-32z" fill="#e8f4ff" ${S}/><path d="M-12 -10q0-18 12-18t12 18" fill="none" ${S}/>`,
    nylon:`<rect x="-20" y="-24" width="40" height="48" rx="6" fill="#e8c88a" ${S}/><path d="M-20 -12h40M-20 0h40M-20 12h40" stroke="#b8902a" stroke-width="2"/><path d="M20 0q12 4 8 20" stroke="#e0a21a" stroke-width="4" fill="none"/>`,
    glass:`<rect x="-18" y="-20" width="36" height="44" rx="6" fill="#d8f0ff" fill-opacity=".8" ${S}/><rect x="-20" y="-28" width="40" height="10" rx="3" fill="#8a8f9a" ${S}/><path d="M-10 -12v28" stroke="#fff" stroke-width="4"/>`,
    steel:`<path d="M-26 -18h52v8h-20v20h20v8h-52v-8h20v-20h-20z" fill="#8a96a8" ${S}/>`,
    fuel:`<path d="M-18 -20h24l12 12v32h-36z" fill="#3f9a3f" ${S}/><path d="M-4 -28h12v8h-12z" fill="#2a6a2a" ${S}/><path d="M-6 0c8-10 18-8 18-8-2 12-10 16-18 8z" fill="#bff5c6"/>`,
    rayon:`<path d="M-24 -18q24-10 48 0v36q-24-10-48 0z" fill="#d8a8e0" ${S}/><path d="M-18 -8q18-6 36 0M-18 4q18-6 36 0" stroke="#a06aa8" stroke-width="2" fill="none"/>`,
    sand:`<path d="M-28 22q28-50 56 0z" fill="#e8c870" ${S}/>${[[-8,8],[4,2],[10,12],[-14,16],[0,14]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.8" fill="#a8802a"/>`).join('')}`,
    ore:`<path d="M-24 14l6-24 20-10 22 8 2 22-18 12z" fill="#8a6a5a" ${S}/><path d="M-8 -6l6 4M8 2l6 -4M-12 10l6 2" stroke="#c8ccd6" stroke-width="3"/>`,
    corn:`<path d="M0 -28c10 0 12 20 10 40-2 10-18 10-20 0-2-20 0-40 10-40z" fill="#f2c23a" ${S}/><path d="M-6 -16h12M-8 -4h16M-8 8h16" stroke="#b8902a" stroke-width="2"/><path d="M-10 20q-14-10-12-30M10 20q14-10 12-30" fill="none" stroke="#4f9a3a" stroke-width="4"/>`,
    tree:`<rect x="-4" y="0" width="8" height="26" fill="#6b4a2a" ${S}/><circle cy="-12" r="20" fill="#3f8f45" ${S}/>`,
    wax:`<rect x="-10" y="-12" width="20" height="34" rx="3" fill="#fff4d0" ${S}/><path d="M0 -12v-6" ${S}/><path d="M0 -30c6 6 6 10 0 12-6-2-6-6 0-12z" fill="#ffb84a"/>`,
    tire:`<circle r="26" fill="#2a2a2a"/><circle r="12" fill="#a9b6c8" ${S}/>${[0,45,90,135,180,225,270,315].map(a=>`<path d="M0 -26v6" stroke="#5a5a5a" stroke-width="3" transform="rotate(${a})"/>`).join('')}`,
    salt:`<path d="M-14 -16h28l-4 40h-20z" fill="#fff" ${S}/><path d="M-16 -24h32v8h-32z" fill="#a9b6c8" ${S}/>${[-6,0,6].map(x=>`<circle cx="${x}" cy="-20" r="1.6" fill="#1b2a4a"/>`).join('')}`,
    chip:`${[[-12,6,20],[6,10,-14],[-2,-6,8],[14,-4,30]].map(([x,y,r])=>`<rect x="${x-10}" y="${y-5}" width="20" height="10" rx="2" fill="#c8a070" ${S} transform="rotate(${r} ${x} ${y})"/>`).join('')}`,
    bio:`<path d="M-24 10q24-24 48 0q-24 18-48 0z" fill="#e8f0c0" ${S}/><path d="M-6 4c6-10 16-8 16-8-2 10-10 14-16 8z" fill="#7ab84a"/>`,
    jacket:`<path d="M-12 -26l-16 10v40h12V0v24h32V0v24h12v-40l-16-10q-8 8-14 0z" fill="#3a7ad8" ${S}/>`,
    suit:`<path d="M-12 -26l-16 10v40h12V0v24h32V0v24h12v-40l-16-10q-8 8-14 0z" fill="#e0b020" ${S}/><path d="M-28 6h56" stroke="#e8e8e8" stroke-width="5"/>`,
    aluB:`<path d="M-10 -28h20v8q8 4 8 14v32q0 4-4 4h-28q-4 0-4-4V-6q0-10 8-14z" fill="#c8ccd6" ${S}/><path d="M-6 -8v26" stroke="#fff" stroke-width="4"/>`,
    glassB:`<path d="M-6 -28h12v10q10 6 10 18v26q0 4-4 4h-24q-4 0-4-4V0q0-12 10-18z" fill="#8ad0a0" fill-opacity=".75" ${S}/>`,
    plaB:`<path d="M-8 -28h16v8q10 6 10 18v26q0 6-6 6h-24q-6 0-6-6V-2q0-12 10-18z" fill="#d0f0b0" ${S}/><path d="M-6 6c6-10 16-8 16-8-2 10-10 14-16 8z" fill="#5a9a3a"/>`,
    swatch:`<rect x="-24" y="-20" width="48" height="40" rx="6" fill="#d5deee" ${S}/>`
  };return I[k]||I.swatch;}
const ML_OPT_IC={glass:'glassB',pet:'bottle',pla:'plaB',alu:'aluB',cot:'jacket',vinyl:'jacket',wool:'jacket',mem:'jacket',nylon:'suit',cotton:'suit',wool2:'suit',arm:'suit'};
const ML_SW={cot:'#f4f0e6',vinyl:'#f2c23a',wool:'#b8a088',mem:'#3a7ad8',nylon:'#7ab0e0',cotton:'#f4f0e6',arm:'#e0b020'};
const mlIc=(k,x,y,s,col)=>`<g transform="translate(${x} ${y}) scale(${s||1})">${col?mlIcon(k).replace(/#3a7ad8|#e0b020/,col):mlIcon(k)}</g>`;

/* ---------------- painting helpers ---------------- */
const mlTxt=(x,y,txt,fs,col,anc)=>`<text x="${x}" y="${y}" text-anchor="${anc||'start'}" font-size="${fs}" font-weight="900" fill="${col||'#fff'}" stroke="#14213d" stroke-width="4" stroke-linejoin="round" paint-order="stroke" pointer-events="none">${txt}</text>`;
const mlPill=(x,y,txt,o)=>{o=o||{};const fs=o.fs||15,w=Math.round(txt.length*fs*.56+18),ax=o.anchor==='middle'?x-w/2:o.anchor==='end'?x-w:x;
  return `<g pointer-events="none"><rect x="${ax}" y="${y-fs-4}" width="${w}" height="${fs+12}" rx="${(fs+12)/2}" fill="${o.bg||'#fff'}" opacity="${o.op||.95}"/><text x="${ax+w/2}" y="${y+1}" text-anchor="middle" font-size="${fs}" font-weight="900" fill="${o.fg||'#1b2a4a'}">${txt}</text></g>`;};
const mlWrap=(s,n)=>{const w=s.split(' '),o=[''];w.forEach(x=>{if((o[o.length-1]+' '+x).trim().length>n)o.push('');o[o.length-1]=(o[o.length-1]+' '+x).trim();});return o;};
const mlLines=(x,y,s,n,fs,col,lh,anc)=>mlWrap(s,n).map((ln,j)=>`<text x="${x}" y="${y+j*(lh||fs+4)}" text-anchor="${anc||'start'}" font-size="${fs}" font-weight="800" fill="${col||'#1b2a4a'}" pointer-events="none">${ln}</text>`).join('');
const mlBg=`<defs><linearGradient id="mlwall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a3a5e"/><stop offset="1" stop-color="#1a2744"/></linearGradient><pattern id="mltile" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="#fff" stroke-opacity=".05" stroke-width="2"/></pattern><linearGradient id="mlbench" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c8a070"/><stop offset="1" stop-color="#8a6a44"/></linearGradient><radialGradient id="mlvig" cx=".5" cy=".45" r=".78"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".28"/></radialGradient></defs><rect width="${ML_W}" height="${ML_H}" fill="url(#mlwall)"/><rect width="${ML_W}" height="${ML_H}" fill="url(#mltile)"/>`;
const mlVig=`<rect width="${ML_W}" height="${ML_H}" fill="url(#mlvig)" pointer-events="none"/>`;
const mlCard=(x,y,w,h,o)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${o.fill||'#fff'}" stroke="${o.st||'#c5cede'}" stroke-width="${o.sw||2}" stroke-dasharray="${o.dash||''}"/>`;

/* ---------------- board ---------------- */
function mlArt(G){const S=G.st,L=G.L,T=S.res?(S.t||0):0,R=S.res&&T>=1;let t=mlBg;
  if(L.kind==='chain'){const ids=L.steps.map(s=>s[0]),sx=i=>16+i*186;
    t+=mlTxt(16,30,'Natural resource',14,'#bff5c6')+mlTxt(744,30,'Product',14,'#ffd9a8','end')+`<path d="M150 24H600" stroke="#5a6a8a" stroke-width="3" stroke-dasharray="8 6"/>`;
    ids.forEach((_,i)=>{const c=S.slots[i],ok=R&&c?c===ids[i]:null;t+=`<g data-z="s${i}" role="button" tabindex="0" aria-label="Step ${i+1}${c?': filled':''}" class="mlz">${mlCard(sx(i),44,172,196,{fill:c?'#fff':'#24345a',st:R&&c?(ok?'#1f9d55':'#e5484d'):S.sel&&!c?'#ffe066':'#5a6a8a',sw:R?4:2.5,dash:c?'':'7 5'})}
        ${mlPill(sx(i)+18,70,String(i+1),{fs:14,bg:'#1b2a4a',fg:'#fff'})}${c?mlIc(c,sx(i)+86,110,1.1)+mlLines(sx(i)+86,170,L.steps.find(s=>s[0]===c)[1],20,13,'#1b2a4a',16,'middle'):`<text x="${sx(i)+86}" y="150" text-anchor="middle" font-size="13" font-weight="800" fill="#8fa4cc">step ${i+1}</text>`}</g>`;
      if(i<3)t+=`<path d="M${sx(i)+174} 142h10" stroke="#ffe066" stroke-width="4"/><path d="M${sx(i)+180} 136l6 6-6 6" fill="none" stroke="#ffe066" stroke-width="3"/>`;});
    const tray=ids.filter(id=>!Object.values(S.slots).includes(id)).sort((a,b)=>S.order.indexOf(a)-S.order.indexOf(b));
    t+=`<rect x="10" y="258" width="740" height="152" rx="14" fill="#0f1830"/>`+(tray.length?mlTxt(24,282,'Tap a step, then tap its spot',13,'#9fb4d8'):mlTxt(380,340,'All placed. Check the order.',15,'#9fb4d8','middle'));
    tray.forEach((id,i)=>{const x=20+i*182,on=S.sel===id;t+=`<g data-z="k${id}" role="button" tabindex="0" aria-label="${L.steps.find(s=>s[0]===id)[1]}" class="mlz">${mlCard(x,290,172,112,{st:on?'#e0a21a':'#c5cede',sw:on?4:2,fill:on?'#fff8d6':'#fff'})}${mlIc(id,x+36,346,.8)}${mlLines(x+66,316,L.steps.find(s=>s[0]===id)[1],13,12,'#1b2a4a',15)}</g>`;});
    if(R&&ids.every((id,i)=>S.slots[i]===id))t+=`<g transform="translate(380 140)" pointer-events="none" opacity="${Math.min(1,T)}">${mlIc(L.prod,0,0,1.6)}</g>`;}
  else if(L.kind==='pair'){const pids=Object.keys(L.prods),sids=Object.keys(L.srcs);
    t+=mlTxt(16,28,'Products',14,'#ffd9a8')+mlTxt(16,262,'Natural resources',14,'#bff5c6');
    pids.forEach((id,i)=>{const x=14+i*124,m=S.pair[id],ok=R&&m?m===L.prods[id][1]:null,on=S.sel===id;
      t+=`<g data-z="p${id}" role="button" tabindex="0" aria-label="${L.prods[id][0]}${m?', matched to '+L.srcs[m]:''}" class="mlz">${mlCard(x,40,116,180,{st:R&&m?(ok?'#1f9d55':'#e5484d'):on?'#e0a21a':'#c5cede',sw:on||R?4:2,fill:on?'#fff8d6':'#fff'})}${mlIc(id==='bag'?'bag':id,x+58,96,1)}${mlLines(x+58,150,L.prods[id][0],14,13,'#1b2a4a',16,'middle')}
        ${m?`${mlPill(x+58,206,L.srcs[m],{anchor:'middle',fs:11,bg:'#1b2a4a',fg:'#fff'})}`:''}</g>`;});
    sids.forEach((id,i)=>{const x=18+i*148,ct=pids.filter(p=>S.pair[p]===id).length;t+=`<g data-z="r${id}" role="button" tabindex="0" aria-label="${L.srcs[id]}" class="mlz">${mlCard(x,276,136,132,{fill:'#eef4ff',st:S.sel?'#e0a21a':'#8fa4cc',sw:S.sel?3:2})}${mlIc(id==='tree'?'tree':id,x+68,330,1)}<text x="${x+68}" y="394" text-anchor="middle" font-size="14" font-weight="900" fill="#1b2a4a">${L.srcs[id]}</text>${ct?`<g transform="translate(${x+120} 292)"><circle r="12" fill="#ffe066"/><text y="5" text-anchor="middle" font-size="13" font-weight="900" fill="#3a2a0a">${ct}</text></g>`:''}</g>`;});}
  else if(L.kind==='props'){const tids=Object.keys(L.tests),col=['Liquid A','Liquid B','The rope'];
    t+=`<rect y="200" width="${ML_W}" height="220" fill="url(#mlbench)"/>`;
    [[110,'#e8f4ff'],[290,'#f4f0e8']].forEach(([x,c],i)=>{t+=`<g transform="translate(${x} 150)"><path d="M-40 -60h80v90q0 20-20 20h-40q-20 0-20-20z" fill="${c}" fill-opacity=".85" stroke="#1b2a4a" stroke-width="2.4"/><path d="M-40 -30h80" stroke="#8aa4c8" stroke-width="2"/></g>${mlPill(x,232,col[i],{anchor:'middle',fs:14})}`;});
    t+=`<g transform="translate(470 150)"><path d="M-40 -60h80v90q0 20-20 20h-40q-20 0-20-20z" fill="#e8f4ff" fill-opacity=".6" stroke="#1b2a4a" stroke-width="2.4"/><path d="M-40 -10h80" stroke="#c8a040" stroke-width="3"/><path d="M-40 -10h80v40q0 20-20 20h-40q-20 0-20-20z" fill="#e8f4ff" opacity=".8"/><path d="M-40 -60h80v50h-80z" fill="#f4f0e8" opacity=".7"/><path d="M-34 -96h68" stroke="#8a6a4a" stroke-width="6" stroke-linecap="round"/><path d="M0 -10q6-20-4-40t4-46" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M0 -10q6-20-4-40t4-46" stroke="#c8ccd6" stroke-width="2" fill="none"/></g>${mlPill(470,232,col[2],{anchor:'middle',fs:14})}${mlTxt(548,110,'nylon rope pulled',13,'#fff')}${mlTxt(548,128,'from where A and B touch',13,'#fff')}`;
    t+=`<rect x="16" y="252" width="728" height="156" rx="12" fill="#fff" opacity=".96"/><text x="30" y="276" font-size="14" font-weight="900" fill="#5a6785">Test</text>${col.map((c,i)=>`<text x="${330+i*140}" y="276" text-anchor="middle" font-size="14" font-weight="900" fill="#5a6785">${c}</text>`).join('')}`;
    tids.forEach((k,i)=>{const T0=L.tests[k],y=300+i*24,on=S.tests.includes(k),show=R&&on;t+=`<g data-z="t${k}" role="button" tabindex="0" aria-label="Test: ${T0[0]}" class="mlz"><rect x="22" y="${y-17}" width="716" height="22" rx="6" fill="${on?'#fff3c4':i%2?'#f6f8fc':'#fff'}" stroke="${on?'#e0a21a':'none'}" stroke-width="2"/><text x="30" y="${y}" font-size="14" font-weight="800" fill="#1b2a4a">${on?'☑':'☐'} ${T0[0]}</text>${T0[1].map((v,j)=>`<text x="${330+j*140}" y="${y}" text-anchor="middle" font-size="14" font-weight="900" fill="${show?'#1b2a4a':'#b8c0d0'}">${show?v:'?'}</text>`).join('')}</g>`;});}
  else if(L.kind==='sort'){const ids=Object.keys(L.cards);
    t+=`<rect x="10" y="300" width="366" height="110" rx="14" fill="#1f9d55" fill-opacity=".16" stroke="#3fc07c" stroke-width="2.5" stroke-dasharray="8 5"/><rect x="384" y="300" width="366" height="110" rx="14" fill="#e07a1a" fill-opacity=".16" stroke="#f0a64a" stroke-width="2.5" stroke-dasharray="8 5"/>${mlTxt(193,322,'Makes a new material',15,'#bff5c6','middle')}${mlTxt(567,322,'Only mixes or reshapes',15,'#ffd9a8','middle')}`;
    const slot={new:0,mix:0};ids.forEach((id,i)=>{const c=L.cards[id],b=S.bin[id],ok=R&&b?b===c[1]:null;let x,y,w=118,hh=250;
      if(b){x=(b==='new'?18:392)+slot[b]*118;y=332;w=112;hh=70;slot[b]++;}else{x=14+i*124;y=24;}
      t+=`<g data-z="c${id}" role="button" tabindex="0" aria-label="${c[0]}${b?(b==='new'?', sorted: makes a new material':', sorted: only mixes or reshapes'):''}" class="mlz">${mlCard(x,y,w,hh,{st:R&&b?(ok?'#1f9d55':'#e5484d'):b?'#ffe066':'#c5cede',sw:R||b?3.5:2})}
        ${b?mlIc(id,x+22,y+35,.5)+mlLines(x+42,y+20,c[0],13,10,'#1b2a4a',12):mlIc(id,x+59,y+70,1.1)+mlLines(x+59,y+140,c[0],14,13,'#1b2a4a',17,'middle')}</g>`;});
    if(ids.some(id=>!S.bin[id]))t+=mlTxt(380,292,'Tap a card to sort it. Tap again to move it.',13,'#9fb4d8','middle');}
  else if(L.kind==='recipe'){const g=S.gly,ok=R?S.res.ok:null;t+=`<rect y="230" width="${ML_W}" height="190" fill="url(#mlbench)"/>`;
    Object.keys(L.ing).forEach((k,i)=>{const on=S.ing.includes(k),x=60+i*120;t+=`<g data-z="i${k}" role="button" tabindex="0" aria-label="${L.ing[k]}${on?', added':''}" class="mlz">${mlCard(x-52,30,104,120,{st:on?'#e0a21a':'#5a6a8a',sw:on?4:2,fill:on?'#fff8d6':'#24345a'})}${k==='starch'?mlIc('corn',x,78,.8):k==='water'?`<path d="M${x} 56c10 14 16 22 16 30a16 16 0 0 1-32 0c0-8 6-16 16-30z" fill="#4fb3e8" stroke="#1b2a4a" stroke-width="2.4"/>`:k==='vinegar'?mlIc('glassB',x,80,.8):k==='heat'?`<path d="M${x} 58c14 14 14 26 0 40-14-14-14-26 0-40z" fill="#ff7a2a" stroke="#1b2a4a" stroke-width="2.4"/><path d="M${x} 74c6 6 6 12 0 18-6-6-6-12 0-18z" fill="#ffd23f"/>`:`<circle cx="${x-8}" cy="80" r="9" fill="#e5484d"/><circle cx="${x+8}" cy="80" r="9" fill="#2f7ae0"/><circle cx="${x}" cy="70" r="9" fill="#ffd23f"/>`}${mlTxt(x,136,L.ing[k],12,on?'#1b2a4a':'#fff','middle').replace(on?'stroke="#14213d"':'X',on?'stroke="#fff"':'X')}</g>`;});
    const pz=Math.min(1,T);t+=`<g transform="translate(380 300)"><ellipse rx="150" ry="22" fill="#8a8f9a" stroke="#4a4f5a" stroke-width="3"/>`;
    if(R){const flex=S.res.flex,sh=S.res.ok?'#e8f0c0':'#f0e8c8';t+=`<path d="M-110 -6q${55} ${-(flex*6)} 110 0t110 0" stroke="${sh}" stroke-width="${S.res.goo?24:16}" fill="none" stroke-linecap="round"/>${S.res.brittle?'<path d="M-30 -14l10 12M20 -10l-6 12" stroke="#5a4a32" stroke-width="3"/>':''}`;}
    else if(pz>0)t+=`<path d="M-110 -6q55 0 110 0t110 0" stroke="#f4f0e0" stroke-width="16" fill="none" stroke-linecap="round" opacity="${pz}"/>`;
    t+=`</g>${mlPill(380,370,'Glycerin: '+g+' mL',{anchor:'middle',fs:16,bg:'#1b2a4a',fg:'#fff'})}`;
    if(R)t+=mlPill(380,220,S.res.word,{anchor:'middle',fs:17,bg:ok?'#1f9d55':'#e5484d',fg:'#fff'});}
  else if(L.kind==='choose'){const ids=Object.keys(L.opts),tested=S.tested;
    ids.forEach((id,i)=>{const o=L.opts[id],x=14+i*186,on=S.pick===id,ok=R&&on?id===L.ans2:null;
      t+=`<g data-z="o${id}" role="button" tabindex="0" aria-label="${o[0]}" class="mlz">${mlCard(x,12,176,396,{st:R&&on?(ok?'#1f9d55':'#e5484d'):on?'#e0a21a':'#c5cede',sw:on?4:2,fill:on?'#fff8d6':'#fff'})}
        ${mlIc(L.name==='Firefighter suit'?'suit':ML_OPT_IC[id],x+88,74,1.3,ML_SW[id]||null)}<text x="${x+88}" y="136" text-anchor="middle" font-size="15" font-weight="900" fill="#1b2a4a">${o[0]}</text>`;
      L.crit.forEach((c,j)=>{const y=168+j*44,pass=o[1][j];t+=`<rect x="${x+10}" y="${y-18}" width="156" height="36" rx="8" fill="${tested?(pass?'#e6f7ec':'#fdecec'):'#f1f4fa'}"/>${mlLines(x+18,y-2,c,15,11,'#3a4660',12)}<text x="${x+154}" y="${y+6}" text-anchor="end" font-size="18" font-weight="900" fill="${tested?(pass?'#1f9d55':'#e5484d'):'#b8c0d0'}">${tested?(pass?'✓':'✗'):'?'}</text>`;});
      if(tested)t+=mlLines(x+14,180+L.crit.length*44,o[2],22,11,'#5a6785',14);t+=`</g>`;});
    if(S.busy){t+=`<rect width="${ML_W}" height="${ML_H}" fill="#000" opacity=".25"/>`+mlPill(380,210,'Testing…',{anchor:'middle',fs:20,bg:'#1b2a4a',fg:'#fff'});}}
  return t+mlVig;}

function mlBuild(G){const S=G.st,svg=ngSvg(ML_W,ML_H,'','ngsvg mlsvg','Material lab');S.svg=svg;
  svg.addEventListener('click',e=>{const n=e.target.closest&&e.target.closest('[data-z]');if(n)mlTap(n.dataset.z);});
  svg.addEventListener('keydown',e=>{const n=e.target.closest&&e.target.closest('[data-z]');if(n&&(e.key==='Enter'||e.key===' ')){e.preventDefault();const k=n.dataset.z;mlTap(k);setTimeout(()=>{const m=G.st.svg.querySelector(`[data-z="${k}"]`);if(m)m.focus();},0);}});
  mlStatic(G);return h('div',{class:'mlboard'},svg);}
function mlStatic(G){if(G.st.svg)G.st.svg.innerHTML=mlArt(G);}
function mlTap(k){const S=G.st,L=G.L;if(S.busy||G.done)return;const c=k[0],v=k.slice(1);
  if(c==='k')S.sel=S.sel===v?null:v;
  else if(c==='s'){if(S.slots[v]){if(S.sel){const o=S.slots[v];S.slots[v]=S.sel;S.sel=o;}else{S.sel=S.slots[v];delete S.slots[v];}}else if(S.sel){S.slots[v]=S.sel;S.sel=null;}}
  else if(c==='p'){if(S.pair[v]&&!S.sel){delete S.pair[v];}S.sel=S.sel===v?null:v;}
  else if(c==='r'){if(S.sel){S.pair[S.sel]=v;S.sel=null;}}
  else if(c==='t'){S.tests=S.tests.includes(v)?S.tests.filter(x=>x!==v):S.tests.length<L.pick?S.tests.concat(v):S.tests;}
  else if(c==='c'){const b=S.bin[v];S.bin[v]=!b?'new':b==='new'?'mix':null;}
  else if(c==='i'){S.ing=S.ing.includes(v)?S.ing.filter(x=>x!==v):S.ing.concat(v);}
  else if(c==='o'){if(!S.tested)return;S.pick=v;}
  else return;if(L.kind==='choose'){S.msg=null;S.mark=null;}else{S.res=null;S.t=null;S.msg=null;S.mark=null;}ngRender();}

/* ---------------- right column ---------------- */
function mlRight(G){const S=G.st,L=G.L,card=(t,sm,...k)=>h('div',{class:'mlcard'},h('div',{class:'mlcht'},h('b',null,t),sm?h('small',null,sm):null),...k),note=t=>h('p',{class:'mlnote'},...ngRich(t));
  if(L.kind==='chain')return h('div',{class:'mlcol'},card('Steps',`${Object.keys(S.slots).length} of 4 placed`,note('Tap a step in the tray, then tap its spot. Tap a placed step to pick it back up.')));
  if(L.kind==='pair')return h('div',{class:'mlcol'},card('Matched',`${Object.keys(S.pair).length} of 6`,note('Tap a product, then tap the resource it is made from. Two products can share a resource.')));
  if(L.kind==='props')return h('div',{class:'mlcol'},card('Tests',`${S.tests.length} of ${L.pick} chosen`,note('Tap 2 tests in the table. Pick the ones that can tell substances apart.')),card('Characteristic properties',null,note('Properties like **melting point** and **dissolving** stay the same no matter how much of a substance you have.')));
  if(L.kind==='sort')return h('div',{class:'mlcol'},card('Sorted',`${Object.values(S.bin).filter(Boolean).length} of 6`,note('Tap once: **makes a new material**. Tap twice: **only mixes or reshapes**.')));
  if(L.kind==='recipe')return h('div',{class:'mlcol'},card('Recipe',`${S.ing.length} added`,note('Tap the ingredients to add them, then set the glycerin. The goal: a **bendy** plastic bag.')),card('Glycerin guide',null,note('0 mL: brittle, cracks. 2 mL: stiff, like a phone case. 4 mL: bendy. 6 mL: sticky and soft.')));
  return h('div',{class:'mlcol'},card('Needs',null,note(L.crit.map(c=>'• '+c).join('  '))),card(S.tested?'Choose':'Test first',S.tested?(S.pick?L.opts[S.pick][0]:'tap a card'):'',note(S.tested?'Tap the material that meets **every** need.':'Make your prediction, then run the tests to see the results.')));}

/* ---------------- side ---------------- */
function mlSide(G){const S=G.st,L=G.L,lock=S.busy||G.done,out=[];let n=1;
  const step=(t,sm)=>h('div',{class:'osl'},h('span',{class:'stepchip'},String(n++)),t,sm?h('small',null,sm):null);
  const q=(t,opts,key,cls)=>h('div',{class:'sfq'},h('b',null,t),ngChoices(opts,S[key],v=>{if(L.kind==='choose'&&S.tested)return;S[key]=v;S.msg=null;S.mark=null;if(L.kind!=='choose'){S.res=null;S.t=null;}ngRender();},{cls,locked:lock||(L.kind==='choose'&&S.tested),label:t,mark:S.mark&&S.mark[key]?{[S[key]]:S.mark[key]}:null}));
  const go=(lab,ok,fn)=>ngBtn([I('flask'),S.busy?' Working…':' '+lab],fn||mlRun,'good',{disabled:lock||!ok,style:'width:100%;font-size:17px'});
  out.push(step('Predict'));out.push(q(L.q.t,ngMix(L.q.o),'top','col'));
  if(L.kind==='chain'){out.push(step('Put the 4 steps in order','on the board'));out.push(go('Check the order',S.top&&Object.keys(S.slots).length===4));}
  else if(L.kind==='pair'){out.push(step('Match all 6 products','on the board'));out.push(go('Check my matches',S.top&&Object.keys(S.pair).length===6));}
  else if(L.kind==='props'){out.push(step('Choose 2 tests','in the table'));out.push(go('Run the tests',S.top&&S.tests.length===L.pick));}
  else if(L.kind==='sort'){out.push(step('Sort all 6 cards','on the board'));out.push(go('Check my sort',S.top&&Object.keys(L.cards).every(k=>S.bin[k])));}
  else if(L.kind==='recipe'){out.push(step('Choose the ingredients','on the board'));
    const sl=h('input',{type:'range',min:0,max:6,step:1,value:S.gly,disabled:lock,'aria-label':'Glycerin in mL',class:'mlrange'});sl.oninput=()=>{S.gly=+sl.value;S.res=null;S.t=null;S.msg=null;S.mark=null;ngRender();setTimeout(()=>{const e=document.querySelector('#ngSide .mlrange');if(e)e.focus();},0);};
    out.push(h('div',{class:'mlslide'},h('b',null,'Glycerin:'),h('div',{class:'mlsl'},sl,h('output',null,S.gly+' mL'))));out.push(step('Cook it'));out.push(go('Heat and dry',S.top&&S.ing.length));}
  else{if(!S.tested){out.push(step('Run the tests','all 4 materials'));out.push(go('Run the tests',S.top,mlTest));}
    else{out.push(step('Choose the material','tap a card'));out.push(go('Choose it',!!S.pick));}}
  return out;}

/* ---------------- run and check ---------------- */
const mlWait=ms=>new Promise(r=>setTimeout(r,ms));
function mlRecipe(L,ing,g){const miss=L.need.filter(k=>!ing.includes(k)),flex=g;let word,ok=false,brittle=false,goo=false;
  if(miss.includes('starch'))word='No plastic: nothing to make it from';else if(miss.includes('heat'))word='Still a runny paste: it needs heat';else if(miss.includes('vinegar'))word='Lumpy and weak: no vinegar';else if(miss.includes('water'))word='Dry powder: no water';
  else if(g===0){word='Brittle: it cracked';brittle=true;}else if(g<3)word='Stiff, like a phone case';else if(g<5){word='Bendy plastic bag!';ok=true;}else{word='Too sticky and soft';goo=true;}
  return {miss,flex,word,ok,brittle,goo};}
async function mlTest(){const S=G.st;if(S.busy||G.done)return;const ok=S.top===G.L.ans;S.predOk=ok;
  if(ngT()){S.tested=true;S.res={};return ngRender();}
  const key=G.key,lv=G.i,alive=()=>G&&G.key===key&&G.i===lv&&G.st===S;S.busy=true;ngRender();if(!Art.reduced())await mlWait(900);if(!alive())return;S.busy=false;S.tested=true;S.res={};
  S.mark={top:ok?'ok':'no'};S.msg=[ok?'ok':'no',[h('div',null,ok?'✓ ':'✗ ',...ngRich(ok?'Good prediction. Now choose the material using the test results.':`The tests are in. Look at every need before you choose. ${G.L.opts[S.top][0]}: ${G.L.opts[S.top][2]}`))]];ngRender();}
async function mlRun(){const S=G.st,L=G.L;if(S.busy||G.done)return;S.res=L.kind==='recipe'?mlRecipe(L,S.ing,S.gly):{};if(ngT()||L.kind==='choose'){S.t=1;return mlCheck();}
  const key=G.key,lv=G.i,alive=()=>G&&G.key===key&&G.i===lv&&G.st===S;S.busy=true;S.t=0;ngRender();
  for(let f=1;f<=12;f++){if(!Art.reduced())await mlWait(60);if(!alive())return;S.t=f/12;mlStatic(G);}S.busy=false;mlCheck();}
function mlCheck(){const S=G.st,L=G.L,lines=[],say=(ok,t)=>lines.push(h('div',null,ok?'✓ ':'✗ ',...ngRich(t)));let design,pred=S.top===L.ans,frac;S.mark={top:pred?'ok':'no'};S.t=1;
  if(L.kind==='chain'){const ids=L.steps.map(s=>s[0]),bad=ids.filter((id,i)=>S.slots[i]!==id);design=!bad.length;
    if(L.prod==='bottle')say(pred,pred?'Plastic bottles are made from **oil and natural gas**.':S.top==='sand'?'Sand makes **glass**. Plastic is made from oil and natural gas.':'Trees make paper and some fabrics. This plastic is made from **oil and natural gas**.');
    else say(pred,pred?'Today’s aspirin is **synthetic**: made in a factory reaction.':'It started with willow bark, but today it is **made in a factory** by a chemical reaction.');
    say(design,design?'Right order, from natural resource to product.':`Not yet. ${bad.length} step${bad.length>1?'s are':' is'} in the wrong spot (red). ${L.prod==='bottle'?'The resource comes out of the ground first, and the reaction that makes the plastic comes before shaping it.':'The tree comes first, then the discovery, then the factory, then the pills.'}`);frac=(pred+design)/2;}
  else if(L.kind==='pair'){const bad=Object.keys(L.prods).filter(k=>S.pair[k]!==L.prods[k][1]);design=!bad.length;
    say(pred,pred?'Every synthetic material starts as a **natural resource**.':S.top==='oil'?'Many come from oil, but glass comes from sand, rayon from trees and ethanol from corn.':'Nothing is made from nothing. Every material starts as a **natural resource**.');
    say(design,design?'All 6 matched.':bad.map(k=>`The **${L.prods[k][0].toLowerCase()}** is made from ${L.srcs[L.prods[k][1]].toLowerCase()}.`).join(' '));frac=(pred+design)/2;}
  else if(L.kind==='props'){const good=S.tests.filter(k=>L.tests[k][2]).length;design=good===L.pick;
    say(pred,pred?'The rope is a **new substance**, made in a chemical reaction.':S.top==='no'?'Mixing keeps the old substances. The rope has **new properties**, so it is a new substance.':'You can tell, using **characteristic properties** like melting point.');
    say(design,design?'**Melting point** and **dissolving** changed: the rope melts at 220 °C and doesn’t dissolve. It is a new substance.':`${S.tests.filter(k=>!L.tests[k][2]).map((k,i)=>i?L.tests[k][0].toLowerCase():L.tests[k][0]).join(' and ')} ${S.tests.filter(k=>!L.tests[k][2]).length>1?'depend':'depends'} on how much you have, or ${S.tests.filter(k=>!L.tests[k][2]).length>1?'stay':'stays'} the same. ${S.tests.includes('mass')?'Mass is conserved in every reaction, so it can’t show a new substance. ':''}Choose characteristic properties.`);frac=(pred+design)/2;}
  else if(L.kind==='sort'){const ids=Object.keys(L.cards),bad=ids.filter(k=>S.bin[k]!==L.cards[k][1]);design=!bad.length;
    say(pred,pred?'A synthetic material is made by a **chemical reaction** that forms a new substance.':S.top==='fact'?'Factories also cut, melt and mix. What makes it synthetic is a **chemical reaction**.':'Changing shape keeps the same substance. A synthetic material needs a **chemical reaction**.');
    say(design,design?'All 6 sorted.':(()=>{const n=bad.filter(k=>L.cards[k][1]==='new'),m=bad.filter(k=>L.cards[k][1]==='mix'),lst=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a[a.length-1],nm=k=>L.cards[k][0].charAt(0).toLowerCase()+L.cards[k][0].slice(1);return (n.length?`${lst(n.map(nm)).replace(/^./,c=>c.toUpperCase())}: ${n.length>1?'each is a reaction that makes':'a reaction that makes'} a **new material**. `:'')+(m.length?`${lst(m.map(nm)).replace(/^./,c=>c.toUpperCase())}: ${m.length>1?'these keep':'this keeps'} the **same substances**.`:'');})());frac=(pred+design)/2;}
  else if(L.kind==='recipe'){const R=S.res;design=R.ok&&!S.ing.includes('xx');
    say(pred,pred?'More glycerin makes the plastic **bendier**: it lets the long chains slide.':'Glycerin slides between the long chains, so more glycerin makes the plastic **bendier**, not harder.');
    say(design,design?'Bendy bioplastic! Starch, water, vinegar and heat made it, and 4 mL of glycerin made it bendy.':R.miss.length?`${R.word}. A reaction needs **starch, water, vinegar and heat**.`:`${R.word}. ${S.gly<4?'Add more glycerin':'Use less glycerin'} to make it bendy.`);frac=(pred+design)/2;}
  else{design=S.pick===L.ans2;pred=S.predOk;const o=L.opts[S.pick],fails=L.crit.filter((c,j)=>!o[1][j]);
    say(pred,pred?'Your prediction was right.':`You predicted ${L.opts[S.top][0]}, but it fails: ${L.crit.filter((c,j)=>!L.opts[S.top][1][j]).join(', ').toLowerCase()}.`);
    say(design,design?`**${o[0]}** meets every need.`:`**${o[0]}** fails ${fails.length>1?'these needs':'this need'}: ${fails.join(', ').toLowerCase()}. ${o[2]}`);frac=(pred+design)/2;}
  if(ngT())return ngTDone(frac);G.tries++;
  if(design){G.detail={mistakes:G.miss,prediction:pred?'right':'off'};S.msg=['ok',lines];fx.pop({icon:'flask',text:'Material made!',kind:'great'});ngRender();ngWin(ngStars(G.miss+(pred?0:1),0,1),[G.miss?`${G.miss} mistake${G.miss>1?'s':''} along the way. `:'No mistakes! ',pred?'':'Your prediction was off, so this costs a star.']);return;}
  G.miss++;S.msg=['no',lines];fx.pop({icon:'flask',text:'Not yet. Read why.',kind:'oops'});ngRender();ngSay('Read the ✗ lines, change your answer, then try again.','alert','.mlright');}

/* ---------------- definition ---------------- */
ngDef({key:'matlab',name:'Material Lab',ic:'flask',std:'MS-PS1-3',subj:'chem',cap3:true,wide:true,winDelay:900,
  short:'Trace plastic, medicine and fabrics back to natural resources, make a bioplastic, and choose materials that help people.',
  menuDesc:'Work in a materials lab. Trace a plastic bottle back to oil and aspirin back to willow bark, test whether a reaction made a new substance, cook a corn-starch bioplastic, and choose the right material for a water bottle, a jacket and a firefighter’s suit.',
  intro:'You work in a materials lab. Every synthetic material starts as a natural resource and is made by a chemical reaction. **Predict** first, then build, test and choose.',
  how:['**Predict**, then use the board to order, match, test or choose.','**Check** it. A wrong answer is a mistake, and a wrong prediction costs a star.','No mistakes earns 3 stars.'],
  levels:ML_LEVELS,packs:ML_PACKS,
  cheer:['Material made!','Great chemistry!','Materials scientist!'],
  thumb:()=>ngWrap('ml','#2a3a5e',`<rect width="320" height="180" fill="#2a3a5e"/><rect y="120" width="320" height="60" fill="#a8845a"/>
    <g transform="translate(70 92) scale(1.3)">${mlIcon('oil')}</g><path d="M118 92h30" stroke="#ffe066" stroke-width="5"/><path d="M142 84l10 8-10 8" fill="none" stroke="#ffe066" stroke-width="4"/><g transform="translate(190 90) scale(1.3)">${mlIcon('flask')}</g><path d="M232 92h20" stroke="#ffe066" stroke-width="5"/><g transform="translate(282 92) scale(1.2)">${mlIcon('bottle')}</g>`),
  mini:L=>h('span',{class:'wjmini'},I('flask')),
  start(G){const L=G.L,order=L.steps?L.steps.map(s=>s[0]).slice().sort(()=>Math.random()-.5):[];if(order.length&&order.every((x,i)=>x===L.steps[i][0]))order.reverse();
    G.st={res:null,t:null,mark:null,msg:null,busy:false,svg:null,top:null,slots:{},order,sel:null,pair:{},tests:[],bin:{},ing:[],gly:2,tested:false,pick:null,predOk:null};},
  hud(G){return {label:'Mistakes',val:G.miss,target:'3 ★ = no mistakes, prediction right'};},
  render(G,main,side){const S=G.st;
    if(!S.svg||!S.svg.isConnected)ngRC(main,h('div',{class:'mlmain'},h('div',{class:'mlleft'},mlBuild(G)),h('div',{class:'mlright'},mlRight(G),S.msg?h('div',{class:'ppmsg mlmsg '+S.msg[0]},...S.msg[1]):null)));
    else{mlStatic(G);const R=main.querySelector('.mlright');if(R)ngRC(R,mlRight(G),S.msg?h('div',{class:'ppmsg mlmsg '+S.msg[0]},...S.msg[1]):null);}
    ngRC(side,...mlSide(G));if(S.busy||G.done)return;if(S.msg&&!(G.L.kind==='choose'&&S.tested&&!S.pick))return;const L=G.L,say=(t,at)=>ngSay(t,null,at);
    if(S.top==null)return say('**Step 1:** Make your prediction.','#ngSide .sfq');
    if(L.kind==='choose'){if(!S.tested)return say('**Step 2:** Run the tests on all 4.','#ngSide .btn.good');if(!S.pick)return say('**Step 3:** Tap the material that meets every need.','.mlleft');return say('**Last step:** Press Choose it.','#ngSide .btn.good');}
    const need=L.kind==='chain'?Object.keys(S.slots).length<4:L.kind==='pair'?Object.keys(S.pair).length<6:L.kind==='props'?S.tests.length<L.pick:L.kind==='sort'?!Object.keys(L.cards).every(k=>S.bin[k]):!S.ing.length;
    if(need)return say('**Step 2:** '+(L.kind==='chain'?'Tap a step, then tap its spot.':L.kind==='pair'?'Tap a product, then its resource.':L.kind==='props'?'Tap 2 tests in the table.':L.kind==='sort'?'Tap each card to sort it.':'Tap the ingredients to add them.'),'.mlleft');
    say('**Last step:** Press the green button.','#ngSide .btn.good');},
  hints(G){const L=G.L;
    if(L.kind==='chain')return [L.clue,'The first step is the natural resource. The last is the finished product.',`Order: ${L.steps.map(s=>'**'+s[1].split(' ').slice(0,3).join(' ')+'…**').join(', ')}`];
    if(L.kind==='pair')return [L.clue,'Two products are made from oil.','Bag and nylon: **oil**. Glass: **sand**. Steel: **iron ore**. Ethanol: **corn**. Rayon: **trees**.'];
    if(L.kind==='props')return [L.clue,'Mass, size and temperature can be the same for different substances.','Choose **melting point** and **dissolves in water**.'];
    if(L.kind==='sort')return [L.clue,'Melting, stirring and chopping keep the same substances.','**New material**: bioplastic, sulfur-heated rubber, nylon. **Only mixes or reshapes**: wax, salt water, wood chips.'];
    if(L.kind==='recipe')return [L.clue,'You need four of the five ingredients. Food coloring is optional.','Add **starch, water, vinegar and heat**, and set glycerin to **4 mL**.'];
    return [L.clue,'Only one material has a ✓ for every need.',`Choose **${L.opts[L.ans2][0]}**.`];},
  onHint(G){}
});

SC_BANK.push(
SQ('ml1','matlab','Where does the plastic in a water bottle come from?',[
 [['oil','natural gas','petroleum','gas'],'You named the natural resource. Great!',['What resource is plastic made from?','Oil and natural gas.','Say "...from oil and natural gas..."']],
 [['react*','chemical','process*','factory','made'],'You described how it is made. Excellent!',['How does oil become plastic?','A chemical reaction joins small molecules into long chains.','Say "...a chemical reaction turns it into plastic."']]],
 'Plastic comes from oil and natural gas, which a chemical reaction turns into long chains of plastic.','The plastic comes from...'),
SQ('ml2','matlab','How can you tell if a reaction made a new substance?',[
 [['propert*','melt*','dissolv*','boil*','density'],'You named characteristic properties. Great!',['What would you test?','Properties like melting point.','Say "...it has different properties, like melting point..."']],
 [['new','different','chang*'],'You said they are different. Excellent!',['How do they compare to the starting substances?','They are different.','Say "...that are different from the starting substances."']]],
 'A new substance has different characteristic properties, like melting point, from the substances you started with.','You can tell because...'),
SQ('ml3','matlab','Give an example of how a synthetic material helps people.',[
 [['plastic','nylon','aramid','kevlar','medicine','aspirin','fabric','bioplastic','rubber','membrane'],'You named a synthetic material. Great!',['Which material?','Like aspirin or a firefighter suit fabric.','Say "...aramid fiber..."']],
 [['protect*','help*','safe*','cheap*','dry','pain','heal*','strong','fire'],'You explained how it helps. Excellent!',['How does it help people?','It keeps them safe or healthy.','Say "...protects firefighters from heat."']]],
 'Aramid fiber in firefighter suits doesn’t melt or burn, so it protects firefighters from heat.','One synthetic material that helps people is...')
);
