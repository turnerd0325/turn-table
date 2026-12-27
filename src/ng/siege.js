/* ================= PHYSICS 5: SIEGE LAB (MS-PS2-1, PS2-2, PS3-1, PS3-5) =================
   A catapult on wheels. Students set the counterweight and pull-back (stored energy), pick the
   projectile (pumpkin 4 kg, stone 10 kg, iron ball 25 kg) and drag the launch angle. Before every
   shot they PREDICT: where it lands (drag the flag), what happens to the wall, or which way the
   catapult rolls. Then FIRE: the arm swings, energy bars show stored energy moving into the
   projectile's kinetic energy (some stays in the arm: light projectiles take less of it), the
   flight path draws, and on impact equal-and-opposite force arrows flash on the ball and the wall.
   The catapult rolls backward on launch (Newton's 3rd law). Defense levels flip it: choose the
   wall facing so it survives the enemy's shot (softer facing = longer stop = smaller force).
   Model:  E = counterweight x pull x 1000 J;  KE = E x m/(m+10);  v = sqrt(2KE/m);
           range = v^2 sin(2a)/g;  recoil roll = (m v cos a / 400)^2 / 0.4 m.
   Tower levels (pack 4): a tower of blocks stands in the field. A block breaks only if the
   projectile reaches it with at least the block's breaking energy (wooden crates 2,000 J, stone
   blocks 4,200 J). Impact KE = launch KE minus the energy spent climbing to the hit height
   (m g y). A slow or light hit bounces off and the miss names the speed and energy it arrived with.
   3 shots per level. Stars come from the prediction AND the result, not from aiming luck.
   Pre/Post-Test (levels 2, 5, 8): one shot, scored on the predictions, the why-answer and the goal. */

SUBJ_GAMES.phys.push('siege');SUBJ_OF.siege='phys';
Object.assign(ART.P,{catapult:'<path d="M3 19h18M6 19l3-7h6l3 7"/><path d="M12 12 19 4"/><circle cx="19.5" cy="3.8" r="1.8"/><rect x="8" y="13" width="4" height="3"/><circle cx="7" cy="20" r="1.6"/><circle cx="17" cy="20" r="1.6"/>'});

const SG_G=9.8,SG_PX=6.2,SG_X0=110,SG_GY=318,SG_PIV={x:96,y:262};
const SG_PROJ={pumpkin:{n:'Pumpkin',m:4,c:'#f08a2a'},stone:{n:'Stone',m:10,c:'#8a8a86'},iron:{n:'Iron ball',m:25,c:'#3a3f4a'}};
const SG_FACE={stone:{n:'Bare stone',d:.05,lim:60000,c:'#9a9690'},wood:{n:'Wood planks',d:.1,lim:25000,c:'#a8743a'},hay:{n:'Hay bales on stone',d:.4,lim:60000,c:'#e6c25a'},sand:{n:'Sandbags on stone',d:.25,lim:60000,c:'#c9a86a'}};
const SG_TOWER={wood:{n:'Wooden crates',lim:2000,c:'#b07a3e',e:'#6a4420',tex:'wood'},stone:{n:'Stone blocks',lim:4200,c:'#a8a296',e:'#6a6458',tex:'rock'}},SG_BLK=2;
const sgX=m=>SG_X0+m*SG_PX,sgY=m=>SG_GY-m*SG_PX;

function sgShot(L,c){
  const P=SG_PROJ[c.proj],m=P.m,E=c.cw*c.pull*1000,eff=m/(m+10),KE=E*eff,v=Math.sqrt(2*KE/m),a=c.ang*Math.PI/180;
  const R=v*v*Math.sin(2*a)/SG_G,vx=v*Math.cos(a),vy=v*Math.sin(a),T=2*vy/SG_G;
  const yAt=x=>x*Math.tan(a)-SG_G*x*x/(2*v*v*Math.cos(a)*Math.cos(a));
  const roll=Math.pow(m*vx/400,2)/.4;
  const r={E,eff,KE,v,R,vx,vy,T,m,roll,land:R,hit:null,wall:'none',F:0};
  if(L.wall){const D=L.wall.d,Hw=L.wall.h;
    if(R<D)r.wall='miss',r.why='short';
    else{const y=yAt(D);if(y>Hw)r.wall='miss',r.why='over';
      else{r.hit={x:D,y:Math.max(0,y)};r.land=D;const KEi=Math.max(0,KE-m*SG_G*Math.max(0,y));r.KEi=KEi;
        const f=SG_FACE[c.face||L.wall.face||'stone'];r.F=KEi/f.d;r.wall=r.F>=f.lim?'fall':r.F>=f.lim*.45?'crack':'stand';}}}
  if(L.tower){const D=L.tower.d,Ht=L.tower.h,lim=SG_TOWER[L.tower.mat].lim;r.tower='miss';
    if(R<D)r.why='short';
    else{const y=yAt(D);if(y>Ht)r.why='over';
      else{const yy=Math.max(0,y);r.hit={x:D,y:yy};r.land=D;r.KEi=Math.max(0,KE-m*SG_G*yy);r.vi=Math.sqrt(2*r.KEi/m);r.row=Math.min(Math.round(Ht/SG_BLK)-1,Math.floor(yy/SG_BLK));
        r.tower=r.KEi>=lim?'topple':'bounce';}}}
  return r;
}
function sgGoal(L,c,r){
  const g=L.goal;
  if(g==='zone')return r.wall!=='fall'&&!r.hit&&r.land>=L.zone[0]&&r.land<=L.zone[1];
  if(g==='fall')return r.wall==='fall';
  if(g==='stand')return r.wall==='stand';
  if(g==='topple')return r.tower==='topple';
  if(g==='safe')return r.land>=L.zone[0]&&r.land<=L.zone[1]&&r.roll<L.cliff;
  return true;
}
function sgGoalMsg(L,c,r){
  const g=L.goal,f=sgN;
  if(g==='zone'||g==='safe'){
    if(r.land<L.zone[0])return `It landed at ${f(r.land)} m, short of the target zone (${L.zone[0]}–${L.zone[1]} m). It needs more speed: more stored energy, a better angle, or a lighter projectile.`;
    if(r.land>L.zone[1])return `It landed at ${f(r.land)} m, past the target zone (${L.zone[0]}–${L.zone[1]} m). It had too much speed for that angle.`;
    if(g==='safe'&&r.roll>=L.cliff)return `It hit the zone, but the catapult rolled back ${f(r.roll)} m and went over the edge (${L.cliff} m behind it)! Pushing a heavy, fast projectile forward pushes the catapult backward just as hard.`;
    return 'Right in the target zone!';}
  if(g==='fall'){
    if(r.wall==='miss')return r.why==='short'?`It fell short at ${f(r.R)} m. The wall is at ${L.wall.d} m.`:'It flew right over the wall. Lower the angle, or send it slower.';
    if(r.wall!=='fall')return `It hit with ${f(r.KEi)} J of kinetic energy, but the wall only ${r.wall==='crack'?'cracked':'shook'}. It needs a bigger hit: more energy moving into the projectile.`;
    return 'The wall came down!';}
  if(g==='stand'){
    if(r.wall==='stand')return 'The wall held! The softer facing made the ball take longer to stop, so the force was smaller.';
    return `The wall ${r.wall==='fall'?'fell':'cracked'}. The force was about ${Math.round(r.F/1000)} kN. A facing that makes the ball stop more slowly spreads the hit over more time, so the force is smaller.`;}
  if(g==='topple'){const T=SG_TOWER[L.tower.mat],J=v=>Math.round(v).toLocaleString('en-US');
    if(r.tower==='miss')return r.why==='short'?`It fell short at ${f(r.R)} m. The tower is at ${L.tower.d} m.`:`It flew over the ${L.tower.h} m tower. Lower the angle, or send it slower.`;
    if(r.tower==='bounce'){const lead=`It hit the tower at ${f(r.vi)} m/s with ${J(r.KEi)} J of kinetic energy, but ${T.n.toLowerCase()} need ${J(T.lim)} J to break, so it bounced off.`;
      if(c.proj==='pumpkin')return lead+' The pumpkin was fast, but with only 4 kg of mass it can’t carry enough energy. Kinetic energy = ½ × mass × speed².';
      if(L.fix&&L.fix.proj)return lead+' It needs to arrive faster. Store more energy: twice the speed carries 4 times the kinetic energy.';
      return lead+' It needs more speed, more mass, or both. Kinetic energy = ½ × mass × speed².';}
    return `It hit at ${f(r.vi)} m/s with ${J(r.KEi)} J, more than the ${J(T.lim)} J the blocks need. The tower came down!`;}
  return '';
}
const sgN=v=>Math.round(v*10)/10;
function sgSolve(L){
  const R=(k,list)=>L.fix&&L.fix[k]!=null?[L.fix[k]]:list;
  for(const proj of R('proj',['pumpkin','stone','iron']))for(const cw of R('cw',[1,2,3]))for(const pull of R('pull',[1,2,3]))for(const ang of R('ang',[20,25,30,35,40,45,50,55,60,65,70]))for(const face of R('face',L.mode==='defend'?Object.keys(SG_FACE):[null])){
    const c=L.mode==='defend'?Object.assign({},L.enemy,{face}):{proj,cw,pull,ang,face},r=sgShot(L,c);if(sgGoal(L,c,r))return c;}
  return null;
}

const SG_PACKS={0:'Stored Energy',3:'Mass Matters',6:'Push Back',9:'Topple the Tower'};
const SG_LEVELS=[
  {name:'First launch',goal:'zone',zone:[30,38],fix:{proj:'stone',ang:45},predict:['land'],
   story:'Hit the target zone between 30 and 38 meters. Choose how much energy to store.',
   intro:'**Counterweight** and **pull-back** store energy. Predict where the stone lands (drag the flag), then **Fire**.',
   clue:'More counterweight and more pull-back store more energy. More energy means a faster launch and a longer flight.',fact:'Medieval trebuchets used counterweights of up to 10 tons and could hurl 100 kg stones about 300 meters.'},
  {name:'Long shot',goal:'zone',zone:[56,66],fix:{proj:'stone',ang:45},predict:['land'],
   story:'The target zone is way out at 56–66 m. Store the right amount of energy.',
   clue:'Stored energy turns into kinetic energy. The stone has to leave the arm much faster to fly that far.',fact:'Doubling an object’s speed gives it 4 times as much kinetic energy, because kinetic energy depends on speed squared.'},
  {name:'Angle it',goal:'zone',zone:[44,50],fix:{proj:'stone',cw:3,pull:2},predict:['land'],
   story:'The energy is locked. Only the angle is yours. Drop it in the 44–50 m zone.',
   intro:'Drag the **aim handle** (or use the arrows). The angle changes the flight, not the energy.',
   clue:'45° sends a projectile the farthest. Angles above and below 45° both go shorter.',fact:'Without air resistance, 30° and 60° land in the same spot. Both are 15° away from 45°.'},
  {name:'Pumpkin or iron?',goal:'fall',wall:{d:20,h:7,face:'wood'},fix:{cw:2,pull:3,ang:35},predict:['wall'],
   q:{t:'Why does the projectile’s mass matter here?',o:[['transfer','A heavier projectile takes more energy from the arm, so it hits with more kinetic energy.'],['gravity','Heavier things fall faster toward the ground, so they hit the wall a lot harder.'],['same','Mass doesn’t matter; every projectile gets the same energy.'],['speed','The lighter one is faster, so it always hits harder.']],a:'transfer',
     mis:{gravity:'All objects fall with the same acceleration (ignoring air). Look at the energy bars: how much energy did each projectile get?',same:'Watch the "left in arm" bar. A light projectile can’t take much energy from the heavy arm.',speed:'Speed matters, but kinetic energy is ½mv². The light one is faster but carries less energy.'}},
   story:'Same catapult settings. Which projectile knocks down the wooden wall at 20 m?',
   clue:'Watch the energy bars on each shot: how much stored energy ends up in the projectile, and how much stays in the arm?',fact:'Real trebuchet builders matched the projectile to the arm. Too light a stone wastes most of the counterweight’s energy.'},
  {name:'Same push, different mass',goal:'zone',zone:[80,95],fix:{cw:2,pull:3,ang:45},predict:['land'],
   story:'Same energy, 45°. Which projectile lands in the far zone (80–95 m)?',
   clue:'A lighter projectile gets less energy, but its smaller mass lets it go much faster.',fact:'Kinetic energy is ½ × mass × speed². For the same energy, a quarter of the mass means twice the speed.'},
  {name:'Wall breaker',goal:'fall',wall:{d:34,h:8,face:'stone'},predict:['wall'],
   story:'A thick wall at 34 m. Everything is yours to set. Bring it down.',
   clue:'Pick the projectile that takes the most energy, store plenty of energy, then find an angle that actually reaches the wall.',fact:'Castle walls were often 3–6 meters thick. Sieges could last months.'},
  {name:'Cliff edge',goal:'safe',zone:[24,32],cliff:.2,fix:{ang:45},predict:['land','recoil'],
   q:{t:'Why does the catapult roll at all?',o:[['third','The arm pushes the projectile forward, so the projectile pushes the catapult back.'],['wind','The rush of wind from the swinging arm blows the catapult backward.'],['heavy','The counterweight is too heavy for the wheels, so they slip back.'],['none','It shouldn’t roll; only the projectile moves.']],a:'third',
     mis:{wind:'It’s not wind. Every push comes in a pair: the catapult pushes the projectile, and the projectile pushes back on the catapult.',heavy:'The counterweight falls straight down. The backward roll comes from pushing the projectile forward.',none:'Forces always come in equal and opposite pairs (Newton’s 3rd law). Something pushed the catapult backward.'}},
   story:'The catapult is on wheels, 0.2 m from a cliff edge behind it! Hit the 24–32 m zone without rolling off.',
   intro:'Predict the landing spot **and** which way the catapult rolls.',
   clue:'A heavy, fast projectile pushes back hardest. Which projectile can reach the zone with the gentlest push-back?',fact:'Cannons on ships were tied with thick ropes called breeching ropes to stop the recoil from smashing them across the deck.'},
  {name:'Equal and opposite',goal:'fall',wall:{d:22,h:7},fix:{proj:'iron',cw:3,pull:2},predict:['wall','recoil'],
   q:{t:'When the iron ball hits the wall, how do the two forces compare?',o:[['equal','They are equal: each pushes the other just as hard, in opposite directions.'],['ball','The ball pushes harder, because it is moving and the wall is standing still.'],['wall','The wall pushes harder, because it is bigger and has much more mass.'],['one','Only the ball pushes; walls can’t push.']],a:'equal',
     mis:{ball:'Moving or not, the two forces in a pair are always equal in size (Newton’s 3rd law).',wall:'Size doesn’t matter. The forces are equal; the wall just has more mass, so it moves less.',one:'Walls push back. That’s why the ball bounces off.'}},
   story:'Iron ball, wall at 22 m. Find the angle, then explain the collision.',
   clue:'The same force acts on both objects. The ball bounces because the wall pushes it back.',fact:'When you punch a wall, the wall pushes your fist back with exactly the same force. That’s why it hurts!'},
  {name:'Hold the line',mode:'defend',goal:'stand',wall:{d:30,h:10},enemy:{proj:'iron',cw:3,pull:3,ang:35},predict:['wall'],
   q:{t:'Why does a soft facing protect the wall?',o:[['time','The ball takes longer to stop, so the force on the wall is smaller.'],['energy','Soft materials destroy the ball’s energy, so none of it reaches the wall.'],['bounce','The ball bounces up off the soft hay and flies over the wall.'],['slower','Soft walls make the ball fly slower before it hits.']],a:'time',
     mis:{energy:'Energy isn’t destroyed. It’s spread out over a longer stop, so the force at any moment is smaller.',bounce:'It still hits. What changes is how long the stop takes.',slower:'The ball arrives at the same speed. The facing changes how quickly it stops.'}},
   story:'Now you’re defending! The enemy fires an iron ball at full power. Choose a wall facing that keeps it standing.',
   intro:'**Defense:** you can’t touch the enemy catapult. Pick the wall facing, predict what happens, then let them fire.',
   clue:'Force = energy ÷ stopping distance. A facing that lets the ball sink in before it stops makes the force smaller.',fact:'Car crumple zones, bike helmets and airbags all work the same way: they make a crash last longer, so the force is smaller.'},
  {name:'Crate tower',goal:'topple',tower:{d:16,h:10,mat:'wood'},fix:{proj:'stone',ang:25},predict:['tower'],
   story:'An enemy lookout tower of wooden crates stands at 16 m. A crate breaks only if the stone hits it with at least 2,000 J. Store enough energy to bring it down.',
   intro:'**Towers:** a block breaks only if the projectile hits it with enough **kinetic energy**. A slow hit just bounces off. Predict what happens to the tower, then **Fire**.',
   clue:'Kinetic energy is ½ × mass × speed². A gentle launch still reaches the tower, but it arrives too slowly and bounces off. Store more energy so the stone arrives faster.',
   fact:'Kinetic energy grows with the square of speed. A stone moving twice as fast hits with 4 times the energy.'},
  {name:'Stone tower',goal:'topple',tower:{d:30,h:10,mat:'stone'},predict:['tower'],
   q:{t:'The pumpkin can fly faster than the iron ball. Why can’t it break the stone blocks?',o:[['mass','It has far less mass, so even at top speed it carries less kinetic energy.'],['soft','Pumpkins are soft, so all of their energy disappears before they touch the tower.'],['faster','It should break them: the faster object always hits harder, whatever its mass.'],['gravity','Gravity pulls light things down harder, so the pumpkin slows down more.']],a:'mass',
     mis:{soft:'Energy doesn’t disappear. Look at the impact numbers: the pumpkin arrived with less kinetic energy because it has so little mass.',faster:'Speed isn’t the whole story. Kinetic energy is ½ × mass × speed², so a 4 kg pumpkin needs a huge speed to match a 25 kg iron ball.',gravity:'Gravity speeds up every object the same amount (ignoring air). The difference is mass: less mass means less kinetic energy at the same speed.'}},
   story:'A stone tower at 30 m. Stone blocks need 4,200 J to break. Everything is yours to set. Bring it down.',
   clue:'Pick the projectile that can carry the most kinetic energy, store plenty of energy, and keep the angle low enough that it hits the tower instead of flying over.',
   fact:'A 25 kg iron ball moving at 20 m/s carries 5,000 J, about the same kinetic energy as a 1,000 kg car rolling at 11 km/h (7 mph).'}
];
SG_LEVELS.forEach(L=>{L.sol=sgSolve(L);});

/* ---- drawing ---- */
function sgCatapult(c,swing,roll){
  const cwH=10+c.cw*7,arm=swing==null?(c.pull?-(28+c.pull*12):-30):swing;
  const P=SG_PROJ[c.proj||'stone'];
  return `<g transform="translate(${-Math.min(roll*SG_PX*6,70)} 0)" class="sgcat">
    ${RK.shadow(96,SG_GY+2,62,6,.7)}<path d="M40 ${SG_GY-20} H150 L144 ${SG_GY-8} H46Z" fill="#7a5230" stroke="#4a2e14" stroke-width="1.4"/>${RK.tex(`M40 ${SG_GY-20} H150 L144 ${SG_GY-8} H46Z`,'wood',.75)}<path d="M40 ${SG_GY-20} H150 L144 ${SG_GY-8} H46Z" fill="url(#rk-lit)" opacity=".6"/>
    <path d="M70 ${SG_GY-20} L96 ${SG_PIV.y} L122 ${SG_GY-20}" fill="none" stroke="#5a3a1a" stroke-width="8" stroke-linejoin="round"/>
    ${[62,132].map(x=>`<circle cx="${x}" cy="${SG_GY-6}" r="11" fill="#5a3c22" stroke="#2a1a0a" stroke-width="1.6"/>${RK.tex(`M${x-11} ${SG_GY-6}a11 11 0 1 0 22 0a11 11 0 1 0-22 0`,'wood',.6)}<circle cx="${x}" cy="${SG_GY-6}" r="11" fill="url(#rk-sph)"/><circle cx="${x}" cy="${SG_GY-6}" r="8" fill="none" stroke="#3a2412" stroke-width="1.2" opacity=".7"/>${[0,60,120].map(a=>`<path d="M${x} ${SG_GY-14}v16" stroke="#3a2412" stroke-width="1.4" transform="rotate(${a} ${x} ${SG_GY-6})"/>`).join('')}<circle cx="${x}" cy="${SG_GY-6}" r="3" fill="url(#rk-steel)"/>`).join('')}
    <g transform="translate(${SG_PIV.x} ${SG_PIV.y}) rotate(${arm})" class="sgarm">
      <rect x="-30" y="-4" width="96" height="8" rx="3" fill="#8a5a2a" stroke="#4a2e14" stroke-width="1.2"/>${RK.tex([-30,-4,96,8],'wood',.7)}<rect x="-30" y="-4" width="96" height="8" rx="3" fill="url(#rk-lit)" opacity=".6"/>
      <rect x="-40" y="4" width="22" height="${cwH}" rx="3" fill="#5a5f6a" stroke="#2a2f3a" stroke-width="1.4" transform="rotate(${-arm} -29 4)"/><rect x="-40" y="4" width="22" height="${cwH}" rx="3" fill="url(#rk-cyl)" transform="rotate(${-arm} -29 4)"/>
      ${swing==null||swing<-5?`<circle cx="64" cy="-9" r="${4+P.m/5}" fill="${P.c}" stroke="#2a2a2a" stroke-width="1.5"/>`:''}</g>
    <circle cx="${SG_PIV.x}" cy="${SG_PIV.y}" r="5" fill="#c9a06a" stroke="#4a2e14" stroke-width="2"/></g>`;
}
function sgWall(L,c,state){
  if(!L.wall)return '';const W=L.wall,x=sgX(W.d),hp=W.h*SG_PX,face=SG_FACE[c.face||W.face||'stone'];
  let t=`<g class="sgwall${state==='fall'?' fall':''}">`;
  const rows=Math.round(hp/14);for(let i=0;i<rows;i++)for(let j=0;j<3;j++){const off=i%2?7:0;
    const st=`class="sgbrick" style="--dx:${(j-1)*14+(i*7)%20}px;--dy:${-20+i*6}px;--r:${(i*37+j*53)%120-60}deg"`,bx=x-6+j*14-off,by=SG_GY-14-i*14;
    t+=`<rect x="${bx}" y="${by}" width="14" height="14" fill="${i%3?'#a8a296':'#9a948a'}" stroke="#6a6458" stroke-width="1.2" ${st}/><rect x="${bx}" y="${by}" width="14" height="14" fill="url(#rk-t-rock)" opacity=".6" pointer-events="none" ${st}/><rect x="${bx}" y="${by}" width="14" height="14" fill="url(#rk-lit)" opacity=".5" pointer-events="none" ${st}/>`;}
  if(L.mode==='defend'||W.face)t+=`<rect x="${x-14}" y="${SG_GY-hp}" width="10" height="${hp}" rx="3" fill="${face.c}" stroke="#6a5a3a" stroke-width="1.2" class="sgface sgbrick" style="--dx:-30px;--dy:10px;--r:-70deg"/><rect x="${x-14}" y="${SG_GY-hp}" width="10" height="${hp}" rx="3" fill="url(#rk-t-${{wood:'wood',hay:'grain',sand:'grain'}[c.face||W.face]||'rock'})" opacity=".7" pointer-events="none" class="sgbrick" style="--dx:-30px;--dy:10px;--r:-70deg"/>`;
  if(state==='crack')t+=`<path d="M${x+4} ${SG_GY-hp+10} l-6 14 l8 10 l-6 16 l7 12" fill="none" stroke="#2a2420" stroke-width="2.4"/>`;
  return t+'</g>';
}
function sgTower(L,state,row){
  if(!L.tower)return '';const T=L.tower,M=SG_TOWER[T.mat],x=sgX(T.d),b=SG_BLK*SG_PX,rows=Math.round(T.h/SG_BLK),wood=T.mat==='wood';
  let t=`<g class="sgtower${state==='bounce'?' wob':''}" style="transform-origin:${x+1.5*b}px ${SG_GY}px">`;
  for(let i=0;i<rows;i++)for(let j=0;j<3;j++){const fly=state==='topple'&&i>=row,bx=x+j*b,by=SG_GY-(i+1)*b;
    const st=fly?`class="sgblk fly" style="--dx:${26+j*20+(i-row)*10}px;--dy:${-30+(i-row)*-8}px;--r:${((i*47+j*61)%140)-30}deg;animation-delay:${(i-row)*40}ms"`:'class="sgblk"';
    t+=`<g ${st}><rect x="${bx}" y="${by}" width="${b}" height="${b}" rx="1.5" fill="${(i+j)%2?M.c:wood?'#a26e36':'#9a948a'}" stroke="${M.e}" stroke-width="1.2"/><rect x="${bx}" y="${by}" width="${b}" height="${b}" fill="url(#rk-t-${M.tex})" opacity=".6" pointer-events="none"/><rect x="${bx}" y="${by}" width="${b}" height="${b}" fill="url(#rk-lit)" opacity=".5" pointer-events="none"/>`+
      (wood?`<path d="M${bx+2} ${by+2}L${bx+b-2} ${by+b-2}M${bx+b-2} ${by+2}L${bx+2} ${by+b-2}" stroke="${M.e}" stroke-width="1.3" opacity=".75"/>`:'')+`</g>`;}
  const top=SG_GY-rows*b,fly=state==='topple'?' class="sgblk fly" style="--dx:70px;--dy:-40px;--r:80deg"':'';
  t+=`<g${fly}><path d="M${x+1.5*b} ${top}V${top-20}" stroke="#4a2e14" stroke-width="2"/><path d="M${x+1.5*b} ${top-20}h14l-4 4l4 4h-14z" fill="#c0392b"/></g>`;
  if(state==='bounce'&&row!=null){const cy=SG_GY-(row+.5)*b;t+=`<path d="M${x+2} ${cy-5} l4 3 l-2 4 l5 3" fill="none" stroke="#2a2420" stroke-width="1.6"/>`;}
  t+=`<text x="${x+3*b+6}" y="${top+12}" text-anchor="start" font-size="10" font-weight="900" fill="#5a2a10" stroke="#fff8dc" stroke-width="3" paint-order="stroke">${M.n.toUpperCase()} · ${M.lim.toLocaleString('en-US')} J</text>`;
  return t+'</g>';
}
function sgScene(G){
  const S=G.st,L=G.L,c=S.c;
  let t=`<defs><linearGradient id="sgSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8ec5ee"/><stop offset="1" stop-color="#f3e6c8"/></linearGradient></defs>
    <rect width="760" height="380" fill="url(#sgSky)"/><image href="art/sky-day.webp" x="0" y="-40" width="760" height="380" preserveAspectRatio="xMidYMid slice"/>
    <image href="art/hills-far.webp" x="0" y="${SG_GY-118}" width="760" height="130" preserveAspectRatio="none"/>
    <path d="M520 ${SG_GY-58} l14 -40 h10 l6 22 l8 -30 h10 l8 48z" fill="#8f9a9e" opacity=".55"/>
    <path d="M0 ${SG_GY-14} C160 ${SG_GY-24} 420 ${SG_GY-8} 760 ${SG_GY-18} V${SG_GY+2} H0Z" fill="#6f9446"/>${RK.tex(`M0 ${SG_GY-14} C160 ${SG_GY-24} 420 ${SG_GY-8} 760 ${SG_GY-18} V${SG_GY+2} H0Z`,'grass',.8)}
    <rect x="0" y="${SG_GY}" width="760" height="62" fill="#7a9a4a"/>${RK.tex([0,SG_GY,760,62],'grass',.85)}<rect x="0" y="${SG_GY}" width="760" height="62" fill="url(#rk-lit)" opacity=".35"/><rect x="0" y="${SG_GY}" width="760" height="5" fill="#4f6f2e" opacity=".8"/>`;
  /* distance ruler */
  for(let m=0;m<=100;m+=10)t+=`<path d="M${sgX(m)} ${SG_GY+6}v${m%50?6:10}" stroke="#2f4a1a" stroke-width="2"/><text x="${sgX(m)}" y="${SG_GY+28}" text-anchor="middle" font-size="11" font-weight="800" fill="#24381a">${m} m</text>`;
  if(L.cliff!=null)t+=`<path d="M0 ${SG_GY} H${44-L.cliff*SG_PX*6}" stroke="none"/><path d="M0 ${SG_GY-1} H${40-L.cliff*SG_PX*6} V380 H0Z" fill="#6f6a60"/>${RK.tex(`M0 ${SG_GY-1} H${40-L.cliff*SG_PX*6} V380 H0Z`,'rock',.9)}<text x="6" y="${SG_GY+48}" font-size="10" font-weight="900" fill="#fff">CLIFF!</text>`;
  if(L.zone)t+=`<rect x="${sgX(L.zone[0])}" y="${SG_GY-4}" width="${(L.zone[1]-L.zone[0])*SG_PX}" height="10" rx="4" fill="#ffd24a" stroke="#c98a00" stroke-width="2" class="sgzone"/><text x="${sgX((L.zone[0]+L.zone[1])/2)}" y="${SG_GY-10}" text-anchor="middle" font-size="11" font-weight="900" fill="#7a5200" stroke="#fff8dc" stroke-width="3" paint-order="stroke">TARGET ZONE</text>`;
  t+=sgWall(L,L.mode==='defend'?c:c,S.wallState);t+=sgTower(L,S.towerState,S.towerRow);
  if(L.mode==='defend'){const e=L.enemy;t+=`<g transform="translate(0 0)">${sgCatapult(e,S.swing,S.roll||0)}</g><text x="96" y="${SG_GY-96}" text-anchor="middle" font-size="11" font-weight="900" fill="#8a1f1f">ENEMY</text>`;}
  else t+=sgCatapult(c,S.swing,S.roll||0);
  /* aim handle */
  if(L.mode!=='defend'&&!S.busy){const a=c.ang*Math.PI/180,hx=SG_PIV.x+Math.cos(a)*90,hy=SG_PIV.y-Math.sin(a)*90;
    t+=`<path d="M${SG_PIV.x+60} ${SG_PIV.y} A60 60 0 0 0 ${SG_PIV.x+60*Math.cos(70*Math.PI/180)} ${SG_PIV.y-60*Math.sin(70*Math.PI/180)}" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="4 4" opacity=".8"/>
      <path d="M${SG_PIV.x} ${SG_PIV.y} L${hx} ${hy}" stroke="#e03a3a" stroke-width="3" stroke-dasharray="6 5"/>
      <g class="sghandle${L.fix&&L.fix.ang!=null?' locked':''}" transform="translate(${hx} ${hy})"><circle r="13" fill="#fff" stroke="#e03a3a" stroke-width="3"/><text y="4" text-anchor="middle" font-size="10" font-weight="900" fill="#e03a3a">${c.ang}°</text></g>`;}
  /* prediction flag */
  if(S.pland!=null){const x=sgX(S.pland);t+=`<g transform="translate(${x} ${SG_GY})" class="sgflag"><path d="M0 0V-40" stroke="#2a3a6a" stroke-width="3"/><path d="M0 -40 h22 l-6 7 l6 7 H0z" fill="#4f95ff"/><text x="11" y="-29" text-anchor="middle" font-size="8" font-weight="900" fill="#fff">ME</text><text y="14" text-anchor="middle" font-size="10" font-weight="900" fill="#1d4fd0">${sgN(S.pland)} m</text></g>`;}
  /* last path + projectile */
  if(S.path)t+=`<polyline points="${S.path}" fill="none" stroke="#fff" stroke-width="2.5" stroke-dasharray="5 6" opacity=".9"/>`;
  t+=`<g class="sgproj"></g><g class="sgfx"></g>`;
  return t;
}
function sgBars(G){
  const S=G.st,r=S.r,b=S.bar||{pe:1,ke:0,arm:0};if(!r)return null;
  const max=r.E||1,row=(lab,v,col,txt)=>h('div',{class:'sgbar'},h('span',{class:'sgbl'},lab),h('span',{class:'sgbt'},h('i',{style:`width:${Math.max(0,Math.min(1,v))*100}%;background:${col}`})),h('b',null,txt));
  return h('div',{class:'sgbars'},
    row('Stored (counterweight)',b.pe,'#8a6a2a',`${Math.round(r.E*b.pe)} J`),
    row('Kinetic (projectile)',b.ke*r.KE/max,'#e03a3a',`${Math.round(r.KE*b.ke)} J`),
    row('Left in the arm',b.arm*(r.E-r.KE)/max,'#9aa7b4',`${Math.round((r.E-r.KE)*b.arm)} J`),
    h('div',{class:'sgnums'},`Speed ${sgN(r.v*(b.ke>0?1:0))} m/s · mass ${r.m} kg`));
}
function sgMain(G){
  const S=G.st;
  const svg=ngSvg(760,380,sgScene(G),'ngsvg sgsvg','Catapult field with distance markers'+(G.L.wall?' and a wall':'')+(G.L.tower?' and a tower of blocks':'')+(G.L.zone?' and a target zone':''));
  S.svg=svg;S.projG=svg.querySelector('.sgproj');S.fxG=svg.querySelector('.sgfx');
  sgPointer(G,svg);
  return h('div',{class:'sgmain'},svg,sgBars(G));
}
function sgPointer(G,svg){
  const S=G.st,L=G.L;let mode=null;
  const pt=e=>{const r=svg.getBoundingClientRect();return {x:(e.clientX-r.left)/r.width*760,y:(e.clientY-r.top)/r.height*380};};
  svg.addEventListener('pointerdown',e=>{if(S.busy||G.done)return;const p=pt(e),c=S.c,a=c.ang*Math.PI/180,hx=SG_PIV.x+Math.cos(a)*90,hy=SG_PIV.y-Math.sin(a)*90;
    if(L.mode!=='defend'&&!(L.fix&&L.fix.ang!=null)&&Math.hypot(p.x-hx,p.y-hy)<34)mode='aim';
    else if(L.predict.includes('land')&&p.y>SG_GY-120&&p.x>SG_X0)mode='flag';else return;
    svg.setPointerCapture(e.pointerId);move(e);e.preventDefault();});
  const move=e=>{if(!mode)return;const p=pt(e);
    if(mode==='aim'){let d=Math.atan2(SG_PIV.y-p.y,p.x-SG_PIV.x)*180/Math.PI;d=Math.max(20,Math.min(70,Math.round(d/5)*5));if(d!==S.c.ang){S.c.ang=d;sgDirty(S);ngRender();}}
    else{const m=Math.max(0,Math.min(100,Math.round((p.x-SG_X0)/SG_PX)));if(m!==S.pland){S.pland=m;S.msg=null;ngRender();}}};
  svg.addEventListener('pointermove',move);
  svg.addEventListener('pointerup',()=>{mode=null;});
}
function sgDirty(S){S.path=null;S.r=null;S.bar=null;S.wallState=null;S.towerState=null;S.towerRow=null;S.msg=null;}

function sgSide(G){
  const S=G.st,L=G.L,c=S.c,lock=S.busy||G.done,F=L.fix||{},def=L.mode==='defend';
  const ctl=(k,lab,vals,fmt)=>{const fixed=F[k]!=null||def;return h('div',{class:'sfctl'+(fixed?' fixed':'')},h('span',{class:'sfcl'},lab),
    fixed?h('b',{class:'sfval'},fmt(def?L.enemy[k]:c[k])):h('span',{class:'sfstep'},...vals.map(v=>ngBtn(fmt(v),()=>{c[k]=v;sgDirty(S);ngRender();},c[k]===v?'sm':'ghost sm',{disabled:lock,'aria-pressed':c[k]===v?'true':'false'}))));};
  const proj=def||F.proj!=null?h('div',{class:'sfctl fixed sgpr'},h('span',{class:'sfcl'},'Projectile'),h('b',null,SG_PROJ[def?L.enemy.proj:c.proj].n+' · '+SG_PROJ[def?L.enemy.proj:c.proj].m+' kg')):
    h('div',{class:'sgprojs'},...Object.entries(SG_PROJ).map(([k,P])=>h('button',{type:'button',class:'sgpc'+(c.proj===k?' on':''),disabled:lock,'aria-pressed':c.proj===k?'true':'false',onclick:()=>{c.proj=k;sgDirty(S);ngRender();}},
      svgEl(`<svg viewBox="-14 -14 28 28" width="26" height="26" aria-hidden="true"><circle r="${5+P.m/4}" fill="${P.c}" stroke="#2a2a2a" stroke-width="1.5"/>${k==='pumpkin'?'<path d="M0 -10 q2 -4 5 -4" stroke="#3a8f3a" stroke-width="2" fill="none"/>':''}</svg>`),h('b',null,P.n),h('small',null,P.m+' kg'))));
  const ang=def?null:h('div',{class:'sfctl'+(F.ang!=null?' fixed':'')},h('span',{class:'sfcl'},'Launch angle'),F.ang!=null?h('b',{class:'sfval'},c.ang+'°'):
    h('span',{class:'sfstep'},ngBtn('−',()=>{c.ang=Math.max(20,c.ang-5);sgDirty(S);ngRender();},'ghost sm',{disabled:lock||c.ang<=20,'aria-label':'Lower angle'}),h('b',{class:'sfval'},c.ang+'°'),ngBtn('+',()=>{c.ang=Math.min(70,c.ang+5);sgDirty(S);ngRender();},'ghost sm',{disabled:lock||c.ang>=70,'aria-label':'Raise angle'})));
  const faces=def?h('div',{class:'sgfaces'},h('div',{class:'sfcl'},'Your wall facing'),ngChoices(Object.entries(SG_FACE).map(([k,f])=>[k,f.n]),c.face,v=>{c.face=v;sgDirty(S);ngRender();},{locked:lock,label:'Wall facing'})):null;
  const preds=[];
  if(L.predict.includes('land'))preds.push(h('div',{class:'sgpred'},h('span',null,'Landing spot: '),h('b',null,S.pland==null?'drag the flag on the field':sgN(S.pland)+' m'),
    h('span',{class:'sfstep'},ngBtn('−',()=>{S.pland=Math.max(0,(S.pland==null?30:S.pland)-1);ngRender();},'ghost sm',{disabled:lock,'aria-label':'Flag closer'}),ngBtn('+',()=>{S.pland=Math.min(100,(S.pland==null?30:S.pland)+1);ngRender();},'ghost sm',{disabled:lock,'aria-label':'Flag farther'}))));
  if(L.predict.includes('wall'))preds.push(h('div',null,h('div',{class:'sfcl'},'What happens to the wall?'),ngChoices([['miss','Misses it'],['stand','Stands'],['crack','Cracks'],['fall','Falls']],S.pwall,v=>{S.pwall=v;S.msg=null;ngRender();},{locked:lock,label:'Wall prediction',mark:S.mark&&S.mark.wall})));
  if(L.predict.includes('tower'))preds.push(h('div',null,h('div',{class:'sfcl'},'What happens to the tower?'),ngChoices([['miss','Misses it'],['bounce','Bounces off'],['topple','Breaks and topples']],S.ptower,v=>{S.ptower=v;S.msg=null;ngRender();},{locked:lock,label:'Tower prediction',mark:S.mark&&S.mark.tower})));
  if(L.predict.includes('recoil'))preds.push(h('div',null,h('div',{class:'sfcl'},'When it fires, the catapult...'),ngChoices([['back','Rolls back'],['stay','Stays put'],['fwd','Rolls forward']],S.prec,v=>{S.prec=v;S.msg=null;ngRender();},{locked:lock,label:'Recoil prediction',mark:S.mark&&S.mark.rec})));
  const q=L.q?h('div',{class:'sfq'},h('b',null,L.q.t),ngChoices(S.qo,S.ans,v=>{S.ans=v;S.msg=null;ngRender();},{cls:'col',locked:lock,label:L.q.t,mark:S.mark&&S.mark.q})):null;
  const ready=(!L.predict.includes('land')||S.pland!=null)&&(!L.predict.includes('wall')||S.pwall)&&(!L.predict.includes('tower')||S.ptower)&&(!L.predict.includes('recoil')||S.prec)&&(!L.q||S.ans)&&(!def||c.face);
  const shots=h('span',{class:'sgshots'},...[0,1,2].map(i=>h('i',{class:i<S.shots?'used':''})));
  return [
    h('div',{class:'wjmis sggoal'},h('span',{class:'wjmk g'},'GOAL'),h('b',null,L.goal==='zone'?`Land in the ${L.zone[0]}–${L.zone[1]} m zone`:L.goal==='fall'?`Knock down the wall at ${L.wall.d} m`:L.goal==='stand'?'Keep your wall standing':L.goal==='topple'?`Topple the tower at ${L.tower.d} m`:`Hit ${L.zone[0]}–${L.zone[1]} m without rolling off the cliff`),shots),
    def?faces:h('div',{class:'sfctls'},ctl('cw','Counterweight',[1,2,3],v=>v*100+' kg'),ctl('pull','Pull-back',[1,2,3],v=>'●'.repeat(v)),ang),
    def?null:proj,
    h('div',{class:'osl'},h('span',{class:'stepchip'},'P'),'Predict',h('small',null,'before you fire')),...preds,q,
    ngBtn([I('catapult'),S.busy?' Flying…':def?' Let them fire!':' Fire!'],sgFire,'good',{disabled:lock||!ready,style:'width:100%;font-size:18px'})
  ];
}

async function sgFire(){
  const S=G.st,L=G.L;if(S.busy||G.done)return;
  const def=L.mode==='defend',c=def?Object.assign({},L.enemy,{face:S.c.face}):Object.assign({},S.c),r=sgShot(L,c);
  const tol=Math.max(3,r.land*.12);
  const okLand=!L.predict.includes('land')||Math.abs(S.pland-r.land)<=tol,okWall=!L.predict.includes('wall')||S.pwall===r.wall,okTower=!L.predict.includes('tower')||S.ptower===r.tower,okRec=!L.predict.includes('recoil')||S.prec==='back',okQ=!L.q||S.ans===L.q.a,goal=sgGoal(L,c,r);
  if(ngT()){const parts=[goal];if(L.predict.includes('land'))parts.push(okLand);if(L.predict.includes('wall'))parts.push(okWall);if(L.predict.includes('tower'))parts.push(okTower);if(L.predict.includes('recoil'))parts.push(okRec);if(L.q)parts.push(okQ);return ngTDone(parts.filter(Boolean).length/parts.length);}
  S.busy=true;S.msg=null;S.mark=null;S.r=r;S.bar={pe:1,ke:0,arm:0};S.path=null;S.wallState=null;S.towerState=null;S.towerRow=null;S.roll=0;ngRender();
  const key=G.key,lvl=G.i,alive=()=>G&&G.key===key&&G.i===lvl&&S===G.st,still=Art.reduced();
  const T=r.hit?r.hit.x/r.vx:r.T,pts=[];
  /* arm swing + energy transfer */
  if(!still)await Art.tween({dur:420,ease:'inQuad',step:v=>{S.swing=-(28+(c.pull||2)*12)+v*120;S.bar={pe:1-v,ke:v,arm:v};ngRender();}}).done;
  S.swing=60;S.bar={pe:0,ke:1,arm:1};
  if(!still)await Art.tween({dur:380,ease:'outCubic',step:v=>{if(!alive())return;S.roll=r.roll*v;ngRender();}}).done;
  S.roll=r.roll;if(!alive())return;ngRender();
  /* flight */
  const drawBall=(x,y)=>{S.projG.innerHTML=`<circle cx="${x}" cy="${y}" r="${4+r.m/5}" fill="${SG_PROJ[c.proj].c}" stroke="#2a2a2a" stroke-width="1.5"/>`;};
  const pos=t=>{const x=r.vx*t,y=r.vy*t-SG_G*t*t/2;return [sgX(x),sgY(Math.max(0,y))];};
  if(!still)await Art.tween({dur:Math.min(2200,600+T*260),ease:'linear',step:v=>{if(!alive())return;const [x,y]=pos(v*T);pts.push(x.toFixed(1)+','+y.toFixed(1));drawBall(x,y);
    if(pts.length%3===0){const pl=S.svg.querySelector('.sgtrail')||(()=>{const e=document.createElementNS(WJ_NS,'polyline');e.setAttribute('class','sgtrail');e.setAttribute('fill','none');e.setAttribute('stroke','#fff');e.setAttribute('stroke-width','2.5');e.setAttribute('stroke-dasharray','5 6');S.svg.insertBefore(e,S.projG);return e;})();pl.setAttribute('points',pts.join(' '));}}}).done;
  if(!alive())return;
  for(let i=0;i<=30;i++){const [x,y]=pos(T*i/30);pts.push(x.toFixed(1)+','+y.toFixed(1));}
  S.path=pts.slice(-31).join(' ');
  /* impact */
  S.busy=false;S.wallState=r.hit&&L.wall?r.wall:null;S.towerState=r.hit&&L.tower?r.tower:null;S.towerRow=r.hit&&L.tower?r.row:null;S.swing=null;
  const lines=[];
  if(L.predict.includes('land'))lines.push([okLand,okLand?`Landing prediction: ${sgN(S.pland)} m vs actual ${sgN(r.land)} m. Close enough!`:`You predicted ${sgN(S.pland)} m, but it landed at ${sgN(r.land)} m.`]);
  if(L.predict.includes('wall'))lines.push([okWall,okWall?'Wall prediction right.':`You predicted the wall would ${({miss:'be missed',stand:'stand',crack:'crack',fall:'fall'})[S.pwall]}; it ${({miss:'was missed',stand:'stood',crack:'cracked',fall:'fell'})[r.wall]}.`]);
  if(L.predict.includes('tower'))lines.push([okTower,okTower?'Tower prediction right.':`You predicted the shot would ${({miss:'miss the tower',bounce:'bounce off',topple:'break the tower'})[S.ptower]}; it ${({miss:'missed',bounce:'bounced off',topple:'broke the blocks and toppled the tower'})[r.tower]}.`]);
  if(L.predict.includes('recoil'))lines.push([okRec,okRec?`Right: the catapult rolled back ${sgN(r.roll)} m. Newton’s 3rd law: it pushed the projectile forward, so the projectile pushed it back.`:'The catapult rolled **back**. The arm pushed the projectile forward, so the projectile pushed the catapult backward (Newton’s 3rd law).']);
  if(L.q)lines.push([okQ,okQ?'Explanation right.':L.q.mis[S.ans]]);
  lines.push([goal,sgGoalMsg(L,c,r)]);
  S.mark={wall:L.predict.includes('wall')?{[S.pwall]:okWall?'ok':'no'}:null,tower:L.predict.includes('tower')?{[S.ptower]:okTower?'ok':'no'}:null,rec:L.predict.includes('recoil')?{[S.prec]:okRec?'ok':'no'}:null,q:L.q?{[S.ans]:okQ?'ok':'no'}:null};
  ngRender();
  if(r.hit){const [x,y]=[sgX(r.hit.x),sgY(r.hit.y)];
    S.fxG.innerHTML=`<g class="sgforce"><path d="M${x-22} ${y} H${x-62}" stroke="#e03a3a" stroke-width="6" marker-end=""/><path d="M${x-62} ${y} l12 -8 v16z" fill="#e03a3a"/><text x="${x-44}" y="${y-12}" text-anchor="middle" font-size="10" font-weight="900" fill="#e03a3a">on ball</text>
      <path d="M${x-8} ${y} H${x+32}" stroke="#2153d6" stroke-width="6"/><path d="M${x+32} ${y} l-12 -8 v16z" fill="#2153d6"/><text x="${x+14}" y="${y-12}" text-anchor="middle" font-size="10" font-weight="900" fill="#2153d6">on ${L.tower?'block':'wall'}</text></g>`;
    const thru=L.tower&&r.tower==='topple';S.projG.innerHTML=`<circle cx="${thru?x+4:x-14}" cy="${y}" r="${4+r.m/5}" fill="${SG_PROJ[c.proj].c}" stroke="#2a2a2a" stroke-width="1.5" class="${thru?'sgthru':'sgbounce'}" style="--fy:${Math.max(0,SG_GY-y-4-r.m/5)}px"/>`;
    if(!still){const sr=S.svg.getBoundingClientRect();Art.burst(sr.left+x/760*sr.width,sr.top+y/380*sr.height,{n:r.wall==='fall'||r.tower==='topple'?40:16,colors:L.tower&&L.tower.mat==='wood'?['#b07a3e','#d9a866','#fff']:['#a8a296','#c9b08a','#fff']});}}
  else{const [x,y]=[sgX(r.land),SG_GY];S.projG.innerHTML=`<circle cx="${x}" cy="${y-4-r.m/5}" r="${4+r.m/5}" fill="${SG_PROJ[c.proj].c}" stroke="#2a2a2a" stroke-width="1.5"/>`;}
  S.shots++;const allOk=lines.every(l=>l[0]);
  S.msg=[allOk?'ok':'no',lines];
  if(allOk){G.tries=S.shots;const st=ngStars(G.miss,0,1);G.detail={shots:S.shots,mistakes:G.miss};
    fx.pop({icon:'catapult',text:'Direct hit!',kind:'great'});ngRender();
    ngWin(st,[`Goal and prediction${lines.length>2?'s':''} right on shot ${S.shots}. `,G.miss?`${G.miss} miss${G.miss>1?'es':''} first.`:'First shot!']);return;}
  G.miss++;G.tries=S.shots;ngRender();
  if(S.shots>=3)return ngRetry('Out of shots. Read what happened on each one, change one thing at a time, and try the level again.');
  fx.pop({icon:'catapult',text:`${3-S.shots} shot${3-S.shots>1?'s':''} left`,kind:'oops'});
  ngSay('Read the results, change your settings or your prediction, then fire again.','alert');
}

ngDef({key:'siege',name:'Siege Lab',ic:'catapult',std:'MS-PS2-1 · PS2-2 · PS3-1 · PS3-5',subj:'phys',cap3:true,wide:true,winDelay:1100,
  short:'Store energy in a catapult, predict the shot, then fire. Mass, energy and Newton’s 3rd law decide the result.',
  menuDesc:'Load a catapult with stored energy, pick a pumpkin, stone or iron ball, aim, predict the landing, then fire. Knock down walls, topple block towers, defend your own, and watch Newton’s 3rd law push the catapult back.',
  intro:'Set the **counterweight** and **pull-back** to store energy, pick a **projectile**, aim, then **predict** before you fire. Energy bars show where the stored energy goes. You get 3 shots per level; prediction AND goal right on the first shot earns 3 stars.',
  how:['**Store energy:** counterweight and pull-back. **Pick a projectile:** pumpkin (4 kg), stone (10 kg) or iron ball (25 kg).','**Aim:** drag the red handle (or use the arrows). **Predict:** drag the blue flag to where it will land, or say what the wall or tower will do.','**Fire!** Watch the energy bars, the forces on impact and the catapult rolling back. 3 shots per level.'],
  levels:SG_LEVELS,packs:SG_PACKS,
  cheer:['Direct hit!','Physics siege master!','Bullseye!'],
  thumb:()=>ngWrap('sg','#2153d6',`<rect width="320" height="180" fill="#8ec5ee"/><rect y="140" width="320" height="40" fill="#7a9a4a"/>
    <path d="M40 132 L60 100 L80 132" fill="none" stroke="#5a3a1a" stroke-width="6"/><rect x="24" y="128" width="72" height="10" fill="#7a5230"/><circle cx="34" cy="140" r="7" fill="#4a3220"/><circle cx="86" cy="140" r="7" fill="#4a3220"/>
    <path d="M60 100 L104 62" stroke="#8a5a2a" stroke-width="6"/><rect x="44" y="104" width="16" height="18" fill="#5a5f6a"/>
    <path d="M104 62 Q170 0 236 92" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="6 7"/><circle cx="214" cy="56" r="9" fill="#f08a2a" stroke="#2a2a2a" stroke-width="2"/>
    ${[0,1,2,3,4].map(i=>[0,1].map(j=>`<rect x="${248+j*16-(i%2)*8}" y="${124-i*16}" width="16" height="16" fill="#a8a296" stroke="#6a6458"/>`).join('')).join('')}
    <path d="M226 96 h-22" stroke="#e03a3a" stroke-width="5"/><path d="M204 96 l9 -6 v12z" fill="#e03a3a"/>`),
  mini:L=>h('span',{class:'wjmini'},L.mode==='defend'?h('b',null,'DEF'):I('catapult'),L.wall?h('small',null,'wall'):L.tower?h('small',null,'tower'):h('small',null,L.zone?L.zone[0]+'–'+L.zone[1]+'m':'')),
  start(G){const L=G.L,mix=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
    G.st={c:Object.assign({proj:'stone',cw:2,pull:2,ang:45,face:null},L.fix),pland:null,pwall:null,ptower:null,prec:null,ans:null,qo:L.q?mix(L.q.o):[],shots:0,busy:false,msg:null,mark:null,r:null,path:null,swing:null,roll:0};},
  hud(G){return {label:'Misses',val:G.miss,target:'3 ★ = prediction and goal right on shot 1'};},
  render(G,main,side){
    const S=G.st;ngRC(main,sgMain(G),S.msg?h('div',{class:'ppmsg sgmsg '+S.msg[0]},...S.msg[1].map(([ok,m])=>h('div',null,ok?'✓ ':'✗ ',...ngRich(m)))):null);
    ngRC(side,...sgSide(G));
    if(!S.msg&&!S.busy&&!G.done){const L=G.L,c=S.c;if(L.mode==='defend')ngSay(!c.face?'**Step 1:** Pick a facing for your wall.':'**Step 2:** Predict what happens, then press **Let them fire!**',null,!c.face?'.sgfaces':'#ngSide .btn.good');
      else if(L.predict.includes('land')&&S.pland==null)ngSay('**Step 1:** Set up your shot on the right. **Step 2:** Drag the blue flag on the field to where you think it will land.',null,'#ngMain .sgsvg');
      else if((L.predict.includes('wall')&&!S.pwall)||(L.predict.includes('tower')&&!S.ptower)||(L.predict.includes('recoil')&&!S.prec)||(L.q&&!S.ans))ngSay('**Step 2:** Answer every prediction on the right before you fire.',null,'#ngSide .osl');
      else ngSay('**Step 3:** Press **Fire!**',null,'#ngSide .btn.good');}
  },
  hints(G){const L=G.L,s=L.sol;
    return [L.clue,'Stored energy = counterweight × pull-back. Heavier projectiles take more of that energy from the arm but fly slower. 45° goes farthest. The catapult always rolls back when it fires.',
      s?(L.mode==='defend'?`Use **${SG_FACE[s.face].n}**.`:`One setup that works: **${SG_PROJ[s.proj].n}**, counterweight ${s.cw*100} kg, pull-back ${s.pull}, angle ${s.ang}°.`)+(L.q?` Why: **${L.q.o.find(o=>o[0]===L.q.a)[1]}**`:''):''];}
});

SC_BANK.push(
SQ('sg1','siege','Explain Newton’s third law using the catapult.',[
 [['equal','same','just as'],'You said the forces are equal. Good!',['How big are the two forces compared to each other?','They are equal.','Use the word "equal."']],
 [['opposite','back*','revers*'],'You said they act in opposite directions. Great!',['Which way does the catapult get pushed?','Backward, the opposite direction.','Use the word "opposite."']],
 [['projectile','ball','stone','catapult','arm'],'You named the objects. Excellent!',['Which two objects push on each other?','The catapult and the projectile.','Mention the projectile and the catapult.']]],
 'The catapult pushes the projectile forward, and the projectile pushes the catapult backward with an equal and opposite force.','When the catapult fires...'),
SQ('sg2','siege','How does mass affect kinetic energy if two objects move at the same speed?',[
 [['more','greater','larger','bigger','heav*'],'You said more mass means more energy. Good!',['Which has more kinetic energy at the same speed?','The heavier one.','Say "The heavier object has more kinetic energy..."']],
 [['kinetic','energy'],'You named kinetic energy. Great!',['What kind of energy is energy of motion?','Kinetic energy.','Use "kinetic energy."']]],
 'At the same speed, the object with more mass has more kinetic energy.','At the same speed...'),
SQ('sg4','siege','Why can a slow stone bounce off a block that a fast stone would break?',[
 [['kinetic','energy'],'You used kinetic energy. Good!',['What kind of energy does a moving stone carry?','Kinetic energy.','Use the words "kinetic energy."']],
 [['fast*','speed','slow*','quick*'],'You connected it to speed. Great!',['What is different about the two stones?','One is moving faster.','Mention the speed of the stone.']],
 [['more','less','enough','break*'],'You explained why one breaks the block. Excellent!',['Which stone has enough energy to break the block?','The faster one has more.','Say which one has more or enough energy.']]],
 'The fast stone has much more kinetic energy, so it hits with enough energy to break the block, but the slow stone does not.','The faster stone...'),
SQ('sg3','siege','Why do hay bales protect a wall from a heavy ball?',[
 [['longer','time','slow*','more time'],'You said the ball takes longer to stop. Good!',['How long does the ball take to stop in soft hay?','Longer.','Say "...the ball takes longer to stop..."']],
 [['less','smaller','reduc*','lower','weaker'],'You said the force is smaller. Great!',['What happens to the force on the wall?','It gets smaller.','Say "...so the force is smaller."']],
 [['force*'],'You used the word force. Excellent!',['What gets smaller?','The force.','Use the word "force."']]],
 'Hay bales make the ball take longer to stop, so the force on the wall is smaller.','Hay bales protect the wall because...')
);
