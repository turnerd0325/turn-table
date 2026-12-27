/* ================= LIFE 6: SUN FACTORY (MS-LS1-6, LS1-7) =================
   "Run a sealed jar." A glass jar holds plants (and later snails) and a fixed amount of air.
   The student sets the controls (how many plants and snails, how many hours the lamp is on,
   how bright), PREDICTS the oxygen graph for the day (and answers a why-question), then runs
   24 or 72 hours. The jar animates: the lamp, O2 bubbles from leaves, CO2 from snails, a plant
   that grows or shrinks, gas gauges, a live O2 / CO2 graph and the reaction strip lighting up:
     photosynthesis  6 CO2 + 6 H2O + light -> C6H12O6 + 6 O2
     respiration     C6H12O6 + 6 O2 -> 6 CO2 + 6 H2O + energy
   A carbon ledger shows every carbon atom in the jar: in the air (CO2) or in the plant (sugar
   and body). The total never changes; the atoms are only rearranged (LS1-7).
   Misses name the misconception (plants respire too, mass comes from the air, light only
   powers photosynthesis, a sealed jar can run out of CO2).
   Pre/Post-Test (levels 2, 5, 8): one run, scored on the prediction, the why-answer and the goals. */

SUBJ_GAMES.life.push('sunfac');SUBJ_OF.sunfac='life';
Object.assign(ART.P,{leaf:'<path d="M5 19C4 10 10 4 20 4c0 10-6 16-15 15z"/><path d="M5 19 14 10"/>'});

const SF_K={photo:.5,presp:.25,snail:.5,snailO2:6};
/* hour-by-hour model. c = {plants,snails,hours,bright} */
function sfSim(L,c){
  let o2=L.o2,co2=L.co2,g=L.g,alive=c.snails>0,dead=null;const ser={o2:[o2],co2:[co2],g:[g]},ev=[];
  const H=L.days*24;
  for(let h=0;h<H;h++){
    const lit=(h%24)<c.hours;let ph=0;
    if(lit&&c.plants){ph=Math.min(c.plants*SF_K.photo*c.bright,co2/6);co2-=6*ph;o2+=6*ph;g+=ph;}
    let rs=Math.min(c.plants*SF_K.presp,g,o2/6);g-=rs;o2-=6*rs;co2+=6*rs;
    let sn=0;
    if(alive){const need=c.snails*SF_K.snail;
      if(o2<SF_K.snailO2){alive=false;dead={h,why:'o2'};}
      else if(g<need){alive=false;dead={h,why:'food'};}
      else{sn=need;g-=need;o2-=6*need;co2+=6*need;}}
    ser.o2.push(o2);ser.co2.push(co2);ser.g.push(g);ev.push({lit,ph,rs,sn});
  }
  return {ser,ev,alive,dead,o2,co2,g,grew:g-L.g};
}
/* shape of the O2 line, for the prediction */
function sfShape(v){
  const d=v.slice(1).map((x,i)=>x-v[i]),up=d.some(x=>x>.3),dn=d.some(x=>x<-.3);
  if(!up&&!dn)return 'flat';
  if(up&&!dn){const n=v.length,late=Math.abs(v[n-1]-v[Math.max(0,n-7)]);return late<.6&&v[n-1]-v[0]>2?'upflat':'up';}
  if(dn&&!up){const n=v.length,late=Math.abs(v[n-1]-v[Math.max(0,n-7)]);return late<.6&&v[0]-v[n-1]>2?'downflat':'down';}
  let seg=0,last=0;d.forEach(x=>{const s=x>.3?1:x<-.3?-1:0;if(s&&s!==last){seg++;last=s;}});
  return seg>2?'wave':d.find(x=>Math.abs(x)>.3)>0?'updown':'downup';
}
const SF_SHAPES={
  up:['Keeps rising',[.15,.3,.45,.6,.75,.9]],down:['Keeps falling',[.9,.75,.6,.45,.3,.15]],flat:['Stays flat',[.5,.5,.5,.5,.5,.5]],
  updown:['Rises, then falls',[.2,.45,.7,.62,.48,.34]],upflat:['Rises, then levels off',[.15,.45,.7,.78,.79,.79]],downflat:['Falls, then levels off',[.85,.55,.3,.22,.21,.21]],
  downup:['Falls, then rises',[.8,.55,.3,.38,.52,.66]],wave:['Up by day, down by night, again and again',[.3,.6,.35,.65,.4,.7]]
};
function sfGoalCheck(L,c,r){
  const G=L.goal||{},out=[];
  if(G.alive)out.push([r.alive,r.alive?'The snails survived.':r.dead.why==='o2'?`The snails ran out of oxygen at hour ${r.dead.h}. Snails breathe in O₂ all the time, day and night.`:`The snails ran out of food at hour ${r.dead.h}. They eat the plant’s sugar and body.`]);
  if(G.grow!=null)out.push([r.grew>=G.grow-1e-9,r.grew>=G.grow-1e-9?'The plant grew enough.':`The plant only gained ${sfN(r.grew)} sugar units. It needed ${G.grow}. A plant uses some of its own sugar for respiration all day and night.`]);
  if(G.stable!=null){const ok=Math.abs(r.o2-L.o2)<=G.stable;out.push([ok,ok?'Oxygen ended close to where it started: a balanced jar.':`Oxygen ended at ${sfN(r.o2)}, but it started at ${L.o2}. A balanced jar ends within ${G.stable} of the start.`]);}
  if(G.nogrowBelow!=null){const ok=r.g>=L.g-1e-9;out.push([ok,ok?'The plant didn’t shrink.':'The plant ended smaller than it started. The snails ate more than it made.']);}
  return out;
}
const sfN=v=>Math.round(v*10)/10;
/* best settings for the hint (smallest that works) */
function sfSolve(L){
  const R=(k,a,b)=>L.fix&&L.fix[k]!=null?[L.fix[k]]:Array.from({length:b-a+1},(_,i)=>a+i);
  for(const plants of R('plants',1,4))for(const snails of R('snails',0,3))for(const hh of R('hours',0,12).map(x=>L.fix&&L.fix.hours!=null?x:x*2))for(const bright of R('bright',1,3)){
    const c={plants,snails,hours:hh,bright},r=sfSim(L,c);if(sfGoalCheck(L,c,r).every(x=>x[0]))return c;}
  return null;
}

const SF_PACKS={0:'Light Makes Food',3:'Breathing Together',6:'Atom Accountant'};
const SF_LEVELS=[
  {name:'First light',days:1,o2:40,co2:60,g:6,fix:{plants:1,snails:0,bright:2},goal:{grow:3},shapes:['up','updown','down','flat'],
   story:'A seedling sits in a sealed jar with a lamp. Give it enough light to grow 3 sugar units by tomorrow.',
   intro:'Set the lamp, **predict the oxygen graph**, then run the day. Watch the reactions light up as the plant works.',
   clue:'The plant only makes sugar while the lamp is on, but it uses a little sugar every hour, day and night.',fact:'A leaf can make about 1 gram of sugar per hour for every square meter of leaf in bright sunlight.'},
  {name:'Lights out',days:1,o2:90,co2:20,g:14,fix:{plants:2,snails:0,hours:0,bright:1},shapes:['up','down','flat','updown'],
   q:{t:'Why does the oxygen do that?',o:[['resp','The plants still do cellular respiration, using O₂ to release energy from sugar.'],['none','Plants don’t use any gases in the dark, so nothing changes.'],['photo','The plants switch to doing photosynthesis faster in the dark, using up oxygen.'],['co2','Plants breathe in CO₂ and breathe out O₂ all the time.']],a:'resp',
     mis:{none:'Plants never stop living, so they never stop respiring. They use O₂ in the dark.',photo:'Photosynthesis needs light energy. In the dark it stops completely.',co2:'That’s only true while light powers photosynthesis. In the dark, plants take in O₂ and give off CO₂, just like animals.'}},
   story:'The jar is locked in a dark closet for a whole day. What happens to the oxygen?',
   clue:'Plants are alive, and every living cell needs energy all the time. How do cells get energy from sugar?',fact:'Plants respire around the clock. In daylight their photosynthesis is faster, so they give off more O₂ than they use.'},
  {name:'Running low',days:1,o2:30,co2:18,g:6,fix:{plants:3,snails:0,hours:24,bright:3},shapes:['up','upflat','updown','down'],
   q:{t:'Why does the graph look like that?',o:[['co2','The CO₂ ran out, so photosynthesis had nothing to build sugar from.'],['tired','The plants got tired after many hours and slowed down making oxygen.'],['full','The jar filled up with oxygen, so there was no room for any more.'],['water','The plants ran out of light energy from the lamp after a while.']],a:'co2',
     mis:{tired:'Plants don’t get tired; a reaction stops when an ingredient runs out.',full:'Gases don’t fill up like that. Something the plant needed ran out.',water:'The lamp was on all 24 hours. Check the CO₂ gauge.'}},
   story:'Three plants, a bright lamp all day, and a jar with very little CO₂. Predict the oxygen.',
   clue:'Photosynthesis needs CO₂, water and light. Which one is in short supply in this jar?',fact:'Greenhouse farmers often pump extra CO₂ into their greenhouses because it makes plants grow faster.'},
  {name:'Snail rescue',days:1,o2:24,co2:40,g:8,fix:{snails:1,bright:2},goal:{alive:true,nogrowBelow:true},shapes:['up','down','updown','flat'],
   story:'A snail is sealed in a jar with very little oxygen. Choose the plants and lamp hours to keep it alive, without letting it eat the plant down to nothing.',
   intro:'Now there’s a **snail**. Snails breathe O₂ and give off CO₂ every hour. They eat the plant’s sugar.',
   clue:'More plants and more light hours both make more oxygen and sugar. Night is the dangerous part.',fact:'In a sealed bottle garden, plants and animals can trade O₂ and CO₂ for years. One bottle garden in England was sealed in 1972 and still thrives.'},
  {name:'Night shift',days:1,o2:60,co2:60,g:20,fix:{plants:2,snails:1,hours:12,bright:2},shapes:['up','updown','down','downup'],
   q:{t:'What happens at night?',o:[['both','The plants and the snail all respire, using O₂ and releasing CO₂.'],['snail','Only the snail uses O₂; plants switch off at night.'],['plants','The plants make O₂ from the snail’s CO₂ all night.'],['nothing','Nothing changes, because gases in the jar only change in daylight.']],a:'both',
     mis:{snail:'Plants are alive at night too. They keep respiring and using O₂.',plants:'Making O₂ is photosynthesis, which needs light.',nothing:'Respiration never stops, so O₂ keeps dropping at night.'}},
   story:'Two plants and a snail share a jar. The lamp is on for 12 hours. Predict the day.',
   clue:'Day: photosynthesis is faster than all the respiration. Night: only respiration is left.',fact:'In a pond, oxygen is highest in the late afternoon and lowest just before sunrise, for exactly this reason.'},
  {name:'Balanced jar',days:1,o2:50,co2:90,g:16,fix:{snails:2,bright:2},goal:{alive:true,stable:3},shapes:['up','down','updown','flat'],
   story:'Two snails live here. Pick plants and lamp hours so the oxygen ends the day where it started: a balanced jar.',
   clue:'Balanced means all the O₂ made by photosynthesis in the day is used by respiration over the whole day.',fact:'Earth works like a giant jar: photosynthesis and respiration keep the air about 21% oxygen.'},
  {name:'Where did it come from?',days:1,o2:30,co2:60,g:4,fix:{plants:2,snails:0,hours:16,bright:3},goal:{grow:4},shapes:['up','updown','down','flat'],
   q:{t:'The plant gained mass. Where did most of its new carbon atoms come from?',o:[['air','The air: CO₂ molecules'],['soil','The soil, through the roots'],['water','The water the roots took in'],['light','The light energy']],a:'air',
     mis:{soil:'The jar has no carbon going in from the soil. Watch the carbon ledger: carbon moves from the air into the plant.',water:'Water (H₂O) has no carbon atoms at all. It gives hydrogen and the O₂ that is released.',light:'Light is energy, not matter. It powers the reaction but adds no atoms.'}},
   story:'A plant grows in a sealed jar. Watch the carbon ledger and track the atoms.',
   intro:'The **carbon ledger** counts every carbon atom in the jar: in the air as CO₂, or inside the plant as sugar and body.',
   clue:'Look at the formulas. Which ingredient of photosynthesis contains carbon (C)?',fact:'About 95% of a tree’s dry mass is built from CO₂ taken out of the air. Very little comes from the soil.'},
  {name:'Count the carbon',days:1,o2:40,co2:48,g:8,fix:{plants:2,snails:1,hours:14,bright:2},shapes:['up','updown','down','downup'],
   q:{t:'The jar starts with 96 carbon atoms (48 in CO₂ + 8 sugar × 6). How many will it have tomorrow?',o:[['same','96, the same'],['more','More than 96'],['less','Fewer than 96'],['zero','None; the snail ate them']],a:'same',
     mis:{more:'Photosynthesis can’t make new atoms. It only rearranges the carbon atoms from CO₂ into sugar.',less:'Respiration doesn’t destroy atoms. It turns sugar’s carbon back into CO₂.',zero:'The snail eats the carbon, then breathes it back out as CO₂. The atoms stay in the jar.'}},
   story:'Plants, a snail, a lamp. Count the carbon atoms before and after.',
   clue:'In a sealed jar, nothing gets in or out. Reactions only rearrange atoms.',fact:'Atoms are never created or destroyed in chemical reactions. Your body contains carbon atoms that were once in dinosaurs, trees and the air.'},
  {name:'Three-day mission',days:3,o2:30,co2:40,g:12,fix:{snails:2},goal:{alive:true,grow:1},shapes:['up','down','updown','wave'],
   story:'Keep two snails alive for 3 whole days AND let the plants grow at least 1 sugar unit.',
   clue:'Over a full day, photosynthesis has to beat all the respiration (plants and snails) with sugar to spare.',fact:'Astronauts have tested plants as life support. On the space station, plants are grown both for food and to study how they handle air.'}
];
SF_LEVELS.forEach(L=>{L.sol=L.goal?sfSolve(L):Object.assign({plants:1,snails:0,hours:0,bright:1},L.fix);});

/* ---- drawing ---- */
function sfPlant(x,y,g,k){
  const s=Math.max(.45,Math.min(1.5,.42+g*.07)),leaves=Math.max(2,Math.min(9,Math.round(2+g*.5)));
  let t=`<g transform="translate(${x} ${y}) scale(${s.toFixed(2)})" class="sfplant">`;
  t+=`<path d="M0 0 C-2 -30 2 -60 0 -92" stroke="#2f7a2f" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  for(let i=0;i<leaves;i++){const yy=-14-i*9,side=i%2?1:-1,rot=side*(32+i*3);
    t+=`<g transform="translate(0 ${yy}) rotate(${rot})"><path d="M0 0 C8 -10 26 -10 34 0 C26 8 8 8 0 0Z" fill="${i%3?'#4fb84f':'#3fa63f'}" stroke="#2a7a2a" stroke-width="1.2" transform="${side<0?'scale(-1 1)':''}"/><path d="M0 0 L30 0" stroke="#2a7a2a" stroke-width="1" transform="${side<0?'scale(-1 1)':''}"/></g>`;}
  t+=`<circle cx="0" cy="-96" r="7" fill="#57c35a"/></g>`;return t;
}
function sfSnail(x,y,k,dead){
  return `<g transform="translate(${x} ${y})"><g class="sfsnail${dead?' dead':''}"><path d="M-22 0 C-22 -6 -6 -8 14 -6 L24 -14 M22 -6 L28 -12" stroke="#c9a07a" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M-24 0 H22 Q26 0 24 -6 L-22 -6Z" fill="#d9b48a" stroke="#8a6a4a" stroke-width="1.5"/>
    <circle cx="-4" cy="-16" r="13" fill="#b5651d" stroke="#6a3a10" stroke-width="2"/><path d="M-4 -16 m0 -9 a9 9 0 1 1 -8 6 a6 6 0 1 1 6 -2 a3 3 0 1 1 -2 1" fill="none" stroke="#e8a060" stroke-width="2"/>
    <circle cx="28" cy="-13" r="1.8" fill="#12283b"/><circle cx="24" cy="-15" r="1.6" fill="#12283b"/>${dead?'<path d="M18 -4 l6 -6 M18 -10 l6 6" stroke="#e03a3a" stroke-width="2"/>':''}</g></g>`;
}
function sfJar(L,c,st){
  const night=st&&!st.lit,lampOn=st?st.lit:c.hours>0,pl=c.plants,sn=c.snails;
  let t=`<defs><linearGradient id="sfDay" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${night?'#1a2450':'#dff0ff'}"/><stop offset="1" stop-color="${night?'#2c3a6a':'#f6fbff'}"/></linearGradient>
    <linearGradient id="sfGlass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".15" stop-color="#fff" stop-opacity=".08"/><stop offset=".85" stop-color="#fff" stop-opacity=".04"/><stop offset="1" stop-color="#fff" stop-opacity=".4"/></linearGradient>
    <radialGradient id="sfLamp"><stop offset="0" stop-color="#fff6b8" stop-opacity=".95"/><stop offset="1" stop-color="#ffd24a" stop-opacity="0"/></radialGradient></defs>
    <rect width="460" height="380" rx="16" fill="url(#sfDay)" class="sfbg"/>`;
  if(night)for(let i=0;i<14;i++){const x=(i*61)%440+10,y=(i*37)%120+12;t+=`<circle cx="${x}" cy="${y}" r="1.4" fill="#fff" opacity=".7"/>`;}
  t+=`<g transform="translate(230 18)"><rect x="-40" y="-6" width="80" height="14" rx="5" fill="#3a4258"/><path d="M-30 8 h60 l-12 16 h-36z" fill="${lampOn?'#ffe27a':'#6a7590'}" stroke="#2a3248" stroke-width="2"/></g>`;
  if(lampOn)t+=`<path d="M200 42 L100 300 H360 L260 42Z" fill="url(#sfLamp)" opacity=".55" class="sfbeam"/>`;
  /* jar */
  t+=`<rect x="98" y="70" width="264" height="290" rx="28" fill="#eaf6ff" fill-opacity=".22" stroke="#9fc6e8" stroke-width="5"/>
    <rect x="118" y="54" width="224" height="24" rx="6" fill="#b8c6d8" stroke="#7a8aa8" stroke-width="3"/>
    <path d="M104 300 Q230 284 356 300 V332 Q356 356 330 356 H130 Q104 356 104 332Z" fill="#6a4a2a"/><path d="M104 300 Q230 284 356 300" fill="none" stroke="#8a6a4a" stroke-width="4"/>
`;
  if(st&&st.ph>0)for(let i=0;i<7;i++)t+=`<circle cx="${140+(i*53+st.h*17)%180}" cy="${200+(i*29)%70}" r="${3+i%3}" class="sfb o2" style="animation-delay:${-(i*.13).toFixed(2)}s"/>`;
  if(st&&(st.rs>0||st.sn>0))for(let i=0;i<4;i++)t+=`<circle cx="${150+(i*61+st.h*23)%170}" cy="${290-(i*13)%30}" r="3" class="sfb co2" style="animation-delay:${-(i*.2).toFixed(2)}s"/>`;
  const pos=[[230],[190,272],[160,230,300],[148,204,260,316]][Math.max(0,pl-1)]||[];
  pos.forEach((x,i)=>{t+=sfPlant(x,298,(st?st.g:L.g)/Math.max(1,pl),i);});
  const sp=[[300],[290,170],[300,190,140]][Math.max(0,sn-1)]||[];
  sp.slice(0,sn).forEach((x,i)=>{t+=sfSnail(x,318+(i%2)*10,i,st&&st.dead);});
  t+=`<rect x="98" y="70" width="264" height="290" rx="28" fill="url(#sfGlass)"/>`;
  /* gauges */
  const gauge=(x,lab,v,mx,col)=>`<g transform="translate(${x} 200)"><rect x="-16" y="-110" width="32" height="150" rx="16" fill="#fff" stroke="#9aaccc" stroke-width="2"/>
    <rect x="-11" y="${35-Math.min(1,v/mx)*140}" width="22" height="${Math.min(1,v/mx)*140}" rx="11" fill="${col}" class="sfgfill"/>
    <text y="62" text-anchor="middle" font-size="13" font-weight="900" fill="${night?'#fff':'#12283b'}">${lab}</text><text y="78" text-anchor="middle" font-size="12" font-weight="800" fill="${night?'#cfe':'#3a4660'}">${Math.round(v)}</text></g>`;
  const o2=st?st.o2:L.o2,co2=st?st.co2:L.co2;
  t+=gauge(46,'O₂',o2,100,'#2f9be0')+gauge(414,'CO₂',co2,100,'#8a96a8');
  /* clock */
  const hr=st?st.h:0,end=hr>=L.days*24;t+=`<g transform="translate(230 374)"><text text-anchor="middle" font-size="13" font-weight="900" fill="${night?'#fff':'#12283b'}">${end?'End of '+(L.days>1?'day '+L.days:'the day'):(L.days>1?'Day '+(Math.floor(hr/24)+1)+' · ':'')+'Hour '+hr%24}${st&&!end?(st.lit?' · lamp ON':' · lamp off'):''}</text></g>`;
  return t;
}
function sfLedger(L,co2,g){
  const air=Math.round(co2),pl=Math.round(g*6),tot=air+pl||1;
  return h('div',{class:'sfledger'},h('div',{class:'sfledt'},h('b',null,'Carbon ledger'),h('small',null,`${air+pl} carbon atoms in the jar`)),
    h('div',{class:'sfbar'},h('span',{class:'air',style:`width:${air/tot*100}%`,title:`air (CO₂): ${air}`},air?(air/tot>=.4?`air (CO₂): ${air}`:air/tot>=.18?`CO₂ ${air}`:`${air}`):''),h('span',{class:'pl',style:`width:${pl/tot*100}%`,title:`plant (sugar & body): ${pl}`},pl?(pl/tot>=.55?`plant (sugar & body): ${pl}`:pl/tot>=.2?`plant ${pl}`:`${pl}`):'')));
}
function sfEq(st){
  return h('div',{class:'sfeq'},
    h('div',{class:'sfe'+(st&&st.ph>0?' on':''),'data-k':'p'},h('b',null,'Photosynthesis'),' 6 CO₂ + 6 H₂O + ',h('i',null,'light'),' → C₆H₁₂O₆ + 6 O₂'),
    h('div',{class:'sfe r'+(st&&(st.rs>0||st.sn>0)?' on':''),'data-k':'r'},h('b',null,'Respiration'),' C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O + ',h('i',null,'energy')));
}
function sfMain(G){
  const S=G.st,L=G.L,c=S.c,st=S.live;
  const svg=ngSvg(460,390,sfJar(L,c,st),'ngsvg sfjar','Sealed jar with plants'+(c.snails?' and snails':'')+' under a lamp');
  const ser=S.ser||{o2:[L.o2],co2:[L.co2]},H=L.days*24,mx=Math.max(100,...ser.o2,...ser.co2);
  const pad=a=>a.map(v=>v/mx);
  const ch=h('div',{class:'sfchart'},h('div',{class:'sfcht'},h('b',null,'Gas in the jar'),h('small',null,`over ${H} hours`)),
    S.ser?ngChart([{name:'O₂',color:'#2f9be0',vals:pad(ser.o2)},{name:'CO₂',color:'#8a96a8',vals:pad(ser.co2),dash:true}],{w:430,h:178,xlab:`Hours (0 → ${H})`,ylab:'Amount',label:'Oxygen and carbon dioxide over time'})
      :h('div',{class:'sfwait'},'The graph draws here when you run the jar.'));
  return h('div',{class:'sfmain'},h('div',{class:'sfleft'},svg),h('div',{class:'sfright'},ch,sfLedger(L,st?st.co2:L.co2,st?st.g:L.g),sfEq(st),S.msg?h('div',{class:'ppmsg sfmsg '+S.msg[0]},...S.msg[1]):null));
}

/* ---- side panel ---- */
function sfSide(G){
  const S=G.st,L=G.L,c=S.c,lock=S.busy||G.done,F=L.fix||{};
  const step=(k,lab,a,b,ic)=>{const fixed=F[k]!=null;return h('div',{class:'sfctl'+(fixed?' fixed':'')},h('span',{class:'sfcl'},ic,lab),
    fixed?h('b',{class:'sfval'},c[k]):h('span',{class:'sfstep'},ngBtn('−',()=>{if(c[k]>a){c[k]--;sfDirty(S);ngRender();}},'ghost sm',{disabled:lock||c[k]<=a,'aria-label':'Fewer '+lab}),h('b',{class:'sfval'},c[k]),ngBtn('+',()=>{if(c[k]<b){c[k]++;sfDirty(S);ngRender();}},'ghost sm',{disabled:lock||c[k]>=b,'aria-label':'More '+lab})));};
  const hrs=F.hours!=null?h('div',{class:'sfctl fixed'},h('span',{class:'sfcl'},I('bulb'),'Lamp hours / day'),h('b',{class:'sfval'},c.hours)):
    h('div',{class:'sfctl sfhr'},h('span',{class:'sfcl'},I('bulb'),'Lamp hours / day ',h('b',null,c.hours)),
      h('input',{type:'range',min:0,max:24,step:2,value:c.hours,disabled:lock,'aria-label':'Lamp hours per day',oninput:e=>{c.hours=+e.target.value;sfDirty(S);ngRender();}}),
      h('div',{class:'sfday'},...Array.from({length:12},(_,i)=>h('i',{class:i*2<c.hours?'on':''}))));
  const goals=[];const Gl=L.goal||{};
  if(Gl.alive)goals.push('Keep the snail'+(F.snails>1?'s':'')+` alive for ${L.days*24} hours`);
  if(Gl.grow!=null)goals.push(`Plants gain at least ${Gl.grow} sugar unit${Gl.grow>1?'s':''}`);
  if(Gl.nogrowBelow)goals.push('Plants must not shrink');
  if(Gl.stable!=null)goals.push(`O₂ ends within ${Gl.stable} of where it started (${L.o2})`);
  if(!goals.length)goals.push('Predict what happens, then run it');
  const shp=h('div',{class:'sfshapes',role:'group','aria-label':'Predict the oxygen graph'},...ngMix(L.shapes).map(k=>{const [n,v]=SF_SHAPES[k],on=S.pred===k,mk=S.mark&&S.mark.shape;
    return h('button',{type:'button',class:'sfsh'+(on?' on':'')+(mk&&on?' '+(mk===k?'ok':'no'):'')+(mk&&!on&&mk===k&&S.reveal?' ok':''),disabled:lock,'aria-pressed':on?'true':'false',onclick:()=>{S.pred=k;S.mark=null;S.msg=null;ngRender();}},
      svgEl(`<svg viewBox="0 0 60 30" width="60" height="30" aria-hidden="true"><path d="M2 28H58M2 2V28" stroke="#b6c3da" stroke-width="1.5"/><polyline points="${v.map((y,i)=>`${4+i*10.4},${27-y*24}`).join(' ')}" fill="none" stroke="#2f9be0" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/></svg>`),h('small',null,n));}));
  const q=L.q?h('div',{class:'sfq'},h('b',null,L.q.t),ngChoices(S.qo.map(([v,t])=>[v,t]),S.ans,v=>{S.ans=v;S.mark=null;S.msg=null;ngRender();},{cls:'col',locked:lock,label:L.q.t,mark:S.mark&&S.mark.q?{[S.ans]:S.mark.q==='ok'?'ok':'no'}:null})):null;
  const ready=S.pred&&(!L.q||S.ans);
  return [
    h('div',{class:'wjmis sfgoal'},h('span',{class:'wjmk g'},'GOAL'),h('ul',null,...goals.map(x=>h('li',null,x)))),
    h('div',{class:'sfctls'},step('plants','Plants',1,4,I('leaf')),step('snails','Snails',0,3,I('paw')),hrs,step('bright','Brightness',1,3,I('bulb'))),
    h('div',{class:'osl'},h('span',{class:'stepchip'},'P'),'Predict the O₂ line',h('small',null,'Pick the graph shape')),shp,q,
    ngBtn([I('play'),S.busy?' Running…':` Run ${L.days>1?L.days+' days':'the day'}`],sfRun,'good',{disabled:lock||!ready,style:'width:100%;font-size:17px'})
  ];
}
function sfDirty(S){S.ser=null;S.live=null;S.mark=null;S.msg=null;}

async function sfRun(){
  const S=G.st,L=G.L;if(S.busy||G.done||!S.pred||(L.q&&!S.ans))return;
  const c=Object.assign({},S.c),r=sfSim(L,c),shape=sfShape(r.ser.o2),goals=sfGoalCheck(L,c,r);
  const shapeOk=S.pred===shape,qOk=!L.q||S.ans===L.q.a,goalOk=goals.every(x=>x[0]);
  if(ngT()){const parts=[shapeOk,...(L.q?[qOk]:[]),...goals.map(x=>x[0])];return ngTDone(parts.filter(Boolean).length/parts.length);}
  S.busy=true;S.msg=null;S.mark=null;ngRender();
  const key=G.key,lvl=G.i,alive=()=>G&&G.key===key&&G.i===lvl&&S===G.st,H=L.days*24,still=Art.reduced();
  const frame=h=>{const e=r.ev[Math.max(0,h-1)]||{};const deadNow=r.dead&&h>r.dead.h;
    S.live={h,o2:r.ser.o2[h],co2:r.ser.co2[h],g:r.ser.g[h],lit:h<H&&(h%24)<c.hours,ph:e.ph,rs:e.rs,sn:e.sn,dead:deadNow};
    S.ser={o2:r.ser.o2.slice(0,h+1),co2:r.ser.co2.slice(0,h+1)};ngRender();
  };
  if(still)frame(H);
  else{const per=L.days>1?110:230;for(let hh=0;hh<=H;hh++){if(!alive())return;frame(hh);await new Promise(res=>setTimeout(res,per));}}
  if(!alive())return;
  S.busy=false;S.live=Object.assign({},S.live,{lit:false,ph:0,rs:0,sn:0});S.reveal=true;
  S.mark={shape,q:L.q?(qOk?'ok':'no'):null};
  const lines=[];
  if(!shapeOk)lines.push(h('div',null,'✗ ',h('b',null,'Prediction: '),`you picked “${SF_SHAPES[S.pred][0]}”, but the O₂ line was “${SF_SHAPES[shape][0]}”. `,sfWhyShape(shape)));
  if(L.q&&!qOk)lines.push(h('div',null,'✗ ',h('b',null,'Why: '),...ngRich(L.q.mis[S.ans]||'Not quite.')));
  goals.forEach(([ok,m])=>lines.push(h('div',null,ok?'✓ ':'✗ ',...ngRich(m))));
  if(shapeOk&&qOk&&goalOk){
    G.tries++;const st=ngStars(G.miss,0,1);G.detail={mistakes:G.miss,plants:c.plants,snails:c.snails,hours:c.hours};
    S.msg=['ok',[h('div',null,'✓ ',h('b',null,'Prediction right! '),sfWhyShape(shape)),...lines.filter((x,i)=>true)]];
    fx.pop({icon:'leaf',text:'Jar complete!',kind:'great'});ngRender();
    ngWin(st,[`Prediction right${L.q?' and explained':''}${L.goal?', goals met':''}. `,G.miss?`${G.miss} mistake${G.miss>1?'s':''} along the way.`:'No mistakes!']);return;}
  G.tries++;G.miss++;S.msg=['no',lines];fx.pop({icon:'leaf',text:'Not quite. Read why.',kind:'oops'});ngRender();
  ngSay(!shapeOk?'Compare your prediction to the real graph. What was happening in the light and in the dark?':!qOk?'Look at the reaction strip and the carbon ledger, then rethink your answer.':'Change the settings and try again. The graph shows what went wrong.','alert');
}
function sfWhyShape(k){return {up:'Photosynthesis made more O₂ than respiration used, the whole time.',down:'With no light, only respiration happened, so O₂ was used up and CO₂ built up.',flat:'O₂ made and O₂ used were equal.',
  updown:'In the light, photosynthesis added O₂. In the dark, respiration used it.',upflat:'O₂ rose until the CO₂ ran out. With no CO₂, photosynthesis stopped.',downflat:'O₂ fell until respiration had nothing left to use.',
  downup:'O₂ fell first, then the light came on and photosynthesis pushed it back up.',wave:'Every day the light drove O₂ up, and every night respiration pulled it down.'}[k];}
function sfBubbles(kind){
  const S=G.st;const svg=$('ngMain').querySelector('.sfjar');if(!svg)return;const g=svg.querySelector('.sfbub');if(!g)return;
  for(let i=0;i<3;i++){const b=document.createElementNS(WJ_NS,'circle');const x=kind==='o2'?140+Math.random()*180:150+Math.random()*170,y=kind==='o2'?250-Math.random()*60:310;
    b.setAttribute('cx',x);b.setAttribute('cy',y);b.setAttribute('r',kind==='o2'?4:3.4);b.setAttribute('class','sfb '+kind);g.append(b);setTimeout(()=>b.remove(),1200);}
}

ngDef({key:'sunfac',name:'Sun Factory',ic:'leaf',std:'MS-LS1-6 · LS1-7',subj:'life',cap3:true,wide:true,winDelay:900,
  short:'Run a sealed jar of plants and snails. Predict the oxygen, then watch photosynthesis and respiration trade atoms.',
  menuDesc:'Set the plants, snails and lamp in a sealed jar. Predict the oxygen graph, then run the day and watch photosynthesis and respiration rearrange every carbon atom.',
  intro:'You run a sealed jar. Set the controls, **predict the oxygen graph**, then run the day. Plants make sugar and O₂ in the light; everything alive respires all the time. Keep the snails alive, grow the plants and track every carbon atom.',
  how:['**Set the controls**: plants, snails, lamp hours and brightness (gray ones are locked for that level).','**Predict** the shape of the O₂ line, and answer the why-question if there is one.','Press **Run** and watch the jar, the graph and the carbon ledger. A wrong prediction or missed goal is a mistake. No mistakes earns 3 stars.'],
  levels:SF_LEVELS,packs:SF_PACKS,
  cheer:['Photosynthesis pro!','Atom accountant!','Balanced!'],
  thumb:()=>ngWrap('sf','#155c34',`<rect width="320" height="180" fill="#dff0ff"/><path d="M130 6 L80 170 H240 L190 6Z" fill="#fff6b8" opacity=".5"/><rect x="86" y="40" width="148" height="134" rx="18" fill="#eaf6ff" fill-opacity=".4" stroke="#9fc6e8" stroke-width="4"/>
    <path d="M90 140 Q160 132 230 140 V160 Q230 170 214 170 H106 Q90 170 90 160Z" fill="#6a4a2a"/>${sfPlant(130,140,9)}${sfPlant(186,140,7)}<g transform="scale(.9) translate(30 0)">${sfSnail(200,170)}</g>
    <circle cx="150" cy="80" r="4" fill="#2f9be0"/><circle cx="170" cy="64" r="3" fill="#2f9be0"/><circle cx="196" cy="90" r="3.5" fill="#2f9be0"/><text x="262" y="60" font-size="18" font-weight="900" fill="#2f9be0" font-family="Fredoka,system-ui">O₂</text><text x="22" y="60" font-size="16" font-weight="900" fill="#6a7590" font-family="Fredoka,system-ui">CO₂</text>`),
  mini:L=>h('span',{class:'wjmini'},I('leaf'),L.fix&&L.fix.snails?I('paw'):null,L.days>1?h('small',null,L.days+' days'):null),
  start(G){const L=G.L,mix=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
    G.st={c:Object.assign({plants:1,snails:0,hours:12,bright:2},L.fix),pred:null,ans:null,qo:L.q?mix(L.q.o):[],ser:null,live:null,busy:false,msg:null,mark:null};},
  hud(G){return {label:'Mistakes',val:G.miss,target:'3 ★ = prediction and goals right on the first run'};},
  render(G,main,side){
    ngRC(main,sfMain(G));ngRC(side,...sfSide(G));
    const S=G.st;if(!S.msg&&!S.busy&&!G.done){if(!S.pred)ngSay('**Step 1:** Set the controls. **Step 2:** Tap the graph shape you predict for the O₂ line.',null,'.sfshapes');else if(G.L.q&&!S.ans)ngSay('**Step 3:** Answer the why-question below the graphs.',null,'.sfq');else ngSay('**Step 4:** Press **Run** and watch the jar, the graph and the carbon ledger.',null,'#ngSide .btn.good');}
  },
  hints(G){const L=G.L,s=L.sol;
    return [L.clue,'In light: photosynthesis (CO₂ + H₂O → sugar + O₂) and respiration both happen. In the dark: only respiration (sugar + O₂ → CO₂ + H₂O). Every plant and snail respires all the time.',
      `${L.q?'Why: **'+L.q.o.find(o=>o[0]===L.q.a)[1]+'** ':''}${s&&L.goal?`Settings that work: ${s.plants} plant${s.plants>1?'s':''}, ${s.hours} lamp hours, brightness ${s.bright}. `:''}The O₂ line will **${SF_SHAPES[sfShape(sfSim(L,s||Object.assign({plants:1,snails:0,hours:0,bright:1},L.fix)).ser.o2)][0].toLowerCase()}**.`];},
  onHint(G){}
});

SC_BANK.push(
SQ('sf1','sunfac','What do plants need for photosynthesis, and what do they make?',[
 [['carbon dioxide','co2','co₂'],'You named carbon dioxide. Good!',['Which gas do plants take in from the air?','Carbon dioxide.','Use "carbon dioxide."']],
 [['water','h2o'],'You named water. Good!',['What liquid do plants need?','Water.','Use the word "water."']],
 [['light','sun*'],'You named light. Great!',['What energy source powers photosynthesis?','Light from the Sun.','Use the word "light."']],
 [['sugar','glucose','food'],'You said they make sugar. Excellent!',['What food do plants make?','Sugar (glucose).','Say "...to make sugar..."']]],
 'Plants use carbon dioxide, water and light energy to make sugar and oxygen.','Photosynthesis uses...'),
SQ('sf2','sunfac','Why does oxygen in a sealed jar with a plant go down at night?',[
 [['respir*','breath*'],'You named respiration. Good!',['What process do plants still do in the dark?','Cellular respiration.','Use the word "respiration."']],
 [['dark','night','light','photosynthes*','stop*'],'You explained that photosynthesis stops. Great!',['What happens to photosynthesis at night?','It stops because there is no light.','Say "...photosynthesis stops without light."']]],
 'At night photosynthesis stops without light, but the plant keeps doing respiration and uses up oxygen.','At night the oxygen goes down because...'),
SQ('sf3','sunfac','Where does most of a plant’s mass come from?',[
 [['carbon dioxide','co2','co₂','air'],'You said carbon dioxide from the air. Excellent!',['Which ingredient of photosynthesis has carbon atoms?','Carbon dioxide from the air.','Say "...from carbon dioxide in the air."']],
 [['rearrang*','sugar','glucose','photosynthes*','atom*','build*','made','turn*'],'You explained it becomes sugar. Great!',['What does the plant turn that CO₂ into?','Sugar, by rearranging the atoms.','Say "...which photosynthesis rearranges into sugar."']]],
 'Most of a plant’s mass comes from carbon dioxide in the air, which photosynthesis rearranges into sugar.','Most of a plant’s mass comes from...')
);
