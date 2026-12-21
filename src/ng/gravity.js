/* ================= PHYSICS 6: GRAVITY & SCALE (MS-PS2-4, ESS1-2, ESS1-3) =================
   Three kinds of level on one space board.
   SLINGSHOT (PS2-4): place planets of different mass (Moon, Earth, Jupiter) on glowing spots so
     gravity bends a probe's path through the gold ring. Predict first: hits the ring, misses, or
     crashes into a planet. Force arrows on the probe grow with mass and shrink with distance.
   ORBIT (ESS1-2): set the launch speed around a star. Predict crash / orbit / escape, then watch.
     Goal: a near-circular orbit. Heavier stars and closer orbits need more speed.
   SCALE (ESS1-3): use real data tables. Drag planets onto an AU distance line, pick the circle
     that matches each planet's size, and work out a pocket model of the solar system.
   The probe is simulated with small time steps (velocity Verlet), a = GM / d^2 toward each body.
   Pre/Post-Test (levels 2, 5, 8): one launch or one check, scored on the prediction and the result. */

SUBJ_GAMES.phys.push('gravity');SUBJ_OF.gravity='phys';
Object.assign(ART.P,{orbit:'<circle cx="12" cy="12" r="3.5"/><ellipse cx="12" cy="12" rx="10" ry="5" transform="rotate(-25 12 12)"/><circle cx="20" cy="8" r="1.6"/>'});

const GV_B={moon:{n:'Moon',gm:90000,r:10,c:'#c9c4bc',m:'1 Moon mass'},earth:{n:'Earth',gm:360000,r:17,c:'#3f8fe0',m:'4 Moon masses'},jupiter:{n:'Jupiter',gm:1440000,r:30,c:'#d9a066',m:'16 Moon masses'}};
/* note: the board uses game masses (each body 4x the one before) so the bends are visible */
function gvSim(bodies,p0,v0,o){
  o=o||{};let x=p0[0],y=p0[1],vx=v0[0],vy=v0[1];const dt=1/120,N=(o.secs||9)*120,pts=[[x,y]];let hit=null,ring=false,minD=1e9,maxD=0;
  const acc=(x,y)=>{let ax=0,ay=0;for(const b of bodies){const dx=b.x-x,dy=b.y-y,d2=dx*dx+dy*dy+60,d=Math.sqrt(d2);ax+=b.gm*dx/(d2*d);ay+=b.gm*dy/(d2*d);}return [ax,ay];};
  let [ax,ay]=acc(x,y);
  for(let i=0;i<N;i++){
    x+=vx*dt+.5*ax*dt*dt;y+=vy*dt+.5*ay*dt*dt;const [nx,ny]=acc(x,y);vx+=.5*(ax+nx)*dt;vy+=.5*(ay+ny)*dt;ax=nx;ay=ny;
    if(i%3===0)pts.push([x,y]);
    for(const b of bodies){const d=Math.hypot(b.x-x,b.y-y);if(o.center===b){minD=Math.min(minD,d);maxD=Math.max(maxD,d);}if(d<b.r+3){hit=b;break;}}
    if(hit)break;
    if(o.ring&&Math.hypot(o.ring[0]-x,o.ring[1]-y)<o.ring[2])ring=true;
    if(x<-60||x>820||y<-60||y>460)break;
  }
  pts.push([x,y]);
  return {pts,hit,ring,minD,maxD,out:x<-60||x>820||y<-60||y>460,x,y};
}
/* slingshot */
function gvSling(L,place){
  const bodies=Object.entries(place).map(([k,t])=>Object.assign({x:L.spots[k][0],y:L.spots[k][1]},GV_B[t]));
  const r=gvSim(bodies,L.p0,L.v0,{ring:L.ring,secs:8});
  r.res=r.hit?'crash':r.ring?'ring':'miss';return r;
}
function gvSlingSolve(L){
  const inv=[];Object.entries(L.inv).forEach(([t,n])=>{for(let i=0;i<n;i++)inv.push(t);});
  const spots=L.spots.map((_,i)=>i);let best=null;
  const rec=(k,place,used)=>{if(best)return;
    if(Object.keys(place).length&&gvSling(L,place).res==='ring'){best=Object.assign({},place);return;}
    if(k>=spots.length)return;
    rec(k+1,place,used);
    [...new Set(inv.filter((t,i)=>!used.includes(i)))].forEach(t=>{const i=inv.findIndex((x,j)=>x===t&&!used.includes(j));place[k]=t;rec(k+1,place,[...used,i]);delete place[k];});};
  rec(0,{},[]);return best;
}
/* orbit */
function gvOrbit(L,v){
  const star={x:380,y:210,gm:L.gm,r:24},r=gvSim([star],[380,210-L.rad],[v,0],{secs:11,center:star});
  r.res=r.hit?'crash':(r.out||r.maxD>Math.max(360,L.rad*3))?'escape':'orbit';
  r.round=r.res==='orbit'&&r.maxD/Math.max(1,r.minD)<=1.3;return r;
}
const GV_SPEEDS=[60,80,100,120,140,160,180,200,220,240,260,280];

const GV_PL={mercury:{n:'Mercury',au:.39,km:58,d:.38,c:'#a8a29a'},venus:{n:'Venus',au:.72,km:108,d:.95,c:'#e8c27a'},earth:{n:'Earth',au:1,km:150,d:1,c:'#3f8fe0'},mars:{n:'Mars',au:1.52,km:228,d:.53,c:'#d0613a'},
  jupiter:{n:'Jupiter',au:5.2,km:778,d:11.2,c:'#d9a066'},saturn:{n:'Saturn',au:9.5,d:9.4,c:'#e6cf8a'},neptune:{n:'Neptune',au:30,d:3.9,c:'#4a7ae0'}};

const GV_PACKS={0:'Pull of Gravity',3:'Orbits',6:'Scale It'};
const GV_LEVELS=[
  {kind:'sling',name:'First pull',p0:[40,300],v0:[150,0],ring:[560,180,26],inv:{earth:1},spots:[[300,230],[300,370],[470,300]],
   story:'Bend the probe’s path up through the gold ring. You have one Earth to place.',
   intro:'Tap a glowing spot, then tap a planet to place it there. **Predict** what the probe will do, then **Launch**.',
   clue:'Gravity always pulls toward the planet. To bend the path up, where must the planet be?',fact:'Gravity is always an attraction. There is no such thing as gravity that pushes objects away.'},
  {kind:'sling',name:'Just enough pull',p0:[40,240],v0:[150,0],ring:[620,150,26],inv:{moon:1,earth:1,jupiter:1},spots:[[360,150]],
   story:'Only one spot. Which world bends the probe just enough to reach the ring: the Moon, Earth or Jupiter?',
   clue:'More mass means a stronger pull. The Moon pulls too little, and Jupiter pulls too much.',fact:'Jupiter has about 318 times the mass of Earth. Its gravity has flung many comets right out of the solar system.'},
  {kind:'sling',name:'Near and far',p0:[40,120],v0:[150,0],ring:[660,330,26],inv:{earth:2},spots:[[260,190],[260,300],[470,200],[470,320]],
   story:'Two Earths. Steer the probe down to the far ring without crashing.',
   clue:'Gravity gets much weaker with distance. A planet close to the path bends it a lot; far away, only a little.',fact:'If you were twice as far from Earth’s center, gravity would pull you only one-quarter as hard.'},
  {kind:'orbit',name:'Into orbit',gm:2400000,rad:120,
   story:'Launch the satellite sideways at the right speed so it circles the star.',
   intro:'Pick a **launch speed**. Too slow and it falls in. Too fast and it escapes. Predict first!',
   clue:'An orbit is falling around something while moving sideways fast enough to keep missing it.',fact:'The International Space Station moves about 28,000 km/h. That’s the speed it needs to keep falling around Earth instead of into it.'},
  {kind:'orbit',name:'Heavier star',gm:4800000,rad:120,
   story:'Same distance, but this star has twice the mass. What speed keeps a circular orbit now?',
   clue:'More mass means a stronger pull, so the satellite needs more sideways speed to keep from falling in.',fact:'Stars near the center of our galaxy orbit a giant black hole at thousands of kilometers per second, because its mass is huge.'},
  {kind:'orbit',name:'Closer in',gm:2400000,rad:80,
   story:'Same star as before, but orbit much closer. Find the speed.',
   clue:'Gravity is stronger close in. A closer orbit needs a faster speed.',fact:'Mercury, the closest planet, orbits the Sun at about 47 km/s. Earth goes about 30 km/s, and Neptune only about 5 km/s.'},
  {kind:'scale',name:'Distance line',pl:['mercury','venus','earth','mars','jupiter'],max:6,tol:.22,
   story:'The table gives real distances in kilometers. Convert them to AU and place each planet on the line.',
   intro:'Distances are in **AU** (astronomical units). 1 AU is Earth’s distance from the Sun, about 150 million km.',
   clue:'Divide each distance by 150 million km. Mars: 228 ÷ 150 ≈ 1.5 AU.',fact:'The four inner planets fit inside 1.5 AU. Jupiter is more than three times farther out than Mars.'},
  {kind:'size',name:'Size lineup',rounds:['mars','neptune','jupiter'],
   story:'Earth is shown on the left. Pick the circle that is the right size for each planet.',
   clue:'Read the diameter compared with Earth. 2 means twice as wide as Earth; 0.5 means half as wide.',fact:'About 1,300 Earths could fit inside Jupiter, and about 1.3 million Earths could fit inside the Sun.'},
  {kind:'calc',name:'Pocket solar system',
   rounds:[{t:'The Sun (1,392,000 km wide) is shrunk to a ball **1 meter** wide. How wide is Earth (12,742 km)?',o:[['a','About 1 cm (a peppercorn)'],['b','About 10 cm (an orange)'],['c','About 1 mm (a grain of sand)'],['d','About 50 cm (a beach ball)']],a:'a',why:'12,742 ÷ 1,392,000 ≈ 0.009. 0.009 × 1 m ≈ 0.9 cm, about a peppercorn.'},
     {t:'At that scale, how far from the Sun ball is Earth (150,000,000 km away)?',o:[['a','About 108 meters (a football field)'],['b','About 1 meter (right next to it)'],['c','About 10 kilometers (across a city)'],['d','About 11 meters (a classroom)']],a:'a',why:'150,000,000 ÷ 1,392,000 ≈ 108. So Earth is about 108 Sun-widths away: 108 meters.'},
     {t:'Jupiter is 5.2 times farther from the Sun than Earth. How far away is it in the model?',o:[['a','About 560 meters'],['b','About 108 meters'],['c','About 52 meters'],['d','About 5 kilometers']],a:'a',why:'5.2 × 108 m ≈ 560 m. Space is mostly empty!'}],
   story:'Build a model of the solar system that fits in your town. Use the data to work out the sizes and distances.',
   clue:'Divide each real size or distance by the Sun’s real width, then multiply by 1 meter.',fact:'In a 1-meter-Sun model, the nearest star would be about 30,000 km away, almost all the way around Earth.'}
];
GV_LEVELS.forEach(L=>{if(L.kind==='sling')L.sol=gvSlingSolve(L);if(L.kind==='orbit'){L.sol=GV_SPEEDS.filter(v=>gvOrbit(L,v).round);}});

/* ---- drawing ---- */
function gvBody(t,x,y,s){
  const B=GV_B[t]||{},r=(s||B.r);
  if(t==='jupiter')return `<g transform="translate(${x} ${y})"><circle r="${r}" fill="#d9a066"/><path d="M${-r} -6h${2*r}M${-r*.9} 4h${1.8*r}M${-r*.7} 13h${1.4*r}" stroke="#a8683a" stroke-width="4" opacity=".7"/><ellipse cx="${r*.3}" cy="8" rx="6" ry="3.5" fill="#c0502a"/><circle r="${r}" fill="url(#gvShade)"/></g>`;
  if(t==='earth')return `<g transform="translate(${x} ${y})"><circle r="${r}" fill="#3f8fe0"/><path d="M-8 -10c5 2 4 7 -1 9s-3 8 2 9M5 -12c3 3 8 2 9 6" fill="none" stroke="#5fbf5a" stroke-width="5" stroke-linecap="round"/><circle r="${r}" fill="url(#gvShade)"/></g>`;
  return `<g transform="translate(${x} ${y})"><circle r="${r}" fill="#c9c4bc"/><circle cx="-3" cy="-2" r="2.4" fill="#a8a29a"/><circle cx="3" cy="4" r="1.6" fill="#a8a29a"/><circle r="${r}" fill="url(#gvShade)"/></g>`;
}
function gvSpace(){
  let t=`<defs><radialGradient id="gvShade" cx=".35" cy=".35" r=".75"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient>
    <radialGradient id="gvStar"><stop offset="0" stop-color="#fff8d0"/><stop offset=".4" stop-color="#ffd24a"/><stop offset="1" stop-color="#ff8a1a" stop-opacity="0"/></radialGradient>
    <radialGradient id="gvNeb" cx=".7" cy=".3" r=".8"><stop offset="0" stop-color="#5a3aa8" stop-opacity=".55"/><stop offset="1" stop-color="#0a0f2a" stop-opacity="0"/></radialGradient></defs>
    <rect width="760" height="420" fill="#0a0f2a"/><rect width="760" height="420" fill="url(#gvNeb)"/>`;
  for(let i=0;i<70;i++){const x=(i*97)%760,y=(i*53+i*i)%420,r=(i%5?.8:1.6);t+=`<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity="${.3+(i%4)*.15}" class="${i%7?'':'gvtw'}"/>`;}
  return t;
}
function gvProbe(x,y,a){return `<g transform="translate(${x} ${y}) rotate(${a||0})" class="gvprobe"><path d="M-9 -5 L9 0 L-9 5 L-6 0Z" fill="#e9edf5" stroke="#8a97b4" stroke-width="1.2"/><rect x="-6" y="-12" width="5" height="7" fill="#4f95ff"/><rect x="-6" y="5" width="5" height="7" fill="#4f95ff"/></g>`;}
function gvSlingSvg(G){
  const S=G.st,L=G.L;let t=gvSpace();
  const R=L.ring;t+=`<g transform="translate(${R[0]} ${R[1]})"><circle r="${R[2]}" fill="none" stroke="#f4b13a" stroke-width="6" class="gvring"/><circle r="${R[2]}" fill="#f4b13a" opacity=".12"/><text y="${R[2]+16}" text-anchor="middle" font-size="11" font-weight="900" fill="#f4b13a">TARGET</text></g>`;
  t+=`<g transform="translate(${L.p0[0]} ${L.p0[1]})"><rect x="-26" y="-16" width="20" height="32" rx="4" fill="#3a4258" stroke="#8a97b4"/><path d="M-6 0h14" stroke="#8a97b4" stroke-width="3"/></g>`;
  if(!S.trail&&!S.busy)t+=`<path d="M${L.p0[0]} ${L.p0[1]} h120" stroke="#fff" stroke-width="2" stroke-dasharray="4 6" opacity=".5"/>`;
  L.spots.forEach((p,k)=>{const b=S.place[k];
    if(b){const B=GV_B[b];t+=`<g class="gvsp" data-k="${k}">${gvBody(b,p[0],p[1])}<circle cx="${p[0]}" cy="${p[1]}" r="${B.r+120*Math.sqrt(B.gm/1440000)*.35}" fill="none" stroke="${B.c}" stroke-opacity=".25" stroke-width="2" stroke-dasharray="3 6"/></g>`;}
    else t+=`<g class="gvsp empty${S.sel===k?' sel':''}" data-k="${k}" tabindex="0" role="button" aria-label="Spot ${k+1}"><circle cx="${p[0]}" cy="${p[1]}" r="16" fill="#4f95ff" fill-opacity=".15" stroke="#7fb3ff" stroke-width="2" stroke-dasharray="5 4"/><text x="${p[0]}" y="${p[1]+4}" text-anchor="middle" font-size="11" font-weight="900" fill="#bcd6ff">${k+1}</text></g>`;});
  if(S.trail)t+=`<polyline points="${S.trail}" fill="none" stroke="#7fe0ff" stroke-width="2.5" stroke-linejoin="round" opacity=".9"/>`;
  t+=`<g class="gvdyn"></g>`;
  const svg=ngSvg(760,420,t,'ngsvg gvsvg','Space board with a probe launcher, planet spots and a target ring');
  svg.querySelectorAll('.gvsp').forEach(e=>{const k=+e.dataset.k,go=()=>{if(S.busy||G.done)return;if(S.place[k]){delete S.place[k];S.trail=null;S.msg=null;}else S.sel=S.sel===k?null:k;ngRender();};
    e.addEventListener('click',go);e.addEventListener('keydown',ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();go();}});});
  return svg;
}
function gvOrbitSvg(G){
  const S=G.st,L=G.L;let t=gvSpace();
  const sr=L.gm>3e6?30:24;
  t+=`<circle cx="380" cy="210" r="${sr*3.2}" fill="url(#gvStar)" class="gvglow"/><circle cx="380" cy="210" r="${sr}" fill="#ffd84a" stroke="#ffb21e" stroke-width="3"/><text x="380" y="${214+sr+22}" text-anchor="middle" font-size="11" font-weight="900" fill="#ffe7a0">STAR · ${L.gm>3e6?'2×':'1×'} mass</text>`;
  t+=`<circle cx="380" cy="210" r="${L.rad}" fill="none" stroke="#7fb3ff" stroke-width="1.5" stroke-dasharray="4 7" opacity=".6"/>`;
  if(!S.busy&&!S.trail)t+=`<path d="M380 ${210-L.rad} h${30+S.v*.35}" stroke="#7fe0ff" stroke-width="3"/><path d="M${410+S.v*.35} ${210-L.rad} l-10 -6v12z" fill="#7fe0ff"/><text x="${416+S.v*.35}" y="${214-L.rad}" font-size="11" font-weight="900" fill="#7fe0ff">${S.v}</text>`;
  if(S.trail)t+=`<polyline points="${S.trail}" fill="none" stroke="#7fe0ff" stroke-width="2.5" stroke-linejoin="round" opacity=".9"/>`;
  t+=gvProbe(380,210-L.rad,0).replace('class="gvprobe"','class="gvprobe home"')+`<g class="gvdyn"></g>`;
  return ngSvg(760,420,t,'ngsvg gvsvg','A star with a satellite ready to launch sideways');
}
async function gvFly(G,pts,bodies){
  const S=G.st,svg=$('ngMain').querySelector('.gvsvg');if(!svg)return;const dyn=svg.querySelector('.gvdyn'),home=svg.querySelector('.gvprobe.home');if(home)home.remove();
  const line=document.createElementNS(WJ_NS,'polyline');line.setAttribute('fill','none');line.setAttribute('stroke','#7fe0ff');line.setAttribute('stroke-width','2.5');line.setAttribute('opacity','.9');dyn.append(line);
  const g=document.createElementNS(WJ_NS,'g');dyn.append(g);
  const n=pts.length,key=G.key,lv=G.i;
  if(Art.reduced())return;
  await Art.tween({dur:Math.min(4200,900+n*9),ease:'linear',step:v=>{if(!G||G.key!==key||G.i!==lv)return;const i=Math.min(n-1,Math.floor(v*(n-1))),p=pts[i],q=pts[Math.max(0,i-1)];
    line.setAttribute('points',pts.slice(0,i+1).map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' '));
    let arr='';(bodies||[]).forEach(b=>{const dx=b.x-p[0],dy=b.y-p[1],d=Math.hypot(dx,dy),f=Math.min(60,b.gm/(d*d)*1.1);if(f>2)arr+=`<path d="M${p[0]} ${p[1]} l${dx/d*f} ${dy/d*f}" stroke="#ff6a6a" stroke-width="3" stroke-linecap="round"/><circle cx="${p[0]+dx/d*f}" cy="${p[1]+dy/d*f}" r="3" fill="#ff6a6a"/>`;});
    g.innerHTML=arr+gvProbe(p[0],p[1],Math.atan2(p[1]-q[1],p[0]-q[0])*180/Math.PI);}}).done;
}
const gvPts=pts=>pts.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' ');

/* ---- scale line ---- */
function gvScaleSvg(G){
  const S=G.st,L=G.L,G_=G,X=au=>60+au/L.max*640;
  let t=gvSpace()+`<circle cx="30" cy="210" r="38" fill="url(#gvStar)"/><circle cx="30" cy="210" r="18" fill="#ffd84a"/><text x="30" y="262" text-anchor="middle" font-size="11" font-weight="900" fill="#ffe7a0">SUN</text>
    <path d="M60 240 H700" stroke="#cfe0ff" stroke-width="3"/>`;
  for(let a=0;a<=L.max;a+=.5)t+=`<path d="M${X(a)} 240 v${a%1?8:14}" stroke="#cfe0ff" stroke-width="2"/>${a%1?'':`<text x="${X(a)}" y="272" text-anchor="middle" font-size="12" font-weight="900" fill="#cfe0ff">${a} AU</text>`}`;
  L.pl.forEach((k,i)=>{const P=GV_PL[k],au=S.pos[k],mk=S.mark&&S.mark[k];
    const x=au==null?90+i*120:X(au),y=au==null?360:212;
    t+=`<g class="gvtok${mk?' '+mk:''}" data-k="${k}" transform="translate(${x} ${y})" tabindex="0" role="button" aria-label="${P.n}${au!=null?' at '+au+' AU':''}"><circle r="13" fill="${P.c}" stroke="#fff" stroke-width="2"/><text y="${au!=null&&i%2?34:-20}" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">${P.n}</text>${au!=null?`<path d="M0 13v15" stroke="#fff" stroke-width="2"/>`:''}</g>`;
    if(mk==='no'&&S.reveal&&G.hint>=3)t+=`<circle cx="${X(P.au)}" cy="212" r="7" fill="none" stroke="#3fd18a" stroke-width="3"/>`;});
  t+=`<text x="380" y="318" text-anchor="middle" font-size="12" font-weight="800" fill="#9fb3d8">Drag each planet onto the line (or select it and use the arrow keys)</text>`;
  const svg=ngSvg(760,420,t,'ngsvg gvsvg','Distance line in AU from the Sun with draggable planets');
  const toAu=e=>{const r=svg.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*760;return Math.max(0,Math.min(L.max,Math.round((x-60)/640*L.max*10)/10));};
  svg.querySelectorAll('.gvtok').forEach(el=>{const k=el.dataset.k;
    el.addEventListener('pointerdown',e=>{if(G.done||S.lock)return;el.setPointerCapture(e.pointerId);S.drag=k;e.preventDefault();});
    el.addEventListener('pointermove',e=>{if(S.drag!==k)return;S.pos[k]=toAu(e);S.mark=null;el.setAttribute('transform',`translate(${X(S.pos[k])} 212)`);});
    el.addEventListener('pointerup',()=>{if(S.drag===k){S.drag=null;S.msg=null;ngRender();}});
    el.addEventListener('keydown',e=>{if(G.done)return;const d=e.key==='ArrowRight'?.1:e.key==='ArrowLeft'?-.1:0;if(!d)return;e.preventDefault();S.pos[k]=Math.max(0,Math.min(L.max,Math.round(((S.pos[k]==null?0:S.pos[k])+d)*10)/10));S.mark=null;S.focus=k;ngRender();});});
  if(S.focus){const f=svg.querySelector(`.gvtok[data-k="${S.focus}"]`);setTimeout(()=>f&&f.focus({preventScroll:true}),0);}
  return svg;
}
function gvSizeSvg(G){
  const S=G.st,L=G.L,k=L.rounds[S.r],P=GV_PL[k];if(!S.opts){const mult=[1,.5,2.2].map(f=>P.d*f);S.opts=mult.map((d,i)=>({d,ok:i===0})).sort(()=>Math.random()-.5);}
  const base=Math.min(26,135/Math.max(...S.opts.map(o=>o.d))),px=d=>base*d;
  let t=gvSpace()+`<g transform="translate(70 210)">${`<circle r="${base}" fill="#3f8fe0" stroke="#fff" stroke-width="1.5"/>`}<text y="${base+20}" text-anchor="middle" font-size="12" font-weight="900" fill="#fff">Earth</text></g>`;
  S.opts.forEach((o,i)=>{const x=230+i*180,on=S.pick===i,mk=S.mark?(o.ok?'ok':on?'no':''):'';
    t+=`<g class="gvsz${on?' on':''}${mk?' '+mk:''}" data-i="${i}" tabindex="0" role="button" aria-label="Choice ${'ABC'[i]}"><rect x="${x-82}" y="40" width="164" height="340" rx="16" fill="#fff" fill-opacity="${on?.14:.05}" stroke="${mk==='ok'?'#3fd18a':mk==='no'?'#ff6a6a':on?'#7fb3ff':'#3a4a7a'}" stroke-width="3"/>
      <circle cx="${x}" cy="210" r="${px(o.d)}" fill="${P.c}"/><circle cx="${x}" cy="210" r="${px(o.d)}" fill="url(#gvShade)"/><text x="${x}" y="368" text-anchor="middle" font-size="16" font-weight="900" fill="#fff">${'ABC'[i]}</text></g>`;});
  const svg=ngSvg(760,420,t,'ngsvg gvsvg','Earth next to three possible sizes for '+P.n);
  svg.querySelectorAll('.gvsz').forEach(e=>{const go=()=>{if(G.done||S.mark)return;S.pick=+e.dataset.i;S.msg=null;ngRender();};e.addEventListener('click',go);e.addEventListener('keydown',ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();go();}});});
  return svg;
}
const GV_TABLE=keys=>h('table',{class:'gvtab'},h('tr',null,h('th',null,'Planet'),h('th',null,'Distance (AU)'),h('th',null,'Diameter (Earth = 1)')),...keys.map(k=>h('tr',null,h('td',null,h('i',{style:`background:${GV_PL[k].c}`}),GV_PL[k].n),h('td',null,GV_PL[k].au),h('td',null,GV_PL[k].d))));

function gvCalcSvg(S){
  const done=k=>S.r>k||(S.r===k&&S.mark);
  let t=`<rect width="760" height="300" fill="#0d1838"/>`;for(let i=0;i<40;i++)t+=`<circle cx="${(i*89)%760}" cy="${(i*37)%170}" r="${i%5?.8:1.5}" fill="#fff" opacity=".55"/>`;
  t+=`<path d="M0 232 C120 222 260 236 400 226 S640 222 760 230 V300 H0Z" fill="#4f7a34"/><rect y="250" width="760" height="50" fill="#5f8a3a"/>`;
  [[190,'#c0703a'],[250,'#8a5a9a'],[560,'#3a7ac0'],[620,'#c0a03a']].forEach(([x,c])=>{t+=`<rect x="${x}" y="212" width="34" height="26" fill="${c}"/><path d="M${x-4} 214 L${x+17} 196 L${x+38} 214Z" fill="#6a3a2a"/><rect x="${x+12}" y="224" width="9" height="14" fill="#3a2a1a"/><rect x="${x+4}" y="218" width="7" height="6" fill="#ffe27a"/>`;});
  [[150],[320],[480],[690]].forEach(([x])=>{t+=`<rect x="${x-2}" y="222" width="4" height="16" fill="#5a3a1a"/><circle cx="${x}" cy="214" r="12" fill="#2f6a2f"/>`;});
  t+=`<circle cx="70" cy="190" r="50" fill="#ffd84a" stroke="#ffb21e" stroke-width="4"/><text x="70" y="276" text-anchor="middle" font-size="13" font-weight="900" fill="#fff">1 m Sun</text>`;
  t+=`<circle cx="420" cy="236" r="3" fill="#3f8fe0"/><text x="420" y="276" text-anchor="middle" font-size="12" font-weight="900" fill="#fff">Earth: ${done(0)?'≈ 1 cm':'how big?'}${done(1)?' · 108 m away':''}</text>`;
  t+=`<circle cx="720" cy="234" r="${done(2)?5:3}" fill="#d9a066"/><text x="720" y="276" text-anchor="end" font-size="12" font-weight="900" fill="#fff">Jupiter ${done(2)?'≈ 560 m →':'→ ?'}</text><path d="M130 290 H740" stroke="#fff" stroke-width="2" stroke-dasharray="6 6"/>`;
  return ngSvg(760,300,t,'ngsvg gvsvg','Scale model in a town: a 1 meter Sun, a tiny Earth and Jupiter far away');
}
/* ---- actions ---- */
async function gvLaunch(){
  const S=G.st,L=G.L;if(S.busy||G.done)return;
  let r,bodies=[];
  if(L.kind==='sling'){bodies=Object.entries(S.place).map(([k,t])=>Object.assign({x:L.spots[k][0],y:L.spots[k][1]},GV_B[t]));r=gvSling(L,S.place);}
  else{bodies=[{x:380,y:210,gm:L.gm}];r=gvOrbit(L,S.v);}
  const predOk=S.pred===r.res,goal=L.kind==='sling'?r.res==='ring':r.round;
  if(ngT())return ngTDone((predOk?.5:0)+(goal?.5:0));
  S.busy=true;S.msg=null;S.trail=null;S.mark=null;ngRender();
  await gvFly(G,r.pts,bodies);if(!G||G.st!==S)return;
  S.busy=false;S.trail=gvPts(r.pts);S.mark={[S.pred]:predOk?'ok':'no'};
  const lab={ring:'hit the ring',miss:'missed the ring',crash:'crashed into '+(r.hit?'a planet':'the star'),orbit:'went into orbit',escape:'escaped into space'};
  const will={ring:'hit the ring',miss:'miss the ring',crash:'crash',orbit:'go into orbit',escape:'escape'};
  const lines=[[predOk,predOk?`Prediction right: it ${lab[r.res]}.`:`You predicted it would ${will[S.pred]}, but it ${lab[r.res]}.`]];
  if(L.kind==='sling')lines.push([goal,goal?'Through the ring!':r.res==='crash'?'Too close: gravity pulled it right into the planet. Use a lighter planet or a spot farther from the path.':'It missed. Gravity bends the path toward each planet: more mass and less distance bend it more.']);
  else lines.push([goal,goal?`A near-circular orbit at speed ${S.v}.`:r.res==='crash'?'Too slow: gravity pulled it in before it could get around.':r.res==='escape'?'Too fast: it had enough speed to escape the star’s pull.':`It orbits, but the orbit is stretched (closest ${Math.round(r.minD)}, farthest ${Math.round(r.maxD)}). A circle needs a speed that exactly balances the pull.`]);
  S.msg=lines;
  if(predOk&&goal){G.tries++;const st=ngStars(G.miss,0,1);G.detail={mistakes:G.miss};fx.pop({icon:'orbit',text:'Nailed it!',kind:'great'});ngRender();
    ngWin(st,[`Prediction and goal right. `,G.miss?`${G.miss} mistake${G.miss>1?'s':''} first.`:'First try!']);return;}
  G.tries++;G.miss++;fx.pop({icon:'orbit',text:'Not yet. Read why.',kind:'oops'});ngRender();ngSay('Look at the path and the red gravity arrows. Change one thing and try again.','alert');
}
function gvCheck(){
  const S=G.st,L=G.L;if(G.done)return;
  if(L.kind==='scale'){
    const res={};L.pl.forEach(k=>{res[k]=S.pos[k]!=null&&Math.abs(S.pos[k]-GV_PL[k].au)<=L.tol?'ok':'no';});
    const ok=L.pl.filter(k=>res[k]==='ok').length;
    if(ngT())return ngTDone(ok/L.pl.length);
    S.mark=res;S.reveal=true;
    if(ok===L.pl.length){G.tries++;S.msg=[[true,'Every planet is at the right distance. Notice the big gap after Mars!']];ngRender();ngWin(ngStars(G.miss,0,1),['All planets placed to scale. ',G.miss?`${G.miss} wrong check${G.miss>1?'s':''} first.`:'First try!']);return;}
    G.tries++;G.miss++;S.msg=L.pl.filter(k=>res[k]==='no').map(k=>[false,`${GV_PL[k].n} is ${GV_PL[k].km} million km away${S.pos[k]==null?'. Drag it onto the line.':`, but you put it at ${S.pos[k]} AU (${Math.round(S.pos[k]*150)} million km).`}`]);
    fx.pop({icon:'orbit',text:'Check the table',kind:'oops'});ngRender();return;}
  if(L.kind==='size'){const o=S.opts[S.pick],k=L.rounds[S.r],P=GV_PL[k];if(!o)return;
    if(ngT())return ngTAns(o.ok,gvNext);
    S.mark=true;if(o.ok){S.msg=[[true,`Right! ${P.n} is ${P.d} times Earth’s diameter.`]];}else{G.miss++;S.msg=[[false,`${P.n} is ${P.d} times as wide as Earth. That circle is ${Math.round(o.d/P.d*100)/100>1?'too big':'too small'}. The green one is right.`]];}
    S.okNow=true;ngRender();return;}
  if(L.kind==='calc'){const R=L.rounds[S.r];if(!S.ans)return;const ok=S.ans===R.a;
    if(ngT())return ngTAns(ok,gvNext);
    S.mark=true;if(!ok)G.miss++;S.msg=[[ok,(ok?'Right! ':'Not quite. ')+R.why]];S.okNow=true;ngRender();}
}
function gvNext(){const S=G.st,L=G.L,n=(L.rounds||[]).length;if(G.done)return;
  /* the last round stays on screen under the win card: moving past it left nothing to draw and the level never ended */
  if(S.r+1>=n){if(ngT())return ngTDone();G.tries++;ngWin(ngStars(G.miss,0,1),[`All ${n} answered. `,G.miss?`${G.miss} wrong.`:'No mistakes!']);return;}
  S.r++;S.opts=null;S.pick=null;S.ans=null;S.mark=null;S.msg=null;S.okNow=false;
  if(L.kind==='calc')S.qo=L.rounds[S.r].o.map(x=>x).sort(()=>Math.random()-.5);ngRender();}

const gvSay=a=>ngSay(a[0],null,a[1]);
/* ---- side ---- */
function gvSide(G){
  const S=G.st,L=G.L,lock=S.busy||G.done;const msg=S.msg?h('div',{class:'ppmsg gvmsg '+(S.msg.every(x=>x[0])?'ok':'no')},...S.msg.map(([ok,m])=>h('div',null,ok?'✓ ':'✗ ',...ngRich(m)))):null;
  if(L.kind==='sling'){
    const used={};Object.values(S.place).forEach(t=>{used[t]=(used[t]||0)+1;});
    const inv=h('div',{class:'gvinv'},...Object.entries(L.inv).map(([t,n])=>{const left=n-(used[t]||0),B=GV_B[t];
      return h('button',{type:'button',class:'gvpl',disabled:lock||!left||S.sel==null,onclick:()=>{S.place[S.sel]=t;S.sel=null;S.trail=null;S.msg=null;S.mark=null;ngRender();}},
        svgEl(`<svg viewBox="-34 -34 68 68" width="40" height="40" aria-hidden="true"><defs><radialGradient id="gvShade" cx=".35" cy=".35" r=".75"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient></defs>${gvBody(t,0,0)}</svg>`),
        h('span',null,h('b',null,B.n),h('small',null,B.m)),h('em',null,'×'+left));}));
    return [h('div',{class:'wjmis'},h('div',{class:'wjmrow'},h('span',{class:'wjmk g'},'GOAL'),h('b',null,'Bend the probe through the ring'))),
      h('div',{class:'osl'},h('span',{class:'stepchip'},'1'),S.sel==null?'Tap a glowing spot':'Now pick a planet for spot '+(S.sel+1),h('small',null,'Tap a placed planet to remove it')),inv,
      h('div',{class:'osl'},h('span',{class:'stepchip'},'P'),'Predict',h('small',null,'What will the probe do?')),
      ngChoices([['ring','Hits the ring'],['miss','Misses the ring'],['crash','Crashes into a planet']],S.pred,v=>{S.pred=v;S.mark=null;S.msg=null;ngRender();},{cls:'col',locked:lock,label:'Prediction',mark:S.mark}),
      msg,ngBtn([I('rocket'),S.busy?' Flying…':' Launch probe'],gvLaunch,'good',{disabled:lock||!S.pred||!Object.keys(S.place).length,style:'width:100%;font-size:17px'})];}
  if(L.kind==='orbit')return [
    h('div',{class:'wjmis'},h('div',{class:'wjmrow'},h('span',{class:'wjmk g'},'GOAL'),h('b',null,'A near-circular orbit'))),
    h('div',{class:'osl'},h('span',{class:'stepchip'},'1'),'Launch speed',h('small',null,'sideways')),
    h('div',{class:'sfctl gvspd'},h('b',{class:'sfval'},S.v),h('input',{type:'range',min:GV_SPEEDS[0],max:GV_SPEEDS[GV_SPEEDS.length-1],step:20,value:S.v,disabled:lock,'aria-label':'Launch speed',oninput:e=>{S.v=+e.target.value;S.trail=null;S.mark=null;S.msg=null;ngRender();}})),
    h('div',{class:'osl'},h('span',{class:'stepchip'},'P'),'Predict',h('small',null,'at this speed')),
    ngChoices([['crash','Falls into the star'],['orbit','Orbits the star'],['escape','Escapes into space']],S.pred,v=>{S.pred=v;S.mark=null;S.msg=null;ngRender();},{cls:'col',locked:lock,label:'Prediction',mark:S.mark}),
    msg,ngBtn([I('rocket'),S.busy?' Flying…':' Launch'],gvLaunch,'good',{disabled:lock||!S.pred,style:'width:100%;font-size:17px'})];
  if(L.kind==='scale')return [h('table',{class:'gvtab'},h('tr',null,h('th',null,'Planet'),h('th',null,'Distance from the Sun')),...L.pl.map(k=>h('tr',null,h('td',null,h('i',{style:`background:${GV_PL[k].c}`}),GV_PL[k].n),h('td',null,GV_PL[k].km+' million km')))),
    h('div',{class:'gvnote'},h('b',null,'1 AU = 150 million km. '),'Divide each distance by 150 to get AU.'),msg,ngBtn('Check my line',gvCheck,'good',{disabled:G.done,style:'width:100%;font-size:17px'})];
  if(L.kind==='size'){const k=L.rounds[S.r];return [h('div',{class:'wjmis'},h('b',null,`Round ${S.r+1} of ${L.rounds.length}: ${GV_PL[k].n}`)),GV_TABLE(['earth',...L.rounds]),
    msg,S.okNow?ngBtn(S.r+1<L.rounds.length?'Next planet ▶':'Finish ▶',gvNext,'good',{style:'width:100%'}):ngBtn('Check',gvCheck,'good',{disabled:S.pick==null||G.done,style:'width:100%;font-size:17px'})];}
  const R=L.rounds[S.r];
  return [h('div',{class:'wjmis'},h('b',null,`Question ${S.r+1} of ${L.rounds.length}`)),
    h('table',{class:'gvtab'},h('tr',null,h('th',null,'Object'),h('th',null,'Real size or distance')),h('tr',null,h('td',null,'Sun diameter'),h('td',null,'1,392,000 km')),h('tr',null,h('td',null,'Earth diameter'),h('td',null,'12,742 km')),h('tr',null,h('td',null,'Sun to Earth'),h('td',null,'150,000,000 km (1 AU)')),h('tr',null,h('td',null,'Sun to Jupiter'),h('td',null,'5.2 AU'))),
    h('div',{class:'sfq'},h('b',null,...ngRich(R.t)),ngChoices(S.qo,S.ans,v=>{if(S.mark)return;S.ans=v;S.msg=null;ngRender();},{cls:'col',locked:G.done||!!S.mark,label:'Answer',mark:S.mark?{[S.ans]:S.ans===R.a?'ok':'no',[R.a]:'ok'}:null})),
    msg,S.okNow?ngBtn(S.r+1<L.rounds.length?'Next question ▶':'Finish ▶',gvNext,'good',{style:'width:100%'}):ngBtn('Check',gvCheck,'good',{disabled:!S.ans||G.done,style:'width:100%;font-size:17px'})];
}

ngDef({key:'gravity',name:'Gravity & Scale',ic:'orbit',std:'MS-PS2-4 · ESS1-2 · ESS1-3',subj:'phys',cap3:true,wide:true,winDelay:900,
  short:'Bend a space probe with planets, launch satellites into orbit, and build the solar system to scale.',
  menuDesc:'Place Moons, Earths and Jupiters to bend a probe through a target ring, launch satellites into orbit, and use real data to build the solar system to scale.',
  intro:'Gravity always pulls, and it pulls harder with more mass and less distance. **Predict** before every launch. Then use real data to see just how big and empty the solar system is.',
  how:['**Slingshot:** tap a spot, pick a planet, predict, then launch the probe through the ring.','**Orbit:** choose the launch speed, predict crash, orbit or escape, then launch.','**Scale:** use the data table to place planets by distance, pick sizes, and work out a pocket solar system.'],
  levels:GV_LEVELS,packs:GV_PACKS,
  cheer:['Gravity guru!','In orbit!','To scale!'],
  thumb:()=>ngWrap('gv','#0a0f2a',`<rect width="320" height="180" fill="#0a0f2a"/>${[...Array(24)].map((_,i)=>`<circle cx="${(i*67)%320}" cy="${(i*41)%180}" r="${i%4?.8:1.5}" fill="#fff" opacity=".6"/>`).join('')}
    <defs><radialGradient id="gvShade" cx=".35" cy=".35" r=".75"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient></defs>
    ${gvBody('jupiter',170,110)}<path d="M10 40 C90 40 140 60 150 76 C160 92 200 70 300 30" fill="none" stroke="#7fe0ff" stroke-width="3" stroke-dasharray="6 6"/><circle cx="270" cy="40" r="16" fill="none" stroke="#f4b13a" stroke-width="5"/>${gvProbe(110,46,10)}`),
  mini:L=>h('span',{class:'wjmini'},I(L.kind==='sling'?'rocket':L.kind==='orbit'?'orbit':'ptable'),h('small',null,{sling:'slingshot',orbit:'orbit',scale:'distance',size:'size',calc:'model'}[L.kind])),
  start(G){const L=G.L;G.st={place:{},sel:null,pred:null,v:100,trail:null,busy:false,msg:null,mark:null,pos:{},r:0,opts:null,pick:null,ans:null,qo:L.kind==='calc'?L.rounds[0].o.slice().sort(()=>Math.random()-.5):[],okNow:false};},
  hud(G){return {label:'Mistakes',val:G.miss,target:G.L.kind==='sling'||G.L.kind==='orbit'?'3 ★ = prediction and goal right on launch 1':'3 ★ = no mistakes'};},
  render(G,main,side){
    const L=G.L,S=G.st;
    ngRC(main,L.kind==='sling'?gvSlingSvg(G):L.kind==='orbit'?gvOrbitSvg(G):L.kind==='scale'?gvScaleSvg(G):L.kind==='size'?gvSizeSvg(G):
      h('div',{class:'gvcalc'},gvCalcSvg(S)));
    ngRC(side,...gvSide(G));
    if(!S.msg&&!S.busy&&!G.done)gvSay(L.kind==='sling'?(!Object.keys(S.place).length?(S.sel==null?['**Step 1:** On the space map, tap a glowing numbered spot.','#ngMain .gvsvg']:['**Step 2:** Now pick a planet to put on that spot.','.gvinv']):!S.pred?['**Step 3:** Predict what the probe will do.','#ngSide .ngch']:['**Step 4:** Press **Launch probe**. The red arrows show gravity pulling.','#ngSide .btn.good']):L.kind==='orbit'?(!S.pred?['**Step 1:** Slide to pick a launch speed, then predict what will happen.','.gvspd']:['**Step 2:** Press **Launch** and watch.','#ngSide .btn.good']):L.kind==='scale'?['Use the **table** to work out each distance in AU, then drag each planet onto the line.','#ngMain .gvsvg']:L.kind==='size'?(S.pick==null?['Compare each circle with **Earth** on the left. Tap the one that is the right size.','#ngMain .gvsvg']:['Press **Check**.','#ngSide .btn.good']):(!S.ans?['Use the **data table** on the right. Divide by the Sun’s width, then tap your answer.','#ngSide .sfq']:['Press **Check**.','#ngSide .btn.good']));
  },
  hints(G){const L=G.L;
    const big=L.kind==='sling'?(L.sol?'One answer: '+Object.entries(L.sol).map(([k,t])=>`**${GV_B[t].n}** on spot ${+k+1}`).join(', ')+'. It will **hit the ring**.':''):
      L.kind==='orbit'?`Try a speed of **${L.sol[0]}** and predict **orbit**.`:L.kind==='scale'?L.pl.map(k=>`${GV_PL[k].n} ${GV_PL[k].au}`).join(' · '):
      L.kind==='size'?`${GV_PL[L.rounds[G.st.r]].n} is ${GV_PL[L.rounds[G.st.r]].d} × Earth.`:L.rounds[G.st.r].why;
    return [L.clue,'Gravity pulls toward every object with mass. Double the mass, double the pull. Double the distance, one-quarter the pull.',big];}
});

SC_BANK.push(
SQ('gv1','gravity','What two things affect how strong the gravity between two objects is?',[
 [['mass*','heav*'],'You named mass. Good!',['What property of an object makes its gravity stronger?','Its mass.','Use the word "mass."']],
 [['distance','far','close','apart','near'],'You named distance. Great!',['What else changes the pull besides mass?','How far apart they are.','Use the word "distance."']]],
 'The strength of gravity depends on the masses of the objects and the distance between them.','Gravity depends on...'),
SQ('gv2','gravity','Why does a satellite stay in orbit instead of falling to Earth?',[
 [['sideways','fast','speed','moving','forward'],'You mentioned its sideways speed. Good!',['How is the satellite moving?','Very fast, sideways.','Say "...it moves sideways very fast..."']],
 [['gravit*','pull*','fall*'],'You mentioned gravity. Great!',['What keeps pulling it toward Earth?','Gravity.','Use the word "gravity."']]],
 'A satellite moves sideways so fast that as gravity pulls it down, it keeps falling around Earth instead of into it.','A satellite stays in orbit because...'),
SQ('gv3','gravity','Describe how far apart the planets are compared to their sizes.',[
 [['far','huge','vast','distance*','space','empty','apart'],'You said the distances are huge. Good!',['Are planets close together or far apart?','Very far apart.','Say "...very far apart..."']],
 [['small','tiny','compar*','size*'],'You compared it to their size. Great!',['How do their sizes compare to the gaps between them?','They are tiny compared with the distances.','Say "...compared to their small sizes."']]],
 'The planets are very far apart compared to their small sizes, so the solar system is mostly empty space.','Compared to their sizes...')
);
