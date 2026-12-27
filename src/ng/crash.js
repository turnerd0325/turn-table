/* ================= PHYSICS: CRASH LAB (MS-PS2-1) =================
   "Apply Newton's third law to design a solution to a problem involving the motion of two colliding objects."
   A crash-test lab, three kinds of level:

   EQUAL AND OPPOSITE: a truck meets a car (both feel the same force; the lighter one changes speed more),
     carts that bounce, and carts that stick together.
   SOFTEN THE BLOW: an egg drop pad, a crumple-zone length that fits the engine, and finding the
     third-law partner of a force.
   DESIGN IT: choose a bumper-car bumper, design a phone case, and build a safe car for the crash test.

   Every level: PREDICT first. Pre/Post-Test (levels 2, 5, 8): one try, scored. No timers. */

SUBJ_GAMES.phys.push('crash');SUBJ_OF.crash='phys';
Object.assign(ART.P,{crash:'<path d="M3 16h11l2-4h-3l-2-3H6l-2 3H3z"/><circle cx="6.5" cy="17" r="1.6"/><circle cx="12" cy="17" r="1.6"/><path d="M18 6l1 3 3-1-2 3 2 2-3 0-1 3-1-3-2 1 1-3"/>'});

const CR_W=760,CR_H=420;
const CR_LEVELS=[
  /* Pack 1: Equal and opposite */
  {name:'Truck meets car',kind:'force',push:6000,opts:[3000,6000,12000],
   q:{t:'A big truck and a small car crash into each other. Which one feels the bigger push?',o:[['same','They feel the same size push'],['truck','The truck feels more','The bigger object doesn’t push harder. In every crash, each object pushes the other with an **equal and opposite** force.'],['car','The car feels more','It’s easy to mix up push and damage. The pushes are **equal and opposite**. The car changes speed more because it has **less mass**.']]},ans:'same',
   story:'A 2,000 kg truck and a 1,000 kg car crash at the same speed. The truck pushes the car with 6,000 N. Predict, then set the car’s push on the truck and choose which one changes speed more.',
   clue:'Newton’s third law: forces come in equal and opposite pairs.',
   fact:'Crash-test sensors show it every time: both vehicles feel the same force, but the lighter one is jolted harder.'},
  {name:'Bounce carts',kind:'carts',mode:'bounce',mA:1,v:2,opts:[0.5,1,2],goal:{a:0,b:2},
   q:{t:'Two carts of equal mass collide and bounce. What happens to the cart that was moving?',o:[['stop','It stops, and the other cart rolls on'],['both','Both carts roll on together','That happens when carts **stick**. Bouncing carts push each other apart, so with equal masses the moving cart **stops**.'],['back','It bounces straight back','A cart bounces back only off something **heavier**. With equal masses, the moving cart **stops** and passes on its motion.']]},ans:'stop',
   story:'Cart A (1 kg) rolls at 2 m/s into cart B. Predict, then choose B’s mass so cart A stops dead and cart B rolls on at 2 m/s.',
   clue:'Compare the masses. What happens with a lighter cart, a heavier one, an equal one?',
   fact:'Newton’s cradle works this way: equal steel balls pass the motion along the line.'},
  {name:'Sticky carts',kind:'carts',mode:'stick',mA:2,v:3,opts:[1,2,4,6],goal:{pair:1},
   q:{t:'Cart A sticks to cart B. If cart B is heavier, the stuck-together pair moves...',o:[['slow','More slowly'],['fast','Faster','A heavier cart B is harder to get moving. The same push shared by more mass gives a **slower** pair.'],['same','At the same speed as cart A','The motion is shared with cart B, so the pair moves **slower** than cart A did.']]},ans:'slow',
   story:'Cart A (2 kg) rolls at 3 m/s and sticks to cart B. Predict, then choose B’s mass so the stuck pair rolls at exactly 1 m/s.',
   clue:'Speed after = (mass of A × speed of A) ÷ (total mass).',
   fact:'Train cars couple this way: a moving car hooks onto a parked one, and both roll on more slowly.'},
  /* Pack 2: Soften the blow */
  {name:'Egg drop',kind:'pad',lim:25,pads:{con:['Concrete',0,0.002],wood:['Wood board',1,0.004],foam:['Foam',4,0.02],pil:['Pillow',15,0.05]},ans2:'foam',
   q:{t:'Why does a soft pad protect a falling egg?',o:[['time','It makes the egg stop more slowly'],['light','It makes the egg lighter','The pad can’t change the egg’s mass. It makes the stop take **longer**, which lowers the force.'],['none','It takes away the force','The ground still pushes on the egg. A soft pad spreads the stop over **more time**, so the force is **smaller**.']]},ans:'time',
   story:'An egg hits the ground at 5 m/s and cracks with more than 25 N of force. Predict, then choose the thinnest pad that saves it.',
   clue:'A longer stopping time means a smaller force. Force = 0.3 ÷ stopping time.',
   fact:'Gymnastics mats, playground wood chips and running shoes all work by making a stop take longer.'},
  {name:'Crumple zone',kind:'crumple',v:15,lim:14000,front:1.4,engine:0.6,
   q:{t:'For the passengers, should the front of a car be stiff or crumple in a crash?',o:[['crumple','It should crumple'],['stiff','It should be stiff','A stiff front stops the car in an instant, which means a **huge** force. A front that **crumples** makes the stop take longer.'],['none','It makes no difference','It matters a lot: crumpling makes the stop take **longer**, so the force on the passengers is **smaller**.']]},ans:'crumple',
   story:'A car hits a wall at 15 m/s. The force on the crash dummy must be under 14,000 N, and the 0.6 m engine must still fit in the 1.4 m front. Predict, then set the crumple zone length.',
   clue:'More crumple = a longer stop = a smaller force. But the crumple zone and engine share 1.4 m.',
   fact:'Modern cars crumple at the front and back on purpose, while a stiff cage keeps the space around the passengers.'},
  {name:'Find the partner',kind:'pairs',
   scenes:[['hammer','A hammer pushes a nail down.',[['nail','The nail pushes the hammer up'],['hand','Your hand pushes the hammer'],['earth','Gravity pulls the nail down']],'nail'],
           ['bat','A bat pushes a ball forward.',[['ground','The ground pushes the batter up'],['ball','The ball pushes the bat back'],['air','The air slows the ball']],'ball'],
           ['wall','A car pushes on a wall.',[['brake','The brakes slow the car'],['earth2','The ground holds the wall up'],['wall','The wall pushes the car back']],'wall']],
   q:{t:'Newton’s third-law partner forces act on...',o:[['two','Two different objects'],['one','The same object','If they acted on the same object they would cancel. Partner forces act on **two different objects**, so each one feels a push.'],['big','Only the bigger object','Both objects feel a push. Partner forces act on **two different objects**.']]},ans:'two',
   story:'Every push has a partner: an equal push back, on the other object. Predict, then find the third-law partner for each force.',
   clue:'The partner force swaps the two objects: “A pushes B” becomes “B pushes A”.',
   fact:'Rockets, swimmers and walkers all move by pushing on something that pushes back on them.'},
  /* Pack 3: Design it */
  {name:'Bumper cars',kind:'choose',crit:['Low force on riders','Lasts all summer','Safe to touch'],
   opts:{steel:['Steel bar',[0,1,1],'Hard: stops in an instant, so riders get a big jolt.'],foam:['Foam noodle',[1,0,1],'Soft, but it tears after a few days of bumps.'],spring:['Metal spring',[1,1,0],'Soft and strong, but fingers can get pinched.'],rub:['Rubber ring',[1,1,1],'Squashes to make each stop longer, then bounces back.']},ans2:'rub',
   q:{t:'Which bumper do you predict meets all three needs?',o:[['rub','Rubber ring'],['steel','Steel bar'],['foam','Foam noodle'],['spring','Metal spring']]},ans:'rub',
   story:'A theme park needs new bumpers for its bumper cars. Predict, test the four bumpers, then choose one.',
   clue:'A good bumper squashes to lengthen each stop, and it has to survive and be safe.',
   fact:'Real bumper cars use thick rubber rings: they make each crash longer and softer.'},
  {name:'Phone drop',kind:'mission',scene:'phone',
   acts:{corner:['Corner bumpers','Most drops land on a corner.',1],lip:['Raised lip around the screen','The screen doesn’t touch the floor face down.',1],gel:['Soft gel lining','Makes each stop take longer.',1],shell:['Hard shell only','It’s stiff, so the jolt passes straight to the phone.',0],block:['Thick foam block','It’s too big to fit in a pocket.',0]},
   q:{t:'What makes a phone case protect the phone in a fall?',o:[['soft','Parts that squash to make the stop longer'],['hard','A hard shell that can’t bend','A stiff shell stops the phone almost instantly, so the force is still **big**. Parts that **squash** make the stop longer.'],['heavy','Making the phone heavier','More mass means a **bigger** force when it stops. Parts that **squash** make the stop longer.']]},ans:'soft',
   story:'Design a case for a phone that falls 1.5 m onto tile. It must survive corner and face-down drops and still fit in a pocket. Predict, then choose the parts.',
   clue:'Choose every part that softens or blocks a hit. Skip parts that are stiff or too big.',
   fact:'Engineers drop-test phones hundreds of times from different angles to design their cases.'},
  {name:'Crash test',kind:'mission',scene:'car',
   acts:{crumple:['Crumple zone in front','Makes the car’s stop take longer.',1],belt:['Seatbelt','Stops the dummy along with the car, not on the dash.',1],bag:['Airbag','A soft cushion that lengthens the dummy’s stop.',1],cage:['Stiff cage around the seats','Keeps the space around the passengers safe.',1],steel:['Stiff steel front','It stops the car instantly, which means a huge force.',0]},
   q:{t:'What keeps the crash dummy safest?',o:[['long','Make the dummy’s stop take longer'],['strong','Make the whole car as stiff as possible','A car that is stiff **everywhere** stops in an instant, so the force is **huge**. Soft parts lengthen the stop, and a stiff cage protects the space.'],['heavy','Make the car heavier','A heavier car has **more** to stop, so the forces grow. Making the dummy’s stop **longer** is what lowers the force.']]},ans:'long',
   story:'Your car design goes into the crash test at 15 m/s. Predict, then choose the safety features that keep the force on the dummy low and the cabin safe.',
   clue:'Soft where you want a long stop, stiff where you need to keep space.',
   fact:'Crash-test ratings come from sensors inside dummies that measure the forces in each part of the body.'}
];
CR_LEVELS.forEach(L=>{if(L.q){L.q.m={};L.q.o=L.q.o.map(o=>{if(o[2])L.q.m[o[0]]=o[2];return [o[0],o[1]];});}});
const CR_PACKS={0:'Equal and opposite · PS2-1',3:'Soften the blow · PS2-1',6:'Design it · PS2-1'};

/* ---------------- painting helpers ---------------- */
const crTxt=(x,y,txt,fs,col,anc)=>`<text x="${x}" y="${y}" text-anchor="${anc||'start'}" font-size="${fs}" font-weight="900" fill="${col||'#fff'}" stroke="#1a1f2e" stroke-width="4" stroke-linejoin="round" paint-order="stroke" pointer-events="none">${txt}</text>`;
const crPill=(x,y,txt,o)=>{o=o||{};const fs=o.fs||15,w=Math.round(txt.length*fs*.56+18),ax=o.anchor==='middle'?x-w/2:o.anchor==='end'?x-w:x;
  return `<g pointer-events="none"><rect x="${ax}" y="${y-fs-4}" width="${w}" height="${fs+12}" rx="${(fs+12)/2}" fill="${o.bg||'#fff'}" opacity="${o.op||.96}"/><text x="${ax+w/2}" y="${y+1}" text-anchor="middle" font-size="${fs}" font-weight="900" fill="${o.fg||'#1b2a4a'}">${txt}</text></g>`;};
/* crash-test hall (realism kit): concrete wall with panel seams, ceiling light bars, polished floor */
const crBg=`<defs><linearGradient id="crbg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1e2531"/><stop offset=".45" stop-color="#2b3341"/><stop offset=".715" stop-color="#232a36"/><stop offset=".716" stop-color="#5a5f66"/><stop offset=".78" stop-color="#43474e"/><stop offset="1" stop-color="#2c2f34"/></linearGradient>
  <pattern id="crhaz" width="28" height="28" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="14" height="28" fill="#f2c230"/><rect x="14" width="14" height="28" fill="#1c1f24"/></pattern>
  <linearGradient id="crshine" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".45"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></linearGradient>
  <linearGradient id="crflr" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".25" stop-color="#fff" stop-opacity=".07"/><stop offset=".5" stop-color="#fff" stop-opacity=".13"/><stop offset=".75" stop-color="#fff" stop-opacity=".07"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
  <radialGradient id="crpool" cx=".5" cy="0" r="1"><stop offset="0" stop-color="#fff4d6" stop-opacity=".22"/><stop offset="1" stop-color="#fff4d6" stop-opacity="0"/></radialGradient>
  <linearGradient id="crfade" gradientUnits="userSpaceOnUse" x1="0" y1="300" x2="0" y2="372"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient><clipPath id="crrc"><rect y="301" width="760" height="44"/></clipPath>
  <radialGradient id="crvig" cx=".5" cy=".45" r=".8"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".38"/></radialGradient>
  <filter id="crglow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
  <rect width="${CR_W}" height="${CR_H}" fill="url(#crbg)"/><image href="art/crash-hall.webp" width="${CR_W}" height="${CR_H}" preserveAspectRatio="none"/>`;
/* a mirror image of a vehicle on the polished floor (y = where its wheels touch the floor) */
const crRefl=(m,y)=>`<g clip-path="url(#crrc)" opacity=".22" pointer-events="none"><g transform="translate(0 ${2*y}) scale(1 -1)">${m}</g></g>`;
const crVig=`<rect width="${CR_W}" height="${CR_H}" fill="url(#crvig)" pointer-events="none"/>`;
const crArrow=(x1,y,len,col,lab,up)=>{const x2=x1+len,d=Math.sign(len)||1;const lw=lab?lab.length*9+8:0,lx=Math.min(CR_W-lw/2-10,Math.max(lw/2+10,(x1+x2)/2));return `<g filter="url(#crglow)"><path d="M${x1} ${y}H${x2-d*14}" stroke="${col}" stroke-width="8" stroke-linecap="round"/><path d="M${x2} ${y}l${-d*18} -12v24z" fill="${col}"/></g>${lab?crTxt(lx,y+(up?-14:30),lab,15,col,'middle'):''}`;};
const crStar=(x,y,r)=>`<path d="${[...Array(16)].map((_,i)=>{const a=i*Math.PI/8,rr=i%2?r*.45:r;return (i?'L':'M')+(x+Math.cos(a)*rr).toFixed(1)+' '+(y+Math.sin(a)*rr).toFixed(1);}).join('')}Z" fill="#ffd23f" stroke="#ff7a1a" stroke-width="3"/>`;
/* photo vehicles (Dreamina, cut out): wheels touch y; the truck faces right, the car faces left */
const CR_IMG={truck:{w:245,h:132.3,x:-134},car:{w:170,h:64.6,x:-85}};
function crTruck(x,y,col,s){s=s||1;const I=CR_IMG.truck;return `<g transform="translate(${x} ${y}) scale(${s})">${RK.shadow(-8,18,128,7,.95)}<image href="art/truck.webp" x="${I.x}" y="${(18.5-I.h).toFixed(1)}" width="${I.w}" height="${I.h}"/>${crTxt(-40,-66,'2,000 kg',18,'#1f2937','middle').replace('stroke="#1a1f2e"','stroke="#fff"')}</g>`;}
function crCar(x,y,col,flip,s){s=s||1;const I=CR_IMG.car;if(!I.h)return RK.car(x,y+1,{col:col==='#e5484d'?'#c8202a':col,flip,s});return `<g transform="translate(${x} ${y}) scale(${flip?s:-s} ${s})">${RK.shadow(0,16,84,6,.95)}<image href="art/car.webp" x="${I.x}" y="${(17-I.h).toFixed(1)}" width="${I.w}" height="${I.h}"/></g>`;}
function crCart(x,y,m,col,lab){const w=Math.round(70+m*14),dk=RK.shade(col,-.4);return `<g transform="translate(${x} ${y})">${RK.shadow(w/2+4,6,w*.62,5,.8)}<rect x="2" y="-12" width="${w-4}" height="6" rx="2" fill="#3a3f47"/><rect x="0" y="-46" width="${w}" height="36" rx="6" fill="${col}"/><rect x="0" y="-46" width="${w}" height="36" rx="6" fill="url(#rk-lit)"/>${RK.tex([0,-46,w,36],'grain',.5)}<rect x="0" y="-46" width="${w}" height="5" rx="2.5" fill="url(#rk-steel)"/><rect x="3" y="-15" width="${w-6}" height="2" fill="${dk}" opacity=".6"/><rect x="${w-5}" y="-38" width="5" height="20" rx="2" fill="url(#rk-chrome)"/><rect x="0" y="-38" width="5" height="20" rx="2" fill="url(#rk-chrome)"/>${RK.wheel(16,-4,9,{spokes:0})}${RK.wheel(w-16,-4,9,{spokes:0})}${crTxt(w/2,-22,lab,15,'#fff','middle')}${crTxt(w/2,-56,m+' kg',14,'#ffe8a0','middle')}</g>`;}
const crCartW=m=>Math.round(70+m*14);
function crEgg(x,y,cr){return `<g transform="translate(${x} ${y})">${cr?'':RK.shadow(4,30,18,4,.6)}<path d="M0 -27C13 -27 21 -8 21 5C21 18 12 26 0 26C-12 26 -21 18 -21 5C-21 -8 -13 -27 0 -27Z" fill="#f1dfc2"/><path d="M0 -27C13 -27 21 -8 21 5C21 18 12 26 0 26C-12 26 -21 18 -21 5C-21 -8 -13 -27 0 -27Z" fill="url(#rk-sph)"/>${RK.tex('M0 -27C13 -27 21 -8 21 5C21 18 12 26 0 26C-12 26 -21 18 -21 5C-21 -8 -13 -27 0 -27Z','grain',.7)}<ellipse cx="-7" cy="-11" rx="4" ry="7" fill="#fff" opacity=".7" transform="rotate(14 -7 -11)"/>${cr?'<path d="M-19 -2l7 5 6-8 7 7 6-6 8 5" stroke="#6a4a24" stroke-width="2.2" fill="none" stroke-linejoin="round"/><path d="M-12 8q4 14 -10 22h44q-14-8-10-22" fill="#f5b81a" opacity=".9"/><ellipse cx="4" cy="30" rx="26" ry="5" fill="#f5c52e" opacity=".9"/><ellipse cx="0" cy="29" rx="8" ry="2.5" fill="#fff" opacity=".45"/>':''}</g>`;}
function crDummy(x,y,lean){const tgt=(cx,cy,r)=>`<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff"/><path d="M${cx} ${cy-r}A${r} ${r} 0 0 1 ${cx+r} ${cy}H${cx}ZM${cx} ${cy+r}A${r} ${r} 0 0 1 ${cx-r} ${cy}H${cx}Z" fill="#111"/>`;
  return `<g transform="translate(${x} ${y}) rotate(${lean||0})"><rect x="-6" y="-16" width="12" height="18" rx="5" fill="#2a2e35"/><rect x="-10" y="-44" width="20" height="31" rx="8" fill="#e8b81e"/><rect x="-10" y="-44" width="20" height="31" rx="8" fill="url(#rk-lit)"/><rect x="-4" y="-48" width="8" height="6" rx="2" fill="#2a2e35"/><circle cx="0" cy="-56" r="10.5" fill="#e8b81e"/><circle cx="0" cy="-56" r="10.5" fill="url(#rk-sph)"/>${tgt(0,-57,4.2)}${tgt(0,-30,4.6)}<path d="M-10 -40q-6 10 -3 22" stroke="#d4a312" stroke-width="5" fill="none" stroke-linecap="round"/></g>`;}
function crGauge(x,y,w,val,lim,max,lab){const f=Math.min(1,val/max),lf=lim/max,bad=val>lim;return `<g><rect x="${x}" y="${y}" width="${w}" height="20" rx="10" fill="#141824" stroke="#5a6278" stroke-width="2"/><rect x="${x+2}" y="${y+2}" width="${Math.max(0,(w-4)*f)}" height="16" rx="8" fill="${bad?'#e5484d':'#3fc07c'}"/><path d="M${x+w*lf} ${y-6}v32" stroke="#ffd23f" stroke-width="3" stroke-dasharray="4 3"/>${crTxt(x+w*lf,y-10,'limit',12,'#ffd23f','middle')}${crTxt(x,y+42,lab,14,bad?'#ff9a9a':'#9fe6b8')}</g>`;}
const crN=n=>Math.round(n).toLocaleString('en-US');

/* ---------------- board ---------------- */
function crArt(G){const S=G.st,L=G.L,T=S.t||0,R=!!S.res&&T>=1;let t=crBg;
  if(L.kind==='force'){const tc=.45,pre=Math.min(1,T/tc),post=Math.max(0,(T-tc)/(1-tc)),hit=S.res&&T>=tc;
    const tx=126+150*pre+(hit?40*post:0),cx=590-150*pre+(hit?80*post:0);
    {const veh=crTruck(tx,300,'#2f7ae0',.9)+crCar(cx+70,300,'#e5484d',true,.9);t+=crRefl(veh,316)+veh;}
    if(hit&&T<tc+.25)t+=crStar(cx+5,250,34);
    const yA=136;t+=crArrow(cx-6,yA,150,'#ffb84a','truck pushes car: 6,000 N',true);
    if(S.fv)t+=crArrow(cx-14,yA+70,-Math.round(150*S.fv/6000),R?(S.fv===L.push?'#3fc07c':'#e5484d'):'#7ad0ff',`car pushes truck: ${crN(S.fv)} N`,true);
    else t+=crTxt(cx-20,yA+76,'car pushes truck: ? N',15,'#7ad0ff','end');
    t+=crTxt(30,60,'Truck 2,000 kg',16,'#9fd0ff')+crTxt(730,60,'Car 1,000 kg',16,'#ffb0b0','end');
    if(R){t+=crPill(380,390,`Truck slowed by 3 m/s · car slowed by 6 m/s`,{anchor:'middle',fs:15});}}
  else if(L.kind==='carts'){const tc=.42,mA=L.mA,mB=S.mb,wA=crCartW(mA),xB0=400,y=292;let xa=90,xb=xB0,va=null,vb=null;
    t+=`<rect x="30" y="${y}" width="700" height="14" rx="7" fill="#9aa3b4"/><rect x="30" y="${y}" width="700" height="5" rx="3" fill="#cfd5df"/>${[...Array(15)].map((_,i)=>`<path d="M${50+i*47} ${y+14}v10" stroke="#9aa3b4" stroke-width="2"/>${crTxt(50+i*47,y+42,String(i*.5),11,'#9aa3b4','middle')}`).join('')}${crTxt(730,y+62,'metres',11,'#9aa3b4','end')}`;
    if(mB){const o=crOut(L,mB);va=o.a;vb=o.b;if(S.res){if(T<tc)xa=90+(xB0-wA-90)*T/tc;else{const d=(T-tc)/(1-tc);xa=xB0-wA+va*120*d;xb=xB0+vb*120*d;}}
      if(L.mode==='stick'&&S.res&&T>=tc)xa=xb-wA;
      t+=crCart(xa,y,mA,'#2f7ae0','A')+crCart(xb,y,mB,'#e07a1a','B');if(L.mode==='stick')t+=`<rect x="${xb-6}" y="${y-38}" width="8" height="22" rx="2" fill="#3fc07c" opacity=".9"/>`;
      if(S.res&&T>=tc&&T<tc+.18)t+=crStar(xB0,y-30,26);
      if(!S.res)t+=crArrow(xa+wA/2-30,y-90,90,'#7ad0ff',`${L.v} m/s`,true);}
    else t+=crCart(xa,y,mA,'#2f7ae0','A')+`<rect x="${xB0}" y="${y-46}" width="110" height="40" rx="8" fill="none" stroke="#e07a1a" stroke-width="3" stroke-dasharray="8 6"/>`+crTxt(xB0+55,y-20,'cart B?',15,'#ffb84a','middle');
    t+=crTxt(30,70,L.mode==='stick'?'Carts stick together (Velcro)':'Carts bounce apart (springs)',17,'#fff');
    t+=crTxt(30,100,L.mode==='stick'?'Goal: the stuck pair rolls at 1 m/s':'Goal: A stops, B rolls at 2 m/s',15,'#ffd23f');
    if(R){const ok=crCartsOk(L,mB);t+=crPill(380,400,L.mode==='stick'?`Pair rolls at ${crFmt(vb)} m/s`:`A: ${crFmt(va)} m/s · B: ${crFmt(vb)} m/s`,{anchor:'middle',fs:16,bg:ok?'#1f9d55':'#e5484d',fg:'#fff'});}}
  else if(L.kind==='pad'){const ids=Object.keys(L.pads);
    ids.forEach((id,i)=>{const P=L.pads[id],x=24+i*184,on=S.pick===id,base=356,th=Math.max(6,P[1]*5),hitT=.6,eh=S.res&&on?Math.min(1,T/hitT):0;
      t+=`<g data-z="o${id}" role="button" tabindex="0" aria-label="${P[0]}, ${P[1]} cm thick" class="crz"><rect x="${x}" y="50" width="172" height="356" rx="14" fill="${on?'#3a3420':'#262c3a'}" stroke="${on?'#ffd23f':'#4a5268'}" stroke-width="${on?4:2}"/>`;
      t+=crPad(id,x+86,base,th)+crTxt(x+86,78,P[0],16,'#fff','middle')+crTxt(x+86,98,P[1]?P[1]+' cm thick':'no pad',13,'#c9d2e6','middle');
      const ey=on&&S.res?150+(base-th-26-150)*eh:150,cracked=R&&on&&0.3/P[2]>L.lim;t+=crEgg(x+86,ey,cracked);
      if(R&&on){const F=0.3/P[2];t+=crTxt(x+86,base-th-70,`stop: ${P[2]} s`,13,'#fff','middle')+crPill(x+86,base+40,`${crN(F)} N`,{anchor:'middle',fs:16,bg:F>L.lim?'#e5484d':'#1f9d55',fg:'#fff'});}
      t+=`</g>`;});}
  else if(L.kind==='crumple'){const len=S.len||0,sc=240,cab=230,frontX=cab+L.front*sc,wall=frontX+4,eng=L.engine*sc,cz=len*sc,tc=.45,
      off=S.res?Math.max(0,1-T/tc)*170:170*(S.res?0:0),sq=S.res&&T>tc?cz*.75*Math.min(1,(T-tc)/(1-tc)*2):0,clash=len+L.engine>L.front+1e-9,y0=210;
    t+=`<rect x="0" y="330" width="${CR_W}" height="90" fill="#33363c"/>${RK.tex([0,330,CR_W,90],'asphalt',1)}<rect x="0" y="330" width="${CR_W}" height="90" fill="url(#crflr)"/><path d="M0 334H760" stroke="#e2b934" stroke-width="3" stroke-dasharray="26 18" opacity=".85"/><rect x="${wall}" y="120" width="44" height="214" fill="url(#crhaz)"/><rect x="${wall}" y="120" width="44" height="214" fill="url(#rk-t-concrete)"/><rect x="${wall}" y="120" width="44" height="214" fill="url(#rk-litH)"/><rect x="${wall}" y="120" width="44" height="8" fill="url(#rk-steel)"/>`+crTxt(wall+22,110,'wall',14,'#ffd23f','middle');
    t+=`<g transform="translate(${sq-off} 0)">${RK.shadow((30+frontX)/2,330,(frontX-30)/2+20,8,.9)}${crShell(30,cab,y0+20,y0+110,'#2b66c6')}${crDummy(170,y0+70,R&&len?(crCrF(L,len)>L.lim?40:14):0)}
      <path d="M${cab} ${y0+30}Q${cab} ${y0+22} ${cab+10} ${y0+22}H${frontX-cz}V${y0+110}H${cab}Z" fill="#1f4f9e"/><path d="M${cab} ${y0+30}Q${cab} ${y0+22} ${cab+10} ${y0+22}H${frontX-cz}V${y0+110}H${cab}Z" fill="url(#rk-lit)"/><rect x="${cab+4}" y="${y0+26}" width="${Math.max(0,frontX-cz-cab-8)}" height="80" rx="4" fill="#0e1a30" opacity=".55"/>
      <rect x="${cab+8}" y="${y0+30}" width="${eng-12}" height="70" rx="6" fill="#5d636c"/>${RK.tex([cab+8,y0+30,eng-12,70],'grain',.8)}<rect x="${cab+8}" y="${y0+30}" width="${eng-12}" height="70" rx="6" fill="url(#rk-lit)"/><g stroke="#3a3f47" stroke-width="3">${[0,1,2,3,4].map(k=>`<path d="M${cab+20+k*((eng-36)/4)} ${y0+36}v14"/>`).join('')}</g><circle cx="${cab+eng-20}" cy="${y0+82}" r="9" fill="url(#rk-chrome)"/>${crTxt(cab+eng/2,y0+64,'engine',14,'#fff','middle')}${crTxt(cab+eng/2,y0+84,'0.6 m',12,'#dfe3ea','middle')}
      <path d="M60 ${y0+110}A30 30 0 0 1 120 ${y0+110}M${cab+60} ${y0+110}A30 30 0 0 1 ${cab+120} ${y0+110}" fill="#111317"/>${RK.wheel(90,324,22)}${RK.wheel(cab+90,324,22)}</g>`;
    if(cz>0){const x0=frontX-cz+sq-off,x1=frontX-off,N=Math.max(3,Math.round(len*10));t+=`<path d="M${x0} ${y0+20}${[...Array(N)].map((_,i)=>`L${x0+(x1-x0)*(i+.5)/N} ${y0+(i%2?20:38)}L${x0+(x1-x0)*(i+1)/N} ${y0+20}`).join('')}V${y0+110}${[...Array(N)].map((_,i)=>`L${x1-(x1-x0)*(i+.5)/N} ${y0+(i%2?110:92)}L${x1-(x1-x0)*(i+1)/N} ${y0+110}`).join('')}Z" fill="#e89a32" stroke="#7a4a12" stroke-opacity=".6" stroke-width="1.4"/><rect x="${x0}" y="${y0+20}" width="${x1-x0}" height="90" fill="url(#rk-lit)" pointer-events="none"/>${[...Array(N)].map((_,i)=>`<path d="M${x0+(x1-x0)*(i+1)/N} ${y0+24}V${y0+106}" stroke="#7a4a12" stroke-width="1.4" opacity=".55"/>`).join('')}`+crTxt((x0+x1)/2,y0+136,'crumple '+len.toFixed(1)+' m',13,'#ffb84a','middle');}
    if(clash&&!S.res)t+=`<rect x="${frontX-cz}" y="${y0+16}" width="${Math.max(0,cab+eng-(frontX-cz))}" height="98" fill="#e5484d" opacity=".55"/>`+crTxt(cab+eng,y0+6,'no room for the engine!',14,'#ff9a9a','middle');
    if(!S.res)t+=`<path d="M${cab} 388H${frontX}" stroke="#c9d2e6" stroke-width="2"/><path d="M${cab} 380v16M${frontX} 380v16" stroke="#c9d2e6" stroke-width="2"/>`+crTxt((cab+frontX)/2,410,'front of the car: 1.4 m',13,'#c9d2e6','middle');
    if(len>0){const F=crCrF(L,len),k=S.res?Math.min(1,Math.max(0,(T-tc)/(1-tc))):0;t+=crGauge(30,58,360,F*k,L.lim,30000,S.res?`Force on dummy: ${crN(F*k)} N`:'Force on dummy: press Crash');}
    if(S.res&&T>tc&&T<tc+.3)t+=crStar(wall,y0+60,34);}
  else if(L.kind==='pairs'){L.scenes.forEach((sc,i)=>{const x=14+i*248,pick=S.pairs[i],ok=R?pick===sc[3]:null;
      t+=`<rect x="${x}" y="14" width="236" height="392" rx="16" fill="#262c3a" stroke="${R?(ok?'#3fc07c':'#e5484d'):'#4a5268'}" stroke-width="${R?4:2}"/><g transform="translate(${x+118} 138) scale(.74) translate(${-(x+118)} -170)">${crScene(sc[0],x+118,170,!!pick)}</g>`+crTxt(x+118,44,sc[1],13.5,'#fff','middle')+crTxt(x+118,262,'Its partner force:',12,'#9aa3b4','middle');
      sc[2].forEach(([k,lab],j)=>{const y=274+j*42,on=pick===k,bad=R&&on&&!ok;t+=`<g data-z="p${i}${k}" role="button" tabindex="0" aria-label="${lab}" aria-pressed="${on}" class="crz"><rect x="${x+10}" y="${y}" width="216" height="36" rx="10" fill="${on?(bad?'#5a1e22':'#c2410c'):'#1c2230'}" stroke="${on?'#ffd23f':'#4a5268'}" stroke-width="2"/><text x="${x+118}" y="${y+23}" text-anchor="middle" font-size="12.5" font-weight="800" fill="#fff">${lab}</text></g>`;});});}
  else if(L.kind==='choose'){const ids=Object.keys(L.opts),tested=S.tested;
    ids.forEach((id,i)=>{const o=L.opts[id],x=14+i*186,on=S.pick===id,ok=R&&on?id===L.ans2:null;
      t+=`<g data-z="o${id}" role="button" tabindex="0" aria-label="${o[0]}" class="crz"><rect x="${x}" y="12" width="176" height="396" rx="14" fill="${on?'#3a3420':'#262c3a'}" stroke="${R&&on?(ok?'#3fc07c':'#e5484d'):on?'#ffd23f':'#4a5268'}" stroke-width="${on?4:2}"/>${crBumper(id,x+88,78)}<text x="${x+88}" y="140" text-anchor="middle" font-size="15" font-weight="900" fill="#fff">${o[0]}</text>`;
      L.crit.forEach((c,j)=>{const y=172+j*48,pass=o[1][j];t+=`<rect x="${x+10}" y="${y-20}" width="156" height="40" rx="8" fill="${tested?(pass?'#173a2a':'#3a1a1e'):'#1c2230'}"/><text x="${x+18}" y="${y+5}" font-size="12" font-weight="800" fill="#dbe2f0">${c}</text><text x="${x+156}" y="${y+6}" text-anchor="end" font-size="18" font-weight="900" fill="${tested?(pass?'#3fc07c':'#ff6a6a'):'#5a6278'}">${tested?(pass?'✓':'✗'):'?'}</text>`;});
      if(tested)t+=crWrap(o[2],22).map((ln,q)=>`<text x="${x+14}" y="${334+q*15}" font-size="11.5" font-weight="700" fill="#b8c2d8">${ln}</text>`).join('');t+=`</g>`;});
    if(S.busy)t+=`<rect width="${CR_W}" height="${CR_H}" fill="#000" opacity=".3"/>`+crPill(380,210,'Testing…',{anchor:'middle',fs:20,bg:'#1b2a4a',fg:'#fff'});}
  else if(L.kind==='mission')t+=L.scene==='phone'?crPhoneScene(G,T,R):crCarScene(G,T,R);
  return t+crVig;}
const crWrap=(s,n)=>{const w=s.split(' '),o=[''];w.forEach(x=>{if((o[o.length-1]+' '+x).trim().length>n)o.push('');o[o.length-1]=(o[o.length-1]+' '+x).trim();});return o;};
const crFmt=v=>(Math.round(v*100)/100).toString();
function crOut(L,mB){const mA=L.mA,v=L.v;if(L.mode==='stick'){const u=mA*v/(mA+mB);return {a:u,b:u};}return {a:(mA-mB)/(mA+mB)*v,b:2*mA/(mA+mB)*v};}
function crCartsOk(L,mB){const o=crOut(L,mB);return L.mode==='stick'?Math.abs(o.b-L.goal.pair)<.01:Math.abs(o.a-L.goal.a)<.01&&Math.abs(o.b-L.goal.b)<.01;}
const crCrF=(L,len)=>70*L.v/(2*len/L.v);
function crPad(id,x,y,th){const slab=(yy,hh)=>`<rect x="${x-70}" y="${yy}" width="140" height="${hh}" fill="#8c9096"/>${RK.tex([x-70,yy,140,hh],'concrete',1)}<rect x="${x-70}" y="${yy}" width="140" height="${hh}" fill="url(#rk-lit)"/>`;
  if(id==='con')return slab(y-6,30);
  const base=slab(y,24);
  if(id==='wood')return base+RK.shadow(x+4,y+2,66,4,.7)+`<rect x="${x-62}" y="${y-th}" width="124" height="${th}" rx="1" fill="#b47a40"/>${RK.tex([x-62,y-th,124,th],'wood',.9)}<rect x="${x-62}" y="${y-th}" width="124" height="${th}" fill="url(#rk-lit)"/>`;
  if(id==='foam')return base+RK.shadow(x+4,y+2,66,4,.7)+`<rect x="${x-62}" y="${y-th}" width="124" height="${th}" rx="5" fill="#33b6c6"/>${RK.tex([x-62,y-th,124,th],'foam',1)}<rect x="${x-62}" y="${y-th}" width="124" height="${th}" rx="5" fill="url(#rk-lit)"/>`;
  const pd=`M${x-66} ${y}q-6 -${th/2} 4 -${th}h124q10 ${th/2} 4 ${th}z`;
  return base+RK.shadow(x+4,y+2,70,5,.7)+`<path d="${pd}" fill="#ece4f6"/>${RK.tex(pd,'grain',.8)}<path d="${pd}" fill="url(#rk-lit)"/><path d="M${x-30} ${y-th/2}q30 -10 60 0M${x-50} ${y-th*.75}q50 -6 100 0" stroke="#c9bce0" stroke-width="2" fill="none"/><path d="M${x-62} ${y-th+3}h124" stroke="#fff" stroke-width="2" opacity=".7"/>`;}
/* a crash-test car seen from the side, cut away so the parts show. Rear at xr, the passenger cell ends at xc;
   y0 = beltline (top of the doors), yb = bottom of the body. The front section is drawn by the caller. */
function crShell(xr,xc,y0,yb,col){const dk=RK.shade(col,-.45),g=`M${xr} ${yb-14}V${y0+14}Q${xr} ${y0} ${xr+16} ${y0}H${xc}V${yb}H${xr+14}Q${xr} ${yb} ${xr} ${yb-14}Z`,
  rf=`M${xr+22} ${y0+1}C${xr+40} ${y0-30} ${xr+66} ${y0-50} ${xr+96} ${y0-51}H${xc-58}C${xc-34} ${y0-50} ${xc-16} ${y0-24} ${xc+4} ${y0+1}Z`,
  gl=`M${xr+36} ${y0-3}C${xr+52} ${y0-28} ${xr+72} ${y0-43} ${xr+98} ${y0-44}H${xc-60}C${xc-40} ${y0-43} ${xc-24} ${y0-22} ${xc-10} ${y0-3}Z`,mid=(xr+xc)/2+8;
  return `<path d="${rf}" fill="${col}"/><path d="${rf}" fill="url(#rk-paint)"/><path d="M${xr+70} ${y0-47}h40M${xr+130} ${y0-49}h30" stroke="#fff" stroke-width="2" opacity=".55"/><path d="${gl}" fill="url(#rk-glass)"/><path d="M${mid} ${y0-44}V${y0-3}" stroke="${dk}" stroke-width="5"/><path d="M${xr+60} ${y0-12}L${xr+94} ${y0-40}H${xr+110}L${xr+74} ${y0-10}Z" fill="#fff" opacity=".22"/>
<path d="${g}" fill="${col}"/><path d="${g}" fill="url(#rk-paint)"/>${RK.tex(g,'grain',.4)}<path d="M${xr+2} ${y0+22}H${xc}" stroke="#fff" stroke-opacity=".4" stroke-width="1.6"/><path d="M${xr} ${yb-20}H${xc}" stroke="${dk}" stroke-width="8" opacity=".5"/>
<path d="M${mid} ${y0+2}V${yb-22}M${xr+40} ${y0+2}V${yb-22}" stroke="${dk}" stroke-width="1.2" opacity=".8"/><rect x="${mid+12}" y="${y0+12}" width="12" height="3" rx="1.5" fill="${dk}"/><rect x="${xr-2}" y="${y0+16}" width="7" height="16" rx="2" fill="url(#rk-tail)"/>`;}
function crBumper(id,x,y){const g=c=>`<g transform="translate(${x} ${y})">${RK.shadow(4,22,52,6,.7)}${c}</g>`;
  if(id==='steel')return g(`<rect x="-46" y="-12" width="92" height="24" rx="4" fill="url(#rk-chrome)"/><rect x="-46" y="-12" width="92" height="24" rx="4" fill="url(#rk-litH)" opacity=".6"/><circle cx="-34" cy="0" r="3" fill="#5a626c"/><circle cx="34" cy="0" r="3" fill="#5a626c"/>`);
  if(id==='foam')return g(`<rect x="-50" y="-14" width="100" height="28" rx="14" fill="#f2559c"/>${RK.tex('M-36 -14H36A14 14 0 0 1 36 14H-36A14 14 0 0 1 -36 -14Z','foam',1)}<rect x="-50" y="-14" width="100" height="28" rx="14" fill="url(#rk-lit)"/><ellipse cx="-50" cy="0" rx="6" ry="9" fill="#b0306c"/><circle cx="-50" cy="0" r="3" fill="#6a1a40"/>`);
  if(id==='spring')return g(`<g transform="scale(1 .7)"><path d="M-50 0${[...Array(10)].map((_,i)=>`l5 ${i%2?24:-24} 5 ${i%2?-24:24}`).join('')}" stroke="#4e5660" stroke-width="6" fill="none" stroke-linejoin="round"/><path d="M-50 0${[...Array(10)].map((_,i)=>`l5 ${i%2?24:-24} 5 ${i%2?-24:24}`).join('')}" stroke="#d9dee4" stroke-width="2.4" fill="none" stroke-linejoin="round" transform="translate(-1 -1.5)"/></g>`);
  return g(`<ellipse cx="0" cy="0" rx="48" ry="26" fill="#25272b"/><ellipse cx="0" cy="0" rx="48" ry="26" fill="url(#rk-sph)" opacity=".55"/><ellipse cx="0" cy="1" rx="30" ry="12" fill="#121316"/><path d="M-38 -14q38 -14 76 0" stroke="#6a7078" stroke-width="2.4" fill="none" opacity=".7"/>`);}
function crScene(k,x,y,show){const g=c=>`<g transform="translate(${x} ${y})">${c}</g>`;
  if(k==='hammer')return g(`<rect x="-6" y="40" width="12" height="70" fill="#9aa3b4"/><path d="M-12 40h24l-12 14z" fill="#c9d2e6"/><rect x="-60" y="110" width="120" height="40" fill="#b07a3a" stroke="#5a3a1a" stroke-width="2"/><g transform="rotate(-8)"><rect x="-8" y="-110" width="16" height="110" rx="6" fill="#a8743a" stroke="#5a3a1a" stroke-width="2"/><rect x="-42" y="-16" width="84" height="30" rx="5" fill="#6a7080" stroke="#0b1018" stroke-opacity=".4" stroke-width="1.4"/><rect x="-42" y="-16" width="84" height="30" rx="5" fill="url(#rk-lit)"/></g>`+crArrow(-70,-4,0,'#ffb84a','',true)+`<path d="M-70 -30v50" stroke="#ffb84a" stroke-width="8" stroke-linecap="round"/><path d="M-70 36l-12 -18h24z" fill="#ffb84a"/><path d="M-70 36l-12 -18h24z" fill="url(#rk-lit)"/>`+crTxt(-70,-40,'hammer on nail',12,'#ffb84a','middle')+(show?`<path d="M70 50v-50" stroke="#7ad0ff" stroke-width="8" stroke-linecap="round"/><path d="M70 -16l-12 18h24z" fill="#7ad0ff"/>`+crTxt(70,74,'partner',12,'#7ad0ff','middle'):''));
  if(k==='bat')return g(`<g transform="rotate(-20)"><path d="M-100 8l90 -10q14 0 14 6t-14 6l-90 -4z" fill="#c8924a" stroke="#5a3a1a" stroke-width="2"/></g><circle cx="20" cy="-10" r="22" fill="#fff" stroke="#c8c8c8" stroke-width="2"/><path d="M6 -26q10 16 0 32M34 -26q-10 16 0 32" stroke="#e5484d" stroke-width="2" fill="none"/>`+crArrow(40,-60,70,'#ffb84a','bat on ball',true)+(show?crArrow(0,50,-70,'#7ad0ff','partner'):''));
  return g(`<rect x="40" y="-80" width="44" height="150" fill="url(#crhaz)"/><rect x="40" y="-80" width="44" height="150" fill="url(#rk-t-concrete)"/><rect x="40" y="-80" width="44" height="150" fill="url(#rk-litH)"/><rect x="40" y="-80" width="44" height="8" fill="url(#rk-steel)"/>`+crCar(-30,60,'#e5484d',false,.7)+crArrow(-40,-40,72,'#ffb84a','car on wall',true)+(show?crArrow(30,-4,-72,'#7ad0ff','partner'):'')+crStar(30,20,18));}
function crPhoneScene(G,T,R){const S=G.st,has=k=>S.acts.includes(k);let t=`<rect x="0" y="330" width="${CR_W}" height="90" fill="#d8d2c4"/>${[...Array(10)].map((_,i)=>`<path d="M${i*80} 330v90" stroke="#b8b2a4" stroke-width="2"/>`).join('')}<path d="M0 372H760" stroke="#b8b2a4" stroke-width="2"/>`;
  const drop=S.res?Math.min(1,T*1.1):0,big=has('block');[[200,-30,'corner drop',big?84:66],[540,0,'face-down drop',big?62:44]].forEach(([cx,rot,lab,ext],i)=>{const w=big?120:76,hgt=big?150:130,cy=150+(326-ext-150)*drop;
    t+=`<g transform="translate(${cx} ${cy}) rotate(${i?90:rot})">`;
    if(big)t+=`<rect x="${-w/2-6}" y="${-hgt/2-6}" width="${w+12}" height="${hgt+12}" rx="18" fill="#7ac0d8" stroke="#3a7a8a" stroke-width="3"/><rect x="${-w/2-6}" y="${-hgt/2-6}" width="${w+12}" height="${hgt+12}" rx="18" fill="url(#rk-lit)"/>`;
    if(has('gel'))t+=`<rect x="-44" y="-71" width="88" height="142" rx="16" fill="#b8f0d8" opacity=".9"/>`;
    t+=`<rect x="-40" y="-67" width="80" height="134" rx="14" fill="${has('shell')?'#4a5268':'#20242e'}" stroke="#111" stroke-width="3"/><rect x="-32" y="-56" width="64" height="112" rx="6" fill="#3a6ad8"/><rect x="-32" y="-56" width="64" height="40" rx="6" fill="#fff" opacity=".15"/>`;
    if(has('lip'))t+=`<rect x="-36" y="-62" width="72" height="124" rx="10" fill="none" stroke="#ffb84a" stroke-width="5"/>`;
    if(has('corner'))[[-40,-67],[40,-67],[-40,67],[40,67]].forEach(([a,b])=>{t+=`<circle cx="${a}" cy="${b}" r="11" fill="#ff7a3a" stroke="#8a3a1a" stroke-width="2"/>`;});
    if(R&&!S.res.ok&&((i===0&&!has('corner'))||(i===1&&!has('lip'))||!has('gel')))t+=`<path d="M-20 -40l14 22-10 12 18 20" stroke="#fff" stroke-width="3" fill="none"/>`;
    t+=`</g>`+crTxt(cx,52,lab,15,'#fff','middle');});
  t+=`<g transform="translate(680 160)"><rect x="-40" y="-60" width="80" height="120" rx="8" fill="#5a4a3a" stroke="#2a2018" stroke-width="3"/><rect x="-32" y="-52" width="64" height="70" rx="6" fill="#3a2e22"/>${crTxt(0,84,'pocket',13,'#e8d8c0','middle')}</g>`;
  if(R)t+=crPill(380,404,S.res.ok?'Both drops survived, and it fits in a pocket!':S.res.why,{anchor:'middle',fs:15,bg:S.res.ok?'#1f9d55':'#e5484d',fg:'#fff'});return t;}
function crCarScene(G,T,R){const S=G.st,has=k=>S.acts.includes(k),wall=640,stiff=has('steel'),cz=has('crumple')&&!stiff;let t=`<rect x="0" y="330" width="${CR_W}" height="90" fill="#33363c"/>${RK.tex([0,330,CR_W,90],'asphalt',1)}<rect x="0" y="330" width="${CR_W}" height="90" fill="url(#crflr)"/><path d="M0 334H760" stroke="#e2b934" stroke-width="3" stroke-dasharray="26 18" opacity=".85"/><rect x="${wall}" y="110" width="60" height="224" fill="url(#crhaz)"/><rect x="${wall}" y="110" width="60" height="224" fill="url(#rk-t-concrete)"/><rect x="${wall}" y="110" width="60" height="224" fill="url(#rk-litH)"/><rect x="${wall}" y="110" width="60" height="8" fill="url(#rk-steel)"/>`;
  const k=S.res?Math.min(1,T/.55):0,sq=S.res&&T>.55?(cz?50:8)*Math.min(1,(T-.55)/.2):0,x=180+(wall-180-210)*k;
  t+=`<g transform="translate(${x} 0)">${RK.shadow(100,336,130,8,.9)}${crShell(-10,150,210,310,'#2b66c6')}<path d="M150 220Q150 212 160 212H${210-sq}V310H150Z" fill="#1f4f9e"/><path d="M150 220Q150 212 160 212H${210-sq}V310H150Z" fill="url(#rk-lit)"/><rect x="${200-sq}" y="236" width="10" height="16" rx="3" fill="url(#rk-lamp)"/><path d="M10 310A30 30 0 0 1 70 310M140 310A30 30 0 0 1 200 310" fill="#111317"/>`;
  if(has('cage'))t+=`<path d="M30 210l30 -46h80l40 46v100H30z" fill="none" stroke="#c9d2e6" stroke-width="5" stroke-dasharray="2 0"/>`;
  if(cz)t+=`<path d="M${170-sq} 216${[...Array(6)].map((_,i)=>`L${170-sq+(40)*(i+1)/6} ${i%2?216:236}`).join('')}V304H${170-sq}Z" fill="#ffb84a" stroke="#1a1f2e" stroke-width="2"/>`;
  if(stiff)t+=`<rect x="186" y="214" width="20" height="92" fill="#9aa3b4" stroke="#1a1f2e" stroke-width="2"/>`;
  const lean=R?(has('belt')?16:44):0;t+=crDummy(110,280,lean);if(has('belt'))t+=`<path d="M100 232l22 36" stroke="#1a1f2e" stroke-width="5"/>`;
  if(has('bag')&&R)t+=`<ellipse cx="152" cy="236" rx="20" ry="26" fill="#f4f4f4" stroke="#c8c8c8" stroke-width="2"/>`;
  t+=`${RK.wheel(40,314,22)}${RK.wheel(170,314,22)}</g>`;
  if(S.res&&T>.55&&T<.85)t+=crStar(wall-4,250,36);
  if(R){const F=S.res.F;t+=crGauge(40,70,340,F,15000,60000,`Force on dummy: ${crN(F)} N`);t+=crPill(380,404,S.res.ok?'Five-star crash rating!':S.res.why,{anchor:'middle',fs:15,bg:S.res.ok?'#1f9d55':'#e5484d',fg:'#fff'});}
  else t+=crTxt(40,90,'Crash test: 15 m/s into a wall',17,'#fff');
  return t;}

function crBuild(G){const S=G.st,svg=ngSvg(CR_W,CR_H,'','ngsvg crsvg','Crash test lab');S.svg=svg;
  svg.addEventListener('click',e=>{const n=e.target.closest&&e.target.closest('[data-z]');if(n)crTap(n.dataset.z);});
  svg.addEventListener('keydown',e=>{const n=e.target.closest&&e.target.closest('[data-z]');if(n&&(e.key==='Enter'||e.key===' ')){e.preventDefault();const k=n.dataset.z;crTap(k);setTimeout(()=>{const m=G.st.svg.querySelector(`[data-z="${k}"]`);if(m)m.focus();},0);}});
  crStatic(G);return h('div',{class:'crboard'},svg);}
function crStatic(G){if(G.st.svg)G.st.svg.innerHTML=crArt(G);}
function crTap(k){const S=G.st,L=G.L;if(S.busy||G.done)return;const c=k[0],v=k.slice(1);
  if(c==='p'){S.pairs[+v[0]]=v.slice(1);}
  else if(c==='o'){if(L.kind==='choose'&&!S.tested)return;S.pick=v;if(L.kind==='choose'){S.msg=null;S.mark=null;return ngRender();}}else return;
  S.res=null;S.t=null;S.msg=null;S.mark=null;ngRender();}

/* ---------------- right column ---------------- */
function crRight(G){const S=G.st,L=G.L,card=(t,sm,...k)=>h('div',{class:'crcard'},h('div',{class:'crcht'},h('b',null,t),sm?h('small',null,sm):null),...k),note=t=>h('p',{class:'crnote'},...ngRich(t));
  if(L.kind==='force')return h('div',{class:'crcol'},card('Newton’s third law',null,note('When two objects collide, each one pushes the other. Think about how big each push is.')));
  if(L.kind==='carts')return h('div',{class:'crcol'},card('The lab track',S.mb?`B = ${S.mb} kg`:'choose B',note(L.mode==='stick'?'**Speed after** = (mass A × speed A) ÷ (mass A + mass B)':'Bouncing carts push each other apart with equal and opposite forces.')));
  if(L.kind==='pad')return h('div',{class:'crcol'},card('Egg breaks above',`${L.lim} N`,note('**Force = 0.3 ÷ stopping time.** A pad that squashes makes the stop take longer.')));
  if(L.kind==='crumple'){const len=S.len,F=len?crCrF(L,len):null;return h('div',{class:'crcol'},card('Your design',len?`${len.toFixed(1)} m crumple`:'',h('table',{class:'crtab'},h('tr',null,h('td',null,'Stopping time'),h('td',null,h('b',null,len?(2*len/L.v).toFixed(2)+' s':'—'))),h('tr',null,h('td',null,'Room left for engine'),h('td',null,h('b',null,len?(L.front-len).toFixed(1)+' m':'—'))))),card('Needs',null,note('Force under **14,000 N**. Engine (0.6 m) still fits in the **1.4 m** front.')));}
  if(L.kind==='pairs')return h('div',{class:'crcol'},card('Partner forces',null,note('“A pushes B” has the partner “**B pushes A**”: same size, opposite direction, on the other object.')));
  if(L.kind==='mission')return h('div',{class:'crcol'},card('Design',`${S.acts.length} chosen`,note(L.scene==='phone'?'Choose every part that softens or blocks a hit. It must still fit in a pocket.':'Choose every feature that lowers the force on the dummy or protects the cabin.')));
  return h('div',{class:'crcol'},card(S.tested?'Choose':'Test first',S.tested?(S.pick?L.opts[S.pick][0]:'tap a bumper'):'',note(S.tested?'Tap the bumper that meets **every** need.':'Predict, then test all 4 bumpers.')));}

/* ---------------- side ---------------- */
function crSide(G){const S=G.st,L=G.L,lock=S.busy||G.done,out=[];let n=1;
  const step=(t,sm)=>h('div',{class:'osl'},h('span',{class:'stepchip'},String(n++)),t,sm?h('small',null,sm):null);
  const reset=()=>{S.res=null;S.t=null;S.mark=null;S.msg=null;};
  const q=(t,opts,key)=>h('div',{class:'sfq'},h('b',null,t),ngChoices(opts,S[key],v=>{if(L.kind==='choose'&&S.tested)return;S[key]=v;reset();ngRender();},{cls:'col',locked:lock||(L.kind==='choose'&&S.tested),label:t,mark:S.mark&&S.mark[key]?{[S[key]]:S.mark[key]}:null}));
  const chips=(vals,cur,set)=>h('div',{class:'crchips'},...vals.map(([v,l])=>h('button',{type:'button',class:'crchip'+(cur===v?' on':''),disabled:lock,'aria-pressed':cur===v?'true':'false',onclick:()=>{set(v);reset();ngRender();}},l)));
  const go=(lab,ok,fn)=>ngBtn([I('crash'),S.busy?' Running…':' '+lab],fn||crRun,'good',{disabled:lock||!ok,style:'width:100%;font-size:17px'});
  out.push(step('Predict'));out.push(q(L.q.t,ngMix(L.q.o),'top'));
  if(L.kind==='force'){out.push(step('Car’s push on the truck'));out.push(chips(L.opts.map(v=>[v,crN(v)+' N']),S.fv,v=>S.fv=v));out.push(step('Which changes speed more?'));out.push(chips([['truck','The truck'],['car','The car']],S.more,v=>S.more=v));out.push(go('Crash',S.top&&S.fv&&S.more));}
  else if(L.kind==='carts'){out.push(step('Choose cart B’s mass'));out.push(chips(L.opts.map(v=>[v,v+' kg']),S.mb,v=>S.mb=v));out.push(go('Roll cart A',S.top&&S.mb));}
  else if(L.kind==='pad'){out.push(step('Choose a pad','on the board'));out.push(go('Drop the egg',S.top&&S.pick));}
  else if(L.kind==='crumple'){out.push(step('Set the crumple zone'));const sl=h('input',{type:'range',min:.1,max:1.2,step:.1,value:S.len||.3,disabled:lock,'aria-label':'Crumple zone length in metres',class:'crrange'});
    sl.oninput=()=>{S.len=Math.round(+sl.value*10)/10;reset();ngRender();setTimeout(()=>{const e=document.querySelector('#ngSide .crrange');if(e)e.focus();},0);};
    out.push(h('div',{class:'crslide'},h('b',null,'Length:'),h('div',{class:'crsl'},sl,h('output',null,S.len?S.len.toFixed(1)+' m':'—'))));out.push(go('Crash',S.top&&S.len));}
  else if(L.kind==='pairs'){out.push(step('Choose each partner','on the board'));out.push(go('Check',S.top&&S.pairs.every(Boolean)));}
  else if(L.kind==='mission'){out.push(step('Choose the parts'));out.push(h('div',{class:'cracts'},...Object.keys(L.acts).map(k=>{const A=L.acts[k],on=S.acts.includes(k);return h('button',{type:'button',class:'cract'+(on?' on':''),disabled:lock,'aria-pressed':on?'true':'false',onclick:()=>{S.acts=on?S.acts.filter(x=>x!==k):S.acts.concat(k);reset();ngRender();}},h('b',null,A[0]));})));out.push(go(L.scene==='phone'?'Drop test':'Crash test',S.top&&S.acts.length));}
  else{if(!S.tested){out.push(step('Run the tests','all 4 bumpers'));out.push(go('Run the tests',S.top,crTest));}else{out.push(step('Choose the bumper','tap a card'));out.push(go('Choose it',!!S.pick));}}
  return out;}

/* ---------------- run and check ---------------- */
const crWait=ms=>new Promise(r=>setTimeout(r,ms));
async function crTest(){const S=G.st;if(S.busy||G.done)return;const ok=S.top===G.L.ans;S.predOk=ok;if(ngT()){S.tested=true;S.res={};return ngRender();}
  const key=G.key,lv=G.i,alive=()=>G&&G.key===key&&G.i===lv&&G.st===S;S.busy=true;ngRender();if(!Art.reduced())await crWait(900);if(!alive())return;S.busy=false;S.tested=true;S.res={};
  S.mark={top:ok?'ok':'no'};S.msg=[ok?'ok':'no',[h('div',null,ok?'✓ ':'✗ ',...ngRich(ok?'Good prediction. Now choose the bumper using the test results.':`The tests are in. ${G.L.opts[S.top][0]}: ${G.L.opts[S.top][2]}`))]];ngRender();}
function crEval(L,S){if(L.kind==='mission'){const miss=Object.keys(L.acts).filter(k=>L.acts[k][2]&&!S.acts.includes(k)),bad=S.acts.filter(k=>!L.acts[k][2]);
    if(L.scene==='car'){let F=60000;if(S.acts.includes('crumple')&&!S.acts.includes('steel'))F/=2.5;if(S.acts.includes('belt'))F/=1.6;if(S.acts.includes('bag'))F/=1.5;F=Math.round(F/10)*10;
      const why=bad.length?'Stiff front: a huge jolt':F>15000?'Force on the dummy too high':!S.acts.includes('cage')?'The cabin was crushed':null;return {ok:!why&&!miss.length,F,miss,bad,why:why||'Not every feature is there'};}
    const why=bad.includes('block')?'Too big for a pocket':bad.includes('shell')?'The hard shell passed on the jolt':miss.includes('corner')?'The corner drop cracked it':miss.includes('lip')?'The screen hit the floor':miss.includes('gel')?'The jolt was too strong':null;return {ok:!why,miss,bad,why};}
  return {};}
async function crRun(){const S=G.st,L=G.L;if(S.busy||G.done)return;S.res=crEval(L,S);if(ngT()||L.kind==='choose'||L.kind==='pairs'){S.t=1;return crCheck();}
  const key=G.key,lv=G.i,alive=()=>G&&G.key===key&&G.i===lv&&G.st===S;S.busy=true;S.t=0;ngRender();const N=30;
  for(let f=1;f<=N;f++){if(!Art.reduced())await crWait(55);if(!alive())return;S.t=f/N;crStatic(G);}S.busy=false;crCheck();}
function crCheck(){const S=G.st,L=G.L,lines=[],say=(ok,t)=>lines.push(h('div',null,ok?'✓ ':'✗ ',...ngRich(t)));let design,pred=S.top===L.ans,frac;S.mark={top:pred?'ok':'no'};S.t=1;
  if(L.kind==='force'){const fOk=S.fv===L.push,mOk=S.more==='car';design=fOk&&mOk;
    say(pred,pred?'Both feel the **same size** push, in opposite directions.':'The pushes are **equal and opposite**: 6,000 N each way.');
    say(fOk,fOk?'The car pushes the truck with **6,000 N**, back the other way.':`The car pushes the truck with ${crN(S.fv)} N? Third-law partners are always the **same size**: 6,000 N.`);
    say(mOk,mOk?'The **car** changes speed more, because it has half the mass.':'The same 6,000 N jolts the **lighter** car twice as much. The truck has more mass, so it changes speed less.');frac=(pred+fOk+mOk)/3;}
  else if(L.kind==='carts'){const o=crOut(L,S.mb);design=crCartsOk(L,S.mb);
    say(pred,pred?(L.mode==='stick'?'A heavier cart B makes the pair **slower**.':'Equal carts: the moving one **stops** and the other rolls on.'):(L.mode==='stick'?'The pair is **slower** when B is heavier.':'With equal masses the moving cart **stops**.'));
    if(L.mode==='stick')say(design,design?`**4 kg**: (2 × 3) ÷ (2 + 4) = **1 m/s**.`:`With ${S.mb} kg the pair rolls at ${crFmt(o.b)} m/s. (2 × 3) ÷ (2 + ${S.mb}) = ${crFmt(o.b)}. ${o.b>1?'Make B heavier.':'Make B lighter.'}`);
    else say(design,design?'Cart B is **1 kg**, the same as A: A stops dead and B rolls on at 2 m/s.':S.mb<L.mA?`A ${S.mb} kg cart B is lighter, so A keeps rolling at ${crFmt(o.a)} m/s and B shoots off at ${crFmt(o.b)} m/s.`:`A ${S.mb} kg cart B is heavier, so A bounces back at ${crFmt(-o.a)} m/s and B rolls slowly at ${crFmt(o.b)} m/s.`);frac=(pred+design)/2;}
  else if(L.kind==='pad'){const P=L.pads[S.pick],F=0.3/P[2];design=S.pick===L.ans2;
    say(pred,pred?'A soft pad makes the egg **stop more slowly**, so the force is smaller.':'A pad works by making the stop take **longer**.');
    say(design,design?`**Foam** stops the egg in 0.02 s: 15 N, under 25 N. It’s the thinnest pad that works.`:F>L.lim?`${P[0]} stops the egg in ${P[2]} s: ${crN(F)} N, so the egg cracks. Choose a pad that squashes more.`:`The ${P[0].toLowerCase()} saves the egg (${crN(F)} N), but it’s ${P[1]} cm thick. A thinner pad also works.`);frac=(pred+design)/2;}
  else if(L.kind==='crumple'){const len=S.len,F=crCrF(L,len),fit=len+L.engine<=L.front+1e-9;design=F<L.lim&&fit;
    say(pred,pred?'A front that **crumples** makes the stop longer, so the force is smaller.':'A stiff front stops in an instant: a **huge** force. Crumpling makes the stop **longer**.');
    say(design,design?`A **${len.toFixed(1)} m** crumple zone: ${crN(F)} N on the dummy, and the engine still fits.`:!fit?`A ${len.toFixed(1)} m crumple zone leaves only ${(L.front-len).toFixed(1)} m: the 0.6 m engine doesn’t fit. Shorten it.`:`A ${len.toFixed(1)} m crumple zone gives ${crN(F)} N on the dummy, over 14,000 N. Make it longer.`);frac=(pred+design)/2;}
  else if(L.kind==='pairs'){const bad=L.scenes.map((sc,i)=>S.pairs[i]===sc[3]?null:i).filter(x=>x!==null);design=!bad.length;
    say(pred,pred?'Partner forces act on **two different objects**.':'Partner forces act on **two different objects**, so they don’t cancel.');
    if(design)say(true,'All three partners found: each one swaps the two objects.');
    else if(bad.length===1){const i=bad[0],sc=L.scenes[i],pk=sc[2].find(o=>o[0]===S.pairs[i])[1],right=sc[2].find(o=>o[0]===sc[3])[1];say(false,`${sc[1]} “${pk}” is a different force. Swap the objects: **${right.toLowerCase()}**.`);}
    else say(false,`${bad.length} of your partners are other forces, like gravity or a push from something else. Swap the two objects in each push: ${bad.map(i=>'**'+L.scenes[i][2].find(o=>o[0]===L.scenes[i][3])[1].toLowerCase()+'**').join(', ')}.`);
    frac=(pred+design)/2;}
  else if(L.kind==='mission'){const R=S.res;design=R.ok;
    say(pred,pred?(L.scene==='phone'?'Parts that **squash** make the stop longer, so the force is smaller.':'A **longer stop** for the dummy means a smaller force.'):(L.scene==='phone'?'A case protects by making the stop **longer**.':'What protects the dummy is a **longer stop**.'));
    if(design)say(true,L.scene==='phone'?'Corner bumpers, a raised lip and soft gel: both drops survived and it fits in a pocket.':`Crumple zone, seatbelt, airbag and a stiff cage: only ${crN(R.F)} N on the dummy, and the cabin held.`);
    else{const parts=[];if(R.bad.length)parts.push(R.bad.map(k=>`**${L.acts[k][0]}**: ${L.acts[k][1]}`).join(' '));if(R.miss.length)parts.push('Missing: '+R.miss.map(k=>L.acts[k][0].toLowerCase()).join(', ')+'.');say(false,`${R.bad.length?'':R.why+'. '}${parts.join(' ')}`);}
    frac=(pred+design)/2;}
  else{design=S.pick===L.ans2;pred=S.predOk;const o=L.opts[S.pick],fails=L.crit.filter((c,j)=>!o[1][j]);
    say(pred,pred?'Your prediction was right.':`You predicted the ${L.opts[S.top][0].toLowerCase()}, but it misses: ${L.crit.filter((c,j)=>!L.opts[S.top][1][j]).join(', ').toLowerCase()}.`);
    say(design,design?`**${o[0]}** meets every need.`:`**${o[0]}** misses ${fails.length>1?'these needs':'this need'}: ${fails.join(', ').toLowerCase()}. ${o[2]}`);frac=(pred+design)/2;}
  const mq=!pred&&L.q.m&&L.q.m[S.top];if(mq&&L.kind!=='choose')lines[0]=h('div',null,'✗ ',...ngRich(mq));
  if(ngT())return ngTDone(frac);G.tries++;
  if(design){G.detail={mistakes:G.miss,prediction:pred?'right':'off'};S.msg=['ok',lines];fx.pop({icon:'crash',text:'Safe design!',kind:'great'});ngRender();ngWin(ngStars(G.miss+(pred?0:1),0,1),[G.miss?`${G.miss} mistake${G.miss>1?'s':''} along the way. `:'No mistakes! ',pred?'':'Your prediction was off, so this costs a star.']);return;}
  G.miss++;S.msg=['no',lines];fx.pop({icon:'crash',text:'Not yet. Read why.',kind:'oops'});ngRender();ngSay('Read the ✗ lines, change your answer, then try again.','alert','.crright');}

/* ---------------- definition ---------------- */
ngDef({key:'crash',name:'Crash Lab',ic:'crash',std:'MS-PS2-1',subj:'phys',cap3:true,wide:true,winDelay:900,
  short:'Crash trucks, carts and eggs to see Newton’s third law, then design crumple zones, bumpers and a five-star car.',
  menuDesc:'Run the crash-test lab. Measure the equal and opposite forces when a truck meets a car, choose cart masses for bounces and sticks, save an egg, size a crumple zone, find force partners, then design a bumper, a phone case and a safe car.',
  intro:'You run the crash-test lab. In every collision, each object pushes the other with an **equal and opposite** force. **Predict** first, then design to make crashes safer.',
  how:['**Predict**, then choose the masses, pads or parts.','**Run** the crash. A wrong answer is a mistake, and a wrong prediction costs a star.','No mistakes earns 3 stars.'],
  levels:CR_LEVELS,packs:CR_PACKS,
  cheer:['Safe design!','Crash expert!','Five-star engineer!'],
  thumb:()=>ngWrap('cr','#2a3142',`<defs><linearGradient id="crtb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a3142"/><stop offset=".74" stop-color="#1c2230"/><stop offset=".74" stop-color="#3a3f4a"/></linearGradient><pattern id="crth" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="16" fill="#ffd23f"/><rect x="8" width="8" height="16" fill="#1a1f2e"/></pattern></defs><rect width="320" height="180" fill="url(#crtb)"/>
    <rect x="262" y="40" width="30" height="96" fill="url(#crth)" stroke="#1a1f2e" stroke-width="2"/>
    <g transform="translate(70 0)"><path d="M10 134h150v-24q0-8-8-10l-26-6-20-20H64l-18 20-10 4q-8 4-8 12z" fill="#2f7ae0" stroke="#1a1f2e" stroke-width="2.4"/><path d="M10 134h150v-24q0-8-8-10l-26-6-20-20H64l-18 20-10 4q-8 4-8 12z" fill="url(#rk-lit)"/><path d="M68 78h18v16H56zM92 78h18l16 16H92z" fill="url(#rk-glass)" stroke="#1a1f2e" stroke-width="1.6"/><path d="M140 104l6 -6 6 8 6 -8 6 8v30h-24z" fill="#ffb84a" stroke="#1a1f2e" stroke-width="2"/><path d="M140 104l6 -6 6 8 6 -8 6 8v30h-24z" fill="url(#rk-lit)"/><circle cx="46" cy="136" r="12" fill="#20242e" stroke="#9aa3b4" stroke-width="2.4"/><circle cx="128" cy="136" r="12" fill="#20242e" stroke="#9aa3b4" stroke-width="2.4"/></g>
    <path d="${[...Array(16)].map((_,i)=>{const a=i*Math.PI/8,r=i%2?10:24;return (i?'L':'M')+(250+Math.cos(a)*r).toFixed(1)+' '+(98+Math.sin(a)*r).toFixed(1);}).join('')}Z" fill="#ffd23f" stroke="#ff7a1a" stroke-width="2.4"/>
    <path d="M30 40h70" stroke="#ffb84a" stroke-width="7" stroke-linecap="round"/><path d="M110 40l-16 -10v20z" fill="#ffb84a"/><path d="M110 40l-16 -10v20z" fill="url(#rk-lit)"/><path d="M216 40h-50" stroke="#7ad0ff" stroke-width="7" stroke-linecap="round"/><path d="M156 40l16 -10v20z" fill="#7ad0ff"/>`),
  mini:L=>h('span',{class:'wjmini'},I('crash')),
  start(G){G.st={res:null,t:null,mark:null,msg:null,busy:false,svg:null,top:null,fv:null,more:null,mb:null,pick:null,len:null,pairs:[null,null,null],acts:[],tested:false,predOk:null};},
  hud(G){return {label:'Mistakes',val:G.miss,target:'3 ★ = no mistakes, prediction right'};},
  render(G,main,side){const S=G.st;
    if(!S.svg||!S.svg.isConnected)ngRC(main,h('div',{class:'crmain'},h('div',{class:'crleft'},crBuild(G)),h('div',{class:'crright'},crRight(G),S.msg?h('div',{class:'ppmsg crmsg '+S.msg[0]},...S.msg[1]):null)));
    else{crStatic(G);const R=main.querySelector('.crright');if(R)ngRC(R,crRight(G),S.msg?h('div',{class:'ppmsg crmsg '+S.msg[0]},...S.msg[1]):null);}
    ngRC(side,...crSide(G));if(S.busy||G.done)return;if(S.msg&&!(G.L.kind==='choose'&&S.tested&&!S.pick))return;const L=G.L,say=(t,at)=>ngSay(t,null,at);
    if(S.top==null)return say('**Step 1:** Make your prediction.','#ngSide .sfq');
    if(L.kind==='choose'){if(!S.tested)return say('**Step 2:** Run the tests on all 4.','#ngSide .btn.good');if(!S.pick)return say('**Step 3:** Tap the bumper that meets every need.','.crleft');return say('**Last step:** Press Choose it.','#ngSide .btn.good');}
    const ready={force:S.fv&&S.more,carts:!!S.mb,pad:!!S.pick,crumple:!!S.len,pairs:S.pairs.every(Boolean),mission:S.acts.length>0}[L.kind];
    const tip={force:'**Step 2:** Set the car’s push, then choose which changes speed more.',carts:'**Step 2:** Choose cart B’s mass.',pad:'**Step 2:** Tap a pad on the board.',crumple:'**Step 2:** Slide to set the crumple zone length.',pairs:'**Step 2:** On the board, choose the partner for each force.',mission:'**Step 2:** Choose your parts.'}[L.kind];
    say(ready?'**Last step:** Press the green button.':tip,ready?'#ngSide .btn.good':L.kind==='pad'||L.kind==='pairs'?'.crleft':'#ngSide .crchips, #ngSide .crslide, #ngSide .cracts');},
  hints(G){const L=G.L;
    if(L.kind==='force')return [L.clue,'The partner of “truck pushes car” is “car pushes truck”, the same size.','Set **6,000 N**, and the **car** changes speed more.'];
    if(L.kind==='carts')return L.mode==='stick'?[L.clue,'(2 × 3) ÷ (2 + B) = 1, so 2 + B = 6.','Choose **4 kg**.']:[L.clue,'A lighter B lets A keep rolling. A heavier B bounces A back.','Choose **1 kg**, the same as cart A.'];
    if(L.kind==='pad')return [L.clue,'Concrete gives 150 N and wood 75 N. Both crack the egg.','Choose **foam**: 15 N, and only 4 cm thick.'];
    if(L.kind==='crumple')return [L.clue,'0.5 m gives 15,750 N: too much. The engine needs 0.6 m of the 1.4 m.','Any length from **0.6 to 0.8 m** works.'];
    if(L.kind==='pairs')return [L.clue,'Gravity and your hand are other forces, not partners.','The nail pushes the hammer, the ball pushes the bat, the wall pushes the car.'];
    if(L.kind==='mission')return L.scene==='phone'?[L.clue,'A hard shell alone is stiff. A foam block won’t fit in a pocket.','Choose **corner bumpers, the raised lip and soft gel**.']:[L.clue,'A stiff steel front makes the stop instant.','Choose the **crumple zone, seatbelt, airbag and stiff cage**.'];
    return [L.clue,'Steel is too hard and foam tears. Springs pinch.','Choose the **rubber ring**.'];},
  onHint(G){}
});

SC_BANK.push(
SQ('cr1','crash','When a truck and a car crash, how do the forces on each compare?',[
 [['same','equal','6000','6,000'],'You said the forces are equal. Great!',['How big is each push?','The same size.','Say "...the forces are equal..."']],
 [['opposite','other way','back','third','3rd'],'You named the directions. Excellent!',['Which way does each push go?','Opposite directions.','Say "...and opposite in direction."']]],
 'The forces are equal in size and opposite in direction: the truck pushes the car as hard as the car pushes the truck.','The forces on the truck and car are...'),
SQ('cr2','crash','How does a crumple zone protect people in a crash?',[
 [['longer','time','slow*','more time'],'You named the longer stop. Great!',['What does crumpling do to the stop?','It makes the stop take longer.','Say "...it makes the stop take longer..."']],
 [['less force','smaller force','lower force','force*','less'],'You linked it to force. Excellent!',['What happens to the force?','It gets smaller.','Say "...so the force on the people is smaller."']]],
 'The crumple zone makes the car take longer to stop, so the force on the people inside is smaller.','A crumple zone protects people by...'),
SQ('cr3','crash','Why does the lighter object change speed more in a collision?',[
 [['same force','equal','both'],'You said both feel the same force. Great!',['How do the forces compare?','They are equal.','Say "...both feel the same force..."']],
 [['less mass','lighter','mass'],'You linked it to mass. Excellent!',['Why does the lighter one change more?','It has less mass.','Say "...but the lighter one has less mass, so it changes speed more."']]],
 'Both objects feel the same force, but the lighter one has less mass, so the same force changes its speed more.','The lighter object changes speed more because...')
);
