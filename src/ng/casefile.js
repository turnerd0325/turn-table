/* ---- src/ng/casefile.js ---- */
/* ================= CASE FILES: SCIENCE MYSTERY LAB (SEP-7 argument from evidence, SEP-4 data) =================
   Each level is a crime-scene style science mystery. Inspect the scene, log observations,
   then build a Claim-Evidence-Reasoning case in the Field Notebook. Two clues in every scene are
   red herrings: true observations that did NOT cause the result. Citing one, missing a key clue,
   or picking a misconception claim gets a specific investigator debrief, never a dead end.
   Case 1: The Wilted Hydroponics Bed (osmosis, MS-LS1-2 / LS1-3)
   Case 2: The Tarnished Silver Artifact (chemical reactions, MS-PS1-2 / PS1-5)
   Cases 3-8: Crushed Bottle (PS1-4), Vanishing Creek (ESS2-4), One-Sided Crater (PS2-2),
   Cold Compost (LS2-3), Fading Seedlings (LS1-6), Dark Hallway (PS2-3)
   Cases 1-2 have 3 ranks each (Field Apprentice, Lead Investigator, Forensic Master); cases 3-8 have one.
   Load after shell.js. Needs casefile.css. */

SUBJ_GAMES.life.push('casefile');SUBJ_OF.casefile='life';
Object.assign(ART.P,{case:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18"/><circle cx="12" cy="12" r="1.6"/>'});

/* ---------- clue art (drawn at 0,0, about 60 x 60) ---------- */
const CF_ART={
  meter:(c)=>`<rect x="-16" y="-26" width="32" height="46" rx="6" fill="#2b3346" stroke="#121826" stroke-width="2"/><rect x="-11" y="-20" width="22" height="13" rx="2" fill="#bff3d8"/><text x="0" y="-10" text-anchor="middle" font-size="9" font-weight="900" fill="#0d5a36" font-family="monospace">${c||'6.2'}</text><circle cx="0" cy="6" r="5" fill="#e8833a"/><path d="M0 20v18" stroke="#9aa7b4" stroke-width="3"/>`,
  scope:()=>`<rect x="-22" y="16" width="44" height="7" rx="3" fill="#3a4258"/><path d="M-8 16V-2l10-18 8 4-10 18v14z" fill="#5a6a8a" stroke="#28304a" stroke-width="1.5"/><rect x="-14" y="2" width="28" height="4" fill="#c9d2ee"/><circle cx="7" cy="-19" r="4" fill="#1e8c74"/>`,
  ruler:()=>`<rect x="-6" y="-30" width="12" height="56" rx="2" fill="#f4b942" stroke="#8a6512"/>${[...Array(7)].map((_,i)=>`<path d="M-6 ${-24+i*8}h5" stroke="#5a4210"/>`).join('')}`,
  bag:()=>`<path d="M-18 -20h36l4 40h-44z" fill="#e9edf5" stroke="#6a7590" stroke-width="2"/><rect x="-12" y="-6" width="24" height="14" rx="2" fill="#e8833a"/><text x="0" y="4" text-anchor="middle" font-size="7" font-weight="900" fill="#fff">SALT</text><text x="0" y="-11" text-anchor="middle" font-size="6" fill="#28304a">FERT 20-20</text>`,
  clip:()=>`<rect x="-17" y="-24" width="34" height="46" rx="3" fill="#c98a3a" stroke="#6b4015" stroke-width="1.5"/><rect x="-13" y="-18" width="26" height="36" fill="#fff"/><rect x="-6" y="-27" width="12" height="6" rx="2" fill="#7a8399"/>${[0,1,2,3].map(i=>`<path d="M-9 ${-11+i*7}h18" stroke="#9aa7b4" stroke-width="1.5"/>`).join('')}`,
  lamp:()=>`<path d="M-20 -14h40l-8 14h-24z" fill="#3a4258"/><ellipse cx="0" cy="2" rx="12" ry="4" fill="#fff6c2"/><path d="M-14 6l-8 22M14 6l8 22" stroke="#ffe27a" stroke-width="2" opacity=".6" class="cfflick"/>`,
  cup:()=>`<path d="M-6 -4h12v14c0 5-12 5-12 0z" fill="#fff" stroke="#6a7590" stroke-width="1.5"/><path d="M6 0h3a3 3 0 0 1 0 7H6" fill="none" stroke="#6a7590" stroke-width="1.5"/><ellipse cx="-2" cy="20" rx="16" ry="4" fill="#6b4015" opacity=".55"/>`,
  tank:(c)=>`<rect x="-20" y="-24" width="40" height="46" rx="5" fill="#cfe9ff" stroke="#2f6bc0" stroke-width="2"/><rect x="-20" y="-6" width="40" height="28" rx="0" fill="#7fc4ff" opacity=".7"/><text x="0" y="-12" text-anchor="middle" font-size="8" font-weight="900" fill="#12283b">${c||'TANK'}</text>`,
  thermo:()=>`<rect x="-4" y="-28" width="8" height="44" rx="4" fill="#fff" stroke="#6a7590" stroke-width="1.5"/><rect x="-2" y="-8" width="4" height="22" fill="#e04a3a"/><circle cx="0" cy="18" r="7" fill="#e04a3a" stroke="#6a7590" stroke-width="1.5"/>`,
  door:()=>`<rect x="-16" y="-30" width="32" height="56" rx="2" fill="#8a5a2a" stroke="#4a2a10" stroke-width="2"/><circle cx="9" cy="0" r="2.5" fill="#f4b942"/><rect x="-10" y="-24" width="20" height="14" fill="#cfe9ff"/>`,
  scale:(c)=>`<rect x="-24" y="4" width="48" height="16" rx="4" fill="#dfe6f3" stroke="#6a7590" stroke-width="1.5"/><rect x="-14" y="8" width="28" height="8" rx="1" fill="#bff3d8"/><text x="0" y="15" text-anchor="middle" font-size="7" font-weight="900" fill="#0d5a36" font-family="monospace">${c||'0.00 g'}</text><rect x="-20" y="-1" width="40" height="5" rx="2" fill="#9aa7b4"/>`,
  chart:()=>`<rect x="-22" y="-20" width="44" height="38" rx="3" fill="#fff" stroke="#12283b" stroke-width="1.5"/><path d="M-16 -12v24h32" stroke="#12283b" fill="none"/><path d="M-14 -8 -6 -2 2 6 10 8 14 0" stroke="#e8833a" stroke-width="2" fill="none"/>`,
  band:()=>`<ellipse cx="0" cy="0" rx="16" ry="9" fill="none" stroke="#c2410c" stroke-width="4"/><rect x="-14" y="8" width="28" height="12" rx="2" fill="#fff" stroke="#6a7590"/><text x="0" y="17" text-anchor="middle" font-size="6" fill="#28304a">TAG 14B</text>`,
  felt:(c)=>`<rect x="-24" y="-10" width="48" height="22" rx="3" fill="${c||'#6a3a5a'}" stroke="#2a1020" stroke-width="1.5"/>${[0,1,2,3,4].map(i=>`<path d="M${-20+i*10} -6l4 14" stroke="#fff" stroke-opacity=".15"/>`).join('')}`,
  strip:(c)=>`<rect x="-5" y="-26" width="10" height="44" rx="2" fill="#fff" stroke="#6a7590"/><rect x="-5" y="-6" width="10" height="16" fill="${c||'#7a4a1a'}"/>`,
  print:()=>`<path d="M0 -14c-8 0-12 6-12 14s4 14 12 14 12-6 12-14-4-14-12-14zm0 5c-5 0-8 4-8 9s3 9 8 9 8-4 8-9-3-9-8-9zm0 5c-2 0-4 2-4 4s2 4 4 4" fill="none" stroke="#7a8399" stroke-width="1.6"/>`,
  book:()=>`<rect x="-20" y="-14" width="40" height="28" rx="2" fill="#12283b"/><rect x="-17" y="-11" width="34" height="22" fill="#f6f1e4"/><path d="M0 -11v22" stroke="#9aa7b4"/><text x="-8" y="2" text-anchor="middle" font-size="5" fill="#12283b">GUARD</text><text x="8" y="2" text-anchor="middle" font-size="5" fill="#12283b">LOG</text>`,
  window:()=>`<rect x="-22" y="-28" width="44" height="50" rx="2" fill="#bfe6ff" stroke="#e9edf5" stroke-width="4"/><path d="M0 -28v50M-22 -3h44" stroke="#e9edf5" stroke-width="3"/><circle cx="12" cy="-16" r="5" fill="#ffe27a"/>`
};

/* ---------- scenes ---------- */
function cfGreenhouse(L){
  const bed=(x,state,label)=>{const wilt=state==='wilt';let p='';
    for(let i=0;i<5;i++){const cx=x+22+i*30;
      p+=wilt?`<g transform="translate(${cx} 238)"><path d="M0 0c-3-14 0-22 2-26" stroke="#5a7a2a" stroke-width="3" fill="none"/><path d="M2-26c-14 2-20 14-18 24C-6-4 0-14 2-26z" fill="#a8b44a"/><path d="M2-26c12 6 16 18 12 26C6-4 2-14 2-26z" fill="#93a03a"/></g>`
          :`<g transform="translate(${cx} 238)"><path d="M0 0v-30" stroke="#2f7a2a" stroke-width="3"/><ellipse cx="-9" cy="-30" rx="12" ry="8" fill="#3fbf5a" transform="rotate(-30 -9 -30)"/><ellipse cx="9" cy="-32" rx="12" ry="8" fill="#2fa84a" transform="rotate(30 9 -32)"/><ellipse cx="0" cy="-40" rx="9" ry="11" fill="#52d16a"/></g>`;}
    return `<g><rect x="${x}" y="238" width="170" height="30" rx="5" fill="#e9edf5" stroke="#6a7590" stroke-width="2"/><rect x="${x+4}" y="242" width="162" height="10" fill="${state==='wilt'?'#bfd9ee':'#7fc4ff'}" opacity=".9"/>${p}
      <rect x="${x+50}" y="276" width="70" height="20" rx="10" fill="#12283b"/><text x="${x+85}" y="290" text-anchor="middle" font-size="12" font-weight="900" fill="#fff" font-family="Fredoka,system-ui">${label}</text></g>`;};
  let t=`<defs><linearGradient id="cfSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e3f4ef"/><stop offset="1" stop-color="#cfe2dc"/></linearGradient></defs>
  <rect width="720" height="420" fill="url(#cfSky)"/>
  ${[...Array(9)].map((_,i)=>`<path d="M${i*90} 0V420" stroke="#fff" stroke-width="5" opacity=".7"/>`).join('')}
  <path d="M0 90L360 10 720 90" stroke="#fff" stroke-width="6" fill="none" opacity=".8"/>
  <rect y="300" width="720" height="120" fill="#9aa7b4"/><rect y="300" width="720" height="6" fill="#7a8399"/>
  ${[...Array(12)].map((_,i)=>`<path d="M${i*64} 306l-30 114" stroke="#8a95a8" stroke-width="2"/>`).join('')}`;
  L.beds.forEach((b,i)=>{t+=bed(40+i*(L.beds.length===3?225:330),b[0],b[1]);});
  return t;
}
function cfMuseum(L){
  const cupSvg=(x,dark)=>`<g transform="translate(${x} 200)"><path d="M-24 -40h48c0 30-10 44-24 46-14-2-24-16-24-46z" fill="${dark?'url(#cfTarn)':'url(#cfSilver)'}" stroke="${dark?'#2a2a30':'#7a8399'}" stroke-width="2"/><rect x="-4" y="6" width="8" height="16" fill="${dark?'#3a3a42':'#aeb6c8'}"/><ellipse cx="0" cy="24" rx="18" ry="5" fill="${dark?'#2a2a30':'#aeb6c8'}"/>${dark?'':'<path d="M-14 -34c0 18 4 28 8 32" stroke="#fff" stroke-width="3" opacity=".8" fill="none"/>'}</g>`;
  const box=(x,dark,label)=>`<g><rect x="${x}" y="120" width="190" height="130" rx="4" fill="#dfefff" fill-opacity=".35" stroke="#c9d2ee" stroke-width="3"/><path d="M${x+10} 130l40 110" stroke="#fff" stroke-width="5" opacity=".35"/>
    <rect x="${x-10}" y="250" width="210" height="80" fill="#3a2a20"/><rect x="${x-10}" y="250" width="210" height="8" fill="#5a4030"/>${cupSvg(x+95,dark)}
    <rect x="${x+60}" y="296" width="90" height="20" rx="10" fill="#f4b942"/><text x="${x+105}" y="310" text-anchor="middle" font-size="11" font-weight="900" fill="#12283b" font-family="Fredoka,system-ui">${label}</text></g>`;
  let t=`<defs><linearGradient id="cfWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d3550"/><stop offset="1" stop-color="#12283b"/></linearGradient>
  <linearGradient id="cfSilver" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6f8fd"/><stop offset=".5" stop-color="#aeb6c8"/><stop offset="1" stop-color="#e9edf5"/></linearGradient>
  <linearGradient id="cfTarn" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5a4a52"/><stop offset=".5" stop-color="#1f1a22"/><stop offset="1" stop-color="#3a2e3a"/></linearGradient>
  <radialGradient id="cfSpot" cx=".5" cy="0" r="1"><stop offset="0" stop-color="#fff6c2" stop-opacity=".45"/><stop offset="1" stop-color="#fff6c2" stop-opacity="0"/></radialGradient></defs>
  <rect width="720" height="420" fill="url(#cfWall)"/><rect y="330" width="720" height="90" fill="#4a3426"/>
  ${[...Array(10)].map((_,i)=>`<path d="M${i*80} 330l-20 90" stroke="#3a281c" stroke-width="2"/>`).join('')}`;
  L.cases.forEach((c,i)=>{const x=70+i*360;t+=`<path d="M${x+95} 0L${x-20} 330H${x+210}z" fill="url(#cfSpot)"/>`+box(x,c[0]==='dark',c[1]);});
  return t;
}

/* ---------- levels ---------- */
const CFL=(o)=>o;
const CF_LEVELS=[
  /* ===== CASE 1: THE WILTED HYDROPONICS BED ===== */
  CFL({name:'Case 1-A · The Wilted Bed',case:1,rank:'Field Apprentice',std:'MS-LS1-2',scene:'green',beds:[['wilt','BED A'],['ok','BED B']],
    story:'Monday morning at the school greenhouse. Every lettuce plant in Bed A has gone limp. Bed B, right next to it, looks perfect. What happened?',
    intro:'**Tap the pins** to inspect each clue. Some clues explain the mystery. Some are **red herrings**: true, but they did not cause it.',
    clues:[
      {id:'ec',x:150,y:190,art:'meter',arg:'6.2',name:'Salt meter, Bed A',obs:'The dissolved-salt meter in Bed A reads **6.2**. The healthy range for lettuce is about **1.2 to 1.8**. Bed B reads 1.6.',key:1},
      {id:'bag',x:420,y:340,art:'bag',name:'Empty fertilizer bag',obs:'An empty bag of salt-based fertilizer is in the trash. The volunteer log says a **whole bag** went into Bed A on Friday. The label says to use one scoop.',key:1},
      {id:'slide',x:620,y:350,art:'scope',name:'Microscope slide, Bed A leaf',obs:'Under the microscope, the Bed A leaf cells look shrunken. The **cell membrane has pulled away** from the cell wall, leaving gaps.',key:1},
      {id:'level',x:80,y:350,art:'ruler',name:'Water level gauge',obs:'Both beds are **full of water** to the same mark. The roots of Bed A are sitting in plenty of liquid.',key:1},
      {id:'lamp',x:540,y:110,art:'lamp',name:'Flickering grow light',obs:'The grow light above **Bed B** flickers on and off.',herring:1,why:'The flickering light is over Bed B, the HEALTHY bed. It cannot explain why Bed A wilted.'},
      {id:'mug',x:300,y:340,art:'cup',name:'Spilled coffee',obs:'Someone spilled a cup of coffee on the floor between the beds.',herring:1,why:'The coffee spilled on the floor, not into either bed. It never touched the plants.'}],
    claims:[['osm','The extra salt in Bed A pulled water OUT of the plant cells, so the plants wilted.'],['dry','Bed A was skipped at watering time, so its soil dried out and the plants wilted.'],['light','The flickering lamp over Bed A stressed the plants all night, and they wilted.'],['sick','A root disease spread through Bed A overnight, blocking the roots so the plants could not drink and wilted.']],
    claim:'osm',
    mis:{dry:'Check the water gauge again. Bed A is FULL of water, so "not enough water" does not fit the evidence. Water is there, but it is not getting INTO the cells.',light:'The flickering light is over Bed B, and Bed B is healthy. A cause has to be present where the effect happened.',sick:'No clue points to a disease. A good claim has to come from the evidence you found, not from a guess.'},
    reasons:[['r1','Water crosses a membrane toward the saltier side, so salty soil pulls water out of root cells.'],['r2','Salt is a plant nutrient, so extra salt should help growth. Something else must have wilted the plants.'],['r3','Plants droop whenever something is spilled near them, because spills change the air around the leaves.']],
    reason:'r1',
    recon:'osm',fact:'Farmers call this "fertilizer burn." Too much fertilizer makes the water around roots saltier than the water inside the cells, so osmosis moves water out of the plant.',
    clue:'Two beds, same water level. What is different about the WATER in Bed A?'}),
  CFL({name:'Case 1-B · The Second Tank',case:1,rank:'Lead Investigator',std:'MS-LS1-2',scene:'green',beds:[['wilt','BED A'],['ok','BED C']],
    story:'The beds were flushed and replanted. Two weeks later Bed A is wilting again, but nobody added extra fertilizer this time. Bed C is fine. Both beds get the same light and the same temperature.',
    intro:'Lead Investigator rank: two setups. Find the **one variable** that is different between them.',
    clues:[
      {id:'tank',x:160,y:170,art:'tank',arg:'TANK 2',name:'Refill tank for Bed A',obs:'Bed A is refilled from **Tank 2**. Tank 2 is filled from the hose near the road, where workers spread **road salt** all winter.',key:1},
      {id:'ec2',x:620,y:350,art:'meter',arg:'5.8',name:'Salt test of both tanks',obs:'Salt meter: **Tank 2 (Bed A) reads 5.8**. **Tank 1 (Bed C) reads 1.5**.',key:1},
      {id:'therm',x:360,y:150,art:'thermo',name:'Thermometers',obs:'Both beds read **22 °C** all week.',key:1,ctrl:1},
      {id:'slide2',x:80,y:350,art:'scope',name:'Root hair slide, Bed A',obs:'Bed A root hair cells look **shriveled**, like a grape turning into a raisin.',key:1},
      {id:'door',x:470,y:150,art:'door',name:'Bed A is near the door',obs:'Bed A sits closer to the greenhouse door. The door was opened 4 times this week.',herring:1,why:'The thermometers show both beds stayed at 22 °C. Opening the door did not change Bed A\'s conditions, so it is not the variable that matters.'},
      {id:'tag',x:330,y:345,art:'clip',name:'Seed packet labels',obs:'Bed C seeds came from a packet labeled "organic." Bed A seeds came from a plain packet. Both grew well for the first week.',herring:1,why:'Both beds grew well at first, so the seeds were fine. The wilting started after the refill water changed.'}],
    claims:[['osm','Road salt in Bed A’s refill water pulled water out of its root cells.'],['seed','Bed A was planted with weaker, non-organic seeds that could not handle stress.'],['cold','Cold drafts from the door chilled Bed A’s roots, so the plants drooped.'],['salt-in','Salt soaked into the cells and filled them up until the cells burst open.']],
    claim:'osm',
    mis:{seed:'Both beds grew well for a week, so the seeds were healthy. Look for what changed AFTER that.',cold:'The thermometers rule this out. Both beds stayed at 22 °C.','salt-in':'Look at the slide: the cells are SHRIVELED, not swollen. Water left the cells. Cells burst when water rushes IN, not out.'},
    reasons:[['r1','Only the salt in the refill water differs. Water moves toward the saltier side, so the root cells lost water.'],['r2','Dissolved salt makes water heavier, so the heavy water pressed down on the roots and crushed the cells.'],['r3','The bed nearest the door always wilts first, because moving air from the hallway dries out plant leaves faster than anything else can.']],
    reason:'r1',recon:'osm',
    fact:'Road salt runoff is a real problem for farms, streams and gardens near highways. The same osmosis that wilts lettuce can harm freshwater animals.',
    clue:'Temperature and light are the same. What else goes into each bed?'}),
  CFL({name:'Case 1-C · The Overnight Recovery',case:1,rank:'Forensic Master',std:'MS-LS1-2 · LS1-3',scene:'green',beds:[['wilt','BED A'],['ok','BED D'],['wilt','BED E']],
    story:'A science class ran a test. At 8 AM they moved Bed A plants into fresh water and left Bed E in salty water. Bed D stayed in normal water as a control. They weighed one plant from each bed every 2 hours.',
    intro:'Forensic Master rank: read the **data over time**. Rates matter.',
    clues:[
      {id:'graph',x:360,y:150,art:'chart',name:'Plant mass over 12 hours',obs:'chart',key:1},
      {id:'scale',x:120,y:350,art:'scale',arg:'+19 g',name:'Bed A plant on the scale',obs:'Bed A plant: **74 g at 8 AM → 93 g at 8 PM** after moving to fresh water. The leaves stood back up.',key:1},
      {id:'scale2',x:620,y:350,art:'scale',arg:'−9 g',name:'Bed E plant on the scale',obs:'Bed E plant stayed in salty water: **72 g → 63 g**. It kept wilting.',key:1},
      {id:'ctrl',x:400,y:350,art:'scale',arg:'±0 g',name:'Bed D control plant',obs:'Bed D (normal water): about **95 g** all day.',key:1,ctrl:1},
      {id:'lamp2',x:600,y:100,art:'lamp',name:'Lights on a timer',obs:'All the grow lights switched on at 6 AM and off at 10 PM for every bed.',herring:1,why:'Every bed got the same light schedule, so light cannot explain why only Bed A gained mass.'},
      {id:'bugs',x:80,y:150,art:'clip',name:'Pest report',obs:'A student spotted one aphid on a Bed D leaf.',herring:1,why:'One aphid on the control bed did not change its mass. It has nothing to do with Bed A or Bed E.'}],
    claims:[['osm','Osmosis works both ways: fresh water moved back INTO Bed A’s cells, while salty Bed E kept losing water.'],['grow','Bed A grew 19 g of brand-new leaves overnight, so its mass went up while Bed E did nothing.'],['dead','Wilted plants are already dead, so the scale readings must be wrong for both beds.'],['light','The timed lights over Bed A turned on early, and that extra light energy turned into new mass inside the plants.']],
    claim:'osm',
    mis:{grow:'Growing 19 g of new leaf in 12 hours would be far too fast for lettuce. The leaves "stood back up." What could refill existing cells that quickly?',dead:'The data shows Bed A gaining mass and standing back up. A dead plant could not do that. Trust the data over the assumption.',light:'All beds had the same light schedule. Only the water was changed, so look at the water.'},
    reasons:[['r1','Water moves toward more salt: fresh water outside flowed in (mass up), salty water flowed out.'],['r2','Plants take in mass from light, so the bed that got the most light during the night gained the most mass.'],['r3','Salt water is heavier than fresh water, so Bed E got lighter as heavy salt water drained away from it.']],
    reason:'r1',recon:'osm2',
    data:[{name:'Bed A (fresh)',color:'#1e8c74',vals:[.37,.48,.6,.7,.78,.84,.86]},{name:'Bed D (control)',color:'#12283b',vals:[.83,.83,.84,.83,.83,.84,.83]},{name:'Bed E (salty)',color:'#e8833a',vals:[.33,.3,.27,.24,.21,.19,.17]}],
    fact:'Cells keep their shape because of water pressure inside them, called turgor. Restore the water and a wilted plant can perk back up within hours.',
    clue:'Compare all three lines. Which one changed direction, and what was different about its water?'}),
  /* ===== CASE 2: THE TARNISHED SILVER ARTIFACT ===== */
  CFL({name:'Case 2-A · The Black Cup',case:2,rank:'Field Apprentice',std:'MS-PS1-2',scene:'museum',cases:[['dark','CASE 14B'],['shiny','CASE 15']],
    story:'The museum\'s 200-year-old silver cup in Case 14B has turned black in a month. An identical silver cup in Case 15 is still shiny. Was it vandalism?',
    intro:'**Tap the pins** to inspect. Decide: is the black coating a NEW substance, or something sitting on top?',
    clues:[
      {id:'band',x:250,y:160,art:'band',name:'Rubber bands in Case 14B',obs:'New labels in Case 14B are held on with **rubber bands**. Rubber bands give off sulfur gases. Case 15 has no rubber bands.',key:1},
      {id:'wipe',x:165,y:350,art:'clip',name:'Wipe test',obs:'A damp cloth does **not** remove the black coating. The coating is brittle and is not shiny like metal. It has **different properties** from silver.',key:1},
      {id:'strip',x:560,y:160,art:'strip',arg:'#4a2a10',name:'Sulfur test strip',obs:'A lead-acetate test strip left in Case 14B for one day turned **dark brown**. That means sulfur gas is in the air. A strip in Case 15 stayed white.',key:1},
      {id:'same',x:470,y:350,art:'thermo',name:'Case conditions',obs:'Both cases are the same temperature (20 °C) and humidity (45%).',key:1,ctrl:1},
      {id:'print',x:90,y:110,art:'print',name:'Fingerprints on the glass',obs:'There are visitor fingerprints on the **outside** of Case 14B\'s glass.',herring:1,why:'The prints are on the OUTSIDE of the glass. Nobody touched the cup, so the prints cannot explain the coating.'},
      {id:'light',x:650,y:60,art:'lamp',name:'Bright spotlight',obs:'A bright LED spotlight shines on both cases.',herring:1,why:'Both cases get the same light, but only one cup turned black. Light is not the variable.'}],
    claims:[['rx','Silver reacted with sulfur gas from the rubber bands, forming a NEW black solid.'],['dirt','Dust and grime from the storage room built up into a dark layer on the cup.'],['paint','Someone brushed a thin coat of black paint over the cup while it was stored.'],['melt','The hot spotlight heated the silver until its surface burned and turned black.']],
    claim:'rx',
    mis:{dirt:'Dust would wipe off. The wipe test shows the coating stays put and has new properties. That points to a new substance.',paint:'There is no sign anyone opened the case. The fingerprints are on the outside. And only the case with rubber bands has the coating.',melt:'Both cups are under the same light, and silver melts at about 962 °C. The case is at 20 °C.'},
    reasons:[['r1','A reaction makes a new substance with new properties. The black coating formed only where sulfur gas was.'],['r2','All metals slowly turn black as they get old, so the cup is simply showing its age like any metal would.'],['r3','Rubber is black, and its color slowly rubs off onto anything stored near it for a long time, so the cup took on that dark color.']],
    reason:'r1',recon:'tarnish',
    fact:'Tarnish on silver is silver sulfide, Ag₂S. Museums ban rubber bands and wool felt near silver for this exact reason.',
    clue:'What is in Case 14B that is NOT in Case 15?'}),
  CFL({name:'Case 2-B · Two Linings',case:2,rank:'Lead Investigator',std:'MS-PS1-2',scene:'museum',cases:[['dark','CASE 21'],['shiny','CASE 22']],
    story:'The rubber bands are gone. Now a cup in Case 21 is tarnishing, while Case 22 is fine. The two cases were built the same week with different cloth linings.',
    intro:'Lead Investigator rank: two setups, many differences listed. Only **one** is the cause.',
    clues:[
      {id:'wool',x:165,y:270,art:'felt',arg:'#6a3a5a',name:'Case 21 lining',obs:'Case 21 is lined with **wool felt**. Wool contains sulfur atoms, and it slowly gives off sulfur gases.',key:1},
      {id:'cotton',x:525,y:270,art:'felt',arg:'#e9edf5',name:'Case 22 lining',obs:'Case 22 is lined with **sulfur-free cotton** cloth.',key:1},
      {id:'strip2',x:300,y:160,art:'strip',arg:'#4a2a10',name:'Sulfur strips in both cases',obs:'Test strip in Case 21: **brown** (sulfur gas). Test strip in Case 22: **white**.',key:1},
      {id:'rh',x:400,y:160,art:'thermo',name:'Humidity and temperature',obs:'Both cases: 20 °C and 45% humidity.',key:1,ctrl:1},
      {id:'guard',x:620,y:370,art:'book',name:'Guard log',obs:'The guard log shows **Case 22** had more visitors this month.',herring:1,why:'More visitors walked past Case 22, the shiny one. Visitors cannot reach inside the glass, and the busier case is the one that did NOT tarnish.'},
      {id:'win',x:640,y:70,art:'window',name:'Window',obs:'Case 21 is a few steps closer to a window.',herring:1,why:'The temperature and humidity readings are the same in both cases, so the window did not change Case 21\'s conditions.'}],
    claims:[['rx','Sulfur gas from the wool lining reacted with the silver in Case 21, forming black silver sulfide.'],['visit','Moisture from crowds of visitors breathing on the glass of Case 21 every day slowly tarnished the silver cup.'],['sun','Afternoon sunlight from the window heated Case 21 and darkened the silver.'],['wool-stain','Purple dye rubbed off the wool lining and stained the cup a very dark color.']],
    claim:'rx',
    mis:{visit:'Case 22 had MORE visitors and stayed shiny. If visitors caused it, Case 22 would be worse.',sun:'The readings show the window did not change conditions in Case 21. Tarnish also forms in total darkness.','wool-stain':'A dye stain would be purple and would come off with a conservator\'s cleaner. The test strips show a GAS in the air, not a rubbed-off stain.'},
    reasons:[['r1','Only the lining changes. Wool gives off sulfur, and silver plus sulfur forms a new black solid.'],['r2','Wool keeps things warm, and warmth always tarnishes metal, so the warmest case tarnished first.'],['r3','The case with the most visitors should tarnish first, because people bring dust and moisture with them.']],
    reason:'r1',recon:'tarnish',
    fact:'Scientists call the thing they change the independent variable. Keeping temperature and humidity the same is what makes the lining comparison fair.',
    clue:'Which difference between the cases shows up in the sulfur strips too?'}),
  CFL({name:'Case 2-C · The Heavier Cup',case:2,rank:'Forensic Master',std:'MS-PS1-2 · PS1-5',scene:'museum',cases:[['dark','CASE 21'],['shiny','CONTROL']],
    story:'A conservator weighed the tarnishing cup every week. The cup got heavier, even though nothing was added to the case. A visitor says "the museum is lying, mass can\'t appear from nowhere." Who is right?',
    intro:'Forensic Master rank: use the **mass data**. Atoms are never created or destroyed.',
    clues:[
      {id:'graph2',x:360,y:110,art:'chart',name:'Cup mass over 6 weeks',obs:'chart',key:1},
      {id:'sc1',x:170,y:360,art:'scale',arg:'250.04',name:'Tarnished cup on the scale',obs:'Week 0: **250.00 g**. Week 6: **250.04 g**. The coating grew a little every week.',key:1},
      {id:'sc2',x:540,y:360,art:'scale',arg:'198.00',name:'Control cup (sealed bag)',obs:'A control cup sealed in a sulfur-free bag stayed at **198.00 g** for all 6 weeks.',key:1,ctrl:1},
      {id:'strip3',x:270,y:160,art:'strip',arg:'#4a2a10',name:'Air test',obs:'The air in Case 21 still contains **sulfur gas**, and the gas level near the cup dropped as the coating grew.',key:1},
      {id:'dust',x:640,y:60,art:'print',name:'Dust on the shelf',obs:'A thin layer of dust is on the shelf outside the case.',herring:1,why:'The dust is OUTSIDE the case and the cup sits inside sealed glass. Dust is not the extra mass.'},
      {id:'light3',x:80,y:60,art:'lamp',name:'Light hours',obs:'The case spotlight was on for 60 hours a week.',herring:1,why:'Light is energy, not matter. Light shining on the cup cannot add grams of mass.'}],
    claims:[['cons','Sulfur atoms from the air bonded to the silver, adding a tiny bit of mass.'],['create','The reaction created brand-new matter out of nothing, so the cup got heavier.'],['lie','The scale must be broken, because mass can never change for any reason.'],['light','The cup absorbed light from the display lamps, and that light added weight.']],
    claim:'cons',
    mis:{create:'In a chemical reaction atoms are rearranged, never created. The air test shows sulfur gas going DOWN while the cup goes UP. Where did those atoms go?',lie:'The control cup on the same scale stayed at exactly 198.00 g. The scale works. Only the cup exposed to sulfur changed.',light:'Light is energy, not matter. The control cup got light too and stayed the same.'},
    reasons:[['r1','Atoms are conserved. Sulfur atoms left the air and bonded to the silver, so the cup gained what the air lost.'],['r2','Chemical reactions always make things heavier, because reactions add new atoms to whatever reacts.'],['r3','Old objects naturally gain mass as they age, because they slowly collect a little more matter from their surroundings every single year.']],
    reason:'r1',recon:'mass',
    data:[{name:'Tarnished cup',color:'#e8833a',vals:[.1,.25,.4,.55,.7,.82,.9]},{name:'Sulfur gas in case',color:'#1e8c74',vals:[.9,.78,.65,.52,.4,.3,.22],dash:1},{name:'Control cup',color:'#12283b',vals:[.5,.5,.5,.5,.5,.5,.5]}],
    fact:'This is the law of conservation of mass. If you could weigh the cup AND every gas molecule in the sealed case, the total would never change.',
    clue:'Two lines move in opposite directions. What does that tell you about where the atoms went?'}),
  /* ===== CASE 3: THE CRUSHED SAMPLING BOTTLE ===== */
  CFL({name:'Case 3 · The Crushed Bottle',case:3,title:'The Crushed Sampling Bottle',rank:'Lead Investigator',std:'MS-PS1-4',scene:'lab',prop:'bottle',
    story:'A field team sealed an empty plastic sample bottle on a hot afternoon and packed it in a cooler of ice overnight. In the morning the bottle was crushed inward. Nobody touched it.',
    intro:'Think about the **air particles** inside the bottle. What changed overnight?',
    clues:[
      {id:'temp',x:120,y:150,art:'thermo',name:'Temperature log',obs:'The air was **31 °C** when the bottle was sealed. The cooler was **2 °C** by morning.',key:1},
      {id:'mass',x:600,y:330,art:'scale',arg:'21.0 g',name:'Bottle mass',obs:'The sealed bottle weighed **21.0 g** before and **21.0 g** after. No air got in or out.',key:1},
      {id:'leak',x:470,y:150,art:'tank',arg:'TEST',name:'Bubble leak test',obs:'Held under water and squeezed, the bottle gives off **no bubbles**. There is no hole. The cap is sealed tight.',key:1},
      {id:'open',x:250,y:330,art:'clip',name:'Open-cap bottle',obs:'A second bottle left in the same cooler **with its cap off** is not crushed at all.',key:1,ctrl:1},
      {id:'label',x:360,y:80,art:'band',name:'"Recycled plastic" label',obs:'The crushed bottle is made of recycled plastic. So is the open-cap bottle.',herring:1,why:'Both bottles are the same recycled plastic, and only the sealed one was crushed. The plastic type is not the variable.'},
      {id:'ice',x:650,y:90,art:'cup',name:'Melted ice water',obs:'Some ice melted into a puddle at the bottom of the cooler.',herring:1,why:'The puddle never got inside the sealed bottle (the mass did not change). Melted ice did not push the bottle in.'}],
    claims:[['gas','Cooling slowed the air particles inside, so they pushed less, and outside air crushed the bottle.'],['leak','Air slowly leaked out through a tiny hole in the cap during the night, so the empty bottle caved in on itself.'],['shrink','Cold plastic always shrinks and crumples by itself, no matter what is inside.'],['ice','The bag of ice sitting on top of the bottle was heavy enough to crush it flat.']],
    claim:'gas',
    mis:{leak:'The bubble test found no hole, and the mass did not change. The same amount of air is still inside.',shrink:'The open-cap bottle is the same plastic in the same cold, and it is fine. Something about being SEALED matters.',ice:'The open-cap bottle had the same ice around it and was not crushed.'},
    reasons:[['r1','Cooled gas particles slow down and hit the walls less, so outside air pushes the walls in.'],['r2','Cold air weighs more than warm air, so the heavy cold air inside pulled the bottle walls down flat.'],['r3','Plastic bottles always crush after a night in the cooler, because plastic gets weaker the longer it sits.']],
    reason:'r1',steps:['31 °C: fast air particles push hard on the walls','2 °C: the same particles slow down and push less','Outside air pressure wins, and the bottle caves in'],
    fact:'Warm the crushed bottle back up and it pops out again. The particles speed up and push the walls back out.',
    clue:'The sealed bottle and the open bottle had the same cold. What is different about the air inside them?'}),
  /* ===== CASE 4: THE VANISHING CREEK ===== */
  CFL({name:'Case 4 · The Vanishing Creek',case:4,title:'The Vanishing Creek',rank:'Lead Investigator',std:'MS-ESS2-4 · ESS2-2',scene:'creek',
    story:'Hikers report that Miller Creek flows strongly, then disappears into the ground halfway down the valley. Two kilometers downhill, a cold spring bubbles out of a hillside.',
    intro:'Water does not vanish. Follow where it **goes**.',
    clues:[
      {id:'map',x:110,y:110,art:'clip',name:'Geology map',obs:'The valley floor is **limestone** bedrock. Limestone is made of calcium carbonate.',key:1},
      {id:'fizz',x:300,y:330,art:'cup',name:'Vinegar test on the rock',obs:'A drop of weak acid on the creek-bed rock **fizzes**. That is calcium carbonate reacting: it is limestone.',key:1},
      {id:'sink',x:480,y:300,art:'print',name:'Sinkhole',obs:'Right where the creek vanishes there is a **sinkhole** and wide cracks in the rock. You can hear water running below.',key:1},
      {id:'dye',x:640,y:200,art:'tank',arg:'DYE',name:'Dye tracer test',obs:'Harmless green dye poured into the creek upstream showed up in the **downhill spring 20 hours later**.',key:1},
      {id:'rain',x:300,y:100,art:'chart',name:'Rainfall record',obs:'Rainfall this year has been **normal**. The creek upstream is full.',key:1,ctrl:1},
      {id:'beaver',x:80,y:330,art:'print',name:'Beaver tracks',obs:'There are beaver tracks in the mud upstream.',herring:1,why:'No dam was found, and the dye made it all the way to the spring. Beavers did not stop the water.'},
      {id:'sign',x:600,y:80,art:'book',name:'New "For Sale" sign',obs:'A farm near the creek has a new for-sale sign.',herring:1,why:'A sign does not move water. It has no connection to where the creek goes.'}],
    claims:[['karst','The creek drains into limestone caves and flows underground to the spring.'],['evap','The hot sun evaporates the shallow creek halfway down the valley every afternoon.'],['drought','A long drought has dried up the creek so it no longer reaches the far end.'],['beaver','Beavers built a dam upstream that stopped the creek from flowing any farther.']],
    claim:'karst',
    mis:{evap:'Evaporation would not make the water disappear at ONE spot, and the dye shows the water reappearing downhill.',drought:'The rainfall record is normal and the creek upstream is full. The water is there, it is just going somewhere.',beaver:'No dam was found, and the dye passed straight through to the spring.'},
    reasons:[['r1','Acidic water slowly dissolves limestone into channels. Gravity pulls water down them until it comes out at a spring.'],['r2','Water always soaks into any kind of ground and is gone forever, so the creek simply disappears.'],['r3','Limestone soaks up water like a giant sponge and keeps it, so all of the creek water stays trapped inside the rock for good.']],
    reason:'r1',steps:['Slightly acidic water dissolves limestone over thousands of years','The creek drains into the sinkhole and underground channels','Gravity carries it downhill, and it flows out at the spring'],
    fact:'Land shaped this way is called karst. Mammoth Cave in Kentucky is the longest known cave system in the world, carved by water dissolving limestone.',
    clue:'The dye was poured in upstream. Where did it come out?'}),
  /* ===== CASE 5: THE ONE-SIDED CRATER ===== */
  CFL({name:'Case 5 · The One-Sided Crater',case:5,title:'The One-Sided Impact Crater',rank:'Lead Investigator',std:'MS-PS2-2 · ESS1-3',scene:'lab',prop:'tray',
    story:'In the impact lab, most craters in the sand tray are round with sand sprayed evenly all around. One crater is long and oval, and almost all the sprayed sand is on its east side.',
    intro:'How the ball was **moving** decides where the sand goes.',
    clues:[
      {id:'ramp',x:110,y:160,art:'ruler',name:'Launch ramp',obs:'The launch ramp is tilted at a **low angle** and points toward the east side of the tray.',key:1},
      {id:'ejecta',x:420,y:330,art:'print',name:'Sand spray pattern',obs:'The sprayed sand lies **only on the east side**, in the direction the ramp points.',key:1},
      {id:'video',x:600,y:150,art:'chart',name:'Slow-motion video',obs:'The video shows the ball coming in **sideways and low**, traveling west to east when it hits.',key:1},
      {id:'round',x:250,y:330,art:'clip',name:'Straight-drop craters',obs:'Balls of the **same mass** dropped straight down made round craters with sand all around.',key:1,ctrl:1},
      {id:'wet',x:640,y:330,art:'tank',arg:'WET',name:'Damp corner',obs:'The northwest corner of the tray is a little damp.',herring:1,why:'The crater is in the dry middle of the tray, and the spray goes east, away from the damp corner.'},
      {id:'fan',x:330,y:90,art:'lamp',name:'Ceiling fan',obs:'A ceiling fan is above the lab bench.',herring:1,why:'The fan was off during the launches, and the straight-drop craters under the same fan came out round.'}],
    claims:[['angle','The ball hit at a low angle moving east, so it pushed the sand forward in that direction.'],['heavy','That ball was heavier than the others, so it dug in deeper and made a bigger, stretched-out crater in the sand.'],['wet','The damp sand on one side made the crater lopsided when the ball landed.'],['fan','Wind from the fan in the lab blew the sand to one side after the ball landed.']],
    claim:'angle',
    mis:{heavy:'The straight-drop balls had the same mass and made round craters. Mass does not explain the SHAPE.',wet:'The crater is in dry sand in the middle of the tray, away from the damp corner.',fan:'The fan was off, and craters made under the same fan were round.'},
    reasons:[['r1','A moving object keeps going its way until a force acts, so the eastbound ball pushed sand east.'],['r2','Sand always piles up on the east side because Earth spins toward the east and drags the sand along.'],['r3','Bigger craters are always oval, so the size of the crater explains why this one is stretched out.']],
    reason:'r1',steps:['The ball leaves the low ramp moving east','It hits the sand at a low angle','Its motion pushes sand east: an oval crater with one-sided spray'],
    fact:'Scientists read crater shapes on the Moon and Mars the same way. A long crater with spray on one side means the object came in at a low angle.',
    clue:'Compare the ramp with the straight drops. Which way was each ball moving when it hit?'}),
  /* ===== CASE 6: THE COLD COMPOST BIOREACTOR ===== */
  CFL({name:'Case 6 · The Cold Compost',case:6,title:'The Cold Compost Bioreactor',rank:'Lead Investigator',std:'MS-LS2-3',scene:'yard',
    story:'The school has two compost bins filled with the same food scraps the same week. Bin 1 is hot and turning into dark soil. Bin 2 is cold, soggy, smells like rotten eggs, and barely changed in six weeks.',
    intro:'Decomposers are living things. What do they **need** to break down food?',
    clues:[
      {id:'t1',x:150,y:120,art:'thermo',name:'Bin temperatures',obs:'Bin 1 reads **55 °C** in the middle. Bin 2 reads **12 °C**, the same as the outside air.',key:1},
      {id:'turn',x:600,y:110,art:'book',name:'Turning log',obs:'Bin 1 was **turned and fluffed every week**. Bin 2 was **never turned** and is packed down tight.',key:1},
      {id:'squeeze',x:440,y:330,art:'cup',name:'Squeeze test, Bin 2',obs:'A handful from Bin 2 **drips water** when squeezed. There are almost no air spaces in it.',key:1},
      {id:'smell',x:250,y:330,art:'strip',arg:'#7a6a1a',name:'Rotten-egg smell',obs:'Bin 2 smells like rotten eggs. That smell is made by microbes that live **without oxygen**.',key:1},
      {id:'food',x:360,y:110,art:'clip',name:'What went in',obs:'Both bins got the **same scraps** in the same amounts.',key:1,ctrl:1},
      {id:'color',x:80,y:330,art:'felt',arg:'#2fa84a',name:'Green bin',obs:'Bin 2 is green plastic. Bin 1 is black plastic. Both sit in the same shade.',herring:1,why:'Both bins sit in the same shade, and Bin 1 is hot in the MIDDLE. The heat comes from inside the pile, not from the color of the bin.'},
      {id:'coon',x:640,y:330,art:'print',name:'Raccoon prints',obs:'Raccoon footprints circle both bins.',herring:1,why:'The prints are around BOTH bins, and only one bin stopped working.'}],
    claims:[['o2','Bin 2 is packed and soggy, so its decomposers get too little oxygen.'],['cold','Bin 2 sits in a shady, colder spot, so the food scraps freeze and nothing grows.'],['food','Bin 2 got the wrong kinds of food scraps, which are too tough to break down.'],['dead','Composting only works in black bins, because black plastic soaks up the most heat.']],
    claim:'o2',
    mis:{cold:'Both bins sit in the same shade. Bin 1 is hot because something INSIDE the pile is releasing energy.',food:'The log shows both bins got the same scraps.',dead:'Bin color does not change the inside of a pile. Look at what is different about how each pile was cared for.'},
    reasons:[['r1','Decomposers break down dead matter using oxygen (respiration), which releases heat. No air means slow, cold decay.'],['r2','Compost heats up because sunlight cooks it from the outside in, so a bin sitting in the shade will never get warm inside at all.'],['r3','Food scraps break down on their own over time, so living things are not needed for compost at all.']],
    reason:'r1',steps:['Turning and fluffing lets oxygen into the pile','Decomposers use oxygen to break down food and release heat','Packed, soggy Bin 2 has no air, so it stays cold and smelly'],
    fact:'Decomposers keep matter cycling. The carbon and nutrients in the scraps go back into the soil and air, where plants can use them again.',
    clue:'Both bins got the same food. What did Bin 1 get every week that Bin 2 did not?'}),
  /* ===== CASE 7: THE DISAPPEARING SEEDLINGS ===== */
  CFL({name:'Case 7 · The Fading Seedlings',case:7,title:'The Disappearing Seedlings',rank:'Lead Investigator',std:'MS-LS1-6',scene:'lab',prop:'pots',
    story:'Two trays of bean seedlings were planted on the same day. The tray left in the supply closet grew tall, thin and yellow, then started to wither away. The windowsill tray is short, green and healthy.',
    intro:'Plants make their own food. What does that **take**?',
    clues:[
      {id:'lux',x:130,y:140,art:'meter',arg:'0 lx',name:'Light meter',obs:'The closet light meter reads **0 lux** all day. The windowsill reads about **20,000 lux** at noon.',key:1},
      {id:'leaf',x:440,y:330,art:'scope',name:'Leaf close-up',obs:'Closet leaves are **yellow** with very little green chlorophyll. Windowsill leaves are dark green.',key:1},
      {id:'mass',x:600,y:140,art:'scale',arg:'−0.3 g',name:'Dry mass',obs:'Dried and weighed, closet seedlings have **less mass than the seeds they came from**. Windowsill seedlings have gained mass.',key:1},
      {id:'same',x:250,y:330,art:'clip',name:'Care log',obs:'Both trays got the **same soil, water and temperature** every day.',key:1,ctrl:1},
      {id:'tall',x:350,y:100,art:'ruler',name:'Height chart',obs:'Closet seedlings are **twice as tall** as the windowsill seedlings.',herring:1,why:'Tall does not mean healthy. The closet seedlings stretched while burning through the seed\'s stored food, looking for light.'},
      {id:'clean',x:640,y:330,art:'bag',name:'Cleaning supplies',obs:'The closet shelves hold cleaning supplies in sealed bottles.',herring:1,why:'The bottles are sealed, and nothing spilled. The care log shows soil, water and temperature were the same.'}],
    claims:[['photo','With no light, the closet seedlings could not photosynthesize, so they used up their stored food.'],['tall','The closet seedlings are actually healthier, because growing taller means they are thriving.'],['chem','Fumes from the cleaning supplies in the closet poisoned the seedlings day after day.'],['water','The closet seedlings got too much water from the shelf above, and their soggy roots made them weak, pale and yellow.']],
    claim:'photo',
    mis:{tall:'Check the dry mass. They LOST mass and their leaves are yellow. Height alone can fool you.',chem:'The bottles are sealed and nothing spilled. A good claim needs evidence that points to it.',water:'The care log shows both trays got the same water.'},
    reasons:[['r1','Plants need light to make sugar. In the dark, seedlings live off stored seed food until it runs out.'],['r2','Plants get all of their food from the soil, so light should not matter as long as the soil is good.'],['r3','Yellow leaves are a sign of fast, healthy growth, so the closet seedlings are doing better than the others.']],
    reason:'r1',steps:['On the windowsill, light powers photosynthesis: CO₂ + water → sugar','In the closet, no light means no new sugar','The seedling burns its stored seed food, stretches, and fades'],
    fact:'A seedling that grows in the dark is called etiolated. Give it light in time and it turns green within a day or two.',
    clue:'Same soil, water and temperature. What did only the windowsill tray get?'}),
  /* ===== CASE 8: THE DARKENED SCIENCE WING ===== */
  CFL({name:'Case 8 · The Dark Hallway',case:8,title:'The Darkened Science Wing',rank:'Lead Investigator',std:'MS-PS2-3 · PS3-5',scene:'hall',
    story:'At 7 AM every display light in the science wing was out. Last week, in the art wing, one display bulb burned out and all the other lights there stayed on.',
    intro:'Electric current needs a **path**. How are the two wings wired?',
    clues:[
      {id:'diag',x:130,y:120,art:'clip',name:'Science wing wiring',obs:'The science wing display lights are wired in **one single loop**, one bulb after another. That is a series circuit.',key:1},
      {id:'bulb',x:430,y:110,art:'lamp',name:'Bulb #4',obs:'Bulb #4 has a **broken filament**. Electricity can no longer pass through it.',key:1},
      {id:'art',x:600,y:330,art:'clip',name:'Art wing wiring',obs:'The art wing lights each have **their own branch** back to the power source. That is a parallel circuit.',key:1,ctrl:1},
      {id:'brk',x:250,y:330,art:'meter',arg:'ON',name:'Circuit breaker',obs:'The breaker is **on** and the outlets in the science wing still work.',key:1},
      {id:'storm',x:640,y:110,art:'window',name:'Storm last night',obs:'There was a thunderstorm last night.',herring:1,why:'The breaker is on and the outlets still work, so power is reaching the wing. The storm did not cut the power.'},
      {id:'paint',x:80,y:330,art:'bag',name:'Fresh paint',obs:'The hallway was repainted yesterday.',herring:1,why:'Paint on the walls does not touch the wires inside the circuit. It has no effect on the current.'}],
    claims:[['series','The lights are in series, so broken bulb #4 cut the only path for current.'],['storm','The storm last night knocked out power to the science wing, so every light went dark.'],['used','The lights used up all the electricity stored in the wires, so nothing was left over.'],['each','Every bulb in the science wing happened to burn out at the very same time.']],
    claim:'series',
    mis:{storm:'The breaker is on and the outlets work, so power is reaching the wing. Look at the lights\' own circuit.',used:'Electricity is not "used up" from wires. Current flows only when there is a complete path.',each:'Only bulb #4 has a broken filament. The others are fine but have no current.'},
    reasons:[['r1','Current needs a complete loop. A series circuit has one path, so one break stops every bulb on that path.'],['r2','Bulbs share their light with each other, so when one goes dark all the others lose their light too.'],['r3','Old wiring always fails all at once, so after enough years of use every single bulb on that circuit stops working at the same moment.']],
    reason:'r1',steps:['Current flows around one single loop through every bulb','Bulb #4\'s filament breaks and opens the loop','No complete path means no current: the whole wing goes dark'],
    fact:'Holiday lights used to be wired in series, so one bad bulb darkened the whole string. Most homes are wired in parallel so each light works on its own.',
    clue:'One bulb broke in each wing. Why did only one wing go dark?'})

];
const CF_PACKS={0:'Case 1: The Wilted Hydroponics Bed',3:'Case 2: The Tarnished Silver Artifact',6:'Cases 3 to 8: Investigator Files'};
const CF_TITLE=L=>L.title||(L.case===1?'The Wilted Hydroponics Bed':'The Tarnished Silver Artifact');
const CF_RANK_C={'Field Apprentice':'#1e8c74','Lead Investigator':'#e8833a','Forensic Master':'#f4b942'};

/* ---------- backdrops for cases 3 to 8 ---------- */
function cfBackdrop(L){
  const k=L.scene;let t='';
  if(k==='lab'){t=`<rect width="720" height="420" fill="#e7edf3"/>${[...Array(8)].map((_,i)=>`<rect x="${i*90+10}" y="20" width="70" height="90" rx="4" fill="#d5deee"/>`).join('')}
    <rect y="230" width="720" height="24" fill="#12283b"/><rect y="254" width="720" height="166" fill="#3a4a5e"/><rect x="40" y="254" width="12" height="166" fill="#28384a"/><rect x="668" y="254" width="12" height="166" fill="#28384a"/>`;
    if(L.prop==='bottle')t+=`<g transform="translate(360 200)"><rect x="-90" y="-40" width="180" height="70" rx="8" fill="#e8833a"/><rect x="-90" y="-50" width="180" height="16" rx="6" fill="#fff"/><path d="M-30 -36c10 6 0 14 10 20s-6 12 4 16h32c10-4-6-10 4-16s0-14 10-20z" fill="#cfe9ff" stroke="#2f6bc0" stroke-width="2"/><rect x="-10" y="-46" width="20" height="10" rx="2" fill="#1e8c74"/></g>`;
    if(L.prop==='tray')t+=`<g transform="translate(360 205)"><rect x="-200" y="-30" width="400" height="50" rx="6" fill="#d9b27a" stroke="#8a6512" stroke-width="3"/><ellipse cx="0" cy="-5" rx="60" ry="12" fill="#a98450"/><path d="M50 -10l90 -8M50 0l100 6M55 -5l110 -2" stroke="#c49a5f" stroke-width="5" stroke-linecap="round"/><ellipse cx="-140" cy="-5" rx="18" ry="10" fill="#a98450"/></g>`;
    if(L.prop==='pots')t+=`<g transform="translate(360 222)">${[-120,-60,60,120].map((x,i)=>{const dark=i<2;return `<path d="M${x-18} -10h36l-5 26h-26z" fill="#c2410c"/>`+(dark?`<path d="M${x} -10v-70" stroke="#d8d27a" stroke-width="3"/><ellipse cx="${x+6}" cy="-80" rx="8" ry="4" fill="#e6e08a"/>`:`<path d="M${x} -10v-30" stroke="#2f7a2a" stroke-width="4"/><ellipse cx="${x-9}" cy="-42" rx="11" ry="7" fill="#2fa84a"/><ellipse cx="${x+9}" cy="-44" rx="11" ry="7" fill="#3fbf5a"/>`);}).join('')}<text x="-90" y="34" text-anchor="middle" font-size="12" font-weight="900" fill="#fff">CLOSET</text><text x="90" y="34" text-anchor="middle" font-size="12" font-weight="900" fill="#fff">WINDOWSILL</text></g>`;}
  else if(k==='creek'){t=`<defs><linearGradient id="cfMt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe6ff"/><stop offset="1" stop-color="#e3f4ef"/></linearGradient></defs><rect width="720" height="420" fill="url(#cfMt)"/>
    <path d="M0 170L120 90 240 150 380 70 520 140 720 80V420H0z" fill="#7fae6a"/><path d="M0 240C200 200 400 260 720 220V420H0z" fill="#5e9450"/>
    <path d="M0 200C80 210 150 230 230 250S380 280 470 300" stroke="#4f95ff" stroke-width="16" fill="none" stroke-linecap="round"/><ellipse cx="480" cy="302" rx="34" ry="12" fill="#3a2a20"/>
    <path d="M640 250c10 20 30 40 70 50" stroke="#4f95ff" stroke-width="10" fill="none" stroke-dasharray="2 0" stroke-linecap="round"/><rect y="360" width="720" height="60" fill="#c9c2b0"/>${[...Array(9)].map((_,i)=>`<path d="M${i*80+20} 372h40" stroke="#a39c8a" stroke-width="3"/>`).join('')}`;}
  else if(k==='yard'){t=`<rect width="720" height="420" fill="#cfe9ff"/><rect y="230" width="720" height="190" fill="#6aa84f"/><path d="M0 230h720" stroke="#4f8a3a" stroke-width="6"/>
    <g transform="translate(230 220)"><rect x="-70" y="-90" width="140" height="110" rx="8" fill="#1f1f24"/><text x="0" y="-30" text-anchor="middle" font-size="16" font-weight="900" fill="#fff" font-family="Fredoka,system-ui">BIN 1</text><path d="M-20 -100c-6-14 6-20 0-34M10 -100c-6-14 6-20 0-34" stroke="#fff" stroke-width="3" opacity=".6" fill="none"/></g>
    <g transform="translate(490 220)"><rect x="-70" y="-90" width="140" height="110" rx="8" fill="#2fa84a"/><text x="0" y="-30" text-anchor="middle" font-size="16" font-weight="900" fill="#fff" font-family="Fredoka,system-ui">BIN 2</text><path d="M-50 10h100" stroke="#7fc4ff" stroke-width="6"/></g>`;}
  else if(k==='hall'){t=`<rect width="720" height="420" fill="#1a2232"/><path d="M0 0L260 150H460L720 0z" fill="#232c40"/><path d="M0 420L260 270H460L720 420z" fill="#3a3226"/><rect x="260" y="150" width="200" height="120" fill="#10141e"/>
    ${[80,200,520,640].map((x,i)=>`<rect x="${x-26}" y="${190-(i%2)*0}" width="52" height="60" rx="3" fill="#2a3348" stroke="#3e4a66"/><circle cx="${x}" cy="180" r="9" fill="#3a3a42"/>`).join('')}
    <text x="360" y="215" text-anchor="middle" font-size="14" font-weight="900" fill="#5b6b86" font-family="Fredoka,system-ui">SCIENCE WING</text>`;}
  return t;
}
/* ---------- step-by-step reconstruction for cases 3 to 8 ---------- */
function cfSteps(L){
  let t=`<rect width="560" height="260" rx="14" fill="#0e1f2e"/><text x="280" y="30" text-anchor="middle" font-size="15" font-weight="900" fill="#fff" font-family="Fredoka,system-ui">RECONSTRUCTION: ${ngEsc(CF_TITLE(L).toUpperCase())}</text>`;
  L.steps.forEach((s,i)=>{const y=70+i*62;
    t+=`<g class="cfstep" style="animation-delay:${(0.6+i*2.2).toFixed(1)}s"><circle cx="50" cy="${y}" r="20" fill="${['#1e8c74','#e8833a','#f4b942'][i]}"/><text x="50" y="${y+6}" text-anchor="middle" font-size="17" font-weight="900" fill="#fff">${i+1}</text>
      <text x="84" y="${y+6}" font-size="15" font-weight="800" fill="#e3f4ef">${ngEsc(s)}</text></g>`;
    if(i<L.steps.length-1)t+=`<path class="cfstep" style="animation-delay:${(1.6+i*2.2).toFixed(1)}s" d="M50 ${y+22}v20" stroke="#9aa7b4" stroke-width="3"/>`;});
  return ngSvg(560,260,t,'cfrecon','Step by step reconstruction of what happened');
}

/* ---------- reconstruction playback (about 9 s, skippable) ---------- */
function cfRecon(kind){
  let t='<rect width="560" height="260" rx="14" fill="#0e1f2e"/>';
  if(kind==='osm'||kind==='osm2'){
    const out=kind==='osm';
    t+=`<text x="280" y="26" text-anchor="middle" font-size="15" font-weight="900" fill="#fff" font-family="Fredoka,system-ui">${out?'RECONSTRUCTION: water leaves the root cell':'RECONSTRUCTION: fresh water refills the cell'}</text>
    <rect x="40" y="50" width="200" height="180" rx="30" fill="none" stroke="#3fbf5a" stroke-width="6"/>
    <rect class="cfcell ${out?'shrink':'grow'}" x="58" y="68" width="164" height="144" rx="24" fill="#bff3d8" stroke="#e8833a" stroke-width="3"/>
    <text x="140" y="245" text-anchor="middle" font-size="12" fill="#c9d2ee" font-weight="800">ROOT CELL (membrane = orange)</text>
    <path d="M250 50v180" stroke="#e8833a" stroke-width="3" stroke-dasharray="6 5"/>
    <text x="400" y="245" text-anchor="middle" font-size="12" fill="#c9d2ee" font-weight="800">${out?'SALTY WATER OUTSIDE':'FRESH WATER OUTSIDE'}</text>`;
    const salt=out?16:2;for(let i=0;i<salt;i++)t+=`<circle cx="${290+(i*53)%230}" cy="${70+(i*37)%150}" r="6" fill="#fff" stroke="#9aa7b4"/>`;
    for(let i=0;i<8;i++)t+=`<circle class="cfh2o ${out?'out':'in'}" style="animation-delay:${(i*0.55).toFixed(2)}s" cx="${out?150:420}" cy="${80+i*18}" r="5" fill="#4f95ff"/>`;
    t+=`<g font-size="11" font-weight="800"><circle cx="300" cy="40" r="5" fill="#4f95ff"/><text x="310" y="44" fill="#c9d2ee">water</text><circle cx="370" cy="40" r="6" fill="#fff"/><text x="380" y="44" fill="#c9d2ee">dissolved salt</text></g>`;
  }else{
    const mass=kind==='mass';
    t+=`<text x="280" y="26" text-anchor="middle" font-size="15" font-weight="900" fill="#fff" font-family="Fredoka,system-ui">${mass?'RECONSTRUCTION: atoms move from the air to the cup':'RECONSTRUCTION: sulfur gas reaches the silver'}</text>
    <rect x="30" y="190" width="500" height="40" fill="url(#cfrSil)"/><rect class="cftarn" x="30" y="186" width="500" height="8" fill="#1f1a22"/>
    <defs><linearGradient id="cfrSil"><stop offset="0" stop-color="#e9edf5"/><stop offset=".5" stop-color="#aeb6c8"/><stop offset="1" stop-color="#f6f8fd"/></linearGradient></defs>
    <text x="280" y="250" text-anchor="middle" font-size="12" fill="#c9d2ee" font-weight="800">SILVER SURFACE (Ag atoms) · black layer = silver sulfide, a NEW substance</text>`;
    for(let i=0;i<9;i++)t+=`<g class="cfgas" style="animation-delay:${(i*0.6).toFixed(2)}s"><circle cx="${60+i*52}" cy="60" r="8" fill="#f4b942"/><text x="${60+i*52}" y="64" text-anchor="middle" font-size="9" font-weight="900" fill="#12283b">S</text></g>`;
    if(mass)t+=`<g class="cfmass"><rect x="200" y="100" width="160" height="34" rx="8" fill="#12283b" stroke="#f4b942"/><text x="280" y="122" text-anchor="middle" font-size="14" font-weight="900" fill="#bff3d8" font-family="monospace">air − m  →  cup + m</text></g>`;
  }
  return ngSvg(560,260,t,'cfrecon','Animated reconstruction of what happened');
}

/* ---------- projector mode ---------- */
const cfProj=()=>{try{return localStorage.getItem('tt_cf_proj')==='1';}catch(e){return false;}};
function cfSetProj(on){try{localStorage.setItem('tt_cf_proj',on?'1':'0');}catch(e){}document.body.classList.toggle('cfproj',on);}

/* ---------- board ---------- */
function cfBoard(G){
  const L=G.L,S=G.st;
  let t=L.scene==='green'?cfGreenhouse(L):L.scene==='museum'?cfMuseum(L):cfBackdrop(L);
  (S.ord||L.clues).forEach((c,k)=>{const seen=S.seen[c.id];
    t+=`<g class="cfpin${seen?' seen':''}" data-id="${c.id}" transform="translate(${c.x} ${c.y})" tabindex="0" role="button" aria-label="Inspect ${ngEsc(c.name)}">
      <g transform="scale(.85)">${CF_ART[c.art](c.arg)}</g>
      <circle class="cfring" r="30" fill="none" stroke="${seen?'#3fd18a':'#e8833a'}" stroke-width="3"/>
      <g transform="translate(22 -26)"><circle r="11" fill="${seen?'#1e8c74':'#e8833a'}" stroke="#fff" stroke-width="2"/><text y="4" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">${seen?'✓':k+1}</text></g></g>`;});
  const svg=ngSvg(720,420,t,'ngsvg cfscene','Investigation scene with clue pins');
  svg.querySelectorAll('.cfpin').forEach(p=>{const go=()=>cfInspect(p.dataset.id);p.addEventListener('click',go);p.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go();}});});
  return svg;
}
function cfInspect(id){const S=G.st;if(G.done||S.recon)return;if(!S.seen[id])(S.seenList=S.seenList||[]).push(id);S.seen[id]=1;S.open=id;ngRender();}

ngDef({key:'casefile',name:'Case Files',ic:'case',std:'SEP-7 · MS-LS · MS-PS · MS-ESS',subj:'life',cap3:true,winDelay:9400,
  short:'Solve science mysteries with claim, evidence and reasoning.',
  menuDesc:'Inspect detailed science mystery scenes, dodge the red herrings, and argue your case with claim, evidence and reasoning.',
  intro:'You are a science investigator. Each case is a real science mystery. Inspect every clue, decide which ones actually explain what happened, and build your case in the Field Notebook. Two clues in every scene are **red herrings**. Solve it on your first submission for 3 stars.',
  how:['**Tap the pins** in the scene to inspect clues. Every clue goes into your Field Notebook.','Pick a **claim**, check the clues that are real **evidence**, and choose the **reasoning** that connects them.','Leave out the red herrings. Wrong answers get an investigator debrief so you can try again.','Teachers: switch on **Projector mode** for big text and class discussion.'],
  levels:CF_LEVELS,packs:CF_PACKS,
  cheer:['Case closed!','Master sleuth!','Airtight argument!'],
  thumb:()=>ngWrap('cf','#12283b',`<circle cx="120" cy="88" r="46" fill="none" stroke="#f4b942" stroke-width="10"/><path d="M152 122l42 42" stroke="#f4b942" stroke-width="14" stroke-linecap="round"/><circle cx="120" cy="88" r="38" fill="#1e8c74" opacity=".35"/><rect x="210" y="40" width="80" height="100" rx="6" fill="#f6f1e4" transform="rotate(6 250 90)"/><path d="M222 66h52M222 84h52M222 102h40" stroke="#9aa7b4" stroke-width="4" transform="rotate(6 250 90)"/><text x="250" y="134" text-anchor="middle" font-size="16" font-weight="900" fill="#e8833a" transform="rotate(6 250 90)" font-family="Fredoka,system-ui">CER</text>`),
  mini:L=>h('span',{class:'cfmini',style:`background:${CF_RANK_C[L.rank]}`},L.rank),
  start(G){const mix=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);G.st={tab:'C',cl:mix(G.L.claims),rs:mix(G.L.reasons),ord:mix(G.L.clues),seenList:[],seen:{},open:null,claim:null,ev:{},reason:null,msg:null,recon:false};document.body.classList.toggle('cfproj',cfProj());},
  hud(G){return {label:'Submissions',val:G.tries,target:'3 ★ = case solved on the first submission'};},
  render(G,main,side){
    const L=G.L,S=G.st,seenN=Object.keys(S.seen).length,open=L.clues.find(c=>c.id===S.open);
    if(S.recon){ngRC(main,h('div',{class:'cfreconwrap'},L.steps?cfSteps(L):cfRecon(L.recon),h('div',{class:'cfstamp'},'CASE SOLVED')));}
    else ngRC(main,
      h('div',{class:'cfhead'},h('span',{class:'cfrank',style:`background:${CF_RANK_C[L.rank]}`},L.rank),h('b',null,CF_TITLE(L)),
        ngBtn(cfProj()?'Projector mode: ON':'Projector mode',()=>{cfSetProj(!cfProj());ngRender();},'ghost sm cfprojbtn')),
      h('div',{class:'cfscenewrap'},cfBoard(G)),
      open?h('div',{class:'cfobs'},h('div',{class:'cftag'},'OBSERVATION · '+open.name),
        open.obs==='chart'?ngChart(L.data,{w:520,h:200,pct:false,xlab:L.case===1?'Time (8 AM → 8 PM, every 2 h)':'Weeks 0 → 6',ylab:'Mass (relative)',anim:true,label:open.name}):h('p',null,...ngRich(open.obs))):
        h('div',{class:'cfobs empty'},`Clues inspected: ${seenN} of ${L.clues.length}. Tap a pin in the scene.`));
    /* field notebook: one step at a time (Claim, Evidence, Reasoning) so it fits on one screen */
    const seenClues=(S.seenList||[]).map(id=>L.clues.find(c=>c.id===id)).filter(Boolean),lock=G.done||S.recon;
    const evN=Object.values(S.ev).filter(Boolean).length,done={C:!!S.claim,E:evN>0,R:!!S.reason},tab=S.tab||'C';
    const go=t=>{S.tab=t;ngRender();};
    const tabs=h('div',{class:'cftabs',role:'tablist'},...[['C','Claim'],['E','Evidence'],['R','Reasoning']].map(([k,n],i)=>
      h('button',{type:'button',role:'tab','aria-selected':tab===k?'true':'false',class:'cftab'+(tab===k?' on':'')+(done[k]?' done':''),'data-t':k,onclick:()=>go(k)},
        h('span',{class:'stepchip'},done[k]?'✓':String(i+1)),n)));
    let body,nav;
    if(tab==='C'){body=[h('p',{class:'cfq'},h('b',null,'Claim: '),'What happened? Pick one.'),ngChoices(S.cl.map(([v,t])=>[v,t]),S.claim,v=>{S.claim=v;S.msg=null;ngRender();},{cls:'col cfch cfclaim',locked:lock,label:'Claim'})];
      nav=ngBtn('Next: Evidence ▶',()=>go('E'),'good cfnext',{style:'width:100%',disabled:!S.claim});}
    else if(tab==='E'){body=[h('p',{class:'cfq'},h('b',null,'Evidence: '),'Check every clue that supports your claim. Leave the red herrings unchecked.'),
      seenClues.length?h('div',{class:'cfev'},...seenClues.map(c=>h('label',{class:'cfevi'+(S.ev[c.id]?' on':'')},
        h('input',{type:'checkbox',checked:!!S.ev[c.id],disabled:lock,onchange:e=>{S.ev[c.id]=e.target.checked;S.msg=null;ngRender();}}),h('span',null,c.name)))):
        h('p',{class:'cfnote'},'Inspect clues in the scene first. Each clue you open is added here.')];
      nav=h('div',{class:'cfnav'},ngBtn('◀ Claim',()=>go('C'),'ghost'),ngBtn('Next: Reasoning ▶',()=>go('R'),'good cfnext',{style:'flex:1',disabled:!evN}));}
    else{body=[h('p',{class:'cfq'},h('b',null,'Reasoning: '),'Which science idea connects your evidence to your claim?'),ngChoices(S.rs.map(([v,t])=>[v,t]),S.reason,v=>{S.reason=v;S.msg=null;ngRender();},{cls:'col cfch cfreason',locked:lock,label:'Reasoning'})];
      nav=h('div',{class:'cfnav'},ngBtn('◀ Evidence',()=>go('E'),'ghost'),ngBtn([I('case'),' Submit my case'],cfSubmit,'good cfsubmit',{style:'flex:1;font-size:17px',disabled:lock||!S.claim||!S.reason}));}
    ngRC(side,h('div',{class:'cfbook'},
      h('div',{class:'cfbookhd'},I('case'),' FIELD NOTEBOOK'),tabs,h('div',{class:'cfbody'},...body),
      S.msg?h('div',{class:'ppmsg '+S.msg[0]+' cfdebrief'},h('b',null,S.msg[0]==='ok'?'':'Investigator debrief: '),...ngRich(S.msg[1])):null,nav));
    if(!S.msg&&!S.recon){
      if(seenN<L.clues.length)ngSay(`**Step 1:** In the scene, tap each numbered pin to read that clue. **${L.clues.length-seenN} left.** Some clues are red herrings.`,null,'.cfscenewrap');
      else if(!S.claim)tab==='C'?ngSay('**Step 2:** In the **Field Notebook**, pick the **Claim**: what really happened?',null,'.cfclaim'):ngSay('**Step 2:** Open the **Claim** tab in the notebook.',null,'.cftab[data-t="C"]');
      else if(!evN)tab==='E'?ngSay('**Step 3:** Check the box next to every clue that is real **Evidence** for your claim.',null,'.cfev'):ngSay('**Step 3:** Press **Next: Evidence** in the notebook.',null,tab==='C'?'.cfnext':'.cftab[data-t="E"]');
      else if(!S.reason)tab==='R'?ngSay('**Step 4:** Pick the **Reasoning**: the science that connects your evidence to your claim.',null,'.cfreason'):ngSay('**Step 4:** Press **Next: Reasoning** in the notebook.',null,tab==='E'?'.cfnext':'.cftab[data-t="R"]');
      else tab==='R'?ngSay('**Step 5:** Check your case, then press **Submit my case**.',null,'.cfsubmit'):ngSay('**Step 5:** Open the **Reasoning** tab and press **Submit my case**.',null,'.cftab[data-t="R"]');}
    else if(S.msg&&S.msg[0]==='no'&&!S.recon)ngSay(S.msg[1],'alert');
  },
  hints(G){const L=G.L,keys=L.clues.filter(c=>c.key).map(c=>c.name);
    return [L.clue,'A red herring is true, but it does not explain the result. Ask: was this clue present ONLY where the effect happened? Clues that show what stayed the same (controls) count as evidence too.',
      `Your evidence should be: ${keys.join(', ')}.`];}
});

function cfSubmit(){
  const L=G.L,S=G.st;if(G.done||S.recon||!S.claim||!S.reason)return;
  const keys=L.clues.filter(c=>c.key),hers=L.clues.filter(c=>c.herring);
  const missing=keys.filter(c=>!S.ev[c.id]),cited=hers.filter(c=>S.ev[c.id]),cOk=S.claim===L.claim,rOk=S.reason===L.reason;
  if(ngT()){const parts=[cOk,rOk,missing.length===0,cited.length===0];return ngTDone(parts.filter(Boolean).length/parts.length);}
  G.tries++;
  if(cOk&&rOk&&!missing.length&&!cited.length){
    S.msg=['ok','✓ Airtight case. Claim, evidence and reasoning all line up.'];G.detail={submissions:G.tries};
    fx.pop({icon:'case',text:'Case solved!',kind:'great'});
    if(Art.reduced()){ngWin(ngStars(G.tries-1,0,1),'Case closed on submission '+G.tries+'.');return;}
    S.recon=true;ngRender();ngSay('Watch the reconstruction: this is the invisible science that happened.','go');
    ngWin(ngStars(G.tries-1,0,1),['Case closed on submission ',h('b',null,G.tries),'. ',...ngRich(L.fact)]);return;}
  G.miss++;let m;
  if(!cOk)m=L.mis[S.claim]||'That claim does not fit all the evidence. Re-read your clues.';
  else if(cited.length)m=`Clue "${cited[0].name}" is true, but it is a red herring. ${cited[0].why}`;
  else if(missing.length)m=`Your claim is right, but your case is missing evidence. A skeptic would ask about "${missing[0].name}". ${missing[0].ctrl?'This clue shows what stayed the SAME, which rules out other causes.':'Inspect it and decide whether it supports you.'}`;
  else m='Your claim and evidence are strong, but the reasoning does not use the right science idea. Which choice explains WHY the evidence leads to the claim?';
  S.msg=['no',m];fx.pop({icon:'lens',text:'Not quite. Read the debrief.',kind:'oops'});ngRender();ngSay(m,'alert');
}
