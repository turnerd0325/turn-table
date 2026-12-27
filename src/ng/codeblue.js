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
  hr:{n:'Heart rate',sys:'circ',unit:'beats/min',ic:'pulse',d:'how fast the heart is beating'},
  br:{n:'Breathing rate',sys:'resp',unit:'breaths/min',ic:'wave',d:'how fast the lungs take breaths'},
  o2:{n:'Blood oxygen',sys:'circ',unit:'%',ic:'drop',d:'how much oxygen the blood is carrying'},
  sug:{n:'Blood sugar',sys:'dig',unit:'mg/dL',ic:'flask',d:'how much sugar (food energy) is in the blood'},
  tmp:{n:'Body temperature',sys:'excr',unit:'°F',ic:'temp',d:'how hot the body is'},
  xray:{n:'X-ray',sys:'skel',unit:'',ic:'eye',d:'shows the bones and any breaks'},
  refl:{n:'Reflex test',sys:'nerv',unit:'',ic:'bolt',d:'how fast the nerves and muscles react'},
  wat:{n:'Water level',sys:'excr',unit:'',ic:'water',d:'how much water the body is holding'}
};
/* normal readings, shown for tests that don't matter in a case */
const CB_NORM={hr:['72','normal'],br:['14','normal'],o2:['98','normal'],sug:['95','normal'],tmp:['98.6','normal'],xray:['Bones look healthy','normal'],refl:['Quick, normal reflexes','normal'],wat:['Normal','normal']};

/* signal-path nodes (figure units: the 300 x 700 body below; lx = which side the step number goes) */
const CB_NODE={
  skin:{n:'Skin receptors (hand)',x:50,y:426,k:'rec',lx:-9},eye:{n:'Eye receptors',x:140,y:55,k:'rec',lx:-9},nose:{n:'Nose receptors',x:150,y:70,k:'rec'},ear:{n:'Ear receptors',x:117,y:62,k:'rec',lx:-9},
  snerve:{n:'Sensory nerve (arm)',x:61,y:312,k:'nerve',lx:-9},optic:{n:'Optic nerve',x:135,y:41,k:'nerve',lx:-9},olf:{n:'Smell nerve',x:157,y:58,k:'nerve'},
  cord:{n:'Spinal cord',x:150,y:196,k:'cns'},brain:{n:'Brain',x:150,y:25,k:'cns'},mem:{n:'Memory (stored in the brain)',x:167,y:43,k:'out'},
  mnerve:{n:'Motor nerve (arm)',x:94,y:158,k:'nerve',lx:-9},arm:{n:'Arm muscles',x:82,y:226,k:'out',lx:-9},leg:{n:'Leg muscles',x:124,y:432,k:'out',lx:-9}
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

/* ---------------- the body: one anatomical figure, every system drawn on the same landmarks ----------------
   Figure units: 300 wide x 700 tall, the body's midline at x=150 (front view, so the body's left is the
   viewer's right). Landmarks: crown 8, chin 98, shoulders 134, nipples 176, navel 270, crotch 388,
   knees 515, ankles 662, soles 698. Arms hang a little out from the body: elbow 268, wrist 354. */
function cbSpl(p,closed,t){t=t==null?.5:t;const n=p.length;if(n<2)return '';const P=i=>closed?p[(i+n)%n]:p[Math.max(0,Math.min(n-1,i))];
  let d=`M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`;const m=closed?n:n-1;
  for(let i=0;i<m;i++){const a=P(i-1),b=P(i),c=P(i+1),e=P(i+2),k=t/3;
    d+=`C${(b[0]+(c[0]-a[0])*k).toFixed(1)} ${(b[1]+(c[1]-a[1])*k).toFixed(1)} ${(c[0]-(e[0]-b[0])*k).toFixed(1)} ${(c[1]-(e[1]-b[1])*k).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`;}
  return d+(closed?'Z':'');}
const cbMx=p=>p.map(([x,y])=>[300-x,y]);
/* a closed shape from its viewer-left half: the half runs top to bottom on the midline */
const cbSym=(half,t)=>cbSpl(half.concat(cbMx(half.slice(1,-1)).reverse()),true,t);

const CB_ART=(()=>{
  const A={};
  /* ---- skin ---- */
  const half=[[150,8],[133,11],[121,24],[117,44],[118,62],[122,76],[129,89],[137,98],[137,112],[124,122],[104,127],[88,133],[78,146],[73,168],[69,198],[65,232],[61,262],[57,290],[52,322],[47,350],
    [42,366],[37,384],[37,402],[41,418],[47,432],[55,438],[61,432],[62,414],[64,398],[67,383],[69,360],[74,326],[79,296],[84,270],[90,238],[97,208],[101,222],[104,252],[108,284],[107,306],
    [102,332],[100,360],[102,402],[106,448],[110,490],[112,520],[110,548],[110,580],[114,616],[120,644],[123,662],[118,676],[110,690],[116,698],[134,698],[142,690],[141,668],[139,642],[139,604],
    [137,566],[136,534],[138,505],[141,466],[144,428],[147,398],[150,388]];
  A.skin=cbSym(half,.55);
  /* soft form shading inside the outline: chest, belly, thighs, calves, arms */
  A.form=`<ellipse cx="150" cy="190" rx="40" ry="44"/><ellipse cx="150" cy="300" rx="34" ry="46"/>`+
    [[124,440,18,60],[124,585,13,48],[80,205,10,40],[64,310,9,36]].map(([x,y,rx,ry])=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}"/><ellipse cx="${300-x}" cy="${y}" rx="${rx}" ry="${ry}"/>`).join('');

  /* ---- skeleton ---- */
  let s='';
  s+=`<g transform="translate(150 56) scale(.93) translate(-150 -56)">`;
  s+=`<path class="czbn" d="M150 14c-20 0-32 15-32 34 0 11 3 19 7 25 2 4 3 9 6 13 5 6 12 10 19 10s14-4 19-10c3-4 4-9 6-13 4-6 7-14 7-25 0-19-12-34-32-34z"/>`;
  s+=`<path class="czbnd" d="M131 56c0-6 4-9 8-9s8 3 8 8-4 7-8 7-8-2-8-6zM153 55c0-5 4-8 8-8s8 3 8 9c0 4-4 6-8 6s-8-2-8-7zM147 65l3-6 3 6-3 2z"/>`;
  s+=`<path class="czbnl" d="M136 78h28M138 82h24M139 78v4M144 78v4M150 78v4M156 78v4M161 78v4" />`;
  s+=`<path class="czbnl" d="M126 64c1 10 6 22 13 28M174 64c-1 10-6 22-13 28"/></g>`;
  for(let i=0;i<7;i++)s+=`<rect class="czbn" x="${145-i*.2}" y="${99+i*4.3}" width="${10+i*.4}" height="3.4" rx="1.2"/>`;
  for(let i=0;i<12;i++)s+=`<rect class="czbn" x="${144.5-i*.25}" y="${130+i*12.4}" width="${11+i*.5}" height="9.6" rx="2.2"/>`;
  for(let i=0;i<5;i++)s+=`<rect class="czbn" x="${141-i*.6}" y="${280+i*11}" width="${18+i*1.2}" height="9.4" rx="2.6"/>`;
  /* ribs: from the spine out round the chest wall and back in to the breastbone */
  const RW=[22,30,36,40,43,45,46,46,45,42,36,30];
  RW.forEach((w,i)=>{const y=134+i*10.4,x=150-w,fy=y+10+i*1.2,fl=i>9;
    const d=`M145 ${y}C${150-w*.55} ${y-8} ${x} ${y-3} ${x} ${fy}`+(fl?``:`C${x+1} ${fy+10} ${150-w*.45} ${fy+14+i*1.8} ${147-Math.max(0,i-6)*3.2} ${fy+10+i*2.4}`);
    s+=`<path class="czrb" d="${d}"/><path class="czrb" d="${d.replace(/(-?\d+\.?\d*) (-?\d+\.?\d*)/g,(m,a,b)=>`${(300-a).toFixed(1)} ${b}`)}"/>`;});
  s+=`<path class="czbn" d="M145 130h10l1 12-1 46 3 18-8 10-8-10 3-18-1-46z"/>`;
  s+=`<path class="czbn" d="M147 131c-14-6-34-5-52 3l-3 5c18-5 37-5 54-1zM153 131c14-6 34-5 52 3l3 5c-18-5-37-5-54-1z"/>`;
  /* shoulder blades seen through the ribs */
  s+=`<path class="czbnf" d="M96 138c8 2 22 6 30 14-2 22-6 40-12 52-6-12-12-34-18-66zM204 138c-8 2-22 6-30 14 2 22 6 40 12 52 6-12 12-34 18-66z"/>`;
  /* pelvis and sacrum */
  s+=`<path class="czbn" d="M150 330c-6-12-16-22-24-28-6-4-14-3-18 2-4 6-4 16 0 26 4 10 10 18 16 24 2 6 4 12 8 18 4 4 10 6 18 6s14-2 18-6c4-6 6-12 8-18 6-6 12-14 16-24 4-10 4-20 0-26-4-5-12-6-18-2-8 6-18 16-24 28z"/>`;
  s+=`<path class="czbnd" d="M131 356c4-4 10-2 11 3 1 6-3 12-7 12s-7-8-4-15zM169 356c-4-4-10-2-11 3-1 6 3 12 7 12s7-8 4-15zM143 334l7-6 7 6-2 16-5 4-5-4z"/>`;
  /* arms: humerus, radius and ulna, wrist and hand */
  const arm=(f)=>{let a='';
    a+=`<circle class="czbn" cx="${f(92)}" cy="143" r="8"/>`;
    a+=`<path class="czbn" d="M${f(88)} 146l${f(0,1)*-4} 4c${f(0,1)*-8} 34 ${f(0,1)*-14} 74 ${f(0,1)*-17} 108l${f(0,1)*-4} 8 ${f(0,1)*10} 4 ${f(0,1)*10}-2 1-8c${f(0,1)*2}-34 ${f(0,1)*6}-74 ${f(0,1)*10}-108z"/>`;
    a+=`<path class="czbn" d="M${f(66)} 274l${f(0,1)*-9} 78 ${f(0,1)*4} 1 ${f(0,1)*10}-78z"/><path class="czbn" d="M${f(77)} 274l${f(0,1)*-8} 79 ${f(0,1)*4} 1 ${f(0,1)*9}-79z"/>`;
    a+=`<path class="czbn" d="M${f(52)} 356h${f(0,1)*16}l1 10 0 4h${f(0,1)*-17}l-2-6z"/>`;
    [[47,372,44,402,46,424],[52,372,50,408,52,430],[57,372,56,408,57,432],[62,371,61,404,61,426],[67,368,69,386,66,400]].forEach(([x1,y1,x2,y2,x3,y3])=>{a+=`<path class="czbnl czhand" d="M${f(x1)} ${y1}L${f(x2)} ${y2}L${f(x3)} ${y3}"/>`;});
    return a;};
  s+=arm((x,dir)=>dir?1:x)+arm((x,dir)=>dir?-1:300-x);
  /* legs: femur, kneecap, tibia and fibula, foot */
  const leg=(f,dx)=>{let a='';
    a+=`<circle class="czbn" cx="${f(127)}" cy="350" r="8"/><path class="czbn" d="M${f(124)} 352l${dx*-12} 6 ${dx*-2} 8 ${dx*8} 2c${dx*2} 40 ${dx*2} 96 ${dx*-2} 128l${dx*-3} 8 ${dx*8} 6 ${dx*14} 0 ${dx*6}-6 ${-dx*2}-8c${dx*-4}-32 ${dx*-4}-92 ${dx*-1}-134z"/>`;
    a+=`<ellipse class="czbn" cx="${f(125)}" cy="516" rx="6.5" ry="8"/>`;
    a+=`<path class="czbn" d="M${f(118)} 526h${dx*16}l${dx*-2} 10c${dx*-1} 36 0 82 ${dx*2} 112l${dx*2} 8h${dx*-12}l${dx*1}-8c${dx*-1}-30 ${dx*-1}-76 ${dx*-3}-112z"/><path class="czbn" d="M${f(114)} 532l${dx*4}-2 ${dx*2} 120 ${dx*-3} 2z"/>`;
    a+=`<ellipse class="czbn" cx="${f(130)}" cy="667" rx="6" ry="4.5"/>`;[[124,672,116,692],[128,673,123,694],[132,673,129,695],[136,672,135,694],[139,670,140,690]].forEach(([x1,y1,x2,y2])=>{a+=`<path class="czbnl czhand" d="M${f(x1)} ${y1}L${f(x2)} ${y2}"/>`;});
    return a;};
  s+=leg(x=>x,1)+leg(x=>300-x,-1);
  A.skel=s;

  /* ---- muscles ---- */
  let m='';
  const mus=(d,fib)=>`<path class="czms" d="${d}"/>`+(fib?`<path class="czmsf" d="${fib}"/>`:'');
  const twice=(d,fib)=>mus(d,fib)+mus(cbMir(d),fib&&cbMir(fib));
  m+=twice(cbSpl([[136,100],[136,114],[142,128],[147,134],[146,126],[140,110]],true),'M139 106l6 24');
  m+=twice(cbSpl([[104,127],[88,133],[78,148],[74,172],[80,188],[88,180],[96,158],[106,140]],true),'M84 140l-6 34M92 138l-8 40M100 134l-8 30');
  m+=twice(cbSpl([[146,138],[124,134],[104,138],[96,156],[98,180],[112,192],[132,194],[146,188]],true),'M144 146l-40 14M144 160l-44 12M144 174l-38 10M140 186l-30 2');
  m+=twice(cbSpl([[90,186],[80,200],[74,228],[76,252],[84,258],[90,236],[94,206]],true),'M84 196l-6 54M90 200l-6 52');
  m+=twice(cbSpl([[78,276],[68,286],[62,310],[60,336],[66,344],[72,322],[78,298],[82,282]],true),'M70 286l-6 50M76 288l-6 46');
  m+=twice(cbSpl([[148,206],[136,208],[134,236],[134,272],[136,312],[142,330],[148,334]],true),'M135 232h13M134 256h14M135 282h13M136 306h12');
  m+=twice(cbSpl([[132,212],[114,220],[108,250],[108,288],[112,316],[124,328],[134,306],[132,250]],true),'M126 222l-14 30M130 240l-20 40M132 266l-20 40');
  m+=twice(cbSpl([[118,350],[106,372],[104,410],[108,452],[114,486],[122,500],[132,486],[140,446],[144,404],[140,372],[130,356]],true),'M114 372l4 112M124 360l2 130M134 376l-2 100');
  m+=twice(cbSpl([[128,470],[136,468],[142,484],[138,506],[130,504],[126,488]],true),'');
  m+=twice(cbSpl([[114,530],[110,554],[112,586],[118,606],[124,584],[126,552],[122,534]],true),'M116 540l2 58');
  m+=twice(cbSpl([[132,530],[138,548],[138,580],[134,608],[128,590],[128,552]],true),'M133 540l-1 60');
  A.musc=m;

  /* ---- lungs and airway ---- */
  const lungR=cbSpl([[140,134],[130,138],[118,154],[108,178],[103,204],[102,226],[110,232],[124,228],[136,226],[146,224],[146,196],[144,160]],true);
  const lungL=cbSpl([[160,134],[170,138],[182,154],[192,178],[197,204],[198,228],[190,234],[178,230],[168,228],[162,218],[166,206],[170,192],[164,182],[158,160]],true);
  A.resp=`<path class="czlg" d="${lungR}"/><path class="czlg" d="${lungL}"/>`+
    `<path class="czlgf" d="M106 196c12-4 24-14 36-30M108 214c12-2 24-2 34 2M194 200c-12-4-24-16-32-34"/>`+
    `<path class="cztr" d="M146 100h8v48h-8z"/>`+Array.from({length:9},(_,i)=>`<path class="cztrr" d="M146 ${104+i*5}h8"/>`).join('')+
    `<path class="czbr" d="M150 146c-4 6-10 10-16 14l-8 8M150 146c4 6 10 10 16 14l8 8M134 160l-6 18M134 160l4 20M166 160l6 18M166 160l-4 20M128 168l-10 10M172 168l10 10"/>`;

  /* ---- heart and blood vessels: arteries, veins and nerves follow the same centre lines as the limbs ---- */
  const ARM=[[96,146],[86,180],[80,214],[74,248],[69,272],[63,310],[57,352],[53,380],[51,408]];
  const LEG=[[134,352],[128,392],[125,440],[124,490],[124,522],[124,562],[126,610],[129,650],[128,680]];
  const off=(c,dx)=>c.map(([x,y])=>[x+dx,y]);
  const both=(p)=>cbSpl(p,false)+cbSpl(cbMx(p),false);
  const art=[], vein=[];
  art.push(cbSpl([[155,176],[153,160],[156,149],[163,146],[168,152],[165,166],[162,186],[158,220],[155,260],[153,300]],false)); /* aorta */
  art.push(both([[153,300],[146,318],[140,336]].concat(off(LEG,4))));
  art.push(both([[150,152],[140,142],[124,136],[106,140]].concat(off(ARM,4).slice(1))));
  art.push(both([[152,152],[145,140],[143,120],[143,100],[140,82]]));
  vein.push(cbSpl([[144,178],[144,160],[144,142]],false));
  vein.push(cbSpl([[146,204],[146,240],[147,300]],false));
  vein.push(both([[147,300],[142,320],[136,338]].concat(off(LEG,8))));
  vein.push(both([[144,146],[132,140],[118,138],[104,144]].concat(off(ARM,8).slice(1))));
  vein.push(both([[144,146],[139,128],[138,108],[136,88]]));
  const heart=cbSpl([[146,176],[152,171],[160,171],[168,175],[175,183],[177,194],[174,204],[168,211],[162,214],[153,208],[145,199],[141,189],[142,181]],true);
  A.circ={art:art.join(''),vein:vein.join(''),heart,
    heartDetail:'M157 174c2 12 6 24 10 36M146 186c6 4 14 4 20-2M150 172c-2-4-2-8 0-12'};
  A.nervPaths=[[[150,112],[136,124],[118,132],[102,138]].concat(off(ARM,-3).slice(1)),[[150,316],[144,334],[136,348]].concat(off(LEG,-3))];
  A.ARM=ARM;A.LEG=LEG;

  /* ---- digestive ---- */
  let g='';
  g+=`<path class="czes" d="M151 98c0 30 0 60 2 90 1 14 6 20 10 22"/>`;
  g+=`<path class="czlv" d="${cbSpl([[104,214],[120,204],[142,202],[160,206],[168,212],[160,220],[146,232],[132,246],[118,252],[108,246],[103,232]],true)}"/>`;
  g+=`<path class="czgb" d="M132 240c-4 4-4 10 0 12 4 2 8-2 8-8z"/>`;
  g+=`<path class="czst" d="${cbSpl([[162,206],[176,202],[190,208],[196,222],[194,240],[184,254],[168,262],[154,262],[148,254],[156,248],[170,244],[178,234],[174,222],[164,216]],true)}"/>`;
  g+=`<path class="czpn" d="M152 256c10-2 22-2 32-6 4-1 6 2 4 4-10 6-24 8-36 8z"/>`;
  /* large intestine frames the small intestine */
  const colon=cbSpl([[146,352],[146,340],[160,334],[176,330],[182,316],[184,290],[182,270],[170,262],[150,264],[130,264],[118,270],[116,290],[116,316],[120,330],[124,334]],false);
  g+=`<path class="czco" d="${colon}"/><path class="czcof" d="${colon}"/>`;
  /* small intestine: loops packed inside the frame */
  const si=cbSpl([[128,334],[126,322],[134,314],[146,318],[156,312],[166,318],[172,308],[162,298],[150,302],[138,298],[128,304],[126,292],[134,282],[146,286],[158,280],[170,286],[174,276],[162,272],[148,276],[136,272],[130,278]],false);
  g+=`<path class="czsi" d="${si}"/><path class="czsif" d="${si}"/>`;
  A.dig=g;

  /* ---- excretory: kidneys, ureters, bladder ---- */
  A.excr=`<path class="czkd" d="M127 250c-6 1-10 9-9 18 1 9 6 13 11 11 3-1 3-5 2-8-2-3-2-7 0-10 2-4 1-10-4-11z"/>`+
    `<path class="czkd" d="M173 246c6 1 10 9 9 18-1 9-6 13-11 11-3-1-3-5-2-8 2-3 2-7 0-10-2-4-1-10 4-11z"/>`+
    `<path class="czur" d="M130 268c3 2 5 6 6 14 3 20 6 40 10 62M170 264c-3 2-5 6-6 14-3 20-6 40-10 62"/>`+
    `<path class="czbl" d="M141 356c0-6 4-10 9-10s9 4 9 10-4 10-9 10-9-4-9-10z"/>`+
    `<path class="czadr" d="M122 249c2-5 6-6 10-3M178 245c-2-5-6-6-10-3"/>`;

  /* ---- nervous: brain, spinal cord, nerves ---- */
  let n='';
  n+=`<g transform="translate(150 44) scale(.9) translate(-150 -44)">`;
  n+=`<path class="czbnr" d="M150 20c-18 0-28 12-28 26 0 8 3 14 8 18 4 3 10 4 14 2 2 2 4 2 6 2s4 0 6-2c4 2 10 1 14-2 5-4 8-10 8-18 0-14-10-26-28-26z"/>`;
  n+=`<path class="czbnrf" d="M150 22v40M136 30c4 4 4 10 0 14M130 44c6 0 10 4 10 10M164 30c-4 4-4 10 0 14M170 44c-6 0-10 4-10 10M142 26c2 4 6 6 8 6M158 26c-2 4-6 6-8 6"/>`;
  n+=`<path class="czcbl" d="M140 64c2 6 6 8 10 8s8-2 10-8c-4 2-6 2-10 2s-6 0-10-2z"/></g>`;
  n+=`<path class="czcd" d="M150 70V318"/>`;
  n+=`<path class="cznv" d="${A.nervPaths.map(p=>cbSpl(p,false)+cbSpl(cbMx(p),false)).join('')}"/>`;
  n+=`<path class="cznvf" d="${[0,1,2,3,4,5,6,7,8].map(i=>{const y=150+i*14;return `M150 ${y}c-12 2-26 6-40 14M150 ${y}c12 2 26 6 40 14`;}).join('')}M72 262l-8 6M228 262l8 6M64 312l-6-8M236 312l6-8M122 430l-8 12M178 430l8 12M121 560l-6 10M179 560l6 10"/>`;
  A.nerv=n;
  return A;})();
function cbMir(d){return d.replace(/([MLC ,])(-?\d+\.?\d*) (-?\d+\.?\d*)/g,(m,c,a,b)=>`${c}${(300-a).toFixed(1)} ${b}`);}

/* ---------------- the body scan (SVG 340 x 760: the figure at 20,20 in its own 300 x 700 units) ---------------- */
const CB_OX=20,CB_OY=20;
const cbP=(x,y)=>[CB_OX+x,CB_OY+y];
const CB_ORDER=['skel','musc','excr','dig','resp','circ','nerv'];
const CB_DEFS=`<defs><radialGradient id="cbGlow" cx=".5" cy=".42" r=".75"><stop offset="0" stop-color="#16325e"/><stop offset="1" stop-color="#071022"/></radialGradient>
  <pattern id="cbGrid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="#5ad1ff" stroke-opacity=".07"/></pattern>
  <radialGradient id="cbgSkin" cx=".5" cy=".35" r=".75"><stop offset="0" stop-color="#9fd4ff" stop-opacity=".16"/><stop offset=".7" stop-color="#5aa8e8" stop-opacity=".10"/><stop offset="1" stop-color="#9fd4ff" stop-opacity=".22"/></radialGradient>
  <linearGradient id="cbgBone" x1="0" x2="1"><stop offset="0" stop-color="#cfc6b0"/><stop offset=".45" stop-color="#f6f1e4"/><stop offset="1" stop-color="#b9ae96"/></linearGradient>
  <linearGradient id="cbgMus" x1="0" x2="1"><stop offset="0" stop-color="#8e1f2a"/><stop offset=".5" stop-color="#c8414a"/><stop offset="1" stop-color="#8a1c26"/></linearGradient>
  <radialGradient id="cbgLung" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#f2b8bd"/><stop offset=".7" stop-color="#d98490"/><stop offset="1" stop-color="#b8606e"/></radialGradient>
  <radialGradient id="cbgHeart" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#e0454e"/><stop offset=".7" stop-color="#a81c28"/><stop offset="1" stop-color="#6e0d16"/></radialGradient>
  <radialGradient id="cbgLiver" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#a8443a"/><stop offset="1" stop-color="#5c1c16"/></radialGradient>
  <radialGradient id="cbgStom" cx=".5" cy=".4" r=".7"><stop offset="0" stop-color="#f0b0a4"/><stop offset="1" stop-color="#c06a66"/></radialGradient>
  <radialGradient id="cbgKid" cx=".4" cy=".4" r=".7"><stop offset="0" stop-color="#b8484a"/><stop offset="1" stop-color="#6a1a20"/></radialGradient>
  <radialGradient id="cbgBlad" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#f6e6a8"/><stop offset="1" stop-color="#c8aa5a"/></radialGradient>
  <radialGradient id="cbgBrain" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#f2cdd0"/><stop offset="1" stop-color="#c08a92"/></radialGradient>
  <filter id="cbgDim"><feColorMatrix type="saturate" values=".25"/></filter></defs>`;
function cbSysArt(k,on){
  const A=CB_ART;
  if(k==='circ')return `<path class="czvn" d="${A.circ.vein}"/><path class="czar" d="${A.circ.art}"/>${on?`<path class="czflow" d="${A.circ.art}"/>`:''}<g class="cbheart"><path class="czhr" d="${A.circ.heart}"/><path class="czhrd" d="${A.circ.heartDetail}"/></g>`;
  return A[k];
}
function cbFigure(lit,sig,zk){zk=zk||1;
  /* lit: {sys:true}; sig: {nodes:[ids], path:[ids], ...}. Dim systems first, lit ones on top with a glow in their colour */
  const on=s=>!!(lit&&lit[s]);
  let t=`<g transform="translate(${CB_OX} ${CB_OY})"><path class="czskin" d="${CB_ART.skin}"/><g class="czform">${CB_ART.form}</g>`;
  const ord=CB_ORDER.filter(s=>!on(s)).concat(CB_ORDER.filter(on));
  ord.forEach(s=>{t+=on(s)?`<g class="cblit" style="--sc:${CB_SYS[s].c}">${cbSysArt(s,true)}</g>`:`<g class="czdim">${cbSysArt(s,false)}</g>`;});
  t+=`</g>`;
  if(sig){
    const pts=sig.path.map(k=>cbP(CB_NODE[k].x,CB_NODE[k].y));
    if(pts.length>1)t+=`<polyline points="${pts.map(p=>p.map(v=>v.toFixed(1)).join(',')).join(' ')}" fill="none" stroke="#fff6b0" stroke-width="${3*zk}" stroke-dasharray="${7*zk} ${5*zk}" stroke-linejoin="round" opacity=".9"/>`;
    if(sig.pulse!=null&&pts.length){const a=Math.min(pts.length-1,Math.floor(sig.pulse)),b=Math.min(pts.length-1,a+1),f=sig.pulse-a,x=pts[a][0]+(pts[b][0]-pts[a][0])*f,y=pts[a][1]+(pts[b][1]-pts[a][1])*f;
      t+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${13*zk}" fill="#fff6b0" opacity=".35"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${6*zk}" fill="#fff"/>`;}
    sig.nodes.forEach(k=>{const N=CB_NODE[k],[x,y]=cbP(N.x,N.y),i=sig.path.indexOf(k),bad=sig.bad===k;
      t+=`<g class="cbnode${i>=0?' on':''}${bad?' bad':''}" data-node="${k}" tabindex="${sig.lock?-1:0}" role="button" aria-label="${N.n}"><title>${N.n}</title>
        <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="11" fill="transparent"/>
        <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(i>=0?6.5:5.5)*Math.max(zk,.7)}" fill="${bad?'#ff4a4a':i>=0?'#ffe066':N.k==='out'?'#ff7aa8':N.k==='rec'?'#5ad1ff':'#c9d6f0'}" stroke="#0a1226" stroke-width="${2*zk}"/>
        ${i>=0?`<text x="${(x+(N.lx||9)*zk).toFixed(1)}" y="${(y-6*zk).toFixed(1)}" text-anchor="${N.lx<0?'end':'start'}" font-size="${12*zk}" font-weight="900" fill="#fff" stroke="#0a1226" stroke-width="${3*zk}" paint-order="stroke">${i+1}</text>`:''}</g>`;});
  }
  return t;
}
function cbBoard(G){
  const S=G.st,L=G.L;
  let t=CB_DEFS+`<rect width="340" height="760" fill="url(#cbGlow)"/><rect width="340" height="760" fill="url(#cbGrid)"/>
    <path d="M12 12h36M12 12v36M328 12h-36M328 12v36M12 748h36M12 748v-36M328 748h-36M328 748v-36" stroke="#5ad1ff" stroke-width="2.5" opacity=".55"/>
    <text x="170" y="745" text-anchor="middle" font-size="12" font-weight="900" fill="#5ad1ff" letter-spacing="2.4" opacity=".85">${L.kind==='signal'?'NERVOUS SYSTEM SCAN':'FULL BODY SCAN'}</text>`;
  if(L.kind==='case'){
    const lit={};Object.keys(S.done||{}).forEach(k=>{lit[CB_TESTS[k].sys]=true;});if(S.reveal)L.chain.forEach(c=>{lit[L.cards[c][0]]=true;});if(S.hiSys)lit[S.hiSys]=true;
    t+=cbFigure(lit,null);
  }else t+=cbFigure({nerv:true},{nodes:L.nodes,path:S.path,pulse:S.pulse,bad:S.bad,lock:S.busy||G.done});
  if(S.scan!=null)t+=`<rect x="10" y="${(14+S.scan*706).toFixed(1)}" width="320" height="3" fill="#5ad1ff" opacity=".75"/><rect x="10" y="${(14+S.scan*706-40).toFixed(1)}" width="320" height="40" fill="#5ad1ff" opacity=".08"/>`;
  return t;
}
/* the monitor beside the scan: vitals for a case, the stimulus and the key for a signal level */
function cbMon(G){
  const S=G.st,L=G.L;
  if(L.kind!=='case'){
    const head=svgEl(`<svg viewBox="124 20 92 108" class="cbhead" role="img" aria-label="Head close-up">${cbHead(G)}</svg>`);
    return h('div',{class:'cbmon sig'},h('b',{class:'cbmh'},'Head close-up'),head,h('small',{class:'cbmhint'},'Tap a dot here or on the body.'),
      h('b',{class:'cbmh'},'Key'),h('div',{class:'cbkey'},...[['#5ad1ff','Receptor: senses the stimulus. Start here.'],['#c9d6f0','Nerve, spinal cord, brain: carry the message'],['#ff7aa8','Muscle or memory: the end of the path']].map(([c,t])=>h('span',null,h('i',{style:`background:${c}`}),t))));}
  const res=S.done||{},v=k=>res[k]?(L.tests[k]?L.tests[k][0]:CB_NORM[k][0]):'--',st=k=>res[k]?(L.tests[k]?L.tests[k][1]:'normal'):'';
  const hr=res.hr?+(L.tests.hr?L.tests.hr[0]:72):72,per=Math.max(.35,60/hr);
  const row=(k,lab,col)=>h('div',{class:'cbvit '+st(k),style:`--vc:${col}`},h('small',null,lab),h('b',null,v(k)),h('em',null,CB_TESTS[k].unit));
  return h('div',{class:'cbmon'},h('b',{class:'cbmh'},'Vitals'),
    svgEl(`<svg viewBox="0 0 144 44" class="cbecgbox" preserveAspectRatio="none" aria-hidden="true"><rect width="144" height="44" rx="6" fill="#0a1a2e"/><path d="${cbECG(144,44)}" stroke="#3fe08a" stroke-width="2" fill="none" vector-effect="non-scaling-stroke" class="${res.hr?'cbecg':''}" style="animation-duration:${(per*2).toFixed(2)}s"/></svg>`),
    row('hr','Heart rate','#3fe08a'),row('br','Breathing','#5ad1ff'),row('o2','Blood oxygen','#5ad1ff'),row('sug','Blood sugar','#ffb35a'),Object.keys(res).length?null:h('small',{class:'cbmhint'},'Run a test to fill these in.'));
}
function cbHead(G){const S=G.st,L=G.L;return CB_DEFS+`<rect x="124" y="20" width="92" height="108" fill="url(#cbGlow)"/>`+cbFigure({nerv:true},{nodes:L.nodes,path:S.path,pulse:S.pulse,bad:S.bad,lock:S.busy||G.done},.5);}
function cbECG(w,h){let d=`M0 ${h/2}`;for(let x=0;x<w;x+=36){d+=`h10l3 -4 3 4h4l3 -16 4 30 3 -18h6`;}return d;}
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
    out.push(h('div',{class:'cbsys',role:'group','aria-label':'Which system starts it'},...(S.sysOrder||(S.sysOrder=ngMix(Object.keys(CB_SYS)))).map(k=>{const s=CB_SYS[k],on=S.pick===k,m=S.mark&&S.mark.start;
      return h('button',{type:'button',class:'cbsysb'+(on?' on':'')+(on&&m?' '+m:''),disabled:lock||S.locked,'aria-pressed':on?'true':'false',title:s.job,style:`--sc:${s.c}`,onclick:()=>{S.pick=k;S.mark=null;S.msg=null;S.hiSys=k;ngRender();}},h('i'),s.n);})));
    const nrun=Object.keys(S.done||{}).length,tn=h('small',{class:'cbnote'},S.pick?'Tap a test to run it. Point at one to see what it checks.':'Step 1 first: pick a body system. Then the tests unlock.');
    out.push(h('div',{class:'osl'},h('span',{class:'stepchip'},'2'),'Run tests that check your idea',h('small',null,`${nrun} run · fewer is better (best: ${L.par})`)));
    out.push(h('div',{class:'cbtests'},...Object.keys(CB_TESTS).filter(k=>L.tests[k]||['hr','br','o2','sug','tmp','xray','refl'].includes(k)).slice(0,8).map(k=>{const T=CB_TESTS[k],dn=S.done&&S.done[k],say=()=>{tn.textContent=T.n+': '+T.d+'.';};
      return h('button',{type:'button',class:'cbtest'+(dn?' done':''),disabled:lock||!S.pick||dn,title:T.n+': '+T.d,'aria-label':T.n+': '+T.d,onmouseenter:say,onfocus:say,onclick:()=>cbTest(k)},I(T.ic),h('span',null,T.n));})));
    out.push(tn);
    out.push(h('div',{class:'osl'},h('span',{class:'stepchip'},'3'),'Build the cause chain',h('small',null,'in the case file')));
    out.push(ngBtn([I('check'),' Check the chain'],cbCheck,'good',{disabled:lock||!S.pick||S.chain.includes(null),style:'width:100%;font-size:17px'}));
    if(!lock&&(!S.pick||S.chain.includes(null)))out.push(h('small',{class:'cbnote'},!S.pick?'Pick a starting system (step 1) first.':'Fill all 3 slots of the cause chain first.'));
  }else{
    out.push(h('div',{class:'sfq'},h('b',null,h('span',{class:'stepchip'},'1'),' ',L.q.t),ngChoices(S.qo,S.ans,v=>{S.ans=v;S.mark=null;S.msg=null;ngRender();},{cls:'col',locked:lock,label:L.q.t,mark:S.mark&&S.mark.q?{[S.ans]:S.mark.q}:null})));
    out.push(h('div',{class:'osl'},h('span',{class:'stepchip'},'2'),'Build the path',h('small',null,'tap the body or the case file')));
    out.push(ngBtn([I('bolt'),S.busy?' Sending…':' Send the signal'],cbSend,'good',{disabled:lock||!S.ans||S.path.length<2,style:'width:100%;font-size:17px'}));
    if(!lock&&(!S.ans||S.path.length<2))out.push(h('small',{class:'cbnote'},!S.ans?'Pick what happens first (step 1).':'Add at least 2 stops to the path.'));
  }
  return out;
}
function cbChainUI(G){const S=G.st,L=G.L,lock=S.busy||G.done,out=[];if(L.kind!=='case')return null;
    const slots=h('div',{class:'cbchain'},...[0,1,2].map(i=>{const id=S.chain[i],c=id?L.cards[id]:null,m=S.mark&&S.mark.chain&&S.mark.chain[i];
      return h('button',{type:'button',class:'cbslot'+(c?' full':'')+(m?' '+m:''),disabled:lock,style:c?`--sc:${CB_SYS[c[0]].c}`:'',onclick:()=>{if(S.chain[i]){S.chain[i]=null;S.mark=null;S.msg=null;ngRender();}},'aria-label':c?`Step ${i+1}: ${c[1]}. Tap to remove`:`Step ${i+1}: empty`},
        h('em',null,i===0?'First':i===1?'Then':'So'),c?h('span',null,h('b',null,CB_SYS[c[0]].n+': '),c[1]):h('span',{class:'cbph'},'tap a card below'));}));
    out.push(slots);
    out.push(h('div',{class:'cbdeck'},...S.deck.filter(id=>!S.chain.includes(id)).map(id=>{const c=L.cards[id];return h('button',{type:'button',class:'cbcard',disabled:lock,style:`--sc:${CB_SYS[c[0]].c}`,onclick:()=>{const j=S.chain.indexOf(null);if(j<0)return;S.chain[j]=id;S.mark=null;S.msg=null;ngRender();}},h('i'),c[1]);})));
  const decoy=Math.max(0,S.deck.length-3);
  return h('div',{class:'cbchbox'},h('div',{class:'cbcht'},h('b',null,'Cause chain'),h('small',null,'first, then, so')),h('small',{class:'cbnote cbnotew'},'Tap the 3 cards that happened, in order. '+(decoy?(decoy===1?'1 card does not':decoy+' cards do not')+' belong. Tap a card in a slot to take it back out.':'Tap a card in a slot to take it back out.')),...out);}
function cbShowMsg(){requestAnimationFrame(()=>{const m=document.querySelector('#ngMain .cbmsg');if(m)try{m.scrollIntoView({block:'nearest',behavior:Art.reduced()?'auto':'smooth'});}catch(e){}});}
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
  G.tries++;G.miss++;S.msg=['no',lines];fx.pop({icon:'pulse',text:'Not quite. Read why.',kind:'oops'});ngRender();cbShowMsg();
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
  G.tries++;G.miss++;S.msg=['no',lines];fx.pop({icon:'bolt',text:'Signal lost. Read why.',kind:'oops'});ngRender();cbShowMsg();
  ngSay('Read the ✗ lines. Tap × to cut the path where it broke, then rebuild it.','alert','.cbpath');
}

/* ---------------- board: built once, redrawn in place ---------------- */
function cbStatic(G){const S=G.st;if(!S.svg)return;S.svg.innerHTML=cbBoard(G);if(G.L.kind!=='case'){const hd=document.querySelector('#ngMain .cbhead');if(hd)hd.innerHTML=cbHead(G);}}
function cbBuild(G){
  const S=G.st,svg=ngSvg(340,760,'','ngsvg cbsvg',G.L.kind==='signal'?'Nervous system scan':'Full body scan');S.svg=svg;
  cbStatic(G);return h('div',{class:'cbwrap'},svg);
}
/* the case file beside the scan: patient, test results and the cause chain (or the signal path) */
function cbCase(G){
  const S=G.st,L=G.L,lock=S.busy||G.done,out=[];
  if(L.kind!=='case'){
    out.push(h('div',{class:'cbstimc'},svgEl(`<svg viewBox="290 70 156 120" class="cbstim" role="img" aria-label="Stimulus">${cbStimArt(L.stim)}</svg>`),h('div',null,h('b',null,'Stimulus'),h('p',null,L.story))));
    out.push(h('div',{class:'cbchart cblog'},h('div',{class:'cbcht'},h('b',null,'Signal path'),h('small',null,'in the order the message travels')),
      h('ol',{class:'cbpath'},...S.path.map((k,i)=>h('li',{class:(S.bad===k?'bad ':'')+CB_NODE[k].k},h('span',null,CB_NODE[k].n),ngBtn('×',()=>{S.path.splice(i);S.bad=null;S.mark=null;S.msg=null;ngRender();},'ghost sm',{disabled:lock,'aria-label':'Remove from here'}))),
        S.path.length?null:h('li',{class:'cbph'},'Start with the receptor that senses the stimulus.')),
      h('div',{class:'cbaddh'},'Add the next stop:'),
      h('div',{class:'cbnodes'},...L.nodes.filter(k=>!S.path.includes(k)).map(k=>h('button',{type:'button',class:'cbnb '+CB_NODE[k].k,disabled:lock,onclick:()=>cbAdd(k)},CB_NODE[k].n)))));
  }else{
    out.push(h('div',{class:'cbpt'},h('div',{class:'cbpth'},I('user'),h('b',null,L.pt.who),h('small',null,'arrives with:')),h('ul',null,...L.pt.sym.map(x=>h('li',null,x)))));
    const rows=Object.keys(S.done||{}).map(k=>{const r=L.tests[k]||[CB_NORM[k][0],'normal','Normal.'];return h('tr',{class:r[1]},h('td',null,CB_TESTS[k].n),h('td',null,h('b',null,r[0]),' ',CB_TESTS[k].unit),h('td',null,h('span',{class:'cbtag '+r[1]},r[1])));});
    out.push(h('div',{class:'cbchart'},h('div',{class:'cbcht'},h('b',null,'Patient chart'),h('small',null,'test results')),rows.length?h('table',{class:'cbtab'},...rows):h('div',{class:'sfwait cbwait'},S.pick?'Run a test to see its result here.':'Pick where you think it starts, then run tests.')));
    out.push(cbChainUI(G));
  }
  if(S.msg)out.push(h('div',{class:'ppmsg cbmsg '+S.msg[0]},...S.msg[1]));
  return out;
}
/* side by side on wide screens: the scan fills the height left on the screen, the case file takes the rest */
function cbFit(){
  const x=document.querySelector('#ngMain .cbx');if(!x)return;
  const row=innerWidth>900&&x.clientWidth>=640;x.classList.toggle('row',row);
  if(!row){x.style.height='';return;}
  const top=x.getBoundingClientRect().top+scrollY;
  x.style.height=Math.max(400,Math.floor(innerHeight-top-12))+'px';
}
addEventListener('resize',()=>{if(G&&G.key==='codeblue')requestAnimationFrame(cbFit);});

ngDef({key:'codeblue',name:'Code Blue',ic:'pulse',std:'MS-LS1-3 · LS1-8',subj:'life',cap3:true,wide:true,winDelay:900,
  short:'Read a body scan. Trace how body systems team up, and send messages from your senses to your brain.',
  menuDesc:'Patients arrive with symptoms. Predict which body system starts the problem, run tests on a body scan and build the cause chain. Then fire signals from your senses through nerves to your brain.',
  intro:'You run the scanner. **Predict** where a problem starts, run **tests** and build the **cause chain** across body systems. In signal levels, build the path a message takes from a receptor to the brain or a muscle.',
  howL:L=>L.kind==='signal'?['**Predict:** tap what you think happens first.','**Build the path:** tap the dots on the body, or the buttons, in the order the message travels. Start at the **receptor** that senses the stimulus. End at a **muscle** or **memory**.','Press **Send the signal**. If it stops, the red stop says why. Tap **×** to cut the path there and rebuild it. No mistakes earns 3 stars.']:['**Read the patient card,** then **predict:** tap the body system you think starts the problem.','**Run tests** that check your idea. Each test lights up a body system and fills the Patient chart. Only run tests that help: fewer is better (best is '+L.par+').','**Build the cause chain:** tap 3 cards in order (first, then, so). Not every card belongs. Press **Check the chain**. A wrong start or card is a mistake. No mistakes earns 3 stars.'],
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
    if(!S.svg||!S.svg.isConnected){const sc=h('div',{class:'cbscan'},cbBuild(G),h('div',{class:'cbmonw'},cbMon(G)));
      sc.addEventListener('click',e=>{const n=e.target.closest&&e.target.closest('.cbnode');if(n&&G.L.kind==='signal')cbAdd(n.dataset.node);});
      sc.addEventListener('keydown',e=>{const n=e.target.closest&&e.target.closest('.cbnode');if(n&&(e.key==='Enter'||e.key===' ')){e.preventDefault();const k=n.dataset.node,inHead=!!n.closest('.cbhead');cbAdd(k);setTimeout(()=>{const m=document.querySelector(`#ngMain ${inHead?'.cbhead':'.cbsvg'} [data-node="${k}"]`);if(m)m.focus();},0);}});
      ngRC(main,h('div',{class:'cbx '+(G.L.kind==='case'?'case':'sig')},sc,h('div',{class:'cbcase cbright'},...cbCase(G))));cbFit();requestAnimationFrame(cbFit);}
    else{cbStatic(G);const M=main.querySelector('.cbmonw');if(M)ngRC(M,cbMon(G));const R=main.querySelector('.cbcase');if(R)ngRC(R,...cbCase(G));}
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
