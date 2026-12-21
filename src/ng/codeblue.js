/* ================= LIFE 7: CODE BLUE (MS-LS1-3, LS1-8) =================
   "Read the body." A holographic body scan in a hospital room. Two kinds of level:

   CASE (LS1-3): a patient arrives with a story and symptoms. Students first PREDICT which body
     system starts the problem, then order tests (heart rate, breathing, blood oxygen, blood sugar,
     temperature, X-ray, reflex). Each test lights its system on the scan and fills the chart.
     Then they build the CAUSE CHAIN: three cards in order, from a deck with believable wrong cards.
     The body is a system of systems, so every case crosses at least three of them.
     Stars: mistakes (wrong start or wrong chain) plus tests beyond par.
   SIGNAL (LS1-8): a stimulus (hot pan, a ball, a smell). Students PREDICT what happens first
     (reflex, a decision, or a memory), then build the signal path by tapping the body: receptor,
     nerve, spinal cord or brain, then a muscle or memory. "Send the signal" fires a glowing pulse
     along their path; a broken path stops where the message can't go and says why.

   Pre/Post-Test (levels 2, 5, 8): one try, scored on the prediction and the chain or path.
   No timers. Every wrong card or wrong stop names the misconception. */

SUBJ_GAMES.life.push('codeblue');SUBJ_OF.codeblue='life';
Object.assign(ART.P,{pulse:'<path d="M2 12h4l2-5 3 10 3-14 3 9h5"/>'});

/* ---------------- body systems ---------------- */
const CB_SYS={
  circ:{n:'Circulatory',c:'#ff5a6a',job:'Heart and blood vessels carry oxygen and food to every cell'},
  resp:{n:'Respiratory',c:'#5ad1ff',job:'Lungs bring oxygen in and let carbon dioxide out'},
  dig:{n:'Digestive',c:'#ffb35a',job:'Breaks food into molecules small enough for cells to use'},
  nerv:{n:'Nervous',c:'#ffe066',job:'Brain, spinal cord and nerves carry messages'},
  musc:{n:'Muscular',c:'#ff7aa8',job:'Muscles pull on bones to move the body'},
  skel:{n:'Skeletal',c:'#e8eef7',job:'Bones support and protect the body'},
  excr:{n:'Excretory',c:'#b48cff',job:'Kidneys, skin and lungs remove wastes and extra water'}
};
const CB_TESTS={
  hr:{n:'Heart rate',sys:'circ',unit:'beats/min',ic:'pulse'},
  br:{n:'Breathing rate',sys:'resp',unit:'breaths/min',ic:'wave'},
  o2:{n:'Blood oxygen',sys:'circ',unit:'%',ic:'drop'},
  sug:{n:'Blood sugar',sys:'dig',unit:'mg/dL',ic:'flask'},
  tmp:{n:'Body temperature',sys:'excr',unit:'°F',ic:'temp'},
  xray:{n:'X-ray',sys:'skel',unit:'',ic:'eye'},
  refl:{n:'Reflex test',sys:'nerv',unit:'',ic:'bolt'},
  wat:{n:'Water level',sys:'excr',unit:'',ic:'water'}
};
/* normal readings, shown for tests that don't matter in a case */
const CB_NORM={hr:['72','normal'],br:['14','normal'],o2:['98','normal'],sug:['95','normal'],tmp:['98.6','normal'],xray:['Bones look healthy','normal'],refl:['Quick, normal reflexes','normal'],wat:['Normal','normal']};

/* signal-path nodes (body coordinates on the 300 x 460 figure) */
const CB_NODE={
  skin:{n:'Skin receptors (hand)',x:44,y:262,k:'rec'},eye:{n:'Eye receptors',x:168,y:48,k:'rec'},nose:{n:'Nose receptors',x:150,y:60,k:'rec'},ear:{n:'Ear receptors',x:181,y:40,k:'rec'},
  snerve:{n:'Sensory nerve (arm)',x:66,y:206,k:'nerve'},optic:{n:'Optic nerve',x:166,y:28,k:'nerve'},olf:{n:'Smell nerve',x:136,y:46,k:'nerve'},
  cord:{n:'Spinal cord',x:150,y:170,k:'cns'},brain:{n:'Brain',x:150,y:14,k:'cns'},mem:{n:'Memory (stored in the brain)',x:126,y:26,k:'out'},
  mnerve:{n:'Motor nerve (arm)',x:84,y:190,k:'nerve'},arm:{n:'Arm muscles',x:62,y:232,k:'out'},leg:{n:'Leg muscles',x:126,y:356,k:'out'}
};

/* ---------------- levels ---------------- */
const CB_PACKS={0:'Systems Team · LS1-3',3:'Message Received · LS1-8',6:'Code Blue Cases · LS1-3, LS1-8'};
const CB_LEVELS=[
  {name:'Out of breath',kind:'case',start:'musc',
   pt:{who:'Patient A, age 13',sym:['Just sprinted the length of a soccer field','Breathing hard','Heart pounding']},
   tests:{hr:['165','high','The heart beats faster to pump more blood to the working muscles.'],br:['42','high','Breathing speeds up to bring in more oxygen.'],o2:['97','normal','Blood oxygen stays normal because breathing and the heart keep up.']},
   rel:['hr','br'],par:2,
   chain:['c1','c2','c3'],cards:{c1:['musc','Leg muscles work hard and use oxygen fast'],c2:['resp','Lungs breathe faster to take in more oxygen'],c3:['circ','The heart pumps faster to carry oxygen to the muscles'],
     d1:['dig','The stomach speeds up to digest lunch faster'],d2:['skel','Bones send oxygen to the muscles']},
   why:{d1:'Digestion actually slows during a sprint. The body sends blood to the muscles instead.',d2:'Bones support and protect. They don’t carry oxygen. Blood does.'},
   story:'A player comes off the field after a sprint. Find which systems are working together, and in what order.',
   intro:'**Predict** which system starts it, run **tests** on the scan, then build the **cause chain** from the cards.',
   clue:'Which part of the body was doing the work in the sprint? Then ask: what does that part need more of?',
   fact:'During hard exercise your muscles can use about 20 times more oxygen than when you rest.'},
  {name:'Lunch to legs',kind:'case',start:'dig',
   pt:{who:'Patient B, age 12',sym:['Ate a big pasta lunch','Runs a mile in gym class an hour later','Asks: where does my energy come from?']},
   tests:{sug:['130','high','After lunch, digested sugar from the pasta is in the blood.'],hr:['120','high','The heart pumps faster to carry sugar and oxygen to the leg muscles.'],o2:['98','normal','Breathing keeps oxygen normal.']},
   rel:['sug','hr'],par:2,
   chain:['c1','c2','c3'],cards:{c1:['dig','The small intestine breaks pasta into sugar molecules'],c2:['circ','Blood carries the sugar to the leg muscles'],c3:['musc','Muscle cells use the sugar and oxygen to release energy'],
     d1:['resp','The lungs breathe in sugar from the air'],d2:['nerv','The brain makes the energy and sends it to the legs']},
   why:{d1:'Air brings oxygen, not sugar. Sugar comes from digested food.',d2:'The brain sends messages, not energy. Each muscle cell releases its own energy from sugar.'},
   story:'Trace the energy from a pasta lunch to running legs.',
   clue:'Food has to be broken down first. Then something has to carry it. Then cells use it.',
   fact:'Your small intestine is about 6 meters long. Tiny folds give it a surface about the size of a tennis court.'},
  {name:'Asthma attack',kind:'case',start:'resp',
   pt:{who:'Patient C, age 14',sym:['Wheezing after running in cold air','Feels dizzy and weak','Lips look a little blue']},
   tests:{br:['34','high','Breathing is fast but shallow. Narrow airways let less air in.'],o2:['89','low','Less oxygen reaches the blood.'],hr:['130','high','The heart races to move the little oxygen there is.'],refl:['Normal','normal','The nerves are working. Dizziness comes from low oxygen.']},
   rel:['br','o2'],par:2,
   chain:['c1','c2','c3'],cards:{c1:['resp','The airways in the lungs narrow and swell'],c2:['circ','Less oxygen gets into the blood'],c3:['nerv','The brain gets less oxygen, so the patient feels dizzy'],
     d1:['circ','The heart stops pumping, so breathing gets harder'],d2:['musc','The leg muscles squeeze the lungs shut']},
   why:{d1:'The heart is beating faster, not stopping. The problem starts in the airways.',d2:'Leg muscles don’t touch the lungs. The airways themselves narrow.'},
   story:'A student wheezes after running in cold air. Find where the problem starts and what it causes.',
   clue:'Lips turning blue means low oxygen. Where does oxygen enter the body?',
   fact:'An inhaler sends medicine straight to the airways, which relaxes the muscles around them so they open up.'},
  {name:'Hot pan!',kind:'signal',stim:'skin',first:'reflex',
   path:['skin','snerve','cord','mnerve','arm'],nodes:['skin','snerve','cord','brain','mnerve','arm','eye','mem'],
   q:{t:'What happens first?',o:[['reflex','The hand pulls away before the brain feels the pain'],['decide','The brain feels pain, then decides to move the hand'],['memory','The brain stores a memory, then moves the hand'],['none','Nothing moves until the eyes see the pan']]},
   mis:{decide:'For a reflex, the spinal cord sends the “pull away” message itself. The pain reaches the brain a split second later.',memory:'Memories form, but only after the hand has already moved.',none:'Skin receptors sense heat directly. The eyes aren’t needed.'},
   story:'Your hand touches a hot pan. Build the path the message takes to pull your hand away.',
   intro:'**Predict** what happens first, then **tap the body** in order to build the signal path. Press **Send** to fire the message.',
   clue:'A reflex is a shortcut. The message doesn’t have to go all the way up to the brain first.',
   fact:'A reflex message can travel at more than 100 meters per second along your nerves.'},
  {name:'Catch!',kind:'signal',stim:'eye',first:'decide',
   path:['eye','optic','brain','mnerve','arm'],nodes:['eye','optic','brain','cord','mnerve','arm','leg','skin'],
   q:{t:'What controls the catch?',o:[['decide','The brain processes what the eyes see, then tells the arm muscles to move'],['reflex','The spinal cord catches the ball without the brain'],['eyes','The eyes send a message straight to the arm muscles'],['memory','Only memory moves the arm']]},
   mis:{reflex:'The spinal cord can’t see. The brain has to work out where the ball is going.',eyes:'Eyes only sense light. The brain has to process the message first.',memory:'Memory helps you get better at catching, but the brain still has to decide right now.'},
   story:'A ball flies toward you. Build the path from seeing it to catching it.',
   clue:'Seeing happens in the brain, not the eyes. The eyes are only the receptors.',
   fact:'Your brain needs about 0.2 seconds to react to something you see. Practice makes the path work faster.'},
  {name:'Grandma’s cookies',kind:'signal',stim:'nose',first:'memory',
   path:['nose','olf','brain','mem'],nodes:['nose','olf','brain','mem','cord','arm','ear','eye'],
   q:{t:'What does the smell do?',o:[['memory','The brain matches it with a stored memory of Grandma’s kitchen'],['reflex','The spinal cord makes you sneeze'],['nose','The nose remembers the smell by itself'],['muscle','The arm muscles reach for a cookie before you notice']]},
   mis:{reflex:'This smell isn’t harmful, so there’s no reflex. The message goes to the brain.',nose:'Receptors only sense. Memories are stored in the brain.',muscle:'Moving your arm comes from a decision in the brain, after you notice the smell.'},
   story:'You walk into a kitchen and smell cookies baking. Instantly you think of your grandma. Build the path.',
   clue:'Smells go almost straight to the parts of the brain that handle memory and feelings.',
   fact:'Smell is the sense most closely tied to memory, because smell signals reach memory areas of the brain very directly.'},
  {name:'Hot day, no water',kind:'case',start:'excr',
   pt:{who:'Patient D, age 15',sym:['Ran a cross-country race on a hot day','Didn’t drink water','Dizzy, very thirsty, dark yellow urine']},
   tests:{wat:['Low','low','The body lost a lot of water through sweat.'],tmp:['101.5','high','Without enough water to sweat, the body heats up.'],hr:['140','high','With less water, there is less blood, so the heart beats faster.'],sug:['92','normal','Blood sugar is normal.']},
   rel:['wat','hr'],par:2,
   chain:['c1','c2','c3'],cards:{c1:['excr','The skin sweats out lots of water to cool the body'],c2:['circ','Blood volume drops, so the heart beats faster'],c3:['nerv','The brain senses the low water and makes you feel thirsty and dizzy'],
     d1:['dig','The stomach makes extra water from food'],d2:['resp','The lungs soak up water from the air to fix it']},
   why:{d1:'The body can’t make enough water. You have to drink it.',d2:'Breathing actually loses a little water. The lungs don’t refill it.'},
   story:'A runner finished a hot race without drinking. Trace the chain from sweat to dizziness.',
   clue:'Sweat cools you but costs water. Blood is mostly water.',
   fact:'Your body is about 60% water. Losing just 2% can make you tired and less able to focus.'},
  {name:'Fall off the bike',kind:'case',start:'skel',
   pt:{who:'Patient E, age 11',sym:['Fell off a bike onto one arm','Sharp pain in the forearm','Can’t bend the wrist']},
   tests:{xray:['Break in the radius (forearm bone)','high','The X-ray shows a crack through the bone.'],refl:['Normal','normal','Nerves are fine. They are sending pain signals.'],hr:['98','high','The heart rate is a little up from pain and stress.']},
   rel:['xray','refl'],par:2,
   chain:['c1','c2','c3'],cards:{c1:['skel','A forearm bone breaks in the fall'],c2:['nerv','Pain receptors send messages to the brain'],c3:['musc','Arm muscles can’t pull on the broken bone to bend the wrist'],
     d1:['circ','The blood stops flowing to the whole arm'],d2:['musc','The muscle breaks, so the bone can’t move']},
   why:{d1:'Blood keeps flowing. Doctors check that, and it’s fine.',d2:'The X-ray shows the bone broke. Muscles need a solid bone to pull on.'},
   story:'A rider falls onto one arm. Use the scan to trace what broke and why the wrist won’t bend.',
   clue:'Which test can see inside to the bones? Then think: what do muscles pull on to move?',
   fact:'Bones are living tissue. A broken arm usually heals in about 6 to 8 weeks as new bone cells fill the break.'},
  {name:'Skipped breakfast',kind:'case',start:'dig',
   pt:{who:'Patient F, age 13',sym:['Skipped breakfast and lunch','Shaky hands in 4th period','Can’t focus on a test']},
   tests:{sug:['58','low','Blood sugar is low. No food has been digested since last night.'],refl:['Slow','low','The brain and nerves work slowly without enough sugar.'],hr:['90','normal','The heart is close to normal.'],br:['16','normal','Breathing is normal.']},
   rel:['sug','refl'],par:2,
   chain:['c1','c2','c3'],cards:{c1:['dig','No food is being digested, so little sugar enters the blood'],c2:['circ','Blood carries very little sugar to the brain'],c3:['nerv','Brain cells run short of energy, so focus drops and hands shake'],
     d1:['resp','The lungs stop bringing in oxygen'],d2:['skel','The bones run out of calcium and get weak']},
   why:{d1:'Breathing test is normal. The missing ingredient is sugar, not oxygen.',d2:'Bones don’t change in a day. The problem is energy for the brain.'},
   story:'A student skipped two meals and can’t focus. Trace the chain to the brain.',
   clue:'Brain cells burn sugar for energy, all day long. Where does that sugar come from?',
   fact:'Your brain is only about 2% of your body weight but uses about 20% of your energy.'}
];
CB_LEVELS.forEach(L=>{if(L.kind==='signal')L.par=L.path.length;});

/* ---------------- the body scan (SVG 460 x 380: body on the left, monitor on the right) ---------------- */
const CB_BX=40,CB_BY=-30,CB_S=.88;      /* body figure placement (300 x 460 figure units) */
const cbP=(x,y)=>[CB_BX+x*CB_S,CB_BY+y*CB_S+40];
function cbFigure(lit,sig){
  /* lit: {sys:true}; sig: {nodes:[ids], done:k} */
  const on=s=>lit&&lit[s],o=s=>on(s)?1:.22,g=s=>on(s)?' class="cblit"':'';
  const C=CB_SYS;
  let t=`<g transform="translate(${CB_BX} ${CB_BY+40}) scale(${CB_S})">`;
  /* silhouette */
  t+=`<g class="cbbody"><ellipse cx="150" cy="40" rx="30" ry="36"/><path d="M136 72h28v16h-28z"/>
    <path d="M150 86c-34 0-58 6-66 22-6 14-10 56-14 86-2 18-8 40-14 62-4 14-6 26 2 28s12-10 16-24c6-22 12-46 16-62l4 4c2 30 0 56-2 86-4 46-6 84-6 110 0 14 8 18 16 18s14-6 16-18c4-40 10-80 16-120 2-10 6-14 10-14s8 4 10 14c6 40 12 80 16 120 2 12 8 18 16 18s16-4 16-18c0-26-2-64-6-110-2-30-4-56-2-86l4-4c4 16 10 40 16 62 4 14 8 26 16 24s6-14 2-28c-6-22-12-44-14-62-4-30-8-72-14-86-8-16-32-22-66-22z"/></g>`;
  /* skeleton */
  t+=`<g opacity="${o('skel')}"${g('skel')} stroke="${C.skel.c}" fill="none" stroke-width="3" stroke-linecap="round">
    <path d="M150 92v176"/>${[0,1,2,3,4].map(i=>`<path d="M150 ${108+i*14}c-22 0-34 6-38 14M150 ${108+i*14}c22 0 34 6 38 14"/>`).join('')}
    <path d="M112 262c10 12 66 12 76 0"/><path d="M128 272l-6 140M172 272l6 140"/><path d="M96 104l-14 96M204 104l14 96"/><path d="M80 206l-14 56M220 206l14 56"/></g>`;
  /* muscles */
  t+=`<g opacity="${o('musc')}"${g('musc')} fill="${C.musc.c}"><ellipse cx="88" cy="150" rx="9" ry="26" transform="rotate(8 88 150)"/><ellipse cx="212" cy="150" rx="9" ry="26" transform="rotate(-8 212 150)"/>
    <ellipse cx="128" cy="320" rx="12" ry="36" transform="rotate(3 128 320)"/><ellipse cx="172" cy="320" rx="12" ry="36" transform="rotate(-3 172 320)"/><ellipse cx="72" cy="232" rx="7" ry="20" transform="rotate(14 72 232)"/><ellipse cx="228" cy="232" rx="7" ry="20" transform="rotate(-14 228 232)"/></g>`;
  /* digestive */
  t+=`<g opacity="${o('dig')}"${g('dig')} fill="none" stroke="${C.dig.c}" stroke-width="5" stroke-linecap="round"><path d="M150 76v52" stroke-width="3"/>
    <path d="M150 128c10-8 34-6 34 10s-16 22-30 20" fill="${C.dig.c}" fill-opacity=".35"/>
    <path d="M128 196c0-10 44-10 44 0s-44 6-44 16 44 6 44 16-44 6-44 16 30 8 38 4"/></g>`;
  /* respiratory */
  t+=`<g opacity="${o('resp')}"${g('resp')} fill="${C.resp.c}" fill-opacity=".5" stroke="${C.resp.c}" stroke-width="2"><path d="M150 80v26M150 106l-12 12M150 106l12 12" fill="none" stroke-width="3"/>
    <path d="M138 116c-18 0-30 16-30 44s4 32 14 32 18-8 18-30z"/><path d="M162 116c18 0 30 16 30 44s-4 32-14 32-18-8-18-30z"/></g>`;
  /* circulatory */
  t+=`<g opacity="${o('circ')}"${g('circ')}><path d="M150 152c-8-10-22-2-14 10l14 14 14-14c8-12-6-20-14-10z" fill="${C.circ.c}" class="cbheart"/>
    <path d="M150 150V96M150 176v84M150 260l-24 140M150 260l24 140M146 120l-52 36-18 90M154 120l52 36 18 90" stroke="${C.circ.c}" stroke-width="2.2" fill="none" stroke-dasharray="${on('circ')?'6 5':'none'}" class="${on('circ')?'cbflow':''}"/></g>`;
  /* excretory */
  t+=`<g opacity="${o('excr')}"${g('excr')} fill="${C.excr.c}"><ellipse cx="126" cy="190" rx="7" ry="11"/><ellipse cx="174" cy="190" rx="7" ry="11"/><path d="M128 200l16 54M172 200l-16 54" stroke="${C.excr.c}" stroke-width="2" fill="none"/><ellipse cx="150" cy="258" rx="10" ry="7"/></g>`;
  /* nervous */
  t+=`<g opacity="${sig?1:o('nerv')}"${g('nerv')} stroke="${C.nerv.c}" fill="none" stroke-width="2.2" stroke-linecap="round">
    <path d="M150 12c-16 0-26 10-26 26s12 24 26 24 26-8 26-24-10-26-26-26z" fill="${C.nerv.c}" fill-opacity=".28"/>
    <path d="M150 62v206"/><path d="M150 110l-56 40-24 96M150 110l56 40 24 96M150 268l-22 150M150 268l22 150" stroke-width="1.4"/></g>`;
  t+=`</g>`;
  /* signal nodes and path */
  if(sig){
    const pts=sig.path.map(k=>cbP(CB_NODE[k].x,CB_NODE[k].y));
    if(pts.length>1)t+=`<polyline points="${pts.map(p=>p.map(v=>v.toFixed(1)).join(',')).join(' ')}" fill="none" stroke="#ffe066" stroke-width="3" stroke-dasharray="7 5" opacity=".85"/>`;
    if(sig.pulse!=null&&pts.length){const a=Math.min(pts.length-1,Math.floor(sig.pulse)),b=Math.min(pts.length-1,a+1),f=sig.pulse-a,x=pts[a][0]+(pts[b][0]-pts[a][0])*f,y=pts[a][1]+(pts[b][1]-pts[a][1])*f;
      t+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="12" fill="#fff6b0" opacity=".35"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="6" fill="#fff"/>`;}
    sig.nodes.forEach(k=>{const N=CB_NODE[k],[x,y]=cbP(N.x,N.y),i=sig.path.indexOf(k),bad=sig.bad===k;
      t+=`<g class="cbnode${i>=0?' on':''}${bad?' bad':''}" data-node="${k}" tabindex="${sig.lock?-1:0}" role="button" aria-label="${N.n}">
        <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="14" fill="transparent"/>
        <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${i>=0?8:6.5}" fill="${bad?'#ff4a4a':i>=0?'#ffe066':N.k==='out'?'#ff7aa8':N.k==='rec'?'#5ad1ff':'#9fb4dc'}" stroke="#0a1226" stroke-width="2"/>
        ${i>=0?`<text x="${(x+11).toFixed(1)}" y="${(y-8).toFixed(1)}" font-size="11" font-weight="900" fill="#fff" stroke="#0a1226" stroke-width="3" paint-order="stroke">${i+1}</text>`:''}</g>`;});
  }
  return t;
}
function cbMonitor(G){
  const S=G.st,L=G.L,res=S.done||{},v=k=>res[k]?L.tests[k]?L.tests[k][0]:CB_NORM[k][0]:'--',st=k=>res[k]?(L.tests[k]?L.tests[k][1]:'normal'):'';
  const hr=res.hr?+(L.tests.hr?L.tests.hr[0]:72):72,per=Math.max(.35,60/hr);
  const row=(y,k,lab,col)=>`<g transform="translate(300 ${y})"><text font-size="10.5" font-weight="900" fill="#8fb4e0" letter-spacing="1">${lab}</text>
    <text y="24" font-size="22" font-weight="900" fill="${st(k)==='high'?'#ff8a8a':st(k)==='low'?'#ffd24a':col}">${v(k)}</text>
    <text x="150" y="24" text-anchor="end" font-size="10" font-weight="800" fill="#6f84ad">${CB_TESTS[k].unit}</text></g>`;
  let t=`<rect x="288" y="20" width="160" height="300" rx="12" fill="#06101f" stroke="#2a3a5e" stroke-width="2"/>
    <text x="300" y="40" font-size="11" font-weight="900" fill="#5ad1ff" letter-spacing="1.5">VITALS</text>`;
  /* ECG */
  t+=`<g transform="translate(296 50)"><rect width="144" height="44" rx="6" fill="#0a1a2e"/><path d="${cbECG(144,44)}" stroke="#3fe08a" stroke-width="2" fill="none" class="${res.hr?'cbecg':''}" style="animation-duration:${(per*2).toFixed(2)}s"/></g>`;
  t+=row(116,'hr','HEART RATE','#3fe08a')+row(166,'br','BREATHING','#5ad1ff')+row(216,'o2','BLOOD OXYGEN','#5ad1ff')+row(266,'sug','BLOOD SUGAR','#ffb35a');
  return t;
}
function cbECG(w,h){let d=`M0 ${h/2}`;for(let x=0;x<w;x+=36){d+=`h10l3 -4 3 4h4l3 -16 4 30 3 -18h6`;}return d;}

function cbBoard(G){
  const S=G.st,L=G.L;
  let t=`<defs><radialGradient id="cbGlow" cx=".35" cy=".45" r=".7"><stop offset="0" stop-color="#16325e"/><stop offset="1" stop-color="#081226"/></radialGradient>
    <pattern id="cbGrid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="#5ad1ff" stroke-opacity=".07"/></pattern></defs>
    <rect width="460" height="380" rx="16" fill="url(#cbGlow)"/><rect width="460" height="380" rx="16" fill="url(#cbGrid)"/>
    <path d="M18 18h40M18 18v40M270 18h-40M270 18v40M18 362h40M18 362v-40M270 362h-40M270 362v-40" stroke="#5ad1ff" stroke-width="2.5" opacity=".6"/>
    <text x="144" y="372" text-anchor="middle" font-size="10" font-weight="900" fill="#5ad1ff" letter-spacing="2" opacity=".8">${L.kind==='signal'?'NERVOUS SYSTEM SCAN':'FULL BODY SCAN'}</text>`;
  if(S.scan!=null)t+=`<rect x="20" y="${(20+S.scan*320).toFixed(1)}" width="250" height="3" fill="#5ad1ff" opacity=".7"/><rect x="20" y="${(20+S.scan*320-30).toFixed(1)}" width="250" height="30" fill="#5ad1ff" opacity=".08"/>`;
  if(L.kind==='case'){
    const lit={};Object.keys(S.done||{}).forEach(k=>{lit[CB_TESTS[k].sys]=true;});if(S.reveal)L.chain.forEach(c=>{lit[L.cards[c][0]]=true;});if(S.hiSys)lit[S.hiSys]=true;
    t+=cbFigure(lit,null)+cbMonitor(G);
  }else{
    t+=cbFigure({nerv:true},{nodes:L.nodes,path:S.path,pulse:S.pulse,bad:S.bad,lock:S.busy||G.done});
    t+=`<rect x="288" y="20" width="160" height="300" rx="12" fill="#06101f" stroke="#2a3a5e" stroke-width="2"/>
      <text x="300" y="40" font-size="11" font-weight="900" fill="#ffe066" letter-spacing="1.5">STIMULUS</text>
      ${cbStimArt(L.stim)}
      <text x="368" y="230" text-anchor="middle" font-size="11" font-weight="900" fill="#8fb4e0">KEY</text>
      <g font-size="10.5" font-weight="800" fill="#cfe0ff"><circle cx="304" cy="248" r="6" fill="#5ad1ff"/><text x="316" y="252">receptor</text><circle cx="304" cy="268" r="6" fill="#9fb4dc"/><text x="316" y="272">nerve or brain</text><circle cx="304" cy="288" r="6" fill="#ff7aa8"/><text x="316" y="292">muscle or memory</text></g>`;
  }
  return t;
}
function cbStimArt(k){
  if(k==='skin')return `<g transform="translate(368 130)"><ellipse cx="0" cy="34" rx="58" ry="10" fill="#1a2338"/><path d="M-50 20h84a10 10 0 0 1 0 20h-84z" fill="#3a4258"/><path d="M34 26h30" stroke="#3a4258" stroke-width="8" stroke-linecap="round"/>
    <path d="M-30 10c4-10-4-14 0-24M-6 10c4-10-4-14 0-24M18 10c4-10-4-14 0-24" stroke="#ff8a5a" stroke-width="3" fill="none" class="cbsteam"/><text y="-36" text-anchor="middle" font-size="13" font-weight="900" fill="#ff8a5a">HOT PAN</text></g>`;
  if(k==='eye')return `<g transform="translate(368 130)"><circle cx="0" cy="0" r="30" fill="#f4f4f4" stroke="#c22f33" stroke-width="3"/><path d="M-21 -21c10 10 10 32 0 42M21 -21c-10 10-10 32 0 42" stroke="#c22f33" stroke-width="2.5" fill="none"/>
    <path d="M-60 40l-12 6M-50 30l-14 2M-46 50l-10 10" stroke="#ffe066" stroke-width="3" stroke-linecap="round"/><text y="-44" text-anchor="middle" font-size="13" font-weight="900" fill="#ffe066">BALL INCOMING</text></g>`;
  return `<g transform="translate(368 130)"><rect x="-44" y="10" width="88" height="10" rx="4" fill="#8a96a8"/>${[-28,0,28].map(x=>`<circle cx="${x}" cy="4" r="11" fill="#d9a35a" stroke="#8a5a2a" stroke-width="2"/><circle cx="${x-3}" cy="2" r="2" fill="#5a3a1a"/><circle cx="${x+4}" cy="6" r="2" fill="#5a3a1a"/>`).join('')}
    <path d="M-20 -8c6-10-6-16 0-26M6 -8c6-10-6-16 0-26" stroke="#cfe0ff" stroke-width="2.5" fill="none" opacity=".7" class="cbsteam"/><text y="-42" text-anchor="middle" font-size="13" font-weight="900" fill="#ffd27a">COOKIES BAKING</text></g>`;
}

/* ---------------- side panel ---------------- */
function cbSide(G){
  const S=G.st,L=G.L,lock=S.busy||G.done,out=[];
  if(L.kind==='case'){
    out.push(h('div',{class:'osl'},h('span',{class:'stepchip'},'1'),'Predict: where does it start?'));
    out.push(h('div',{class:'cbsys',role:'group','aria-label':'Which system starts it'},...ngMix(Object.keys(CB_SYS)).map(k=>{const s=CB_SYS[k],on=S.pick===k,m=S.mark&&S.mark.start;
      return h('button',{type:'button',class:'cbsysb'+(on?' on':'')+(on&&m?' '+m:''),disabled:lock||S.locked,'aria-pressed':on?'true':'false',title:s.job,style:`--sc:${s.c}`,onclick:()=>{S.pick=k;S.mark=null;S.msg=null;S.hiSys=k;ngRender();}},h('i'),s.n);})));
    out.push(h('div',{class:'osl'},h('span',{class:'stepchip'},'2'),'Run tests',h('small',null,`${Object.keys(S.done||{}).length} run · best is ${L.par}`)));
    out.push(h('div',{class:'cbtests'},...Object.keys(CB_TESTS).filter(k=>L.tests[k]||['hr','br','o2','sug','tmp','xray','refl'].includes(k)).slice(0,8).map(k=>{const T=CB_TESTS[k],dn=S.done&&S.done[k];
      return h('button',{type:'button',class:'cbtest'+(dn?' done':''),disabled:lock||!S.pick||dn,onclick:()=>cbTest(k)},I(T.ic),h('span',null,T.n));})));
    out.push(h('div',{class:'osl'},h('span',{class:'stepchip'},'3'),'Build the cause chain',h('small',null,'in the middle')));
    out.push(ngBtn([I('check'),' Check the chain'],cbCheck,'good',{disabled:lock||!S.pick||S.chain.includes(null),style:'width:100%;font-size:17px'}));
  }else{
    out.push(h('div',{class:'sfq'},h('b',null,h('span',{class:'stepchip'},'1'),' ',L.q.t),ngChoices(S.qo,S.ans,v=>{S.ans=v;S.mark=null;S.msg=null;ngRender();},{cls:'col',locked:lock,label:L.q.t,mark:S.mark&&S.mark.q?{[S.ans]:S.mark.q}:null})));
    out.push(h('div',{class:'osl'},h('span',{class:'stepchip'},'2'),'Build the path',h('small',null,'tap the body, in order')));
    out.push(h('ol',{class:'cbpath'},...S.path.map((k,i)=>h('li',{class:S.bad===k?'bad':''},h('span',null,CB_NODE[k].n),ngBtn('×',()=>{S.path.splice(i);S.bad=null;S.mark=null;S.msg=null;ngRender();},'ghost sm',{disabled:lock,'aria-label':'Remove from here'}))),
      S.path.length?null:h('li',{class:'cbph'},'Start with the receptor that senses the stimulus.')));
    out.push(h('div',{class:'cbnodes'},...L.nodes.filter(k=>!S.path.includes(k)).map(k=>h('button',{type:'button',class:'cbnb '+CB_NODE[k].k,disabled:lock,onclick:()=>cbAdd(k)},CB_NODE[k].n))));
    out.push(ngBtn([I('bolt'),S.busy?' Sending…':' Send the signal'],cbSend,'good',{disabled:lock||!S.ans||S.path.length<2,style:'width:100%;font-size:17px'}));
  }
  return out;
}
function cbChainUI(G){const S=G.st,L=G.L,lock=S.busy||G.done,out=[];if(L.kind!=='case')return null;
    const slots=h('div',{class:'cbchain'},...[0,1,2].map(i=>{const id=S.chain[i],c=id?L.cards[id]:null,m=S.mark&&S.mark.chain&&S.mark.chain[i];
      return h('button',{type:'button',class:'cbslot'+(c?' full':'')+(m?' '+m:''),disabled:lock,style:c?`--sc:${CB_SYS[c[0]].c}`:'',onclick:()=>{if(S.chain[i]){S.chain[i]=null;S.mark=null;S.msg=null;ngRender();}},'aria-label':c?`Step ${i+1}: ${c[1]}. Tap to remove`:`Step ${i+1}: empty`},
        h('em',null,i===0?'First':i===1?'Then':'So'),c?h('span',null,h('b',null,CB_SYS[c[0]].n+': '),c[1]):h('span',{class:'cbph'},'tap a card below'));}));
    out.push(slots);
    out.push(h('div',{class:'cbdeck'},...S.deck.filter(id=>!S.chain.includes(id)).map(id=>{const c=L.cards[id];return h('button',{type:'button',class:'cbcard',disabled:lock,style:`--sc:${CB_SYS[c[0]].c}`,onclick:()=>{const j=S.chain.indexOf(null);if(j<0)return;S.chain[j]=id;S.mark=null;S.msg=null;ngRender();}},h('i'),c[1]);})));
  return h('div',{class:'cbchbox'},h('b',{class:'cbchh'},'Cause chain'),...out);}
function cbAdd(k){const S=G.st;if(S.busy||G.done||S.path.includes(k))return;S.path.push(k);S.bad=null;S.mark=null;S.msg=null;ngRender();}

/* ---------------- actions ---------------- */
async function cbTest(k){
  const S=G.st,L=G.L;if(S.busy||G.done||!S.pick||S.done[k])return;
  S.busy=true;S.hiSys=null;ngRender();const key=G.key,lv=G.i,alive=()=>G&&G.key===key&&G.i===lv&&G.st===S;
  if(!Art.reduced()&&!ngT()){for(let f=0;f<=12;f++){if(!alive())return;S.scan=f/12;cbStatic(G);await new Promise(r=>setTimeout(r,45));}}
  if(!alive())return;S.scan=null;S.done[k]=true;S.busy=false;S.tests++;ngRender();
  const r=L.tests[k];ngSay(r?`**${CB_TESTS[k].n}: ${r[0]} ${CB_TESTS[k].unit}** (${r[1]}). ${r[2]}`:`**${CB_TESTS[k].n}:** normal. This test doesn’t help with this case.`,null,'.cbchart');
}
function cbCheck(){
  const S=G.st,L=G.L;if(S.busy||G.done||!S.pick||S.chain.includes(null))return;
  const startOk=S.pick===L.start,chainMk=S.chain.map((id,i)=>id===L.chain[i]?'ok':'no'),chainOk=chainMk.every(x=>x==='ok');
  if(ngT()){const p=[startOk,chainOk,chainMk.filter(x=>x==='ok').length/3>=.67];return ngTDone(p.filter(Boolean).length/p.length);}
  S.mark={start:startOk?'ok':'no',chain:chainMk};const lines=[];
  lines.push(h('div',null,startOk?'✓ ':'✗ ',...ngRich(startOk?`**Start:** the ${CB_SYS[L.start].n} system. You predicted it.`:`**Start:** it began in the **${CB_SYS[L.start].n}** system, not the ${CB_SYS[S.pick].n} system.`)));
  S.chain.forEach((id,i)=>{if(id===L.chain[i])return;const c=L.cards[id];
    const msg=L.why[id]||(L.chain.includes(id)?`“${c[1]}” belongs in step ${L.chain.indexOf(id)+1}. Each step causes the next one.`:'That card doesn’t fit this case.');
    lines.push(h('div',null,'✗ ',h('b',null,`Step ${i+1}: `),...ngRich(msg)));});
  const extra=Math.max(0,S.tests-L.par);
  if(startOk&&chainOk){
    lines.unshift(h('div',null,'✓ ',h('b',null,'Cause chain right: '),L.chain.map(id=>CB_SYS[L.cards[id][0]].n).join(' → ')+'.'));
    S.reveal=true;G.tries++;const st=Math.max(1,ngStars(G.miss,0,1)-(extra>1?1:0));G.detail={mistakes:G.miss,tests:S.tests,par:L.par};
    S.msg=['ok',lines];fx.pop({icon:'pulse',text:'Case solved!',kind:'great'});ngRender();
    ngWin(st,[`Chain right with ${S.tests} test${S.tests===1?'':'s'} (best is ${L.par}). `,G.miss?`${G.miss} mistake${G.miss>1?'s':''} along the way.`:'No mistakes!',extra>1?' Extra tests cost a star.':'']);return;}
  G.tries++;G.miss++;S.msg=['no',lines];fx.pop({icon:'pulse',text:'Not quite. Read why.',kind:'oops'});ngRender();
  ngSay('Read the ✗ lines. Tap a wrong card in the chain to take it out, then try again.','alert','.cbchain');
}
/* where a path first breaks, and why */
function cbBreak(L,path){
  const need=L.path;
  for(let i=0;i<Math.max(path.length,need.length);i++){
    const a=path[i],b=need[i];if(a===b)continue;
    if(a==null)return {at:i,k:null,why:`The message stops at ${CB_NODE[path[i-1]].n}. It still needs to reach ${CB_NODE[b].n}.`};
    const N=CB_NODE[a];let why;
    if(i===0)why=`The signal has to start at the receptor that senses the stimulus: ${CB_NODE[need[0]].n}.`;
    else if(N.k==='rec')why='Receptors only start messages. They don’t pass them along.';
    else if(a==='brain'&&L.first==='reflex')why='For a reflex the spinal cord sends the “move” message itself. The brain gets the pain message a moment later.';
    else if(a==='cord'&&L.first!=='reflex')why='This isn’t a reflex. The message has to go to the brain to be processed.';
    else if(N.k==='out'&&i<need.length-1)why=`${N.n} can’t pass a message on. It is where a message ends.`;
    else if(a==='mnerve'&&L.first==='memory')why='Nothing needs to move here. The brain stores or recalls a memory.';
    else if(N.k==='nerve'&&!need.includes(a))why=`${N.n} doesn’t connect to this part of the path.`;
    else why=`The message can’t go from ${CB_NODE[path[i-1]].n} to ${N.n}. Think about which nerve connects them.`;
    return {at:i,k:a,why};
  }
  return null;
}
async function cbSend(){
  const S=G.st,L=G.L;if(S.busy||G.done||!S.ans||S.path.length<2)return;
  const br=cbBreak(L,S.path),qOk=S.ans===L.first;
  if(ngT()){const p=[qOk,!br];return ngTDone(p.filter(Boolean).length/p.length);}
  S.busy=true;S.msg=null;S.mark=null;S.bad=null;ngRender();
  const key=G.key,lv=G.i,alive=()=>G&&G.key===key&&G.i===lv&&G.st===S,stop=br?Math.max(0,br.at-1):S.path.length-1;
  if(!Art.reduced()){for(let f=0;f<=stop*10;f++){if(!alive())return;S.pulse=f/10;cbStatic(G);await new Promise(r=>setTimeout(r,40));}}
  if(!alive())return;S.busy=false;S.pulse=br?null:S.path.length-1;
  const lines=[];
  lines.push(h('div',null,qOk?'✓ ':'✗ ',...ngRich(qOk?`**First:** right. ${L.q.o.find(o=>o[0]===L.first)[1]}.`:`**First:** ${L.mis[S.ans]}`)));
  if(br){S.bad=br.k;lines.push(h('div',null,'✗ ',h('b',null,`Stop ${br.at+1}: `),...ngRich(br.why)));}
  else lines.push(h('div',null,'✓ ',h('b',null,'Path complete: '),S.path.map(k=>CB_NODE[k].n).join(' → ')+'.'));
  S.mark={q:qOk?'ok':'no'};
  if(qOk&&!br){G.tries++;const st=ngStars(G.miss,0,1);G.detail={mistakes:G.miss};S.msg=['ok',lines];fx.pop({icon:'bolt',text:'Message delivered!',kind:'great'});ngRender();
    ngWin(st,['Prediction and path right. ',G.miss?`${G.miss} mistake${G.miss>1?'s':''} along the way.`:'No mistakes!']);return;}
  G.tries++;G.miss++;S.msg=['no',lines];fx.pop({icon:'bolt',text:'Signal lost. Read why.',kind:'oops'});ngRender();
  ngSay('Read the ✗ lines. Tap × to cut the path where it broke, then rebuild it.','alert','.cbpath');
}

/* ---------------- board: built once, redrawn in place ---------------- */
function cbStatic(G){const S=G.st;if(!S.svg)return;S.svg.innerHTML=cbBoard(G);}
function cbBuild(G){
  const S=G.st,svg=ngSvg(460,380,'','ngsvg cbsvg','Body scan');S.svg=svg;
  svg.addEventListener('click',e=>{const n=e.target.closest&&e.target.closest('.cbnode');if(n&&G.L.kind==='signal')cbAdd(n.dataset.node);});
  svg.addEventListener('keydown',e=>{const n=e.target.closest&&e.target.closest('.cbnode');if(n&&(e.key==='Enter'||e.key===' ')){e.preventDefault();cbAdd(n.dataset.node);setTimeout(()=>{const m=S.svg.querySelector(`[data-node="${n.dataset.node}"]`);if(m)m.focus();},0);}});
  cbStatic(G);return h('div',{class:'cbwrap'},svg);
}
function cbChart(G){
  const S=G.st,L=G.L;
  if(L.kind!=='case')return h('div',{class:'cbchart'},h('div',{class:'cbcht'},h('b',null,'Signal log')),
    S.path.length?h('div',{class:'cbsig'},...S.path.map((k,i)=>[i?h('span',{class:'ar'},'→'):null,h('span',{class:'nd '+CB_NODE[k].k+(S.bad===k?' bad':'')},CB_NODE[k].n)]).flat()):h('div',{class:'sfwait'},'Your path shows here as you build it.'));
  const pt=h('div',{class:'cbpt'},h('div',{class:'cbpth'},I('user'),h('b',null,L.pt.who),h('small',null,'arrives with:')),h('ul',null,...L.pt.sym.map(x=>h('li',null,x))));
  const rows=Object.keys(S.done||{}).map(k=>{const r=L.tests[k]||[CB_NORM[k][0],'normal','Normal.'];return h('tr',{class:r[1]},h('td',null,CB_TESTS[k].n),h('td',null,h('b',null,r[0]),' ',CB_TESTS[k].unit),h('td',null,h('span',{class:'cbtag '+r[1]},r[1])));});
  return h('div',{class:'cbcol'},pt,h('div',{class:'cbchart'},h('div',{class:'cbcht'},h('b',null,'Patient chart'),h('small',null,'test results')),rows.length?h('table',{class:'cbtab'},...rows):h('div',{class:'sfwait cbwait'},'Pick where you think it starts, then run tests.')));
}

ngDef({key:'codeblue',name:'Code Blue',ic:'pulse',std:'MS-LS1-3 · LS1-8',subj:'life',cap3:true,wide:true,winDelay:900,
  short:'Read a body scan. Trace how body systems team up, and send messages from your senses to your brain.',
  menuDesc:'Patients arrive with symptoms. Predict which body system starts the problem, run tests on a body scan and build the cause chain. Then fire signals from your senses through nerves to your brain.',
  intro:'You run the scanner. **Predict** where a problem starts, run **tests** and build the **cause chain** across body systems. In signal levels, build the path a message takes from a receptor to the brain or a muscle.',
  how:['**Predict** first: which system starts it, or what happens first.','**Run tests** (fewer is better) or **tap the body** to build the signal path.','**Check the chain** or **Send the signal**. A wrong start, card or stop is a mistake. No mistakes earns 3 stars.'],
  levels:CB_LEVELS,packs:CB_PACKS,
  cheer:['Case closed!','Great diagnosis!','Systems expert!'],
  thumb:()=>ngWrap('cbl','#0e5c8a',`<rect width="320" height="180" fill="#0a1a33"/><rect width="320" height="180" fill="url(#gcbl)"/>
    <g transform="translate(96 6) scale(.36)"><ellipse cx="150" cy="40" rx="30" ry="36" fill="#5ad1ff" fill-opacity=".18" stroke="#5ad1ff" stroke-width="4"/><path d="M150 86c-34 0-58 6-66 22-6 14-10 56-14 86l-14 62c-4 14 0 30 10 26 8-2 10-12 14-26l16-62 2 96c-4 46-6 84-6 110 0 26 30 26 32 0l16-120c4-16 16-16 20 0l16 120c2 26 32 26 32 0 0-26-2-64-6-110l2-96 16 62c4 14 6 24 14 26 10 4 14-12 10-26l-14-62c-4-30-8-72-14-86-8-16-32-22-66-22z" fill="#5ad1ff" fill-opacity=".14" stroke="#5ad1ff" stroke-width="4"/>
    <path d="M150 152c-8-10-22-2-14 10l14 14 14-14c8-12-6-20-14-10z" fill="#ff5a6a"/><path d="M138 116c-18 0-30 16-30 44s4 32 14 32 18-8 18-30zM162 116c18 0 30 16 30 44s-4 32-14 32-18-8-18-30z" fill="#5ad1ff" fill-opacity=".6"/><path d="M150 62v206" stroke="#ffe066" stroke-width="4"/></g>
    <rect x="196" y="40" width="108" height="56" rx="8" fill="#06101f" stroke="#2a3a5e" stroke-width="2"/><path d="M204 70h18l4-6 4 6h6l4-20 5 34 4-22h40" stroke="#3fe08a" stroke-width="3" fill="none"/>
    <text x="250" y="124" text-anchor="middle" font-size="22" font-weight="900" fill="#ff5a6a" font-family="Fredoka,system-ui">CODE BLUE</text>`),
  mini:L=>h('span',{class:'wjmini'},I(L.kind==='case'?'pulse':'bolt')),
  start(G){const L=G.L,mix=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
    G.st=L.kind==='case'?{pick:null,done:{},tests:0,chain:[null,null,null],deck:mix(Object.keys(L.cards)),mark:null,msg:null,busy:false,svg:null,scan:null,reveal:false}
      :{ans:null,qo:mix(L.q.o),path:[],bad:null,pulse:null,mark:null,msg:null,busy:false,svg:null};},
  hud(G){return G.L.kind==='case'?{label:'Mistakes',val:G.miss,target:`3 ★ = right start and chain, ${G.L.par} or ${G.L.par+1} tests`}:{label:'Mistakes',val:G.miss,target:'3 ★ = prediction and path right the first time'};},
  render(G,main,side){
    const S=G.st;
    if(!S.svg||!S.svg.isConnected)ngRC(main,h('div',{class:'cbmain'},h('div',{class:'cbleft'},cbBuild(G)),h('div',{class:'cbright'},cbChart(G),cbChainUI(G),S.msg?h('div',{class:'ppmsg cbmsg '+S.msg[0]},...S.msg[1]):null)));
    else{cbStatic(G);const R=main.querySelector('.cbright');if(R)ngRC(R,cbChart(G),cbChainUI(G),S.msg?h('div',{class:'ppmsg cbmsg '+S.msg[0]},...S.msg[1]):null);}
    ngRC(side,...cbSide(G));
    if(S.msg||S.busy||G.done)return;const L=G.L;
    if(L.kind==='case'){if(!S.pick)ngSay('**Step 1:** Read the patient card. Then tap the body system you think **starts** the problem.',null,'.cbsys');
      else if(!S.tests)ngSay(`**${CB_SYS[S.pick].n}:** ${CB_SYS[S.pick].job}. **Step 2:** Run a test that checks your idea.`,null,'.cbtests');
      else if(S.chain.includes(null))ngSay('**Step 3:** Tap cards to build the chain: what happens **first**, **then**, and **so**.',null,'.cbdeck');
      else ngSay('**Step 4:** Press **Check the chain**.',null,'#ngSide .btn.good');}
    else{if(!S.ans)ngSay('**Step 1:** Predict: tap what you think happens first.',null,'.sfq');
      else if(S.path.length<2)ngSay('**Step 2:** Tap the glowing dots on the body (or the buttons) in the order the message travels.',null,'.cbnodes');
      else ngSay('**Step 3:** When the path is done, press **Send the signal**.',null,'#ngSide .btn.good');}
  },
  hints(G){const L=G.L;
    if(L.kind==='case')return [L.clue,`The best tests for this case: **${L.rel.map(k=>CB_TESTS[k].n).join('** and **')}**. Tap a system to see its main job, then ask which job fails first.`,
      `It starts in the **${CB_SYS[L.start].n}** system. The chain: **${L.chain.map(id=>L.cards[id][1]).join('** → **')}**.`];
    return [L.clue,'Every message goes: receptor → sensory nerve → spinal cord or brain → (motor nerve → muscle) or memory.',
      `First: **${L.q.o.find(o=>o[0]===L.first)[1]}**. Path: **${L.path.map(k=>CB_NODE[k].n).join(' → ')}**.`];},
  onHint(G){}
});

SC_BANK.push(
SQ('cbl1','codeblue','When you run, how do your muscles, lungs and heart work together?',[
 [['oxygen','o2'],'You mentioned oxygen. Great!',['What do working muscles need more of?','Oxygen.','Use the word "oxygen."']],
 [['lung*','breath*'],'You included the lungs. Good!',['Which organs bring oxygen into the body?','The lungs.','Say "...the lungs breathe faster..."']],
 [['heart','blood','pump*'],'You included the heart and blood. Excellent!',['What carries oxygen to the muscles?','The heart pumps blood.','Say "...the heart pumps blood to the muscles."']]],
 'Working muscles need more oxygen, so the lungs breathe faster and the heart pumps blood faster to carry it.','When you run, your muscles...'),
SQ('cbl2','codeblue','Why do you pull your hand off a hot pan before you feel the pain?',[
 [['reflex*'],'You named a reflex. Great!',['What is the automatic reaction called?','A reflex.','Use the word "reflex."']],
 [['spinal cord','spine','spinal'],'You named the spinal cord. Excellent!',['Which part sends the “move” message for a reflex?','The spinal cord.','Say "...the spinal cord sends the message..."']]],
 'It is a reflex: the spinal cord sends the message to move the hand before the pain message reaches the brain.','You pull away first because...'),
SQ('cbl3','codeblue','What do sensory receptors do?',[
 [['sense*','detect*','respond*','stimul*','feel*'],'You said they sense a stimulus. Great!',['What do receptors detect?','Things like light, heat, sound and smell.','Say "...detect things like heat or light..."']],
 [['message*','signal*','nerve*','brain'],'You said they send messages. Excellent!',['Where do they send their message?','Along nerves to the brain.','Say "...and send messages to the brain."']]],
 'Sensory receptors detect stimuli like light, heat and smell, and send messages along nerves to the brain.','Sensory receptors...')
);
