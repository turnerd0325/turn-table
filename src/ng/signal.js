/* ================= PHYSICS: SIGNAL STATION (MS-PS4-3) =================
   "Digital signals beat the noise." A communications control room, three kinds of level:

   ENCODE: decode a picture from 25 bits, encode a word with a 5-bit code, and choose how often to
     sample a sound wave (more samples match better but make bigger files).
   BEAT THE NOISE: send the same message as an analog wave and as digital pulses through noisy relay
     towers and set the receiver's cut-off, place a digital repeater on a long line, and use a parity
     bit to catch the byte that noise flipped.
   SEND IT: trade picture size against sending time, choose a cable for a noisy factory, and plan the
     link that brings a photo home from Mars.

   Every level: PREDICT first. Pre/Post-Test (levels 2, 5, 8): one try, scored. No timers. */

SUBJ_GAMES.phys.push('signal');SUBJ_OF.signal='phys';
Object.assign(ART.P,{antenna:'<path d="M12 10v11M8 21h8"/><path d="M8.5 6.5a5 5 0 0 1 7 0M6 4a8.5 8.5 0 0 1 12 0"/><circle cx="12" cy="9" r="1.6"/>'});

const TX_W=760,TX_H=420;
const TX_ABC='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const txBits=(n,w)=>n.toString(2).padStart(w,'0');
const TX_SENT=[1,0,1,1,0,0,1,0];
const txNoise=(i,seed)=>{let s=(i*9301+seed*49297+7)%233280;s=(s*9301+49297)%233280;return s/233280-.5;};
const txWave=t=>Math.sin(2*Math.PI*2*t)+.45*Math.sin(2*Math.PI*5*t+.6);
function txMatch(n){let err=0,pow=0;const N=1200;for(let i=0;i<N;i++){const t=i/N,k=Math.floor(t*n),a=txWave(k/n),b=txWave((k+1)/n),y=a+(b-a)*(t*n-k);err+=(txWave(t)-y)**2;pow+=txWave(t)**2;}return Math.round(100*(1-Math.sqrt(err/pow)));}

/* ---------------- levels ---------------- */
const TX_LEVELS=[
  /* Pack 1: Encode */
  {name:'Picture in bits',kind:'pixels',bits:'0101001010000001000101110',
   q:{t:'How many bits does it take to send a 5 by 5 black-and-white picture?',o:[['25','25 bits, one for each square'],['5','5 bits','A common mix-up is one bit per row. Each **square** needs its own bit, so 5 × 5 = **25 bits**.'],['1','1 bit','One bit can only say dark or light for **one** square. 25 squares need **25 bits**.']]},ans:'25',
   story:'A picture arrived as 25 bits: 1 means a dark square. Predict, then rebuild the picture. Read the bits left to right, 5 to a row.',
   clue:'The first 5 bits are the top row. 1 = dark, 0 = light.',
   fact:'Every photo on a phone is stored this way: as numbers for each tiny square, called a pixel.'},
  {name:'Secret word',kind:'code',word:'HI',
   q:{t:'How many different letters can a 5-bit code stand for?',o:[['32','32: twice as many for each extra bit'],['10','10','It’s easy to think each bit adds 2 codes. Each bit **doubles** them: 2, 4, 8, 16, **32**.'],['5','5','A common mix-up: 5 bits doesn’t mean 5 codes. Each bit **doubles** the choices: 2, 4, 8, 16, **32**.']]},ans:'32',
   story:'Encode the word HI with a 5-bit code. Each bit is worth 16, 8, 4, 2 or 1. Predict, then turn on the bits that add up to each letter’s number.',
   clue:'Find the letter’s number in the list. Turn on the bits whose values add up to it.',
   fact:'Computers use codes like this for every letter you type. The standard code for English letters uses 7 or 8 bits.'},
  {name:'Record a sound',kind:'sample',rates:[5,10,20,40],need:90,ans2:20,
   q:{t:'What happens if you measure the sound wave more times each second?',o:[['both','Closer match, but a bigger file'],['worse','A worse match','More measurements never make the match worse. They follow the wave more **closely**, but make the file **bigger**.'],['nothing','Nothing changes','The number of measurements matters: more of them catch the wave’s bumps, but each adds 8 bits to the file.']]},ans:'both',
   story:'Digital recording measures a sound wave over and over. Predict, then choose the rate that matches the wave at least 90% with the smallest file.',
   clue:'Too few measurements miss the bumps. Too many waste space.',
   fact:'Music files measure sound 44,100 times every second, fast enough that our ears can’t tell the difference.'},
  /* Pack 2: Beat the noise */
  {name:'Noisy line',kind:'noise',
   q:{t:'The same message goes through 3 noisy towers. Which will be easier to read at the end?',o:[['dig','The digital pulses'],['ana','The analog wave','A smooth wave looks cleaner, but every tower passes its noise along, so it **piles up**. Each tower **rebuilds** the digital pulses fresh.'],['same','Both the same','They aren’t the same: noise piles up on the analog wave at every tower, while each tower **rebuilds** the digital pulses clean.']]},ans:'dig',
   story:'Send one message two ways through 3 noisy relay towers. Predict, then set the receiver’s cut-off so every pulse reads right.',
   clue:'Pulses above the cut-off read as 1 and below it read as 0. Set it halfway between high and low.',
   fact:'Because each tower can rebuild clean pulses, a digital signal can cross an ocean without getting noisier.'},
  {name:'Long line',kind:'repeat',spots:[20,40,50,60,80],len:100,reach:60,
   q:{t:'What does a digital repeater do?',o:[['rebuild','Reads the pulses and sends fresh, clean ones'],['loud','Makes the signal louder, noise and all','That’s an **amplifier**: it makes the noise louder too. A digital repeater **rebuilds** clean pulses.'],['ana','Turns it into an analog wave','Changing to a wave would let noise in again. A digital repeater **reads the pulses and sends fresh, clean ones**.']]},ans:'rebuild',
   story:'A signal fades as it travels and can only be read for 60 km. Predict, then place one repeater on the 100 km line and choose its type.',
   clue:'The repeater must be within 60 km of both ends. An amplifier makes the noise louder too.',
   fact:'Undersea internet cables have repeaters every 50 to 100 km to rebuild the light pulses.'},
  {name:'Catch the error',kind:'parity',bytes:['10110010','01101100','11100011','00011011'],bad:2,
   q:{t:'With an even-parity check, a byte arrives with an ODD number of 1s. What does that mean?',o:[['flip','Noise flipped a bit'],['ok','The byte is fine','Even parity means the 1s are always **even**. An odd count can’t be right: **noise flipped a bit**.'],['sender','The sender sent too many bits','The sender always sends 8 bits and makes the 1s even. An odd count means **noise flipped a bit** on the way.']]},ans:'flip',
   story:'Each byte has 7 message bits plus a parity bit (gold) that makes the number of 1s even. Predict, then tap the byte that noise changed.',
   clue:'Count the 1s in each byte, gold bit included. Even is good. Odd means a flip.',
   fact:'Error checks like parity let computers spot damaged data and ask for it again, so downloads arrive perfect.'},
  /* Pack 3: Send it */
  {name:'Send the tiger',kind:'send',rate:2000,maxT:10,needRes:100,res:[25,50,100],cols:[[1,'2 colors (1 bit)'],[8,'256 colors (8 bits)']],
   story:'Send a tiger photo over a slow 2,000 bits-per-second link. The stripes must show (100 by 100 pixels) and it must arrive in 10 seconds. Choose the settings and predict the sending time.',
   clue:'Bits = pixels across × pixels down × bits per pixel. Time = bits ÷ 2,000.',
   fact:'Early space probes sent photos at only a few thousand bits per second. A single picture could take hours.'},
  {name:'Factory network',kind:'choose',crit:['Not affected by motor noise','Fast','Reaches 200 m'],
   opts:{cu:['Copper wire',[0,1,1],'Electric pulses pick up noise from the motors.'],wifi:['Wi-Fi radio',[0,1,0],'Metal machines block and scatter the radio waves.'],ar:['Analog radio',[0,0,1],'Slow, and the noise adds right into the signal.'],fib:['Fiber optic',[1,1,1],'Pulses of light in glass: motors can’t disturb them.']},ans2:'fib',
   q:{t:'Which link do you predict works best in a factory full of electric motors?',o:[['fib','Fiber optic (light pulses)'],['cu','Copper wire'],['wifi','Wi-Fi radio'],['ar','Analog radio']]},ans:'fib',
   story:'A factory full of big electric motors needs a network to its control room 200 m away. Predict, test the four links, then choose one.',
   clue:'Motors make electrical noise. Which signal isn’t electric at all?',
   fact:'Fiber optic cables carry most of the world’s internet as flashes of light, billions of pulses every second.'},
  {name:'Message from Mars',kind:'mission',
   acts:{dig:['Send as digital pulses','Pulses can be rebuilt after noise.',1],par:['Add error-check bits','Spot and fix flipped bits.',1],relay:['Use the orbiter as a relay','Stronger signal, closer to Earth.',1],boost:['Boost the transmitter','Drains the battery the rover needs to drive.',0]},
   q:{t:'Over 200 million km of noisy space, what protects the message most?',o:[['dig','Digital pulses with error checks'],['loud','Shouting louder','A louder signal costs power, and the noise is still there. **Digital pulses with error checks** protect the message.'],['ana','Analog waves','Analog waves keep every bit of noise they pick up. **Digital pulses** can be rebuilt and checked.']]},ans:'dig',
   story:'The rover took a photo. The link to Earth is 200 million km of noise. Predict, then choose the plan that brings the photo home without draining the battery.',
   clue:'Choose everything that protects the message, and skip what wastes power.',
   fact:'Mars rovers send most photos through orbiters, in digital form with error-correcting codes. Pictures arrive with almost no errors.'}
];
TX_LEVELS.forEach(L=>{if(L.q){L.q.m={};L.q.o=L.q.o.map(o=>{if(o[2])L.q.m[o[0]]=o[2];return [o[0],o[1]];});}});
const TX_PACKS={0:'Encode · PS4-3',3:'Beat the noise · PS4-3',6:'Send it · PS4-3'};

/* ---------------- painting helpers ---------------- */
const txTxt=(x,y,txt,fs,col,anc)=>`<text x="${x}" y="${y}" text-anchor="${anc||'start'}" font-size="${fs}" font-weight="900" fill="${col||'#fff'}" stroke="#0a1428" stroke-width="4" stroke-linejoin="round" paint-order="stroke" pointer-events="none">${txt}</text>`;
const txPill=(x,y,txt,o)=>{o=o||{};const fs=o.fs||15,w=Math.round(txt.length*fs*.56+18),ax=o.anchor==='middle'?x-w/2:o.anchor==='end'?x-w:x;
  return `<g pointer-events="none"><rect x="${ax}" y="${y-fs-4}" width="${w}" height="${fs+12}" rx="${(fs+12)/2}" fill="${o.bg||'#fff'}" opacity="${o.op||.95}"/><text x="${ax+w/2}" y="${y+1}" text-anchor="middle" font-size="${fs}" font-weight="900" fill="${o.fg||'#1b2a4a'}">${txt}</text></g>`;};
const txBg=`<defs><linearGradient id="txbg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0f1d3a"/><stop offset="1" stop-color="#091226"/></linearGradient><pattern id="txgrid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="#3fe0a0" stroke-opacity=".07"/></pattern><filter id="txglow" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter><radialGradient id="txvig" cx=".5" cy=".45" r=".8"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></radialGradient></defs><rect width="${TX_W}" height="${TX_H}" fill="url(#txbg)"/><rect width="${TX_W}" height="${TX_H}" fill="url(#txgrid)"/>`;
const txVig=`<rect width="${TX_W}" height="${TX_H}" fill="url(#txvig)" pointer-events="none"/>`;
const txScope=(x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="#06140f" stroke="#2a5a4a" stroke-width="2"/><path d="M${x} ${y+h/2}h${w}" stroke="#3fe0a0" stroke-opacity=".18" stroke-dasharray="4 6"/>`;
const txTower=(x,y,s,on)=>`<g transform="translate(${x} ${y}) scale(${s||1})"><path d="M-14 40L0 -20 14 40M-9 20h18M-5 0h10" fill="none" stroke="#a9b6c8" stroke-width="3"/><circle cy="-24" r="5" fill="${on?'#ffe066':'#e5484d'}"/><path d="M-12 -32a16 16 0 0 1 24 0M-18 -38a24 24 0 0 1 36 0" fill="none" stroke="#7ad0ff" stroke-width="2.4" opacity=".8"/></g>`;

/* ---------------- board ---------------- */
function txArt(G){const S=G.st,L=G.L,T=S.res?(S.t||0):0,R=S.res&&T>=1;let t=txBg;
  if(L.kind==='pixels'){const b=L.bits;
    t+=txTxt(24,36,'Received bits',16,'#7ad0ff');for(let r=0;r<5;r++)for(let c=0;c<5;c++){const i=r*5+c,x=24+c*52+(c>=0?0:0),y=56+r*60;t+=`<rect x="${x}" y="${y}" width="44" height="48" rx="8" fill="#0a2a1e" stroke="#3fe0a0" stroke-width="1.6"/><text x="${x+22}" y="${y+33}" text-anchor="middle" font-size="24" font-weight="900" fill="#3fe0a0" filter="url(#txglow)">${b[i]}</text>`;}
    t+=txTxt(24,374,'Read left to right, 5 bits to a row',13,'#9fb4d8');
    t+=`<path d="M300 200h40" stroke="#ffe066" stroke-width="5"/><path d="M334 190l12 10-12 10" fill="none" stroke="#ffe066" stroke-width="4"/>`+txTxt(380,36,'Your picture: tap the squares',16,'#ffd9a8');
    for(let r=0;r<5;r++)for(let c=0;c<5;c++){const i=r*5+c,on=!!S.px[i],x=380+c*72,y=52+r*72,ok=R?(on===(b[i]==='1')):null;
      t+=`<g data-z="x${i}" role="button" tabindex="0" aria-label="Square row ${r+1}, column ${c+1}${on?', dark':', light'}" class="txz"><rect x="${x}" y="${y}" width="66" height="66" rx="8" fill="${on?'#1b2a4a':'#f4f0e6'}" stroke="${R&&!ok?'#e5484d':'#5a6a8a'}" stroke-width="${R&&!ok?4:2}"/></g>`;}}
  else if(L.kind==='code'){t+=txTxt(20,30,'Letter numbers',15,'#7ad0ff');
    for(let i=0;i<26;i++){const c=Math.floor(i/13),r=i%13,x=24+c*120,y=46+r*28;t+=`<rect x="${x-6}" y="${y}" width="104" height="24" rx="6" fill="#132446"/><text x="${x+4}" y="${y+17}" font-size="16" font-weight="900" fill="#fff">${TX_ABC[i]}</text><text x="${x+86}" y="${y+17}" text-anchor="end" font-size="16" font-weight="800" fill="#ffe066">${i+1}</text>`;}
    [...L.word].forEach((ch,j)=>{const y=40+j*186;let sum=0;t+=`<rect x="270" y="${y}" width="474" height="168" rx="16" fill="#132446" stroke="#2a4a7a" stroke-width="2"/><text x="310" y="${y+110}" font-size="68" font-weight="900" fill="#ffe066" filter="url(#txglow)">${ch}</text>`;
      for(let k=0;k<5;k++){const v=S.code[j*5+k]?1:0,x=392+k*62,pv=16>>k;if(v)sum+=pv;t+=`<text x="${x+26}" y="${y+34}" text-anchor="middle" font-size="15" font-weight="900" fill="#7ad0ff">${pv}</text><g data-z="b${j*5+k}" role="button" tabindex="0" aria-label="Letter ${ch}, bit worth ${pv}: ${v}" class="txz"><rect x="${x}" y="${y+44}" width="52" height="72" rx="10" fill="${v?'#3fe0a0':'#0a2a1e'}" stroke="${R&&String(v)!==txBits(TX_ABC.indexOf(ch)+1,5)[k]?'#e5484d':'#3fe0a0'}" stroke-width="${R&&String(v)!==txBits(TX_ABC.indexOf(ch)+1,5)[k]?4:2}"/><text x="${x+26}" y="${y+92}" text-anchor="middle" font-size="32" font-weight="900" fill="${v?'#06140f':'#3fe0a0'}">${v}</text></g>`;}
      t+=txTxt(708,y+92,'= '+sum,22,sum===TX_ABC.indexOf(ch)+1?'#3fe0a0':'#fff','middle')+txTxt(392,y+150,'tap a bit to switch 0 ↔ 1',12,'#9fb4d8');});}
  else if(L.kind==='sample'){const X0=40,X1=720,Y0=200,A=110,px=tt=>X0+tt*(X1-X0),py=v=>Y0-v/1.45*A;
    t+=txScope(20,20,720,360);let d='';for(let i=0;i<=300;i++){const tt=i/300;d+=(i?'L':'M')+px(tt).toFixed(1)+' '+py(txWave(tt)).toFixed(1);}
    t+=`<path d="${d}" stroke="#7ad0ff" stroke-width="3" fill="none" opacity=".75" filter="url(#txglow)"/>`+txTxt(36,48,'The sound wave (1 second)',15,'#7ad0ff');
    if(S.rate){const n=S.rate,k=Math.min(1,T*1.2),pts=[...Array(n+1)].map((_,i)=>[px(i/n),py(txWave(i/n))]),m=Math.ceil(pts.length*(S.res?k:0));
      if(S.res&&m>1){t+=`<path d="M${pts.slice(0,m).map(p=>p.map(v=>v.toFixed(1)).join(' ')).join('L')}" stroke="#ffb84a" stroke-width="3.4" fill="none"/>`;pts.slice(0,m).forEach(([x,y])=>{t+=`<circle cx="${x}" cy="${y}" r="5" fill="#ffe066" stroke="#7a5a0a" stroke-width="1.6"/>`;});}
      else pts.forEach(([x])=>{t+=`<path d="M${x} 30v340" stroke="#ffe066" stroke-opacity=".25" stroke-dasharray="3 5"/>`;});
      if(R){const mt=txMatch(n);t+=txPill(380,404,`${n} measurements · match ${mt}% · file ${n*8} bits`,{anchor:'middle',fs:15,bg:mt>=L.need?'#1f9d55':'#e5484d',fg:'#fff'});}}}
  else if(L.kind==='noise'){const lanes=[[110,'Analog wave','ana'],[290,'Digital pulses','dig']],tw=[200,380,560];
    lanes.forEach(([y,n,k])=>{t+=txTxt(20,y-70,n,15,k==='dig'?'#3fe0a0':'#7ad0ff');t+=`<path d="M40 ${y+48}H720" stroke="#2a4a7a" stroke-width="2"/>`;tw.forEach(x=>{t+=txTower(x,y+8,.9,S.res&&T>(x-40)/680);});});
    lanes.forEach(([y,,k])=>{const stops=[40,200,380,560,720];for(let st=0;st<4;st++){const from=stops[st],to=stops[st+1];if(S.res&&T<(from-40)/680)break;let d='';for(let j=0;j<=TX_N;j++){const xx=from+(to-from)*j/TX_N;d+=(j?'L':'M')+xx.toFixed(1)+' '+(y-txSig(k,st,Math.min(TX_N-1,j))*34).toFixed(1);}
      t+=`<path d="${d}" stroke="${k==='dig'?'#3fe0a0':'#7ad0ff'}" stroke-width="2.6" fill="none" filter="url(#txglow)"/>`;}});
    t+=txPill(30,200,'Sender',{fs:13})+txPill(730,200,'Receiver',{anchor:'end',fs:13});
    const th=S.th,ty=290-((th-.5)*1.8)*34;t+=`<path d="M560 ${ty}H720" stroke="#ffe066" stroke-width="2.6" stroke-dasharray="6 4"/>${txTxt(716,ty-6,'cut-off',12,'#ffe066','end')}`;
    if(R){const dec=txDecode(th);t+=`<g>${TX_SENT.map((b,i)=>{const ok=dec[i]===b;return `<text x="${44+i*85+42}" y="406" text-anchor="middle" font-size="16" font-weight="900" fill="${ok?'#3fe0a0':'#e5484d'}">${dec[i]}</text>`;}).join('')}</g>${txTxt(20,384,'Decoded:',13,'#9fb4d8')}`;}}
  else if(L.kind==='repeat'){const X0=60,X1=700,px=d=>X0+d/L.len*(X1-X0);
    t+=`<path d="M${X0} 170H${X1}" stroke="#a9b6c8" stroke-width="5"/>`+txTower(X0,140,1.1,true)+txTower(X1,140,1.1,!!(R&&S.res.ok))+txTxt(X0,220,'Sender',13,'#fff','middle')+txTxt(X1,220,'Receiver',13,'#fff','middle');
    L.spots.forEach(d=>{const on=S.spot===d,x=px(d);t+=`<g data-z="p${d}" role="button" tabindex="0" aria-label="Repeater at ${d} km" class="txz"><circle cx="${x}" cy="170" r="${on?16:12}" fill="${on?'#ffe066':'#132446'}" stroke="#ffe066" stroke-width="3" stroke-dasharray="${on?'':'4 4'}"/>${txTxt(x,206,d+' km',13,'#dbe6ff','middle')}</g>`;});
    t+=txScope(40,240,680,160)+txTxt(704,264,'Signal strength',13,'#3fe0a0','end');const gy=v=>390-v*14;t+=`<path d="M40 ${gy(4)}H720" stroke="#e5484d" stroke-dasharray="6 4" stroke-width="2"/>${txTxt(716,gy(4)-6,'too weak to read',12,'#ff9a9a','end')}`;
    if(S.res){let d='',dn='';const pts=[];for(let km=0;km<=100;km+=2){if(T<km/100)break;const last=S.spot&&km>=S.spot?S.spot:0,v=10-(km-last)/10;pts.push([px(km),gy(Math.max(0,v))]);const noise=S.amp==='ana'&&km>=S.spot?(km-S.spot)/20+3:0;dn+=(dn?'L':'M')+px(km)+' '+(gy(Math.max(0,v))+(noise?txNoise(km,5)*noise*10:0));}
      if(dn)t+=`<path d="${dn}" stroke="${S.amp==='ana'?'#ffb84a':'#3fe0a0'}" stroke-width="3" fill="none" filter="url(#txglow)"/>`;
      if(R)t+=txPill(380,120,S.res.ok?'Message received clean!':S.res.why,{anchor:'middle',fs:15,bg:S.res.ok?'#1f9d55':'#e5484d',fg:'#fff'});}}
  else if(L.kind==='parity'){L.bytes.forEach((b,i)=>{const y=24+i*96,on=S.pick===i,ok=R&&on?i===L.bad:null,ones=[...b].filter(x=>x==='1').length;
      t+=`<g data-z="y${i}" role="button" tabindex="0" aria-label="Byte ${i+1}: ${b.split('').join(' ')}" class="txz"><rect x="20" y="${y}" width="720" height="84" rx="14" fill="${on?'#2a3a1a':'#132446'}" stroke="${R&&on?(ok?'#3fe0a0':'#e5484d'):on?'#ffe066':'#2a4a7a'}" stroke-width="${on?4:2}"/>${txTxt(40,y+50,'Byte '+(i+1),16,'#dbe6ff')}`;
      [...b].forEach((v,k)=>{const x=170+k*60,par=k===7;t+=`<rect x="${x}" y="${y+14}" width="50" height="56" rx="8" fill="${par?'#3a2e0a':'#0a2a1e'}" stroke="${par?'#e0a21a':'#3fe0a0'}" stroke-width="2"/><text x="${x+25}" y="${y+52}" text-anchor="middle" font-size="26" font-weight="900" fill="${par?'#ffd23f':'#3fe0a0'}">${v}</text>`;});
      if(R)t+=txTxt(700,y+50,ones+' ones',14,ones%2?'#ff9a9a':'#3fe0a0','end');t+=`</g>`;});}
  else if(L.kind==='send'){const res=S.resn||50,bpp=S.bpp||1;t+=txScope(20,20,330,330)+`<image x="35" y="35" width="300" height="300" href="${txTiger(res,bpp)}" style="image-rendering:pixelated"/>`+txTxt(185,384,`${res} × ${res} pixels, ${bpp===1?'2 colors':'256 colors'}`,14,'#dbe6ff','middle');
    const bits=res*res*bpp,sec=bits/L.rate;t+=`<rect x="380" y="20" width="360" height="330" rx="14" fill="#132446" stroke="#2a4a7a" stroke-width="2"/>${txTxt(400,54,'The link: 2,000 bits each second',15,'#7ad0ff')}`;
    t+=txTower(430,120,1,true)+`<path d="M460 110q120-40 240 0" stroke="#7ad0ff" stroke-width="2.6" stroke-dasharray="8 6" fill="none"/>`+txTower(710,120,1,R);
    if(S.res){const k=Math.min(1,T),w=300*k;t+=`<rect x="410" y="200" width="300" height="26" rx="13" fill="#0a1830"/><rect x="410" y="200" width="${w}" height="26" rx="13" fill="${R?(S.res.ok?'#3fe0a0':'#e5484d'):'#7ad0ff'}"/>${txTxt(560,252,R?`${bits.toLocaleString('en-US')} bits ÷ 2,000 = ${sec} s`:'Sending…',15,'#fff','middle')}`;
      if(R)t+=txPill(560,300,S.res.ok?'Arrived in time with stripes!':S.res.why,{anchor:'middle',fs:14,bg:S.res.ok?'#1f9d55':'#e5484d',fg:'#fff'});}}
  else if(L.kind==='choose'){const ids=Object.keys(L.opts),tested=S.tested;
    ids.forEach((id,i)=>{const o=L.opts[id],x=14+i*186,on=S.pick===id,ok=R&&on?id===L.ans2:null;
      t+=`<g data-z="o${id}" role="button" tabindex="0" aria-label="${o[0]}" class="txz"><rect x="${x}" y="12" width="176" height="396" rx="14" fill="${on?'#2a3a1a':'#132446'}" stroke="${R&&on?(ok?'#3fe0a0':'#e5484d'):on?'#ffe066':'#2a4a7a'}" stroke-width="${on?4:2}"/>${txLinkIc(id,x+88,74)}<text x="${x+88}" y="136" text-anchor="middle" font-size="15" font-weight="900" fill="#fff">${o[0]}</text>`;
      L.crit.forEach((c,j)=>{const y=168+j*48,pass=o[1][j];t+=`<rect x="${x+10}" y="${y-20}" width="156" height="40" rx="8" fill="${tested?(pass?'#123a2a':'#3a1a1e'):'#0f1d3a'}"/>${txWrapT(c,15).map((ln,q)=>`<text x="${x+18}" y="${y-4+q*13}" font-size="11.5" font-weight="800" fill="#dbe6ff">${ln}</text>`).join('')}<text x="${x+156}" y="${y+6}" text-anchor="end" font-size="18" font-weight="900" fill="${tested?(pass?'#3fe0a0':'#ff6a6a'):'#5a6a8a'}">${tested?(pass?'✓':'✗'):'?'}</text>`;});
      if(tested)t+=txWrapT(o[2],22).map((ln,q)=>`<text x="${x+14}" y="${334+q*15}" font-size="11.5" font-weight="700" fill="#9fb4d8">${ln}</text>`).join('');t+=`</g>`;});
    if(S.busy)t+=`<rect width="${TX_W}" height="${TX_H}" fill="#000" opacity=".3"/>`+txPill(380,210,'Testing…',{anchor:'middle',fs:20,bg:'#1b2a4a',fg:'#fff'});}
  else if(L.kind==='mission'){const relay=S.acts.includes('relay'),dig=S.acts.includes('dig');
    t+=[...Array(46)].map((_,i)=>`<circle cx="${(i*137+23)%760}" cy="${(i*71+11)%420}" r="${.8+(i%3)*.6}" fill="#fff" opacity="${.35+(i%4)*.15}"/>`).join('');
    t+=`<defs><radialGradient id="txmars" cx=".35" cy=".35"><stop offset="0" stop-color="#e8894a"/><stop offset="1" stop-color="#8a3a1a"/></radialGradient><radialGradient id="txearth" cx=".35" cy=".35"><stop offset="0" stop-color="#6ab8ff"/><stop offset="1" stop-color="#1a4a9a"/></radialGradient></defs>`;
    t+=`<circle cx="90" cy="350" r="110" fill="url(#txmars)"/><ellipse cx="60" cy="300" rx="22" ry="9" fill="#7a3216" opacity=".6"/><ellipse cx="130" cy="330" rx="14" ry="6" fill="#7a3216" opacity=".6"/>${txTxt(90,408,'Mars',15,'#fff','middle')}`;
    t+=`<circle cx="690" cy="96" r="58" fill="url(#txearth)"/><path d="M652 80q18-18 40-6t20 18q-16 10-30 2t-30-14zM690 128q14-10 28 0" fill="#3f9a4f"/><ellipse cx="672" cy="66" rx="16" ry="5" fill="#fff" opacity=".7"/>${txTxt(690,176,'Earth',15,'#fff','middle')}`;
    t+=`<g transform="translate(108 244)"><rect x="-22" y="-12" width="44" height="14" rx="3" fill="#d8dde6" stroke="#5a6a8a" stroke-width="2"/><rect x="-14" y="-22" width="18" height="10" fill="#4a7ad8"/><path d="M10 -12v-16M4 -32h12" stroke="#d8dde6" stroke-width="3"/><circle cx="-16" cy="6" r="6" fill="#333"/><circle cx="0" cy="6" r="6" fill="#333"/><circle cx="16" cy="6" r="6" fill="#333"/></g>${txTxt(108,284,'rover',12,'#fff','middle')}`;
    t+=`<g transform="translate(190 170)" opacity="${relay?1:.55}"><rect x="-14" y="-9" width="28" height="18" rx="3" fill="#c8ced8" stroke="#5a6a8a" stroke-width="2"/><rect x="-48" y="-7" width="30" height="14" fill="#2f5ab8" stroke="#9ab8ff"/><rect x="18" y="-7" width="30" height="14" fill="#2f5ab8" stroke="#9ab8ff"/></g>${txTxt(190,200,'orbiter',12,'#dbe6ff','middle')}`;
    for(let i=0;i<18;i++){const x=270+(i%6)*56+(i>5?18:0),y=210+Math.floor(i/6)*40+((i*37)%17);t+=`<path d="M${x} ${y}l6 -9 5 10 6 -11 5 9" stroke="#ff8a5a" stroke-width="2.4" fill="none" opacity=".75" filter="url(#txglow)"/>`;}
    t+=txTxt(430,338,'radio noise from space',13,'#ff9a6a','middle');
    const P=relay?[[190,170],[420,40],[640,100]]:[[118,226],[400,120],[640,100]];
    t+=(relay?`<path d="M112 230L184 178" stroke="${dig?'#3fe0a0':'#7ad0ff'}" stroke-width="3" stroke-dasharray="${dig?'6 6':''}"/>`:'')+`<path d="M${P[0]}Q${P[1]} ${P[2]}" stroke="${dig?'#3fe0a0':'#7ad0ff'}" stroke-width="${relay?3.4:2}" stroke-dasharray="${dig?'6 6':''}" fill="none" opacity=".9" filter="url(#txglow)"/>`;
    if(S.res){const k=Math.min(S.res.ok?1:.55,T),u=1-k,q=(a,b,c)=>u*u*a+2*u*k*b+k*k*c,gx=q(P[0][0],P[1][0],P[2][0]),gy=q(P[0][1],P[1][1],P[2][1]),lost=R&&!S.res.ok;t+=`<circle cx="${gx}" cy="${gy}" r="9" fill="${lost?'#e5484d':'#ffe066'}" filter="url(#txglow)"/>`+(lost?`<path d="M${gx-6} ${gy-6}l12 12M${gx+6} ${gy-6}l-12 12" stroke="#fff" stroke-width="3"/>`:'');if(R)t+=txPill(430,390,S.res.ok?'Photo received perfectly!':S.res.why,{anchor:'middle',fs:15,bg:S.res.ok?'#1f9d55':'#e5484d',fg:'#fff'});}}
  return t+txVig;}
const txWrapT=(s,n)=>{const w=s.split(' '),o=[''];w.forEach(x=>{if((o[o.length-1]+' '+x).trim().length>n)o.push('');o[o.length-1]=(o[o.length-1]+' '+x).trim();});return o;};
function txLinkIc(id,x,y){const g=c=>`<g transform="translate(${x} ${y})">${c}</g>`;
  if(id==='cu')return g(`<path d="M-30 10q20-30 40 0t30-10" stroke="#d8742a" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M-30 10q20-30 40 0t30-10" stroke="#f0a060" stroke-width="2.4" fill="none"/>`);
  if(id==='wifi')return g(`<circle cy="16" r="5" fill="#7ad0ff"/><path d="M-14 2a20 20 0 0 1 28 0M-24 -8a34 34 0 0 1 48 0M-34 -18a48 48 0 0 1 68 0" stroke="#7ad0ff" stroke-width="4" fill="none" stroke-linecap="round"/>`);
  if(id==='ar')return g(`<rect x="-28" y="-14" width="56" height="34" rx="6" fill="#8a6a4a" stroke="#4a3a2a" stroke-width="2.4"/><circle cx="-10" cy="3" r="9" fill="#3a2a1a"/><path d="M8 -4h14M8 4h14M8 12h14" stroke="#e8d8c0" stroke-width="2"/><path d="M16 -14l10 -18" stroke="#a9b6c8" stroke-width="3"/>`);
  return g(`<path d="M-34 12q24-30 68-6" stroke="#7ad0ff" stroke-width="7" fill="none" opacity=".35"/><path d="M-34 12q24-30 68-6" stroke="#e8f8ff" stroke-width="2.4" fill="none"/>${[-24,-6,12,26].map((xx,i)=>`<circle cx="${xx}" cy="${[4,-6,-8,0][i]}" r="3.4" fill="#ffe066"/>`).join('')}`);}
const TX_TIG={};
function txTigerArt(){if(TX_TIG.art)return TX_TIG.art;const c=document.createElement('canvas');c.width=c.height=240;const x=c.getContext('2d');
  x.fillStyle='#2f6a3a';x.fillRect(0,0,240,240);x.fillStyle='#3f8a4a';for(let i=0;i<9;i++){x.beginPath();x.ellipse(i*30,230,26,60,0,0,7);x.fill();}
  const E=(cx,cy,rx,ry,col)=>{x.fillStyle=col;x.beginPath();x.ellipse(cx,cy,rx,ry,0,0,7);x.fill();};
  E(62,62,30,30,'#e8802a');E(178,62,30,30,'#e8802a');E(62,64,15,15,'#f6e6cc');E(178,64,15,15,'#f6e6cc');
  E(120,128,92,84,'#e8802a');
  x.fillStyle='#1c1410';const st=(pts,w)=>{x.beginPath();x.moveTo(pts[0],pts[1]);x.quadraticCurveTo(pts[2],pts[3],pts[4],pts[5]);x.lineWidth=w;x.lineCap='round';x.strokeStyle='#1c1410';x.stroke();};
  st([104,50,110,70,106,86],8);st([120,46,120,68,120,92],8);st([136,50,130,70,134,86],8);
  [[34,110,52,118,64,112],[30,136,50,142,66,134],[34,162,52,164,64,156],[206,110,188,118,176,112],[210,136,190,142,174,134],[206,162,188,164,176,156]].forEach(q=>st(q,9));
  E(120,170,54,40,'#f6efe2');E(84,148,30,24,'#f6efe2');E(156,148,30,24,'#f6efe2');
  E(88,112,16,12,'#f6efe2');E(152,112,16,12,'#f6efe2');E(88,112,9,9,'#e8c22a');E(152,112,9,9,'#e8c22a');E(88,112,5,8,'#111');E(152,112,5,8,'#111');
  x.fillStyle='#d06a7a';x.beginPath();x.moveTo(106,140);x.lineTo(134,140);x.lineTo(120,156);x.closePath();x.fill();
  x.strokeStyle='#1c1410';x.lineWidth=4;x.beginPath();x.moveTo(120,156);x.lineTo(120,170);x.moveTo(120,170);x.quadraticCurveTo(108,182,98,174);x.moveTo(120,170);x.quadraticCurveTo(132,182,142,174);x.stroke();
  x.lineWidth=2;[[96,160,56,152],[96,166,58,170],[144,160,184,152],[144,166,182,170]].forEach(([a,b,c2,d])=>{x.beginPath();x.moveTo(a,b);x.lineTo(c2,d);x.stroke();});
  return TX_TIG.art=c;}
function txTiger(res,bpp){const k=res+'_'+bpp;if(TX_TIG[k])return TX_TIG[k];const c=document.createElement('canvas');c.width=c.height=res;const x=c.getContext('2d');x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';x.drawImage(txTigerArt(),0,0,res,res);
  if(bpp===1){const im=x.getImageData(0,0,res,res),d=im.data;for(let i=0;i<d.length;i+=4){const l=d[i]*.3+d[i+1]*.59+d[i+2]*.11>122?255:16;d[i]=d[i+1]=d[i+2]=l;}x.putImageData(im,0,0);}
  return TX_TIG[k]=c.toDataURL();}
const TX_N=64;
function txSig(k,st,j){const u=j/TX_N,i=Math.min(7,Math.floor(u*8)),b=TX_SENT[i];if(k==='dig')return (b?.9:-.9)+(st?.9*txNoise(j,7):0);
  const p=u*8-i,l0=b?.9:-.9,l1=TX_SENT[Math.min(7,i+1)]?.9:-.9,base=p<.75?l0:l0+(l1-l0)*(1-Math.cos((p-.75)/.25*Math.PI))/2;return Math.max(-1.7,Math.min(1.7,base+st*.5*txNoise(j*3+st*17,11)*2+st*.22*Math.sin(j*1.3+st*2)));}
function txDecode(th){const lvl=(th-.5)*1.8;return TX_SENT.map((b,i)=>{for(let j=i*8;j<i*8+8;j++){const v=txSig('dig',3,j);if(b?v<lvl:v>lvl)return 1-b;}return b;});}

function txBuild(G){const S=G.st,svg=ngSvg(TX_W,TX_H,'','ngsvg txsvg','Signal control room');S.svg=svg;
  svg.addEventListener('click',e=>{const n=e.target.closest&&e.target.closest('[data-z]');if(n)txTap(n.dataset.z);});
  svg.addEventListener('keydown',e=>{const n=e.target.closest&&e.target.closest('[data-z]');if(n&&(e.key==='Enter'||e.key===' ')){e.preventDefault();const k=n.dataset.z;txTap(k);setTimeout(()=>{const m=G.st.svg.querySelector(`[data-z="${k}"]`);if(m)m.focus();},0);}});
  txStatic(G);return h('div',{class:'txboard'},svg);}
function txStatic(G){if(G.st.svg)G.st.svg.innerHTML=txArt(G);}
function txTap(k){const S=G.st,L=G.L;if(S.busy||G.done)return;const c=k[0],v=k.slice(1);
  if(c==='x')S.px[+v]=!S.px[+v];else if(c==='b')S.code[+v]=S.code[+v]?0:1;else if(c==='p')S.spot=+v;else if(c==='y')S.pick=+v;
  else if(c==='o'){if(!S.tested)return;S.pick=v;S.msg=null;S.mark=null;return ngRender();}
  else return;S.res=null;S.t=null;S.msg=null;S.mark=null;ngRender();}

/* ---------------- right column ---------------- */
function txRight(G){const S=G.st,L=G.L,card=(t,sm,...k)=>h('div',{class:'txcard'},h('div',{class:'txcht'},h('b',null,t),sm?h('small',null,sm):null),...k),note=t=>h('p',{class:'txnote'},...ngRich(t));
  if(L.kind==='pixels')return h('div',{class:'txcol'},card('Pixels',`${S.px.filter(Boolean).length} dark`,note('Tap a square to make it dark (1). Tap again for light (0).')));
  if(L.kind==='code')return h('div',{class:'txcol'},card('Word to send',L.word,note('Turn on the bits that add up to each letter’s number. The total shows on the right.')));
  if(L.kind==='sample')return h('div',{class:'txcol'},card('Goal',null,note('Match the wave **at least 90%** with the **smallest file**. Each measurement takes 8 bits.')));
  if(L.kind==='noise')return h('div',{class:'txcol'},card('Receiver cut-off',S.th.toFixed(2),note('Pulses above the yellow line read as **1**, below as **0**.')),card('Why digital helps',null,note('Each tower reads the noisy pulses as 1 or 0 and sends **fresh, clean** ones. The analog wave just keeps its noise.')));
  if(L.kind==='repeat')return h('div',{class:'txcol'},card('Repeater',S.spot!=null?`at ${S.spot} km`:'tap a spot',note('The signal is readable for **60 km**. The line is 100 km long.')));
  if(L.kind==='parity')return h('div',{class:'txcol'},card('Even parity',null,note('The gold bit is set so each byte has an **even** number of 1s. If noise flips any one bit, the count turns odd.')));
  if(L.kind==='send'){const res=S.resn||50,bpp=S.bpp||1;return h('div',{class:'txcol'},card('Your settings',null,h('table',{class:'txtab'},h('tr',null,h('td',null,'Pixels'),h('td',null,h('b',null,`${res} × ${res} = ${(res*res).toLocaleString('en-US')}`))),h('tr',null,h('td',null,'Bits per pixel'),h('td',null,h('b',null,String(bpp)))),h('tr',null,h('td',null,'Link speed'),h('td',null,h('b',null,'2,000 bits/s'))))),card('Needs',null,note('Stripes show: **100 × 100**. Arrives in **10 s** or less.')));}
  if(L.kind==='mission')return h('div',{class:'txcol'},card('Plan',`${S.acts.length} chosen`,note('Choose everything that protects the message. Skip anything that wastes the battery.')));
  return h('div',{class:'txcol'},card(S.tested?'Choose':'Test first',S.tested?(S.pick?L.opts[S.pick][0]:'tap a link'):'',note(S.tested?'Tap the link that meets **every** need.':'Predict, then run the tests on all 4 links.')));}

/* ---------------- side ---------------- */
function txSide(G){const S=G.st,L=G.L,lock=S.busy||G.done,out=[];let n=1;
  const step=(t,sm)=>h('div',{class:'osl'},h('span',{class:'stepchip'},String(n++)),t,sm?h('small',null,sm):null);
  const reset=()=>{S.res=null;S.t=null;S.mark=null;S.msg=null;};
  const q=(t,opts,key)=>h('div',{class:'sfq'},h('b',null,t),ngChoices(opts,S[key],v=>{if(L.kind==='choose'&&S.tested)return;S[key]=v;reset();ngRender();},{cls:'col',locked:lock||(L.kind==='choose'&&S.tested),label:t,mark:S.mark&&S.mark[key]?{[S[key]]:S.mark[key]}:null}));
  const chips=(vals,cur,set,lab)=>h('div',{class:'txchips'},...vals.map(([v,l])=>h('button',{type:'button',class:'txchip'+(cur===v?' on':''),disabled:lock,'aria-pressed':cur===v?'true':'false',onclick:()=>{set(v);reset();ngRender();}},l)));
  const slide=(lab,min,max,stp,val,set,unit,cls)=>{const sl=h('input',{type:'range',min,max,step:stp,value:val,disabled:lock,'aria-label':lab,class:'txrange '+(cls||'')});sl.oninput=()=>{set(+sl.value);reset();ngRender();setTimeout(()=>{const e=document.querySelector('#ngSide .'+(cls||'txrange'));if(e)e.focus();},0);};return h('div',{class:'txslide'},h('b',null,lab),h('div',{class:'txsl'},sl,h('output',null,(S[cls==='txth'?'th':'pred']==null?'—':(cls==='txth'?S.th.toFixed(2):S.pred))+(unit||''))));};
  const go=(lab,ok,fn)=>ngBtn([I('antenna'),S.busy?' Sending…':' '+lab],fn||txRun,'good',{disabled:lock||!ok,style:'width:100%;font-size:17px'});
  if(L.kind==='send'){out.push(step('Choose the picture'));out.push(chips(L.res.map(r=>[r,`${r} × ${r}`]),S.resn,v=>S.resn=v));out.push(chips(L.cols,S.bpp,v=>S.bpp=v));
    out.push(step('Predict the sending time'));out.push(slide('Seconds to send:',0,60,1,S.pred==null?30:S.pred,v=>S.pred=v,' s'));out.push(go('Send it',S.resn&&S.bpp&&S.pred!=null));return out;}
  if(L.kind==='mission'){out.push(step('Predict'));out.push(q(L.q.t,ngMix(L.q.o),'top'));out.push(step('Choose the plan'));
    out.push(h('div',{class:'txacts'},...Object.keys(L.acts).map(k=>{const A=L.acts[k],on=S.acts.includes(k);return h('button',{type:'button',class:'txact'+(on?' on':''),disabled:lock,'aria-pressed':on?'true':'false',onclick:()=>{S.acts=on?S.acts.filter(x=>x!==k):S.acts.concat(k);reset();ngRender();}},h('b',null,A[0]),h('small',null,A[1]));})));
    out.push(go('Send the photo',S.top&&S.acts.length));return out;}
  out.push(step('Predict'));out.push(q(L.q.t,ngMix(L.q.o),'top'));
  if(L.kind==='pixels'){out.push(step('Rebuild the picture','on the board'));out.push(go('Check the picture',S.top));}
  else if(L.kind==='code'){out.push(step('Set the 10 bits','on the board'));out.push(go('Send the word',S.top));}
  else if(L.kind==='sample'){out.push(step('Choose measurements per second'));out.push(chips(L.rates.map(r=>[r,String(r)]),S.rate,v=>S.rate=v));out.push(go('Record',S.top&&S.rate));}
  else if(L.kind==='noise'){out.push(step('Set the receiver cut-off'));out.push(slide('Cut-off:',.05,.95,.05,S.th,v=>S.th=v,'','txth'));out.push(go('Send the message',S.top));}
  else if(L.kind==='repeat'){out.push(step('Place the repeater','on the board'));out.push(step('Choose the type'));out.push(chips([['dig','Digital repeater'],['ana','Amplifier']],S.amp,v=>S.amp=v));out.push(go('Send the message',S.top&&S.spot!=null&&S.amp));}
  else if(L.kind==='parity'){out.push(step('Tap the damaged byte','on the board'));out.push(go('Check',S.top&&S.pick!=null));}
  else{if(!S.tested){out.push(step('Run the tests','all 4 links'));out.push(go('Run the tests',S.top,txTest));}else{out.push(step('Choose the link','tap a card'));out.push(go('Choose it',!!S.pick));}}
  return out;}

/* ---------------- run and check ---------------- */
const txWait=ms=>new Promise(r=>setTimeout(r,ms));
async function txTest(){const S=G.st;if(S.busy||G.done)return;const ok=S.top===G.L.ans;S.predOk=ok;if(ngT()){S.tested=true;S.res={};return ngRender();}
  const key=G.key,lv=G.i,alive=()=>G&&G.key===key&&G.i===lv&&G.st===S;S.busy=true;ngRender();if(!Art.reduced())await txWait(900);if(!alive())return;S.busy=false;S.tested=true;S.res={};
  S.mark={top:ok?'ok':'no'};S.msg=[ok?'ok':'no',[h('div',null,ok?'✓ ':'✗ ',...ngRich(ok?'Good prediction. Now choose the link using the test results.':`The tests are in. ${G.L.opts[S.top][0]}: ${G.L.opts[S.top][2]}`))]];ngRender();}
function txEval(L,S){if(L.kind==='repeat'){const near=S.spot>=L.len-L.reach&&S.spot<=L.reach;if(!near)return {ok:false,why:S.spot<L.len-L.reach?'Faded out after the repeater':'Faded out before the repeater'};if(S.amp==='ana')return {ok:false,why:'Strong but full of noise'};return {ok:true};}
  if(L.kind==='send'){const sec=S.resn*S.resn*S.bpp/L.rate;if(S.resn<L.needRes)return {ok:false,sec,why:'Too few pixels: no stripes'};if(sec>L.maxT)return {ok:false,sec,why:`Took ${sec} s: too slow`};return {ok:true,sec};}
  if(L.kind==='mission'){const miss=Object.keys(L.acts).filter(k=>L.acts[k][2]&&!S.acts.includes(k));if(S.acts.includes('boost'))return {ok:false,miss,why:'Battery drained'};if(miss.length)return {ok:false,miss,why:miss.includes('dig')?'Photo lost in the noise':miss.includes('relay')?'Signal too weak':'Photo arrived with errors'};return {ok:true,miss};}
  return {};}
async function txRun(){const S=G.st,L=G.L;if(S.busy||G.done)return;S.res=txEval(L,S);if(ngT()||L.kind==='choose'){S.t=1;return txCheck();}
  const key=G.key,lv=G.i,alive=()=>G&&G.key===key&&G.i===lv&&G.st===S;S.busy=true;S.t=0;ngRender();const N=L.kind==='noise'?30:18;
  for(let f=1;f<=N;f++){if(!Art.reduced())await txWait(60);if(!alive())return;S.t=f/N;txStatic(G);}S.busy=false;txCheck();}
function txCheck(){const S=G.st,L=G.L,lines=[],say=(ok,t)=>lines.push(h('div',null,ok?'✓ ':'✗ ',...ngRich(t)));let design,pred=L.q?S.top===L.ans:true,frac;if(L.q)S.mark={top:pred?'ok':'no'};S.t=1;
  if(L.kind==='pixels'){const bad=[...L.bits].filter((b,i)=>(b==='1')!==!!S.px[i]).length;design=!bad;
    say(pred,pred?'A 5 by 5 picture needs **25 bits**: one per square.':'Each square needs its own bit, so 5 × 5 = **25 bits**.');
    say(design,design?'Picture rebuilt: a smiley face!':`${bad} square${bad>1?'s':''} ${bad>1?'are':'is'} wrong (red). Row 1 is bits 1 to 5, row 2 is bits 6 to 10, and so on.`);frac=(pred+design)/2;}
  else if(L.kind==='code'){const want=[...L.word].map(ch=>txBits(TX_ABC.indexOf(ch)+1,5)).join(''),bad=[...want].filter((b,i)=>String(S.code[i]?1:0)!==b).length;design=!bad;
    say(pred,pred?'5 bits make **32** different codes (2 × 2 × 2 × 2 × 2).':'Each bit doubles the codes: 2, 4, 8, 16, **32**. That is enough for all 26 letters.');
    say(design,design?'**H = 01000** and **I = 01001**. Word sent!':`${bad} bit${bad>1?'s are':' is'} wrong (red). H is letter **8**, so only the 8 bit is on. I is letter **9**: 8 + 1.`);frac=(pred+design)/2;}
  else if(L.kind==='sample'){const mt=txMatch(S.rate);design=S.rate===L.ans2;
    say(pred,pred?'More measurements give a **closer match** but a **bigger file**.':'More measurements match the wave better, but each one adds 8 bits to the file.');
    say(design,design?`**20 measurements**: a ${mt}% match in only 160 bits.`:mt<L.need?`Only a ${mt}% match. ${S.rate} measurements miss the wave’s bumps. Measure more often.`:`A ${mt}% match, but the file is ${S.rate*8} bits. Fewer measurements still reach 90%.`);frac=(pred+design)/2;}
  else if(L.kind==='noise'){const dec=txDecode(S.th),bad=dec.filter((b,i)=>b!==TX_SENT[i]).length;design=!bad;
    say(pred,pred?'The **digital pulses** arrive easy to read. Each tower rebuilt them. The analog wave is full of noise.':'Look at the receiver: the analog wave picked up noise at every tower, while each tower **rebuilt** the digital pulses.');
    say(design,design?'All 8 bits decoded right: **10110010**.':`${bad} bit${bad>1?'s':''} decoded wrong (red). The cut-off is too ${S.th<.5?'low, so noisy 0s read as 1':'high, so noisy 1s read as 0'}. Put it halfway.`);frac=(pred+design)/2;}
  else if(L.kind==='repeat'){design=S.res.ok;
    say(pred,pred?'A digital repeater **reads the pulses and sends fresh ones**, leaving the noise behind.':S.top==='loud'?'That’s an **amplifier**: it makes the noise louder too. A digital repeater rebuilds clean pulses.':'A digital repeater keeps it digital: it **rebuilds clean pulses**.');
    say(design,design?`A digital repeater at ${S.spot} km keeps both halves under 60 km. Message received clean.`:S.amp==='ana'&&S.res.why.startsWith('Strong')?'The amplifier boosted the signal and the **noise** with it, so the message is hard to read. Use a digital repeater.':`At ${S.spot} km, one side of the repeater is longer than 60 km, so the signal fades out. Place it between 40 and 60 km.`);frac=(pred+design)/2;}
  else if(L.kind==='parity'){design=S.pick===L.bad;const ones=[...L.bytes[S.pick]].filter(x=>x==='1').length;
    say(pred,pred?'An odd count means **noise flipped a bit**.':'An odd count means **a bit was flipped** on the way. The sender always makes it even.');
    say(design,design?'Byte 3 has **5 ones**: odd, so a bit was flipped. The computer will ask for it again.':`Byte ${S.pick+1} has ${ones} ones, which is even, so it is fine. Count the 1s in each byte, gold bit included.`);frac=(pred+design)/2;}
  else if(L.kind==='send'){const R=S.res;design=R.ok;pred=Math.abs(S.pred-R.sec)<=1;
    say(design,design?`**100 × 100, 2 colors**: 10,000 bits arrive in **5 s** with stripes.`:R.why.startsWith('Too few')?`${S.resn} × ${S.resn} is too few pixels to show the stripes. You need 100 × 100.`:`${(S.resn*S.resn*S.bpp).toLocaleString('en-US')} bits take ${R.sec} s at 2,000 bits a second. Use fewer bits per pixel.`);
    say(pred,pred?`Your prediction (${S.pred} s) was right.`:`You predicted ${S.pred} s. ${S.resn} × ${S.resn} × ${S.bpp} = ${(S.resn*S.resn*S.bpp).toLocaleString('en-US')} bits, ÷ 2,000 = **${R.sec} s**.`);frac=(pred+design)/2;}
  else if(L.kind==='mission'){const R=S.res;design=R.ok;
    say(pred,pred?'**Digital pulses with error checks** are the best protection against noise.':S.top==='loud'?'A louder signal also costs power, and the noise is still there. **Digital pulses with error checks** protect the message.':'Analog waves keep every bit of noise. **Digital pulses** can be rebuilt.');
    say(design,design?'Digital pulses, error checks and the orbiter relay: the photo arrived perfectly, and the rover can still drive.':S.acts.includes('boost')?'Boosting the transmitter drained the battery the rover needs. The orbiter relay gives a strong signal without it.':`Missing: ${R.miss.map(k=>L.acts[k][0].toLowerCase()).join(', ')}. ${R.why}.`);frac=(pred+design)/2;}
  else{design=S.pick===L.ans2;pred=S.predOk;const o=L.opts[S.pick],fails=L.crit.filter((c,j)=>!o[1][j]);
    say(pred,pred?'Your prediction was right.':`You predicted ${L.opts[S.top][0]}. ${L.opts[S.top][2]} It misses: ${L.crit.filter((c,j)=>!L.opts[S.top][1][j]).join(', ').toLowerCase()}.`);
    say(design,design?`**${o[0]}** meets every need.`:`**${o[0]}** misses ${fails.length>1?'these needs':'this need'}: ${fails.join(', ').toLowerCase()}. ${o[2]}`);frac=(pred+design)/2;}
  const mq=L.q&&!pred&&L.q.m[S.top];if(mq&&L.kind!=='choose'&&L.kind!=='send')lines[0]=h('div',null,'✗ ',...ngRich(mq));
  if(ngT())return ngTDone(frac);G.tries++;
  if(design){G.detail={mistakes:G.miss,prediction:pred?'right':'off'};S.msg=['ok',lines];fx.pop({icon:'antenna',text:'Signal received!',kind:'great'});ngRender();ngWin(ngStars(G.miss+(pred?0:1),0,1),[G.miss?`${G.miss} mistake${G.miss>1?'s':''} along the way. `:'No mistakes! ',pred?'':'Your prediction was off, so this costs a star.']);return;}
  G.miss++;S.msg=['no',lines];fx.pop({icon:'antenna',text:'Not yet. Read why.',kind:'oops'});ngRender();ngSay('Read the ✗ lines, change your answer, then try again.','alert','.txright');}

/* ---------------- definition ---------------- */
ngDef({key:'signal',name:'Signal Station',ic:'antenna',std:'MS-PS4-3',subj:'phys',cap3:true,wide:true,winDelay:900,
  short:'Encode pictures and words as bits, send digital pulses through noise, catch errors, and bring a photo home from Mars.',
  menuDesc:'Run the signal station. Decode a picture from bits, encode a word, sample a sound wave, then race analog and digital signals through noisy towers, place a repeater, catch a flipped bit, and plan the link from a Mars rover.',
  intro:'You run the signal station. Digital signals are pulses of 1s and 0s that can be cleaned up and checked. **Predict** first, then encode, send and decode.',
  how:['**Predict**, then set the bits, the cut-off or the plan.','**Send** it. A wrong answer is a mistake, and a wrong prediction costs a star.','No mistakes earns 3 stars.'],
  levels:TX_LEVELS,packs:TX_PACKS,
  cheer:['Signal received!','Loud and clear!','Signal expert!'],
  thumb:()=>{const px='0101001010000001000101110';let g='';for(let i=0;i<25;i++)g+=`<rect x="${22+(i%5)*13}" y="${52+Math.floor(i/5)*13}" width="11" height="11" rx="2" fill="${px[i]==='1'?'#3fe0a0':'#123a2a'}"/>`;
    let bits='';'10110010'.split('').forEach((b,i)=>{bits+=`<text x="${118+i*17}" y="164" font-size="13" font-weight="900" fill="#3fe0a0" font-family="ui-monospace,monospace">${b}</text>`;});
    return ngWrap('tx','#0f1d3a',`<defs><linearGradient id="txtb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#14264a"/><stop offset="1" stop-color="#081224"/></linearGradient></defs><rect width="320" height="180" fill="url(#txtb)"/>
    ${[...Array(18)].map((_,i)=>`<circle cx="${(i*67+13)%320}" cy="${(i*29+7)%60}" r="${.7+(i%3)*.5}" fill="#fff" opacity=".55"/>`).join('')}
    <rect x="14" y="44" width="80" height="80" rx="10" fill="#06140f" stroke="#2a5a4a" stroke-width="2"/>${g}
    <rect x="106" y="60" width="200" height="88" rx="10" fill="#06140f" stroke="#2a5a4a" stroke-width="2"/>
    <path d="M114 88q12-22 24 0t24 0 24 0 24 0 24 0 24 0 24 0" stroke="#7ad0ff" stroke-width="2.6" fill="none" opacity=".8"/>
    <path d="M114 138v-26h18v26h18v-26h34v26h18v-26h18v26h18v-26h18v26h22" stroke="#3fe0a0" stroke-width="3" fill="none"/>${bits}
    <g transform="translate(276 34)"><path d="M-10 26L0 -12 10 26M-6 12h12" fill="none" stroke="#a9b6c8" stroke-width="3"/><circle cy="-15" r="4" fill="#ffe066"/><path d="M-10 -22a14 14 0 0 1 20 0M-16 -28a22 22 0 0 1 32 0" fill="none" stroke="#7ad0ff" stroke-width="2.2"/></g>
    <g transform="translate(200 26)"><rect x="-8" y="-5" width="16" height="10" rx="2" fill="#c8ced8"/><rect x="-28" y="-4" width="17" height="8" fill="#2f5ab8"/><rect x="11" y="-4" width="17" height="8" fill="#2f5ab8"/></g>
    <path d="M210 32Q240 20 262 26" stroke="#3fe0a0" stroke-width="2" stroke-dasharray="4 4" fill="none"/>`);},
  mini:L=>h('span',{class:'wjmini'},I('antenna')),
  start(G){G.st={res:null,t:null,mark:null,msg:null,busy:false,svg:null,top:null,px:Array(25).fill(false),code:Array(10).fill(0),rate:null,th:.2,spot:null,amp:null,pick:null,resn:null,bpp:null,pred:null,acts:[],tested:false,predOk:null};},
  hud(G){return {label:'Mistakes',val:G.miss,target:'3 ★ = no mistakes, prediction right'};},
  render(G,main,side){const S=G.st;
    if(!S.svg||!S.svg.isConnected)ngRC(main,h('div',{class:'txmain'},h('div',{class:'txleft'},txBuild(G)),h('div',{class:'txright'},txRight(G),S.msg?h('div',{class:'ppmsg txmsg '+S.msg[0]},...S.msg[1]):null)));
    else{txStatic(G);const R=main.querySelector('.txright');if(R)ngRC(R,txRight(G),S.msg?h('div',{class:'ppmsg txmsg '+S.msg[0]},...S.msg[1]):null);}
    ngRC(side,...txSide(G));if(S.busy||G.done)return;if(S.msg&&!(G.L.kind==='choose'&&S.tested&&!S.pick))return;const L=G.L,say=(t,at)=>ngSay(t,null,at);
    if(L.kind==='send'){if(!S.resn||!S.bpp)return say('**Step 1:** Choose the picture size and colors.','#ngSide .txchips');if(S.pred==null)return say('**Step 2:** Predict the sending time.','#ngSide .txslide');return say('**Step 3:** Send it.','#ngSide .btn.good');}
    if(S.top==null)return say('**Step 1:** Make your prediction.','#ngSide .sfq');
    if(L.kind==='choose'){if(!S.tested)return say('**Step 2:** Run the tests on all 4.','#ngSide .btn.good');if(!S.pick)return say('**Step 3:** Tap the link that meets every need.','.txleft');return say('**Last step:** Press Choose it.','#ngSide .btn.good');}
    const tip={pixels:'**Step 2:** Tap squares to rebuild the picture.',code:'**Step 2:** Tap the bits to set each letter’s code.',sample:'**Step 2:** Choose how many measurements.',noise:'**Step 2:** Set the cut-off for the receiver.',repeat:'**Step 2:** Tap a spot, then choose the type.',parity:'**Step 2:** Tap the byte that noise changed.',mission:'**Step 2:** Choose your plan.'}[L.kind];
    const ready={sample:!!S.rate,repeat:S.spot!=null&&!!S.amp,parity:S.pick!=null,mission:S.acts.length>0}[L.kind];
    say(ready?'**Last step:** Press the green button.':tip,ready?'#ngSide .btn.good':L.kind==='sample'||L.kind==='noise'||L.kind==='mission'?'#ngSide .txchips, #ngSide .txslide, #ngSide .txacts':'.txleft');},
  hints(G){const L=G.L;
    if(L.kind==='pixels')return [L.clue,'Row 1: 01010. Row 2: 01010. Row 3: 00000.','Rows: **01010, 01010, 00000, 10001, 01110**. It’s a smiley face.'];
    if(L.kind==='code')return [L.clue,'H is letter 8 and I is letter 9. 9 = 8 + 1.','H = **01000** (8), I = **01001** (8 + 1).'];
    if(L.kind==='sample')return [L.clue,'10 measurements match only about 64%.','Choose **20** measurements: a 91% match in 160 bits.'];
    if(L.kind==='noise')return [L.clue,'The pulses sit near the top and bottom, and the noise never reaches the middle.','Set the cut-off to about **0.50**.'];
    if(L.kind==='repeat')return [L.clue,'At 40, 50 or 60 km, both sides are 60 km or less.','A **digital repeater at 50 km**.'];
    if(L.kind==='parity')return [L.clue,'Byte 1 has 4 ones. Byte 2 has 4 ones.','**Byte 3** has 5 ones: odd.'];
    if(L.kind==='send')return [L.clue,'100 × 100 × 8 = 80,000 bits = 40 s. Too slow.','Send **100 × 100 with 2 colors**: 10,000 bits = **5 s**.'];
    if(L.kind==='mission')return [L.clue,'Boosting the transmitter drains the battery.','Choose **digital pulses, error-check bits and the orbiter relay**.'];
    return [L.clue,'Only one link sends light, not electricity.','Choose **fiber optic**.'];},
  onHint(G){}
});

SC_BANK.push(
SQ('tx1','signal','How can a picture be sent as numbers?',[
 [['pixel*','square*','dot*'],'You named the pixels. Great!',['What is a picture split into?','Tiny squares called pixels.','Say "...the picture is split into pixels..."']],
 [['bit*','1','0','number*','binary','code*'],'You named the bits. Excellent!',['What does each pixel become?','A number made of bits.','Say "...and each pixel is sent as bits."']]],
 'The picture is split into pixels, and each pixel is sent as bits of 1s and 0s.','A picture can be sent as numbers by...'),
SQ('tx2','signal','Why do digital signals arrive more clearly than analog signals?',[
 [['noise','static','interfere*'],'You named the noise. Great!',['What gets added to a signal as it travels?','Noise.','Say "...noise gets added..."']],
 [['rebuil*','clean*','1','0','pulse*','read*','repeat*'],'You explained how digital wins. Excellent!',['What can a receiver do with pulses?','Read them as 1 or 0 and rebuild clean ones.','Say "...but pulses can be read as 1 or 0 and rebuilt."']]],
 'Noise gets added to every signal, but digital pulses can be read as 1 or 0 and rebuilt clean, so the noise is removed.','Digital signals arrive more clearly because...'),
SQ('tx3','signal','What does a parity bit do?',[
 [['error*','mistake*','flip*','wrong','check*'],'You said it checks for errors. Great!',['What does it help find?','Errors where a bit was flipped.','Say "...it checks for errors..."']],
 [['even','odd','count*','number of'],'You explained how. Excellent!',['How does it work?','It makes the number of 1s even.','Say "...by making the number of 1s even."']]],
 'A parity bit checks for errors by making the number of 1s even, so a flipped bit makes the count odd.','A parity bit...')
);
