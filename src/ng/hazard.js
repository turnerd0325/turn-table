/* ================= EARTH 8: HAZARD HQ (MS-ESS3-2) =================
   "Read the past to get ready for the next one." A hazard operations center, three kinds of level:

   FORECAST: hazard history maps and records (floods by zone, hurricanes by month, earthquake
     epicenters along a fault). Students PREDICT where or when the next event is most likely, then
     act on it: site a school, place a weather buoy, place seismometers. The data decides.
   WARN: early-warning technology. Place a tsunami buoy or a quake sensor and PREDICT the warning
     time from distance and wave speed; read a volcano's earthquakes, swelling and gas and pick the
     alert level. The waves run across the board so students see the head start.
   PROTECT: defenses on a budget for a river town, a school and a hurricane coast. Each goal has a
     bar to clear; PREDICT the damage, run the storm or quake, and see what each choice did.

   Pre/Post-Test (levels 2, 5, 8): one try, scored on the choices and the prediction. No timers. */

SUBJ_GAMES.earth.push('hazard');SUBJ_OF.hazard='earth';

const HZ_W=760,HZ_H=420;
const hzMoney=n=>n>=1e6?'$'+(n/1e6).toLocaleString('en-US',{maximumFractionDigits:1})+'M':'$'+n.toLocaleString('en-US');

/* ---------------- levels ---------------- */
const HZ_ZONES=[
  {id:'A',n:'Hilltop',x:90,y:80,w:170,h:110,el:120,road:true},{id:'B',n:'Hillside',x:280,y:70,w:170,h:100,el:60},{id:'G',n:'Ridge',x:470,y:70,w:200,h:100,el:90},
  {id:'C',n:'Town center',x:90,y:200,w:190,h:90,el:12},{id:'F',n:'Old mill',x:300,y:190,w:150,h:90,el:10},{id:'E',n:'Farm fields',x:470,y:190,w:200,h:90,el:6},
  {id:'D',n:'Riverbank',x:90,y:310,w:330,h:80,el:4},{id:'H',n:'Marsh',x:440,y:300,w:230,h:90,el:2}];
const HZ_LEVELS=[
  /* Pack 1: Forecast from the record */
  {name:'Flood history',kind:'flood',floods:{A:0,B:1,G:0,C:3,F:4,E:6,D:9,H:11},
   q:{t:'Where will the next big flood most likely hit?',o:[['H','Marsh'],['D','Riverbank'],['C','Town center'],['A','Hilltop']]},ans:'H',
   story:'The valley’s flood records go back 50 years. Predict where the next flood will hit, then choose a safe spot for the new school.',
   clue:'Low ground near the river floods most. Past floods are the best guide to future ones.',
   fact:'Flood maps used by towns are made from past floods and land height. Most flood damage happens in places that flooded before.'},
  {name:'Hurricane season',kind:'season',months:[['Jun',1],['Jul',3],['Aug',10],['Sep',24],['Oct',8],['Nov',2]],
   q:{t:'Which month needs the most hurricane readiness?',o:[['Aug','August'],['Sep','September'],['Oct','October'],['Jun','June']]},ans:'Sep',
   buoys:{n:{n:'North, near the shore',s:'buoy near the shore',warn:6},se:{n:'Southeast, far out at sea',s:'southeast buoy',warn:48},w:{n:'West, inland',s:'inland sensor',warn:0}},bans:'se',
   story:'Here are 50 years of hurricanes that hit this coast, by month. Storms here usually come from the southeast. Predict the riskiest month and place one weather buoy for the earliest warning.',
   clue:'Read the tallest bar. Then think: where do the storms come from?',
   fact:'Atlantic hurricane season runs June to November, and it peaks around September 10, when the ocean is warmest.'},
  {name:'Fault line',kind:'fault',pick:3,
   q:{t:'Where will the next big earthquake most likely be?',o:[['fault','Somewhere along the fault'],['last','Exactly where the last one hit'],['random','Anywhere, at random'],['far','Far from the fault']]},ans:'fault',
   story:'The dots are 30 years of earthquakes. Predict where the next big one will be, then place 3 seismometers where they will catch it.',
   clue:'Earthquakes happen where rocks slip along a fault. Look at the pattern of dots.',
   fact:'Scientists can say where earthquakes are likely, along known faults, but not the exact day. That’s why sensors and building codes matter.'},
  /* Pack 2: Warning technology */
  {name:'Tsunami warning',kind:'tsunami',dist:900,speed:700,need:30,
   spots:{shore:{n:'Tide gauge on the beach',d:0},near:{n:'Buoy 100 km out',d:100},mid:{n:'Buoy 400 km out',d:400},far:{n:'Buoy 800 km out',d:800}},
   story:'An undersea earthquake strikes 900 km offshore. Its tsunami crosses the deep ocean at about 700 km/h. Place a sensor, then predict how many minutes of warning the town gets.',
   clue:'The warning starts when the wave passes the sensor. Minutes = distance from sensor to shore ÷ 700 km/h × 60.',
   fact:'DART buoys sit on the deep sea floor and sense a tsunami passing overhead, giving coasts hours of warning across the Pacific.'},
  {name:'Volcano watch',kind:'volcano',weeks:['Week 1','Week 2','Week 3','Week 4'],quakes:[3,9,24,60],swell:[1,4,12,30],gas:[200,350,900,2400],
   q:{t:'Which alert level should the town set?',o:[['red','Red: evacuate the valley now'],['orange','Orange: get ready, eruption possible soon'],['yellow','Yellow: watch the data'],['green','Green: nothing to worry about']]},ans:['red','orange'],
   q2:{t:'Which signals point to an eruption?',o:[['all','All three are rising together'],['quakes','Only the earthquakes'],['none','None. Volcanoes give no signs']]},ans2:'all',
   story:'Three sensors watch the volcano: small earthquakes, ground swelling and gas. Read 4 weeks of data and set the alert level.',
   clue:'Magma rising pushes up the ground, cracks the rock (small quakes) and lets gas escape. Watch for all three rising.',
   fact:'Before Mount Pinatubo erupted in 1991, rising quakes, swelling and gas let scientists evacuate about 60,000 people in time.'},
  {name:'Quake early warning',kind:'quake',dist:70,p:6,s:3.5,proc:5,need:10,
   spots:{s10:{n:'Sensor 10 km from the fault',d:10},s40:{n:'Sensor 40 km away',d:40},s70:{n:'Sensor in the city',d:70}},
   story:'A fault lies 70 km from the city. Fast P waves (6 km/s) reach sensors first; the shaking S waves (3.5 km/s) come later. Place a sensor and predict the seconds of warning.',
   clue:'Warning = when the S waves reach the city − when the sensor detects the P wave − 5 seconds to send the alert.',
   fact:'ShakeAlert warns people on the U.S. West Coast seconds before shaking arrives. Even 10 seconds is enough to drop, cover and hold on.'},
  /* Pack 3: Protect the town */
  {name:'River town floods',kind:'plan',metric:'Homes flooded in a 100-year flood',out:v=>v+' homes flooded',goalTxt:'25 or fewer',base:110,goal:25,max:120,budget:11000000,need:'siren',
   acts:{levee:{n:'Build a levee',short:'Levee',d:'An earth wall that holds the river back.',cost:6000000,fx:-55},
     wet:{n:'Restore the upstream wetland',short:'Wetland',d:'Soaks up floodwater like a sponge.',cost:3000000,fx:-30},
     raise:{n:'Raise riverbank homes',short:'Raising homes',d:'Lift houses up on tall posts.',cost:4000000,fx:-35},
     buy:{n:'Buy out the riverbank homes',short:'Buyouts',d:'Families move to higher ground.',cost:5000000,fx:-45},
     siren:{n:'Sirens and an evacuation plan',short:'Sirens',d:'Warns people. Doesn’t keep water out.',cost:500000,fx:0}},
   story:'A 100-year flood would reach 110 homes. Get it to 25 or fewer AND make sure people get warned. You have $11 million.',
   clue:'Some defenses keep water out of homes. One keeps people safe even when water gets in. You need both.',
   fact:'A “100-year flood” has a 1% chance each year, so over 30 years there’s about a 1 in 4 chance of one.'},
  {name:'Quake-ready school',kind:'plan',metric:'Building damage in a big quake (%)',out:v=>v+'% damage',goalTxt:'25% or less',base:70,goal:25,max:80,budget:4600000,need:'drill',floor:5,
   acts:{iso:{n:'Base isolators',short:'Base isolators',d:'Pads let the ground move under the school.',cost:3000000,fx:-40},
     brace:{n:'Steel cross-bracing',short:'Cross-bracing',d:'Diagonal braces stop walls leaning.',cost:1500000,fx:-25},
     bolt:{n:'Bolt shelves and lights',short:'Bolting shelves',d:'Heavy things can’t fall on people.',cost:100000,fx:-5},
     drill:{n:'Drop-cover-hold drills',short:'Drills',d:'Students practice twice a year.',cost:0,fx:0},
     glass:{n:'A new glass entrance',short:'Glass entrance',d:'A bright, modern front for the school.',cost:800000,fx:10}},
   story:'The school is 70% likely to be badly damaged in a big quake. Get damage to 25% or less, and train the students. You have $4.6 million.',
   clue:'Some fixes protect the building. Practice protects the people inside it.',
   fact:'Base isolators let buildings ride out shaking. Many hospitals and schools near faults use them.'},
  {name:'Hurricane coast',kind:'plan',metric:'Homes damaged',out:v=>v+' homes damaged',goalTxt:'30 or fewer',base:100,goal:30,max:110,budget:10000000,need:'evac',
   metric2:{k:'hab',n:'Beach and marsh habitat',base:60,goal:50},
   acts:{wall:{n:'Concrete seawall',short:'Seawall',d:'Blocks waves, but the beach washes away.',cost:8000000,fx:-45,hab:-40},
     dune:{n:'Restore dunes and marsh',short:'Dunes and marsh',d:'Plants hold sand; marsh slows the surge.',cost:4000000,fx:-35,hab:20},
     code:{n:'Stronger building code',short:'Building code',d:'Strapped roofs, shutters, raised homes.',cost:3000000,fx:-25},
     sand:{n:'Pump sand onto the beach',short:'Beach sand',d:'A wider beach takes some wave energy.',cost:2000000,fx:-10,hab:5},
     evac:{n:'Evacuation routes and drills',short:'Evacuation routes',d:'People know when and how to leave.',cost:1000000,fx:0}},
   story:'A strong hurricane would damage 100 homes. Get it to 30 or fewer, keep at least 50 habitat points, and plan the evacuation. You have $10 million.',
   clue:'Some defenses protect homes but destroy the beach. Natural defenses can do both.',
   fact:'Healthy dunes and marshes absorb storm surge. After Hurricane Sandy, towns with wide dunes had much less damage.'}
];
const HZ_PACKS={0:'Forecast from the record · ESS3-2',3:'Warning technology · ESS3-2',6:'Protect the town · ESS3-2'};

/* ---------------- models ---------------- */
const hzTsu=(L,k)=>Math.round(L.spots[k].d/L.speed*60);
const hzQk=(L,k)=>Math.round((L.dist/L.s-(L.spots[k].d/L.p+L.proc))*10)/10;
function hzPlan(L,acts){let v=L.base,cost=0,hab=L.metric2?L.metric2.base:null;const by=[];
  (acts||[]).forEach(k=>{const A=L.acts[k];v+=A.fx;cost+=A.cost;if(A.fx)by.push([A.short,A.fx]);if(hab!=null&&A.hab)hab+=A.hab;});
  v=Math.max(L.floor||0,v);const need=!L.need||acts.includes(L.need),habOk=hab==null||hab>=L.metric2.goal;
  return {v,cost,by,hab,need,habOk,ok:v<=L.goal&&need&&habOk&&cost<=L.budget};}
function hzSolve(L){if(L.kind!=='plan')return null;const keys=Object.keys(L.acts);let best=null;
  for(let m=0;m<(1<<keys.length);m++){const s=keys.filter((k,i)=>m&(1<<i)),r=hzPlan(L,s);if(r.ok&&(!best||r.cost<best.cost))best={s,cost:r.cost,v:r.v};}return best;}
/* fault map: a curving fault, epicenters along it, and 8 sensor slots */
const HZ_FAULT=[[40,330],[160,290],[280,240],[400,215],[520,170],[640,130],[730,100]];
const hzFaultY=x=>{for(let i=1;i<HZ_FAULT.length;i++)if(x<=HZ_FAULT[i][0]){const [a,ya]=HZ_FAULT[i-1],[b,yb]=HZ_FAULT[i];return ya+(yb-ya)*(x-a)/(b-a);}return 100;};
const HZ_EPI=(()=>{let s=7;const r=()=>(s=(s*9301+49297)%233280)/233280,o=[];for(let i=0;i<30;i++){const x=60+r()*660;o.push([x,hzFaultY(x)+(r()-.5)*40,r()<.15?3:r()<.5?2:1]);}return o;})();
const HZ_SLOTS=[[120,300],[250,140],[330,236],[510,362],[470,190],[600,150],[640,320],[330,96]];
const hzNear=i=>Math.abs(HZ_SLOTS[i][1]-hzFaultY(HZ_SLOTS[i][0]))<30;

/* ---------------- board art ---------------- */
/* shared painting helpers (all scenes are 760 x 420) */
const hzLG=(id,a,b,v)=>`<linearGradient id="${id}" x1="0" y1="0" x2="${v?0:1}" y2="${v?1:0}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const hzVig=`<radialGradient id="hzvig" cx=".5" cy=".45" r=".78"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".28"/></radialGradient>`;
const hzVigR=`<rect width="${HZ_W}" height="${HZ_H}" fill="url(#hzvig)" pointer-events="none"/>`;
const hzPill=(x,y,txt,o)=>{o=o||{};const fs=o.fs||16,w=Math.round(txt.length*fs*.56+18),ax=o.anchor==='middle'?x-w/2:o.anchor==='end'?x-w:x;
  return `<g pointer-events="none"><rect x="${ax}" y="${y-fs-4}" width="${w}" height="${fs+12}" rx="${(fs+12)/2}" fill="${o.bg||'#fff'}" opacity="${o.op||.94}" stroke="${o.st||'none'}" stroke-width="2"/><text x="${ax+w/2}" y="${y+1}" text-anchor="middle" font-size="${fs}" font-weight="900" fill="${o.fg||'#1b2a4a'}">${txt}</text></g>`;};
const hzTxt=(x,y,txt,fs,col,anc)=>`<text x="${x}" y="${y}" text-anchor="${anc||'start'}" font-size="${fs}" font-weight="900" fill="${col||'#fff'}" stroke="#14213d" stroke-width="4" stroke-linejoin="round" paint-order="stroke" pointer-events="none">${txt}</text>`;
const hzTree=(x,y,s,c)=>RK.tree(x,y,s,{col:c||'#3f8f45'});
const hzPine=(x,y,s,c)=>RK.pine(x,y,s,{col:c||'#2f6e3c'});
const hzHouse=(x,y,s,o)=>RK.house(x,y,s,o);

const hzCloud=(x,y,s,c,op)=>RK.cloud(x,y,s*.62,{storm:!!c&&c!=='#fff',op:op==null?.95:op});
const hzReeds=(x,y,n)=>RK.reeds(x,y,n);
const hzSpiral=(x,y,r,rot,op)=>`<g transform="translate(${x} ${y}) rotate(${rot})" opacity="${op==null?1:op}"><circle r="${r}" fill="#fff" opacity=".22"/><path d="M0 0m-${r*.3} 0a${r*.3} ${r*.3} 0 1 0 ${r*.6} 0a${r*.3} ${r*.3} 0 1 0 -${r*.6} 0" fill="#3a4a6a" opacity=".6"/><path d="M${-r*.25} ${-r*.9}q${r*1.3} ${r*.15} ${r*.6} ${r*1.1}M${r*.25} ${r*.9}q${-r*1.3} ${-r*.15} ${-r*.6} ${-r*1.1}" stroke="#fff" stroke-width="${r*.22}" fill="none" stroke-linecap="round"/></g>`;
const hzRain=(n,op,seed)=>{let s=seed||3,t='';const r=()=>(s=(s*9301+49297)%233280)/233280;for(let i=0;i<n;i++){const x=r()*HZ_W,y=r()*HZ_H;t+=`M${x.toFixed(0)} ${y.toFixed(0)}l-8 22`;}return `<path d="${t}" stroke="#dbe8ff" stroke-width="2" opacity="${op}" pointer-events="none"/>`;};

/* L1: painted valley map */
const HZ_FLOOD_ICON={A:'tree',B:'tree',G:'pine',C:'town',F:'mill',E:'farm',D:'town2',H:'marsh'};
function hzFloodArt(G){const S=G.st,L=G.L,T=S.res?(S.t||0):0;
  let t=`<defs>${hzLG('hzv1','#a7d58a','#e9e2a8',true)}${hzLG('hzriv','#4fb3e8','#1f6fb8')}${hzVig}<radialGradient id="hzhill" cx=".3" cy=".1" r=".8"><stop offset="0" stop-color="#7fbf5e"/><stop offset="1" stop-color="#7fbf5e" stop-opacity="0"/></radialGradient></defs>
  <rect width="${HZ_W}" height="${HZ_H}" fill="url(#hzv1)"/><rect width="${HZ_W}" height="240" fill="url(#hzhill)"/>${RK.tex([0,0,HZ_W,HZ_H],'grass',.85)}${RK.tex([0,0,HZ_W,HZ_H],'rock',.22)}<rect width="${HZ_W}" height="${HZ_H}" fill="url(#rk-litH)" opacity=".5"/>
  <g fill="none" stroke="#6a8a4a" stroke-opacity=".28" stroke-width="2">${[60,110,160,200,240,290].map((y,i)=>`<path d="M0 ${y}q190 ${-18+i*4} 380 ${4-i*2}t380 ${-6+i}"/>`).join('')}</g>
  <text x="742" y="64" text-anchor="end" font-size="13" font-weight="800" fill="#4a6a2a" opacity=".8">contour lines = height</text>`;
  /* river and flood plain */
  t+=`<path d="M0 404q180-28 360-12t400-18V420H0z" fill="#6a8a3a" opacity=".35"/><path d="M-10 402q190-30 370-12t400-20" stroke="#c9b98a" stroke-width="36" fill="none" stroke-linecap="round"/><path d="M-10 402q190-30 370-12t400-20" stroke="#8a7a4a" stroke-width="31" fill="none" stroke-linecap="round" opacity=".5"/><path d="M-10 402q190-30 370-12t400-20" stroke="#2f7fbe" stroke-width="26" fill="none" stroke-linecap="round"/><path d="M-10 398q190-30 370-12t400-20" stroke="#6ab8e8" stroke-width="8" fill="none" stroke-linecap="round" opacity=".55"/>${RK.tex('M-10 389q190-30 370-12t400-20V402q-210 8-400 20T-10 415Z','ripple',.9)}<path d="M-10 402q190-30 370-12t400-20" stroke="#e6f6ff" stroke-width="1.6" stroke-dasharray="10 34" fill="none" opacity=".6"/>`;
  HZ_ZONES.forEach(z=>{const on=S.site===z.id,pk=S.top===z.id,n=L.floods[z.id],ic=HZ_FLOOD_ICON[z.id],cx=z.x+z.w-38,cy=z.y+z.h-10;
    let deco='';
    if(ic==='tree')deco=hzTree(cx-10,cy,1.05,'#3f8f45')+hzTree(cx+18,cy+4,.85,'#4f9f4a');
    else if(ic==='pine')deco=hzPine(cx-14,cy,1)+hzPine(cx+8,cy+4,.85)+hzPine(cx+26,cy,1.05);
    else if(ic==='town'||ic==='town2')deco=hzHouse(cx-18,cy,.9)+hzHouse(cx+12,cy-2,.9,{roof:'#3a6aa8'})+(ic==='town'?hzHouse(cx-48,cy+2,.8,{roof:'#8a5aa8'}):'');
    else if(ic==='mill')deco=`<g transform="translate(${cx} ${cy})"><rect x="-16" y="-26" width="28" height="26" fill="#c8a070" stroke="#6a4a2a" stroke-width="1.5"/><path d="M-19 -25L-2 -38 15 -25z" fill="#8a4a2a"/><circle cx="20" cy="-12" r="12" fill="none" stroke="#6a4a2a" stroke-width="3"/><path d="M8 -12h24M20 -24v24" stroke="#6a4a2a" stroke-width="2"/></g>`;
    else if(ic==='farm')deco=`<g transform="translate(${cx-40} ${cy-28})">${[0,1,2,3,4].map(i=>`<path d="M0 ${i*7}h70" stroke="#a8862a" stroke-width="3.4" opacity=".7"/>`).join('')}<path d="M70 -6v40" stroke="#6a4a2a" stroke-width="2"/></g>`;
    else deco=`<g>${hzReeds(cx-30,cy,9)}</g>`;
    const dots=[...Array(n)].map((_,i)=>`<circle cx="${z.x+16+(i%12)*14}" cy="${z.y+58+Math.floor(i/12)*14}" r="5.6" fill="#1f6fd0" stroke="#fff" stroke-width="1.6"/>`).join('');
    t+=`<g data-z="${z.id}" role="button" tabindex="0" aria-label="Zone ${z.id}, ${z.n}, ${z.el} meters above the river, ${n} floods" class="hzz${on?' on':''}">
      <rect x="${z.x}" y="${z.y}" width="${z.w}" height="${z.h}" rx="14" fill="#fff" fill-opacity="${on?.42:.22}" stroke="${on?'#2153d6':pk?'#e07a1a':'#fff'}" stroke-width="${on||pk?4.5:2}" stroke-dasharray="${on||pk?'':'7 5'}"/>
      ${deco}<rect x="${z.x+8}" y="${z.y+8}" width="${Math.min(z.w-16,(z.id+' · '+z.n).length*9.6+16)}" height="26" rx="13" fill="#fff" opacity=".95"/><text x="${z.x+16}" y="${z.y+27}" font-size="16" font-weight="900" fill="#1b2a4a">${z.id} · ${z.n}</text>
      <text x="${z.x+12}" y="${z.y+50}" font-size="13" font-weight="900" fill="#2a3a5a" stroke="#fff" stroke-width="3" paint-order="stroke">${z.el} m up</text>${dots}${n?'':hzTxt(z.x+12,z.y+70,'no floods',13,'#bff5c6')}
      ${on?`<g transform="translate(${z.x+z.w-36} ${z.y+30})"><rect x="-26" y="-14" width="52" height="28" rx="3" fill="#f2c23a" stroke="#7a5a0a" stroke-width="2"/><path d="M-30 -12l30-16 30 16z" fill="#c84a3a" stroke="#7a2a1a" stroke-width="2"/><text y="6" text-anchor="middle" font-size="11" font-weight="900" fill="#3a2a0a">SCHOOL</text></g>`:''}</g>`;});
  if(T>0){const lv=Math.min(1,T*1.4);t+=`<g pointer-events="none" opacity="${.62*lv}"><path d="M440 ${390-90*lv}h230v${90*lv}h-230z" fill="#2f7ac0"/><path d="M90 ${390-80*lv*.9}h330v${80*lv*.9}h-330z" fill="#2f7ac0"/><path d="M470 ${280-0*lv}h200" stroke="none"/></g>${hzRain(70,.45*(1-T*.6),5)}`;
    if(T>=1)t+=hzPill(555,334,'Flooded!',{anchor:'middle',bg:'#1f6fd0',fg:'#fff',fs:18});}
  return t+hzPill(12,30,'● = one flood in the last 50 years',{fs:14})+hzVigR;}

/* L2: season chart + storm map */
function hzSeasonArt(G){const S=G.st,L=G.L,T=S.res?(S.t||0):0;
  let t=`<defs>${hzLG('hzsea2','#2f8ad8','#123a7a')}${hzLG('hzbar','#6a9bff','#3a5fd8',true)}${hzLG('hzbar2','#ffd36a','#f08a1a',true)}${hzVig}</defs><rect width="${HZ_W}" height="${HZ_H}" fill="#0f1d3a"/>`;
  const mx=24;L.months.forEach(([m,n],i)=>{const x=34+i*58,hgt=n/mx*250;t+=`<rect x="${x}" y="${330-hgt}" width="44" height="${hgt}" rx="7" fill="url(#${S.top===m?'hzbar2':'hzbar'})"/><text x="${x+22}" y="${322-hgt}" text-anchor="middle" font-size="18" font-weight="900" fill="#fff">${n}</text><text x="${x+22}" y="354" text-anchor="middle" font-size="16" font-weight="900" fill="#b8c8e8">${m}</text>`;});
  t+=`<path d="M28 332h350" stroke="#5a6a8a" stroke-width="2"/><text x="30" y="30" font-size="16" font-weight="900" fill="#dbe6ff">Hurricanes that hit this coast</text><text x="30" y="50" font-size="13" font-weight="800" fill="#8fa4cc">50 years of records, 48 storms</text>`;
  t+=`<g transform="translate(392 14)"><clipPath id="hzmc"><rect width="356" height="392" rx="14"/></clipPath><g clip-path="url(#hzmc)"><rect width="356" height="392" fill="url(#hzsea2)"/><rect width="356" height="392" fill="url(#rk-t-ripple)" pointer-events="none"/>
    <g stroke="#fff" stroke-opacity=".12" stroke-width="2" fill="none">${[60,120,180,240,300,360].map(y=>`<path d="M140 ${y}q40-8 80 0t80 0 80 0"/>`).join('')}</g>
    <path d="M0 0h150q-34 90 6 170t-40 222H0z" fill="#e6d29a"/><path d="M0 0h150q-34 90 6 170t-40 222H0z" fill="url(#rk-t-soil)" pointer-events="none"/><path d="M0 0h150q-34 90 6 170t-40 222H0z" fill="url(#rk-lit)" opacity=".35"/><path d="M0 0h138q-34 90 6 170t-40 222H0z" fill="#7fb85a"/><path d="M0 0h138q-34 90 6 170t-40 222H0z" fill="url(#rk-t-grass)" pointer-events="none"/><path d="M0 0h138q-34 90 6 170t-40 222H0z" fill="url(#rk-lit)" opacity=".35"/>
    ${hzTree(40,90,1)}${hzTree(80,300,1.1)}${hzPine(30,360,1)}${hzTree(100,40,.9)}
    ${hzHouse(70,184,1.1)}${hzHouse(96,196,.9,{roof:'#3a6aa8'})}${hzPill(80,226,'Town',{anchor:'middle',fs:15})}
    <path d="M350 384q-110-70-210-170" stroke="#fff" stroke-width="3.5" stroke-dasharray="10 8" fill="none" opacity=".75"/>${hzTxt(222,372,'usual storm path',14,'#fff')}
    <g transform="translate(316 30)"><circle r="24" fill="#fff" opacity=".9"/><path d="M0 -16l5 12h-10z" fill="#e5484d"/><text y="12" text-anchor="middle" font-size="12" font-weight="900" fill="#1b2a4a">N</text></g>`;
  const pos={n:[150,70],se:[300,320],w:[50,250]};Object.keys(L.buoys).forEach(k=>{const [x,y]=pos[k],on=S.buoy===k;
    t+=`<g data-z="${k}" role="button" tabindex="0" aria-label="${L.buoys[k].n}" class="hzz" transform="translate(${x} ${y})"><circle r="${on?17:14}" fill="${on?'#ffe066':'#fff'}" fill-opacity="${on?1:.85}" stroke="#a8820a" stroke-width="3.5" stroke-dasharray="${on?'':'5 4'}"/>${on?'<path d="M0 -14v-20" stroke="#1b2a4a" stroke-width="3"/><path d="M0 -34l12 5-12 5z" fill="#e5484d"/>':`<text y="6" text-anchor="middle" font-size="15" font-weight="900" fill="#7a5a0a">${k.toUpperCase()}</text>`}</g>`;});
  if(T>0){const k=Math.min(1,T);t+=hzSpiral(350-210*k,384-170*k,40+k*6,k*900,.95)+hzRain(40,.35,9);}
  if(T>=1)t+=hzPill(178,60,`Warning: ${L.buoys[S.buoy].warn} hours`,{anchor:'middle',bg:L.buoys[S.buoy].warn>=24?'#1f9d55':'#e5484d',fg:'#fff',fs:17});
  return t+'</g></g>'+hzVigR;}

/* L3: earthquake map */
function hzFaultArt(G){const S=G.st,T=S.res?(S.t||0):0;
  let t=`<defs>${hzLG('hzld','#efe3c4','#d8c79a',true)}${hzVig}<radialGradient id="hzgr" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#9ac27a" stop-opacity=".7"/><stop offset="1" stop-color="#9ac27a" stop-opacity="0"/></radialGradient></defs><rect width="${HZ_W}" height="${HZ_H}" fill="url(#hzld)"/><rect width="${HZ_W}" height="${HZ_H}" fill="url(#rk-t-soil)" pointer-events="none"/><rect width="${HZ_W}" height="${HZ_H}" fill="url(#rk-lit)" opacity=".35"/>
    ${[[120,120,140],[600,330,150],[300,360,120],[690,60,90]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="url(#hzgr)"/>`).join('')}
    <path d="M0 60q120 30 220 10t180 40 180-20 180 40" stroke="#5aa8e0" stroke-width="8" fill="none" opacity=".75"/>
    <path d="M120 186L420 330L620 254M120 186L200 66" stroke="#fff" stroke-width="7" fill="none" opacity=".75"/><path d="M120 186L420 330L620 254M120 186L200 66" stroke="#b8a88a" stroke-width="2" stroke-dasharray="8 6" fill="none"/>
    <path d="M${HZ_FAULT.map(p=>p.join(' ')).join('L')}" stroke="#7a2418" stroke-width="12" fill="none" opacity=".18" stroke-linecap="round"/>
    <path d="M${HZ_FAULT.map(p=>p.join(' ')).join('L')}" stroke="#a83a2a" stroke-width="4" fill="none" stroke-dasharray="16 7"/>${hzPill(655,92,'Fault',{anchor:'middle',bg:'#a83a2a',fg:'#fff',fs:15})}`;
  t+=hzPine(560,60,.9)+hzPine(585,70,1)+hzPine(40,140,1)+hzTree(260,390,1)+hzTree(700,380,1.1)+hzTree(520,400,.9);
  HZ_EPI.forEach(([x,y,m])=>{t+=`<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${(3.5+m*3).toFixed(1)}" fill="#e5484d" fill-opacity=".62" stroke="#8a1a1a" stroke-width="1.4"/>`;});
  [[120,186,'Mill City'],[420,330,'Harbor'],[620,254,'Pine Ridge'],[200,66,'Lakeview']].forEach(([x,y,n])=>{t+=hzHouse(x-8,y+8,.8)+hzHouse(x+12,y+10,.7,{roof:'#3a6aa8'})+hzPill(x+2,y+38,n,{anchor:'middle',fs:14});});
  HZ_SLOTS.forEach(([x,y],i)=>{const on=S.slots.includes(i);t+=`<g data-z="${i}" role="button" tabindex="0" aria-label="Sensor spot ${i+1}" class="hzz" transform="translate(${x} ${y})"><circle r="${on?16:14}" fill="${on?'#ffe066':'#fff'}" stroke="#2153d6" stroke-width="3.5" stroke-dasharray="${on?'':'5 4'}"/>${on?'<path d="M-9 2l4-6 4 9 4-12 4 9" stroke="#1b2a4a" stroke-width="2.4" fill="none" stroke-linejoin="round"/>':`<text y="6" text-anchor="middle" font-size="16" font-weight="900" fill="#2153d6">${i+1}</text>`}</g>`;});
  if(T>0){const x=420,y=hzFaultY(420);[0,.33,.66].forEach(d=>{const k=(T+d)%1;t+=`<circle cx="${x}" cy="${y}" r="${12+k*120}" fill="none" stroke="#e5484d" stroke-width="${5-4*k}" opacity="${1-k}" pointer-events="none"/>`;});
    t+=`<path d="M${x} ${y-14}l5 10 11 1-8 7 3 11-11-6-11 6 3-11-8-7 11-1z" fill="#ffd23f" stroke="#a83a2a" stroke-width="2"/>`;
    if(T>=1){t+=hzPill(x,y-30,'The next quake',{anchor:'middle',bg:'#a83a2a',fg:'#fff',fs:15});S.slots.forEach(i=>{const [sx,sy]=HZ_SLOTS[i],ok=hzNear(i);t+=`<path d="M${sx} ${sy}L${x} ${y}" stroke="${ok?'#1f9d55':'#9a9284'}" stroke-width="3" stroke-dasharray="6 5" pointer-events="none"/>`;});}}
  return t+hzPill(12,30,'● = an earthquake in the last 30 years (bigger = stronger)',{fs:14})+hzVigR;}

/* L4 / L6: warning-time cross sections */
function hzWaveArt(G){const S=G.st,L=G.L,ts=L.kind==='tsunami',T=S.res?(S.t||0):0;let t='';
  if(ts){const X0=50,X1=650,px=d=>X1-(d/L.dist)*(X1-X0),floor=x=>x<470?360:360-(x-470)*.9,SEA=176;
    t+=`<defs>${hzLG('hzsk4','#7cc4ff','#e4f4ff',true)}${hzLG('hzoc4','#2f8ad8','#0b2c5a',true)}${hzVig}</defs>${RK.sky(HZ_W,HZ_H,'day',{horizon:SEA})}${hzCloud(140,60,1)}${hzCloud(420,40,.8)}
      <path d="M0 ${SEA}H${HZ_W}V${HZ_H}H0z" fill="url(#hzoc4)"/><path d="M0 ${SEA}H${HZ_W}V${HZ_H}H0z" fill="url(#rk-t-ripple)" pointer-events="none"/><path d="M0 360H470L650 198L760 160V420H0z" fill="#8a7a5a"/><path d="M0 360H470L650 198L760 160V420H0z" fill="url(#rk-t-rock)" pointer-events="none"/><path d="M0 360H470L650 198L760 160V420H0z" fill="url(#rk-lit)" opacity=".35"/><path d="M0 360H470L650 198L760 160" stroke="#5a4a32" stroke-width="3" fill="none"/>
      <path d="M650 198L690 150L760 120V160z" fill="#c8b07a"/><path d="M650 198L690 150L760 120V160z" fill="url(#rk-t-soil)" pointer-events="none"/><path d="M650 198L690 150L760 120V160z" fill="url(#rk-lit)" opacity=".35"/><path d="M690 150L760 120V420H690z" fill="#7a9a5a"/><path d="M690 150L760 120V420H690z" fill="url(#rk-t-grass)" pointer-events="none"/><path d="M690 150L760 120V420H690z" fill="url(#rk-lit)" opacity=".35"/><path d="M686 150q30-40 74-70V120l-70 30z" fill="#6a8a4a"/><path d="M686 150q30-40 74-70V120l-70 30z" fill="url(#rk-t-grass)" pointer-events="none"/><path d="M686 150q30-40 74-70V120l-70 30z" fill="url(#rk-lit)" opacity=".35"/>
      ${hzHouse(706,140,.9)}${hzHouse(736,128,.8,{roof:'#3a6aa8'})}${hzTree(744,96,.9)}${hzPill(724,74,'Town',{anchor:'middle',fs:15})}
      <path d="M700 140q20-40 50-70" stroke="#ffe066" stroke-width="3" stroke-dasharray="6 5" fill="none"/>${hzTxt(686,116,'high ground',13,'#ffe066','end')}
      <g transform="translate(70 360)"><path d="M0 -24l7 14 15 2-11 10 3 15-14-8-14 8 3-15-11-10 15-2z" fill="#ffd23f" stroke="#a83a2a" stroke-width="2.2"/></g>${hzTxt(70,404,'undersea quake',14,'#ffd23f','middle')}`;
    
    Object.keys(L.spots).forEach(k=>{const d=L.spots[k].d,x=k==='shore'?660:px(d),on=S.spot===k,y=k==='shore'?194:SEA;
      t+=`<g data-z="${k}" role="button" tabindex="0" class="hzz" aria-label="${L.spots[k].n}">${k!=='shore'?`<path d="M${x} ${y+10}V${floor(x)-10}" stroke="#dbe8ff" stroke-width="2" stroke-dasharray="4 4" opacity="${on?.9:.45}"/><rect x="${x-9}" y="${floor(x)-12}" width="18" height="10" rx="3" fill="${on?'#ffe066':'#9aa8c0'}"/>`:''}
        <g transform="translate(${x} ${y})"><circle r="${on?16:13}" fill="${on?'#ffe066':'#fff'}" stroke="#a8820a" stroke-width="3.5" stroke-dasharray="${on?'':'5 4'}"/>${on?'<path d="M0 -14v-16" stroke="#1b2a4a" stroke-width="3"/><circle cy="-32" r="5" fill="#e5484d"/>':''}</g>${k==='shore'?hzTxt(x-6,y+34,'beach',13,'#fff','end'):hzTxt(x,y+38,d+' km out',14,'#fff','middle')}</g>`;});
    if(T>0){const wx=X0+(X1-X0)*Math.min(1,T*1.02),amp=22+Math.max(0,(wx-470)/180)*44;t+=`<g pointer-events="none"><path d="M${wx-150} ${SEA+2}q80-${amp*.25} 116-${amp}q22-${amp*.15} 34 ${amp}z" fill="#12508f" stroke="#0b3566" stroke-width="2"/><path d="M${wx-150} ${SEA+2}q80-${amp*.25} 116-${amp}q22-${amp*.15} 34 ${amp}" stroke="#fff" stroke-width="4" fill="none"/>${hzTxt(wx-30,SEA-amp-12,'tsunami',14,'#fff','middle')}</g>`;
      const sx=S.spot==='shore'?660:px(L.spots[S.spot].d);if(wx>=sx)t+=hzPill(330,60,'⚠ Tsunami warning sent',{anchor:'middle',bg:'#e5484d',fg:'#fff',fs:18});
      if(T>=1)t+=hzPill(330,106,`${hzTsu(L,S.spot)} minutes of warning`,{anchor:'middle',bg:hzTsu(L,S.spot)>=L.need?'#1f9d55':'#a83a2a',fg:'#fff',fs:17});}
    return t+hzVigR;}
  /* quake early warning: ground cross section */
  const X0=70,X1=690,SUR=170,HX=70,HY=330,px=d=>X0+(d/L.dist)*(X1-X0);
  t+=`<defs>${hzLG('hzsk6','#8fd0ff','#e8f6ff',true)}${hzLG('hzgr6','#b89868','#6a4a2a',true)}${hzVig}<clipPath id="hzcl6"><rect y="${SUR}" width="${HZ_W}" height="${HZ_H-SUR}"/></clipPath></defs>
    ${RK.sky(HZ_W,SUR,'day',{horizon:SUR})}${hzCloud(260,50,.9)}${hzCloud(520,70,.7)}<rect y="${SUR}" width="${HZ_W}" height="${HZ_H-SUR}" fill="url(#hzgr6)"/><rect y="${SUR}" width="${HZ_W}" height="${HZ_H-SUR}" fill="url(#rk-t-soil)" pointer-events="none"/><rect y="${SUR}" width="${HZ_W}" height="${HZ_H-SUR}" fill="url(#rk-lit)" opacity=".35"/>
    <g opacity=".35" stroke="#4a3018" stroke-width="2" fill="none">${[220,270,320,370].map((y,i)=>`<path d="M0 ${y}q190 ${8-i*4} 380 0t380 ${-4+i*2}"/>`).join('')}</g><rect y="${SUR-8}" width="${HZ_W}" height="10" fill="#6aa84a"/>
    <path d="M${HX-14} ${SUR}l20 50-14 40 18 50-10 60" stroke="#3a1a0a" stroke-width="5" fill="none"/>${hzTxt(HX+18,SUR+30,'fault',15,'#ffd9c8')}`;
  const shake=T>0&&T*(L.dist/L.s+2)>=L.dist/L.s?Math.sin(T*90)*4:0;
  t+=`<g transform="translate(${X1+shake} ${SUR-6})">${[[-46,70,'#7a8aa8'],[-20,96,'#5a6a8a'],[8,80,'#8a9ab8'],[34,58,'#6a7a98']].map(([x,hh,c])=>`<rect x="${x}" y="${-hh}" width="24" height="${hh}" fill="${c}"/>${[...Array(Math.floor(hh/14))].map((_,j)=>`<rect x="${x+5}" y="${-hh+6+j*14}" width="5" height="6" fill="#ffe8a0"/><rect x="${x+14}" y="${-hh+6+j*14}" width="5" height="6" fill="#ffe8a0"/>`).join('')}`).join('')}</g>${hzPill(X1,SUR-112,'City',{anchor:'middle',fs:15})}`;
  Object.keys(L.spots).forEach(k=>{const x=k==='s70'?X1-70:px(L.spots[k].d),on=S.spot===k;t+=`<g data-z="${k}" role="button" tabindex="0" class="hzz" aria-label="${L.spots[k].n}" transform="translate(${x} ${SUR-6})"><rect x="-13" y="-20" width="26" height="20" rx="4" fill="${on?'#ffe066':'#fff'}" stroke="#2153d6" stroke-width="3" stroke-dasharray="${on?'':'5 4'}"/><path d="M0 -20v-16" stroke="#2153d6" stroke-width="3"/><circle cy="-38" r="${on?6:4}" fill="${on?'#e5484d':'#2153d6'}"/>${hzTxt(0,26,L.spots[k].d+' km',14,'#fff','middle')}</g>`;});
  t+=`<g transform="translate(${HX} ${HY})"><path d="M0 -16l5 11 12 1-9 8 3 12-11-7-11 7 3-12-9-8 12-1z" fill="#ffd23f" stroke="#a83a2a" stroke-width="2"/></g>${hzTxt(HX+24,HY+28,'quake starts here',13,'#ffd23f')}`;
  if(T>0){const sec=T*(L.dist/L.s+2),rP=sec*L.p*(X1-X0)/L.dist,rS=sec*L.s*(X1-X0)/L.dist;
    t+=`<g clip-path="url(#hzcl6)" pointer-events="none"><circle cx="${HX}" cy="${HY}" r="${rP}" fill="none" stroke="#4a8dff" stroke-width="6" opacity=".9"/><circle cx="${HX}" cy="${HY}" r="${rS}" fill="#e5484d" fill-opacity=".14" stroke="#e5484d" stroke-width="10" stroke-dasharray="3 5"/></g>
      ${hzTxt(Math.min(HX+rP*.8,700),SUR+70,'P wave',15,'#9cc4ff','middle')}${hzTxt(Math.min(HX+rS*.7,700),SUR+110,'S wave (shaking)',15,'#ffb0b0','middle')}${hzPill(380,40,sec.toFixed(1)+' seconds after the quake',{anchor:'middle',fs:16})}`;
    const det=L.spots[S.spot].d/L.p+L.proc;if(sec>=det)t+=hzPill(380,84,'📢 Alert sent to phones',{anchor:'middle',bg:'#e5484d',fg:'#fff',fs:16});
    if(T>=1)t+=hzPill(380,128,`${Math.max(0,hzQk(L,S.spot))} seconds of warning`,{anchor:'middle',bg:hzQk(L,S.spot)>=L.need?'#1f9d55':'#a83a2a',fg:'#fff',fs:16});}
  return t+hzVigR;}

/* L5: volcano observatory */
function hzVolcArt(G){const S=G.st,L=G.L,T=S.res?(S.t||0):0,er=T>.35,ready=['red','orange'].includes(S.top);
  let t=`<defs>${hzLG('hzsk5','#2a3a6a','#c88a6a',true)}${hzLG('hzvo','#7a5a44','#3a2a20',true)}${hzVig}<radialGradient id="hzlv" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffe07a"/><stop offset=".5" stop-color="#ff7a2a"/><stop offset="1" stop-color="#ff5a1a" stop-opacity="0"/></radialGradient></defs>
    ${RK.sky(HZ_W,HZ_H,'dusk',{horizon:372})}${RK.stars(HZ_W,140,40,3)}${hzCloud(80,50,.8,'#e8d8d0',.5)}${RK.ridge(440,300,22,4,'#5a4a62',{haze:.25,h:372})}
    <path d="M10 372L190 150q26-12 52 0L420 372z" fill="#6a5240"/>${RK.tex('M10 372L190 150q26-12 52 0L420 372z','rock',1)}<path d="M216 146L242 150L420 372H216Z" fill="#1a120c" opacity=".38"/><path d="M10 372L190 150L200 152L60 372Z" fill="#e8b48a" opacity=".18"/><path d="M10 372L190 150q26-12 52 0L420 372z" fill="url(#hzvo)" opacity=".45"/><path d="M190 150q26-12 52 0l-6 18h-40z" fill="#2a1a10"/><path d="M200 168l-40 90M232 168l50 110M216 170v80" stroke="#2a1a10" stroke-width="3" opacity=".35"/>
    <ellipse cx="216" cy="152" rx="28" ry="9" fill="url(#hzlv)" opacity="${.55+L.gas[3]/2400*.3}"/>
    ${[0,1,2,3].map(i=>`<circle cx="${216+i*10}" cy="${126-i*24}" r="${14+i*8}" fill="url(#rk-cloudS)" opacity="${.92-i*.08}"/>`).join('')}
    <path d="M0 372h440v48H0z" fill="#4a6a32"/><path d="M0 372h440v48H0z" fill="url(#rk-t-grass)" pointer-events="none"/><path d="M0 372h440v48H0z" fill="url(#rk-lit)" opacity=".35"/>${RK.tex([0,372,440,48],'grass',1)}<rect y="372" width="440" height="48" fill="url(#rk-lit)" opacity=".5"/>${hzPine(30,380,1)}${hzPine(400,384,1.1)}${hzPine(372,378,.9)}${hzHouse(70,392,1,{})}${hzHouse(100,398,.9,{roof:'#3a6aa8'})}${hzHouse(330,396,.95,{})}${hzHouse(300,402,.8,{roof:'#8a5aa8'})}${hzTxt(200,410,'Valley towns',14,'#fff','middle')}`;
  if(er){const k=Math.min(1,(T-.35)/.65);t+=`<g pointer-events="none">${[0,1,2,3,4].map(i=>`<circle cx="${216+(i-2)*16*k}" cy="${140-k*(40+i*24)}" r="${18+k*(18+i*8)}" fill="url(#rk-cloudS)" opacity="${.92-i*.1}"/>`).join('')}<path d="M196 150q-20 60-50 120M236 150q30 70 60 130" stroke="#ff7a2a" stroke-width="${6*k}" fill="none" stroke-linecap="round"/></g>`;
    if(T>=1)t+=hzPill(216,48,ready?'Erupted. The valley was ready.':'Erupted. No one was warned!',{anchor:'middle',bg:ready?'#1f9d55':'#e5484d',fg:'#fff',fs:15});}
  const ch=(y0,vals,mx,col,lab,unit)=>{let s=`<g transform="translate(446 ${y0})"><rect width="302" height="124" rx="12" fill="#0f1d3a" opacity=".92"/><text x="12" y="22" font-size="16" font-weight="900" fill="${col}">${lab}</text><text x="290" y="22" text-anchor="end" font-size="13" font-weight="800" fill="#9fb4d8">${unit}</text>`;
    vals.forEach((v,i)=>{const hh=v/mx*64;s+=`<rect x="${22+i*70}" y="${110-hh}" width="46" height="${hh}" rx="5" fill="${col}"/><text x="${45+i*70}" y="${105-hh}" text-anchor="middle" font-size="15" font-weight="900" fill="#fff">${v}</text>`;});return s+'</g>';};
  t+=ch(8,L.quakes,60,'#ff9a6a','Small earthquakes','per day')+ch(142,L.swell,30,'#ffe066','Ground swelling','mm')+ch(276,L.gas,2400,'#7ad0ff','Sulfur dioxide gas','tons a day');
  t+=hzTxt(596,414,'weeks 1 to 4, left to right',13,'#dbe6ff','middle');
  if(S.top&&T>=1&&ready)t+=hzPill(216,90,'Alert: '+S.top.toUpperCase(),{anchor:'middle',bg:S.top==='red'?'#e5484d':'#e07a1a',fg:'#fff',fs:15});
  return t+hzVigR;}

/* L7-L9: defenses */
function hzPlanArt(G){const S=G.st,L=G.L,i=G.i,R=S.res,T=R?(S.t||0):0,has=k=>S.acts.includes(k);let t=`<defs>${hzVig}</defs>`;
  const storm=T>0&&T<1?Math.sin(Math.min(1,T)*Math.PI):0;
  if(i===6){const nWet=R&&T>.5?Math.round(12*R.v/L.max):0,raised=k=>has('raise')&&k%3===2,bought=k=>has('buy')&&k<5;
    t+=`<defs>${hzLG('hzsk7','#8fcfff','#e4f4ff',true)}${hzLG('hzrv7','#4fb3e8','#1f6fb8',true)}</defs>${RK.sky(HZ_W,HZ_H,'day',{horizon:260})}<rect width="${HZ_W}" height="${HZ_H}" fill="#3a4a6a" opacity="${storm*.45}"/>${hzCloud(140,50,1.1,storm?'#8a96a8':'#fff')}${hzCloud(560,40,.9,storm?'#7a86a0':'#fff')}
      <path d="M0 160q120-50 260-20t250-10 250 10V260H0z" fill="#8ac06a"/><path d="M0 160q120-50 260-20t250-10 250 10V260H0z" fill="url(#rk-t-grass)" pointer-events="none"/><path d="M0 160q120-50 260-20t250-10 250 10V260H0z" fill="url(#rk-lit)" opacity=".35"/><path d="M0 210q190-30 380-10t380-10V420H0z" fill="#a8cf7a"/><path d="M0 210q190-30 380-10t380-10V420H0z" fill="url(#rk-t-grass)" pointer-events="none"/><path d="M0 210q190-30 380-10t380-10V420H0z" fill="url(#rk-lit)" opacity=".35"/>${hzPine(620,170,1)}${hzPine(650,176,1.2)}${hzPine(690,168,1)}${hzTree(40,212,1.1)}`;
    if(has('wet'))t+=`<path d="M0 300q60-12 140 0v40H0z" fill="#6a9a4a"/>${hzReeds(8,320,18)}${hzTxt(70,298,'wetland',13,'#dfffd0','middle')}`;
    const lv=R?(T<.6?T/.6:1)*(R.v/L.base):0,wy=360-lv*120;
    t+=`<path d="M-10 372q190-14 380-4t390-12V420H-10z" fill="url(#hzrv7)"/><path d="M-10 372q190-14 380-4t390-12V420H-10z" fill="url(#rk-t-ripple)" pointer-events="none"/>`;
    if(has('levee'))t+=`<path d="M150 348q120-8 230-2t380-12" stroke="#8a6a3a" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M150 342q120-8 230-2t380-12" stroke="#6aa84a" stroke-width="5" fill="none"/>`;
    for(let k=0;k<12;k++){const x=180+k*46,y=300+(k%3)*18;if(bought(k)){t+=hzTree(x,y+4,.9,'#4f9f4a');continue;}t+=hzHouse(x,y,1.15,{stilt:raised(k),wet:k<nWet&&!raised(k),roof:['#b5483a','#3a6aa8','#8a5aa8'][k%3]});}
    if(R&&T>0)t+=`<path d="M-10 ${wy}q190-8 380 0t390-6V420H-10z" fill="#2f7ac0" opacity=".45" pointer-events="none"/>${storm?hzRain(90,.5*storm,7):''}`;
    if(has('buy'))t+=hzTxt(282,268,'park (homes moved)',13,'#dfffd0','middle');
    if(has('siren'))t+=`<g transform="translate(150 240)"><rect x="-4" y="0" width="8" height="56" fill="#5a6270"/><path d="M-18 -8h36l-7 14h-22z" fill="#e5484d"/>${storm?'<path d="M22 -6q10 6 0 14M30 -10q16 10 0 22" stroke="#e5484d" stroke-width="3" fill="none"/>':''}</g>`;}
  else if(i===7){const dmg=R&&T>=1?R.v:0,shake=R&&T>0&&T<1?Math.sin(T*70)*(1-T*.6)*(R.v/70)*16:0;
    t+=`<defs>${hzLG('hzsk8','#8fcfff','#eaf6ff',true)}${hzLG('hzgd8','#a88a5a','#6a4a2a',true)}</defs>${RK.sky(HZ_W,HZ_H,'day',{horizon:340})}${hzCloud(120,60,1)}${hzCloud(640,50,.8)}<path d="M0 340h760v80H0z" fill="url(#hzgd8)"/><path d="M0 340h760v80H0z" fill="url(#rk-t-soil)" pointer-events="none"/><path d="M0 340h760v80H0z" fill="url(#rk-lit)" opacity=".35"/><rect y="334" width="${HZ_W}" height="8" fill="#6aa84a"/>${hzTree(60,338,1.3)}${hzTree(700,338,1.2)}`;
    if(shake)t+=`<path d="M0 360l40-6 40 8 40-8 40 6M560 370l40-8 40 8 40-6 40 6" stroke="#3a2a1a" stroke-width="3" fill="none"/>`;
    t+=`<g transform="translate(${380+shake} 334)">${has('iso')?[-170,-90,-10,70,150].map(x=>`<rect x="${x}" y="-16" width="26" height="16" rx="4" fill="#2a3a5a"/><path d="M${x+3} -8h20" stroke="#8a9ab8" stroke-width="2"/>`).join(''):''}
      <g transform="translate(0 ${has('iso')?-16:0})"><rect x="-200" y="-200" width="400" height="200" fill="#c98a5e"/>${RK.tex([-200,-200,400,200],'concrete',1)}<g stroke="#8a5a3a" stroke-width="1" opacity=".45">${[...Array(25)].map((_,k)=>`<path d="M-200 ${-192+k*8}h400"/>`).join('')}</g><rect x="-200" y="-200" width="400" height="200" fill="url(#rk-litH)"/><rect x="-200" y="-12" width="400" height="12" fill="#8a8f96"/><path d="M-210 -200h420l-20-24h-380z" fill="#5a636e"/><path d="M-210 -200h420l-20-24h-380z" fill="url(#rk-lit)"/>
      ${[-150,-75,0,75,150].map(x=>[-176,-104].map(y=>`<rect x="${x-24}" y="${y}" width="48" height="40" rx="3" fill="url(#rk-glass)" stroke="#e8e2d8" stroke-width="3"/><path d="M${x} ${y}v40" stroke="#8a6a3a"/>`).join('')).join('')}
      ${has('brace')?`<path d="M-200 -200L0 0M0 -200L-200 0M0 -200L200 0M200 -200L0 0" stroke="#4a5260" stroke-width="7"/>`:''}
      ${has('glass')?`<rect x="-44" y="-96" width="88" height="96" fill="#9fd8ff" stroke="#4a7ab8" stroke-width="3" opacity=".92"/><path d="M-44 -48h88M0 -96v96" stroke="#4a7ab8" stroke-width="2"/>`:`<rect x="-22" y="-60" width="44" height="60" fill="#7a4a2a"/>`}
      <path d="M190 -224v-50" stroke="#5a6270" stroke-width="3"/><path d="M190 -274h30v18h-30z" fill="#e5484d"/></g></g>${hzPill(380,90,'School',{anchor:'middle',fs:16})}`;
    if(has('drill'))t+=hzPill(640,300,'Drills: drop, cover, hold on',{anchor:'middle',bg:'#1f9d55',fg:'#fff',fs:13});
    if(dmg>30)t+=`<g pointer-events="none" stroke="#3a1a0a" stroke-width="4" fill="none">${[[230,170],[480,180],[300,240],[540,250],[400,160],[260,280]].slice(0,Math.round(dmg/12)).map(([x,y])=>`<path d="M${x} ${y}l14 22-10 18 16 20"/>`).join('')}</g>`;}
  else{const dmgN=R&&T>=1?Math.round(10*R.v/L.base):0,surge=R?Math.sin(Math.min(1,T)*Math.PI)*(has('dune')?24:has('wall')?18:46):0,beach=has('wall')?6:has('sand')?34:24;
    t+=`<defs>${hzLG('hzsk9','#8fcfff','#eaf6ff',true)}${hzLG('hzsea9','#3a9ad8','#12407a',true)}</defs>${RK.sky(HZ_W,HZ_H,'day',{horizon:230})}<rect width="${HZ_W}" height="${HZ_H}" fill="#2a3450" opacity="${storm*.55}"/>
      ${hzCloud(150,50,1.2,storm?'#6a7690':'#fff')}${hzCloud(480,40,1,storm?'#5a6680':'#fff')}${hzCloud(680,70,.9,storm?'#6a7690':'#fff')}
      <path d="M0 230h760v20H0z" fill="#8ac06a"/><path d="M0 230h760v20H0z" fill="url(#rk-t-grass)" pointer-events="none"/><path d="M0 230h760v20H0z" fill="url(#rk-lit)" opacity=".35"/>${hzTree(30,232,1)}${hzTree(740,232,1.1)}`;
    for(let k=0;k<10;k++){const x=70+k*68,y=226+(k%2)*6;t+=hzHouse(x,y,1.2,{stilt:has('code'),shut:has('code'),broken:k<dmgN,roof:['#b5483a','#3a6aa8'][k%2]});}
    t+=`<path d="M0 248h760v${beach}H0z" fill="#ecd9a0"/><path d="M0 248h760v${beach}H0z" fill="url(#rk-t-soil)" pointer-events="none"/><path d="M0 248h760v${beach}H0z" fill="url(#rk-lit)" opacity=".35"/>`;
    if(has('dune'))t+=[...Array(13)].map((_,k)=>`<path d="M${k*60} 256q30-30 60 0" fill="#e0c880" stroke="#b8a060" stroke-width="2"/><path d="M${k*60+22} 244q-3-10 2-16M${k*60+32} 244q4-10 0-16" stroke="#5a8a3a" stroke-width="2.6" fill="none"/>`).join('');
    if(has('wall'))t+=`<rect x="0" y="246" width="760" height="18" fill="#a9adb5" stroke="#6a6e76" stroke-width="2"/>`;
    const sy=248+beach;t+=`<path d="M0 ${sy-surge}q95-10 190 0t190 0 190 0 190 0V420H0z" fill="url(#hzsea9)" opacity=".95"/><path d="M0 ${sy-surge}q95-10 190 0t190 0 190 0 190 0V420H0z" fill="url(#rk-t-ripple)" pointer-events="none"/><path d="M0 ${sy-surge}q95-10 190 0t190 0 190 0 190 0" stroke="#dff4ff" stroke-width="3" fill="none"/>`;
    if(R&&T>=1&&R.habOk)t+=`<g stroke="#1b2a4a" stroke-width="3" fill="none" stroke-linecap="round">${[[120,150],[150,136],[560,170],[590,160]].map(([x,y])=>`<path d="M${x-9} ${y}q5-6 9 0q4-6 9 0"/>`).join('')}</g>`;
    if(has('evac'))t+=`<path d="M380 220V90" stroke="#1f9d55" stroke-width="7" stroke-dasharray="14 8"/><path d="M364 100l16-24 16 24z" fill="#1f9d55"/>${hzPill(380,66,'Evacuation route',{anchor:'middle',bg:'#1f9d55',fg:'#fff',fs:13})}`;
    if(storm)t+=hzSpiral(620,110,46,T*900,.9)+hzRain(120,.55*storm,11);}
  if(R)t+=hzPill(14,32,(i===7?'The quake':i===6?'The flood':'The hurricane')+(T>=1?' is over':' is hitting…'),{bg:'#0f1d3a',fg:'#fff',fs:15});
  return t+hzVigR;}

/* ---------------- board ---------------- */
function hzBuild(G){const S=G.st,svg=ngSvg(HZ_W,HZ_H,'','ngsvg hzsvg','Hazard map');S.svg=svg;
  const act=k=>hzTap(k);svg.addEventListener('click',e=>{const n=e.target.closest&&e.target.closest('[data-z]');if(n)act(n.dataset.z);});
  svg.addEventListener('keydown',e=>{const n=e.target.closest&&e.target.closest('[data-z]');if(n&&(e.key==='Enter'||e.key===' ')){e.preventDefault();const k=n.dataset.z;act(k);setTimeout(()=>{const m=G.st.svg.querySelector(`[data-z="${k}"]`);if(m)m.focus();},0);}});
  hzStatic(G);return h('div',{class:'hzboard'},svg);}
function hzStatic(G){const S=G.st,L=G.L;if(!S.svg)return;
  S.svg.innerHTML=L.kind==='flood'?hzFloodArt(G):L.kind==='season'?hzSeasonArt(G):L.kind==='fault'?hzFaultArt(G):L.kind==='volcano'?hzVolcArt(G):L.kind==='plan'?hzPlanArt(G):hzWaveArt(G);}
function hzTap(k){const S=G.st,L=G.L;if(S.busy||G.done)return;
  if(L.kind==='flood')S.site=k;else if(L.kind==='season')S.buoy=k;else if(L.kind==='fault'){const i=+k;S.slots=S.slots.includes(i)?S.slots.filter(x=>x!==i):S.slots.length<L.pick?S.slots.concat(i):S.slots;}
  else if(L.kind==='tsunami'||L.kind==='quake')S.spot=k;else return;
  S.res=null;S.t=null;S.msg=null;S.mark=null;ngRender();}

/* ---------------- right column ---------------- */
function hzRight(G){const S=G.st,L=G.L,card=(t,sm,...k)=>h('div',{class:'hzcard'},h('div',{class:'hzcht'},h('b',null,t),sm?h('small',null,sm):null),...k),note=t=>h('p',{class:'hznote'},t);
  if(L.kind==='flood')return h('div',{class:'hzcol'},card('Flood record','50 years',h('table',{class:'hztab'},h('tr',null,h('th',null,'Zone'),h('th',null,'Height'),h('th',null,'Floods')),...HZ_ZONES.slice().sort((a,b)=>b.el-a.el).map(z=>h('tr',{class:S.site===z.id?'on':''},h('td',null,z.id+' · '+z.n),h('td',null,z.el+' m'),h('td',null,h('b',null,String(L.floods[z.id]))))))),
    card('New school',S.site?HZ_ZONES.find(z=>z.id===S.site).n:'tap a zone on the map',note('Schools are also emergency shelters, so they need to stay dry.')));
  if(L.kind==='season')return h('div',{class:'hzcol'},card('Weather buoy',S.buoy?L.buoys[S.buoy].n:'tap a spot on the map',note('A buoy measures wind, waves and air pressure. The sooner it feels a storm, the more warning the town gets.')),
    S.res&&S.t>=1?card('Warning time',null,h('div',{class:'hzbig'},`${L.buoys[S.buoy].warn} hours`)):null);
  if(L.kind==='fault')return h('div',{class:'hzcol'},card('Seismometers',`${S.slots.length} of ${L.pick} placed`,note('A seismometer records shaking. Close to the fault, it feels a quake first and most clearly.')),
    S.res&&S.t>=1?card('Result',null,note(`${S.slots.filter(hzNear).length} of your ${L.pick} sensors are near the fault.`)):null);
  if(L.kind==='tsunami')return h('div',{class:'hzcol'},card('The math',null,note('Warning minutes = sensor’s distance from town ÷ 700 km/h × 60.'),S.spot?note(`Your sensor: ${L.spots[S.spot].n}.`):null),
    S.res&&S.t>=1?card('Warning time',null,h('div',{class:'hzbig'},hzTsu(L,S.spot)+' minutes')):null,card('Evacuation',null,note(`People on the beach need about ${L.need} minutes to reach high ground.`)));
  if(L.kind==='quake')return h('div',{class:'hzcol'},card('The math','seconds',h('table',{class:'hztab'},h('tr',null,h('td',null,'S waves reach the city'),h('td',null,h('b',null,`70 ÷ 3.5 = 20 s`))),S.spot?h('tr',null,h('td',null,'Sensor detects the P wave'),h('td',null,h('b',null,`${L.spots[S.spot].d} ÷ 6 = ${(L.spots[S.spot].d/6).toFixed(1)} s`))):null,h('tr',null,h('td',null,'Sending the alert'),h('td',null,h('b',null,'5 s'))))),
    S.res&&S.t>=1?card('Warning time',null,h('div',{class:'hzbig'},Math.max(0,hzQk(L,S.spot))+' seconds')):null);
  if(L.kind==='volcano')return h('div',{class:'hzcol'},card('What the signals mean',null,note('Small quakes: magma cracking rock as it rises. Swelling: magma pushing the ground up. Gas: magma near the surface letting gas escape.')));
  const c=hzPlan(L,S.acts),R=S.res&&S.t>=1?S.res:null,met=(n,v,goal,lowGood,mx)=>h('div',{class:'hzmet'+(v==null?'':(lowGood?v<=goal:v>=goal)?' ok':' no')},h('span',null,n),h('i',null,h('em',{style:`width:${v==null?0:Math.min(100,v/mx*100)}%`}),h('u',{style:`left:${goal/mx*100}%`})),h('b',null,v==null?(lowGood?'≤ ':'≥ ')+goal:String(v)));
  return h('div',{class:'hzcol'},card('Goals',R?'results':'run it to find out',met(L.metric,R?R.v:null,L.goal,true,L.max),L.metric2?met(L.metric2.n,R?R.hab:null,L.metric2.goal,false,100):null,
      h('div',{class:'hzmet'+(R?(R.need?' ok':' no'):'')},h('span',null,L.need==='drill'?'Students trained':'People warned'),h('b',null,R?(R.need?'yes':'no'):'needed')),R&&R.by.length?h('div',{class:'hzwhy'},R.by.map(([n,v])=>`${n} ${v>0?'+':''}${v}`).join(' · ')):null),
    card('Budget',`${hzMoney(c.cost)} of ${hzMoney(L.budget)}`,h('div',{class:'hzbud'},h('em',{class:c.cost>L.budget?'over':'',style:`width:${Math.min(100,c.cost/L.budget*100)}%`}))));
}

/* ---------------- side ---------------- */
function hzSide(G){const S=G.st,L=G.L,lock=S.busy||G.done,out=[];let n=1;
  const step=(t,sm)=>h('div',{class:'osl'},h('span',{class:'stepchip'},String(n++)),t,sm?h('small',null,sm):null);
  const reset=()=>{S.res=null;S.t=null;S.mark=null;S.msg=null;};
  const q=(t,opts,key,cls)=>h('div',{class:'sfq'},h('b',null,t),ngChoices(opts,S[key],v=>{S[key]=v;reset();ngRender();},{cls,locked:lock,label:t,mark:S.mark&&S.mark[key]?{[S[key]]:S.mark[key]}:null}));
  const slide=(lab,min,max,stp,unit)=>{const sl=h('input',{type:'range',min,max,step:stp,value:S.pred==null?Math.round((min+max)/2/stp)*stp:S.pred,disabled:lock,'aria-label':lab,class:'hzrange'});
    sl.oninput=()=>{S.pred=+sl.value;reset();ngRender();setTimeout(()=>{const e=document.querySelector('#ngSide .hzrange');if(e)e.focus();},0);};
    return h('div',{class:'hzslide'},h('b',null,lab),h('div',{class:'hzsl'},sl,h('output',null,S.pred==null?'—':S.pred+unit)));};
  const go=(lab,ok)=>ngBtn([I('play'),S.busy?' Running…':' '+lab],hzRun,'good',{disabled:lock||!ok,style:'width:100%;font-size:17px'});
  const chips=(map,cur,key)=>h('div',{class:'hzchips'},...Object.keys(map).map(k=>h('button',{type:'button',class:'hzchip'+(cur===k?' on':''),disabled:lock,'aria-pressed':cur===k?'true':'false',onclick:()=>{S[key]=k;reset();ngRender();}},map[k].n)));
  if(L.kind==='flood'){out.push(step('Predict'));out.push(q(L.q.t,L.q.o,'top','hzgrid2'));out.push(step('Site the school','tap a zone'));
    out.push(h('div',{class:'hzchips'},...HZ_ZONES.map(z=>h('button',{type:'button',class:'hzchip'+(S.site===z.id?' on':''),disabled:lock,onclick:()=>hzTap(z.id)},z.id+' '+z.n))));out.push(go('Run the next big storm',S.top&&S.site));}
  else if(L.kind==='season'){out.push(step('Predict'));out.push(q(L.q.t,L.q.o,'top','hzgrid2'));out.push(step('Place the buoy','tap a spot'));out.push(chips(L.buoys,S.buoy,'buoy'));out.push(go('Run the next storm',S.top&&S.buoy));}
  else if(L.kind==='fault'){out.push(step('Predict'));out.push(q(L.q.t,ngMix(L.q.o),'top','col'));out.push(step(`Place ${L.pick} seismometers`,'tap the spots'));
    out.push(h('div',{class:'hzchips'},...HZ_SLOTS.map((_,i)=>{const on=S.slots.includes(i);return h('button',{type:'button',class:'hzchip'+(on?' on':''),disabled:lock||(!on&&S.slots.length>=L.pick),onclick:()=>hzTap(String(i))},`Spot ${i+1}`);})));out.push(go('Run the next quake',S.top&&S.slots.length===L.pick));}
  else if(L.kind==='tsunami'||L.kind==='quake'){out.push(step('Place the sensor'));out.push(chips(L.spots,S.spot,'spot'));out.push(step('Predict'));
    out.push(L.kind==='tsunami'?slide('Minutes of warning:',0,90,1,' min'):slide('Seconds of warning:',0,20,.5,' s'));out.push(go(L.kind==='tsunami'?'Run the tsunami':'Run the quake',S.spot&&S.pred!=null));}
  else if(L.kind==='volcano'){out.push(step('Read the 3 graphs','on the left'));out.push(q(L.q2.t,ngMix(L.q2.o),'why','col'));out.push(step('Set the alert'));out.push(q(L.q.t,L.q.o,'top','col'));out.push(go('See what happens',S.top&&S.why));}
  else{const c=hzPlan(L,S.acts);out.push(step('Choose defenses',`${hzMoney(c.cost)} of ${hzMoney(L.budget)}`));
    out.push(h('div',{class:'hzacts'},...Object.keys(L.acts).map(k=>{const A=L.acts[k],on=S.acts.includes(k),can=on||c.cost+A.cost<=L.budget;
      return h('button',{type:'button',class:'hzact'+(on?' on':''),disabled:lock||!can,'aria-pressed':on?'true':'false',onclick:()=>{S.acts=on?S.acts.filter(x=>x!==k):S.acts.concat(k);reset();ngRender();}},h('b',null,A.n,h('span',null,A.cost?hzMoney(A.cost):'free')),h('small',null,A.d));})));
    out.push(step('Predict'));out.push(slide(L.metric+':',0,L.max,L.max>100?5:5,''));out.push(go('Run it',S.acts.length&&S.pred!=null));}
  return out;}

/* ---------------- run and check ---------------- */
const hzWait=ms=>new Promise(r=>setTimeout(r,ms));
async function hzRun(){const S=G.st,L=G.L;if(S.busy||G.done)return;
  S.res=L.kind==='plan'?hzPlan(L,S.acts):{};if(ngT()){S.t=1;return hzCheck();}
  const key=G.key,lv=G.i,alive=()=>G&&G.key===key&&G.i===lv&&G.st===S,n=L.kind==='quake'||L.kind==='tsunami'?40:24;
  S.busy=true;S.t=0;ngRender();for(let f=1;f<=n;f++){if(!Art.reduced())await hzWait(70);if(!alive())return;S.t=f/n;hzStatic(G);}
  S.busy=false;hzCheck();}
function hzCheck(){const S=G.st,L=G.L,lines=[],say=(ok,t)=>lines.push(h('div',null,ok?'✓ ':'✗ ',...ngRich(t)));let design=true,pred=true,frac=1;S.mark={};
  if(L.kind==='flood'){const a=S.top===L.ans,sz=HZ_ZONES.find(z=>z.id===S.site),b=L.floods[S.site]===0;S.mark={top:a?'ok':'no'};design=a&&b;
    say(a,a?'**The marsh** flooded first. It is the lowest ground (2 m) and flooded 11 times in 50 years.':`It hit **the marsh** first: the lowest ground, with 11 floods in 50 years. ${S.top==='A'?'The hilltop has never flooded.':'Check the height and the flood count.'}`);
    say(b,b?`The school on the **${sz.n}** stayed dry. It has never flooded.`:`The ${sz.n} has flooded ${L.floods[S.site]} time${L.floods[S.site]>1?'s':''}. Pick a zone with no floods in the record.`);frac=(a+b)/2;}
  else if(L.kind==='season'){const a=S.top===L.ans,b=S.buoy===L.bans;S.mark={top:a?'ok':'no'};design=a&&b;
    say(a,a?'**September** has the most hurricanes: 24 of 48. The ocean is warmest then.':`${L.q.o.find(o=>o[0]===S.top)[1]} had ${L.months.find(m=>m[0]===S.top)[1]}. **September** had the most, 24 of 48. Go by the tallest bar, not by when the season starts.`);
    say(b,b?'The buoy far out to the **southeast** felt the storm 48 hours before it hit.':`The ${L.buoys[S.buoy].s} gave only ${L.buoys[S.buoy].warn} hours of warning. A sensor near the town feels the storm when it is almost here. Storms come from the southeast, so put the buoy far out that way.`);frac=(a+b)/2;}
  else if(L.kind==='fault'){const a=S.top===L.ans,near=S.slots.filter(hzNear).length,b=near===L.pick;S.mark={top:a?'ok':'no'};design=a&&b;
    say(a,a?'The next quake struck **along the fault**, like nearly every dot on the map.':S.top==='last'?'Faults slip at many points along their length, not always the same spot.':'The record shows quakes line up along the fault. They aren’t random.');
    say(b,b?'All 3 seismometers sit near the fault, so they caught the quake fast and clearly.':`${near?'Only '+near+' of your 3 sensors are':'None of your sensors is'} near the fault. Sensors far away feel the quake late and weakly. Put them where the quakes happen.`);frac=(a+b)/2;}
  else if(L.kind==='tsunami'){const m=hzTsu(L,S.spot),okD=m>=L.need,pOk=Math.abs(S.pred-m)<=5;design=okD;pred=pOk;
    say(okD,okD?`**${m} minutes** of warning: enough to reach high ground.`:`Only **${m} minutes** of warning${m===0?': the beach gauge feels the wave when it is already arriving':''}. A sensor close to shore feels the wave when it has nearly arrived. Move it farther out to sea.`);
    say(pOk,pOk?`Your prediction (${S.pred} min) was close.`:`You predicted ${S.pred} minutes. ${L.spots[S.spot].d} ÷ 700 × 60 = ${m}.`);frac=(okD+pOk)/2;}
  else if(L.kind==='quake'){const s=Math.max(0,hzQk(L,S.spot)),okD=s>=L.need,pOk=Math.abs(S.pred-s)<=1.5;design=okD;pred=pOk;
    say(okD,okD?`**${s} seconds** of warning: enough to drop, cover and hold on.`:`Only **${s} seconds**${s===0?': the city feels the shaking before the alert':''}. A sensor closer to the fault detects the quake sooner.`);
    say(pOk,pOk?`Your prediction (${S.pred} s) was close.`:`You predicted ${S.pred} s. 20 − ${(L.spots[S.spot].d/6).toFixed(1)} − 5 = ${s}.`);frac=(okD+pOk)/2;}
  else if(L.kind==='volcano'){const a=L.ans.includes(S.top),b=S.why===L.ans2;S.mark={top:a?'ok':'no',why:b?'ok':'no'};design=a&&b;
    say(a,a?`**${S.top==='red'?'Red':'Orange'}** was right. The volcano erupted 9 days later, and the valley was ready.`:`${S.top==='green'?'Green means nothing is changing, but':'Yellow means watch, but'} all three signals jumped in week 4. The volcano erupted 9 days later. **Orange or red** was needed.`);
    say(b,b?'All three signals rising together is the strongest warning sign.':S.why==='quakes'?'The swelling and the gas rose too. All three together are the strongest sign.':'Volcanoes do give signs: quakes, swelling and gas.');frac=(a+b)/2;}
  else{const R=S.res;design=R.ok;pred=Math.abs(S.pred-R.v)<=Math.max(5,R.v*.15);
    say(R.v<=L.goal,R.v<=L.goal?`**${L.out(R.v)}**. That meets the goal of ${L.goalTxt}.`:`**${L.out(R.v)}**. The goal is ${L.goalTxt}.`);
    if(L.metric2)say(R.habOk,R.habOk?`Habitat: **${R.hab}** points. The beach and marsh survived.`:`Habitat: **${R.hab}** points, below ${L.metric2.goal}. The seawall washed the beach away.`);
    say(R.need,R.need?(L.need==='drill'?'Students practiced drop, cover and hold on.':'People got warned in time.'):(L.need==='drill'?'Without drills, students don’t know what to do. A strong building alone isn’t enough.':'Without a warning, people stayed in harm’s way. Defenses can fail, so people need time to get out.'));
    if(S.acts.includes('glass')&&!design)say(false,'The glass entrance made the building weaker in a quake.');
    say(pred,pred?`Your prediction (${S.pred}) was close.`:`You predicted ${S.pred}, but it was ${R.v}. Add up what each choice does to ${L.base}.`);frac=((design?1:0)+(pred?1:0))/2;}
  if(ngT())return ngTDone(frac);G.tries++;
  if(design){G.detail={mistakes:G.miss,prediction:pred?'close':'off'};S.msg=['ok',lines];fx.pop({icon:'warning',text:'Town ready!',kind:'great'});ngRender();
    ngWin(ngStars(G.miss+(pred?0:1),0,1),[G.miss?`${G.miss} mistake${G.miss>1?'s':''} along the way. `:'No mistakes! ',pred?'':'Your prediction was off, so this costs a star.']);return;}
  G.miss++;S.msg=['no',lines];fx.pop({icon:'warning',text:'Not yet. Read why.',kind:'oops'});ngRender();ngSay('Read the ✗ lines, change your plan, then run it again.','alert','.hzright');}

/* ---------------- definition ---------------- */
ngDef({key:'hazard',name:'Hazard HQ',ic:'warning',std:'MS-ESS3-2',subj:'earth',cap3:true,wide:true,winDelay:900,
  short:'Read flood, hurricane and earthquake records to forecast the next one, place warning sensors, and defend a town on a budget.',
  menuDesc:'Run the hazard center. Use 50 years of floods, hurricanes and earthquakes to forecast where and when the next one will hit. Place tsunami and earthquake sensors to buy minutes of warning, read a volcano’s signals, and defend a town on a budget.',
  intro:'You run the hazard center. **Predict** first: where, when, or how much warning. Then **run** the storm or the quake and see if you were ready.',
  how:['**Read** the record or the sensors.','**Predict**, then place sensors or choose defenses and **run** it.','A missed goal is a mistake, and a far-off prediction costs a star. No mistakes earns 3 stars.'],
  levels:HZ_LEVELS,packs:HZ_PACKS,
  cheer:['Town ready!','Great forecast!','Hazard expert!'],
  thumb:()=>ngWrap('hz','#7a2a2a',`<rect width="320" height="180" fill="#2a3a5a"/><path d="M0 120q80-20 160 0t160-10V180H0z" fill="#2f7ac0"/><path d="M0 130q80-30 160-6t160-14" stroke="#bfe8ff" stroke-width="4" fill="none"/>
    <path d="M40 110l60-70 60 70z" fill="#6a5a4a"/><path d="M90 40q10-6 20 0" stroke="#e5484d" stroke-width="6"/><circle cx="100" cy="30" r="10" fill="#b8b2a4" opacity=".6"/>
    <g transform="translate(230 70)"><circle r="36" fill="none" stroke="#fff" stroke-width="5" opacity=".8"/><path d="M-12 -32q44 8 20 60M12 32q-44-8-20-60" stroke="#fff" stroke-width="6" fill="none"/></g>
    <g transform="translate(160 150)"><path d="M-16 10l16-28 16 28z" fill="#ffd23f" stroke="#7a5a0a" stroke-width="2"/><text y="6" text-anchor="middle" font-size="16" font-weight="900" fill="#3a2a0a" font-family="Fredoka,system-ui">!</text></g>`),
  mini:L=>h('span',{class:'wjmini'},I(L.kind==='plan'?'warning':'eye')),
  start(G){G.st={res:null,t:null,mark:null,msg:null,busy:false,svg:null,pred:null,top:null,why:null,acts:[],slots:[],site:null,buoy:null,spot:null};},
  hud(G){return {label:'Mistakes',val:G.miss,target:'3 ★ = right the first time, prediction close'};},
  render(G,main,side){const S=G.st;
    if(!S.svg||!S.svg.isConnected)ngRC(main,h('div',{class:'hzmain'},h('div',{class:'hzleft'},hzBuild(G)),h('div',{class:'hzright'},hzRight(G),S.msg?h('div',{class:'ppmsg hzmsg '+S.msg[0]},...S.msg[1]):null)));
    else{hzStatic(G);const R=main.querySelector('.hzright');if(R)ngRC(R,hzRight(G),S.msg?h('div',{class:'ppmsg hzmsg '+S.msg[0]},...S.msg[1]):null);}
    ngRC(side,...hzSide(G));if(S.msg||S.busy||G.done)return;const L=G.L,say=(t,at)=>ngSay(t,null,at);
    if(L.kind==='flood'){if(!S.top)say('**Step 1:** Read the flood record. Predict where the next flood will hit.','#ngSide .sfq');else if(!S.site)say('**Step 2:** Tap a zone on the map for the new school.','.hzleft');else say('**Step 3:** Press **Run the next big storm**.','#ngSide .btn.good');}
    else if(L.kind==='season'){if(!S.top)say('**Step 1:** Read the bar graph. Predict the riskiest month.','#ngSide .sfq');else if(!S.buoy)say('**Step 2:** Tap a spot on the map for the weather buoy.','.hzleft');else say('**Step 3:** Press **Run the next storm**.','#ngSide .btn.good');}
    else if(L.kind==='fault'){if(!S.top)say('**Step 1:** Study the dots. Predict where the next quake will be.','#ngSide .sfq');else if(S.slots.length<L.pick)say(`**Step 2:** Tap ${L.pick} spots on the map for seismometers.`,'.hzleft');else say('**Step 3:** Press **Run the next quake**.','#ngSide .btn.good');}
    else if(L.kind==='tsunami'||L.kind==='quake'){if(!S.spot)say('**Step 1:** Tap a sensor spot on the map.','.hzleft');else if(S.pred==null)say('**Step 2:** Use the math on the right to predict the warning time.','.hzslide');else say('**Step 3:** Run it and watch the waves.','#ngSide .btn.good');}
    else if(L.kind==='volcano'){if(!S.why)say('**Step 1:** Read the 3 graphs. Which signals point to an eruption?','#ngSide .sfq');else if(!S.top)say('**Step 2:** Set the alert level.','#ngSide .sfq:last-of-type');else say('**Step 3:** Press **See what happens**.','#ngSide .btn.good');}
    else{if(!S.acts.length)say('**Step 1:** Choose defenses within the budget. Read every goal.','.hzacts');else if(S.pred==null)say('**Step 2:** Predict the result.','.hzslide');else say('**Step 3:** Press **Run it**.','#ngSide .btn.good');}},
  hints(G){const L=G.L,sol=hzSolve(L);
    if(L.kind==='flood')return [L.clue,'Find the lowest zone with the most dots. For the school, find a zone with no dots at all.','The next flood hits the **marsh**. Put the school on the **hilltop** or the **ridge**, which never flooded.'];
    if(L.kind==='season')return [L.clue,'The tallest bar is September. Storms here come from the southeast.','**September**. Put the buoy **southeast, far out at sea**: it feels storms 48 hours early.'];
    if(L.kind==='fault')return [L.clue,'Nearly every dot sits on the dashed fault line.','The next quake will be **along the fault**. Use spots **1, 3 and 6**, which sit on the fault.'];
    if(L.kind==='tsunami')return [L.clue,'The farther out the sensor, the sooner it feels the wave.','The **buoy 800 km out**: 800 ÷ 700 × 60 = about **69 minutes**.'];
    if(L.kind==='quake')return [L.clue,'The sensor 10 km away detects the P wave after 10 ÷ 6 = 1.7 seconds.','The **sensor 10 km from the fault**: 20 − 1.7 − 5 = about **13 seconds**.'];
    if(L.kind==='volcano')return [L.clue,'In week 4, quakes are 20 times week 1, the ground rose 30 mm and gas jumped.','All three are rising together. Set **orange or red**.'];
    return [L.clue,'Check every goal, not just the main one. One cheap choice is required.',`One plan that works: **${sol.s.map(k=>L.acts[k].n.toLowerCase()).join('**, **')}** (${hzMoney(sol.cost)}), about **${sol.v}**.`];},
  onHint(G){}
});

SC_BANK.push(
SQ('hz1','hazard','How can past flood records help a town decide where to build a new school?',[
 [['past','record*','history','before'],'You used the record. Great!',['What does the record show?','Where floods happened before.','Say "...the records show where it flooded before..."']],
 [['low','high','height','never','dry','safe'],'You picked safe ground. Excellent!',['Where should the school go?','On high ground that never flooded.','Say "...so build on high ground that never flooded."']]],
 'The records show where it flooded before, so the town can build the school on high ground that never flooded.','Past flood records help because...'),
SQ('hz2','hazard','Why does a tsunami buoy far out at sea give more warning than a sensor on the beach?',[
 [['far','farther','distance','sooner','earlier','first'],'You talked about distance. Great!',['Which sensor feels the wave first?','The one far out at sea.','Say "...it feels the wave sooner..."']],
 [['time','minutes','travel','reach'],'You talked about time. Excellent!',['What does the head start give people?','Time to get to high ground.','Say "...so people have more time before it reaches the town."']]],
 'The buoy far out feels the wave sooner, so the wave still has a long way to travel and people get more time before it reaches town.','The far buoy gives more warning because...'),
SQ('hz3','hazard','Why are dunes and marshes a good defense against hurricanes?',[
 [['surge','wave*','water','slow*','absorb*'],'You explained how they stop water. Great!',['What do dunes and marshes do to the storm surge?','They slow it and soak it up.','Say "...they slow the storm surge..."']],
 [['habitat','animal*','plant*','nature','beach'],'You named the habitat. Excellent!',['What else do they protect?','Habitat for plants and animals.','Say "...and they keep habitat for animals."']]],
 'Dunes and marshes slow and absorb the storm surge, and they keep the beach and habitat for plants and animals.','Dunes and marshes help because...')
);
