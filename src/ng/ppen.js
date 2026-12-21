/* ================= CHEMISTRY 10: PARTICLE PEN (MS-PS1-4, PS1-6) =================
   "Watch the particles." A glass chamber of glowing particles sits on a lab bench. Students
   control the energy and PREDICT what the particles will do before every run.

   Pack 1  Heat & Motion (PS1-4): 100 g of water on a hot plate or in a freezer. Pick the power
           and the minutes, predict the temperature graph and what the particles do (speed, size),
           then run it. The particles really change: ice vibrates in a lattice, water slides in a
           crowd, steam flies apart. The thermometer stalls while the state changes (the energy
           is pulling particles free, not raising the temperature).
           Model (100 g): ice 0.21 kJ/°C, melting 33.4 kJ, water 0.42 kJ/°C, boiling 226 kJ, steam 0.20 kJ/°C.
   Pack 2  Pressure Pack (PS1-4, gases): a piston with a weight on top, or a tire. Faster
           particles hit harder and more often. Height ∝ kelvin temperature at the same weight;
           pressure ∝ particles × kelvin temperature in a tire. A live "hits per second" counter
           shows why. Students drag a marker to predict where the piston ends.
   Pack 3  Hand Warmer Inc. (PS1-6): fill a customer's order for a warm pack or a cold pack.
           Pick the reaction, the amount and the wrapper, predict the temperature curve, then
           test it. Heat in from the reaction, heat out through the wrapper:
             dT/dt = (Q·e^(−t/τ)/τ − k·(T − T_air)) / C
           Inside the pouch, particles react (warm flash or frost) and the water particles speed
           up or slow down, tying PS1-6 back to PS1-4.

   Particles are always drawn the same size: a classic miss is "particles get bigger when hot".
   Pre/Post-Test (levels 2, 5, 8): one run, scored on the predictions, the why-answer and the goal. */

SUBJ_GAMES.chem.push('ppen');SUBJ_OF.ppen='chem';
Object.assign(ART.P,{particles:'<circle cx="7" cy="8" r="2.6"/><circle cx="16.5" cy="6.5" r="2.6"/><circle cx="12" cy="15" r="2.6"/><circle cx="5" cy="18" r="2"/><circle cx="19" cy="17" r="2"/><path d="M9.5 8.6l2.5.6M14.2 8.6l-1.2 3.4M3 11l1.4-1M21 11l-1.6-1"/>'});

/* ---------------- science models ---------------- */
const PN_W={ci:.21,Lf:33.4,cw:.42,Lv:226,cs:.20};
/* enthalpy (kJ) of 100 g of water; 0 = ice at 0 °C */
function pnH(T,ph){const W=PN_W;if(ph==='s')return W.ci*T;if(ph==='l')return W.Lf+W.cw*T;return W.Lf+W.cw*100+W.Lv+W.cs*(T-100);}
function pnState(H){
  const W=PN_W,a=W.Lf+W.cw*100;
  if(H<0)return {T:H/W.ci,s:1,l:0,g:0};
  if(H<W.Lf)return {T:0,s:1-H/W.Lf,l:H/W.Lf,g:0};
  if(H<a)return {T:(H-W.Lf)/W.cw,s:0,l:1,g:0};
  if(H<a+W.Lv){const f=(H-a)/W.Lv;return {T:100,s:0,l:1-f,g:f};}
  return {T:100+(H-a-W.Lv)/W.cs,s:0,l:0,g:1};
}
const PN_N=v=>Math.round(v*10)/10;
const pnK=T=>T+273;
/* heat run: c = {pow, min}. returns per-minute series */
function pnHeatRun(L,c){
  const H0=pnH(L.T0,L.ph0),sg=L.mode==='cool'?-1:1,ser=[],fr=[];
  for(let m=0;m<=c.min;m++){const st=pnState(H0+sg*c.pow*m);ser.push(st.T);fr.push(st);}
  const end=fr[fr.length-1];return {ser,fr,end,E:c.pow*c.min,shape:pnShape(ser)};
}
function pnShape(v){
  const d=v.slice(1).map((x,i)=>x-v[i]);
  const up=d.filter(x=>x>.05).length,dn=d.filter(x=>x<-.05).length,flat=d.filter(x=>Math.abs(x)<=.05).length;
  if(!up&&!dn)return 'flat';
  if(up&&!dn){if(!flat)return 'up';let i=d.findIndex(x=>Math.abs(x)<=.05),j=d.length-1;while(j>=0&&Math.abs(d[j])<=.05)j--;return j<i?'upflat':'steps';}
  if(dn&&!up){if(!flat)return 'down';let i=d.findIndex(x=>Math.abs(x)<=.05),j=d.length-1;while(j>=0&&Math.abs(d[j])<=.05)j--;return j<i?'downflat':'dsteps';}
  return d[0]>0?'updown':'downup';
}
const PN_SHAPES={
  up:['Rises steadily',[.1,.26,.42,.58,.74,.9]],steps:['Rises, goes flat, rises again',[.1,.3,.3,.3,.6,.88]],upflat:['Rises, then goes flat',[.1,.35,.6,.62,.62,.62]],
  down:['Falls steadily',[.9,.74,.58,.42,.26,.1]],dsteps:['Falls, goes flat, falls again',[.9,.66,.66,.66,.36,.1]],downflat:['Falls, then goes flat',[.9,.62,.36,.34,.34,.34]],
  flat:['Stays flat',[.5,.5,.5,.5,.5,.5]],updown:['Jumps up, then cools off',[.1,.85,.7,.55,.42,.32]],slow:['Warms slowly, stays warm',[.1,.4,.58,.64,.62,.58]],
  dip:['Drops fast, then warms back up',[.8,.15,.3,.44,.55,.62]]
};
const PN_SHAPE_WHY={
  up:'Every minute of energy raised the temperature because the water never changed state.',
  steps:'The temperature rose, then stalled while the water changed state, then rose again. During a change of state the energy pulls particles free instead of speeding them up.',
  upflat:'The temperature rose, then stalled at the change of state. The run ended before the change of state was finished.',
  down:'Every minute of cooling lowered the temperature because the water never changed state.',
  dsteps:'The temperature fell, then stalled while the water froze, then fell again. Freezing releases energy as the particles lock into place.',
  downflat:'The temperature fell, then stalled at 0 °C. The water was still freezing when the run ended.',
  flat:'Nothing changed the temperature.',updown:'A fast reaction released its energy all at once, then the pack lost heat through the wrapper.',
  slow:'A slow reaction released its energy a little at a time, so the pack stayed warm for a long time.',
  dip:'The reaction took in energy fast, then heat leaked back in from the air through the wrapper.'
};

/* gas: piston height (marks) at the same weight ∝ kelvin temperature; tire pressure ∝ particles × kelvin */
function pnGasRun(L,c){
  if(L.sub==='tire'){const T1=L.T1,p0=L.p0,cold=p0*pnK(T1)/pnK(L.T0),P=cold*(1+.03*c.pump);return {cold,P,T:T1,h:L.h0};}
  const T=L.sub==='lift'?c.heat:L.T1;return {T,h:L.h0*pnK(T)/pnK(L.T0)};
}

/* hand warmers: chemicals per gram, wrappers */
const PN_CHEM={
  iron:{n:'Iron powder + salt',sub:'Slow: rusts in air',q:1.1,tau:14,cost:.05,c:'#7a4a2a',kind:'exo'},
  cacl:{n:'Calcium chloride',sub:'Fast: dissolves',q:.7,tau:1.2,cost:.04,c:'#e8eef7',kind:'exo'},
  naac:{n:'Sodium acetate',sub:'Fast: crystals form',q:.3,tau:.6,cost:.06,c:'#cfe8ff',kind:'exo'},
  nh4:{n:'Ammonium nitrate',sub:'Fast: dissolves',q:-.32,tau:1,cost:.03,c:'#f4f4f4',kind:'endo'}
};
const PN_WRAP={
  plastic:{n:'Thin plastic',k:.05,cost:.2,c:'#cfe6f7'},cloth:{n:'Cloth pouch',k:.03,cost:.5,c:'#d9b98a'},foam:{n:'Foam sleeve',k:.016,cost:1,c:'#9fd3b0'}
};
function pnPackRun(L,c){
  const ch=PN_CHEM[c.chem],w=PN_WRAP[c.wrap],C=.42+c.amt*.002,Q=ch.q*c.amt,tau=ch.tau,k=w.k,dt=.1,mins=L.mins||30;
  let T=L.Ta,out=[T],prog=[0];
  for(let i=1;i<=mins/dt;i++){const t=i*dt,P=Q*Math.exp(-t/tau)/tau;T+=(P-k*(T-L.Ta))*dt/C;if(Math.abs(t-Math.round(t))<1e-6){out.push(T);prog.push(1-Math.exp(-t/tau));}}
  const N=L.need,ok=v=>N.hot!=null?v>=N.hot:v<=N.cold;let best=0,cur=0;
  for(let i=1;i<out.length;i++){cur=ok(out[i])?cur+1:0;best=Math.max(best,cur);}
  const cost=c.amt*ch.cost+w.cost,mx=Math.max(...out),mn=Math.min(...out);
  const d=out.slice(1).map((x,i)=>x-out[i]),peak=N.hot!=null?out.indexOf(mx):out.indexOf(mn);
  let shape;if(Math.abs(mx-L.Ta)<1&&Math.abs(mn-L.Ta)<1)shape='flat';
  else if(N.cold!=null||mn<L.Ta-1)shape='dip';else shape=peak<=3?'updown':'slow';
  return {ser:out,prog,best,cost,mx,mn,shape};
}
function pnPackGoals(L,c,r){
  const N=L.need,out=[];
  if(N.hot!=null)out.push([r.best>=N.mins,r.best>=N.mins?`Stayed at ${N.hot} °C or warmer for ${r.best} minutes.`:`Only ${r.best} minute${r.best===1?'':'s'} at ${N.hot} °C or warmer. The order needs ${N.mins}.`]);
  else out.push([r.best>=N.mins,r.best>=N.mins?`Stayed at ${N.cold} °C or colder for ${r.best} minutes.`:`Only ${r.best} minute${r.best===1?'':'s'} at ${N.cold} °C or colder. The order needs ${N.mins}.`]);
  if(N.max!=null)out.push([r.mx<=N.max,r.mx<=N.max?`Never got hotter than ${N.max} °C (safe on skin).`:`It reached ${Math.round(r.mx)} °C. Over ${N.max} °C can burn skin.`]);
  if(N.min!=null)out.push([r.mn>=N.min,r.mn>=N.min?`Never got colder than ${N.min} °C (safe on skin).`:`It dropped to ${Math.round(r.mn)} °C. Below ${N.min} °C can hurt skin.`]);
  out.push([r.cost<=L.budget+1e-9,r.cost<=L.budget+1e-9?`Cost $${r.cost.toFixed(2)}, within the $${L.budget.toFixed(2)} budget.`:`Cost $${r.cost.toFixed(2)}, over the $${L.budget.toFixed(2)} budget.`]);
  return out;
}

/* ---------------- levels ---------------- */
const PN_PACKS={0:'Heat & Motion · PS1-4',3:'Pressure Pack · PS1-4',6:'Hand Warmer Inc. · PS1-6'};
const PN_HEAT=[[2,'Low'],[4,'Medium'],[8,'High']],PN_COLD=[[2,'Cool'],[3,'Cold'],[6,'Deep freeze']];
const PN_LEVELS=[
  {name:'Melt the ice',kind:'heat',mode:'heat',T0:-10,ph0:'s',pows:PN_HEAT,fix:{pow:4},goal:{ph:'l',Tmax:99},ask:['speed','size','shape'],
   shapes:['up','steps','upflat','down'],
   story:'An ice cube (100 g) sits in a sealed chamber on a hot plate. Melt ALL of it without boiling any of it away.',
   intro:'Set the minutes, **predict** what the particles and the thermometer will do, then press **Run**. Watch the particles, not just the numbers.',
   clue:'Ice has to finish melting before the water can warm up. Too few minutes leaves ice; too many starts boiling.',
   fact:'Particles in ice still move. They vibrate in place. Heat makes them vibrate harder until they break free and slide past each other.'},
  {name:'Tea time',kind:'heat',mode:'heat',T0:-20,ph0:'s',pows:PN_HEAT,goal:{ph:'l',Tmin:70,Tmax:90},ask:['shape','why'],data:true,
   shapes:['up','steps','upflat','downflat'],
   q:{t:'While the ice melted, the thermometer stayed at 0 °C. Where did the energy go?',o:[['free','Into pulling the particles free from their fixed spots in the ice'],['bigger','Into making each particle of ice grow bigger'],['lost','Nowhere: the hot plate stopped heating while the ice melted'],['therm','Into heating the thermometer instead of the water']],a:'free',
     mis:{bigger:'Particles never grow. The energy breaks the ice pattern so the particles can slide past each other.',lost:'The hot plate gave energy every minute. During melting that energy changes the state, not the temperature.',therm:'The thermometer reads the water. The energy went into the water, pulling particles free.'}},
   story:'Turn a frozen block (100 g at −20 °C) into tea water between 70 °C and 90 °C. Use the data card to plan the energy.',
   intro:'New: the **power** setting. Energy added = power × minutes. The **data card** shows how much energy each step needs.',
   clue:'Add up the steps: warm the ice to 0 °C, melt it, then warm the water to between 70 °C and 90 °C.',
   fact:'It takes about 8 times more energy to melt ice than to warm the same ice from −20 °C to 0 °C.'},
  {name:'Into the freezer',kind:'heat',mode:'cool',T0:20,ph0:'l',pows:PN_COLD,goal:{ph:'s',Tmin:-20,Tmax:-2},ask:['speedc','size','shape'],data:true,
   shapes:['down','dsteps','downflat','up'],
   story:'Freeze 100 g of water at 20 °C into ice between −20 °C and −2 °C. The freezer REMOVES energy every minute.',
   intro:'Now energy goes **out**. Cold is not added. The freezer takes thermal energy away from the particles.',
   clue:'Cool the water to 0 °C, freeze ALL of it (33 kJ must come out), then cool the ice below −2 °C.',
   fact:'Even at −270 °C, particles still jiggle a tiny bit. They would only stop at absolute zero, −273 °C, which nothing can reach.'},
  {name:'Balloon in the freezer',kind:'gas',sub:'balloon',T0:20,T1:-18,h0:8,ask:['mark','why'],
   q:{t:'Why did the piston move?',o:[['slow','The particles slowed down, so they hit the piston less hard and less often'],['shrink','Each air particle shrank in the cold, so the gas took up less room'],['leak','Cold air leaked in through the walls and pushed the piston down'],['gone','The cold destroyed some of the particles, so fewer were left']],a:'slow',
     mis:{shrink:'Particles never change size. They slow down, so they push on the piston less.',leak:'The chamber is sealed. No particles get in or out.',gone:'Matter is never destroyed. Count the particles: the number stays the same.'}},
   story:'A sealed chamber of air (like a balloon) holds up a weight. It goes into a −18 °C freezer. Where will the piston end up?',
   intro:'Drag the **orange marker** on the scale to predict where the piston stops. The counter shows how many particle **hits per second** push on the piston.',
   clue:'Colder particles move slower. The piston drops until the hits balance the weight again. Do particles disappear?',
   fact:'A balloon from a warm room shrinks in a freezer and grows back when it warms up. No air goes in or out.'},
  {name:'Lift the load',kind:'gas',sub:'lift',T0:20,h0:7,heats:[40,60,80,100,120,140],shelf:[9.2,9.6],ask:['mark','why'],notebook:true,
   q:{t:'Why does heating lift the piston?',o:[['fast','The particles move faster and hit the piston harder and more often'],['new','The heater adds new air particles to the chamber'],['big','Each particle gets bigger and pushes the piston up'],['float','Hot particles have no weight, so they float up']],a:'fast',
     mis:{new:'The chamber is sealed. Count the particles: the same number before and after.',big:'Particles never grow. They speed up.',float:'Particles always have mass. Faster particles simply push harder.'}},
   story:'Heat the gas so the piston lifts the load up to the gold shelf (between the two lines). Too hot and it overshoots.',
   intro:'New: pick the **heater temperature**. The lab notebook shows one trial. Predict the height too.',
   clue:'From the notebook: 40 °C more heat raised the piston about 1 mark. The shelf is about 2.4 marks above the start.',
   fact:'Hot-air balloons rise because heating spreads the air particles out, so the balloon holds fewer particles than the same space of cool air.'},
  {name:'Winter tire',kind:'gas',sub:'tire',T0:20,T1:-15,p0:35,h0:5,target:[34.5,35.5],pumps:8,ask:['cold','why'],
   q:{t:'Why does a tire lose pressure on a cold morning?',o:[['slow','Slower particles hit the inside of the tire less hard and less often'],['freeze','The air particles freeze into tiny ice crystals'],['rubber','The cold rubber gets bigger and makes room'],['tiny','Cold particles shrink, so they push less']],a:'slow',
     mis:{freeze:'Air does not freeze at −15 °C. The particles just move slower.',rubber:'Cold makes rubber shrink a little, not grow. The main cause is slower particles.',tiny:'Particles never change size. Slower particles hit less hard.'}},
   story:'A tire had 35 psi at 20 °C. Overnight it dropped to −15 °C. Predict the cold pressure, then pump in air until it reads 35 psi again in the cold.',
   intro:'In a tire the space can’t grow, so the **pressure** changes instead. Each pump stroke adds more particles.',
   clue:'The particles are slower in the cold, so the pressure drops a bit (not to zero). More particles mean more hits.',
   fact:'Tire pressure drops about 1 psi for every 5 to 6 °C of cooling, so drivers check their tires when winter starts.'},
  {name:'Hand warmer',kind:'pack',Ta:15,need:{hot:40,mins:12,max:55},budget:3,chems:['iron','cacl','naac'],ask:['shape','why'],
   shapes:['updown','slow','dip','flat'],
   q:{t:'Why does the pack feel warm?',o:[['rel','The reaction releases energy, so the particles move faster'],['make','The pack makes heat out of nothing'],['hot','The chemicals were hot before it was opened'],['rub','Rubbing the pack makes all of the heat']],a:'rel',
     mis:{make:'Energy is never made from nothing. It was stored in the chemicals and the reaction releases it.',hot:'The chemicals start at room temperature. The reaction releases energy once it starts.',rub:'Rubbing adds a tiny bit. Almost all the heat comes from the reaction.'}},
   story:'ORDER from a skier: “Keep my hands at 40 °C or warmer for at least 12 minutes. Never over 55 °C. Budget $3.” The air is 15 °C.',
   intro:'Pick a **reaction**, the **amount** and a **wrapper**, predict the temperature curve, then test the pack.',
   clue:'A fast reaction dumps its energy at once and cools off. A slow one releases energy for longer. A thicker wrapper slows heat loss.',
   fact:'Real air-activated hand warmers hold iron powder that rusts slowly. They can stay warm for 8 hours or more.'},
  {name:'Cold pack',kind:'pack',Ta:20,need:{cold:8,mins:6,min:0},budget:3,chems:['nh4','cacl','iron'],ask:['shape','why'],
   shapes:['dip','updown','slow','flat'],
   q:{t:'Where does the “cold” come from?',o:[['take','The reaction takes in thermal energy from the water, the pack and your skin'],['give','The reaction gives off cold particles'],['ice','The chemical is stored frozen inside the pack'],['evap','The water evaporates and leaves the pack instantly']],a:'take',
     mis:{give:'There are no cold particles. Cold means less thermal energy. The reaction absorbs energy.',ice:'Everything starts at room temperature. The reaction itself absorbs the energy.',evap:'The pack is sealed. The water stays inside.'}},
   story:'ORDER from a coach: “A cold pack for a sprained ankle. 8 °C or colder for at least 6 minutes, but never below 0 °C. Budget $3.” The room is 20 °C.',
   intro:'Some reactions **take in** energy instead of releasing it. Watch the particles in the pouch.',
   clue:'You need an endothermic reaction: one that takes in energy. Which chemical is it? Then make sure it doesn’t go below 0 °C.',
   fact:'Instant cold packs often use ammonium nitrate. Farmers also use the same chemical as fertilizer.'},
  {name:'Stadium order',kind:'pack',Ta:-5,need:{hot:35,mins:20,max:55},budget:4,chems:['iron','cacl','naac','nh4'],ask:['shape','why'],
   shapes:['slow','updown','dip','flat'],
   q:{t:'As the warmer heats your glove, what happens to the particles in the glove?',o:[['fast','They move faster'],['big','They get bigger'],['stop','They stop moving'],['heat','They turn into heat']],a:'fast',
     mis:{big:'Particles never change size. Adding thermal energy makes them move faster.',stop:'Particles stop moving only near absolute zero. Warming makes them faster.',heat:'Particles stay particles. Heat is energy moving from the pack into the glove.'}},
   story:'BIG ORDER for a winter game at −5 °C: 35 °C or warmer for at least 20 minutes, never over 55 °C. Budget $4.',
   clue:'In cold air a pack loses heat fast. You need a slow reaction, enough of it, and a wrapper that holds heat in.',
   fact:'Football stadiums in cold cities sell thousands of hand warmers on a snowy game day.'}
];
/* solvers (for hint 3) */
function pnSolve(L){
  if(L.kind==='heat'){for(const [p] of L.pows){if(L.fix&&L.fix.pow!=null&&p!==L.fix.pow)continue;for(let m=1;m<=30;m++){const r=pnHeatRun(L,{pow:p,min:m});if(pnHeatOk(L,r.end))return {pow:p,min:m};}}return null;}
  if(L.kind==='gas'){if(L.sub==='lift'){for(const t of L.heats){const r=pnGasRun(L,{heat:t});if(r.h>=L.shelf[0]&&r.h<=L.shelf[1])return {heat:t};}return null;}
    if(L.sub==='tire'){for(let k=0;k<=L.pumps;k++){const r=pnGasRun(L,{pump:k});if(r.P>=L.target[0]&&r.P<=L.target[1])return {pump:k};}return null;}return {};}
  if(L.kind==='pack'){let best=null;for(const chem of L.chems)for(let amt=10;amt<=60;amt+=10)for(const wrap of Object.keys(PN_WRAP)){const c={chem,amt,wrap},r=pnPackRun(L,c);
    if(pnPackGoals(L,c,r).every(x=>x[0])&&(!best||r.cost<best.cost))best=Object.assign({cost:r.cost},c);}return best;}
  return null;
}
function pnHeatOk(L,st){const g=L.goal;if(g.ph==='l'&&!(st.l===1))return false;if(g.ph==='s'&&!(st.s===1))return false;if(g.Tmin!=null&&st.T<g.Tmin-1e-9)return false;if(g.Tmax!=null&&st.T>g.Tmax+1e-9)return false;return true;}
PN_LEVELS.forEach(L=>{L.sol=pnSolve(L);});

/* ---------------- board geometry (SVG viewBox 460 x 380) ---------------- */
const PN={W:460,H:380,BX0:150,BX1:310,BY0:64,BY1:300};   /* chamber inside */
const pnMY=m=>PN.BY1-(PN.BY1-PN.BY0)*m/10;                 /* height in marks -> y */
const pnTcol=T=>{const f=Math.max(0,Math.min(1,(T+30)/150));const a=[[110,190,255],[110,236,222],[255,214,96],[255,110,70]];const i=Math.min(2,Math.floor(f*3)),t=f*3-i;const c=a[i].map((v,k)=>Math.round(v+(a[i+1][k]-v)*t));return `rgb(${c})`;};

function pnDefs(){
  return `<defs>
    <linearGradient id="pnWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d2b4f"/><stop offset="1" stop-color="#2b3f6e"/></linearGradient>
    <linearGradient id="pnBench" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a4658"/><stop offset="1" stop-color="#262f3d"/></linearGradient>
    <linearGradient id="pnGlass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset=".12" stop-color="#fff" stop-opacity=".08"/><stop offset=".88" stop-color="#fff" stop-opacity=".04"/><stop offset="1" stop-color="#fff" stop-opacity=".35"/></linearGradient>
    <linearGradient id="pnSteel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8d99ad"/><stop offset=".45" stop-color="#e6ebf3"/><stop offset="1" stop-color="#7d889c"/></linearGradient>
    <linearGradient id="pnBrass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe08a"/><stop offset="1" stop-color="#c99a2e"/></linearGradient>
    <radialGradient id="pnHot"><stop offset="0" stop-color="#ffd27a" stop-opacity=".95"/><stop offset=".5" stop-color="#ff6a2a" stop-opacity=".5"/><stop offset="1" stop-color="#ff3a1a" stop-opacity="0"/></radialGradient>
    <radialGradient id="pnCold"><stop offset="0" stop-color="#e6f8ff" stop-opacity=".95"/><stop offset=".5" stop-color="#7fd4ff" stop-opacity=".45"/><stop offset="1" stop-color="#3aa0ff" stop-opacity="0"/></radialGradient>
    <pattern id="pnTile" width="46" height="46" patternUnits="userSpaceOnUse"><rect x="2" y="2" width="42" height="42" rx="6" fill="none" stroke="#fff" stroke-opacity=".05" stroke-width="2"/></pattern>
    <pattern id="pnCloth" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M0 4h8M4 0v8" stroke="#8a6a3a" stroke-opacity=".35" stroke-width="1.2"/></pattern>
    <pattern id="pnFoam" width="10" height="10" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.6" fill="#5aa77a" fill-opacity=".45"/><circle cx="8" cy="8" r="1.2" fill="#5aa77a" fill-opacity=".35"/></pattern>
  </defs>`;
}
function pnRoom(){
  return `<rect width="460" height="380" rx="16" fill="url(#pnWall)"/><rect width="460" height="320" fill="url(#pnTile)"/>
    <rect y="318" width="460" height="62" fill="url(#pnBench)"/><rect y="316" width="460" height="5" fill="#5a6a80"/>
    <g opacity=".5"><rect x="22" y="40" width="70" height="8" rx="3" fill="#3c5080"/><rect x="368" y="40" width="70" height="8" rx="3" fill="#3c5080"/>
    <path d="M34 40v-14h10v14M58 40v-20a6 6 0 0 1 12 0v20M380 40l6-18h8l6 18M410 40v-12h14v12" fill="#55709f" stroke="#2a3a5e" stroke-width="1.5"/></g>`;
}
/* scale: 0..10 marks on the right of the chamber */
function pnScale(){
  let t=`<g class="pnscale"><rect x="${PN.BX1+14}" y="${PN.BY0-6}" width="30" height="${PN.BY1-PN.BY0+12}" rx="6" fill="#0f1830" stroke="#4a5d86" stroke-width="1.5"/>`;
  for(let m=0;m<=10;m++){const y=pnMY(m);t+=`<path d="M${PN.BX1+14} ${y}h${m%5?7:12}" stroke="#9fb4dc" stroke-width="${m%5?1.2:2}"/><text x="${PN.BX1+38}" y="${y+4}" text-anchor="middle" font-size="10" font-weight="800" fill="#cfe0ff">${m}</text>`;}
  for(let m=.5;m<10;m+=1){const y=pnMY(m);t+=`<path d="M${PN.BX1+14} ${y}h4" stroke="#6f84ad" stroke-width="1"/>`;}
  return t+'</g>';
}
function pnThermo(T,x,y,lo,hi){
  const H=150,f=Math.max(0,Math.min(1,(T-lo)/(hi-lo))),top=y+H-H*f;
  return `<g class="pnthermo"><rect x="${x-11}" y="${y-8}" width="22" height="${H+34}" rx="11" fill="#f4f8ff" stroke="#9aaccc" stroke-width="2"/>
    <rect x="${x-4}" y="${y}" width="8" height="${H}" rx="4" fill="#dde6f4"/><rect x="${x-4}" y="${top}" width="8" height="${y+H-top+6}" rx="4" fill="${pnTcol(T)}"/>
    <circle cx="${x}" cy="${y+H+12}" r="9" fill="${pnTcol(T)}" stroke="#9aaccc" stroke-width="2"/>
    <text x="${x>300?x+11:x}" y="${y-14}" text-anchor="${x>300?'end':'middle'}" font-size="15" font-weight="900" fill="#fff" stroke="#0f1830" stroke-width="3" paint-order="stroke">${Math.round(T)}°C</text></g>`;
}
function pnHeater(mode,on,pow){
  const x0=PN.BX0-24,x1=PN.BX1+24,y=PN.BY1+10;
  if(mode==='cool')return `<g><rect x="${x0}" y="${y}" width="${x1-x0}" height="16" rx="6" fill="#bfe6ff" stroke="#3a8ad0" stroke-width="2"/>
    ${on?`<ellipse cx="230" cy="${y+2}" rx="${100+pow*8}" ry="26" fill="url(#pnCold)" class="pnglow"/>`:''}
    ${Array.from({length:9},(_,i)=>`<path d="M${x0+14+i*22} ${y+3}l4 5 4-5" stroke="#fff" stroke-width="1.6" fill="none" opacity="${on?.95:.5}"/>`).join('')}
    <text x="230" y="${y+34}" text-anchor="middle" font-size="12" font-weight="900" fill="#9fdcff">FREEZER PLATE ${on?'· ON':''}</text></g>`;
  return `<g><rect x="${x0}" y="${y}" width="${x1-x0}" height="16" rx="6" fill="#2a2f3a" stroke="#141820" stroke-width="2"/>
    <path d="M${x0+18} ${y+8}h${x1-x0-36}" stroke="${on?'#ff6a2a':'#5a3a2a'}" stroke-width="5" stroke-linecap="round" class="${on?'pncoil':''}"/>
    ${on?`<ellipse cx="230" cy="${y+2}" rx="${90+pow*10}" ry="24" fill="url(#pnHot)" class="pnglow"/>`:''}
    <text x="230" y="${y+34}" text-anchor="middle" font-size="12" font-weight="900" fill="${on?'#ffb27a':'#8a96a8'}">HOT PLATE ${on?'· ON':''}</text></g>`;
}

/* heat & gas board (static parts; particles are on the canvas layer) */
function pnBoard(G){
  const L=G.L,S=G.st,lv=S.live||{};
  let t=pnDefs()+pnRoom();
  if(L.kind==='heat'){
    t+=pnHeater(L.mode,!!S.busy,S.c.pow);
    t+=`<rect x="${PN.BX0-8}" y="${PN.BY0-20}" width="${PN.BX1-PN.BX0+16}" height="${PN.BY1-PN.BY0+30}" rx="14" fill="#0a1226" fill-opacity=".72" stroke="#9fc6e8" stroke-width="5"/>
      <text x="230" y="${PN.BY0-38}" text-anchor="middle" font-size="10.5" font-weight="900" fill="#8fb4e0" letter-spacing="1.5">PARTICLE VIEW · ZOOMED IN</text>
      <rect x="${PN.BX0-16}" y="${PN.BY0-30}" width="${PN.BX1-PN.BX0+32}" height="16" rx="5" fill="url(#pnSteel)" stroke="#5a6680" stroke-width="2"/>
      <rect x="${PN.BX0-8}" y="${PN.BY0-20}" width="${PN.BX1-PN.BX0+16}" height="${PN.BY1-PN.BY0+30}" rx="14" fill="url(#pnGlass)"/>`;
    t+=pnThermo(lv.T!=null?lv.T:L.T0,PN.BX1+40,PN.BY0+10,L.mode==='cool'?-30:-30,L.mode==='cool'?40:130);
    t+=`<text x="${PN.BX0-56}" y="${PN.BY0+6}" text-anchor="middle" font-size="12" font-weight="900" fill="#cfe0ff">${S.busy||S.ran?'Minute '+(lv.m||0):'Start'}</text>`;
    t+=pnStateBadge(lv.fr||pnState(pnH(L.T0,L.ph0)));
  }else if(L.kind==='gas'){
    if(L.sub==='tire')return pnTireBoard(G);
    const h=lv.h!=null?lv.h:L.h0,py=pnMY(h),hot=L.sub==='lift'?(S.busy||S.ran):false,cold=L.sub==='balloon'&&(S.busy||S.ran);
    t+=hot?pnHeater('heat',!!S.busy,4):`<g>${cold?`<rect x="0" y="0" width="460" height="320" fill="#7fd4ff" opacity=".12"/><text x="230" y="26" text-anchor="middle" font-size="13" font-weight="900" fill="#9fdcff">IN THE FREEZER: −18 °C</text>`:''}<rect x="${PN.BX0-24}" y="${PN.BY1+10}" width="${PN.BX1-PN.BX0+48}" height="12" rx="5" fill="#2a2f3a"/></g>`;
    if(L.shelf){const y0=pnMY(L.shelf[1]),y1=pnMY(L.shelf[0]);t+=`<rect x="${PN.BX0-40}" y="${y0-24}" width="30" height="${y1-y0+24}" fill="#e0b13a" opacity=".22"/><path d="M${PN.BX0-48} ${y0-24}h38M${PN.BX0-48} ${y1-24}h38" stroke="#ffd24a" stroke-width="3" stroke-dasharray="6 4"/><text x="${PN.BX0-29}" y="${y0-30}" text-anchor="middle" font-size="11" font-weight="900" fill="#ffd24a">SHELF</text>`;}
    t+=`<rect x="${PN.BX0-8}" y="${PN.BY0-16}" width="${PN.BX1-PN.BX0+16}" height="${PN.BY1-PN.BY0+26}" rx="10" fill="#0a1226" fill-opacity=".72" stroke="#9fc6e8" stroke-width="5"/>
      <g class="pnpiston" transform="translate(0 ${py.toFixed(1)})">
        <rect x="${PN.BX0-2}" y="-14" width="${PN.BX1-PN.BX0+4}" height="14" rx="3" fill="url(#pnSteel)" stroke="#4a566e" stroke-width="2"/>
        <rect x="222" y="-60" width="16" height="46" fill="url(#pnSteel)" stroke="#4a566e" stroke-width="1.5"/>
        <rect x="196" y="-86" width="68" height="28" rx="5" fill="#3a4258" stroke="#1a2030" stroke-width="2"/><text x="230" y="-67" text-anchor="middle" font-size="13" font-weight="900" fill="#ffd24a">5 kg</text></g>
      <rect x="${PN.BX0-8}" y="${PN.BY0-16}" width="${PN.BX1-PN.BX0+16}" height="${PN.BY1-PN.BY0+26}" rx="10" fill="url(#pnGlass)"/>`;
    t+=pnScale();
    if(S.mark!=null){const y=pnMY(S.mark);t+=`<g class="pnmark" tabindex="${S.busy||G.done?-1:0}" role="slider" aria-label="Predicted piston height" aria-valuemin="0" aria-valuemax="10" aria-valuenow="${S.mark}">
      <path d="M${PN.BX1+46} ${y}l16 -11h44v22h-44z" fill="#ff8a1e" stroke="#fff" stroke-width="2"/><text x="${PN.BX1+84}" y="${y+5}" text-anchor="middle" font-size="12" font-weight="900" fill="#fff">${S.mark}</text>
      <path d="M${PN.BX0} ${y}H${PN.BX1+14}" stroke="#ff8a1e" stroke-width="2" stroke-dasharray="5 5"/></g>`;}
    else t+=`<g class="pnmark ghost" tabindex="${S.busy||G.done?-1:0}" role="slider" aria-label="Predicted piston height"><path d="M${PN.BX1+46} ${pnMY(5)}l16 -11h44v22h-44z" fill="none" stroke="#ff8a1e" stroke-width="2" stroke-dasharray="4 3"/><text x="${PN.BX1+84}" y="${pnMY(5)+5}" text-anchor="middle" font-size="11" font-weight="900" fill="#ff8a1e">drag</text></g>`;
    t+=pnThermo(lv.T!=null?lv.T:L.T0,48,PN.BY0+20,-30,150);
  }
  return t;
}
function pnStateBadge(fr){
  const parts=[['s','Solid','#7fbfff'],['l','Liquid','#4fa8ff'],['g','Gas','#ff9a5a']].filter(([k])=>fr[k]>.001);
  return `<g transform="translate(18 92)">${parts.map(([k,n,c],i)=>`<g transform="translate(0 ${i*30})"><rect width="104" height="24" rx="12" fill="#0f1830" stroke="${c}" stroke-width="2"/><circle cx="14" cy="12" r="5" fill="${c}"/><text x="26" y="16.5" font-size="12" font-weight="900" fill="#fff">${n} ${Math.round(fr[k]*100)}%</text></g>`).join('')}</g>`;
}
function pnTireBoard(G){
  const L=G.L,S=G.st,lv=S.live||{},P=lv.P!=null?lv.P:L.p0,T=lv.T!=null?lv.T:L.T0;
  const ang=-120+240*Math.min(1,P/50),a=ang*Math.PI/180,gx=80,gy=96;
  let t=pnDefs()+pnRoom();
  if(S.busy||S.ran)t+=`<rect width="460" height="320" fill="#9fd4ff" opacity=".12"/><text x="175" y="30" text-anchor="middle" font-size="13" font-weight="900" fill="#cfefff">OVERNIGHT: −15 °C</text>`;
  /* zoom lines from the tire to the particle window */
  t+=`<path d="M205 168L280 86M205 296L280 298" stroke="#8fb4e0" stroke-width="1.6" stroke-dasharray="5 4" opacity=".8"/>
    <circle cx="200" cy="232" r="34" fill="none" stroke="#ffd24a" stroke-width="2.5" stroke-dasharray="6 4"/>`;
  /* tire */
  t+=`<g transform="translate(176 232)"><circle r="80" fill="#15181e"/>
    ${Array.from({length:24},(_,i)=>`<rect x="-5" y="-82" width="10" height="12" rx="2" fill="#2c313c" transform="rotate(${i*15})"/>`).join('')}
    <circle r="56" fill="#22262f" stroke="#3a404d" stroke-width="3"/><circle r="34" fill="url(#pnSteel)" stroke="#5a6680" stroke-width="3"/>
    ${Array.from({length:5},(_,i)=>{const q=i*72*Math.PI/180;return `<circle cx="${(20*Math.cos(q)).toFixed(1)}" cy="${(20*Math.sin(q)).toFixed(1)}" r="4" fill="#4a566e"/>`;}).join('')}
    <rect x="-3" y="-66" width="6" height="12" rx="2" fill="#c9d2e3"/></g>`;
  /* particle window frame */
  t+=`<rect x="278" y="84" width="144" height="216" rx="14" fill="#0a1226" fill-opacity=".85" stroke="#9fc6e8" stroke-width="4"/>
    <text x="350" y="76" text-anchor="middle" font-size="10.5" font-weight="900" fill="#8fb4e0" letter-spacing="1.2">INSIDE THE TIRE · ZOOMED IN</text>`;
  /* gauge */
  t+=`<g transform="translate(${gx} ${gy})"><circle r="54" fill="#f4f7fd" stroke="url(#pnBrass)" stroke-width="8"/>
    ${Array.from({length:11},(_,i)=>{const q=(-120+24*i-90)*Math.PI/180;return `<path d="M${(43*Math.cos(q)).toFixed(1)} ${(43*Math.sin(q)).toFixed(1)}L${(36*Math.cos(q)).toFixed(1)} ${(36*Math.sin(q)).toFixed(1)}" stroke="#3a4660" stroke-width="2"/>${i%2?'':`<text x="${(26*Math.cos(q)).toFixed(1)}" y="${(26*Math.sin(q)+4).toFixed(1)}" text-anchor="middle" font-size="9" font-weight="800" fill="#3a4660">${i*5}</text>`}`;}).join('')}
    ${(()=>{const q0=(-120+240*L.target[0]/50-90)*Math.PI/180,q1=(-120+240*L.target[1]/50-90)*Math.PI/180;return `<path d="M${(47*Math.cos(q0)).toFixed(1)} ${(47*Math.sin(q0)).toFixed(1)}A47 47 0 0 1 ${(47*Math.cos(q1)).toFixed(1)} ${(47*Math.sin(q1)).toFixed(1)}" stroke="#2fbf71" stroke-width="7" fill="none"/>`;})()}
    <path d="M0 0L${(40*Math.sin(a)).toFixed(1)} ${(-40*Math.cos(a)).toFixed(1)}" stroke="#e03a3a" stroke-width="4" stroke-linecap="round"/><circle r="6" fill="#3a4660"/>
    <text y="28" text-anchor="middle" font-size="16" font-weight="900" fill="#12283b">${PN_N(P)}</text><text y="41" text-anchor="middle" font-size="9.5" font-weight="800" fill="#5a6785">psi</text></g>
    <path d="M${gx} ${gy+54}C${gx} 190 150 150 176 166" stroke="#141820" stroke-width="6" fill="none"/>`;
  /* pump */
  t+=`<g transform="translate(46 262) scale(.8)"><rect x="-14" y="-60" width="28" height="100" rx="6" fill="#e03a3a" stroke="#7a1a1a" stroke-width="2"/><rect x="-4" y="-92" width="8" height="36" fill="url(#pnSteel)"/><rect x="-24" y="-100" width="48" height="11" rx="5" fill="#2a2f3a"/>
    <rect x="-28" y="40" width="56" height="9" rx="4" fill="#2a2f3a"/></g><path d="M58 280C90 300 110 290 120 276" stroke="#141820" stroke-width="4" fill="none"/>
    <text x="46" y="312" text-anchor="middle" font-size="11.5" font-weight="900" fill="#ffb3b3">${S.c.pump} stroke${S.c.pump===1?'':'s'}</text>`;
  t+=pnThermo(T,444,120,-30,40);
  return t;
}

/* hand-warmer board */
function pnPackBoard(G){
  const L=G.L,S=G.st,c=S.c,lv=S.live||{},w=PN_WRAP[c.wrap],ch=PN_CHEM[c.chem],T=lv.T!=null?lv.T:L.Ta;
  let t=pnDefs()+pnRoom();
  /* order ticket */
  const N=L.need;
  t+=`<g transform="translate(18 30) rotate(-3)"><rect width="128" height="96" rx="6" fill="#fffbe9" stroke="#e0c97a" stroke-width="2"/><rect x="50" y="-8" width="28" height="14" rx="3" fill="#c9a42e"/>
    <text x="10" y="22" font-size="13" font-weight="900" fill="#7a5a10">ORDER</text>
    <text x="10" y="42" font-size="11.5" font-weight="800" fill="#3a2a08">${N.hot!=null?`≥ ${N.hot} °C for ${N.mins} min`:`≤ ${N.cold} °C for ${N.mins} min`}</text>
    <text x="10" y="60" font-size="11.5" font-weight="800" fill="#3a2a08">${N.max!=null?`never over ${N.max} °C`:`never under ${N.min} °C`}</text>
    <text x="10" y="78" font-size="11.5" font-weight="800" fill="#3a2a08">budget $${L.budget.toFixed(2)}</text></g>`;
  t+=`<text x="380" y="40" text-anchor="middle" font-size="12" font-weight="900" fill="#cfe0ff">AIR ${L.Ta} °C</text>`;
  /* pouch: outer wrapper + inner window (canvas sits over the window) */
  const fill=c.wrap==='cloth'?'url(#pnCloth)':c.wrap==='foam'?'url(#pnFoam)':'#fff';
  const glow=lv.T!=null?(T>L.Ta+3?`<rect x="${PN.BX0-34}" y="${PN.BY0+12}" width="${PN.BX1-PN.BX0+68}" height="${PN.BY1-PN.BY0-4}" rx="34" fill="#ff7a2a" opacity="${Math.min(.45,(T-L.Ta)/90).toFixed(2)}" filter="url(#art-soft)"/>`:T<L.Ta-3?`<rect x="${PN.BX0-34}" y="${PN.BY0+12}" width="${PN.BX1-PN.BX0+68}" height="${PN.BY1-PN.BY0-4}" rx="34" fill="#7fd4ff" opacity="${Math.min(.5,(L.Ta-T)/40).toFixed(2)}" filter="url(#art-soft)"/>`:''):'';
  t+=glow+`<rect x="${PN.BX0-26}" y="${PN.BY0+20}" width="${PN.BX1-PN.BX0+52}" height="${PN.BY1-PN.BY0-20}" rx="28" fill="${w.c}" stroke="#2a3a5e" stroke-width="3"/>
    <rect x="${PN.BX0-26}" y="${PN.BY0+20}" width="${PN.BX1-PN.BX0+52}" height="${PN.BY1-PN.BY0-20}" rx="28" fill="${fill}" opacity="${c.wrap==='plastic'?.25:1}"/>
    ${c.wrap==='plastic'?`<path d="M${PN.BX0-10} ${PN.BY0+40}q20 -10 40 0" stroke="#fff" stroke-width="4" opacity=".7" fill="none"/>`:''}
    <rect x="${PN.BX0-4}" y="${PN.BY0+40}" width="${PN.BX1-PN.BX0+8}" height="${PN.BY1-PN.BY0-60}" rx="16" fill="#0f1830" stroke="#8fb4e0" stroke-width="2"/>
    <text x="230" y="${PN.BY1-6}" text-anchor="middle" font-size="12" font-weight="900" fill="#12283b">${w.n.toUpperCase()} · ${c.amt} g ${ch.n.toUpperCase()}</text>
    ${lv.T!=null&&T<L.Ta-6?Array.from({length:8},(_,i)=>`<path d="M${PN.BX0-20+i*28} ${PN.BY0+26}l5 7 5-7" stroke="#fff" stroke-width="2" fill="none" opacity=".85"/>`).join(''):''}`;
  /* probe thermometer */
  t+=`<path d="M${PN.BX1+30} ${PN.BY0+110}L${PN.BX1-10} ${PN.BY0+130}" stroke="#c9d2e3" stroke-width="4" stroke-linecap="round"/>`+pnThermo(T,PN.BX1+60,PN.BY0+30,-10,70);
  t+=`<text x="230" y="${PN.BY0+8}" text-anchor="middle" font-size="12" font-weight="900" fill="#cfe0ff">${S.busy||S.ran?'Minute '+(lv.m||0):'Test stand'}</text>`;
  return t;
}

/* ---------------- particles (canvas layer) ---------------- */
function pnBox(G){
  const L=G.L;
  if(L.kind==='pack')return {x0:PN.BX0,y0:PN.BY0+42,x1:PN.BX1,y1:PN.BY1-22};
  if(L.kind==='gas'&&L.sub==='tire')return {x0:286,y0:92,x1:414,y1:292};
  return {x0:PN.BX0,y0:PN.BY0-10,x1:PN.BX1,y1:PN.BY1};
}
function pnSeed(G){
  const L=G.L,P=[],rnd=Math.random;
  if(L.kind==='heat'){for(let i=0;i<42;i++){const col=i%7,row=Math.floor(i/7);P.push({i,lx:.2+col*.1,ly:.95-row*.085,x:.2+col*.1,y:.95-row*.085,vx:(rnd()-.5),vy:(rnd()-.5),ph:'s',w:rnd()*6.3});}}
  else if(L.kind==='gas'){const n=L.sub==='tire'?26:30;for(let i=0;i<n;i++)P.push({i,x:.08+rnd()*.84,y:.08+rnd()*.84,vx:rnd()-.5,vy:rnd()-.5,ph:'g',w:rnd()*6.3});}
  else{for(let i=0;i<34;i++)P.push({i,x:.06+rnd()*.88,y:.06+rnd()*.88,vx:rnd()-.5,vy:rnd()-.5,ph:'l',w:rnd()*6.3,react:i<14,done:false,flash:0});}
  return P;
}
/* the state each particle should be in right now */
function pnTarget(G){
  const L=G.L,S=G.st,lv=S.live;
  if(L.kind==='heat'){const fr=lv&&lv.fr||pnState(pnH(L.T0,L.ph0)),T=lv&&lv.T!=null?lv.T:L.T0;return {T,fr,top:0};}
  if(L.kind==='gas'){if(L.sub==='tire'){const T=lv&&lv.T!=null?lv.T:L.T0;return {T,top:0,extra:S.c.pump};}
    const h=lv&&lv.h!=null?lv.h:L.h0,T=lv&&lv.T!=null?lv.T:L.T0;return {T,top:1-h/10};}
  const T=lv&&lv.T!=null?lv.T:L.Ta;return {T,top:0,prog:lv&&lv.prog||0};
}
function pnStep(G,dt){
  const S=G.st,P=S.parts,tg=pnTarget(G),L=G.L,sp=Math.sqrt(pnK(tg.T)/293),rnd=Math.random;
  if(L.kind==='heat'){
    const N=P.length,ns=Math.round(tg.fr.s*N),ng=Math.round(tg.fr.g*N);
    /* top lattice spots melt first; liquid boils from the surface */
    P.forEach((p,k)=>{const want=k<ns?'s':k>=N-ng?'g':'l';if(p.ph!==want){if(want==='g'){p.vx=(rnd()-.5)*2;p.vy=-1-rnd();}p.ph=want;}});
    const nl=N-ns-ng,liqTop=1-Math.max(.12,Math.ceil((ns+nl)/7)*.085+.04);
    P.forEach(p=>{
      if(p.ph==='s'){p.w+=dt*(9+6*sp);const a=.004+.016*Math.max(0,sp-.7);p.x+=(p.lx+Math.sin(p.w)*a-p.x)*Math.min(1,dt*10);p.y+=(p.ly+Math.cos(p.w*1.3)*a-p.y)*Math.min(1,dt*10);return;}
      const v=p.ph==='g'?.9*sp:.16*sp;
      p.vx+=(rnd()-.5)*dt*(p.ph==='l'?6:1);p.vy+=(rnd()-.5)*dt*(p.ph==='l'?6:1)+(p.ph==='l'?dt*.6:0);
      const m=Math.hypot(p.vx,p.vy)||1;p.vx=p.vx/m;p.vy=p.vy/m;
      p.x+=p.vx*v*dt;p.y+=p.vy*v*dt;
      const top=p.ph==='l'?liqTop:.04;
      if(p.x<.04){p.x=.04;p.vx=Math.abs(p.vx);}if(p.x>.96){p.x=.96;p.vx=-Math.abs(p.vx);}
      if(p.y<top){p.y=top;p.vy=Math.abs(p.vy);}if(p.y>.96){p.y=.96;p.vy=-Math.abs(p.vy);}
    });
    /* liquid particles stay out of the ice block */
    if(ns){const iceTop=.95-Math.ceil(ns/7)*.085;P.forEach(p=>{if(p.ph==='l'&&p.y>iceTop&&p.x>.16&&p.x<.84){p.y=Math.min(p.y,iceTop);p.vy=-Math.abs(p.vy);}});}
    return;
  }
  if(L.kind==='gas'){
    const top=tg.top,want=L.sub==='tire'?26+Math.round((tg.extra||0)*1.5):P.length;
    while(P.length<want)P.push({i:P.length,x:.95,y:.5+rnd()*.2,vx:-1,vy:rnd()-.5,ph:'g',w:0,fresh:1});
    let hits=0;const v=.75*sp;
    P.forEach(p=>{p.x+=p.vx*v*dt;p.y+=p.vy*v*dt;if(p.fresh)p.fresh=Math.max(0,p.fresh-dt);
      if(p.x<.03){p.x=.03;p.vx=Math.abs(p.vx);}if(p.x>.97){p.x=.97;p.vx=-Math.abs(p.vx);}
      if(p.y<top+.03){p.y=top+.03;if(p.vy<0)hits++;p.vy=Math.abs(p.vy);p.hit=1;}if(p.y>.97){p.y=.97;p.vy=-Math.abs(p.vy);}
      if(p.hit)p.hit=Math.max(0,p.hit-dt*4);});
    S.hits=(S.hits||0)*.96+hits/Math.max(dt,.001)*.04;return;
  }
  /* pouch */
  const ch=PN_CHEM[S.c.chem],nr=P.filter(p=>p.react).length,ndone=Math.round((tg.prog||0)*nr);
  let k=0;P.forEach(p=>{if(!p.react)return;const d=k<ndone;if(d&&!p.done){p.done=true;p.flash=1;}if(!d)p.done=false;k++;});
  const v=.25*sp;
  P.forEach(p=>{if(p.flash)p.flash=Math.max(0,p.flash-dt*1.5);p.vx+=(rnd()-.5)*dt*4;p.vy+=(rnd()-.5)*dt*4;const m=Math.hypot(p.vx,p.vy)||1;p.vx/=m;p.vy/=m;
    p.x+=p.vx*v*dt;p.y+=p.vy*v*dt;if(p.x<.04||p.x>.96)p.vx*=-1;if(p.y<.06||p.y>.94)p.vy*=-1;p.x=Math.max(.04,Math.min(.96,p.x));p.y=Math.max(.06,Math.min(.94,p.y));});
  S.kind=ch.kind;
}
function pnDraw(G){
  const S=G.st,E=S.el;if(!E||!E.cv)return;const cv=E.cv,r=cv.getBoundingClientRect();if(!r.width)return;
  const dpr=Math.min(2,window.devicePixelRatio||1),W=Math.round(r.width*dpr),H=Math.round(r.height*dpr);
  if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H;}
  const x=cv.getContext('2d');x.clearRect(0,0,W,H);
  const L=G.L,tg=pnTarget(G),rad=Math.max(3,W*(L.kind==='gas'?.032:L.kind==='pack'?.036:.04)),col=pnTcol(tg.T);
  const top=tg.top*H;
  if(L.kind==='heat'){
    const fr=tg.fr;if(fr.l>.01){const N=S.parts.length,ns=Math.round(fr.s*N),ng=Math.round(fr.g*N),liqTop=1-Math.max(.12,Math.ceil((N-ng)/7)*.085+.04);
      const g=x.createLinearGradient(0,liqTop*H,0,H);g.addColorStop(0,'rgba(80,170,255,.18)');g.addColorStop(1,'rgba(80,170,255,.34)');x.fillStyle=g;x.fillRect(0,liqTop*H-rad,W,H-liqTop*H+rad);}
  }
  S.parts.forEach(p=>{
    const px=p.x*W,py=p.y*H;let c=col;
    if(L.kind==='pack'){c=p.react?(p.done?(S.kind==='endo'?'#9fe6ff':'#ffb35a'):PN_CHEM[S.c.chem].c):'#4fa8ff';}
    if(p.ph==='g'&&L.kind!=='gas'){c=pnTcol(Math.max(tg.T,100));}
    /* trail shows speed */
    if(p.ph!=='s'&&!Art.reduced()){const sp=Math.sqrt(pnK(tg.T)/293),len=(p.ph==='g'?.07:.025)*sp*W;x.strokeStyle=c;x.globalAlpha=.22;x.lineWidth=rad*1.1;x.lineCap='round';x.beginPath();x.moveTo(px,py);x.lineTo(px-p.vx*len,py-p.vy*len);x.stroke();x.globalAlpha=1;}
    x.save();x.shadowColor=c;x.shadowBlur=rad*1.4;x.fillStyle=c;x.beginPath();x.arc(px,py,rad,0,6.283);x.fill();x.restore();
    const g=x.createRadialGradient(px-rad*.38,py-rad*.42,rad*.08,px,py,rad);g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(.32,'rgba(255,255,255,.25)');g.addColorStop(.7,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(0,0,30,.28)');
    x.fillStyle=g;x.beginPath();x.arc(px,py,rad,0,6.283);x.fill();
    if(p.hit){x.strokeStyle='rgba(255,210,74,'+p.hit+')';x.lineWidth=2*dpr;x.beginPath();x.arc(px,py,rad*1.6,0,6.283);x.stroke();}
    if(p.flash){x.fillStyle=S.kind==='endo'?`rgba(170,230,255,${p.flash*.6})`:`rgba(255,170,60,${p.flash*.6})`;x.beginPath();x.arc(px,py,rad*(1+2.4*(1-p.flash)),0,6.283);x.fill();}
    if(p.fresh){x.strokeStyle='rgba(120,255,170,'+p.fresh+')';x.lineWidth=2*dpr;x.beginPath();x.arc(px,py,rad*1.5,0,6.283);x.stroke();}
  });
  /* the ice lattice: draw bonds so the pattern reads as a solid */
  if(L.kind==='heat'){const sol=S.parts.filter(p=>p.ph==='s');x.strokeStyle='rgba(200,235,255,.35)';x.lineWidth=1.4*dpr;
    sol.forEach(a=>sol.forEach(b=>{if(b.i>a.i&&Math.abs(a.lx-b.lx)+Math.abs(a.ly-b.ly)<.11){x.beginPath();x.moveTo(a.x*W,a.y*H);x.lineTo(b.x*W,b.y*H);x.stroke();}}));}
  if(L.kind==='gas'&&L.sub!=='tire'){x.fillStyle='rgba(255,210,74,.9)';x.font=`900 ${Math.round(11*dpr)}px Fredoka,system-ui`;x.textAlign='center';x.fillText(`${Math.round((S.hits||0)*10)} hits per second`,W/2,Math.max(top+16*dpr,14*dpr));}
  if(L.kind==='gas'&&L.sub==='tire'){x.fillStyle='rgba(255,210,74,.9)';x.font=`900 ${Math.round(11*dpr)}px Fredoka,system-ui`;x.textAlign='center';x.fillText(`${S.parts.length} particles`,W/2,14*dpr);x.fillText(`${Math.round((S.hits||0)*10)} wall hits / s`,W/2,28*dpr);}
}
function pnLoop(G){
  const S=G.st;if(S.raf)return;let last=0;
  const step=now=>{S.raf=0;if(!G||G.st!==S||!S.el||!S.el.cv.isConnected||document.hidden&&!S.busy)return;
    const dt=last?Math.min(.05,(now-last)/1000):.016;last=now;
    if(!Art.reduced()||S.busy)pnStep(G,dt);pnDraw(G);S.raf=requestAnimationFrame(step);};
  S.raf=requestAnimationFrame(step);
}

/* ---------------- graph (temperature, with target band and prediction) ---------------- */
function pnChart(G){
  const L=G.L,S=G.st;let ser,lo,hi,band=null,xl,yl,ttl;
  if(L.kind==='heat'){ser=S.res?S.res.ser.slice(0,(S.live&&S.live.m!=null?S.live.m:S.res.ser.length-1)+1):null;lo=L.mode==='cool'?-30:-30;hi=L.mode==='cool'?30:130;
    if(L.goal.Tmin!=null||L.goal.Tmax!=null)band=[L.goal.Tmin!=null?L.goal.Tmin:lo,Math.min(hi,L.goal.Tmax!=null?L.goal.Tmax:hi)];xl='Minutes';yl='°C';ttl='Temperature';}
  else if(L.kind==='pack'){ser=S.res?S.res.ser.slice(0,(S.live&&S.live.m!=null?S.live.m:S.res.ser.length-1)+1):null;lo=-10;hi=70;const N=L.need;band=N.hot!=null?[N.hot,N.max]:[N.min,N.cold];xl='Minutes';yl='°C';ttl='Pack temperature';}
  else return pnGasPanel(G);
  const W=420,H=170,l=34,b=22,t=8,r=8,pw=W-l-r,ph=H-t-b,n=L.kind==='heat'?Math.max(10,(S.res?S.res.ser.length-1:S.c.min)):(L.mins||30);
  const X=i=>l+i*pw/n,Y=v=>t+ph-(Math.max(lo,Math.min(hi,v))-lo)/(hi-lo)*ph;
  let s=`<rect x="${l}" y="${t}" width="${pw}" height="${ph}" fill="#f6f8fd" stroke="#d5deee"/>`;
  if(band)s+=`<rect x="${l}" y="${Y(band[1])}" width="${pw}" height="${Y(band[0])-Y(band[1])}" fill="#2fbf71" opacity=".16"/><path d="M${l} ${Y(band[1])}h${pw}M${l} ${Y(band[0])}h${pw}" stroke="#2fbf71" stroke-width="1.4" stroke-dasharray="5 4"/>`;
  const step=hi-lo>100?20:10;for(let v=Math.ceil(lo/step)*step;v<=hi;v+=step)s+=`<path d="M${l} ${Y(v)}h${pw}" stroke="#e3e9f5"/><text x="${l-4}" y="${Y(v)+4}" text-anchor="end" font-size="9.5" fill="#6b7a99" font-weight="700">${v}</text>`;
  if(L.kind==='heat'&&lo<0&&hi>100){s+=`<path d="M${l} ${Y(0)}h${pw}M${l} ${Y(100)}h${pw}" stroke="#9aaccc" stroke-dasharray="2 3"/><text x="${l+pw-2}" y="${Y(0)-3}" text-anchor="end" font-size="9" fill="#3a8ad0" font-weight="800">melts / freezes</text><text x="${l+pw-2}" y="${Y(100)-3}" text-anchor="end" font-size="9" fill="#e0602a" font-weight="800">boils</text>`;}
  else if(L.kind==='heat')s+=`<path d="M${l} ${Y(0)}h${pw}" stroke="#9aaccc" stroke-dasharray="2 3"/><text x="${l+pw-2}" y="${Y(0)-3}" text-anchor="end" font-size="9" fill="#3a8ad0" font-weight="800">freezes</text>`;
  s+=`<text x="${l+pw/2}" y="${H-5}" text-anchor="middle" font-size="10.5" fill="#6b7a99" font-weight="800">${xl}</text>`;
  if(ser&&ser.length>1)s+=`<polyline points="${ser.map((v,i)=>`${X(i).toFixed(1)},${Y(v).toFixed(1)}`).join(' ')}" fill="none" stroke="${L.kind==='pack'&&L.need.cold!=null?'#2f9be0':'#e0602a'}" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"/>`;
  else s+=`<text x="${l+pw/2}" y="${t+ph/2+4}" text-anchor="middle" font-size="12" font-weight="800" fill="#8a97b4">The graph draws here when you run it.</text>`;
  return h('div',{class:'pnchart'},h('div',{class:'pncht'},h('b',null,ttl),h('small',null,band?'green band = goal':'')),ngSvg(W,H,s,'ngchart pngraph',ttl+' graph'));
}
function pnGasPanel(G){
  const L=G.L,S=G.st,lv=S.live||{};
  if(L.sub==='tire'){const cold=PN_N(L.p0*pnK(L.T1)/pnK(L.T0));
    return h('div',{class:'pnchart'},h('div',{class:'pncht'},h('b',null,'Tire log')),h('table',{class:'pntab'},
      h('tr',null,h('th',null,''),h('th',null,'Temp'),h('th',null,'Particles'),h('th',null,'Pressure')),
      h('tr',null,h('td',null,'Evening'),h('td',null,L.T0+' °C'),h('td',null,'26'),h('td',null,L.p0+' psi')),
      h('tr',null,h('td',null,'Morning'),h('td',null,L.T1+' °C'),h('td',null,'26'),h('td',null,S.ran?cold+' psi':'?')),
      h('tr',null,h('td',null,'After pumping'),h('td',null,L.T1+' °C'),h('td',null,String(26+Math.round(S.c.pump*1.5))),h('td',null,S.ran&&S.res?PN_N(S.res.P)+' psi':'?'))));}
  const rows=[h('tr',null,h('th',null,'Temp'),h('th',null,'Height'))];
  if(L.notebook){rows.push(h('tr',null,h('td',null,'20 °C'),h('td',null,'7.0 marks')),h('tr',null,h('td',null,'60 °C'),h('td',null,'8.0 marks')));}
  else rows.push(h('tr',null,h('td',null,L.T0+' °C'),h('td',null,L.h0+' marks')));
  if(S.ran&&S.res)rows.push(h('tr',{class:'new'},h('td',null,PN_N(S.res.T)+' °C'),h('td',null,PN_N(S.res.h)+' marks')));
  return h('div',{class:'pnchart'},h('div',{class:'pncht'},h('b',null,L.notebook?'Lab notebook':'Data'),h('small',null,'same particles, same weight')),h('table',{class:'pntab'},...rows));
}

/* ---------------- predictions (side panel) ---------------- */
function pnGoalTxt(L){
  let goal;if(L.kind==='heat'){const g=L.goal;goal=`End as ${g.ph==='l'?'all liquid water':'all solid ice'}${g.Tmin!=null?` between ${g.Tmin} °C and ${g.Tmax} °C`:g.Tmax!=null&&g.Tmax<99?` at ${g.Tmax} °C or less`:''}.`;}
  else if(L.kind==='gas')goal=L.sub==='balloon'?'Predict where the piston stops.':L.sub==='lift'?'Lift the load to the gold shelf and predict the height.':`Get the cold tire back to ${L.p0} psi (${L.target[0]} to ${L.target[1]}).`;
  else goal='Fill the order on the ticket.';
  return L.kind==='pack'?null:goal;
}
const pnGoal=G=>{const t=pnGoalTxt(G.L);return t?h('div',{class:'wjmis pngoal'},h('span',{class:'wjmk g'},'GOAL'),h('span',null,t)):null;};
const pnData=L=>L.data?h('div',{class:'pndata'},h('b',null,'Data card (100 g of water)'),h('ul',null,h('li',null,'Warm or cool ice 10 °C: 2.1 kJ'),h('li',null,'Melt (or freeze) all of it: 33.4 kJ'),h('li',null,'Warm or cool water 10 °C: 4.2 kJ'),h('li',null,'Boil all of it away: 226 kJ'))):null;
function pnSide(G){
  const S=G.st,L=G.L,c=S.c,lock=S.busy||G.done,out=[];
  /* controls */
  if(L.kind==='heat'){
    const fixed=L.fix&&L.fix.pow!=null;
    out.push(h('div',{class:'pnctls'},
      h('div',{class:'pnctl'},h('span',{class:'sfcl'},I(L.mode==='cool'?'snow':'flame'),L.mode==='cool'?'Freezer power':'Hot plate power'),
        fixed?h('b',{class:'sfval'},(L.pows.find(x=>x[0]===c.pow)||[0,''])[1]+` (${c.pow} kJ/min)`):ngChoices(L.pows.map(([p,n])=>[p,n,p+' kJ/min']),c.pow,v=>{c.pow=v;pnDirty(S);ngRender();},{locked:lock,label:'Power',cls:'pnpow'})),
      h('div',{class:'pnctl'},h('span',{class:'sfcl'},I('clock'),'Minutes ',h('b',null,c.min)),
        h('input',{type:'range',min:1,max:30,step:1,value:c.min,disabled:lock,'aria-label':'Minutes',oninput:e=>{c.min=+e.target.value;pnDirty(S);ngRender();}}),
        h('div',{class:'pnE'},`Energy ${L.mode==='cool'?'removed':'added'}: `,h('b',null,`${c.pow*c.min} kJ`)))));
  }else if(L.kind==='gas'){
    if(L.sub==='lift')out.push(h('div',{class:'pnctl'},h('span',{class:'sfcl'},I('flame'),'Heater temperature'),ngChoices(L.heats.map(t=>[t,t+' °C']),c.heat,v=>{c.heat=v;pnDirty(S);ngRender();},{locked:lock,label:'Heater temperature',cls:'pnheat'})));
    if(L.sub==='tire')out.push(h('div',{class:'pnctl'},h('span',{class:'sfcl'},I('gas'),'Pump strokes ',h('b',null,c.pump)),h('span',{class:'sfstep'},
      ngBtn('−',()=>{if(c.pump>0){c.pump--;pnDirty(S);ngRender();}},'ghost sm',{disabled:lock||c.pump<=0,'aria-label':'One less pump stroke'}),h('b',{class:'sfval'},c.pump),
      ngBtn('+',()=>{if(c.pump<L.pumps){c.pump++;pnDirty(S);ngRender();}},'ghost sm',{disabled:lock||c.pump>=L.pumps,'aria-label':'One more pump stroke'})),h('small',{class:'pnE'},'Each stroke pushes in more air particles.')));
  }else{
    const cost=c.amt*PN_CHEM[c.chem].cost+PN_WRAP[c.wrap].cost;
    out.push(h('div',{class:'pnchems',role:'group','aria-label':'Reaction'},...ngMix(L.chems).map(k=>{const ch=PN_CHEM[k];return h('button',{type:'button',class:'pnchem'+(c.chem===k?' on':''),disabled:lock,'aria-pressed':c.chem===k?'true':'false',onclick:()=>{c.chem=k;pnDirty(S);ngRender();}},
      h('span',{class:'pndot',style:`background:${ch.c}`}),h('b',null,ch.n),h('small',null,ch.sub+` · $${(ch.cost*10).toFixed(2)}/10 g`));})));
    out.push(h('div',{class:'pnctl pnamt'},h('span',{class:'sfcl'},I('scale'),'Amount'),h('span',{class:'sfstep'},
        ngBtn('−',()=>{if(c.amt>10){c.amt-=10;pnDirty(S);ngRender();}},'ghost sm',{disabled:lock||c.amt<=10,'aria-label':'Less chemical'}),h('b',{class:'sfval'},c.amt+' g'),
        ngBtn('+',()=>{if(c.amt<60){c.amt+=10;pnDirty(S);ngRender();}},'ghost sm',{disabled:lock||c.amt>=60,'aria-label':'More chemical'})),
      h('span',{class:'pncost'},'Cost ',h('b',{class:'sfval'+(cost>L.budget+1e-9?' over':'')},'$'+cost.toFixed(2)),` / $${L.budget.toFixed(2)}`)));
    out.push(h('div',{class:'pnwraps',role:'group','aria-label':'Wrapper'},...Object.keys(PN_WRAP).map(k=>{const w=PN_WRAP[k];return h('button',{type:'button',class:'pnwr'+(c.wrap===k?' on':''),disabled:lock,'aria-pressed':c.wrap===k?'true':'false',onclick:()=>{c.wrap=k;pnDirty(S);ngRender();}},
      h('span',{class:'pnsw',style:`background:${w.c}`}),h('b',null,w.n),h('small',null,'$'+w.cost.toFixed(2)));})));
  }
  /* predictions */
  out.push(h('div',{class:'osl'},h('span',{class:'stepchip'},'P'),'Predict',h('small',null,'before you run it')));
  const mk=S.mark2||{},pick=(k,v)=>{S.pred[k]=v;S.mark2=null;S.msg=null;ngRender();};
  const row=(k,label,opts)=>h('div',{class:'pnrow'},h('span',null,label),ngChoices(opts,S.pred[k],v=>pick(k,v),{locked:lock,label,mark:mk[k]?{[S.pred[k]]:mk[k]}:null,cls:'pnch'}));
  L.ask.forEach(a=>{
    if(a==='speed')out.push(row('speed','Particle speed',[['faster','Faster'],['slower','Slower'],['same','Same']]));
    if(a==='speedc')out.push(row('speed','Particle speed',[['slower','Slower'],['stop','They stop'],['faster','Faster']]));
    if(a==='size')out.push(row('size','Size of each particle',[['bigger','Bigger'],['same','Same size'],['smaller','Smaller']]));
    if(a==='cold')out.push(row('cold','Cold-morning pressure',[[35,'35 psi'],[31,'31 psi'],[20,'20 psi'],[0,'0 psi']]));
    if(a==='mark')out.push(h('div',{class:'pnrow'},h('span',null,'Piston height'),h('span',{class:'sfstep'},
      ngBtn('−',()=>{S.mark=Math.max(0,(S.mark==null?5:S.mark)-.5);S.mark2=null;S.msg=null;ngRender();},'ghost sm',{disabled:lock,'aria-label':'Lower the prediction'}),
      h('b',{class:'sfval'+(mk.mark?' '+mk.mark:'')},S.mark==null?'?':S.mark+' marks'),
      ngBtn('+',()=>{S.mark=Math.min(10,(S.mark==null?5:S.mark)+.5);S.mark2=null;S.msg=null;ngRender();},'ghost sm',{disabled:lock,'aria-label':'Raise the prediction'})),h('small',{class:'pnE'},'or drag the orange marker')));
    if(a==='shape')out.push(h('div',{class:'sfshapes pnshapes',role:'group','aria-label':'Predict the temperature graph'},...ngMix(L.shapes).map(k=>{const [n,v]=PN_SHAPES[k],on=S.pred.shape===k,m=mk.shape;
      return h('button',{type:'button',class:'sfsh'+(on?' on':'')+(m&&on?' '+m:''),disabled:lock,'aria-pressed':on?'true':'false',onclick:()=>pick('shape',k)},
        svgEl(`<svg viewBox="0 0 60 30" width="60" height="30" aria-hidden="true"><path d="M2 28H58M2 2V28" stroke="#b6c3da" stroke-width="1.5"/><polyline points="${v.map((y,i)=>`${4+i*10.4},${27-y*24}`).join(' ')}" fill="none" stroke="#e0602a" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/></svg>`),h('small',null,n));})));
    if(a==='why'){const q=L.q;out.push(h('div',{class:'sfq'},h('b',null,q.t),ngChoices(S.qo.map(([v,t])=>[v,t]),S.pred.why,v=>pick('why',v),{cls:'col',locked:lock,label:q.t,mark:mk.why?{[S.pred.why]:mk.why}:null})));}
  });
  out.push(ngBtn([I('play'),S.busy?' Running…':L.kind==='pack'?' Test the pack':L.kind==='gas'?(L.sub==='tire'?' Run the night':' Run it'):' Run'],pnRun,'good',{disabled:lock||!pnReady(G),style:'width:100%;font-size:17px'}));
  return out;
}
function pnReady(G){const S=G.st,L=G.L;return L.ask.every(a=>a==='mark'?S.mark!=null:a==='speedc'?S.pred.speed!=null:S.pred[a]!=null);}
function pnDirty(S){S.res=null;S.live=null;S.ran=false;S.mark2=null;S.msg=null;}

/* ---------------- run + judge ---------------- */
function pnJudge(G,r){
  const S=G.st,L=G.L,parts=[],lines=[];
  const add=(ok,txt)=>{parts.push(ok);lines.push(h('div',null,ok?'✓ ':'✗ ',...(Array.isArray(txt)?txt:ngRich(txt))));};
  const mark={};
  if(L.kind==='heat'){
    const up=r.end.T>L.T0,ok=pnHeatOk(L,r.end);
    L.ask.forEach(a=>{
      if(a==='speed'||a==='speedc'){const want=up?'faster':'slower',o=S.pred.speed===want;mark.speed=o?'ok':'no';
        add(o,o?`Particle speed: ${want}. ${up?'Adding energy speeds particles up.':'Removing energy slows them down.'}`:S.pred.speed==='stop'?'Particle speed: they did **not** stop. Even in cold ice, particles vibrate in place. They only slow down.':`Particle speed: they got **${want}**, not “${S.pred.speed}”. ${up?'More thermal energy means faster particles.':'Less thermal energy means slower particles.'}`);}
      if(a==='size'){const o=S.pred.size==='same';mark.size=o?'ok':'no';add(o,o?'Particle size: the same. Particles never grow or shrink.':'Particle size: they stayed **the same size**. Heating and cooling change how fast particles move and how far apart they are, never their size.');}
      if(a==='shape'){const o=S.pred.shape===r.shape;mark.shape=o?'ok':'no';add(o,o?`Graph: “${PN_SHAPES[r.shape][0]}”. ${PN_SHAPE_WHY[r.shape]}`:`Graph: you picked “${PN_SHAPES[S.pred.shape][0]}”, but it was “${PN_SHAPES[r.shape][0]}”. ${PN_SHAPE_WHY[r.shape]}`);}
      if(a==='why'){const o=S.pred.why===L.q.a;mark.why=o?'ok':'no';add(o,o?'Why: right. The energy pulls particles free from the ice pattern.':'Why: '+L.q.mis[S.pred.why]);}
    });
    const fr=r.end,desc=fr.s===1?'all ice':fr.l===1?'all liquid':fr.g===1?'all steam':fr.s>0?`${Math.round(fr.l*100)}% melted (still ${Math.round(fr.s*100)}% ice)`:`${Math.round(fr.g*100)}% boiled into steam`;
    add(ok,ok?`Goal met: ${desc} at ${PN_N(fr.T)} °C.`:`Goal missed: it ended ${desc} at ${PN_N(fr.T)} °C.`);
  }else if(L.kind==='gas'){
    if(L.sub!=='tire'){const o=Math.abs(S.mark-r.h)<=.5;mark.mark=o?'ok':'no';
      add(o,o?`Height: you predicted ${S.mark} marks and it stopped at ${PN_N(r.h)}. `:`Height: you predicted ${S.mark} marks, but it stopped at **${PN_N(r.h)}**. ${L.sub==='balloon'?'It only shrank a little: the particles slowed down but none disappeared.':'Faster particles pushed the piston up until their hits balanced the weight.'}`);
      if(L.sub==='lift'){const ok=r.h>=L.shelf[0]&&r.h<=L.shelf[1];add(ok,ok?'Goal met: the load reached the shelf.':r.h<L.shelf[0]?'Goal missed: the load stopped below the shelf. More heat needed.':'Goal missed: the load overshot the shelf. Less heat needed.');}}
    else{const o=S.pred.cold===31;mark.cold=o?'ok':'no';add(o,o?`Cold pressure: about 31 psi (${PN_N(r.cold)}). Slower particles hit less hard and less often.`:`Cold pressure: it fell to **${PN_N(r.cold)} psi**. ${S.pred.cold===35?'It did drop: the particles slowed down.':'Only a little: the particles slowed but they are all still there.'}`);
      const ok=r.P>=L.target[0]&&r.P<=L.target[1];add(ok,ok?`Goal met: ${PN_N(r.P)} psi in the cold.`:r.P<L.target[0]?`Goal missed: only ${PN_N(r.P)} psi. Add more particles.`:`Goal missed: ${PN_N(r.P)} psi is too high. Fewer pump strokes.`);}
    if(L.ask.includes('why')){const o=S.pred.why===L.q.a;mark.why=o?'ok':'no';add(o,o?'Why: right. Temperature changes how fast particles move, and faster particles hit harder and more often.':'Why: '+L.q.mis[S.pred.why]);}
  }else{
    const goals=pnPackGoals(L,S.c,r);
    if(L.ask.includes('shape')){const o=S.pred.shape===r.shape;mark.shape=o?'ok':'no';add(o,o?`Curve: “${PN_SHAPES[r.shape][0]}”. ${PN_SHAPE_WHY[r.shape]}`:`Curve: you picked “${PN_SHAPES[S.pred.shape][0]}”, but it was “${PN_SHAPES[r.shape][0]}”. ${PN_SHAPE_WHY[r.shape]}`);}
    if(L.ask.includes('why')){const o=S.pred.why===L.q.a;mark.why=o?'ok':'no';add(o,o?'Why: right.':'Why: '+L.q.mis[S.pred.why]);}
    const ch=PN_CHEM[S.c.chem];if(L.need.hot!=null&&ch.kind==='endo')lines.push(h('div',{class:'pnnote'},'⚠ ',...ngRich('**Ammonium nitrate takes in energy**, so it makes the pack colder, not warmer.')));
    if(L.need.cold!=null&&ch.kind==='exo')lines.push(h('div',{class:'pnnote'},'⚠ ',...ngRich(`**${ch.n} releases energy**, so it warms the pack. A cold pack needs a reaction that takes energy in.`)));
    goals.forEach(([ok,m])=>add(ok,m));
  }
  return {parts,lines,mark,all:parts.every(Boolean)};
}
async function pnRun(){
  const S=G.st,L=G.L;if(S.busy||G.done||!pnReady(G))return;
  const r=L.kind==='heat'?pnHeatRun(L,S.c):L.kind==='gas'?pnGasRun(L,S.c):pnPackRun(L,S.c);
  const J=pnJudge(G,r);
  if(ngT())return ngTDone(J.parts.filter(Boolean).length/J.parts.length);
  S.busy=true;S.msg=null;S.mark2=null;S.res=r;S.ran=true;ngRender();
  const key=G.key,lvl=G.i,alive=()=>G&&G.key===key&&G.i===lvl&&S===G.st,still=Art.reduced();
  if(L.kind==='heat'){const n=r.ser.length-1,per=Math.max(110,Math.min(260,3600/Math.max(1,n)));
    for(let m=0;m<=n;m++){if(!alive())return;S.live={m,T:r.ser[m],fr:r.fr[m]};pnStatic(G);if(!still)await new Promise(res=>setTimeout(res,per));}}
  else if(L.kind==='gas'){const T0=L.T0,T1=r.T,h0=L.h0,steps=30;
    if(L.sub==='tire'){S.c.pumpShown=0;for(let k=0;k<=steps;k++){if(!alive())return;const f=k/steps,T=T0+(T1-T0)*Math.min(1,f*1.6);
        S.live={T,P:L.p0*pnK(T)/pnK(T0)*(f>.62?1+.03*S.c.pump*Math.min(1,(f-.62)/.3):1)};pnStatic(G);if(!still)await new Promise(res=>setTimeout(res,110));}}
    else for(let k=0;k<=steps;k++){if(!alive())return;const f=k/steps,e=1-Math.pow(1-f,2.2),T=T0+(T1-T0)*e;S.live={T,h:h0*pnK(T)/pnK(T0)};pnStatic(G);if(!still)await new Promise(res=>setTimeout(res,100));}}
  else{const n=r.ser.length-1;for(let m=0;m<=n;m++){if(!alive())return;S.live={m,T:r.ser[m],prog:r.prog[m]};pnStatic(G);if(!still)await new Promise(res=>setTimeout(res,120));}}
  if(!alive())return;
  S.busy=false;S.mark2=J.mark;
  if(J.all){
    G.tries++;const st=ngStars(G.miss,0,1);G.detail={mistakes:G.miss};
    S.msg=['ok',J.lines];fx.pop({icon:'particles',text:'Particles predicted!',kind:'great'});ngRender();
    ngWin(st,[`Predictions right and goal met. `,G.miss?`${G.miss} mistake${G.miss>1?'s':''} along the way.`:'No mistakes!']);return;}
  G.tries++;G.miss++;S.msg=['no',J.lines];fx.pop({icon:'particles',text:'Not quite. Read why.',kind:'oops'});ngRender();
  ngSay('Read the ✗ lines, watch the particles again, then change your settings or predictions and run it again.','alert','.pnmsg');
}

/* ---------------- building the board once, updating it in place ---------------- */
function pnBuild(G){
  const S=G.st,L=G.L,b=pnBox(G);
  const svg=ngSvg(PN.W,PN.H,'','ngsvg pnsvg','Particle chamber');
  const cv=h('canvas',{class:'pncv','aria-hidden':'true',style:`left:${(b.x0/PN.W*100).toFixed(3)}%;top:${(b.y0/PN.H*100).toFixed(3)}%;width:${((b.x1-b.x0)/PN.W*100).toFixed(3)}%;height:${((b.y1-b.y0)/PN.H*100).toFixed(3)}%`});
  const wrap=h('div',{class:'pnwrap'},svg,cv);
  S.el={wrap,svg,cv};
  if(L.kind==='gas'&&L.sub!=='tire')pnInput(G);
  pnStatic(G);pnLoop(G);
  return wrap;
}
function pnStatic(G){
  const S=G.st,E=S.el;if(!E)return;
  E.svg.innerHTML=G.L.kind==='pack'?pnPackBoard(G):pnBoard(G);
  const ch=$('ngMain')&&$('ngMain').querySelector('.pnchart');if(ch&&S.busy)ch.replaceWith(pnChart(G));
  if(S.busy&&!S.raf)pnLoop(G);
}
function pnInput(G){
  const S=G.st,svg=S.el.svg;
  const pt=e=>{const p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;const m=svg.getScreenCTM();return m?p.matrixTransform(m.inverse()):{x:0,y:0};};
  const mOf=p=>Math.round(Math.max(0,Math.min(10,(PN.BY1-p.y)/(PN.BY1-PN.BY0)*10))*2)/2;
  const can=()=>G&&G.st===S&&!S.busy&&!G.done;
  let drag=null;
  svg.addEventListener('pointerdown',e=>{if(!can())return;const p=pt(e),onM=e.target.closest&&e.target.closest('.pnmark'),onS=p.x>PN.BX1+8&&p.x<PN.BX1+120&&p.y>PN.BY0-12&&p.y<PN.BY1+12;if(!onM&&!onS)return;
    e.preventDefault();drag=e.pointerId;S.mark=mOf(p);S.mark2=null;S.msg=null;pnStatic(G);try{svg.setPointerCapture(e.pointerId);}catch(_){}});
  svg.addEventListener('pointermove',e=>{if(drag!==e.pointerId)return;const v=mOf(pt(e));if(v!==S.mark){S.mark=v;pnStatic(G);}});
  const up=e=>{if(drag!==e.pointerId)return;drag=null;ngRender();};
  svg.addEventListener('pointerup',up);svg.addEventListener('pointercancel',up);
  svg.addEventListener('keydown',e=>{const t=e.target;if(!t.closest||!t.closest('.pnmark')||!can())return;
    const u=e.key==='ArrowUp'||e.key==='ArrowRight',d=e.key==='ArrowDown'||e.key==='ArrowLeft';if(!u&&!d)return;e.preventDefault();
    S.mark=Math.max(0,Math.min(10,(S.mark==null?5:S.mark)+(u?.5:-.5)));S.mark2=null;S.msg=null;ngRender();const m=svg.querySelector('.pnmark');if(m)m.focus();});
}

ngDef({key:'ppen',name:'Particle Pen',ic:'particles',std:'MS-PS1-4 · PS1-6',subj:'chem',cap3:true,wide:true,winDelay:900,
  short:'Heat, cool and squeeze a chamber of particles. Predict what they do, then build hand warmers and cold packs.',
  menuDesc:'Control the energy in a chamber of particles. Melt ice, boil water, lift a piston and fill orders for hand warmers and cold packs. Predict first, then watch the particles prove you right or wrong.',
  intro:'You control the energy. **Predict** what the particles will do, then run it and watch: ice vibrates in place, water slides, steam flies. Later, design hand warmers and cold packs for real customers.',
  how:['**Set the controls** (power and minutes, heater, pump or the pack design). Gray ones are locked for that level.','**Predict**: the graph shape, the particles, or where the piston stops.','Press **Run** and watch the particles, the thermometer and the graph. A wrong prediction or missed goal is a mistake. No mistakes earns 3 stars.'],
  levels:PN_LEVELS,packs:PN_PACKS,
  cheer:['Particle pro!','Energy expert!','Order filled!'],
  thumb:()=>ngWrap('pn','#5b2ab8',`<rect width="320" height="180" fill="#1d2b4f"/><rect y="150" width="320" height="30" fill="#2a3446"/>
    <rect x="112" y="24" width="96" height="120" rx="10" fill="#cfe7ff" fill-opacity=".14" stroke="#9fc6e8" stroke-width="4"/>
    <ellipse cx="160" cy="152" rx="80" ry="14" fill="#ff6a2a" opacity=".55"/><rect x="96" y="146" width="128" height="10" rx="4" fill="#2a2f3a"/>
    ${[[130,120],[150,120],[170,120],[190,120],[140,104],[160,104],[180,104]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7" fill="#7fbfff"/>`).join('')}
    ${[[128,56,'#ff9a5a'],[176,44,'#ff9a5a'],[196,78,'#ff9a5a'],[146,82,'#ffc46a']].map(([x,y,c])=>`<path d="M${x-14} ${y+6}l12-6" stroke="${c}" stroke-width="5" stroke-linecap="round" opacity=".35"/><circle cx="${x}" cy="${y}" r="7" fill="${c}"/>`).join('')}
    <text x="240" y="56" font-size="20" font-weight="900" fill="#ffd24a" font-family="Fredoka,system-ui">hot</text><text x="36" y="120" font-size="20" font-weight="900" fill="#7fd4ff" font-family="Fredoka,system-ui">cold</text>`),
  mini:L=>h('span',{class:'wjmini'},I(L.kind==='heat'?(L.mode==='cool'?'snow':'flame'):L.kind==='gas'?'gas':'temp')),
  start(G){
    const L=G.L,mix=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
    const c=L.kind==='heat'?{pow:(L.fix&&L.fix.pow)||L.pows[1][0],min:5}:L.kind==='gas'?{heat:L.heats?L.heats[0]:null,pump:0}:{chem:L.chems[0],amt:30,wrap:'plastic'};
    G.st={c,pred:{},qo:L.q?mix(L.q.o):[],mark:null,mark2:null,res:null,live:null,ran:false,busy:false,msg:null,el:null,parts:null,hits:0};
    G.st.parts=pnSeed(G);
    if(L.kind==='heat'&&L.ph0==='l'){const fr=pnState(pnH(L.T0,'l'));G.st.parts.forEach(p=>{p.ph='l';p.y=.5+Math.random()*.45;});void fr;}
  },
  hud(G){return {label:'Mistakes',val:G.miss,target:'3 ★ = predictions and goal right on the first run'};},
  render(G,main,side){
    const S=G.st;
    if(!S.el||!S.el.wrap.isConnected)ngRC(main,h('div',{class:'pnmain'},h('div',{class:'pnleft'},pnBuild(G)),h('div',{class:'pnright'},pnGoal(G),pnChart(G),pnData(G.L),S.msg?h('div',{class:'ppmsg pnmsg '+S.msg[0]},...S.msg[1]):null)));
    else{pnStatic(G);const R=main.querySelector('.pnright');if(R)ngRC(R,pnGoal(G),pnChart(G),pnData(G.L),S.msg?h('div',{class:'ppmsg pnmsg '+S.msg[0]},...S.msg[1]):null);}
    ngRC(side,...pnSide(G));
    if(!S.msg&&!S.busy&&!G.done){const L=G.L;
      if(L.kind==='gas'&&L.sub!=='tire'&&S.mark==null)ngSay('**Step 1:** Drag the **orange marker** on the scale to where you think the piston will stop.',null,'.pnscale');
      else if(!pnReady(G))ngSay(L.kind==='pack'?'**Step 1:** Design the pack. **Step 2:** Make every prediction on the right.':'**Step 1:** Set the controls. **Step 2:** Make every prediction on the right.',null,'#ngSide .osl');
      else ngSay('**Step 3:** Press **Run** and watch the particles.',null,'#ngSide .btn.good');}
  },
  hints(G){const L=G.L,s=L.sol;let big='';
    if(L.kind==='heat'&&s){const r=pnHeatRun(L,s);big=`One setting that works: **${(L.pows.find(x=>x[0]===s.pow)||[0,''])[1]} for ${s.min} minutes** (${s.pow*s.min} kJ). The graph: **${PN_SHAPES[r.shape][0].toLowerCase()}**. Particles never change size.`;}
    if(L.kind==='gas'){if(L.sub==='balloon')big='The piston ends at about **7 marks**. It only drops a little: the particles slow down, but none disappear.';
      else if(L.sub==='lift')big=`Set the heater to **${s.heat} °C**. The piston rises to about **${PN_N(pnGasRun(L,s).h)} marks**.`;
      else big=`The cold tire reads about **31 psi**. Then **${s.pump} pump strokes** bring it back to about 35 psi.`;}
    if(L.kind==='pack'&&s)big=`One design that works: **${s.amt} g of ${PN_CHEM[s.chem].n}** in a **${PN_WRAP[s.wrap].n.toLowerCase()}** ($${s.cost.toFixed(2)}). Its curve: **${PN_SHAPES[pnPackRun(L,s).shape][0].toLowerCase()}**.`;
    if(L.q)big+=` Why: **${L.q.o.find(o=>o[0]===L.q.a)[1]}**.`;
    return [L.clue,L.kind==='pack'?'Exothermic reactions release energy (warm). Endothermic reactions take in energy (cold). A better wrapper keeps the energy in longer.':'Temperature measures how fast particles move. Adding thermal energy speeds them up; removing it slows them down. During a change of state the temperature stays the same.',big];},
  onHint(G){}
});

SC_BANK.push(
SQ('pn1','ppen','What happens to the particles in water when you heat it?',[
 [['fast*','speed*','quick*','more energy'],'You said they move faster. Great!',['How does their motion change?','They move faster.','Say "...the particles move faster..."']],
 [['apart','spread','farther','further','space'],'You said they spread apart. Excellent!',['Do they get closer or farther apart?','They spread farther apart.','Say "...and spread farther apart."']]],
 'When you heat water, its particles move faster and spread farther apart. They do not get bigger.','When water is heated, its particles...'),
SQ('pn2','ppen','Why does the temperature stay at 0 °C while ice is melting, even though heat is being added?',[
 [['state','melt*','break*','free','apart','pattern','bond*'],'You explained it goes into changing the state. Great!',['What is the energy doing instead of raising the temperature?','Pulling the particles free from the ice pattern.','Say "...the energy is used to melt the ice..."']],
 [['energy','heat'],'You talked about the energy. Good!',['What is being added?','Thermal energy (heat).','Use the word "energy."']]],
 'The added energy is used to break particles free from the solid pattern (melting), so the temperature stays the same until all the ice melts.','The temperature stays the same because the energy...'),
SQ('pn3','ppen','How does an instant cold pack make your skin feel cold?',[
 [['absorb*','take*','takes in','endothermic','uses'],'You said the reaction takes in energy. Excellent!',['Does the reaction release energy or take it in?','It takes energy in (endothermic).','Say "...the reaction takes in energy..."']],
 [['skin','hand','surround*','water','pack','you'],'You said where the energy comes from. Great!',['Where does that energy come from?','From the water, the pack and your skin.','Say "...from your skin."']]],
 'The reaction in a cold pack is endothermic: it takes in thermal energy from the water and your skin, so they get colder.','A cold pack feels cold because...')
);
