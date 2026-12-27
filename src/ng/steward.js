/* ================= EARTH 7: PLANET STEWARD (MS-ESS3-3, ESS3-4, ESS3-5) =================
   "Run the town's environment office." One town, a river, a school, a landfill, a power plant.

   SOURCE / PLAN (ESS3-3): design a way to MONITOR an impact (place two sensors on the river so the
     readings prove which source pollutes it), then MINIMIZE it: pick fixes within a budget and
     PREDICT where the measurement ends up. Monitoring alone never fixes anything.
   POP / COMPARE (ESS3-4): total impact = number of people × what each person uses. Predict the
     year the landfill fills, stretch it with recycling and compost, and compare a big town that
     uses little per person with a small town that uses a lot.
   FACTOR / PLAN / PATH (ESS3-5): read 140 years of temperature, CO2 and the Sun's output; pick the
     factor that explains the warming. Cut a town's carbon on a budget, then choose a world
     emissions path and predict the warming in 2100 from the total CO2 added.

   Pre/Post-Test (levels 2, 5, 8): one try, scored on the plan and the prediction. No timers.
   Climate numbers are rounded from NASA, NOAA and IPCC summaries. */

SUBJ_GAMES.earth.push('steward');SUBJ_OF.steward='earth';

const PZ_W=760,PZ_H=420,PZ_Y0=2026;
const pzMoney=n=>n>=1e6?'$'+(n/1e6).toLocaleString('en-US',{maximumFractionDigits:1})+'M':'$'+n.toLocaleString('en-US');

/* ---------------- the river (ESS3-3) ---------------- */
const PZ_SRC={farm:{n:'Hay farm',x:150},fact:{n:'Factory pipe',x:320},drain:{n:'Storm drain from the neighborhoods',x:480},plant:{n:'Sewage treatment plant',x:640}};
const PZ_SLOT=[60,235,400,560,720];
/* nitrate at a point on the river: upstream 1, plus each polluting source above it */
function pzNit(L,x){let v=L.base;Object.keys(L.add).forEach(k=>{if(PZ_SRC[k].x<x)v+=L.add[k];});return v;}

/* ---------------- landfill and water (ESS3-4) ---------------- */
function pzFill(L,acts){
  let f=1,cost=0,exp=false;(acts||[]).forEach(k=>{const A=L.acts[k];f*=A.f||1;cost+=A.cost;if(A.exp)exp=true;});
  let p=L.pop0,used=0,y=0;const ser=[0];
  while(y<80){used+=p*L.kg*(exp?0:f)*365/1000;p*=1+L.grow;y++;ser.push(Math.min(L.cap,used));if(used>=L.cap)break;}
  return {years:used>=L.cap?y:99,ser,f,cost,exp};
}

/* ---------------- plans with a measured value (ESS3-3, ESS3-5) ---------------- */
function pzPlan(L,acts){let v=L.base,cost=0;const by=[];(acts||[]).forEach(k=>{const A=L.acts[k];v+=A.fx;cost+=A.cost;by.push([A.short,A.fx]);});
  v=Math.max(L.floor||0,Math.round(v*10)/10);return {v,cost,by,ok:L.dir==='down'?v<=L.goal:v>=L.goal};}
function pzSubsets(keys){const out=[];for(let m=0;m<(1<<keys.length);m++)out.push(keys.filter((k,i)=>m&(1<<i)));return out;}

/* ---------------- climate (ESS3-5) ---------------- */
/* temperature above 1880s (°C), CO2 (ppm) and solar output change (W/m², from the 1880s) */
const PZ_REC=(()=>{const lerp=(pts,y)=>{for(let k=1;k<pts.length;k++)if(y<=pts[k][0]){const [a,va]=pts[k-1],[b,vb]=pts[k];return va+(vb-va)*(y-a)/(b-a);}return pts[pts.length-1][1];};
  const CO=[[1880,291],[1900,296],[1920,303],[1940,310],[1950,311],[1960,317],[1970,326],[1980,339],[1990,354],[2000,369],[2010,389],[2020,412]];
  const TE=[[1880,0],[1900,.05],[1910,-.1],[1920,.03],[1940,.3],[1950,.2],[1960,.3],[1970,.3],[1980,.5],[1990,.7],[2000,.85],[2010,1],[2020,1.2]];
  const VOL=[1883,1902,1963,1991],yrs=[],T=[],C=[],S=[];
  for(let y=1880;y<=2020;y++){yrs.push(y);C.push(Math.round(lerp(CO,y)));
    const dip=VOL.reduce((a,v)=>a+(y>=v&&y<v+3?-.18*(1-(y-v)/3):0),0);T.push(Math.round((lerp(TE,y)+dip+Math.sin(y*2.3)*.04)*100)/100);
    S.push(Math.round((Math.sin((y-1880)/11*Math.PI*2)*.45+(y<1955?(y-1880)/75*.3:.3-(y-1955)/65*.1))*100)/100);}
  return {yrs,T,C,S,VOL};})();
const PZ_PATH={rise:{n:'Keep rising to 2100',d:'Emissions double by 2100.',cum:4500},flat:{n:'Stay level',d:'The world keeps emitting 40 billion tons a year.',cum:3000},
  z70:{n:'Fall to zero by 2070',d:'Emissions drop steadily and reach zero in 2070.',cum:900},z50:{n:'Fall to zero by 2050',d:'Fast cuts: zero by 2050.',cum:500}};
const pzWarm=k=>Math.round((1.2+PZ_PATH[k].cum*.00045)*10)/10;

/* ---------------- levels ---------------- */
const PZ_LEVELS=[
  /* Pack 1: Monitor and fix (ESS3-3) */
  {name:'Find the source',kind:'source',base:1,add:{drain:6},ans:'drain',sensors:2,
   story:'The town beach has too much nitrate, which feeds algae. Place 2 sensors on the river so the readings prove where it comes from. Then predict the source.',
   clue:'A sensor reads everything that flows in upstream of it. Two sensors on either side of a source tell you what that source adds.',
   fact:'Scientists find pollution sources the same way: they sample above and below each pipe or drain. Lawn fertilizer washed into storm drains is a common source of nitrate.'},
  {name:'Clean the river',kind:'plan',metric:'Nitrate at the beach',unit:'mg/L',base:7,goal:3,dir:'down',budget:8000,max:10,step:.5,floor:.5,
   acts:{rain:{n:'Rain gardens by the storm drains',short:'Rain gardens',d:'Plants and soil soak up runoff before it reaches the drain.',cost:4000,fx:-2.5},
     ban:{n:'No lawn fertilizer in fall',short:'Fall fertilizer rule',d:'Fertilizer put down before winter rains washes off.',cost:1000,fx:-1.5},
     wet:{n:'Wetland where the drain empties',short:'Wetland',d:'Wetland plants take up nitrate from the water.',cost:6000,fx:-3},
     sweep:{n:'Sweep the streets every week',short:'Street sweeping',d:'Picks up leaves and grass clippings before rain.',cost:2000,fx:-1},
     buoy:{n:'A monitoring buoy at the beach',short:'Monitoring buoy',d:'Measures nitrate every hour and sends the data to the town.',cost:1000,fx:0}},
   story:'Nitrate at the beach is 7 mg/L. Get it to 3 or less with $8,000. Then predict where it ends up.',
   clue:'The sensors showed the source: lawns, through the storm drains. Measuring shows the problem, but only fixes lower it.',
   fact:'Rain gardens and wetlands can remove a large share of the nitrogen in runoff before it reaches a lake or river.'},
  {name:'Smoggy school',kind:'plan',metric:'Fine particles in classrooms',unit:'µg/m³',base:28,goal:15,dir:'down',budget:8000,max:35,step:1,floor:5,
   acts:{idle:{n:'No-idling zone for buses and cars',short:'No-idling zone',d:'Engines off while waiting at the curb.',cost:1000,fx:-6},
     trees:{n:'Plant a tree wall along the highway',short:'Tree wall',d:'Dense evergreens catch some particles from the traffic.',cost:5000,fx:-5},
     move:{n:'Move the bus line away from the air intake',short:'Moving the bus line',d:'The school’s fresh-air vent is right above the bus line.',cost:2000,fx:-4},
     filt:{n:'High-grade air filters in classrooms',short:'Air filters',d:'Filters clean the air the vents bring in.',cost:6000,fx:-9},
     sign:{n:'Post “clean air” signs',short:'Signs',d:'Signs ask drivers to think about the air.',cost:500,fx:0}},
   story:'A school sits next to a highway. Sensors show 28 µg/m³ of fine particles in classrooms. Get it to 15 or less with $8,000.',
   clue:'Cut what goes in at the source (engines), what reaches the building, and what gets through the vents.',
   fact:'Fine particles (PM2.5) are smaller than a hair’s width and get deep into the lungs. Schools near busy roads often use filters and no-idling rules.'},
  /* Pack 2: People and resources (ESS3-4) */
  {name:'Landfill countdown',kind:'pop',pop0:20000,grow:.03,kg:1.8,cap:600000,
   q:{t:'What makes the landfill fill faster each year?',o:[['both','More people, and each one throws away the same amount'],['people','Only the number of people'],['trash','Only how much each person throws away'],['none','Nothing. It fills at the same rate every year']]},
   wmis:{people:'The number of people matters, and so does how much each one throws away. Total = people × trash per person.',trash:'Trash per person matters, but the town also grows 3% a year, so there are more people throwing it away.',none:'The town grows every year, so each year adds more trash than the one before.'},
   story:'The town has 20,000 people, growing 3% a year. Each person throws away 1.8 kg of trash a day. The landfill has room for 600,000 tons. Predict the year it fills.',
   clue:'Each year’s trash = people × 1.8 kg × 365 days. And each year there are more people.',
   fact:'The average American throws away about 2.2 kg of trash a day. About half of it could be recycled or composted.'},
  {name:'Stretch the landfill',kind:'pop',pop0:20000,grow:.03,kg:1.8,cap:600000,goal:40,budget:5000000,
   acts:{recy:{n:'Curbside recycling',short:'Recycling',d:'Paper, cans, bottles and plastic go to recycling, not the landfill.',cost:3000000,f:.75},
     comp:{n:'Food-scrap composting',short:'Composting',d:'Food and yard scraps become compost for parks and farms.',cost:2000000,f:.8},
     bag:{n:'Pay-per-bag trash pickup',short:'Pay-per-bag',d:'Families pay for each bag, so they throw away less.',cost:500000,f:.85},
     ship:{n:'Truck the trash to another state',short:'Shipping it away',d:'Another state’s landfill takes it. The town still makes the same trash.',cost:2000000,exp:true}},
   story:'The landfill fills in 30 years. Make it last at least 40 years by cutting how much trash each person makes. You have $5 million.',
   clue:'Each program cuts trash per person. Cuts multiply: 0.75 × 0.8 = 0.6 of the trash.',
   fact:'Towns with pay-per-bag pickup often cut their trash by 25% to 45%. Composting keeps food scraps from making methane in landfills.'},
  {name:'Two towns',kind:'compare',
   towns:{A:{n:'Lakeview',pop:30000,use:300},B:{n:'Riverton',pop:50000,use:150}},
   q:{t:'Which town uses more water each day?',o:[['A','Lakeview (30,000 people)'],['B','Riverton (50,000 people)'],['same','They use the same']]},ans:'A',
   q2:{t:'Why?',o:[['both','Total use = people × use per person'],['people','The town with more people always uses more'],['area','The bigger town has more land']]},ans2:'both',
   story:'Lakeview has 30,000 people. Each uses 300 liters of water a day. Riverton has 50,000 people. Each uses 150 liters. Predict which town uses more water.',
   clue:'Multiply: people × liters per person.',
   fact:'People in some countries use 10 times more water and energy per person than in others. Impact depends on both how many people and how much each one uses.'},
  /* Pack 3: A warming world (ESS3-5) */
  {name:'Read the record',kind:'factor',
   q:{t:'Which factor best explains the warming since 1950?',o:[['co2','More CO2 from burning fossil fuels'],['sun','The Sun got brighter'],['volc','More volcanoes'],['none','Nothing. It’s a natural wobble']]},ans:'co2',
   q2:{t:'If CO2 keeps rising, temperature will most likely…',o:[['up','Keep rising'],['flat','Stay where it is'],['down','Start falling']]},ans2:'up',
   wmis:{sun:'The Sun’s output graph is almost flat since 1950, and even slightly down. It can’t explain the rise.',volc:'Volcano years show short dips in temperature. Volcanoes cool the planet for a year or two.',none:'Natural wobbles go up and down. This rise follows CO2 for 70 years.'},
   story:'Here are 140 years of data: global temperature, CO2 in the air, and the Sun’s energy output. Use the evidence to explain the warming.',
   clue:'Which graph has the same shape as the temperature graph?',
   fact:'CO2 in the air was about 280 ppm before the Industrial Revolution. In 2020 it passed 410 ppm, higher than at any time in at least 800,000 years.'},
  {name:'Town carbon plan',kind:'plan',metric:'Town CO2 a year',unit:'thousand tons',base:100,goal:55,dir:'down',budget:10000000,max:110,step:1,floor:10,
   acts:{sol:{n:'Buy power from solar and wind farms',short:'Solar and wind',d:'Electricity comes from sunlight and wind, not coal and gas.',cost:5000000,fx:-28},
     bus:{n:'Electric buses and bike lanes',short:'Buses and bikes',d:'Fewer car trips, and buses with no tailpipe.',cost:3000000,fx:-10},
     ins:{n:'Insulate buildings, add heat pumps',short:'Insulation and heat pumps',d:'Buildings lose less heat and burn less gas.',cost:4000000,fx:-12},
     meth:{n:'Capture methane at the landfill',short:'Methane capture',d:'Rotting trash makes methane, a strong greenhouse gas.',cost:1000000,fx:-6},
     tree:{n:'Plant 50,000 trees around town',short:'Planting trees',d:'Each tree takes in about 20 kg of CO2 a year.',cost:1000000,fx:-1},
     led:{n:'LED streetlights',short:'LED streetlights',d:'Use less electricity for the same light.',cost:500000,fx:-2}},
   story:'The town makes 100,000 tons of CO2 a year: 40 from power, 30 from cars, 20 from buildings and 10 from the landfill. Cut it to 55 or less with $10 million.',
   clue:'Go after the biggest sources first. Check how much each action really cuts.',
   fact:'Most of a town’s carbon comes from electricity, transportation and heating. Even 50,000 trees take in only about 1,000 tons of CO2 a year, a small slice of 100,000.'},
  {name:'The 2100 path',kind:'path',goal:2,
   q2:{t:'Why does the path matter so much?',o:[['total','Warming depends on the total CO2 added over time'],['year','Only the emissions in 2100 matter'],['trees','Trees will soak up all the extra CO2']]},ans2:'total',
   story:'The world has warmed about 1.2 °C. Pick an emissions path that keeps warming under 2 °C by 2100, then predict the warming.',
   clue:'Each 1,000 billion tons of CO2 added warms Earth about 0.45 °C. Add up the CO2 each path adds by 2100.',
   fact:'To keep warming well under 2 °C, the world would need to reach net-zero CO2 around the middle of the century.'}
];
const PZ_PACKS={0:'Monitor and fix · ESS3-3',3:'People and resources · ESS3-4',6:'A warming world · ESS3-5'};

/* ---------------- town art ---------------- */
function pzTown(o){o=o||{};const W=PZ_W,H=PZ_H;
  return `<defs><linearGradient id="pzsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${o.haze?'#c9c4b0':'#8fcfff'}"/><stop offset="1" stop-color="${o.haze?'#e4e0d2':'#e6f6ff'}"/></linearGradient>
  <linearGradient id="pzriv" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3a86bc"/><stop offset="1" stop-color="${o.green?'#5f9a3e':'#2a6aa6'}"/></linearGradient><linearGradient id="pzgr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd06a"/><stop offset="1" stop-color="#4f9a40"/></linearGradient></defs>
  <rect width="${W}" height="${H}" fill="url(#pzsky)"/><image href="art/steward-valley.webp" width="${W}" height="${H}" preserveAspectRatio="none"/>
  <circle cx="680" cy="40" r="60" fill="url(#rk-glowW)" opacity=".5"/><circle cx="680" cy="40" r="13" fill="#fffbea"/>${o.haze?`<rect width="${W}" height="${H}" fill="#b9b098" opacity=".42"/>`:''}
  <path d="M-10 330q120-26 250-6t260-12 270 10" stroke="url(#pzriv)" stroke-width="34" fill="none" stroke-linecap="round"/><path d="M-10 330q120-26 250-6t260-12 270 10" stroke="url(#rk-t-ripple)" stroke-width="32" fill="none" opacity=".55"/><path d="M-10 324q120-26 250-6t260-12 270 10" stroke="#fff" stroke-width="3" fill="none" opacity=".18"/><path d="M-10 330q120-26 250-6t260-12 270 10" stroke="#cfeeff" stroke-width="2" fill="none" stroke-dasharray="16 22" opacity=".5"/>`;}
/* farm, factory and treatment plant, drawn with the shared realism kit (RK, real.js) */
function pzFarm(){
  const bale=(x,y)=>`${RK.shadow(x,y+8,22,4,.6)}<rect x="${x-22}" y="${y-8}" width="44" height="16" rx="3" fill="#d6b456"/>${RK.tex([x-22,y-8,44,16],'grain',.8)}<rect x="${x-22}" y="${y-8}" width="44" height="16" rx="3" fill="url(#rk-lit)"/><path d="M${x-8} ${y-8}v16M${x+8} ${y-8}v16" stroke="#9a7a2a" stroke-width="1.2" opacity=".7"/>`;
  return `<g>${[[60,250],[110,240],[95,270]].map(([x,y])=>bale(x,y)).join('')}${RK.shadow(142,244,30,5,.7)}
    <path d="M160 214l10-6v32l-10 2z" fill="#7d2a20"/><rect x="120" y="214" width="40" height="28" fill="#a8382c"/>${RK.tex([120,214,40,28],'wood',.55)}<rect x="120" y="214" width="40" height="28" fill="url(#rk-lit)" opacity=".6"/>
    <path d="M116 216l24-20 24 20z" fill="#5a2420"/><path d="M140 196l24 20 6-6-22-17z" fill="#3d1714"/><path d="M116 216l24-20 24 20" stroke="#efe6d6" stroke-width="1.6" fill="none"/>
    <rect x="132" y="224" width="16" height="18" fill="#efe6d6"/><path d="M132 224l16 18M148 224l-16 18" stroke="#efe6d6" stroke-width="1.6"/><rect x="134" y="226" width="12" height="16" fill="#5a2420" opacity=".55"/></g>`;}
function pzFactory(x,y){
  return `<g transform="translate(${x} ${y})">${RK.shadow(4,2,50,6,.75)}<path d="M40 -56l10 -6v56l-10 6z" fill="#6c7480"/>
    <rect x="-40" y="-56" width="80" height="56" fill="#a3aab4"/>${RK.tex([-40,-56,80,56],'concrete',.8)}<rect x="-40" y="-56" width="80" height="56" fill="url(#rk-lit)" opacity=".55"/>
    ${[-30,-12,6].map(wx=>`<rect x="${wx}" y="-44" width="12" height="14" fill="url(#rk-glass)"/>`).join('')}<path d="M-40 -56h80l10 -6h-80z" fill="#c9ced6"/>
    <rect x="18" y="-96" width="12" height="44" fill="#7a828e"/><rect x="18" y="-96" width="12" height="44" fill="url(#rk-cyl)"/><rect x="16" y="-98" width="16" height="4" fill="#5a6270"/><path d="M18 -86h12M18 -80h12" stroke="#c0392b" stroke-width="2.4"/>
    <rect x="-3" y="0" width="6" height="40" fill="#7a7e86"/><rect x="-3" y="0" width="6" height="40" fill="url(#rk-cyl)"/></g>`;}
function pzPlant(x,y){
  const tank=cx=>`<ellipse cx="${cx}" cy="-4" rx="18" ry="6" fill="#6a7a94"/><rect x="${cx-18}" y="-16" width="36" height="12" fill="#b9c2cf"/><rect x="${cx-18}" y="-16" width="36" height="12" fill="url(#rk-cyl)"/><ellipse cx="${cx}" cy="-16" rx="18" ry="6" fill="#c9d2de"/><ellipse cx="${cx}" cy="-16" rx="15" ry="4.6" fill="#5f8a7c"/><ellipse cx="${cx}" cy="-16" rx="15" ry="4.6" fill="url(#rk-t-ripple)" opacity=".5"/><path d="M${cx-14} -16h28" stroke="#e7ecf2" stroke-width="1.4"/>`;
  return `<g transform="translate(${x} ${y})">${RK.shadow(0,0,46,7,.7)}${tank(-20)}${tank(20)}<rect x="-3" y="-2" width="6" height="44" fill="#7a7e86"/><rect x="-3" y="-2" width="6" height="44" fill="url(#rk-cyl)"/></g>`;}
function pzHouse(x,y,c){return RK.house(x,y+2,1.12,{wall:c});}
function pzRiverArt(G){
  const S=G.st,L=G.L;let t=pzTown({green:S.read&&S.t>=1});
  t+=pzFarm()+pzFactory(320,262);
  t+=`${[[440,220,'#f2e2c0'],[480,232,'#dfe8f2'],[520,218,'#f4d8d8'],[460,250,'#e8f0d8'],[510,252,'#f2e2c0']].map(([x,y,c])=>pzHouse(x,y,c)).join('')}<path d="M480 266v48" stroke="#5a6270" stroke-width="5"/><rect x="470" y="300" width="20" height="10" fill="#3a4250"/>`;
  t+=pzPlant(640,262);
  Object.keys(PZ_SRC).forEach(k=>{const P=PZ_SRC[k];t+=`<g transform="translate(${P.x} 178)"><rect x="-64" y="-13" width="128" height="26" rx="13" fill="#fff" opacity=".93"/><text y="5" text-anchor="middle" font-size="12" font-weight="900" fill="#24324e">${ngEsc(P.n.replace(' from the neighborhoods',''))}</text></g>`;
    if(S.read&&S.t>=1&&L.add[k])t+=`<path d="M${P.x} 300q30 20 80 24" stroke="#7ad04a" stroke-width="10" fill="none" opacity=".7"/>`;});
  PZ_SLOT.forEach((x,i)=>{const on=S.slots.includes(i),y=328+(i%2?-6:4),v=pzNit(L,x),show=on&&S.read&&S.t>=1;
    t+=`<g data-slot="${i}" role="button" tabindex="0" aria-label="Sensor spot ${i+1}${on?', sensor placed':''}" class="pzslot${on?' on':''}" transform="translate(${x} ${y})"><circle r="${on?14:11}" fill="${on?'#ffe066':'#fff'}" stroke="${on?'#a8820a':'#2153d6'}" stroke-width="3" stroke-dasharray="${on?'':'4 3'}"/>${on?`<path d="M0 -14v-26" stroke="#24324e" stroke-width="3"/><circle cy="-44" r="6" fill="#e5484d"/>`:`<text y="5" text-anchor="middle" font-size="13" font-weight="900" fill="#2153d6">+</text>`}</g>`;
    if(show)t+=`<g transform="translate(${x} ${y+38})"><rect x="-44" y="-13" width="88" height="26" rx="10" fill="#0f1d3a"/><text y="5" text-anchor="middle" font-size="13" font-weight="900" fill="${v>2?'#ff8a7a':'#7ae09a'}">${v} mg/L</text></g>`;});
  t+=`<text x="16" y="408" font-size="12" font-weight="800" fill="#fff">← upstream</text><text x="744" y="408" text-anchor="end" font-size="12" font-weight="800" fill="#fff">beach →</text>`;
  return t;
}
function pzPlanArt(G){
  const S=G.st,L=G.L,i=G.i,R=S.res,T=S.t||0;let t='';
  if(i===7){t+=pzTown({haze:!R||T<1});t+=`<g transform="translate(140 250)"><rect x="-50" y="-60" width="100" height="60" fill="#8a929e" stroke="#4a525e" stroke-width="2"/>${[-30,0,30].map(x=>`<rect x="${x-7}" y="-120" width="14" height="62" fill="#6a727e"/><circle cx="${x}" cy="${-130-T*0}" r="${R&&T>=1&&S.acts.includes('sol')?4:14}" fill="#9a9a9a" opacity=".6"/>`).join('')}<text y="18" text-anchor="middle" font-size="11" font-weight="900" fill="#24324e">Power plant</text></g>`;
    t+=`<path d="M260 300l500-30" stroke="#5a5e66" stroke-width="16"/>${[300,380,460,540].map(x=>`<rect x="${x}" y="${290-(x-260)*.06}" width="22" height="10" rx="3" fill="${S.acts.includes('bus')&&x%160===140?'#2f9a5a':'#e5484d'}"/>`).join('')}`;
    t+=[[440,220,'#f2e2c0'],[490,230,'#dfe8f2'],[540,218,'#f4d8d8'],[600,232,'#e8f0d8']].map(([x,y,c])=>pzHouse(x,y,c)).join('');
    if(S.acts.includes('sol'))t+=`<g>${[0,1,2,3].map(k=>`<rect x="${560+k*42}" y="140" width="36" height="20" fill="#2a4a8a" stroke="#9fb4d8" stroke-width="1.5" transform="skewX(-20)"/>`).join('')}<path d="M690 110v60M690 110l-18 -8M690 110l18 -8M690 110v-18" stroke="#fff" stroke-width="4"/></g>`;
    if(S.acts.includes('tree'))t+=[300,340,380].map(x=>`<circle cx="${x}" cy="200" r="14" fill="#3f8a3a"/><rect x="${x-3}" y="208" width="6" height="12" fill="#6a4a2a"/>`).join('');}
  else if(i===2){t+=pzTown();t+=`<g transform="translate(400 240)"><rect x="-110" y="-70" width="220" height="70" fill="#e8c88a" stroke="#8a6a3a" stroke-width="2"/><path d="M-120 -70l120-30 120 30z" fill="#a84a3a"/>${[-80,-40,0,40,80].map(x=>`<rect x="${x-12}" y="-52" width="24" height="20" fill="#bfe8ff" stroke="#8a6a3a"/>`).join('')}<rect x="60" y="-96" width="22" height="16" fill="#7a828e"/><text y="18" text-anchor="middle" font-size="12" font-weight="900" fill="#24324e">School</text></g>`;
    t+=`<path d="M0 300l760-20" stroke="#5a5e66" stroke-width="20"/>${[60,200,330,520,650].map(x=>`<rect x="${x}" y="${292-x*.026}" width="26" height="11" rx="3" fill="#d84a3a"/>`).join('')}`;
    t+=`<g transform="translate(${S.acts.includes('move')?190:470} 262)"><rect x="-26" y="-12" width="52" height="20" rx="4" fill="#f2c23a" stroke="#8a6a0a" stroke-width="2"/><text y="3" text-anchor="middle" font-size="9" font-weight="900" fill="#3a2a0a">SCHOOL BUS</text></g>`;
    if(S.acts.includes('trees'))t+=[...Array(10)].map((_,k)=>`<path d="M${80+k*64} 276l16-40 16 40z" fill="#2f6a3a"/>`).join('');
    const p=R?Math.max(0,(R.v-5)/30):.75;t+=`<rect width="${PZ_W}" height="${PZ_H}" fill="#8a8274" opacity="${(p*(R?T:1)+(R?(1-T)*.6:0))*.35}"/>`;}
  else{t+=pzTown({green:!R||T<1||R.v>3});t+=`${[[440,220,'#f2e2c0'],[480,232,'#dfe8f2'],[520,218,'#f4d8d8'],[460,250,'#e8f0d8']].map(([x,y,c])=>pzHouse(x,y,c)).join('')}<path d="M480 266v48" stroke="#5a6270" stroke-width="5"/>`;
    if(S.acts.includes('rain'))t+=[420,500,560].map(x=>`<ellipse cx="${x}" cy="272" rx="16" ry="6" fill="#4f9a3a"/><circle cx="${x-5}" cy="268" r="3" fill="#ff7ab8"/>`).join('');
    if(S.acts.includes('wet'))t+=`<g>${[0,1,2,3,4,5].map(k=>`<path d="M${520+k*12} 318v-24" stroke="#5a8a2a" stroke-width="3"/><ellipse cx="${520+k*12}" cy="292" rx="3" ry="7" fill="#7a4a2a"/>`).join('')}</g>`;
    if(S.acts.includes('buoy'))t+=`<g transform="translate(700 322)"><circle r="9" fill="#e5484d" stroke="#fff" stroke-width="2"/><path d="M0 -9v-14" stroke="#24324e" stroke-width="2"/></g>`;
    t+=`<text x="744" y="408" text-anchor="end" font-size="12" font-weight="800" fill="#fff">beach →</text>`;}
  if(R)t+=`<g transform="translate(14 14)"><rect width="200" height="34" rx="10" fill="#0f1d3a" opacity=".84"/><text x="12" y="23" font-size="15" font-weight="900" fill="#fff">Year ${Math.round(T*5)} of 5</text></g>`;
  return t;
}
function pzLandArt(G){
  const S=G.st,L=G.L,R=S.res,T=S.t==null?0:S.t,yrs=R?R.ser.length-1:0,k=Math.min(yrs,Math.round(T*yrs)),fr=R?R.ser[k]/L.cap:0;
  let t=pzTown();t+=`<g transform="translate(560 300)"><path d="M-170 40q20-70 170-80 150 10 170 80z" fill="#9a8a6a" stroke="#6a5a3a" stroke-width="2"/>`;
  const hgt=fr*110;t+=`<path d="M-150 40q30-${hgt+10} 150-${hgt+20} 120 10 150 ${hgt+20}z" fill="#7a6a5a"/>${fr>.05?[...Array(Math.round(fr*14))].map((_,j)=>`<rect x="${-100+(j*37)%200}" y="${20-hgt*((j*13)%10)/10}" width="10" height="7" fill="${['#e5484d','#4a7dff','#f2c23a','#3fc07c'][j%4]}" opacity=".8"/>`).join(''):''}
    <text y="64" text-anchor="middle" font-size="13" font-weight="900" fill="#fff" stroke="#3a2a1a" stroke-width="3" paint-order="stroke">Landfill ${Math.round(fr*100)}% full</text></g>`;
  const pop=Math.round(L.pop0*Math.pow(1+L.grow,k));t+=[...Array(Math.min(22,8+Math.round(k/2)))].map((_,j)=>pzHouse(60+(j%8)*44,215+Math.floor(j/8)*30,['#f2e2c0','#dfe8f2','#f4d8d8','#e8f0d8'][j%4])).join('');
  t+=`<g transform="translate(14 14)"><rect width="300" height="34" rx="10" fill="#0f1d3a" opacity=".84"/><text x="12" y="23" font-size="15" font-weight="900" fill="#fff">${PZ_Y0+k}</text><text x="288" y="23" text-anchor="end" font-size="15" font-weight="900" fill="#ffe066">${pop.toLocaleString('en-US')} people</text></g>`;
  if(S.acts&&S.acts.includes('recy'))t+=`<g transform="translate(380 280)"><rect x="-14" y="-24" width="28" height="30" rx="4" fill="#2153d6"/><path d="M-6 -10l6-8 6 8" stroke="#fff" stroke-width="2.5" fill="none"/></g>`;
  if(S.acts&&S.acts.includes('comp'))t+=`<g transform="translate(420 282)"><rect x="-14" y="-22" width="28" height="28" rx="4" fill="#3f8a3a"/><circle cy="-8" r="5" fill="#a86a2a"/></g>`;
  if(S.acts&&S.acts.includes('ship'))t+=`<g transform="translate(260 296)"><rect x="-30" y="-18" width="44" height="20" fill="#7a828e"/><rect x="14" y="-12" width="18" height="14" fill="#5a6270"/><circle cx="-18" cy="4" r="5" fill="#24324e"/><circle cx="22" cy="4" r="5" fill="#24324e"/></g>`;
  return t;
}
function pzCompArt(G){
  const S=G.st,L=G.L,T=S.t||0;let t=`<rect width="${PZ_W}" height="${PZ_H}" fill="#e8f4ff"/>`;
  ['A','B'].forEach((k,i)=>{const P=L.towns[k],x=i*380,tot=P.pop*P.use/1e6;
    t+=`<g transform="translate(${x} 0)"><rect x="10" y="10" width="360" height="400" rx="16" fill="#fff" stroke="#d5deee" stroke-width="2"/><text x="190" y="40" text-anchor="middle" font-size="18" font-weight="900" fill="#24324e">${P.n}</text>
      <text x="190" y="62" text-anchor="middle" font-size="13" font-weight="800" fill="#5a6785">${P.pop.toLocaleString('en-US')} people · ${P.use} L each a day</text>`;
    const n=Math.round(P.pop/5000);for(let j=0;j<n;j++)t+=`<g transform="translate(${50+(j%5)*60} ${100+Math.floor(j/5)*40})"><circle cy="-10" r="7" fill="#7a8aa8"/><path d="M-9 8q9-16 18 0z" fill="#7a8aa8"/></g>`;
    t+=`<g transform="translate(190 330)"><rect x="-60" y="-110" width="120" height="110" rx="8" fill="#eef6ff" stroke="#6a8ab8" stroke-width="2.5"/><rect x="-58" y="${-tot/10*108*T}" width="116" height="${tot/10*108*T}" fill="#4a9ae0" opacity=".85"/><text y="30" text-anchor="middle" font-size="15" font-weight="900" fill="#2153d6">${S.res&&T>=1?tot.toLocaleString('en-US',{maximumFractionDigits:1})+' million L a day':'? L a day'}</text></g></g>`;});
  return t;
}
function pzFactArt(G){
  const S=G.st,R=PZ_REC,show=S.res&&S.t>=1;let t=`<rect width="${PZ_W}" height="${PZ_H}" fill="#0f1d3a"/>`;
  const ch=(y0,vals,mn,mx,col,lab,unit)=>{const W=680,H=100,x=i=>50+i*W/(R.yrs.length-1),y=v=>y0+H-(v-mn)/(mx-mn)*H;
    let s=`<rect x="50" y="${y0}" width="${W}" height="${H}" fill="#14264a" rx="6"/><text x="56" y="${y0+16}" font-size="13" font-weight="900" fill="${col}">${lab}</text><text x="${50+W-6}" y="${y0+16}" text-anchor="end" font-size="11" font-weight="800" fill="#9fb4d8">${unit}</text>`;
    s+=`<polyline points="${vals.map((v,i)=>`${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ')}" fill="none" stroke="${col}" stroke-width="3"/>`;
    R.VOL.forEach(v=>{const i=R.yrs.indexOf(v);if(i>=0&&lab.startsWith('Temp'))s+=`<path d="M${x(i)} ${y0+H}v-8" stroke="#ff8a7a" stroke-width="2"/>`;});
    return s;};
  t+=ch(14,R.T,-.3,1.3,'#ff8a5a','Temperature change','°C since the 1880s')+ch(146,R.C,280,420,'#7ad0ff','CO2 in the air','ppm')+ch(278,R.S,-1,1,'#ffe066','Sun’s energy output','change, W/m²');
  [1880,1920,1960,2000,2020].forEach(yv=>{const i=R.yrs.indexOf(yv);t+=`<text x="${50+i*680/(R.yrs.length-1)}" y="406" text-anchor="middle" font-size="11" font-weight="800" fill="#9fb4d8">${yv}</text>`;});
  if(show)t+=`<rect x="${50+680*(70/140)}" y="10" width="${680*.5}" height="372" fill="#fff" opacity=".07"/><text x="${50+680*.75}" y="400" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">since 1950</text>`;
  t+=`<text x="740" y="128" text-anchor="end" font-size="10" font-weight="800" fill="#ff8a7a">red ticks = big volcanic eruptions</text>`;
  return t;
}
function pzPathArt(G){
  const S=G.st,R=S.res,T=S.t||0,k=S.path||'flat',w=R?1.2+(pzWarm(k)-1.2)*T:1.2;let t=`<rect width="${PZ_W}" height="${PZ_H}" fill="#0b1640"/>`;
  t+=`<defs><radialGradient id="pzearth" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#6ad0ff"/><stop offset="1" stop-color="#1a5aa8"/></radialGradient></defs><circle cx="230" cy="220" r="150" fill="url(#pzearth)"/>
    <path d="M150 140c40-20 80 10 60 40s-60 10-70 50-50 20-40-30 20-50 50-60zM260 250c30-10 70 20 50 60s-60 20-60-10z" fill="#4fae5a" opacity=".9"/><circle cx="230" cy="220" r="160" fill="none" stroke="${w>2?'#ff6a4a':'#ffb84a'}" stroke-width="${6+(w-1.2)*10}" opacity=".45"/>`;
  t+=`<g transform="translate(560 60)"><rect x="-18" y="0" width="36" height="270" rx="18" fill="#1a2a4a" stroke="#9fb4d8" stroke-width="3"/><rect x="-11" y="${260-(w/4)*250}" width="22" height="${(w/4)*250}" rx="11" fill="${w>2?'#ff5a4a':'#ffb84a'}"/><circle cy="290" r="30" fill="${w>2?'#ff5a4a':'#ffb84a'}" stroke="#9fb4d8" stroke-width="3"/>
    ${[1,2,3,4].map(v=>`<path d="M22 ${260-v/4*250}h14" stroke="#9fb4d8" stroke-width="2"/><text x="42" y="${264-v/4*250}" font-size="13" font-weight="900" fill="${v===2?'#ff8a7a':'#9fb4d8'}">${v} °C</text>`).join('')}<path d="M-30 ${260-.5*250}h60" stroke="#ff8a7a" stroke-width="2" stroke-dasharray="5 4"/><text x="0" y="350" text-anchor="middle" font-size="22" font-weight="900" fill="#fff">${w.toFixed(1)} °C</text></g>`;
  t+=`<text x="230" y="404" text-anchor="middle" font-size="14" font-weight="900" fill="#fff">${R?(T>=1?'2100':Math.round(2025+75*T)):'Today: 1.2 °C warmer than the 1800s'}</text>`;
  return t;
}

/* ---------------- board ---------------- */
function pzBuild(G){const S=G.st,svg=ngSvg(PZ_W,PZ_H,'','ngsvg pzsvg','Town map');S.svg=svg;
  svg.addEventListener('click',e=>{const n=e.target.closest&&e.target.closest('[data-slot]');if(n)pzSlot(+n.dataset.slot);});
  svg.addEventListener('keydown',e=>{const n=e.target.closest&&e.target.closest('[data-slot]');if(n&&(e.key==='Enter'||e.key===' ')){e.preventDefault();const k=n.dataset.slot;pzSlot(+k);setTimeout(()=>{const m=G.st.svg.querySelector(`[data-slot="${k}"]`);if(m)m.focus();},0);}});
  pzStatic(G);return h('div',{class:'pzboard'},svg);}
function pzStatic(G){const S=G.st,L=G.L;if(!S.svg)return;
  S.svg.innerHTML=L.kind==='source'?pzRiverArt(G):L.kind==='plan'?pzPlanArt(G):L.kind==='pop'?pzLandArt(G):L.kind==='compare'?pzCompArt(G):L.kind==='factor'?pzFactArt(G):pzPathArt(G);}
function pzSlot(i){const S=G.st,L=G.L;if(S.busy||G.done||L.kind!=='source')return;
  if(S.slots.includes(i))S.slots=S.slots.filter(x=>x!==i);else if(S.slots.length<L.sensors)S.slots=S.slots.concat(i);
  S.read=false;S.res=null;S.t=null;S.msg=null;S.mark=null;ngRender();}

/* ---------------- right column ---------------- */
function pzGraph(G){
  const S=G.st,L=G.L,W=400,H=170,l=38,b=26,t=10,r=12,pw=W-l-r,ph=H-t-b;let s=`<rect x="${l}" y="${t}" width="${pw}" height="${ph}" fill="#f6f8fd" stroke="#d5deee"/>`;
  if(L.kind==='plan'){const mx=L.max,y=v=>t+ph-v/mx*ph,x=i=>l+i*pw/5;
    for(let v=0;v<=mx;v+=mx/4)s+=`<text x="${l-5}" y="${y(v)+4}" text-anchor="end" font-size="10" fill="#6b7a99">${Math.round(v)}</text><line x1="${l}" x2="${l+pw}" y1="${y(v)}" y2="${y(v)}" stroke="#e3e9f5"/>`;
    for(let i=0;i<=5;i++)s+=`<text x="${x(i)}" y="${t+ph+13}" text-anchor="middle" font-size="10" fill="#6b7a99">${i}</text>`;
    s+=`<text x="${l+pw/2}" y="${H-1}" text-anchor="middle" font-size="10" font-weight="700" fill="#6b7a99">years</text><line x1="${l}" x2="${l+pw}" y1="${y(L.goal)}" y2="${y(L.goal)}" stroke="#1f9d55" stroke-width="2" stroke-dasharray="6 4"/><text x="${l+pw-4}" y="${y(L.goal)-4}" text-anchor="end" font-size="10" font-weight="800" fill="#1f9d55">goal ${L.goal}</text>`;
    if(S.pred!=null)s+=`<line x1="${l}" x2="${l+pw}" y1="${y(S.pred)}" y2="${y(S.pred)}" stroke="#e07a1a" stroke-width="2.4" stroke-dasharray="3 3"/><text x="${l+6}" y="${y(S.pred)-4}" font-size="10" font-weight="800" fill="#c25a0a">your prediction ${S.pred}</text>`;
    const R=S.res,n=R?Math.round((S.t||0)*5):0,val=i=>L.base+(R?(R.v-L.base)*(1-Math.pow(.45,i)):0)/(1-Math.pow(.45,5));
    s+=`<polyline points="${[...Array(n+1)].map((_,i)=>`${x(i)},${y(i?val(i):L.base)}`).join(' ')}" fill="none" stroke="#2153d6" stroke-width="3.2"/><circle cx="${x(n)}" cy="${y(n?val(n):L.base)}" r="5" fill="#2153d6" stroke="#fff" stroke-width="2"/>`;
    return ngSvg(W,H,s,'ngchart pzgraph',L.metric);}
  /* landfill */
  const R=S.res,yrs=60,x=i=>l+i*pw/yrs,y=v=>t+ph-v/L.cap*ph;
  [0,.5,1].forEach(v=>{s+=`<text x="${l-5}" y="${y(v*L.cap)+4}" text-anchor="end" font-size="10" fill="#6b7a99">${v*100}%</text>`;});
  for(let i=0;i<=yrs;i+=10)s+=`<text x="${x(i)}" y="${t+ph+13}" text-anchor="middle" font-size="10" fill="#6b7a99">${PZ_Y0+i}</text>`;
  if(S.pred!=null)s+=`<line x1="${x(S.pred-PZ_Y0)}" x2="${x(S.pred-PZ_Y0)}" y1="${t}" y2="${t+ph}" stroke="#e07a1a" stroke-width="2.4" stroke-dasharray="3 3"/><text x="${x(S.pred-PZ_Y0)+4}" y="${t+12}" font-size="10" font-weight="800" fill="#c25a0a">your prediction ${S.pred}</text>`;
  if(L.goal)s+=`<line x1="${x(L.goal)}" x2="${x(L.goal)}" y1="${t}" y2="${t+ph}" stroke="#1f9d55" stroke-width="2" stroke-dasharray="6 4"/><text x="${x(L.goal)-4}" y="${t+ph-6}" text-anchor="end" font-size="10" font-weight="800" fill="#1f9d55">goal ${PZ_Y0+L.goal}</text>`;
  if(R){const k=Math.round((S.t||0)*(R.ser.length-1));s+=`<polyline points="${R.ser.slice(0,k+1).map((v,i)=>`${x(i)},${y(v)}`).join(' ')}" fill="none" stroke="#8a5a2a" stroke-width="3.2"/>`;}
  s+=`<text x="${l+pw/2}" y="${H-1}" text-anchor="middle" font-size="10" font-weight="700" fill="#6b7a99">landfill space used</text>`;
  return ngSvg(W,H,s,'ngchart pzgraph','Landfill space used by year');
}
function pzRight(G){
  const S=G.st,L=G.L,card=(t,sm,...k)=>h('div',{class:'pzcard'},h('div',{class:'pzcht'},h('b',null,t),sm?h('small',null,sm):null),...k);
  if(L.kind==='source')return h('div',{class:'pzcol'},card('Sensor log','nitrate, mg/L',S.read&&S.t>=1?h('table',{class:'pztab'},...S.slots.slice().sort((a,b)=>a-b).map(i=>h('tr',null,h('td',null,`Spot ${i+1}`),h('td',null,h('b',null,pzNit(L,PZ_SLOT[i])+' mg/L'))))):h('div',{class:'sfwait pzwait'},`Tap 2 of the dashed spots on the river to place sensors.`)),
    card('What a sensor reads',null,h('p',{class:'pznote'},'Water flows left to right. A sensor reads the nitrate from everything upstream of it. Clean water reads about 1 mg/L.')));
  if(L.kind==='plan'){const c=pzPlan(L,S.acts),R=S.res&&S.t>=1?S.res:null;
    return h('div',{class:'pzcol'},card(L.metric,R?`after 5 years: ${R.v}${L.unit?' '+L.unit:''}`:`now ${L.base}${L.unit?' '+L.unit:''} · goal ${L.goal} or less`,pzGraph(G),R&&R.by.length?h('div',{class:'pzwhy'},R.by.map(([n,v])=>`${n} ${v>0?'+':''}${v}`).join(' · ')):null),
      card('Budget',`${pzMoney(c.cost)} of ${pzMoney(L.budget)}`,h('div',{class:'pzbud'},h('em',{class:c.cost>L.budget?'over':'',style:`width:${Math.min(100,c.cost/L.budget*100)}%`}))));}
  if(L.kind==='pop'){const c=pzFill(L,S.acts),R=S.res&&S.t>=1?S.res:null;
    return h('div',{class:'pzcol'},card('Landfill space',R?`full in ${R.years>=99?'more than 80 years':(PZ_Y0+R.years)}`:'predict the year it fills',pzGraph(G)),
      card('Town data',null,h('table',{class:'pztab'},h('tr',null,h('td',null,'People now'),h('td',null,h('b',null,L.pop0.toLocaleString('en-US')),' (+3% a year)')),
        h('tr',null,h('td',null,'Trash per person'),h('td',null,h('b',null,(L.kg*c.f).toFixed(2)+' kg'),' a day')),h('tr',null,h('td',null,'Landfill room'),h('td',null,h('b',null,L.cap.toLocaleString('en-US')),' tons')))),
      L.acts?card('Budget',`${pzMoney(c.cost)} of ${pzMoney(L.budget)}`,h('div',{class:'pzbud'},h('em',{class:c.cost>L.budget?'over':'',style:`width:${Math.min(100,c.cost/L.budget*100)}%`}))):null);}
  if(L.kind==='compare')return h('div',{class:'pzcol'},card('The rule',null,h('p',{class:'pznote'},'Total use = number of people × use per person.')),
    card('Reservoirs',null,h('p',{class:'pznote'},'Both towns get their water from reservoirs the same size, filled by the same rainfall.')));
  if(L.kind==='factor')return h('div',{class:'pzcol'},card('Reading the graphs',null,h('p',{class:'pznote'},'Look for the graph whose shape matches the temperature graph, especially since 1950. The red ticks mark big volcanic eruptions.')),
    S.res&&S.t>=1?card('What scientists found',null,h('p',{class:'pznote'},'Temperature rose about 1.1 °C. CO2 rose from about 290 to 410 ppm. The Sun’s output went up and down every 11 years, with no rise since 1950.')):null);
  return h('div',{class:'pzcol'},card('Total CO2 added, 2025 to 2100',null,h('table',{class:'pztab'},...Object.keys(PZ_PATH).map(k=>h('tr',{class:S.path===k?'on':''},h('td',null,PZ_PATH[k].n),h('td',null,h('b',null,PZ_PATH[k].cum.toLocaleString('en-US')),' billion tons'))))),
    card('The rule',null,h('p',{class:'pznote'},'Each 1,000 billion tons of CO2 added warms Earth about 0.45 °C. It is the total that counts.')));
}

/* ---------------- side ---------------- */
function pzSide(G){
  const S=G.st,L=G.L,lock=S.busy||G.done,out=[];let n=1;
  const step=(t,sm)=>h('div',{class:'osl'},h('span',{class:'stepchip'},String(n++)),t,sm?h('small',null,sm):null);
  const reset=()=>{S.res=null;S.t=null;S.mark=null;S.msg=null;S.read=false;};
  const q=(t,opts,key,cls)=>h('div',{class:'sfq'},h('b',null,t),ngChoices(opts,S[key],v=>{S[key]=v;reset();ngRender();},{cls,locked:lock,label:t,mark:S.mark&&S.mark[key]?{[S[key]]:S.mark[key]}:null}));
  const slide=(lab,min,max,stp,unit)=>{const sl=h('input',{type:'range',min,max,step:stp,value:S.pred==null?Math.round((min+max)/2/stp)*stp:S.pred,disabled:lock,'aria-label':lab,class:'pzrange'});
    sl.oninput=()=>{S.pred=+sl.value;reset();ngRender();setTimeout(()=>{const e=document.querySelector('#ngSide .pzrange');if(e)e.focus();},0);};
    return h('div',{class:'pzslide'},h('b',null,lab),h('div',{class:'pzsl'},sl,h('output',null,S.pred==null?'—':S.pred+unit)));};
  const go=(lab,ok)=>ngBtn([I('play'),S.busy?' Running…':' '+lab],pzRun,'good',{disabled:lock||!ok,style:'width:100%;font-size:17px'});
  const acts=(spent)=>h('div',{class:'pzacts'},...Object.keys(L.acts).map(k=>{const A=L.acts[k],on=S.acts.includes(k),can=on||spent+A.cost<=L.budget;
    return h('button',{type:'button',class:'pzact'+(on?' on':''),disabled:lock||!can,'aria-pressed':on?'true':'false',onclick:()=>{S.acts=on?S.acts.filter(x=>x!==k):S.acts.concat(k);reset();ngRender();}},h('b',null,A.n,h('span',null,pzMoney(A.cost))),h('small',null,A.d));}));
  if(L.kind==='source'){out.push(step('Place 2 sensors',`${S.slots.length} of 2 placed`));
    out.push(h('div',{class:'pzslots'},...PZ_SLOT.map((x,i)=>{const on=S.slots.includes(i);return h('button',{type:'button',class:'pzsb'+(on?' on':''),disabled:lock||(!on&&S.slots.length>=L.sensors),onclick:()=>pzSlot(i)},`Spot ${i+1}`);})));
    out.push(step('Predict'));out.push(q('Which source adds the nitrate?',Object.keys(PZ_SRC).map(k=>[k,PZ_SRC[k].n.replace(' from the neighborhoods','')]),'top','pzgrid2'));
    out.push(go('Read the sensors',S.slots.length===L.sensors&&S.top));}
  else if(L.kind==='plan'){const c=pzPlan(L,S.acts);out.push(step('Choose fixes',`${pzMoney(c.cost)} of ${pzMoney(L.budget)}`));out.push(acts(c.cost));
    out.push(step('Predict'));out.push(slide(`After 5 years:`,0,L.max,L.step,L.unit?' '+L.unit:''));out.push(go('Run 5 years',S.acts.length&&S.pred!=null));}
  else if(L.kind==='pop'){if(L.acts){const c=pzFill(L,S.acts);out.push(step('Choose programs',`${pzMoney(c.cost)} of ${pzMoney(L.budget)}`));out.push(acts(c.cost));}
    out.push(step('Predict'));out.push(slide('The landfill will be full in',PZ_Y0+10,PZ_Y0+60,1,''));
    if(L.q)out.push(q(L.q.t,ngMix(L.q.o),'top','col'));
    out.push(go('Run the years',S.pred!=null&&(!L.q||S.top)&&(!L.acts||S.acts.length)));}
  else if(L.kind==='compare'){out.push(step('Predict'));out.push(q(L.q.t,L.q.o,'top','col'));out.push(q(L.q2.t,ngMix(L.q2.o),'why','col'));out.push(go('Measure one day',S.top&&S.why));}
  else if(L.kind==='factor'){out.push(step('Read the graphs','on the left'));out.push(q(L.q.t,ngMix(L.q.o),'top','col'));out.push(step('Predict'));out.push(q(L.q2.t,L.q2.o,'why'));out.push(go('Check the evidence',S.top&&S.why));}
  else{out.push(step('Choose a world path'));out.push(h('div',{class:'pzacts pzpaths'},...Object.keys(PZ_PATH).map(k=>{const P=PZ_PATH[k],on=S.path===k;
      return h('button',{type:'button',class:'pzact'+(on?' on':''),disabled:lock,'aria-pressed':on?'true':'false',onclick:()=>{S.path=k;reset();ngRender();}},h('b',null,P.n),h('small',null,P.d));})));
    out.push(step('Predict'));out.push(slide('Warming in 2100:',1,4,.1,' °C'));out.push(q(L.q2.t,ngMix(L.q2.o),'why','col'));out.push(go('Run to 2100',S.path&&S.pred!=null&&S.why));}
  return out;
}

/* ---------------- run and check ---------------- */
const pzWait=ms=>new Promise(r=>setTimeout(r,ms));
async function pzRun(){
  const S=G.st,L=G.L;if(S.busy||G.done)return;
  if(L.kind==='source'){S.read=true;S.res={};}
  else if(L.kind==='plan')S.res=pzPlan(L,S.acts);
  else if(L.kind==='pop')S.res=pzFill(L,S.acts);
  else S.res={};
  if(ngT()){S.t=1;return pzCheck();}
  const key=G.key,lv=G.i,alive=()=>G&&G.key===key&&G.i===lv&&G.st===S,n=L.kind==='pop'?30:20;
  S.busy=true;S.t=0;ngRender();
  for(let f=1;f<=n;f++){if(!Art.reduced())await pzWait(L.kind==='source'?40:80);if(!alive())return;S.t=f/n;pzStatic(G);if(f%5===0||f===n){const R=document.querySelector('#s-ng .pzright');if(R)ngRC(R,pzRight(G));}}
  S.busy=false;pzCheck();
}
function pzCheck(){
  const S=G.st,L=G.L,lines=[],say=(ok,t)=>lines.push(h('div',null,ok?'✓ ':'✗ ',...ngRich(t)));
  let design=true,pred=true,frac=1;S.mark={};
  if(L.kind==='source'){const sl=S.slots.slice().sort((a,b)=>a-b),xs=sl.map(i=>PZ_SLOT[i]),sx=PZ_SRC[L.ans].x,brk=xs[0]<sx&&xs[1]>sx&&!Object.keys(PZ_SRC).some(k=>k!==L.ans&&PZ_SRC[k].x>xs[0]&&PZ_SRC[k].x<xs[1]);
    const pOk=S.top===L.ans;S.mark={top:pOk?'ok':'no'};design=pOk&&brk;
    const v=xs.map(x=>pzNit(L,x));
    say(pOk,pOk?`**The storm drain** adds the nitrate: lawn fertilizer washes off yards and down the drains.`:`The ${PZ_SRC[S.top].n.toLowerCase()} isn’t the source. The readings point to **the storm drain**.`);
    say(brk,brk?`Your sensors read ${v[0]} above the drain and ${v[1]} below it. Nothing else lies between them, so that proves it.`:`Your sensors read ${v[0]} and ${v[1]} mg/L. ${v[0]===v[1]?'The same reading at both means nothing between them adds nitrate.':'More than one source lies between them, so you can’t tell which one added it.'} Put one sensor just above a source and one just below it.`);
    frac=(pOk+brk)/2;}
  else if(L.kind==='plan'){const R=S.res;design=R.ok;pred=Math.abs(S.pred-R.v)<=(L.step<1?1:Math.max(2,L.goal*.12));
    say(design,design?`**${R.v}${L.unit?' '+L.unit:''}** after 5 years. That meets the goal of ${L.goal}.`:`**${R.v}${L.unit?' '+L.unit:''}** after 5 years, above the goal of ${L.goal}.`);
    const zero=S.acts.filter(k=>L.acts[k].fx===0);if(zero.length&&!design)say(false,`${zero.map(k=>L.acts[k].short).join(' and ')} changed nothing. ${zero.includes('buoy')?'Measuring shows the problem, but it doesn’t lower it.':'Signs don’t stop the exhaust.'}`);
    if(S.acts.includes('tree')&&!design)say(false,'50,000 trees take in about 1,000 tons of CO2 a year: 1 thousand of the town’s 100 thousand tons. Trees help, but they can’t replace cutting emissions.');
    say(pred,pred?`Your prediction (${S.pred}) was close.`:`You predicted ${S.pred}.`);frac=(design+pred)/2;}
  else if(L.kind==='pop'){const R=S.res,yr=PZ_Y0+R.years;
    if(L.acts){design=R.years>=L.goal&&!R.exp;pred=Math.abs(S.pred-yr)<=2;
      say(design,R.exp?'Shipping it away keeps this landfill open, but the town still makes the same trash. Another town’s landfill fills instead.':design?`The landfill lasts **${R.years} years**, until ${yr}.`:`The landfill lasts only **${R.years} years**, until ${yr}. Each person still throws away ${(L.kg*R.f).toFixed(2)} kg a day.`);
      if(!R.exp)say(pred,pred?`Your prediction (${S.pred}) was close.`:`You predicted ${S.pred}.`);frac=(design+pred)/2;}
    else{const pOk=Math.abs(S.pred-yr)<=3,qOk=S.top==='both';design=qOk;pred=pOk;S.mark={top:qOk?'ok':'no'};
      say(pOk,pOk?`It fills in **${yr}**. Your prediction (${S.pred}) was close.`:`It fills in **${yr}**, not ${S.pred}. Each year adds more trash than the last, because the town keeps growing.`);
      say(qOk,qOk?'Right: total trash = people × trash per person, and the number of people keeps growing.':L.wmis[S.top]);frac=(pOk+qOk)/2;}}
  else if(L.kind==='compare'){const a=S.top===L.ans,b=S.why===L.ans2;S.mark={top:a?'ok':'no',why:b?'ok':'no'};design=a&&b;
    say(a,`**Lakeview uses more:** 30,000 × 300 = 9 million liters a day. Riverton: 50,000 × 150 = 7.5 million.`);
    say(b,b?'Right: total = people × use per person.':S.why==='people'?'More people doesn’t always mean more use. Riverton has more people, but each uses half as much.':'Land area doesn’t set water use. People and how much each uses do.');frac=(a+b)/2;}
  else if(L.kind==='factor'){const a=S.top===L.ans,b=S.why===L.ans2;S.mark={top:a?'ok':'no',why:b?'ok':'no'};design=a&&b;
    say(a,a?'**CO2** rises with the same shape as temperature, fastest since 1950. The Sun’s output is flat.':L.wmis[S.top]);
    say(b,b?'Right: CO2 traps heat, so more of it means more warming.':'CO2 traps heat in the atmosphere, so as long as it keeps rising, temperature keeps rising.');frac=(a+b)/2;}
  else{const w=pzWarm(S.path),okP=w<L.goal,pOk=Math.abs(S.pred-w)<=.3,b=S.why===L.ans2;S.mark={why:b?'ok':'no'};design=okP&&b;pred=pOk;
    say(okP,okP?`**${PZ_PATH[S.path].n}: ${w} °C** in 2100. That stays under 2 °C.`:`**${PZ_PATH[S.path].n}: ${w} °C** in 2100, above 2 °C.`);
    say(pOk,pOk?`Your prediction (${S.pred} °C) was close.`:`You predicted ${S.pred} °C. 1.2 °C now + ${PZ_PATH[S.path].cum.toLocaleString('en-US')} × 0.00045 = ${w} °C.`);
    say(b,b?'Right: CO2 stays in the air for centuries, so warming follows the total added.':S.why==='year'?'CO2 builds up, so every year’s emissions count, not just the last.':'Trees and oceans take in some CO2, but far less than we add each year.');frac=(okP+pOk+b)/3;}
  if(ngT())return ngTDone(frac);
  G.tries++;
  if(design){G.detail={mistakes:G.miss,prediction:pred?'close':'off'};S.msg=['ok',lines];fx.pop({icon:'globe',text:'Plan works!',kind:'great'});ngRender();
    ngWin(ngStars(G.miss+(pred?0:1),0,1),[G.miss?`${G.miss} mistake${G.miss>1?'s':''} along the way. `:'No mistakes! ',pred?'':'Your prediction was off, so this costs a star.']);return;}
  G.miss++;S.msg=['no',lines];fx.pop({icon:'globe',text:'Not yet. Read why.',kind:'oops'});ngRender();
  ngSay('Read the ✗ lines, change your plan or prediction, then run it again.','alert','.pzright');
}
function pzSolve(L){
  if(L.kind==='plan'){let best=null;pzSubsets(Object.keys(L.acts)).forEach(s=>{const r=pzPlan(L,s);if(r.cost<=L.budget&&r.ok&&(!best||r.cost<best.cost))best={s,cost:r.cost,v:r.v};});return best;}
  if(L.kind==='pop'&&L.acts){let best=null;pzSubsets(Object.keys(L.acts)).forEach(s=>{const r=pzFill(L,s);if(r.cost<=L.budget&&!r.exp&&r.years>=L.goal&&(!best||r.cost<best.cost))best={s,cost:r.cost,years:r.years};});return best;}
  return null;
}

/* ---------------- definition ---------------- */
ngDef({key:'steward',name:'Planet Steward',ic:'globe',std:'MS-ESS3-3 · ESS3-4 · ESS3-5',subj:'earth',cap3:true,wide:true,winDelay:900,
  short:'Track down a polluter with sensors, stretch a landfill as a town grows, and read the evidence for a warming planet.',
  menuDesc:'Run a town’s environment office. Place sensors to find a river polluter, then fix it on a budget. See how more people and more stuff per person fill a landfill. Read 140 years of climate data, cut the town’s carbon and pick a path to 2100.',
  intro:'You run the town’s environment office. **Predict** first: the source, the year, the reading or the warming. Then **run** it and see if you were right.',
  how:['**Place** sensors, **choose** fixes, or **read** the graphs.','**Predict**, then **run**. Each result says what helped and what didn’t.','A missed goal is a mistake, and a far-off prediction costs a star. No mistakes earns 3 stars.'],
  levels:PZ_LEVELS,packs:PZ_PACKS,
  cheer:['Planet saved!','Great stewardship!','Smart planning!'],
  thumb:()=>ngWrap('pz','#1a5a8a',`<rect width="320" height="180" fill="#bfe6ff"/><path d="M0 90q80-30 160-8t160-6V180H0z" fill="#7cc46a"/><path d="M-10 150q80-16 160-4t180-8" stroke="#3f9ad8" stroke-width="16" fill="none"/>
    ${[[60,90],[90,96],[120,88]].map(([x,y])=>`<g transform="translate(${x} ${y})"><rect x="-10" y="-12" width="20" height="14" fill="#f2e2c0" stroke="#5a4a3a"/><path d="M-12 -11l12-10 12 10z" fill="#a84a3a"/></g>`).join('')}
    <g transform="translate(210 70)"><circle r="34" fill="#2f7ac0"/><path d="M-20 -14c12-8 24 4 18 12s-18 4-20 14-14 6-12-8 6-14 14-18z" fill="#4fae5a"/></g>
    <rect x="256" y="40" width="14" height="80" rx="7" fill="#fff" stroke="#24324e" stroke-width="2"/><rect x="259" y="72" width="8" height="46" rx="4" fill="#e5484d"/><circle cx="263" cy="124" r="10" fill="#e5484d" stroke="#24324e" stroke-width="2"/>
    <g transform="translate(150 148)"><path d="M0 0v-18" stroke="#24324e" stroke-width="2"/><circle cy="-22" r="5" fill="#e5484d"/><circle r="6" fill="#ffe066" stroke="#a8820a" stroke-width="2"/></g>`),
  mini:L=>h('span',{class:'wjmini'},I(L.kind==='source'||L.kind==='plan'&&L.metric.startsWith('Nit')?'drop':'globe')),
  start(G){const L=G.L;G.st={res:null,t:null,mark:null,msg:null,busy:false,svg:null,pred:null,top:null,why:null,acts:[],slots:[],read:false,path:null};},
  hud(G){return {label:'Mistakes',val:G.miss,target:'3 ★ = right the first time, prediction close'};},
  render(G,main,side){
    const S=G.st;
    if(!S.svg||!S.svg.isConnected)ngRC(main,h('div',{class:'pzmain'},h('div',{class:'pzleft'},pzBuild(G)),h('div',{class:'pzright'},pzRight(G),S.msg?h('div',{class:'ppmsg pzmsg '+S.msg[0]},...S.msg[1]):null)));
    else{pzStatic(G);const R=main.querySelector('.pzright');if(R)ngRC(R,pzRight(G),S.msg?h('div',{class:'ppmsg pzmsg '+S.msg[0]},...S.msg[1]):null);}
    ngRC(side,...pzSide(G));
    if(S.msg||S.busy||G.done)return;const L=G.L,say=(t,at)=>ngSay(t,null,at);
    if(L.kind==='source'){if(S.slots.length<2)say('**Step 1:** Tap 2 dashed spots on the river to place sensors.','.pzleft');else if(!S.top)say('**Step 2:** Predict which source adds the nitrate.','#ngSide .sfq');else say('**Step 3:** Press **Read the sensors**.','#ngSide .btn.good');}
    else if(L.kind==='plan'){if(!S.acts.length)say('**Step 1:** Choose fixes within the budget. Read what each one does.','.pzacts');else if(S.pred==null)say('**Step 2:** Predict the reading after 5 years.','.pzslide');else say('**Step 3:** Press **Run 5 years**.','#ngSide .btn.good');}
    else if(L.kind==='pop'){if(L.acts&&!S.acts.length)say('**Step 1:** Choose programs within the budget.','.pzacts');else if(S.pred==null)say('**Step 2:** Drag the slider to predict the year the landfill fills.','.pzslide');else if(L.q&&!S.top)say('**Step 3:** What makes it fill faster?','#ngSide .ngch.col');else say('Press **Run the years**.','#ngSide .btn.good');}
    else if(L.kind==='compare'){if(!S.top)say('**Step 1:** Predict which town uses more water.','#ngSide .sfq');else if(!S.why)say('**Step 2:** Why?','#ngSide .sfq:nth-of-type(2)');else say('**Step 3:** Press **Measure one day**.','#ngSide .btn.good');}
    else if(L.kind==='factor'){if(!S.top)say('**Step 1:** Compare the three graphs. Which factor explains the warming?','.pzleft');else if(!S.why)say('**Step 2:** Predict what happens if CO2 keeps rising.','#ngSide .sfq:last-of-type');else say('**Step 3:** Press **Check the evidence**.','#ngSide .btn.good');}
    else{if(!S.path)say('**Step 1:** Pick a world emissions path.','.pzpaths');else if(S.pred==null)say('**Step 2:** Predict the warming in 2100. Use the table on the right.','.pzslide');else if(!S.why)say('**Step 3:** Why does the path matter?','#ngSide .ngch.col');else say('Press **Run to 2100**.','#ngSide .btn.good');}
  },
  hints(G){const L=G.L,sol=pzSolve(L);
    if(L.kind==='source')return [L.clue,'Put one sensor on each side of the source you suspect, with no other source between them.','Place sensors at **spot 3** and **spot 4**, on either side of the storm drain. Spot 3 reads 1 and spot 4 reads 7: the drain adds the nitrate.'];
    if(L.kind==='plan')return [L.clue,'Add up how much each fix lowers it. Skip anything that only measures or asks nicely.',`One plan that works: **${sol.s.map(k=>L.acts[k].n.toLowerCase()).join('**, **')}** (${pzMoney(sol.cost)}). It reaches about **${sol.v}**.`];
    if(L.kind==='pop'&&L.acts)return [L.clue,'You need trash per person down to about 0.6 of today. Shipping it away doesn’t cut it.',`Choose **${sol.s.map(k=>L.acts[k].n.toLowerCase()).join('** and **')}** (${pzMoney(sol.cost)}). The landfill lasts about **${sol.years} years**, to ${PZ_Y0+sol.years}.`];
    if(L.kind==='pop')return [L.clue,'Year 1: 20,000 × 1.8 × 365 ÷ 1,000 = about 13,000 tons. Each year adds 3% more.',`It fills in about **${PZ_Y0+pzFill(L,[]).years}**. Both more people and trash per person matter.`];
    if(L.kind==='compare')return [L.clue,'Lakeview: 30,000 × 300. Riverton: 50,000 × 150.','**Lakeview** uses more: 9 million liters against 7.5 million. Total = people × use per person.'];
    if(L.kind==='factor')return [L.clue,'The Sun’s graph is flat since 1950. Volcano years are short dips.','**More CO2** explains it. If CO2 keeps rising, temperature **keeps rising**.'];
    return [L.clue,'Zero by 2070 adds 900 billion tons: 1.2 + 0.4 = 1.6 °C.','Pick **zero by 2070** (1.6 °C) or **zero by 2050** (1.4 °C). Warming depends on the **total CO2 added**.'];},
  onHint(G){}
});

SC_BANK.push(
SQ('pz1','steward','How can two sensors on a river prove where pollution comes from?',[
 [['above','upstream','before'],'You put one sensor upstream. Great!',['Where should the first sensor go?','Just above the source.','Say "...one sensor above the drain..."']],
 [['below','downstream','after'],'You put one downstream. Excellent!',['Where should the second sensor go?','Just below the source.','Say "...and one below it..."']],
 [['differen*','higher','compar*','jump*'],'You compared the readings. Great!',['What tells you it is that source?','The reading jumps between the sensors.','Say "...if the reading is higher below, that source added it."']]],
 'Put one sensor just above the source and one just below it. If the reading is higher below, that source added the pollution.','Two sensors can prove it by...'),
SQ('pz2','steward','Why does a growing town fill its landfill faster every year?',[
 [['people','population','grow*'],'You named the growing population. Great!',['What is changing each year?','The number of people.','Say "...there are more people each year..."']],
 [['each','per person','throw*','trash'],'You named trash per person. Excellent!',['What else sets the total?','How much each person throws away.','Say "...and each person throws away trash..."']]],
 'There are more people each year, and each person throws away trash, so the total trash grows every year.','A growing town fills it faster because...'),
SQ('pz3','steward','What evidence shows that CO2, not the Sun, caused most of the warming since 1950?',[
 [['co2','carbon dioxide'],'You named CO2. Great!',['Which gas rose with temperature?','CO2.','Say "...CO2 rose..."']],
 [['sun','solar'],'You talked about the Sun. Excellent!',['What did the Sun’s output do?','It stayed about flat.','Say "...while the Sun’s output stayed flat."']],
 [['same','match*','both','rose','increas*','together'],'You compared the graphs. Great!',['How do the graphs compare?','CO2 and temperature rise together.','Say "...CO2 and temperature rose together..."']]],
 'CO2 and temperature rose together since 1950, while the Sun’s output stayed about flat, so the Sun can’t explain the warming.','The evidence is...')
);
