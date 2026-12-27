/* ================= EARTH 5: WATER'S JOURNEY (MS-ESS2-4) =================
   "Plan the trip, then let it rain." A cross-section of New York: the Atlantic, the Hudson
   Valley (Albany, a corn field, an aquifer under it) and the Adirondacks (a lake and a glacier).
   Each level gives a water drop a start and a goal. The student builds the trip from process
   cards (evaporate, transpire, sublimate, melt, wind, condense, rain, snow, flow downhill,
   soak in) and tags every card with what drives it: the Sun's energy, gravity, or cooling.
   Nothing moves until they press Run. The drop then travels and changes form (liquid, vapor,
   cloud, ice). The first impossible step stops the drop and says why (rain below freezing,
   melting at -14 °C, condensing liquid water...). Thermometers make temperature matter.
   Stars: no mistakes and within par = 3. Over par caps at 2.
   Pre/Post-Test (levels 2, 5, 8): one run, scored on the route and the driver tags. */

SUBJ_GAMES.earth.push('water');SUBJ_OF.water='earth';
Object.assign(ART.P,{drop:'<path d="M12 3c3.5 4.6 6.5 8.4 6.5 11.6a6.5 6.5 0 0 1-13 0C5.5 11.4 8.5 7.6 12 3z"/><path d="M9 15.2a3 3 0 0 0 3 2.6"/>'});

/* ---- places on the board (760 x 400) ---- */
const WJ_P={
  ocean:{x:96,y:322,f:'liq',r:'sea',n:'the ocean'},
  river:{x:252,y:330,f:'liq',r:'valley',n:'the Hudson River'},
  ground:{x:405,y:318,f:'liq',r:'valley',n:'the farm soil'},
  aquifer:{x:400,y:375,f:'liq',r:'valley',n:'the aquifer'},
  snow:{x:440,y:304,f:'ice',r:'valley',n:'snow on the field'},
  lake:{x:548,y:262,f:'liq',r:'mtn',n:'the mountain lake'},
  glacier:{x:660,y:138,f:'ice',r:'mtn',n:'the glacier'},
  air_sea:{x:112,y:186,f:'vap',r:'sea',n:'the air over the ocean'},
  air_valley:{x:350,y:176,f:'vap',r:'valley',n:'the air over the valley'},
  air_mtn:{x:560,y:120,f:'vap',r:'mtn',n:'the air over the mountains'},
  cloud_sea:{x:150,y:100,f:'cld',r:'sea',n:'a cloud over the ocean'},
  cloud_valley:{x:360,y:96,f:'cld',r:'valley',n:'a cloud over the valley'},
  cloud_mtn:{x:590,y:76,f:'cld',r:'mtn',n:'a cloud over the mountains'}
};
const WJ_REG={sea:{x:150,n:'Atlantic Ocean'},valley:{x:375,n:'Hudson Valley'},mtn:{x:640,n:'Adirondacks'}};
const WJ_FORM={liq:'liquid water',vap:'water vapor (a gas)',cld:'cloud droplets',ice:'ice'};
const WJ_DRV={sun:{n:'Sun',c:'#f0a020'},grav:{n:'Gravity',c:'#2f6bd6'},cool:{n:'Cooling',c:'#25a6c9'}};
const WJ_DI={
  sun:'<circle cx="12" cy="12" r="4.5" fill="#ffc53a" stroke="#d88a00" stroke-width="1.4"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1" stroke="#e09a10" stroke-width="2" stroke-linecap="round"/>',
  grav:'<path d="M12 3v14" stroke="#2f6bd6" stroke-width="3" stroke-linecap="round"/><path d="M6 12l6 7 6-7" fill="none" stroke="#2f6bd6" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><path d="M5 22h14" stroke="#7a8aa8" stroke-width="2" stroke-linecap="round"/>',
  cool:'<path d="M12 2.5v19M3.8 7.2l16.4 9.6M3.8 16.8l16.4-9.6" stroke="#25a6c9" stroke-width="2.2" stroke-linecap="round"/><path d="M9.5 3.8 12 6l2.5-2.2M9.5 20.2 12 18l2.5 2.2" fill="none" stroke="#25a6c9" stroke-width="1.8" stroke-linecap="round"/>'
};
const wjIco=(body,s)=>svgEl(`<svg viewBox="0 0 24 24" width="${s||20}" height="${s||20}" aria-hidden="true">${body}</svg>`);

/* ---- process cards ---- */
const WJ_C={
  evap:{n:'Evaporate',d:'sun',s:'Liquid water turns into invisible vapor.',ic:'<path d="M12 21c-4 0-6.5-2.4-6.5-5.2 0-2.6 3-6 6.5-10 3.5 4 6.5 7.4 6.5 10 0 2.8-2.5 5.2-6.5 5.2z" fill="#4aa3ff"/><path d="M5 6c1-1.6 0-3 1-4M12 4c1-1.6 0-3 1-3.4M19 6c1-1.6 0-3 1-4" stroke="#9fb3cc" stroke-width="1.6" fill="none" stroke-linecap="round"/>',
    why:'The Sun’s energy heats water so its molecules escape into the air as vapor.'},
  transpire:{n:'Transpire',d:'sun',s:'A plant pulls soil water up and breathes it out.',ic:'<path d="M12 22V9" stroke="#3a8f3a" stroke-width="2.2"/><path d="M12 14c-5 0-7-3-7-7 4 0 7 2 7 7zM12 11c4.5 0 6.5-2.6 6.5-6.5-3.8 0-6.5 2-6.5 6.5z" fill="#57c35a"/><path d="M17 2.5c.6-1 0-1.6.6-2.4M20 6c.6-1 0-1.6.6-2.4" stroke="#9fb3cc" stroke-width="1.5" fill="none" stroke-linecap="round"/>',
    why:'The Sun heats the leaves. Water evaporates out of them, which pulls more water up from the roots.'},
  subl:{n:'Sublimate',d:'sun',s:'Ice turns straight into vapor. No melting.',ic:'<path d="M12 5l6 3.5v7L12 19l-6-3.5v-7z" fill="#c9f0ff" stroke="#5fb6d8" stroke-width="1.6"/><path d="M8 3c.8-1.3 0-2 .8-2.8M15 3c.8-1.3 0-2 .8-2.8" stroke="#9fb3cc" stroke-width="1.6" fill="none" stroke-linecap="round"/>',
    why:'Sunlight gives the ice enough energy to turn straight into vapor, skipping the liquid stage.'},
  melt:{n:'Melt',d:'sun',s:'Ice or snow turns into liquid water.',ic:'<path d="M7 4l5 3v6l-5 3-5-3V7z" fill="#c9f0ff" stroke="#5fb6d8" stroke-width="1.5"/><path d="M17 11c2.2 2.6 3.6 4.4 3.6 6a3.6 3.6 0 0 1-7.2 0c0-1.6 1.4-3.4 3.6-6z" fill="#4aa3ff"/>',
    why:'Heat from the Sun melts ice once it is above 0 °C.'},
  wind:{n:'Wind',d:'sun',s:'Moves air and clouds one region inland.',ic:'<path d="M3 8h11a3 3 0 1 0-3-3M3 13h15a3 3 0 1 1-3 3M3 18h7" fill="none" stroke="#7a8aa8" stroke-width="2.2" stroke-linecap="round"/>',
    why:'Wind is driven by the Sun. Land and water heat unevenly, warm air rises, and cooler air rushes in to replace it.'},
  cond:{n:'Condense',d:'cool',s:'Vapor cools into tiny cloud droplets.',ic:'<path d="M7 17a4 4 0 0 1-.4-8 5.4 5.4 0 0 1 10.3.6 3.7 3.7 0 0 1-.6 7.4z" fill="#fff" stroke="#9fb3cc" stroke-width="1.6"/><circle cx="9" cy="20.5" r="1.2" fill="#4aa3ff"/><circle cx="13" cy="21" r="1.2" fill="#4aa3ff"/>',
    why:'Air cools as it rises. Cooler vapor loses energy and condenses into droplets. That is cooling, not the Sun heating it.'},
  rain:{n:'Rain',d:'grav',s:'Cloud water falls as liquid drops.',ic:'<path d="M7 13a4 4 0 0 1-.4-8 5.4 5.4 0 0 1 10.3.6 3.7 3.7 0 0 1-.6 7.4z" fill="#dfe8f5" stroke="#8a9ab8" stroke-width="1.5"/><path d="M8 16l-1 3M12 16l-1 3M16 16l-1 3" stroke="#2f7fe0" stroke-width="2" stroke-linecap="round"/>',
    why:'Gravity pulls drops down once they grow heavy enough to fall.'},
  snow:{n:'Snow',d:'grav',s:'Cloud water falls as ice crystals.',ic:'<path d="M7 12a4 4 0 0 1-.4-8 5.4 5.4 0 0 1 10.3.6 3.7 3.7 0 0 1-.6 7.4z" fill="#dfe8f5" stroke="#8a9ab8" stroke-width="1.5"/><path d="M8 15v5M5.8 17.5h4.4M16 15v5M13.8 17.5h4.4" stroke="#5fb6d8" stroke-width="1.6" stroke-linecap="round"/>',
    why:'Gravity pulls snowflakes down, just like raindrops.'},
  flow:{n:'Flow downhill',d:'grav',s:'Liquid water runs to a lower place.',ic:'<path d="M3 5c5 0 5 6 10 6s4 7 8 7" fill="none" stroke="#4aa3ff" stroke-width="3" stroke-linecap="round"/><path d="M17 15l4 3-4.6 1.4" fill="none" stroke="#2f6bd6" stroke-width="1.8" stroke-linecap="round"/>',
    why:'Gravity pulls water downhill: soil water and groundwater seep into rivers, and rivers run to the sea.'},
  soak:{n:'Soak in',d:'grav',s:'Water seeps down through the soil.',ic:'<rect x="3" y="4" width="18" height="5" rx="1" fill="#8a5a2a"/><rect x="3" y="9" width="18" height="11" rx="1" fill="#c9a26b"/><path d="M12 6v10M9 13l3 3.4 3-3.4" fill="none" stroke="#2f7fe0" stroke-width="2" stroke-linecap="round"/>',
    why:'Gravity pulls water down through spaces in the soil and rock until it reaches the groundwater.'}
};
const WJ_ALL=['evap','transpire','subl','melt','wind','cond','rain','snow','flow','soak'];

/* one step of the model: {to} or {err} */
function wjStep(pos,c,T){
  const P=WJ_P[pos],t=T[P.r],ice=P.f==='ice',sky=P.f==='vap'||P.f==='cld';
  const surf={sea:'ocean',valley:'ground',mtn:'lake'},flake={sea:'ocean',valley:'snow',mtn:'glacier'};
  const fell='Your drop is already on the ground. Rain and snow fall from clouds.';
  switch(c){
    case 'evap':
      if(pos==='ocean')return {to:'air_sea'};if(pos==='river'||pos==='ground')return {to:'air_valley'};if(pos==='lake')return {to:'air_mtn'};
      if(pos==='aquifer')return {err:'Groundwater in the aquifer is deep underground, away from the Sun’s heat. It has to flow back to the surface first.'};
      if(ice)return {err:'This water is frozen. Ice turns into vapor by **sublimating**, or it has to melt first.'};
      if(P.f==='vap')return {err:'Your drop is already water vapor. It can’t evaporate again.'};
      return {err:'Cloud droplets are already up in the sky. To come down they must fall as rain or snow.'};
    case 'transpire':
      if(pos!=='ground')return {err:'Plants pull water up from the **soil** with their roots. Your drop is in '+P.n+', not in the soil.'};
      if(T.valley<=0)return {err:`It’s ${T.valley} °C in the valley. The crops are dormant in freezing weather, so they aren’t moving water.`};
      return {to:'air_valley'};
    case 'subl':
      if(pos==='glacier')return {to:'air_mtn'};if(pos==='snow')return {to:'air_valley'};
      return {err:'Only ice and snow can sublimate (go straight from solid to vapor). Your drop is '+WJ_FORM[P.f]+'.'};
    case 'melt':
      if(!ice)return {err:'Only ice or snow can melt. Your drop is already '+WJ_FORM[P.f]+'.'};
      if(t<=0)return {err:`It’s ${t} °C there. Ice can’t melt below 0 °C. Ice **can** still sublimate, even in the cold.`};
      return {to:pos==='glacier'?'lake':'ground'};
    case 'wind':
      if(!sky)return {err:'Wind moves air and clouds, not water on the ground. Get the water into the air first.'};
      if(P.r==='mtn')return {err:'The air has reached the mountains. In this model the wind blows inland, so it can’t carry the drop any farther.'};
      return {to:(P.f==='vap'?'air_':'cloud_')+(P.r==='sea'?'valley':'mtn')};
    case 'cond':
      if(P.f==='vap')return {to:'cloud_'+P.r};
      if(P.f==='cld')return {err:'Your drop is already a cloud droplet.'};
      return {err:'Only water **vapor** in the air can condense into cloud droplets. Your drop is '+WJ_FORM[P.f]+' in '+P.n+'.'};
    case 'rain': case 'snow':{
      if(P.f==='vap')return {err:'Water vapor is an invisible gas. It must **condense** into a cloud before anything can fall.'};
      if(P.f!=='cld')return {err:fell};
      if(c==='rain'&&t<=0)return {err:`It’s ${t} °C up there, below freezing. Cloud water falls as **snow**, not rain.`};
      if(c==='snow'&&t>0)return {err:`It’s ${t} °C there, above freezing. Cloud water falls as **rain** here.`};
      return {to:c==='rain'?surf[P.r]:flake[P.r]};}
    case 'flow':
      if(pos==='lake'||pos==='ground'||pos==='aquifer')return {to:'river'};if(pos==='river')return {to:'ocean'};
      if(pos==='ocean')return {err:'The ocean is the lowest place on the map. Water can’t flow downhill from here.'};
      if(ice)return {err:'Ice is frozen in place in this model. It has to melt before it can flow.'};
      return {err:'Water in the sky doesn’t flow downhill. It has to fall as rain or snow.'};
    case 'soak':
      if(pos==='ground')return {to:'aquifer'};
      if(pos==='aquifer')return {err:'Your drop is already in the aquifer.'};
      return {err:'In this model, water soaks in from the **soil** of the farm field. Your drop is in '+P.n+'.'};
  }
  return {err:'That can’t happen here.'};
}
/* run a whole route: steps, where it stopped and why */
function wjSim(L,route){
  let pos=L.start;const steps=[];
  for(let k=0;k<route.length;k++){const r=wjStep(pos,route[k].c,L.t);if(r.err)return {steps,fail:k,err:r.err,pos};steps.push([pos,r.to]);pos=r.to;}
  return {steps,fail:-1,pos};
}
/* shortest route (for par checks and the hint) */
function wjSolve(L){
  const deck=L.deck,must=L.must||[];let q=[[L.start,[]]];const seen=new Set();
  for(let d=0;d<=11;d++){const nq=[];
    for(const [pos,path] of q){
      if(pos===L.goal&&must.every(m=>path.includes(m)))return path;
      const key=pos+'|'+must.filter(m=>path.includes(m)).join();if(seen.has(key))continue;seen.add(key);
      deck.forEach(c=>{const r=wjStep(pos,c,L.t);if(r.to)nq.push([r.to,[...path,c]]);});}
    q=nq;}
  return null;
}

const WJ_PACKS={0:'Sun and Gravity',3:'Ice and Underground',6:'Expert Missions'};
const WJ_LEVELS=[
  {name:'Rain on the farm',start:'ocean',goal:'ground',t:{sea:20,valley:15,mtn:6},deck:['evap','cond','wind','rain','snow','flow'],
   story:'A drop in the Atlantic is needed on the corn field near Albany.',
   intro:'Build the trip from cards, then tag each card with what powers it: the **Sun**, **gravity** or **cooling**. Press Run to watch the drop go.',
   clue:'First the drop has to get into the air. Then it has to get over the valley, become a cloud, and fall.',fact:'About 86% of the water vapor in the air comes from the oceans. The Sun evaporates over 1,000 cubic kilometers of seawater every day.'},
  {name:'Spring melt',start:'glacier',goal:'ocean',t:{sea:18,valley:14,mtn:6},deck:['melt','subl','flow','evap','rain','soak'],
   story:'It’s a warm spring day in the Adirondacks. Get a glacier drop all the way to the sea.',
   clue:'Read the thermometer over the mountains. Can the ice melt today? Then let gravity do the rest.',fact:'Snowmelt from the Adirondacks feeds the Hudson River every spring. In April the river can carry more than twice its summer flow.'},
  {name:'Up to the lake',start:'ocean',goal:'lake',t:{sea:22,valley:18,mtn:8},deck:['evap','cond','wind','rain','snow','flow','soak'],
   story:'Fill the mountain lake with water from the ocean. It’s summer, warm even up high.',
   clue:'The wind only moves the air one region at a time: ocean to valley, valley to mountains.',fact:'Most of the rain that falls on mountains comes from moist air that is pushed up their slopes. Rising air cools, and cooling air makes clouds.'},
  {name:'Build the glacier',start:'ocean',goal:'glacier',t:{sea:12,valley:4,mtn:-9},deck:['evap','cond','wind','rain','snow','melt','flow'],
   story:'The glacier needs new ice. Bring it a drop from the ocean.',
   intro:'Check the thermometers! Below 0 °C, cloud water falls as **snow**. Above it, it falls as **rain**.',
   clue:'Look at the mountain thermometer. What does a cloud drop at that temperature fall as?',fact:'Glaciers grow when more snow falls in winter than melts in summer. Snow piles up, gets squeezed, and slowly turns into solid glacier ice.'},
  {name:'Into the aquifer',start:'ocean',goal:'aquifer',t:{sea:20,valley:14,mtn:5},deck:['evap','cond','wind','rain','snow','flow','soak','transpire'],
   story:'Albany’s farms pump groundwater for their crops. Refill the aquifer from the ocean.',
   clue:'Groundwater starts as rain on the soil. How does water get from the soil down into the rock below?',fact:'Groundwater can stay underground for days or for thousands of years. Almost a third of the world’s fresh liquid water is groundwater.'},
  {name:'Corn to glacier',start:'ground',goal:'glacier',must:['transpire'],t:{sea:16,valley:19,mtn:-4},deck:['evap','transpire','cond','wind','rain','snow','soak','flow'],
   story:'Send soil water from the corn field to the glacier, and it has to go through a corn plant.',
   intro:'This trip must use **Transpire**. Plants are part of the water cycle too.',
   clue:'A plant moves water from the soil into the air. After that, it is the same trip as any vapor.',fact:'One acre of corn gives off about 3,000 to 4,000 gallons of water a day through its leaves in midsummer.'},
  {name:'Cold and dry',start:'glacier',goal:'cloud_mtn',t:{sea:8,valley:-2,mtn:-14},deck:['melt','subl','evap','cond','wind','flow','rain','snow'],
   story:'A bitter, sunny, windy day. Turn glacier ice into a cloud over the mountains.',
   clue:'Melting needs temperatures above 0 °C. Is there a way for ice to become vapor without melting?',fact:'Glaciers and snow can shrink in freezing weather by sublimation. On dry, sunny, windy days, snowpacks can lose a lot of water this way.'},
  {name:'Snow day in Albany',start:'ocean',goal:'snow',t:{sea:6,valley:-3,mtn:-11},deck:['evap','cond','wind','rain','snow','flow','melt','subl'],
   story:'School is hoping for a snow day! Get an ocean drop onto the field as snow.',
   clue:'The valley is below freezing today. What will a cloud there drop?',fact:'Even in winter, the ocean keeps evaporating. Cold air that picks up that moisture can bury New York in snow.'},
  {name:'The grand tour',start:'ocean',goal:'glacier',must:['transpire'],t:{sea:18,valley:12,mtn:-6},deck:WJ_ALL,max:10,
   story:'One drop, one big trip: from the ocean, through a corn plant, all the way to the glacier.',
   clue:'Break it into two trips: ocean to the farm soil, then the soil (through a plant) to the glacier.',fact:'A single water molecule might spend about 9 days in the air, weeks in a river, and thousands of years in a glacier or deep aquifer.'}
];
WJ_LEVELS.forEach(L=>{const s=wjSolve(L);L.sol=s;L.par=s?s.length:6;if(!L.max)L.max=Math.min(10,L.par+4);});

/* ---- drawing ---- */
function wjDrop(f,big){
  const face='<circle cx="-3.6" cy="3" r="1.6" fill="#12283b"/><circle cx="3.6" cy="3" r="1.6" fill="#12283b"/><path d="M-3 7.4q3 2.6 6 0" fill="none" stroke="#12283b" stroke-width="1.4" stroke-linecap="round"/><circle cx="-3" cy="2.4" r=".55" fill="#fff"/><circle cx="4.2" cy="2.4" r=".55" fill="#fff"/>';
  const tear='M0,-17 C6,-7 11,-1 11,5.5 A11 11 0 0 1 -11 5.5 C-11,-1 -6,-7 0,-17Z';
  if(f==='liq')return `<path d="${tear}" fill="url(#wjDropG)" stroke="#1d5fb8" stroke-width="1.6"/><ellipse cx="-4.5" cy="-2" rx="2.2" ry="4" fill="#fff" opacity=".55"/>${face}`;
  if(f==='vap')return `<g class="wjwisp"><path d="M-16 -8q3-5 0-10M16 -6q3-5 0-10M0 -22q3-5 0-9" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".9"/></g><path d="${tear}" fill="#bfe1ff" fill-opacity=".35" stroke="#fff" stroke-width="2" stroke-dasharray="3 3"/>${face}`;
  if(f==='cld')return `<path d="M-22 10a9 9 0 0 1 1-18 13 13 0 0 1 24-3 10 10 0 0 1 18 7 8 8 0 0 1-2 14z" fill="#fff" stroke="#b6c6dd" stroke-width="1.6"/><g transform="translate(0 2) scale(.62)">${face}</g>`;
  return `<path d="M0,-15 L13,-7.5 L13,7.5 L0,15 L-13,7.5 L-13,-7.5Z" fill="#dff6ff" stroke="#5fb6d8" stroke-width="1.8"/><path d="M0,-15v30M-13,-7.5l26,15M-13,7.5l26,-15" stroke="#9fdcf3" stroke-width="1"/>${face}`;
}
function wjBoardSvg(L){
  const T=L.t,tc=v=>v<=0?'#2f8fd6':v<12?'#e0a020':'#e0642a';
  let t=`<defs><linearGradient id="wjSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5fb2ec"/><stop offset=".7" stop-color="#bfe3fa"/><stop offset="1" stop-color="#e6f5ff"/></linearGradient>
    <linearGradient id="wjSea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a86d8"/><stop offset="1" stop-color="#0f4f96"/></linearGradient>
    <linearGradient id="wjMtn" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7a8a6a"/><stop offset="1" stop-color="#4f5d45"/></linearGradient>
    <linearGradient id="wjDropG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd0ff"/><stop offset="1" stop-color="#2f7fe0"/></linearGradient>
    <radialGradient id="wjSun"><stop offset="0" stop-color="#fff6b8"/><stop offset=".55" stop-color="#ffd24a"/><stop offset="1" stop-color="#ffb21e" stop-opacity="0"/></radialGradient>
    <pattern id="wjAq" width="10" height="10" patternUnits="userSpaceOnUse"><rect width="10" height="10" fill="#7d9fb8"/><circle cx="3" cy="3" r="2" fill="#a9c3d6"/><circle cx="8" cy="7.5" r="1.6" fill="#5f86a6"/></pattern></defs>
    <rect width="760" height="400" fill="url(#wjSky)"/>
    <circle cx="44" cy="40" r="56" fill="url(#wjSun)" class="wjsunglow"/><circle cx="44" cy="40" r="20" fill="#ffd84a" stroke="#ffb21e" stroke-width="3"/>`;
  /* soft background clouds */
  [[250,40,.5],[470,30,.4],[720,70,.35]].forEach(([x,y,o])=>{t+=`<g opacity="${o}" class="wjbgc"><ellipse cx="${x}" cy="${y}" rx="34" ry="11" fill="#fff"/><ellipse cx="${x+14}" cy="${y-8}" rx="18" ry="11" fill="#fff"/></g>`;});
  /* ocean */
  t+=`<path d="M0 302 C40 296 80 308 120 302 S190 296 214 304 L214 400 L0 400Z" fill="url(#wjSea)"/>
    <path d="M10 316q12-6 24 0t24 0M80 336q12-6 24 0t24 0M30 360q12-6 24 0t24 0M130 352q12-6 24 0t24 0" fill="none" stroke="#9fd3ff" stroke-width="2" opacity=".6" class="wjwave"/>`;
  /* land, underground cutaway, mountain */
  t+=`<path d="M206 306 C240 300 300 304 340 308 C420 312 470 306 492 300 L760 300 L760 400 L206 400Z" fill="#7cbf4e"/>
    <rect x="206" y="336" width="554" height="64" fill="#a87b4f"/><rect x="206" y="336" width="554" height="5" fill="#8a5f35"/>
    <path d="M300 352 H500 V394 H300Z" fill="url(#wjAq)" stroke="#4a6f8f" stroke-width="2" rx="6"/>
    <text x="400" y="349.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fff8ec" opacity=".95">AQUIFER (groundwater)</text>
    <path d="M206 326 C230 322 260 330 300 326 L500 326 L760 326 L760 336 L206 336Z" fill="#6a4a2a" opacity=".55"/>
    <path d="M520 300 L590 190 L620 214 L700 120 L760 150 L760 300Z" fill="#9aa8b8" opacity=".55"/>
    <path d="M470 320 L560 250 L610 205 L662 108 L700 160 L760 196 L760 326 L470 326Z" fill="url(#wjMtn)"/>
    <path d="M662 108 L640 170 L615 210 M662 108 L676 180 L700 230 M610 205 L600 250" fill="none" stroke="#3e4a36" stroke-width="2" opacity=".45"/>
    <path d="M662 108 L700 160 L760 196 L760 326 L700 326 L690 230Z" fill="#000" opacity=".12"/>
    <path d="M640 150 L662 108 L688 142 L676 150 L664 140 L652 156Z" fill="#f4fbff" stroke="#cfe6f2" stroke-width="1.5"/>
    <path d="M520 268 C530 256 568 254 582 266 C574 276 528 278 520 268Z" fill="#3f93d8" stroke="#24639e" stroke-width="1.5"/>`;
  /* rendered map (tools/art/water_map.py, drawn to the same shapes); the shapes above show while it loads */
  t+=`<image href="art/water-map.webp" width="760" height="400" preserveAspectRatio="none"/>
    <circle cx="44" cy="40" r="50" fill="url(#wjSun)" opacity=".6" class="wjsunglow"/><circle cx="44" cy="40" r="16" fill="#fffbea"/>
    <path d="M10 316q12-6 24 0t24 0M80 336q12-6 24 0t24 0M30 360q12-6 24 0t24 0M130 352q12-6 24 0t24 0" fill="none" stroke="#9fd3ff" stroke-width="1.6" opacity=".35" class="wjwave"/>
    <text x="400" y="391" text-anchor="middle" font-size="10" font-weight="800" fill="#fff" stroke="#12283b" stroke-width="2.4" paint-order="stroke" stroke-opacity=".7">AQUIFER (groundwater)</text>`;
  /* river from the lake to the sea */
  t+=`<path d="M524 270 C500 292 470 300 430 306 C380 312 330 312 290 322 C262 328 236 328 210 318" fill="none" stroke="#bfe3ff" stroke-width="2" stroke-dasharray="6 10" class="wjflow"/>`;
  /* pines */
  [[600,262],[620,236],[586,286],[700,248],[724,230],[650,286]].forEach(([x,y])=>{t+=RK.pine(x,y+13,.62);});
  /* Albany skyline */
  t+=`<g transform="translate(262 301)">${[[-6,-26,12,26,'#8c96a8'],[8,-36,10,36,'#a7b0bf'],[20,-20,14,20,'#7d889c']].map(([x,y,w,hh,c])=>`<rect x="${x}" y="${y}" width="${w}" height="${hh}" fill="${c}"/><rect x="${x}" y="${y}" width="${w}" height="${hh}" fill="url(#rk-litH)"/>`+Array.from({length:Math.floor(hh/5)},(_,j)=>`<path d="M${x+1.5} ${y+3+j*5}h${w-3}" stroke="#d9e6f2" stroke-width="1.2" stroke-dasharray="1.6 1.4" opacity=".7"/>`).join('')).join('')}<path d="M36 0v-14h16v14z" fill="#c7b9a0"/><path d="M38 -14a6 6 0 0 1 12 0z" fill="#8fa3a0"/><rect x="43" y="-24" width="2" height="6" fill="#8fa3a0"/><path d="M36 0v-14h16v14z" fill="url(#rk-litH)"/></g>
    <text x="284" y="296" text-anchor="middle" font-size="9" font-weight="800" fill="#3c4660" class="wjtiny">ALBANY</text>`;
  /* corn field */
  for(let i=0;i<9;i++){const x=372+i*12;t+=`<path d="M${x} 320v-20" stroke="#3a8f3a" stroke-width="2"/><path d="M${x} 308q-6-2-8-8M${x} 304q6-2 8-8" stroke="#57c35a" stroke-width="2.4" fill="none" stroke-linecap="round"/><ellipse cx="${x+2}" cy="300" rx="1.8" ry="4" fill="#f4c542"/>`;}
  /* region labels and thermometers */
  Object.entries(WJ_REG).forEach(([k,R])=>{const v=T[k],x=R.x-75;
    t+=`<g transform="translate(${x} 6) scale(1.3)" class="wjtherm"><rect width="116" height="24" rx="12" fill="#fff" fill-opacity=".92" stroke="${tc(v)}" stroke-width="2"/>
      <rect x="9" y="5" width="5" height="13" rx="2.5" fill="#fff" stroke="#8a9ab8"/><rect x="10" y="${v<=0?13:9}" width="3" height="${v<=0?5:9}" fill="${tc(v)}"/><circle cx="11.5" cy="18" r="3.4" fill="${tc(v)}"/>
      <text x="20" y="11" font-size="8.5" font-weight="800" fill="#4a5672">${R.n.toUpperCase()}</text><text x="20" y="21" font-size="10" font-weight="900" fill="${tc(v)}">${v} °C${v<=0?'  ❄ freezing':''}</text></g>`;});
  /* goal marker */
  const g=WJ_P[L.goal];
  t+=`<g transform="translate(${g.x} ${g.y})" class="wjgoal"><circle r="24" fill="#fff3c4" fill-opacity=".35" stroke="#f4b13a" stroke-width="3" stroke-dasharray="6 5" class="wjring"/>
    <g transform="translate(16 -24)"><path d="M0 0v22" stroke="#7a5a10" stroke-width="2"/><path d="M0 0h20l-5 5 5 5H0z" fill="#f4b13a"/><text x="9" y="8" text-anchor="middle" font-size="6.5" font-weight="900" fill="#5a3a00">GOAL</text></g></g>`;
  t+=`<g class="wjfx"></g><g class="wjdrop"></g>`;
  return ngSvg(760,400,t,'ngsvg wjsvg','Water cycle map: ocean, Hudson Valley and Adirondack mountains');
}
function wjBuild(G){
  const S=G.st,svg=wjBoardSvg(G.L);
  S.svg=svg;S.fx=svg.querySelector('.wjfx');S.dropG=svg.querySelector('.wjdrop');
  S.wrap=h('div',{class:'wjwrap'},svg,S.stripBox=h('div',{class:'wjstripbox'}));
  wjPut(S,G.L.start);
}
function wjPut(S,pos,x,y,f){
  const P=WJ_P[pos];f=f||P.f;S.shown=pos;
  S.dropG.setAttribute('transform',`translate(${x!=null?x:P.x} ${y!=null?y:P.y}) scale(1.3)`);
  if(S.dropF!==f){S.dropF=f;S.dropG.innerHTML=`<g class="wjbob">${wjDrop(f)}</g>`;}
}
const WJ_NS='http://www.w3.org/2000/svg';
function wjFx(S,kind,x,y){
  const g=document.createElementNS(WJ_NS,'g');g.setAttribute('class','wjfxi');
  if(kind==='sun')g.innerHTML=`<path d="M58 54 L${x} ${y}" stroke="#ffd24a" stroke-width="7" stroke-linecap="round" opacity=".55" class="wjbeam"/><path d="M58 54 L${x} ${y}" stroke="#fff6b8" stroke-width="2.5" stroke-dasharray="8 10" class="wjbeam2"/>`;
  else if(kind==='grav')g.innerHTML=`<g transform="translate(${x+28} ${y-14})"><path d="M0 0v22" stroke="#2f6bd6" stroke-width="4" stroke-linecap="round"/><path d="M-7 16l7 9 7-9" fill="none" stroke="#2f6bd6" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/><text x="0" y="-5" text-anchor="middle" font-size="9" font-weight="900" fill="#2f6bd6">g</text></g>`;
  else if(kind==='cool')g.innerHTML=`<circle cx="${x}" cy="${y}" r="28" fill="none" stroke="#25a6c9" stroke-width="3" class="wjcool"/><g transform="translate(${x+26} ${y-20}) scale(.8)" stroke="#25a6c9" stroke-width="2.4" stroke-linecap="round"><path d="M0 -10v20M-8.7 -5l17.4 10M-8.7 5l17.4 -10"/></g>`;
  else if(kind==='bad')g.innerHTML=`<circle cx="${x}" cy="${y}" r="26" fill="#ff4d4d" fill-opacity=".18" stroke="#e03a3a" stroke-width="3"/><path d="M${x-9} ${y-9}l18 18M${x+9} ${y-9}l-18 18" stroke="#e03a3a" stroke-width="4" stroke-linecap="round" transform="translate(30 -26)"/>`;
  S.fx.append(g);return g;
}

/* ---- the run ---- */
async function wjRun(){
  const S=G.st,L=G.L;if(S.busy||G.done)return;
  if(!S.route.length)return;
  if(S.route.some(r=>!r.d)){S.msg=['no','Tag every card with what powers it (Sun, gravity or cooling) before you run.'];ngRender();return;}
  const sim=wjSim(L,S.route),reached=sim.fail<0&&sim.pos===L.goal,mustOk=(L.must||[]).every(m=>S.route.some(r=>r.c===m));
  const badD=S.route.map((r,k)=>r.d!==WJ_C[r.c].d?k:-1).filter(k=>k>=0);
  if(ngT()){
    const n=S.route.length,okSteps=sim.fail<0?n:sim.fail;
    const route=reached&&mustOk?1:Math.min(.5,okSteps/Math.max(L.par,n)*.5);
    return ngTDone(.6*route+.4*(n-badD.length)/n);}
  S.busy=true;S.msg=null;S.bad={};S.failAt=-1;S.fx.replaceChildren();ngRender();
  const key=G.key,lvl=G.i,alive=()=>G&&G.key===key&&G.i===lvl&&S===G.st;
  wjPut(S,L.start);
  const still=Art.reduced();
  for(let k=0;k<sim.steps.length;k++){
    if(!alive())return;
    S.at=k;wjStripMark(S);
    const [a,b]=sim.steps[k],A=WJ_P[a],B=WJ_P[b],d=WJ_C[S.route[k].c].d;
    const fxE=wjFx(S,d,A.x,A.y);
    if(!still){
      const up=B.y<A.y-20;
      await Art.tween({dur:820,ease:'inOutCubic',step:v=>{const x=A.x+(B.x-A.x)*v,y=A.y+(B.y-A.y)*v-(up?Math.sin(v*Math.PI)*26:Math.sin(v*Math.PI)*-8);
        wjPut(S,v<.5?a:b,x,y,v<.5?A.f:B.f);}}).done;
      await new Promise(r=>setTimeout(r,170));
    }
    fxE.remove();wjPut(S,b);
  }
  if(!alive())return;
  S.busy=false;S.at=-1;
  if(sim.fail>=0){
    const P=WJ_P[sim.pos];wjFx(S,'bad',P.x,P.y);if(!still)Art.shake(S.svg);
    S.failAt=sim.fail;G.tries++;G.miss++;
    S.msg=['no',`Step ${sim.fail+1} (**${WJ_C[S.route[sim.fail].c].n}**) can’t happen. ${sim.err}`];
    fx.pop({icon:'drop',text:'Stuck! Read why.',kind:'oops'});ngRender();ngSay(S.msg[1],'alert');return;}
  if(!reached){G.tries++;G.miss++;
    S.msg=['no',`Every step worked, but the drop ended up as ${WJ_FORM[WJ_P[sim.pos].f]} in **${WJ_P[sim.pos].n}**. The goal is **${WJ_P[L.goal].n}**.`];
    fx.pop({icon:'drop',text:'Wrong place!',kind:'oops'});ngRender();ngSay(S.msg[1],'alert');return;}
  if(!mustOk){G.tries++;G.miss++;
    S.msg=['no','The drop made it, but this mission says it has to go through a corn plant. Use the Transpire card.'];ngRender();ngSay(S.msg[1],'alert');return;}
  if(badD.length){G.tries++;G.miss++;badD.forEach(k=>{S.bad[k]=1;});const r=S.route[badD[0]],C=WJ_C[r.c];
    S.msg=['no',`Great route! But ${badD.length===1?'one tag is':badD.length+' tags are'} wrong. **${C.n}** is powered by **${WJ_DRV[C.d].n.toLowerCase()}**, not ${WJ_DRV[r.d].n.toLowerCase()}. ${C.why} Fix the red tags and run again.`];
    fx.pop({icon:'bulb',text:'Check the power tags!',kind:'oops'});ngRender();ngSay(S.msg[1],'alert');return;}
  G.tries++;const n=S.route.length,over=n>L.par;
  let st=ngStars(G.miss,0,1);if(over)st=Math.min(st,2);
  S.msg=['ok',over?`Made it in ${n} moves. It works! A shorter trip takes ${L.par} moves.`:`Perfect trip: ${n} moves, every power tag right.`];
  G.detail={moves:n,par:L.par,mistakes:G.miss};
  if(!still){const P=WJ_P[L.goal],r=S.svg.getBoundingClientRect(),sx=r.left+P.x/760*r.width,sy=r.top+P.y/400*r.height;Art.burst(sx,sy,{n:28,colors:['#4aa3ff','#bfe3ff','#f4b13a','#fff']});}
  ngRender();ngWin(st,[over?`Made it in ${n} moves (par is ${L.par}). `:`Made it in ${n} moves, right on par. `,G.miss?`${G.miss} mistake${G.miss>1?'s':''} along the way.`:'No mistakes!']);
}
function wjReset(S,L){S.failAt=-1;S.msg=null;S.fx.replaceChildren();wjPut(S,L.start);}
function wjStripMark(S){S.stripBox.querySelectorAll('.wjslot').forEach((e,k)=>{e.classList.toggle('now',k===S.at);});}

/* ---- the plan strip (under the map) ---- */
function wjStrip(G){
  const S=G.st,L=G.L,lock=S.busy||G.done;
  const slots=S.route.map((r,k)=>{const C=WJ_C[r.c];
    return h('div',{class:'wjslot'+(S.failAt===k?' fail':'')+(S.bad[k]?' badd':'')+(S.at===k?' now':'')},
      h('span',{class:'wjn'},k+1),
      h('button',{type:'button',class:'wjsc',disabled:lock,title:'Remove this card','aria-label':`Step ${k+1}: ${C.n}. Click to remove.`,onclick:()=>{S.route.splice(k,1);S.bad={};wjReset(S,L);ngRender();}},
        wjIco(C.ic,22),h('b',null,C.n),h('i',{class:'wjx'},'×')),
      h('div',{class:'wjdrv',role:'group','aria-label':`What powers step ${k+1}?`},...['sun','grav','cool'].map(d=>
        h('button',{type:'button',class:'wjdb'+(r.d===d?' on':''),disabled:lock,title:WJ_DRV[d].n,'aria-label':WJ_DRV[d].n,'aria-pressed':r.d===d?'true':'false',style:`--dc:${WJ_DRV[d].c}`,
          onclick:()=>{r.d=d;delete S.bad[k];S.msg=null;ngRender();}},wjIco(WJ_DI[d],16)))));});
  const empty=[];for(let k=S.route.length;k<L.max;k++)empty.push(h('div',{class:'wjslot empty'},h('span',{class:'wjn'},k+1)));
  ngRC(S.stripBox,h('div',{class:'wjstripl'},h('b',null,'Your trip'),h('small',null,`${S.route.length}/${L.max} moves · par ${L.par}`),
      h('span',{class:'wjkey'},wjIco(WJ_DI.sun,14),'Sun',wjIco(WJ_DI.grav,14),'Gravity',wjIco(WJ_DI.cool,14),'Cooling')),
    h('div',{class:'wjstrip'},...slots,...empty));
}

/* ---- side panel ---- */
function wjSide(G){
  const S=G.st,L=G.L,lock=S.busy||G.done,A=WJ_P[L.start],B=WJ_P[L.goal],full=S.route.length>=L.max;
  const ready=S.route.length&&S.route.every(r=>r.d);
  return [
    h('div',{class:'wjmis'},h('div',{class:'wjmrow'},h('span',{class:'wjmk'},'START'),h('span',{class:'wjmi'},svgEl(`<svg viewBox="-20 -24 40 44" width="30" height="32" aria-hidden="true">${wjDrop(A.f)}</svg>`)),h('b',null,wjCap(A.n))),
      h('div',{class:'wjmrow'},h('span',{class:'wjmk g'},'GOAL'),h('span',{class:'wjmi'},svgEl(`<svg viewBox="-20 -24 40 44" width="30" height="32" aria-hidden="true">${wjDrop(B.f)}</svg>`)),h('b',null,wjCap(B.n))),
      L.must?h('div',{class:'wjmust'},'Must use: ',...L.must.map(m=>h('b',null,WJ_C[m].n))):null),
    h('div',{class:'osl'},h('span',{class:'stepchip'},'1'),'Add cards in order',h('small',null,'Tap a card to add it')),
    h('div',{class:'wjdeck'+(L.deck.length>6?' compact':'')},...L.deck.map(c=>{const C=WJ_C[c];
      return h('button',{type:'button',class:'wjcard',disabled:lock||full,title:C.s,onclick:()=>{S.route.push({c,d:null});wjReset(S,L);ngRender();}},
        wjIco(C.ic,26),h('span',null,h('b',null,C.n),h('small',null,C.s)));})),
    h('div',{class:'osl'},h('span',{class:'stepchip'},'2'),'Tag what powers each move',h('small',null,'Under each card in your trip')),
    S.msg?h('div',{class:'ppmsg '+S.msg[0]},...ngRich(S.msg[1])):null,
    h('div',{class:'wjbtns'},ngBtn('Clear',()=>{S.route=[];S.bad={};wjReset(S,L);ngRender();},'ghost',{disabled:lock||!S.route.length}),
      ngBtn([I('play'),S.busy?' Running…':' Run the trip'],wjRun,'good',{disabled:lock||!ready,style:'flex:1;font-size:17px'}))
  ];
}
const wjCap=s=>s.charAt(0).toUpperCase()+s.slice(1);

ngDef({key:'water',name:'Water’s Journey',ic:'drop',std:'MS-ESS2-4',subj:'earth',cap3:true,wide:true,winDelay:900,
  short:'Plan a water drop’s trip through the water cycle, then tag what powers every move.',
  menuDesc:'Plan a water drop’s trip from the ocean to clouds, glaciers, rivers and aquifers. Every move is powered by the Sun, gravity or cooling. Tag them right, then watch it go!',
  intro:'You control one drop of water. Plan its whole trip with process cards, tag what powers each move, then press Run. Temperatures matter: below 0 °C, clouds drop snow and ice can’t melt. A perfect trip on the first run earns 3 stars.',
  how:['**Tap cards** to build the trip in order: evaporate, condense, wind, rain, snow, melt and more.','Under each card, **tag what powers it**: the Sun’s energy, gravity, or cooling.','Press **Run the trip**. If a move is impossible, the drop stops and you learn why. Match par for 3 stars.'],
  levels:WJ_LEVELS,packs:WJ_PACKS,
  cheer:['Water cycle wizard!','Splash down!','Perfect trip!'],
  thumb:()=>ngWrap('wj','#1b5fae',`<rect width="320" height="180" fill="#5fb2ec"/><circle cx="34" cy="30" r="16" fill="#ffd84a"/><path d="M0 132 C30 126 70 138 110 130 L110 180 L0 180Z" fill="#2a86d8"/>
    <path d="M104 134 C140 128 170 136 196 130 L320 130 L320 180 L104 180Z" fill="#7cbf4e"/><path d="M190 132 L250 66 L272 40 L300 70 L320 86 L320 132Z" fill="#6a7a5a"/><path d="M262 54 L272 40 L284 56 L274 58Z" fill="#f4fbff"/>
    <path d="M60 116 C66 90 120 60 160 56" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="7 7"/><path d="M196 52 C220 44 240 46 262 52" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="7 7"/>
    <g transform="translate(176 54) scale(1.6)">${wjDrop('cld')}</g><g transform="translate(70 112) scale(1.4)">${wjDrop('liq')}</g><g transform="translate(276 62) scale(1)">${wjDrop('ice')}</g>`),
  mini:L=>h('span',{class:'wjmini'},...[L.start,L.goal].map((p,k)=>[k?h('span',null,'→'):null,svgEl(`<svg viewBox="-20 -24 40 44" width="18" height="20" aria-hidden="true">${wjDrop(WJ_P[p].f)}</svg>`)]).flat()),
  start(G){G.st={route:[],busy:false,msg:null,bad:{},failAt:-1,at:-1,shown:null,dropF:null};wjBuild(G);},
  hud(G){return {label:'Mistakes',val:G.miss,target:`3 ★ = no mistakes and par (${G.L.par} moves)`};},
  render(G,main,side){
    const S=G.st;
    if(main.children[0]!==S.wrap||main.children.length!==1)ngRC(main,S.wrap);
    wjStrip(G);ngRC(side,...wjSide(G));
    if(!S.msg&&!S.busy&&!G.done){
      if(!S.route.length)ngSay('**Step 1:** Find the drop on the map. Then tap the card that can move it first. Keep adding cards in order.',null,'.wjdeck');
      else if(S.route.some(r=>!r.d))ngSay('**Step 2:** Under each card in **Your trip**, tap what powers it: Sun, gravity or cooling.',null,'.wjslot:not(.empty) .wjdrv');
      else ngSay('**Step 3:** Ready? Press **Run the trip** and watch your drop go.',null,'#ngSide .btn.good');}
  },
  hints(G){const L=G.L;
    return [L.clue,'Sun-powered: evaporate, transpire, sublimate, melt and wind. Gravity-powered: rain, snow, flow downhill and soak in. Condensing happens when rising air **cools**.',
      `One ${L.par}-move trip: ${L.sol.map(c=>'**'+WJ_C[c].n+'**').join(' → ')}.`];}
});

/* Science Check questions */
SC_BANK.push(
SQ('wj1','water','What two things drive the water cycle?',[
 [['sun*','solar','heat*','energy'],'You named the Sun’s energy. Good!',['What heats the water so it can evaporate?','The Sun’s energy.','Say "...energy from the Sun..."']],
 [['gravit*'],'You named gravity. Great!',['What pulls rain and rivers downward?','Gravity.','Use the word "gravity."']]],
 'The water cycle is driven by energy from the Sun and by gravity.','The water cycle is driven by...'),
SQ('wj2','water','Explain how water from the ocean can end up as rain over land.',[
 [['evaporat*','vapor','vapour'],'You described evaporation. Good!',['What happens to ocean water when the Sun heats it?','It evaporates into water vapor.','Say "The Sun evaporates the water..."']],
 [['condens*','cloud*','cool*'],'You described condensation. Great!',['What does the vapor become as it cools?','It condenses into clouds.','Say "...condenses into clouds..."']],
 [['wind*','blow*','carr*','mov*','gravit*','fall*'],'You explained how it gets over land and falls. Excellent!',['How does the cloud get over land, and what makes the rain come down?','Wind carries it inland and gravity pulls the rain down.','Say "...wind carries it over land and gravity pulls the rain down."']]],
 'The Sun evaporates ocean water, the vapor cools and condenses into clouds, wind carries the clouds over land, and gravity pulls the rain down.','Ocean water becomes rain over land when...'),
SQ('wj3','water','Why does a cloud over the mountains drop snow instead of rain?',[
 [['cold*','freez*','below','0','zero','temperature'],'You mentioned the temperature. Good!',['What is the temperature like high in the mountains?','It is below freezing.','Say "...it is below freezing..."']],
 [['ice','crystal*','frozen','snow*'],'You said the water freezes into ice. Great!',['What does cloud water turn into below freezing?','Ice crystals.','Say "...the water freezes into ice crystals."']]],
 'High in the mountains it is below freezing, so the cloud water freezes into ice crystals that fall as snow.','The cloud drops snow because...')
);
